"""Search and channels of the YouTube tool on the desktop (1.6.5).

The tool plays videos in the official player. Searching needs the official
YouTube Data API v3 and an API key of its own - free of charge, created once
in the Google Cloud console by the user.

* The key lives in its own storage file (``.storage/ha_style_hub.youtube``).
  It is never sent to a browser, never part of an export or of the history and
  never logged; the browser only learns whether there is one. Setting and
  deleting it is for administrators.
* The search itself runs here on the server. Only the search text and the page
  come from the browser; the address and all other values are fixed here.
* Only videos that may be embedded are asked for. Everything in the answer is
  checked and passed on as plain text.
* Answers are kept in memory for an hour: the free quota is 100 searches a day.

Channels work without a key: YouTube offers the newest videos of every channel
as a public feed. The feed needs the id of the channel. Behind a link like
``/@name`` the id is found once - with a key by the API, without one by the
reference to the feed that every channel page carries for feed readers. Only
fixed addresses of www.youtube.com are asked, redirects elsewhere are refused.
"""

from __future__ import annotations

import asyncio
import html
import logging
import re
import time
from typing import Any
from xml.etree import ElementTree

import aiohttp
import voluptuous as vol
from yarl import URL
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.storage import Store

from .const import DOMAIN

_LOGGER = logging.getLogger(__name__)

YOUTUBE_API = "https://www.googleapis.com/youtube/v3"
YOUTUBE_STORAGE_KEY = f"{DOMAIN}.youtube"
YOUTUBE_STORAGE_VERSION = 1
YOUTUBE_RESULTS = 24
YOUTUBE_CACHE_SECONDS = 3600
YOUTUBE_CACHE_MAX = 60
DATA_YOUTUBE = "youtube"
YOUTUBE_SITE = "https://www.youtube.com"
YOUTUBE_FEED_SECONDS = 900
YOUTUBE_CHANNELS_MAX = 30
YOUTUBE_PAGE_MAX = 4 * 1024 * 1024
YOUTUBE_FEED_MAX = 1024 * 1024

_KEY = re.compile(r"[A-Za-z0-9_-]{20,100}")
_VIDEO = re.compile(r"[A-Za-z0-9_-]{11}")
_CHANNEL = re.compile(r"UC[A-Za-z0-9_-]{22}")
# "@name", "c/name" und "user/name" - nichts, was eine Adresse veraendern koennte
_CHANNEL_REF = re.compile(r"(?:@|c/|user/)\w[\w.\-\u00b7]{0,99}")
_PICTURE = re.compile(r"https://yt3\.(?:googleusercontent|ggpht)\.com/[A-Za-z0-9_\-/]{10,300}")
_FEED_LINK = re.compile(r"/feeds/videos\.xml\?channel_id=(UC[A-Za-z0-9_-]{22})")
_CANONICAL = re.compile(r'<link rel="canonical" href="https://www\.youtube\.com/channel/(UC[A-Za-z0-9_-]{22})"')
_OG_TITLE = re.compile(r'<meta property="og:title" content="([^"]{1,300})"')
_OG_IMAGE = re.compile(r'<meta property="og:image" content="([^"]{1,600})"')
_NS = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015", "m": "http://search.yahoo.com/mrss/"}
_PAGE = re.compile(r"[A-Za-z0-9_=-]{1,100}")
_DURATION = re.compile(r"P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?")


class YouTubeError(Exception):
    """A search that failed (code for the browser + message)."""

    def __init__(self, code: str, message: str) -> None:
        super().__init__(message)
        self.code = code


# ------------------------------------------------------------------ pure helpers


def duration_seconds(raw: Any) -> int:
    """ISO 8601 duration of the API ("PT1H2M3S") in seconds, 0 if unknown."""
    match = _DURATION.fullmatch(raw) if isinstance(raw, str) else None
    if match is None:
        return 0
    days, hours, minutes, seconds = (int(part or 0) for part in match.groups())
    return days * 86400 + hours * 3600 + minutes * 60 + seconds


def error_code(status: int, body: Any) -> str:
    """Translate an error of the API into one of our codes."""
    error = body.get("error") if isinstance(body, dict) else None
    error = error if isinstance(error, dict) else {}
    reasons = {str(one.get("reason")) for key in ("errors", "details") for one in error.get(key) or [] if isinstance(one, dict)}
    if reasons & {"quotaExceeded", "dailyLimitExceeded", "rateLimitExceeded", "RATE_LIMIT_EXCEEDED"} or status == 429:
        return "quota"
    if reasons & {"API_KEY_INVALID", "keyInvalid", "keyExpired", "API_KEY_EXPIRED"}:
        return "key_invalid"
    if reasons & {"accessNotConfigured", "SERVICE_DISABLED"}:
        return "api_off"
    if any("BLOCKED" in one or "Blocked" in one for one in reasons):
        return "key_blocked"
    return "key_blocked" if status in (401, 403) else "failed"


def clean_results(body: Any) -> list[dict[str, Any]]:
    """The videos of a search answer: checked ids and plain text."""
    out: list[dict[str, Any]] = []
    items = body.get("items") if isinstance(body, dict) else None
    for one in items if isinstance(items, list) else []:
        ident = one.get("id") if isinstance(one, dict) else None
        video = ident.get("videoId") if isinstance(ident, dict) else None
        snippet = one.get("snippet") if isinstance(one, dict) else None
        if not isinstance(video, str) or not _VIDEO.fullmatch(video) or not isinstance(snippet, dict):
            continue
        if any(item["v"] == video for item in out):
            continue
        out.append(
            {
                "v": video,
                "t": html.unescape(str(snippet.get("title") or ""))[:160],
                "c": html.unescape(str(snippet.get("channelTitle") or ""))[:80],
                "date": str(snippet.get("publishedAt") or "")[:30],
                "live": snippet.get("liveBroadcastContent") == "live",
                "sec": 0,
                "views": None,
            }
        )
    return out


def add_details(items: list[dict[str, Any]], body: Any) -> None:
    """Length and views from a second answer (videos.list), in place."""
    details = {one.get("id"): one for one in (body.get("items") or []) if isinstance(one, dict)} if isinstance(body, dict) else {}
    for item in items:
        one = details.get(item["v"])
        if not one:
            continue
        content = one.get("contentDetails")
        item["sec"] = duration_seconds(content.get("duration")) if isinstance(content, dict) else 0
        stats = one.get("statistics")
        views = stats.get("viewCount") if isinstance(stats, dict) else None
        item["views"] = int(views) if isinstance(views, str) and views.isdigit() else None


def picture_url(raw: Any) -> str:
    """The picture of a channel in a small size, "" if it is not one."""
    match = _PICTURE.match(html.unescape(raw)) if isinstance(raw, str) else None
    return f"{match.group(0)}=s176-c-k-c0x00ffffff-no-rj" if match else ""


def channel_from_page(text: str) -> dict[str, str] | None:
    """Id, name and picture from the head of a channel page."""
    match = _CANONICAL.search(text) or _FEED_LINK.search(text)
    if match is None:
        return None
    title = _OG_TITLE.search(text)
    image = _OG_IMAGE.search(text)
    return {
        "id": match.group(1),
        "name": html.unescape(title.group(1))[:80] if title else "",
        "picture": picture_url(image.group(1)) if image else "",
    }


def _head_read(body: bytearray) -> bool:
    """Whether the needed lines are in: they stand together, far into the page."""
    at = body.rfind(b'<meta property="og:image" content="')
    return at >= 0 and len(body) - at > 1000


def feed_videos(text: str) -> dict[str, Any]:
    """Name and newest videos of a channel feed: checked ids and plain text."""
    if "<!DOCTYPE" in text or "<!ENTITY" in text:
        raise ValueError("unexpected document type")
    root = ElementTree.fromstring(text)
    name = (root.findtext("a:title", "", _NS) or "").strip()[:80]
    items: list[dict[str, Any]] = []
    for entry in root.findall("a:entry", _NS):
        video = entry.findtext("yt:videoId", "", _NS) or ""
        if not _VIDEO.fullmatch(video):
            continue
        stats = entry.find("m:group/m:community/m:statistics", _NS)
        views = stats.get("views", "") if stats is not None else ""
        items.append(
            {
                "v": video,
                "t": (entry.findtext("a:title", "", _NS) or "")[:160],
                "c": name,
                "date": (entry.findtext("a:published", "", _NS) or "")[:40],
                "live": False,
                "sec": 0,
                "views": int(views) if views.isdigit() else None,
            }
        )
    return {"name": name, "items": items}


# ------------------------------------------------------------------ search


class YouTubeSearch:
    """The API key and the search."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Prepare the store."""
        self._hass = hass
        self._store: Store[dict[str, Any]] = Store(hass, YOUTUBE_STORAGE_VERSION, YOUTUBE_STORAGE_KEY, private=True)
        self._key: str | None = None
        self._cache: dict[tuple[str, ...], tuple[float, dict[str, Any]]] = {}
        self._refs: dict[str, dict[str, str]] = {}
        self._feeds: dict[str, tuple[float, dict[str, Any]]] = {}
        self._slots = asyncio.Semaphore(4)

    async def _load(self) -> str:
        if self._key is None:
            raw = await self._store.async_load()
            key = raw.get("key") if isinstance(raw, dict) else ""
            self._key = key if isinstance(key, str) and _KEY.fullmatch(key) else ""
        return self._key

    async def has_key(self) -> bool:
        """Whether there is a key."""
        return bool(await self._load())

    async def set_key(self, key: str) -> bool:
        """Check a key with a tiny request and store it ("" deletes it)."""
        key = key.strip()
        if key:
            if not _KEY.fullmatch(key):
                raise YouTubeError("key_invalid", "This does not look like an API key")
            await self._get("videos", {"part": "id", "id": "M7lc1UVf-VE"}, key)
            await self._store.async_save({"key": key})
        else:
            await self._store.async_remove()
        self._key = key
        self._cache.clear()
        return bool(key)

    async def _get(self, path: str, params: dict[str, str], key: str) -> dict[str, Any]:
        """One request; the key travels in a header, so it is in no address or log."""
        session = async_get_clientsession(self._hass)
        try:
            async with session.get(
                f"{YOUTUBE_API}/{path}",
                params=params,
                headers={"X-goog-api-key": key},
                timeout=aiohttp.ClientTimeout(total=15),
                allow_redirects=False,
            ) as response:
                status = response.status
                body = await response.json(content_type=None)
        except (aiohttp.ClientError, asyncio.TimeoutError, ValueError) as err:
            _LOGGER.debug("YouTube search not reachable: %s", type(err).__name__)
            raise YouTubeError("offline", "YouTube could not be reached") from err
        if status != 200 or not isinstance(body, dict):
            code = error_code(status, body)
            _LOGGER.debug("YouTube search answered %s (%s)", status, code)
            raise YouTubeError(code, f"YouTube answered with status {status}")
        return body

    async def search(self, query: str, page: str, language: str) -> dict[str, Any]:
        """Search for videos that may be embedded."""
        key = await self._load()
        if not key:
            raise YouTubeError("no_key", "No API key")
        country = str(getattr(self._hass.config, "country", None) or "")
        cache_key = (query.casefold(), page, language, country)
        hit = self._cache.get(cache_key)
        if hit is not None and time.monotonic() - hit[0] < YOUTUBE_CACHE_SECONDS:
            return hit[1]
        params = {
            "part": "snippet",
            "type": "video",
            "videoEmbeddable": "true",
            "videoSyndicated": "true",
            "maxResults": str(YOUTUBE_RESULTS),
            "q": query,
        }
        if page:
            params["pageToken"] = page
        if re.fullmatch(r"[a-z]{2}", language):
            params["relevanceLanguage"] = language
        if re.fullmatch(r"[A-Z]{2}", country):
            params["regionCode"] = country
        body = await self._get("search", params, key)
        items = clean_results(body)
        if items:
            try:
                add_details(items, await self._get("videos", {"part": "contentDetails,statistics", "id": ",".join(one["v"] for one in items)}, key))
            except YouTubeError:
                pass  # ohne Laenge und Aufrufe
        token = body.get("nextPageToken")
        result = {"items": items, "next": token if isinstance(token, str) and _PAGE.fullmatch(token) else ""}
        if len(self._cache) >= YOUTUBE_CACHE_MAX:
            self._cache.pop(min(self._cache, key=lambda one: self._cache[one][0]))
        self._cache[cache_key] = (time.monotonic(), result)
        return result

    async def _site(self, path: str, limit: int, done: Any = None) -> str:
        """Read a public page of www.youtube.com, at most limit bytes."""
        session = async_get_clientsession(self._hass)
        url = URL(f"{YOUTUBE_SITE}/{path}")
        home = URL(YOUTUBE_SITE).host
        try:
            async with self._slots:
                for _ in range(4):
                    async with session.get(
                        url,
                        # Nur notwendige Cookies - sonst antwortet YouTube in der EU mit der Abfrage dazu
                        headers={"Cookie": "SOCS=CAI", "Accept-Language": "en"},
                        timeout=aiohttp.ClientTimeout(total=20),
                        allow_redirects=False,
                    ) as response:
                        if response.status in (301, 302, 303, 307, 308):
                            url = url.join(URL(response.headers.get("Location", "")))
                            if url.scheme != "https" or url.host != home:
                                raise YouTubeError("channel_failed", "YouTube led to another page")
                            continue
                        if response.status == 404:
                            raise YouTubeError("channel_none", "There is no such channel")
                        if response.status != 200:
                            _LOGGER.debug("YouTube answered %s for %s", response.status, path)
                            raise YouTubeError("channel_failed", f"YouTube answered with status {response.status}")
                        body = bytearray()
                        async for chunk in response.content.iter_chunked(65536):
                            body += chunk
                            if len(body) > limit or (done is not None and done(body)):
                                break
                        return body.decode("utf-8", "replace")
        except (aiohttp.ClientError, asyncio.TimeoutError, ValueError) as err:
            _LOGGER.debug("YouTube not reachable: %s", type(err).__name__)
            raise YouTubeError("offline", "YouTube could not be reached") from err
        raise YouTubeError("channel_failed", "Too many redirects")

    async def channel(self, ref: str) -> dict[str, str]:
        """Id, name and picture of the channel behind a link."""
        plain = bool(_CHANNEL.fullmatch(ref))
        if not plain and not _CHANNEL_REF.fullmatch(ref):
            raise YouTubeError("channel_none", "This is not a channel")
        known = self._refs.get(ref.casefold())
        if known is not None:
            return known
        found = await self._channel_api(ref)
        if found is None:
            try:
                found = channel_from_page(await self._site(f"channel/{ref}" if plain else ref, YOUTUBE_PAGE_MAX, _head_read))
            except YouTubeError:
                if not plain:
                    raise
        if found is None and plain:
            # Die ID genuegt schon, dann eben ohne Bild
            return {"id": ref, "name": (await self.feed(ref))["name"], "picture": ""}
        if found is None:
            raise YouTubeError("channel_failed", "The channel page names no channel")
        if len(self._refs) >= 200:
            self._refs.clear()
        self._refs[ref.casefold()] = found
        return found

    async def _channel_api(self, ref: str) -> dict[str, str] | None:
        """The channel from the API (needs a key and "@name" or "user/name")."""
        key = await self._load()
        if not key or ref.startswith("c/"):
            return None
        params = {"part": "snippet", "maxResults": "1"}
        if ref.startswith("@"):
            params["forHandle"] = ref
        elif ref.startswith("user/"):
            params["forUsername"] = ref[5:]
        else:
            params["id"] = ref
        try:
            body = await self._get("channels", params, key)
        except YouTubeError:
            return None  # dann ueber die Seite
        items = body.get("items")
        one = items[0] if isinstance(items, list) and items and isinstance(items[0], dict) else {}
        ident = one.get("id")
        snippet = one.get("snippet") if isinstance(one.get("snippet"), dict) else {}
        if not isinstance(ident, str) or not _CHANNEL.fullmatch(ident):
            return None
        thumbs = snippet.get("thumbnails") if isinstance(snippet.get("thumbnails"), dict) else {}
        medium = thumbs.get("medium") if isinstance(thumbs.get("medium"), dict) else {}
        return {"id": ident, "name": html.unescape(str(snippet.get("title") or ""))[:80], "picture": picture_url(medium.get("url"))}

    async def feed(self, channel: str) -> dict[str, Any]:
        """The newest videos of a channel (kept for a quarter of an hour)."""
        hit = self._feeds.get(channel)
        if hit is not None and time.monotonic() - hit[0] < YOUTUBE_FEED_SECONDS:
            return hit[1]
        try:
            result = feed_videos(await self._site(f"feeds/videos.xml?channel_id={channel}", YOUTUBE_FEED_MAX))
        except (YouTubeError, ValueError, ElementTree.ParseError) as err:
            if hit is not None:
                return hit[1]  # lieber die letzten bekannten Videos
            if isinstance(err, YouTubeError):
                raise
            raise YouTubeError("channel_failed", "The feed could not be read") from err
        if len(self._feeds) >= 200:
            self._feeds.pop(min(self._feeds, key=lambda one: self._feeds[one][0]))
        self._feeds[channel] = (time.monotonic(), result)
        return result

    async def feeds(self, channels: list[str]) -> dict[str, Any]:
        """The newest videos of several channels; one that fails names its error."""

        async def one(channel: str) -> dict[str, Any]:
            try:
                return await self.feed(channel)
            except YouTubeError as err:
                return {"name": "", "items": [], "error": err.code}

        unique = list(dict.fromkeys(channels))
        return dict(zip(unique, await asyncio.gather(*(one(channel) for channel in unique)), strict=True))

    async def async_remove(self) -> None:
        """Delete the storage file (integration removed)."""
        await self._store.async_remove()


@callback
def get_youtube(hass: HomeAssistant) -> YouTubeSearch:
    """Return the search, created on first use."""
    data = hass.data.setdefault(DOMAIN, {})
    if DATA_YOUTUBE not in data:
        data[DATA_YOUTUBE] = YouTubeSearch(hass)
    return data[DATA_YOUTUBE]


# ------------------------------------------------------------------ websocket


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/youtube_info"})
@websocket_api.async_response
async def ws_info(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Whether the search is set up (never the key itself)."""
    connection.send_result(msg["id"], {"key": await get_youtube(hass).has_key()})


@websocket_api.require_admin
@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/youtube_key", vol.Required("key"): vol.All(str, vol.Length(max=200))})
@websocket_api.async_response
async def ws_key(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Check and store the key ("" deletes it)."""
    try:
        connection.send_result(msg["id"], {"key": await get_youtube(hass).set_key(msg["key"])})
    except YouTubeError as err:
        connection.send_error(msg["id"], err.code, str(err))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/youtube_search",
        vol.Required("query"): vol.All(str, vol.Strip, vol.Length(min=1, max=200)),
        vol.Optional("page", default=""): vol.Any("", vol.All(str, vol.Match(r"^[A-Za-z0-9_=-]{1,100}$"))),
        vol.Optional("language", default=""): vol.All(str, vol.Length(max=10)),
    }
)
@websocket_api.async_response
async def ws_search(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Search for videos."""
    try:
        result = await get_youtube(hass).search(msg["query"], msg["page"], msg["language"][:2].lower())
    except YouTubeError as err:
        connection.send_error(msg["id"], err.code, str(err))
        return
    connection.send_result(msg["id"], result)


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/youtube_channel", vol.Required("ref"): vol.All(str, vol.Strip, vol.Length(min=2, max=110))})
@websocket_api.async_response
async def ws_channel(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Find the channel behind "@name", "c/name", "user/name" or its id."""
    try:
        connection.send_result(msg["id"], await get_youtube(hass).channel(msg["ref"]))
    except YouTubeError as err:
        connection.send_error(msg["id"], err.code, str(err))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/youtube_feed",
        vol.Required("channels"): vol.All([vol.All(str, vol.Match(r"^UC[A-Za-z0-9_-]{22}$"))], vol.Length(max=YOUTUBE_CHANNELS_MAX)),
    }
)
@websocket_api.async_response
async def ws_feed(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """The newest videos of channels."""
    connection.send_result(msg["id"], await get_youtube(hass).feeds(msg["channels"]))


@callback
def async_register(hass: HomeAssistant) -> None:
    """Register the commands (once)."""
    for handler in (ws_info, ws_key, ws_search, ws_channel, ws_feed):
        websocket_api.async_register_command(hass, handler)
