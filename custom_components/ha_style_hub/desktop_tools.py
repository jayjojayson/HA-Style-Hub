"""Tools of the desktop view (1.6.4): notes and screenshots.

* **Notes** are kept in their own storage file (``.storage/ha_style_hub.notes``),
  apart from the configuration: they are content, not look, and must not show
  up in the history or in an export of the look. Every change is sent on its
  own (one note saved or deleted), so two open desktops do not overwrite each
  other's notes.
* **Screenshots** are taken in the browser (screen capture of the tab) and
  sent here as a PNG. They are stored in the local media folder of Home
  Assistant under ``ha-style-hub/`` - that is where the media browser of Home
  Assistant shows them (*Media › ha-style-hub*).
* **Drawings** of the tool *Draw* take the same way (``?kind=drawing``) and
  land in the same folder as ``drawing-<date>.png``.
* **Folders** of the desktop keep their files in ``ha-style-hub/folders/<id>/``
  of the media folder: uploaded from the computer or moved there from the
  screenshots and drawings. Deleting a folder moves its files back to
  ``ha-style-hub/`` - nothing is lost by accident.

The pieces that touch the disk are plain functions (run in the executor),
the view and the commands around them are thin.
"""

from __future__ import annotations

import logging
import os
import re
import time
from datetime import datetime
from http import HTTPStatus
from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.components.http import HomeAssistantView
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.storage import Store

from .const import (
    DOMAIN,
    FOLDER_FILE_MAX_BYTES,
    FOLDER_FILE_URL,
    FOLDER_FILES_MAX,
    FOLDER_SUBDIR,
    WS_TYPE_FOLDER_FILE_DELETE,
    WS_TYPE_FOLDER_FILES,
    WS_TYPE_FOLDER_IMPORT,
    WS_TYPE_FOLDER_RELEASE,
    NOTES_MAX,
    NOTES_STORAGE_KEY,
    NOTES_STORAGE_VERSION,
    NOTES_TEXT_MAX,
    SCREENSHOT_DIR,
    SCREENSHOT_MAX_BYTES,
    SCREENSHOT_RECENT,
    SCREENSHOT_URL,
    WS_TYPE_NOTE_DELETE,
    WS_TYPE_NOTE_SAVE,
    WS_TYPE_NOTES,
    WS_TYPE_SCREENSHOTS,
)

_LOGGER = logging.getLogger(__name__)

DATA_NOTES = "notes_store"
_NOTE_ID = re.compile(r"[a-z0-9]{1,16}\Z")
_SHOT_NAME = re.compile(r"(screenshot|drawing)-\d{4}-\d{2}-\d{2}_\d{2}-\d{2}-\d{2}(-\d{1,3})?\.png")
# Arten der Bilder: Screenshot (Tool Screenshot) und Zeichnung (Tool Draw)
_KINDS = ("screenshot", "drawing")


# --------------------------------------------------------------------- notes


def clean_note(raw: Any) -> dict[str, Any] | None:
    """Return a note {id, text, updated} or None."""
    if not isinstance(raw, dict):
        return None
    note_id = raw.get("id")
    text = raw.get("text")
    if not isinstance(note_id, str) or not _NOTE_ID.fullmatch(note_id) or not isinstance(text, str):
        return None
    updated = raw.get("updated")
    if isinstance(updated, bool) or not isinstance(updated, (int, float)):
        updated = 0
    return {"id": note_id, "text": text[:NOTES_TEXT_MAX], "updated": int(updated)}


def clean_notes(raw: Any) -> list[dict[str, Any]]:
    """Return the stored notes as a clean list, newest first."""
    items = raw.get("notes") if isinstance(raw, dict) else None
    notes: list[dict[str, Any]] = []
    seen: set[str] = set()
    for one in items if isinstance(items, list) else []:
        note = clean_note(one)
        if note is not None and note["id"] not in seen:
            seen.add(note["id"])
            notes.append(note)
    notes.sort(key=lambda note: note["updated"], reverse=True)
    return notes[:NOTES_MAX]


class NotesStore:
    """The notes of the desktop, in their own storage file."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Prepare the store."""
        self._store: Store[dict[str, Any]] = Store(hass, NOTES_STORAGE_VERSION, NOTES_STORAGE_KEY)
        self._notes: list[dict[str, Any]] | None = None

    async def async_load(self) -> list[dict[str, Any]]:
        """Return all notes (loaded once)."""
        if self._notes is None:
            self._notes = clean_notes(await self._store.async_load())
        return self._notes

    async def async_save_note(self, note_id: str, text: str) -> dict[str, Any]:
        """Create or change one note."""
        notes = await self.async_load()
        note = {"id": note_id, "text": text[:NOTES_TEXT_MAX], "updated": int(time.time() * 1000)}
        rest = [one for one in notes if one["id"] != note_id]
        self._notes = clean_notes({"notes": [note, *rest]})
        await self._store.async_save({"notes": self._notes})
        return note

    async def async_delete_note(self, note_id: str) -> None:
        """Delete one note."""
        notes = await self.async_load()
        self._notes = [one for one in notes if one["id"] != note_id]
        await self._store.async_save({"notes": self._notes})

    async def async_remove(self) -> None:
        """Delete the storage file (integration removed)."""
        await self._store.async_remove()


@callback
def get_notes_store(hass: HomeAssistant) -> NotesStore:
    """Return the notes store, created on first use."""
    data = hass.data.setdefault(DOMAIN, {})
    store = data.get(DATA_NOTES)
    if not isinstance(store, NotesStore):
        store = NotesStore(hass)
        data[DATA_NOTES] = store
    return store


@websocket_api.require_admin
@websocket_api.websocket_command({vol.Required("type"): WS_TYPE_NOTES})
@websocket_api.async_response
async def websocket_notes(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Return all notes."""
    notes = await get_notes_store(hass).async_load()
    connection.send_result(msg["id"], {"notes": notes})


@websocket_api.require_admin
@websocket_api.websocket_command(
    {
        vol.Required("type"): WS_TYPE_NOTE_SAVE,
        vol.Required("note_id"): vol.All(str, vol.Match(_NOTE_ID)),
        vol.Required("text"): vol.All(str, vol.Length(max=NOTES_TEXT_MAX)),
    }
)
@websocket_api.async_response
async def websocket_note_save(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Create or change one note."""
    note = await get_notes_store(hass).async_save_note(msg["note_id"], msg["text"])
    connection.send_result(msg["id"], note)


@websocket_api.require_admin
@websocket_api.websocket_command(
    {
        vol.Required("type"): WS_TYPE_NOTE_DELETE,
        vol.Required("note_id"): vol.All(str, vol.Match(_NOTE_ID)),
    }
)
@websocket_api.async_response
async def websocket_note_delete(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Delete one note."""
    await get_notes_store(hass).async_delete_note(msg["note_id"])
    connection.send_result(msg["id"], {"deleted": msg["note_id"]})


# --------------------------------------------------------------- screenshots


def screenshot_root(hass: HomeAssistant) -> tuple[str, str]:
    """Return (source id, folder) of the local media folder of Home Assistant.

    Usually ``{"local": "/media"}`` (Home Assistant OS) or ``<config>/media``.
    """
    dirs = getattr(hass.config, "media_dirs", None) or {}
    if isinstance(dirs, dict) and dirs:
        key = "local" if "local" in dirs else next(iter(dirs))
        return key, dirs[key]
    return "local", hass.config.path("media")


def save_screenshot(folder: str, data: bytes, now: datetime, kind: str = "screenshot") -> str:
    """Write the PNG into folder/ha-style-hub and return its file name (blocking)."""
    target_dir = os.path.join(folder, SCREENSHOT_DIR)
    os.makedirs(target_dir, exist_ok=True)
    prefix = kind if kind in _KINDS else "screenshot"
    base = f"{prefix}-{now.strftime('%Y-%m-%d_%H-%M-%S')}"
    name = f"{base}.png"
    counter = 1
    while os.path.exists(os.path.join(target_dir, name)):
        counter += 1
        name = f"{base}-{counter}.png"
    path = os.path.join(target_dir, name)
    tmp = f"{path}.tmp"
    with open(tmp, "wb") as handle:
        handle.write(data)
    os.replace(tmp, path)
    return name


def list_screenshots(folder: str, limit: int, kinds: tuple[str, ...] = ("screenshot",)) -> list[dict[str, Any]]:
    """Return the newest images of the given kinds in folder/ha-style-hub (blocking)."""
    target_dir = os.path.join(folder, SCREENSHOT_DIR)
    if not os.path.isdir(target_dir):
        return []
    items = []
    for name in os.listdir(target_dir):
        match = _SHOT_NAME.fullmatch(name)
        if not match or match.group(1) not in kinds:
            continue
        try:
            stat = os.stat(os.path.join(target_dir, name))
        except OSError:
            continue
        items.append({"name": name, "size": stat.st_size, "modified": int(stat.st_mtime * 1000)})
    items.sort(key=lambda one: one["modified"], reverse=True)
    return items[:limit]


def media_id(source: str, name: str = "") -> str:
    """Media source id of the screenshot folder or of one file in it."""
    base = f"media-source://media_source/{source}/{SCREENSHOT_DIR}"
    return f"{base}/{name}" if name else base


@websocket_api.require_admin
@websocket_api.websocket_command(
    {
        vol.Required("type"): WS_TYPE_SCREENSHOTS,
        # 1.6.4: Draw zeigt Zeichnungen und Screenshots (zum Weitermalen)
        vol.Optional("kinds", default=["screenshot"]): vol.All([vol.In(_KINDS)], vol.Length(min=1, max=2)),
    }
)
@websocket_api.async_response
async def websocket_screenshots(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Return the newest screenshots with their media source ids."""
    source, folder = screenshot_root(hass)
    items = await hass.async_add_executor_job(list_screenshots, folder, SCREENSHOT_RECENT, tuple(msg["kinds"]))
    for item in items:
        item["media_id"] = media_id(source, item["name"])
    connection.send_result(msg["id"], {"folder": media_id(source), "items": items})


class ScreenshotUploadView(HomeAssistantView):
    """POST the PNG of a screenshot - stored in the local media folder."""

    url = SCREENSHOT_URL
    name = f"api:{DOMAIN}:screenshot"
    requires_auth = True

    def __init__(self, hass: HomeAssistant) -> None:
        """Keep a reference to Home Assistant."""
        self._hass = hass

    async def post(self, request: Any) -> Any:
        """Store an uploaded screenshot."""
        hass = self._hass
        user = request.get("hass_user")
        if user is None or not getattr(user, "is_admin", False):
            return self.json_message("Admin access required", HTTPStatus.UNAUTHORIZED)

        length = request.content_length
        if length is not None and length > SCREENSHOT_MAX_BYTES:
            return self.json_message("Screenshot too large", HTTPStatus.REQUEST_ENTITY_TOO_LARGE)
        chunks: list[bytes] = []
        size = 0
        async for chunk in request.content.iter_chunked(65536):
            size += len(chunk)
            if size > SCREENSHOT_MAX_BYTES:
                return self.json_message("Screenshot too large", HTTPStatus.REQUEST_ENTITY_TOO_LARGE)
            chunks.append(chunk)
        data = b"".join(chunks)
        # Nur PNG - so erzeugt sie der Desktop; der Inhalt entscheidet.
        if not data.startswith(b"\x89PNG\r\n\x1a\n"):
            return self.json_message("Only PNG images are allowed", HTTPStatus.UNSUPPORTED_MEDIA_TYPE)

        kind = request.query.get("kind", "screenshot")
        if kind not in _KINDS:
            return self.json_message("Unknown kind", HTTPStatus.BAD_REQUEST)
        source, folder = screenshot_root(hass)
        try:
            name = await hass.async_add_executor_job(save_screenshot, folder, data, datetime.now(), kind)
        except OSError as err:
            _LOGGER.error("Could not store the screenshot: %s", err)
            return self.json_message("Could not store the screenshot", HTTPStatus.INTERNAL_SERVER_ERROR)
        return self.json({"name": name, "size": len(data), "media_id": media_id(source, name), "folder": media_id(source)})


# --------------------------------------------------------------- Ordner (1.6.4)

_FOLDER_ID = re.compile(r"[a-z0-9]{1,16}")
# Erlaubte Zeichen im Dateinamen: Buchstaben (auch Umlaute), Ziffern, Leerzeichen
# und ein paar Satzzeichen - alles andere wird zu "_".
_NAME_BAD = re.compile(r"[^\w .,()+\-\[\]&@#']", re.UNICODE)


def clean_file_name(raw: str) -> str:
    """Return a safe file name (no folders, no leading dot) or "" (pure)."""
    name = os.path.basename(str(raw or "").replace("\\", "/")).strip()
    name = _NAME_BAD.sub("_", name).strip(" .")
    if len(name) > 120:
        stem, ext = os.path.splitext(name)
        name = stem[: 120 - len(ext[:12])] + ext[:12]
    return name


def folder_dir(folder: str, folder_id: str) -> str:
    """Directory of one desktop folder inside the media folder."""
    return os.path.join(folder, SCREENSHOT_DIR, FOLDER_SUBDIR, folder_id)


def _unique(target_dir: str, name: str) -> str:
    stem, ext = os.path.splitext(name)
    candidate = name
    counter = 1
    while os.path.exists(os.path.join(target_dir, candidate)):
        counter += 1
        candidate = f"{stem}-{counter}{ext}"
    return candidate


def save_folder_file(folder: str, folder_id: str, name: str, data: bytes) -> str:
    """Write one uploaded file into the folder and return its name (blocking)."""
    target_dir = folder_dir(folder, folder_id)
    os.makedirs(target_dir, exist_ok=True)
    if len(os.listdir(target_dir)) >= FOLDER_FILES_MAX:
        raise ValueError("folder full")
    final = _unique(target_dir, name)
    path = os.path.join(target_dir, final)
    tmp = os.path.join(target_dir, f".{final}.tmp")
    with open(tmp, "wb") as handle:
        handle.write(data)
    os.replace(tmp, path)
    return final


def list_folder_files(folder: str, folder_id: str) -> list[dict[str, Any]]:
    """Return the files of one folder, newest first (blocking)."""
    target_dir = folder_dir(folder, folder_id)
    if not os.path.isdir(target_dir):
        return []
    items = []
    for name in os.listdir(target_dir):
        if name.startswith("."):
            continue
        path = os.path.join(target_dir, name)
        try:
            stat = os.stat(path)
        except OSError:
            continue
        if not os.path.isfile(path):
            continue
        items.append({"name": name, "size": stat.st_size, "modified": int(stat.st_mtime * 1000)})
    items.sort(key=lambda one: one["modified"], reverse=True)
    return items[:FOLDER_FILES_MAX]


def delete_folder_file(folder: str, folder_id: str, name: str) -> bool:
    """Delete one file of a folder (blocking)."""
    path = os.path.join(folder_dir(folder, folder_id), name)
    if name != os.path.basename(name) or name.startswith(".") or not os.path.isfile(path):
        return False
    os.remove(path)
    return True


def import_into_folder(folder: str, folder_id: str, name: str) -> str:
    """Move a screenshot or drawing from ha-style-hub/ into a folder (blocking)."""
    if not _SHOT_NAME.fullmatch(name):
        raise ValueError("not a screenshot or drawing")
    source = os.path.join(folder, SCREENSHOT_DIR, name)
    if not os.path.isfile(source):
        raise FileNotFoundError(name)
    target_dir = folder_dir(folder, folder_id)
    os.makedirs(target_dir, exist_ok=True)
    final = _unique(target_dir, name)
    os.replace(source, os.path.join(target_dir, final))
    return final


def release_folder(folder: str, folder_id: str) -> int:
    """Move all files of a deleted folder back to ha-style-hub/ (blocking)."""
    target_dir = folder_dir(folder, folder_id)
    if not os.path.isdir(target_dir):
        return 0
    root = os.path.join(folder, SCREENSHOT_DIR)
    moved = 0
    for name in os.listdir(target_dir):
        path = os.path.join(target_dir, name)
        if name.startswith(".") or not os.path.isfile(path):
            continue
        os.replace(path, os.path.join(root, _unique(root, name)))
        moved += 1
    try:
        os.rmdir(target_dir)
    except OSError:
        pass
    return moved


def folder_media_id(source: str, folder_id: str, name: str = "") -> str:
    """Media source id of a desktop folder or of one file in it."""
    base = f"media-source://media_source/{source}/{SCREENSHOT_DIR}/{FOLDER_SUBDIR}/{folder_id}"
    return f"{base}/{name}" if name else base


_FOLDER_SCHEMA = vol.All(str, vol.Match(r"^[a-z0-9]{1,16}$"))


@websocket_api.require_admin
@websocket_api.websocket_command({vol.Required("type"): WS_TYPE_FOLDER_FILES, vol.Required("folder_id"): _FOLDER_SCHEMA})
@websocket_api.async_response
async def websocket_folder_files(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Return the files of one desktop folder with their media source ids."""
    source, folder = screenshot_root(hass)
    items = await hass.async_add_executor_job(list_folder_files, folder, msg["folder_id"])
    for item in items:
        item["media_id"] = folder_media_id(source, msg["folder_id"], item["name"])
    connection.send_result(msg["id"], {"folder": folder_media_id(source, msg["folder_id"]), "items": items})


@websocket_api.require_admin
@websocket_api.websocket_command(
    {
        vol.Required("type"): WS_TYPE_FOLDER_FILE_DELETE,
        vol.Required("folder_id"): _FOLDER_SCHEMA,
        vol.Required("name"): vol.All(str, vol.Length(min=1, max=200)),
    }
)
@websocket_api.async_response
async def websocket_folder_file_delete(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Delete one file of a desktop folder."""
    _source, folder = screenshot_root(hass)
    done = await hass.async_add_executor_job(delete_folder_file, folder, msg["folder_id"], msg["name"])
    if not done:
        connection.send_error(msg["id"], "not_found", "File not found")
        return
    connection.send_result(msg["id"], {"deleted": msg["name"]})


@websocket_api.require_admin
@websocket_api.websocket_command(
    {
        vol.Required("type"): WS_TYPE_FOLDER_IMPORT,
        vol.Required("folder_id"): _FOLDER_SCHEMA,
        vol.Required("name"): vol.All(str, vol.Length(min=1, max=120)),
    }
)
@websocket_api.async_response
async def websocket_folder_import(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Move a screenshot or drawing into a desktop folder."""
    _source, folder = screenshot_root(hass)
    try:
        name = await hass.async_add_executor_job(import_into_folder, folder, msg["folder_id"], msg["name"])
    except (ValueError, OSError) as err:
        connection.send_error(msg["id"], "not_found", str(err))
        return
    connection.send_result(msg["id"], {"name": name})


@websocket_api.require_admin
@websocket_api.websocket_command({vol.Required("type"): WS_TYPE_FOLDER_RELEASE, vol.Required("folder_id"): _FOLDER_SCHEMA})
@websocket_api.async_response
async def websocket_folder_release(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Move the files of a deleted folder back to ha-style-hub/."""
    _source, folder = screenshot_root(hass)
    try:
        moved = await hass.async_add_executor_job(release_folder, folder, msg["folder_id"])
    except OSError as err:
        connection.send_error(msg["id"], "io_error", str(err))
        return
    connection.send_result(msg["id"], {"moved": moved})


class FolderUploadView(HomeAssistantView):
    """POST one file into a desktop folder (?folder=<id>&name=<file name>)."""

    url = FOLDER_FILE_URL
    name = f"api:{DOMAIN}:folder_file"
    requires_auth = True

    def __init__(self, hass: HomeAssistant) -> None:
        """Keep a reference to Home Assistant."""
        self._hass = hass

    async def post(self, request: Any) -> Any:
        """Store an uploaded file in a desktop folder."""
        hass = self._hass
        user = request.get("hass_user")
        if user is None or not getattr(user, "is_admin", False):
            return self.json_message("Admin access required", HTTPStatus.UNAUTHORIZED)
        folder_id = request.query.get("folder", "")
        name = clean_file_name(request.query.get("name", ""))
        if not _FOLDER_ID.fullmatch(folder_id) or not name:
            return self.json_message("Folder or name missing", HTTPStatus.BAD_REQUEST)
        length = request.content_length
        if length is not None and length > FOLDER_FILE_MAX_BYTES:
            return self.json_message("File too large", HTTPStatus.REQUEST_ENTITY_TOO_LARGE)
        chunks: list[bytes] = []
        size = 0
        async for chunk in request.content.iter_chunked(65536):
            size += len(chunk)
            if size > FOLDER_FILE_MAX_BYTES:
                return self.json_message("File too large", HTTPStatus.REQUEST_ENTITY_TOO_LARGE)
            chunks.append(chunk)
        source, folder = screenshot_root(hass)
        try:
            final = await hass.async_add_executor_job(save_folder_file, folder, folder_id, name, b"".join(chunks))
        except ValueError:
            return self.json_message("Folder is full", HTTPStatus.INSUFFICIENT_STORAGE)
        except OSError as err:
            _LOGGER.error("Could not store the file: %s", err)
            return self.json_message("Could not store the file", HTTPStatus.INTERNAL_SERVER_ERROR)
        return self.json({"name": final, "size": size, "media_id": folder_media_id(source, folder_id, final)})


@callback
def async_register(hass: HomeAssistant) -> None:
    """Register the commands and the upload of the desktop tools."""
    websocket_api.async_register_command(hass, websocket_notes)
    websocket_api.async_register_command(hass, websocket_note_save)
    websocket_api.async_register_command(hass, websocket_note_delete)
    websocket_api.async_register_command(hass, websocket_screenshots)
    hass.http.register_view(ScreenshotUploadView(hass))
    websocket_api.async_register_command(hass, websocket_folder_files)
    websocket_api.async_register_command(hass, websocket_folder_file_delete)
    websocket_api.async_register_command(hass, websocket_folder_import)
    websocket_api.async_register_command(hass, websocket_folder_release)
    hass.http.register_view(FolderUploadView(hass))
