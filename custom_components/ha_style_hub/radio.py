"""Radio: what is playing right now (1.6.5).

Many stations send the artist and the title along with their stream (the ICY
metadata of Shoutcast and Icecast). A browser cannot read them, so Home
Assistant opens the stream for a moment, reads up to the first title and hangs
up again.

The command only takes the id of a station of the Radio Browser integration,
never an address. The address behind it is entered by strangers in a public
directory, so it is treated with care: only http and https, only public IP
addresses (nothing in the home network, every redirect is checked again), a
limit for time and size and only plain text goes to the browser.
"""

from __future__ import annotations

import asyncio
import ipaddress
import logging
import re
import socket
import time
from typing import Any

import aiohttp
from aiohttp.abc import AbstractResolver
import voluptuous as vol
from yarl import URL

from homeassistant.components import websocket_api
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant, callback
from homeassistant.util.ssl import get_default_context

from .const import DOMAIN

_LOGGER = logging.getLogger(__name__)

DATA_RADIO = "radio"
RADIO_DOMAIN = "radio_browser"
# So lange gilt ein Titel, bevor wieder nachgesehen wird
TITLE_SECONDS = 12
# So lange gilt die Adresse eines Senders
ADDRESS_SECONDS = 3600
CACHE_MAX = 60
TIMEOUT_SECONDS = 9
REDIRECTS_MAX = 4
# Abstand der Titel im Stream; ueblich sind 8 bis 32 KB
METAINT_MAX = 256 * 1024
BLOCKS_MAX = 3
TITLE_MAX = 160

_STATION = re.compile(r"[A-Za-z0-9-]{4,64}")
_TITLE = re.compile(r"StreamTitle='(.*?)';(?:\s*Stream[A-Za-z]+=|\s*$)", re.DOTALL)
# Manche Sender schreiben: Interpret - text="Titel" song_spot="M" ...
_LONG = re.compile(r'^(?P<artist>.*?)\s*-?\s*text="(?P<title>[^"]*)"')
_CONTROL = re.compile(r"[\x00-\x1f\x7f-\x9f\u200b-\u200f\u2028-\u202e\u2066-\u2069]+")


class RadioError(Exception):
    """The station does not tell what is playing."""


def is_public(address: str) -> bool:
    """Is this an address on the internet and not one in the home network?"""
    try:
        ip = ipaddress.ip_address(address.split("%", 1)[0])
    except ValueError:
        return False
    if isinstance(ip, ipaddress.IPv6Address):
        # Eine IPv4-Adresse in anderer Schreibweise
        inner = ip.ipv4_mapped or ip.sixtofour
        if inner is None and ip in ipaddress.ip_network("64:ff9b::/96"):
            inner = ipaddress.IPv4Address(int(ip) & 0xFFFFFFFF)
        if inner is not None:
            return is_public(str(inner))
        if ip.teredo is not None or ip.is_site_local:
            return False
    return ip.is_global and not ip.is_multicast and not ip.is_reserved


class PublicResolver(AbstractResolver):
    """Name resolution that only knows public addresses.

    The connection is made to exactly the addresses returned here, so a name
    cannot point somewhere else after the check.
    """

    def __init__(self) -> None:
        """Use the resolver of the system."""
        self._inner = aiohttp.ThreadedResolver()

    async def resolve(
        self, host: str, port: int = 0, family: int = socket.AF_INET
    ) -> list[Any]:
        """Resolve a name and drop everything that is not public."""
        found = await self._inner.resolve(host, port, family)
        found = [one for one in found if is_public(one["host"])]
        if not found:
            raise OSError(None, "no public address")
        return found

    async def close(self) -> None:
        """Close the resolver."""
        await self._inner.close()


def check_url(url: URL) -> URL:
    """Allow only web addresses; a bare IP address must be public."""
    if url.scheme not in ("http", "https") or not url.host:
        raise RadioError("address")
    host = url.host.strip("[]")
    # aiohttp fragt fuer alles, was nach einer IP-Adresse aussieht, keinen
    # Resolver - auch nicht fuer Kurzformen wie 127.1 oder 2130706433. Was hier
    # keine ordentliche und oeffentliche Adresse ist, wird deshalb abgelehnt.
    if (":" in host or host.replace(".", "").isdigit()) and not is_public(host):
        raise RadioError("address")
    return url


def parse_title(block: bytes) -> str:
    """Title from one block of metadata, plain text."""
    raw = block.rstrip(b"\x00")
    try:
        text = raw.decode("utf-8")
    except UnicodeDecodeError:
        text = raw.decode("cp1252", "replace")
    found = _TITLE.search(text)
    if not found:
        return ""
    title = found.group(1)
    if (long := _LONG.match(title)) is not None:
        title = " - ".join(
            part for part in (long["artist"].strip(), long["title"].strip()) if part
        )
    title = " ".join(_CONTROL.sub(" ", title).split())
    return title[:TITLE_MAX] if title.strip("-–| ") else ""


async def read_title(address: str) -> str:
    """Open the stream, read up to the first title and hang up."""
    connector = aiohttp.TCPConnector(
        resolver=PublicResolver(), ssl=get_default_context(), force_close=True
    )
    async with (
        asyncio.timeout(TIMEOUT_SECONDS),
        aiohttp.ClientSession(
            connector=connector, cookie_jar=aiohttp.DummyCookieJar(), trust_env=False
        ) as session,
    ):
        url = check_url(URL(address))
        for _ in range(REDIRECTS_MAX + 1):
            async with session.get(
                url,
                headers={
                    "Icy-MetaData": "1",
                    "User-Agent": "HomeAssistant",
                    "Accept-Encoding": "identity",
                },
                allow_redirects=False,
            ) as response:
                if response.status in (301, 302, 303, 307, 308):
                    url = check_url(url.join(URL(response.headers.get("Location", ""))))
                    continue
                if response.status != 200:
                    raise RadioError("status")
                try:
                    step = int(response.headers.get("icy-metaint", "0"))
                except ValueError:
                    step = 0
                if not 0 < step <= METAINT_MAX:
                    raise RadioError("no titles")
                for _block in range(BLOCKS_MAX):
                    await response.content.readexactly(step)
                    size = (await response.content.readexactly(1))[0] * 16
                    if size:
                        return parse_title(await response.content.readexactly(size))
                return ""
        raise RadioError("redirects")


class RadioTitles:
    """Titles of the stations somebody listens to, shared by all browsers."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Start with an empty cache."""
        self._hass = hass
        self._titles: dict[str, tuple[float, str | None]] = {}
        self._addresses: dict[str, tuple[float, str]] = {}
        self._running: dict[str, asyncio.Task[str | None]] = {}
        self._gate = asyncio.Semaphore(4)

    async def _address(self, station: str) -> str:
        """Address of the stream, as the Radio Browser integration knows it."""
        old = self._addresses.get(station)
        if old and time.monotonic() - old[0] < ADDRESS_SECONDS:
            return old[1]
        for entry in self._hass.config_entries.async_entries(RADIO_DOMAIN):
            if entry.state is not ConfigEntryState.LOADED:
                continue
            # Aeltere Versionen von Home Assistant legen das Verzeichnis woanders ab
            radios = getattr(entry, "runtime_data", None) or self._hass.data.get(
                RADIO_DOMAIN
            )
            found = await radios.station(uuid=station) if radios else None
            if found is None or getattr(found, "hls", False):
                break
            address = str(found.url_resolved or found.url or "")
            _trim(self._addresses)
            self._addresses[station] = (time.monotonic(), address)
            return address
        raise RadioError("station")

    async def _load(self, station: str) -> str | None:
        """Look once; None means the station does not send titles."""
        try:
            async with self._gate:
                title: str | None = await read_title(await self._address(station))
        except RadioError:
            title = None
        except (TimeoutError, OSError, aiohttp.ClientError, asyncio.IncompleteReadError):
            # Gerade nicht erreichbar oder keine saubere Antwort
            title = None
        except Exception as err:  # noqa: BLE001 - the title is a bonus
            _LOGGER.debug("Could not read the title of a station: %s", err)
            title = None
        _trim(self._titles)
        self._titles[station] = (time.monotonic(), title)
        return title

    async def async_get(self, station: str) -> str | None:
        """Title of a station, at most one look at a time."""
        old = self._titles.get(station)
        if old and time.monotonic() - old[0] < TITLE_SECONDS:
            return old[1]
        task = self._running.get(station)
        if task is None:
            task = self._hass.async_create_background_task(
                self._load(station), f"{DOMAIN} radio title"
            )
            self._running[station] = task
            task.add_done_callback(lambda _: self._running.pop(station, None))
        return await asyncio.shield(task)


def _trim(cache: dict[str, Any]) -> None:
    """Forget the oldest entries."""
    while len(cache) >= CACHE_MAX:
        cache.pop(next(iter(cache)))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/radio_title",
        vol.Required("station"): vol.All(str, vol.Match(rf"^{_STATION.pattern}\Z")),
    }
)
@websocket_api.async_response
async def ws_title(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Artist and title of a station, "supported": false if it sends none."""
    data = hass.data.setdefault(DOMAIN, {})
    titles: RadioTitles = data.setdefault(DATA_RADIO, None) or RadioTitles(hass)
    data[DATA_RADIO] = titles
    title = await titles.async_get(msg["station"])
    connection.send_result(msg["id"], {"title": title or "", "supported": title is not None})


@callback
def async_register(hass: HomeAssistant) -> None:
    """Register the command (once)."""
    websocket_api.async_register_command(hass, ws_title)
