"""Uploaded dashboard background images.

The theme page lets the user pick an image file. The browser sends it to
``/api/ha_style_hub/background`` (an authenticated, admin-only endpoint) and
the file is stored in ``<config>/ha_style_hub_media/``. The theme keeps the
name ``/ha_style_hub-media/<name>``.

Since 1.6.2 the images are only served to logged in users, at
``/api/ha_style_hub/media/<name>``. Up to 1.6.1 they lived in
``<config>/www/ha_style_hub/`` - and everything below ``www`` is public at
``/local/`` without any login. ``migrate_old_dir`` moves them out of there.

The pieces that touch the disk are plain functions (run in the executor), the
view around them is thin - that keeps them testable without a running Home
Assistant.
"""

from __future__ import annotations

import hashlib
import logging
import os
import re
import shutil
import time
from http import HTTPStatus
from typing import Any

from aiohttp import web
from homeassistant.components.http import HomeAssistantView
from homeassistant.core import HomeAssistant

from .const import (
    DOMAIN,
    MEDIA_DIR_PARTS,
    MEDIA_OLD_DIR_PARTS,
    MEDIA_SERVE_URL,
    MEDIA_EXTENSIONS,
    MEDIA_FILE_PREFIX,
    MEDIA_MAX_BYTES,
    MEDIA_UPLOAD_URL,
    MEDIA_URL,
)
from .runtime import get_store

_LOGGER = logging.getLogger(__name__)

# A file this young is never deleted: it was probably uploaded a moment ago
# and the page has not saved it yet.
PRUNE_MIN_AGE = 600


def media_dir(hass: HomeAssistant) -> str:
    """Return the folder the images live in."""
    return hass.config.path(*MEDIA_DIR_PARTS)


def old_media_dir(hass: HomeAssistant) -> str:
    """Return the public folder of 1.6.1 and older (<config>/www/ha_style_hub)."""
    return hass.config.path(*MEDIA_OLD_DIR_PARTS)


_NAME_RE = re.compile(
    rf"{re.escape(MEDIA_FILE_PREFIX)}[0-9a-f]{{12}}\.({'|'.join(MEDIA_EXTENSIONS)})"
)


def is_media_name(name: Any) -> bool:
    """True for a file name the upload produces (and nothing else)."""
    return isinstance(name, str) and _NAME_RE.fullmatch(name) is not None


def migrate_old_dir(old: str, new: str) -> list[str]:
    """Move our images out of the public www folder (blocking).

    Only files named like the upload names them are moved; the old folder is
    removed when it is empty afterwards. Anything else a user put there stays
    where it is.
    """
    moved: list[str] = []
    if not os.path.isdir(old):
        return moved
    ensure_dir(new)
    for name in os.listdir(old):
        if not is_media_name(name):
            continue
        source = os.path.join(old, name)
        target = os.path.join(new, name)
        try:
            if os.path.exists(target):
                os.remove(source)
            else:
                shutil.move(source, target)
            moved.append(name)
        except OSError as err:
            _LOGGER.warning("Could not move %s out of the public folder: %s", source, err)
    try:
        os.rmdir(old)
    except OSError:
        pass
    return moved


def detect_extension(data: bytes) -> str | None:
    """Return png / jpg / gif / webp from the first bytes, or None.

    The content decides, not the name or the type the browser claims. SVG is
    left out on purpose - it can carry scripts.
    """
    if data.startswith(b"\x89PNG\r\n\x1a\n"):
        return "png"
    if data.startswith(b"\xff\xd8\xff"):
        return "jpg"
    if data[:6] in (b"GIF87a", b"GIF89a"):
        return "gif"
    if data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        return "webp"
    return None


def ensure_dir(path: str) -> None:
    """Create the folder if it is missing (blocking, run in the executor)."""
    os.makedirs(path, exist_ok=True)


def save_image(path: str, data: bytes, extension: str) -> str:
    """Write the image and return its file name (blocking).

    The name carries a hash of the content: the same picture always gets the
    same name, a new picture a new one - so the browser never shows a cached
    older picture under an unchanged URL.
    """
    ensure_dir(path)
    digest = hashlib.sha256(data).hexdigest()[:12]
    name = f"{MEDIA_FILE_PREFIX}{digest}.{extension}"
    target = os.path.join(path, name)
    if not os.path.exists(target):
        tmp = f"{target}.tmp"
        with open(tmp, "wb") as handle:
            handle.write(data)
        os.replace(tmp, target)
    else:
        # Touch it, so a re-upload also counts as "young" for the cleanup.
        os.utime(target, None)
    return name


def referenced_names(config: Any, history: list[dict[str, Any]]) -> set[str]:
    """Return the file names the configuration and the history point at."""
    names: set[str] = set()
    sources = [config] + [entry.get("config") for entry in history]
    for source in sources:
        theme = source.get("theme") if isinstance(source, dict) else None
        if not isinstance(theme, dict):
            continue
        for mode in ("dark", "light"):
            values = theme.get(mode)
            url = values.get("dash_image") if isinstance(values, dict) else None
            if isinstance(url, str) and url.startswith(f"{MEDIA_URL}/"):
                names.add(url[len(MEDIA_URL) + 1 :])
    return names


def prune(path: str, keep: set[str], now: float | None = None) -> list[str]:
    """Delete our images that nothing points at any more (blocking).

    Only files named like the ones the upload produces are touched; anything
    else a user put into the folder stays.
    """
    removed: list[str] = []
    if not os.path.isdir(path):
        return removed
    now = time.time() if now is None else now
    for name in os.listdir(path):
        if name in keep or not name.startswith(MEDIA_FILE_PREFIX):
            continue
        if name.rsplit(".", 1)[-1] not in MEDIA_EXTENSIONS:
            continue
        target = os.path.join(path, name)
        try:
            if now - os.path.getmtime(target) < PRUNE_MIN_AGE:
                continue
            os.remove(target)
            removed.append(name)
        except OSError as err:
            _LOGGER.debug("Could not remove %s: %s", target, err)
    return removed


def remove_all(path: str) -> None:
    """Delete every image of ours and the folder, if it is empty then."""
    prune(path, set(), now=time.time() + PRUNE_MIN_AGE + 1)
    try:
        os.rmdir(path)
    except OSError:
        pass


async def async_prune(hass: HomeAssistant) -> None:
    """Delete the images no stored state refers to."""
    store = get_store(hass)
    if store is None:
        return
    keep = referenced_names(store.config, store.history)
    try:
        await hass.async_add_executor_job(prune, media_dir(hass), keep)
    except Exception:  # noqa: BLE001 - tidying up must never break saving
        _LOGGER.exception("Could not tidy up the background images")


class BackgroundMediaView(HomeAssistantView):
    """GET an uploaded image - only with a valid login (1.6.2).

    The frontend loads it with the token of the user (fetchWithAuth) and shows
    it from a blob: address; a request without login gets 401.
    """

    url = MEDIA_SERVE_URL + "/{name}"
    name = f"api:{DOMAIN}:media"
    requires_auth = True

    def __init__(self, hass: HomeAssistant) -> None:
        """Keep a reference to Home Assistant."""
        self._hass = hass

    async def get(self, request: Any, name: str) -> Any:
        """Send the image file."""
        if not is_media_name(name):
            return self.json_message("Not found", HTTPStatus.NOT_FOUND)
        path = os.path.join(media_dir(self._hass), name)
        exists = await self._hass.async_add_executor_job(os.path.isfile, path)
        if not exists:
            return self.json_message("Not found", HTTPStatus.NOT_FOUND)
        # The name carries a hash of the content - it never changes, so the
        # browser may keep it. "private": no shared cache on the way.
        return web.FileResponse(
            path, headers={"Cache-Control": "private, max-age=31536000, immutable"}
        )


class BackgroundUploadView(HomeAssistantView):
    """POST the raw bytes of an image, get back the URL it is served at."""

    url = MEDIA_UPLOAD_URL
    name = f"api:{DOMAIN}:background"
    requires_auth = True

    def __init__(self, hass: HomeAssistant) -> None:
        """Keep a reference to Home Assistant.

        Taken here instead of from ``request.app``: the key under which Home
        Assistant stores itself there has changed before.
        """
        self._hass = hass

    async def post(self, request: Any) -> Any:
        """Store an uploaded image."""
        hass = self._hass

        user = request.get("hass_user")
        if user is None or not getattr(user, "is_admin", False):
            return self.json_message("Admin access required", HTTPStatus.UNAUTHORIZED)

        length = request.content_length
        if length is not None and length > MEDIA_MAX_BYTES:
            return self.json_message(
                "Image too large", HTTPStatus.REQUEST_ENTITY_TOO_LARGE
            )

        chunks: list[bytes] = []
        size = 0
        async for chunk in request.content.iter_chunked(65536):
            size += len(chunk)
            if size > MEDIA_MAX_BYTES:
                return self.json_message(
                    "Image too large", HTTPStatus.REQUEST_ENTITY_TOO_LARGE
                )
            chunks.append(chunk)
        data = b"".join(chunks)

        extension = detect_extension(data)
        if extension is None:
            return self.json_message(
                "Only PNG, JPEG, GIF and WebP images are allowed",
                HTTPStatus.UNSUPPORTED_MEDIA_TYPE,
            )

        try:
            name = await hass.async_add_executor_job(
                save_image, media_dir(hass), data, extension
            )
        except OSError as err:
            _LOGGER.error("Could not store the background image: %s", err)
            return self.json_message(
                "Could not store the image", HTTPStatus.INTERNAL_SERVER_ERROR
            )

        # No tidying up here: an image that was uploaded earlier in the same
        # sitting is not referenced by anything until the user presses Save,
        # and would be deleted by the next upload once it is ten minutes old.
        # Unused files are removed after a save or reset instead.
        return self.json({"url": f"{MEDIA_URL}/{name}", "size": len(data)})
