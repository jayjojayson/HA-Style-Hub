"""Explorer of the desktop view (1.6.4): browse and manage files in Home Assistant.

A small file manager for administrators, in the spirit of the Windows 11
Explorer. It works on fixed storage locations ("roots"):

* ``config``        - the configuration folder of Home Assistant (always)
* ``media``         - the local media folder
* ``share``         - the shared folder of Home Assistant OS (``/share``, 1.6.5)
* ``ssl``           - certificates (``/ssl``, 1.6.5) - view and download only
* ``addons``        - local apps (``/addons``)
* ``addon_configs`` - the configuration folders of apps (``/addon_configs``)
* ``dir_<hash>``    - further folders released in ``configuration.yaml``
  (``allowlist_external_dirs`` and additional ``media_dirs``, 1.6.5)

Only the configuration folder is reachable by default. The other roots and
hidden entries (names starting with a dot such as ``.storage``) are switched
on in the Explorer itself; the switches are stored in the settings of HA Style
Hub and checked here on every request - not only in the browser.

Every path is relative to its root, may not contain ``..`` and must stay
inside the root after resolving symbolic links. Everything is admin only.
Files are not edited here (Home Assistant has tools for that) - the Explorer
lists, creates, renames, copies, moves, deletes, uploads and downloads.
"""

from __future__ import annotations

import hashlib
import logging
import os
import re
import shutil
import stat as stat_mod
from http import HTTPStatus
from typing import Any

import voluptuous as vol
from aiohttp import web

from homeassistant.components import websocket_api
from homeassistant.components.http import HomeAssistantView
from homeassistant.core import HomeAssistant, callback

from .const import DOMAIN, EXPLORER_DIR_PATTERN, EXPLORER_DIRS_MAX, EXPLORER_EXTRA_ROOTS, EXPLORER_READONLY_ROOTS
from .runtime import get_store

_LOGGER = logging.getLogger(__name__)

EXPLORER_ROOTS = ("config", "media", "share", "ssl", "addons", "addon_configs")
_DIR_ID = re.compile(EXPLORER_DIR_PATTERN)
_FIXED_DIRS = {"share": "/share", "ssl": "/ssl", "addons": "/addons", "addon_configs": "/addon_configs"}
EXPLORER_FILE_URL = f"/api/{DOMAIN}/explorer_file"
EXPLORER_UPLOAD_URL = f"/api/{DOMAIN}/explorer_upload"
EXPLORER_UPLOAD_MAX = 1024 * 1024 * 1024  # 1 GB je Datei
EXPLORER_LIST_MAX = 5000
EXPLORER_BATCH_MAX = 500

_BAD_NAME_CHARS = set('/\\\0')


class ExplorerError(Exception):
    """A request the Explorer refuses (code + message for the browser)."""

    def __init__(self, code: str, message: str) -> None:
        super().__init__(message)
        self.code = code


# ---------------------------------------------------------------- settings / roots


def extra_dirs(hass: HomeAssistant) -> dict[str, str]:
    """Folders the administrator released in configuration.yaml: {id: folder}.

    Taken from ``allowlist_external_dirs`` and the additional ``media_dirs`` -
    never from the browser. The id is a hash of the folder, so the browser can
    only pick one of these. Folders inside a fixed location are left out.
    """
    fixed = [hass.config.config_dir, root_dir(hass, "media"), *_FIXED_DIRS.values()]
    fixed = [os.path.normpath(one) for one in fixed]
    media = getattr(hass.config, "media_dirs", None) or {}
    listed = [*(media.values() if isinstance(media, dict) else ()), *sorted(getattr(hass.config, "allowlist_external_dirs", None) or ())]
    out: dict[str, str] = {}
    for raw in listed:
        folder = os.path.normpath(str(raw))
        if not os.path.isabs(folder) or folder == os.sep:
            continue
        if any(folder == base or folder.startswith(base + os.sep) for base in fixed):
            continue
        out[f"dir_{hashlib.sha256(folder.encode()).hexdigest()[:8]}"] = folder
        if len(out) >= EXPLORER_DIRS_MAX:
            break
    return out


def explorer_settings(hass: HomeAssistant) -> tuple[set[str], bool]:
    """Return (enabled roots, hidden entries visible) from the stored settings."""
    roots: set[str] = {"config"}
    store = get_store(hass)
    settings = (store.config.get("settings") if store is not None else None) or {}
    raw = settings.get("desktop_explorer_roots")
    if isinstance(raw, list):
        roots.update(r for r in raw if isinstance(r, str) and (r in EXPLORER_EXTRA_ROOTS or _DIR_ID.fullmatch(r)))
    return roots, settings.get("desktop_explorer_hidden") is True


def root_dir(hass: HomeAssistant, root: str) -> str:
    """Absolute folder of a root (it may not exist outside Home Assistant OS)."""
    if root == "config":
        return hass.config.config_dir
    if root == "media":
        dirs = getattr(hass.config, "media_dirs", None) or {}
        if isinstance(dirs, dict) and dirs:
            key = "local" if "local" in dirs else next(iter(dirs))
            return dirs[key]
        return hass.config.path("media")
    if root in _FIXED_DIRS:
        return _FIXED_DIRS[root]
    if _DIR_ID.fullmatch(root):
        folder = extra_dirs(hass).get(root)
        if folder:
            return folder
    raise ExplorerError("unknown_root", f"Unknown storage location: {root}")


def clean_rel(rel: str) -> str:
    """Normalise a relative path ("" = the root itself) - pure, raises on tricks."""
    text = str(rel or "").replace("\\", "/").strip()
    if "\0" in text:
        raise ExplorerError("bad_path", "Invalid path")
    parts = [p for p in text.split("/") if p not in ("", ".")]
    if any(p == ".." for p in parts):
        raise ExplorerError("bad_path", "Paths may not leave their storage location")
    return "/".join(parts)


def clean_name(name: str) -> str:
    """A single file or folder name (no separators, not "." or "..")."""
    text = str(name or "").strip()
    if not text or text in (".", "..") or any(c in _BAD_NAME_CHARS for c in text) or len(text) > 255:
        raise ExplorerError("bad_name", "Invalid name")
    return text


def clean_copy_word(raw: str) -> str:
    """The word for copies ("Kopie", "Copy") - letters and spaces only."""
    return "".join(c for c in str(raw or "")[:20] if c.isalnum() or c == " ").strip() or "Copy"


def _is_hidden(rel: str) -> bool:
    return any(part.startswith(".") for part in rel.split("/") if part)


class Explorer:
    """Resolve and check paths for one request (blocking helpers)."""

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self.roots, self.hidden = explorer_settings(hass)

    def base(self, root: str) -> str:
        if root not in EXPLORER_ROOTS and not _DIR_ID.fullmatch(root):
            raise ExplorerError("unknown_root", "Unknown storage location")
        if root not in self.roots:
            raise ExplorerError("root_off", "This storage location is switched off in the Explorer settings")
        folder = root_dir(self.hass, root)
        if not os.path.isdir(folder):
            raise ExplorerError("root_missing", f"{folder} is not available in this installation")
        return os.path.realpath(folder)

    def writable(self, root: str) -> None:
        """Refuse changes in locations that are only for viewing."""
        if root in EXPLORER_READONLY_ROOTS:
            raise ExplorerError("read_only", "This storage location is read-only")

    def resolve(self, root: str, rel: str, must_exist: bool = True) -> tuple[str, str]:
        """Return (absolute path, clean relative path) inside the root."""
        base = self.base(root)
        rel = clean_rel(rel)
        if rel and not self.hidden and _is_hidden(rel):
            raise ExplorerError("hidden", "Hidden entries are switched off in the Explorer settings")
        full = os.path.realpath(os.path.join(base, rel)) if rel else base
        if full != base and not full.startswith(base + os.sep):
            raise ExplorerError("bad_path", "Paths may not leave their storage location")
        if must_exist and not os.path.lexists(os.path.join(base, rel) if rel else base):
            raise ExplorerError("not_found", "Not found")
        return full, rel


def _entry(full: str, name: str) -> dict[str, Any] | None:
    try:
        info = os.stat(full)
    except OSError:
        try:
            info = os.lstat(full)
        except OSError:
            return None
    is_dir = stat_mod.S_ISDIR(info.st_mode)
    return {
        "name": name,
        "dir": is_dir,
        "size": 0 if is_dir else info.st_size,
        "modified": int(info.st_mtime * 1000),
        "link": os.path.islink(full),
    }


def list_dir(ex: Explorer, root: str, rel: str) -> dict[str, Any]:
    """List one folder (blocking)."""
    full, rel = ex.resolve(root, rel)
    if not os.path.isdir(full):
        raise ExplorerError("not_a_folder", "Not a folder")
    items = []
    with os.scandir(full) as it:
        for one in it:
            if not ex.hidden and one.name.startswith("."):
                continue
            item = _entry(os.path.join(full, one.name), one.name)
            if item:
                items.append(item)
            if len(items) >= EXPLORER_LIST_MAX:
                break
    folders = sum(1 for i in items if i["dir"])
    return {"root": root, "path": rel, "abs": os.path.join(root_dir(ex.hass, root), rel) if rel else root_dir(ex.hass, root), "items": items, "folders": folders, "truncated": len(items) >= EXPLORER_LIST_MAX}


def _unique(folder: str, name: str, copy_word: str) -> str:
    """Windows-like: "name - Kopie", "name - Kopie (2)" … if the name is taken."""
    if not os.path.lexists(os.path.join(folder, name)):
        return name
    stem, ext = os.path.splitext(name)
    if name.startswith(".") and stem == "":
        stem, ext = name, ""
    candidate = f"{stem} - {copy_word}{ext}"
    n = 2
    while os.path.lexists(os.path.join(folder, candidate)):
        candidate = f"{stem} - {copy_word} ({n}){ext}"
        n += 1
    return candidate


def make_entry(ex: Explorer, root: str, rel: str, name: str, folder: bool) -> str:
    """Create a new folder or an empty file and return its relative path (blocking)."""
    ex.writable(root)
    parent, rel = ex.resolve(root, rel)
    name = clean_name(name)
    if not ex.hidden and name.startswith("."):
        raise ExplorerError("hidden", "Hidden entries are switched off in the Explorer settings")
    target = os.path.join(parent, name)
    if os.path.lexists(target):
        raise ExplorerError("exists", "An entry with this name already exists")
    if folder:
        os.mkdir(target)
    else:
        with open(target, "x", encoding="utf-8"):
            pass
    return f"{rel}/{name}" if rel else name


def rename_entry(ex: Explorer, root: str, rel: str, name: str) -> str:
    """Rename a file or folder inside its folder (blocking)."""
    ex.writable(root)
    full, rel = ex.resolve(root, rel)
    if not rel:
        raise ExplorerError("root", "The storage location itself cannot be renamed")
    name = clean_name(name)
    if not ex.hidden and name.startswith("."):
        raise ExplorerError("hidden", "Hidden entries are switched off in the Explorer settings")
    parent = os.path.dirname(os.path.join(ex.base(root), rel))
    target = os.path.join(parent, name)
    if os.path.lexists(target) and os.path.normcase(target) != os.path.normcase(os.path.join(ex.base(root), rel)):
        raise ExplorerError("exists", "An entry with this name already exists")
    os.rename(os.path.join(ex.base(root), rel), target)
    head = rel.rsplit("/", 1)[0] if "/" in rel else ""
    return f"{head}/{name}" if head else name


def delete_entries(ex: Explorer, root: str, rels: list[str]) -> int:
    """Delete files and folders for good (blocking)."""
    ex.writable(root)
    done = 0
    base = ex.base(root)
    for raw in rels:
        _full, rel = ex.resolve(root, raw)
        if not rel:
            raise ExplorerError("root", "The storage location itself cannot be deleted")
        path = os.path.join(base, rel)
        if os.path.isdir(path) and not os.path.islink(path):
            shutil.rmtree(path)
        else:
            os.remove(path)
        done += 1
    return done


def paste_entries(ex: Explorer, mode: str, src_root: str, rels: list[str], dst_root: str, dst_rel: str, copy_word: str) -> list[str]:
    """Copy or move entries into a folder (blocking). Returns the new names."""
    ex.writable(dst_root)
    if mode == "move":
        ex.writable(src_root)
    dst_full, dst_rel = ex.resolve(dst_root, dst_rel)
    if not os.path.isdir(dst_full):
        raise ExplorerError("not_a_folder", "The target is not a folder")
    src_base = ex.base(src_root)
    names = []
    for raw in rels:
        src_full, rel = ex.resolve(src_root, raw)
        if not rel:
            raise ExplorerError("root", "The storage location itself cannot be moved or copied")
        src_path = os.path.join(src_base, rel)
        # Nicht in sich selbst
        if os.path.isdir(src_full) and (dst_full == src_full or dst_full.startswith(src_full + os.sep)):
            raise ExplorerError("into_itself", "A folder cannot be put into itself")
        name = os.path.basename(rel)
        if mode == "move" and os.path.dirname(src_full) == dst_full:
            names.append(name)  # gleiche Stelle: nichts zu tun
            continue
        final = _unique(dst_full, name, copy_word)
        target = os.path.join(dst_full, final)
        if mode == "copy":
            if os.path.isdir(src_path) and not os.path.islink(src_path):
                shutil.copytree(src_path, target, symlinks=True)
            else:
                shutil.copy2(src_path, target, follow_symlinks=False)
        else:
            shutil.move(src_path, target)
        names.append(final)
    return names


def folder_size(ex: Explorer, root: str, rel: str) -> dict[str, int]:
    """Size, files and folders below a folder (blocking, for *Properties*)."""
    full, _rel = ex.resolve(root, rel)
    size = files = folders = 0
    for current, dirs, filenames in os.walk(full):
        if not ex.hidden:
            dirs[:] = [d for d in dirs if not d.startswith(".")]
            filenames = [f for f in filenames if not f.startswith(".")]
        folders += len(dirs)
        for name in filenames:
            files += 1
            try:
                size += os.lstat(os.path.join(current, name)).st_size
            except OSError:
                pass
        if files > 200000:
            break
    return {"size": size, "files": files, "folders": folders}


# ---------------------------------------------------------------- websocket


_ROOT = vol.All(str, vol.Any(vol.In(EXPLORER_ROOTS), vol.Match(rf"^{EXPLORER_DIR_PATTERN}$")))
_REL = vol.All(str, vol.Length(max=4096))


def _run(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any], func, *args) -> Any:
    """Run a blocking helper in the executor and answer errors uniformly."""

    async def runner() -> None:
        ex = Explorer(hass)
        try:
            result = await hass.async_add_executor_job(func, ex, *args)
        except ExplorerError as err:
            connection.send_error(msg["id"], err.code, str(err))
            return
        except FileExistsError:
            connection.send_error(msg["id"], "exists", "An entry with this name already exists")
            return
        except PermissionError as err:
            connection.send_error(msg["id"], "denied", f"Permission denied: {err.filename or ''}")
            return
        except OSError as err:
            _LOGGER.warning("Explorer: %s", err)
            connection.send_error(msg["id"], "io_error", str(err))
            return
        connection.send_result(msg["id"], result)

    return runner()


@websocket_api.require_admin
@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/explorer_roots"})
@websocket_api.async_response
async def ws_roots(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """The storage locations: switched on, available, absolute folder."""
    roots, hidden = explorer_settings(hass)

    def build() -> list[dict[str, Any]]:
        out = []
        places = [(root, root, root_dir(hass, root)) for root in EXPLORER_ROOTS]
        places += [(root, os.path.basename(folder) or folder, folder) for root, folder in extra_dirs(hass).items()]
        for root, name, folder in places:
            out.append(
                {
                    "id": root,
                    "name": name,
                    "abs": folder,
                    "enabled": root in roots,
                    "available": os.path.isdir(folder),
                    "read_only": root in EXPLORER_READONLY_ROOTS,
                }
            )
        return out

    items = await hass.async_add_executor_job(build)
    connection.send_result(msg["id"], {"roots": items, "hidden": hidden})


@websocket_api.require_admin
@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/explorer_list", vol.Required("root"): _ROOT, vol.Optional("path", default=""): _REL})
@websocket_api.async_response
async def ws_list(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """List one folder."""
    await _run(hass, connection, msg, list_dir, msg["root"], msg["path"])


@websocket_api.require_admin
@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/explorer_new",
        vol.Required("root"): _ROOT,
        vol.Optional("path", default=""): _REL,
        vol.Required("name"): vol.All(str, vol.Length(min=1, max=255)),
        vol.Optional("folder", default=True): bool,
    }
)
@websocket_api.async_response
async def ws_new(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Create a folder or an empty file."""
    await _run(hass, connection, msg, lambda ex, *a: {"path": make_entry(ex, *a)}, msg["root"], msg["path"], msg["name"], msg["folder"])


@websocket_api.require_admin
@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/explorer_rename",
        vol.Required("root"): _ROOT,
        vol.Required("path"): _REL,
        vol.Required("name"): vol.All(str, vol.Length(min=1, max=255)),
    }
)
@websocket_api.async_response
async def ws_rename(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Rename a file or folder."""
    await _run(hass, connection, msg, lambda ex, *a: {"path": rename_entry(ex, *a)}, msg["root"], msg["path"], msg["name"])


@websocket_api.require_admin
@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/explorer_delete",
        vol.Required("root"): _ROOT,
        vol.Required("paths"): vol.All([_REL], vol.Length(min=1, max=EXPLORER_BATCH_MAX)),
    }
)
@websocket_api.async_response
async def ws_delete(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Delete files and folders for good."""
    await _run(hass, connection, msg, lambda ex, *a: {"deleted": delete_entries(ex, *a)}, msg["root"], msg["paths"])


@websocket_api.require_admin
@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/explorer_paste",
        vol.Required("mode"): vol.In(("copy", "move")),
        vol.Required("src_root"): _ROOT,
        vol.Required("paths"): vol.All([_REL], vol.Length(min=1, max=EXPLORER_BATCH_MAX)),
        vol.Required("dst_root"): _ROOT,
        vol.Optional("dst_path", default=""): _REL,
        vol.Optional("copy_word", default="Copy"): vol.All(str, vol.Length(min=1, max=20)),
    }
)
@websocket_api.async_response
async def ws_paste(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Copy or move entries into a folder."""
    word = clean_copy_word(msg["copy_word"])
    await _run(
        hass, connection, msg, lambda ex, *a: {"names": paste_entries(ex, *a)}, msg["mode"], msg["src_root"], msg["paths"], msg["dst_root"], msg["dst_path"], word
    )


@websocket_api.require_admin
@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/explorer_size", vol.Required("root"): _ROOT, vol.Required("path"): _REL})
@websocket_api.async_response
async def ws_size(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Size of a folder (Properties)."""
    await _run(hass, connection, msg, folder_size, msg["root"], msg["path"])


# ---------------------------------------------------------------- http


def _admin(request: Any) -> bool:
    user = request.get("hass_user")
    return user is not None and getattr(user, "is_admin", False)


class ExplorerFileView(HomeAssistantView):
    """GET a file (?root=&path=[&download=1]) - also with a signed path."""

    url = EXPLORER_FILE_URL
    name = f"api:{DOMAIN}:explorer_file"
    requires_auth = True

    def __init__(self, hass: HomeAssistant) -> None:
        self._hass = hass

    async def get(self, request: Any) -> Any:
        if not _admin(request):
            return self.json_message("Admin access required", HTTPStatus.UNAUTHORIZED)
        ex = Explorer(self._hass)
        try:
            full, rel = await self._hass.async_add_executor_job(ex.resolve, request.query.get("root", ""), request.query.get("path", ""))
        except ExplorerError as err:
            return self.json_message(str(err), HTTPStatus.FORBIDDEN if err.code in ("root_off", "hidden", "bad_path") else HTTPStatus.NOT_FOUND)
        if not await self._hass.async_add_executor_job(os.path.isfile, full):
            return self.json_message("Not a file", HTTPStatus.NOT_FOUND)
        headers = {"Cache-Control": "no-store", "X-Content-Type-Options": "nosniff"}
        name = os.path.basename(rel).replace('"', "")
        if request.query.get("download") == "1":
            headers["Content-Disposition"] = f'attachment; filename="{name}"'
        else:
            # Nur ansehen: keine Skripte der Datei im Kontext von Home Assistant
            headers["Content-Security-Policy"] = "default-src 'none'; img-src 'self' data:; media-src 'self'; style-src 'unsafe-inline'; sandbox"
        return web.FileResponse(full, headers=headers)


class ExplorerUploadView(HomeAssistantView):
    """POST one file into a folder (?root=&path=&name=) - streamed to disk."""

    url = EXPLORER_UPLOAD_URL
    name = f"api:{DOMAIN}:explorer_upload"
    requires_auth = True

    def __init__(self, hass: HomeAssistant) -> None:
        self._hass = hass

    async def post(self, request: Any) -> Any:
        hass = self._hass
        if not _admin(request):
            return self.json_message("Admin access required", HTTPStatus.UNAUTHORIZED)
        ex = Explorer(hass)
        try:
            ex.writable(request.query.get("root", ""))
            folder, rel = await hass.async_add_executor_job(ex.resolve, request.query.get("root", ""), request.query.get("path", ""))
            name = clean_name(request.query.get("name", ""))
            if not ex.hidden and name.startswith("."):
                raise ExplorerError("hidden", "Hidden entries are switched off in the Explorer settings")
        except ExplorerError as err:
            return self.json_message(str(err), HTTPStatus.BAD_REQUEST)
        if not await hass.async_add_executor_job(os.path.isdir, folder):
            return self.json_message("Not a folder", HTTPStatus.BAD_REQUEST)
        length = request.content_length
        if length is not None and length > EXPLORER_UPLOAD_MAX:
            return self.json_message("File too large", HTTPStatus.REQUEST_ENTITY_TOO_LARGE)
        final = await hass.async_add_executor_job(_unique, folder, name, clean_copy_word(request.query.get("copy_word", "")))
        tmp = os.path.join(folder, f".{final}.upload")
        size = 0
        handle = await hass.async_add_executor_job(open, tmp, "wb")
        try:
            async for chunk in request.content.iter_chunked(262144):
                size += len(chunk)
                if size > EXPLORER_UPLOAD_MAX:
                    raise ExplorerError("too_large", "File too large")
                await hass.async_add_executor_job(handle.write, chunk)
            await hass.async_add_executor_job(handle.close)
            await hass.async_add_executor_job(os.replace, tmp, os.path.join(folder, final))
        except (ExplorerError, OSError) as err:
            await hass.async_add_executor_job(handle.close)
            await hass.async_add_executor_job(lambda: os.path.exists(tmp) and os.remove(tmp))
            return self.json_message(str(err), HTTPStatus.REQUEST_ENTITY_TOO_LARGE if isinstance(err, ExplorerError) else HTTPStatus.INTERNAL_SERVER_ERROR)
        return self.json({"name": final, "size": size, "path": f"{rel}/{final}" if rel else final})


@callback
def async_register(hass: HomeAssistant) -> None:
    """Register the commands and views of the Explorer (once)."""
    for handler in (ws_roots, ws_list, ws_new, ws_rename, ws_delete, ws_paste, ws_size):
        websocket_api.async_register_command(hass, handler)
    hass.http.register_view(ExplorerFileView(hass))
    hass.http.register_view(ExplorerUploadView(hass))
