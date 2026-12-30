"""Persistent storage for the HA Style Hub configuration."""

from __future__ import annotations

import json
import logging
import math
import re
from datetime import datetime, timezone
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store

from .card_yaml import parse_card_yaml
from .theme import clean_custom_vars
from .const import (
    DEFAULT_APPEARANCE,
    DEFAULT_ADVANCED,
    DEFAULT_FAVORITE,
    DEFAULT_HEADER,
    FAVORITES_PLACES,
    MONITOR_PLACES,
    COUNT_ITEMS,
    MONITOR_SENSORS_MAX,
    HEADER_LINKS_MAX,
    HEADER_MENU_LINKS_MAX,
    HEADER_TAB_STYLES,
    MENU_PATHS_MAX,
    DEFAULT_HEADING,
    DEFAULT_ITEM,
    DEFAULT_LAYOUT,
    DEFAULT_SETTINGS,
    DESKTOP_ALIGNS,
    DESKTOP_COLORS_MAX,
    DESKTOP_GRID_MAX,
    DESKTOP_PARTICLES_CHOICES,
    DESKTOP_PARTICLES_RANGES,
    DESKTOP_START_CATS,
    DESKTOP_START_MAX,
    DESKTOP_TOOLS,
    EXPLORER_DIR_PATTERN,
    EXPLORER_DIRS_MAX,
    EXPLORER_EXTRA_ROOTS,
    DESKTOP_ICONS_MAX,
    DESKTOP_FOLDERS_MAX,
    DESKTOP_FOLDER_ITEMS_MAX,
    DESKTOP_PINNED_MAX,
    DESKTOP_POSITIONS,
    DESKTOP_SYSTEM_ITEMS,
    DESKTOP_TRAY,
    DESKTOP_TRAY_ENTITIES_MAX,
    DESKTOP_WIDGET_TYPES,
    DESKTOP_WIDGETS_MAX,
    DESKTOP_CARD_WIDTH_MAX,
    DESKTOP_CARDS_MAX,
    LIST_SHADOW_MAX,
    HIDE_FOR_MAX,
    INFO_TEMPLATE_MAX,
    INFO_TYPES,
    CARD_BORDER_TWO_SIDES,
    DASH_DIRECTIONS,
    DASH_IMAGE_SIZES,
    DASH_MOTION_SPEEDS,
    DASH_MOTIONS,
    DEFAULT_THEME,
    HISTORY_MAX,
    HISTORY_STORAGE_KEY,
    HISTORY_STORAGE_VERSION,
    KEY_PREFIX_HEADING,
    KEY_PREFIX_POPUP,
    POPUP_LINKS_MAX,
    EXTERNAL_URL_MAX,
    POPUP_CARD_MAX,
    POPUP_CONTENTS,
    POPUP_SIZE_MAX,
    DEFAULT_POPUP,
    LEGACY_THEME_NAME,
    STORAGE_KEY,
    STORAGE_VERSION,
    THEME_EXTRAS,
    THEME_VARIABLES,
    default_config,
    is_media_url,
)

_LOGGER = logging.getLogger(__name__)


def _merge_section(defaults: dict[str, Any], data: Any) -> dict[str, Any]:
    """Return defaults updated with the known keys of data.

    Unknown keys are dropped on purpose so that a configuration written by a
    newer version cannot inject arbitrary values into the frontend.
    """
    merged = dict(defaults)
    if isinstance(data, dict):
        for key, value in data.items():
            if key in merged:
                merged[key] = value
    return merged


# Nur Pfade innerhalb von Home Assistant, wie im Injector (LINK_PATH).
_LINK_PATH = re.compile(r"/(?!/)[A-Za-z0-9_\-./?=&%#~+]*")
_ICON_NAME = re.compile(r"[a-z0-9-]+:[a-z0-9-]+", re.IGNORECASE)
# Externe Adresse (1.5.7), wie im Injector (EXTERNAL_URL): nur http(s), ein
# Rechnername, danach nur Zeichen, die in einer Adresse ohne Maskierung
# vorkommen - keine Anfuehrungszeichen, Leerzeichen oder spitzen Klammern.
_EXTERNAL_URL = re.compile(r"https?://[A-Za-z0-9][A-Za-z0-9\-._~:/?#\[\]@!$&()*+,;=%]*", re.IGNORECASE)


# Benutzer-IDs von Home Assistant (1.5.8): hex, ohne Sonderzeichen.
_USER_ID = re.compile(r"[A-Za-z0-9_-]{1,64}")
# Entitaets-IDs fuer die Infozeile (1.5.9), z. B. sensor.processor_use.
_ENTITY_ID = re.compile(r"[a-z0-9_]+\.[a-z0-9_]+")


def _clean_user_ids(raw: Any) -> list[str]:
    """Return the user ids an entry is hidden for - unique, at most HIDE_FOR_MAX."""
    ids: list[str] = []
    if not isinstance(raw, list):
        return ids
    for one in raw:
        if isinstance(one, str) and _USER_ID.fullmatch(one) and one not in ids:
            ids.append(one)
        if len(ids) >= HIDE_FOR_MAX:
            break
    return ids


def _is_external_url(value: Any) -> bool:
    """Return True for a web address that may be opened from the sidebar."""
    return (
        isinstance(value, str)
        and len(value) <= EXTERNAL_URL_MAX
        and _EXTERNAL_URL.fullmatch(value) is not None
    )


def _clean_header_links(
    raw: Any,
    limit: int = HEADER_LINKS_MAX,
    entities: bool = False,
    external: bool = False,
) -> list[dict[str, str]]:
    """Return the links of the dashboard header as a clean list.

    The list is the only value of the header that is not a plain value, so it
    is checked here: every entry needs a path inside Home Assistant, each path
    appears once, and name, icon and color are short strings. Whatever does not
    fit is dropped rather than passed on to the frontend.

    With entities (only the header, 1.5.4) an entry may show the state of an
    entity instead: {"path": "", "entity": "sensor.x", ...}, each entity once.
    It has two more keys: value_color (color of the value; color is the
    icon) and value_only (the value without an icon).

    With external (only popups, 1.5.7) the path may also be a web address
    (http / https), up to EXTERNAL_URL_MAX characters.
    """
    links: list[dict[str, str]] = []
    if not isinstance(raw, list):
        return links
    seen: set[str] = set()
    for one in raw:
        if not isinstance(one, dict):
            continue
        entity = one.get("entity")
        if entities and isinstance(entity, str) and entity.strip():
            entity = entity.strip()
            if not _ENTITY_ID.fullmatch(entity) or f"entity:{entity}" in seen:
                continue
            seen.add(f"entity:{entity}")
            name = one.get("name")
            icon = one.get("icon")
            color = one.get("color")
            value_color = one.get("value_color")
            links.append(
                {
                    "path": "",
                    "entity": entity,
                    "name": name.strip()[:60] if isinstance(name, str) else "",
                    "icon": icon if isinstance(icon, str) and _ICON_NAME.fullmatch(icon) else "",
                    "color": color.strip()[:80] if isinstance(color, str) else "",
                    "value_color": value_color.strip()[:80] if isinstance(value_color, str) else "",
                    "value_only": one.get("value_only") is True,
                }
            )
            if len(links) >= limit:
                break
            continue
        path = one.get("path")
        if not isinstance(path, str) or path in seen:
            continue
        inside = len(path) <= 200 and path != "/" and _LINK_PATH.fullmatch(path)
        if not inside and not (external and _is_external_url(path)):
            continue
        seen.add(path)
        name = one.get("name")
        icon = one.get("icon")
        color = one.get("color")
        links.append(
            {
                "path": path,
                "name": name.strip()[:60] if isinstance(name, str) else "",
                "icon": icon if isinstance(icon, str) and _ICON_NAME.fullmatch(icon) else "",
                "color": color.strip()[:80] if isinstance(color, str) else "",
            }
        )
        if len(links) >= limit:
            break
    return links


def _clean_menu_links(raw: Any) -> list[dict[str, Any]]:
    """Return the entries of the header's drop-down menu (1.6.1).

    Links are checked like the links of a popup (web addresses allowed) and
    keep their color. A group ({"group": True, name, icon, color}) is a
    title between the links; it has no target. At most HEADER_MENU_LINKS_MAX
    entries, each path once.
    """
    entries: list[dict[str, Any]] = []
    if not isinstance(raw, list):
        return entries
    seen: set[str] = set()
    for one in raw:
        if len(entries) >= HEADER_MENU_LINKS_MAX:
            break
        if not isinstance(one, dict):
            continue
        if one.get("group") is True:
            name = one.get("name")
            icon = one.get("icon")
            color = one.get("color")
            entries.append(
                {
                    "group": True,
                    "path": "",
                    "name": name.strip()[:60] if isinstance(name, str) else "",
                    "icon": icon if isinstance(icon, str) and _ICON_NAME.fullmatch(icon) else "",
                    "color": color.strip()[:80] if isinstance(color, str) else "",
                }
            )
            continue
        clean = _clean_header_links([one], 1, external=True)
        if clean and clean[0]["path"] not in seen:
            seen.add(clean[0]["path"])
            entries.append(clean[0])
    return entries


def _clean_popup_links(raw: Any) -> list[dict[str, str]]:
    """Return the links of a popup entry (1.5.1): path, name and icon.

    Checked like the links of the header, at most POPUP_LINKS_MAX. Unlike
    there, a link may also be an external web address (1.5.7).
    """
    return [
        {"path": link["path"], "name": link["name"], "icon": link["icon"]}
        for link in _clean_header_links(raw, POPUP_LINKS_MAX, external=True)
    ]


def _clean_popup_card(entry: dict[str, Any]) -> None:
    """Check content, card and window size of a popup entry (1.5.3), in place.

    The card is stored twice: the YAML as typed (for editing) and the parsed
    configuration (for Home Assistant). Each is limited to POPUP_CARD_MAX
    bytes; a card needs a "type". A valid YAML is parsed here again, so the
    stored card always matches it. Anything else falls back to the default.
    """
    if entry.get("content") not in POPUP_CONTENTS:
        entry["content"] = "links"
    # 1.5.7: the web address of a popup that shows a website (same rule as
    # for the external links); anything else is dropped.
    if not _is_external_url(entry.get("url")):
        entry["url"] = ""
    text = entry.get("card_yaml")
    if not isinstance(text, str) or len(text.encode("utf-8")) > POPUP_CARD_MAX:
        entry["card_yaml"] = ""
    elif text.strip():
        # The YAML decides, read by Home Assistant's own parser. While it has
        # an error, the last valid card the panel sent stays.
        parsed = parse_card_yaml(text)
        if parsed["ok"]:
            entry["card"] = parsed["card"]
    card = entry.get("card")
    try:
        size = len(json.dumps(card, ensure_ascii=False).encode("utf-8"))
    except (TypeError, ValueError):
        size = POPUP_CARD_MAX + 1
    if (
        not isinstance(card, dict)
        or not isinstance(card.get("type"), str)
        or not card["type"].strip()
        or size > POPUP_CARD_MAX
    ):
        entry["card"] = {}
    for key in ("width", "height"):
        value = entry.get(key)
        if isinstance(value, bool) or not isinstance(value, (int, float)) or not math.isfinite(value):
            entry[key] = 0
        else:
            entry[key] = max(0, min(POPUP_SIZE_MAX, round(value)))


def _clean_favorites(raw: Any) -> list[dict[str, Any]]:
    """Return the favourites of the settings page as a clean list.

    Path, name, icon and icon color are checked like the links of the header;
    the look of each favourite (colors, height, border, corners) gets the keys
    of DEFAULT_FAVORITE. Colors are short strings, sizes whole numbers where
    -1 means "as given" - anything else falls back to the default.
    """
    favorites: list[dict[str, Any]] = []
    raw_list = raw if isinstance(raw, list) else []
    # The first entry of a path counts, like in _clean_header_links.
    by_path: dict[Any, dict[str, Any]] = {}
    for one in raw_list:
        if isinstance(one, dict) and isinstance(one.get("path"), str):
            by_path.setdefault(one["path"], one)
    for link in _clean_header_links(raw_list):
        source = by_path.get(link["path"], {})
        clean = {**DEFAULT_FAVORITE, **link}
        for key, default in DEFAULT_FAVORITE.items():
            if key in link:
                continue
            value = source.get(key)
            if isinstance(default, bool):
                clean[key] = value if isinstance(value, bool) else default
            elif isinstance(default, int):
                limit = 200 if key.startswith("radius") else 80
                if (
                    isinstance(value, (int, float))
                    and not isinstance(value, bool)
                    and -1 <= value <= limit
                ):
                    clean[key] = int(value)
                else:
                    clean[key] = default
            else:
                clean[key] = value.strip()[:80] if isinstance(value, str) else default
        favorites.append(clean)
    return favorites


_MENU_ITEM_KEYS = {"name": 60, "icon": 60, "icon_color": 80, "icon_background": 80}
_ENTITY_ID = re.compile(r"[a-z0-9_]+\.[a-z0-9_]+")


def _clean_menu_items(raw: Any) -> dict[str, dict[str, Any]]:
    """Return the per entry settings of the menu (1.4.8), like cleanMenuItems.

    Name, icon (1.5.5), icon color and background of the icon box as short
    strings, hide_sub as a flag; an entry without any of them is dropped.
    """
    items: dict[str, dict[str, Any]] = {}
    if not isinstance(raw, dict):
        return items
    for path, one in list(raw.items())[:80]:
        if (
            not isinstance(path, str)
            or path == "/"
            or len(path) > 200
            or not _LINK_PATH.fullmatch(path)
            or not isinstance(one, dict)
        ):
            continue
        clean: dict[str, Any] = {}
        for key, limit in _MENU_ITEM_KEYS.items():
            value = one.get(key)
            if isinstance(value, str) and value.strip():
                clean[key] = value.strip()[:limit]
        # 1.5.5: an own icon, only as an icon name (mdi:...)
        if "icon" in clean and not _ICON_NAME.fullmatch(clean["icon"]):
            del clean["icon"]
        if one.get("hide_sub") is True:
            clean["hide_sub"] = True
        if clean:
            items[path] = clean
    return items


def _clean_sensors(raw: Any) -> list[dict[str, str]]:
    """Return the own values of the system monitor (1.4.8), like cleanSensors."""
    sensors: list[dict[str, str]] = []
    if not isinstance(raw, list):
        return sensors
    for one in raw:
        if len(sensors) >= MONITOR_SENSORS_MAX:
            break
        entity = one.get("entity") if isinstance(one, dict) else None
        if not isinstance(entity, str) or not _ENTITY_ID.fullmatch(entity.strip()):
            continue
        entity = entity.strip()
        if any(sensor["entity"] == entity for sensor in sensors):
            continue
        name = one.get("name")
        sensors.append({"entity": entity, "name": name.strip()[:40] if isinstance(name, str) else ""})
    return sensors


def _clean_paths(raw: Any) -> list[str]:
    """Return a list of paths inside Home Assistant, each one once."""
    paths: list[str] = []
    if not isinstance(raw, list):
        return paths
    for one in raw:
        if (
            isinstance(one, str)
            and len(one) <= 200
            and one != "/"
            and _LINK_PATH.fullmatch(one)
            and one not in paths
        ):
            paths.append(one)
            if len(paths) >= MENU_PATHS_MAX:
                break
    return paths


_DESKTOP_WIDGET_ID = re.compile(r"[a-z0-9]{1,12}")
_HEX_COLOR6 = re.compile(r"#[0-9a-fA-F]{6}")
_EXPLORER_DIR = re.compile(EXPLORER_DIR_PATTERN)
_CAMERA_ID = re.compile(r"camera\.[a-z0-9_]{1,240}")


def _clean_css_text(raw: Any, limit: int = 400) -> str:
    """A CSS value that cannot break out of its rule (like cssValue in the desktop)."""
    text = raw.strip() if isinstance(raw, str) else ""
    if not text or len(text) > limit or any(char in text for char in ";{}<>\\\n\r") or "/*" in text:
        return ""
    depth = 0
    for char in text:
        if char == "(":
            depth += 1
        elif char == ")":
            depth -= 1
            if depth < 0:
                return ""
    return text if depth == 0 else ""


def _clean_list(raw: Any, limit: int, test: Any) -> list[str]:
    """Strings that pass test, each once, at most limit."""
    out: list[str] = []
    if not isinstance(raw, list):
        return out
    for one in raw:
        if isinstance(one, str) and test(one) and one not in out:
            out.append(one)
            if len(out) >= limit:
                break
    return out


_FOLDER_ID = re.compile(r"[a-z0-9]{1,16}")
_MDI_ICON = re.compile(r"mdi:[a-z0-9-]{1,60}")


def _desktop_path(value: str) -> bool:
    """A page of Home Assistant, (1.6.4) a tool or a folder of the desktop."""
    if value.startswith("tool:"):
        return value[5:] in DESKTOP_TOOLS
    if value.startswith("folder:"):
        return bool(_FOLDER_ID.fullmatch(value[7:]))
    return len(value) <= 200 and value != "/" and bool(_LINK_PATH.fullmatch(value))


def _clean_desktop_widgets(raw: Any) -> list[dict[str, Any]]:
    """Return the widgets of the desktop view (1.6.4) as a clean list.

    A widget of the type "card" carries a card of Home Assistant (the
    configuration as the card editor made it). It needs a "type", may take at
    most POPUP_CARD_MAX bytes and all cards together at most DESKTOP_CARDS_MAX;
    a card beyond that is dropped with its widget.
    """
    widgets: list[dict[str, Any]] = []
    if not isinstance(raw, list):
        return widgets
    seen: set[str] = set()
    cards_size = 0
    for one in raw:
        if len(widgets) >= DESKTOP_WIDGETS_MAX:
            break
        if not isinstance(one, dict) or one.get("type") not in DESKTOP_WIDGET_TYPES:
            continue
        kind = one["type"]
        card: dict[str, Any] | None = None
        if kind == "card":
            card = one.get("card")
            try:
                size = len(json.dumps(card, ensure_ascii=False).encode("utf-8"))
            except (TypeError, ValueError):
                continue
            if (
                not isinstance(card, dict)
                or not isinstance(card.get("type"), str)
                or not card["type"].strip()
                or len(card["type"]) > 200
                or size > POPUP_CARD_MAX
                or cards_size + size > DESKTOP_CARDS_MAX
            ):
                continue
            cards_size += size
        wid = one.get("id")
        if not isinstance(wid, str) or not _DESKTOP_WIDGET_ID.fullmatch(wid) or wid in seen:
            counter = len(widgets)
            wid = f"w{counter}"
            while wid in seen:
                counter += 1
                wid = f"w{counter}"
        seen.add(wid)

        def _frac(value: Any, fallback: float) -> float:
            if isinstance(value, bool) or not isinstance(value, (int, float)) or not math.isfinite(value):
                return fallback
            return round(min(1.0, max(0.0, float(value))), 4)

        width = one.get("w")
        width = int(width) if isinstance(width, (int, float)) and not isinstance(width, bool) and math.isfinite(width) else 300
        title = one.get("title")
        if kind == "system":
            items = _clean_list(one.get("items"), len(DESKTOP_SYSTEM_ITEMS), lambda v: v in DESKTOP_SYSTEM_ITEMS)
        elif kind == "entities":
            items = _clean_list(one.get("items"), 8, lambda v: len(v) <= 255 and bool(_ENTITY_ID.fullmatch(v)))
        elif kind == "camera":
            # 1.6.5: eine Kamera je Widget
            items = _clean_list(one.get("items"), 1, lambda v: bool(_CAMERA_ID.fullmatch(v)))
        else:
            items = []
        entry: dict[str, Any] = {
            "id": wid,
            "type": kind,
            "x": _frac(one.get("x"), 0.6),
            "y": _frac(one.get("y"), 0.05),
            "w": max(180, min(DESKTOP_CARD_WIDTH_MAX, width)),
            "title": title.strip()[:40] if isinstance(title, str) else "",
            "items": items,
        }
        if card is not None:
            entry["card"] = card
        if one.get("collapsed") is True:
            entry["collapsed"] = True
        if kind == "system" and one.get("chart") is False:
            entry["chart"] = False
        if kind == "camera" and one.get("live") is False:
            entry["live"] = False
        widgets.append(entry)
    return widgets


def _clean_desktop_image(image: Any) -> str:
    """A picture: path in Home Assistant or http(s) address, "" if unusable."""
    image = image.strip() if isinstance(image, str) else ""
    if image and not (
        (len(image) <= 500 and _LINK_PATH.fullmatch(image)) or (len(image) <= EXTERNAL_URL_MAX and _EXTERNAL_URL.fullmatch(image))
    ):
        return ""
    return image


def _clean_desktop_particles(settings: dict[str, Any]) -> None:
    """Check the particles of the desktop background (1.6.5), in place."""
    prefix = "desktop_particles"
    for name, (low, high) in DESKTOP_PARTICLES_RANGES.items():
        key = f"{prefix}_{name}"
        value = settings.get(key)
        good = isinstance(value, (int, float)) and not isinstance(value, bool) and math.isfinite(value)
        settings[key] = max(low, min(high, int(value))) if good else DEFAULT_SETTINGS[key]
    for name, allowed in DESKTOP_PARTICLES_CHOICES.items():
        key = f"{prefix}_{name}"
        if settings.get(key) not in allowed:
            settings[key] = DEFAULT_SETTINGS[key]
    for name in ("color", "line_color", "stroke_color"):
        key = f"{prefix}_{name}"
        value = settings.get(key)
        value = value.strip() if isinstance(value, str) else ""
        settings[key] = value.lower() if _HEX_COLOR6.fullmatch(value) else ""
    settings[f"{prefix}_image"] = _clean_desktop_image(settings.get(f"{prefix}_image"))
    for key, default in DEFAULT_SETTINGS.items():
        if key.startswith(prefix) and isinstance(default, bool) and not isinstance(settings.get(key), bool):
            settings[key] = default


def _clean_desktop(settings: dict[str, Any]) -> None:
    """Check the values of the desktop view (1.6.4), in place."""
    if settings.get("desktop_taskbar_position") not in DESKTOP_POSITIONS:
        settings["desktop_taskbar_position"] = DEFAULT_SETTINGS["desktop_taskbar_position"]
    if settings.get("desktop_taskbar_align") not in DESKTOP_ALIGNS:
        settings["desktop_taskbar_align"] = DEFAULT_SETTINGS["desktop_taskbar_align"]
    size = settings.get("desktop_taskbar_size")
    size = int(size) if isinstance(size, (int, float)) and not isinstance(size, bool) and math.isfinite(size) else 48
    settings["desktop_taskbar_size"] = max(36, min(72, size))
    for key in ("desktop_taskbar_background", "desktop_background", "desktop_background2"):
        settings[key] = _clean_css_text(settings.get(key))
    angle = settings.get("desktop_background_angle")
    angle = int(angle) if isinstance(angle, (int, float)) and not isinstance(angle, bool) and math.isfinite(angle) else 135
    settings["desktop_background_angle"] = max(0, min(360, angle))
    settings["desktop_image"] = _clean_desktop_image(settings.get("desktop_image"))
    _clean_desktop_particles(settings)
    for key in (
        "desktop_taskbar_transparent",
        "desktop_taskbar_preview",
        "desktop_sidebar",
        "desktop_multi_window",
        "desktop_radio_keep",
        "desktop_clock_date",
        "desktop_clock_seconds",
        "desktop_logo",
        "desktop_explorer_hidden",
    ):
        if not isinstance(settings.get(key), bool):
            settings[key] = DEFAULT_SETTINGS[key]
    settings["desktop_tray"] = (
        _clean_list(settings.get("desktop_tray"), len(DESKTOP_TRAY), lambda v: v in DESKTOP_TRAY)
        if isinstance(settings.get("desktop_tray"), list)
        else list(DEFAULT_SETTINGS["desktop_tray"])
    )
    settings["desktop_tray_entities"] = _clean_list(
        settings.get("desktop_tray_entities"),
        DESKTOP_TRAY_ENTITIES_MAX,
        lambda v: len(v) <= 255 and bool(_ENTITY_ID.fullmatch(v)),
    )
    # 1.6.4: Explorer - zugeschaltete Speicherorte
    settings["desktop_explorer_roots"] = _clean_list(
        settings.get("desktop_explorer_roots"),
        len(EXPLORER_EXTRA_ROOTS) + EXPLORER_DIRS_MAX,
        lambda v: v in EXPLORER_EXTRA_ROOTS or bool(_EXPLORER_DIR.fullmatch(v)),
    )
    # 1.6.4: Ordner - darin Programme (keine Ordner im Ordner)
    folders: list[dict[str, Any]] = []
    raw_folders = settings.get("desktop_folders")
    for one in raw_folders if isinstance(raw_folders, list) else []:
        if len(folders) >= DESKTOP_FOLDERS_MAX:
            break
        if not isinstance(one, dict) or not isinstance(one.get("id"), str) or not _FOLDER_ID.fullmatch(one["id"]):
            continue
        if any(f["id"] == one["id"] for f in folders):
            continue
        name = one.get("name")
        icon = one.get("icon")
        color = one.get("color")
        folders.append(
            {
                "id": one["id"],
                "name": name.strip()[:40] if isinstance(name, str) else "",
                "icon": icon if isinstance(icon, str) and _MDI_ICON.fullmatch(icon) else "mdi:folder",
                "color": color.lower() if isinstance(color, str) and _HEX_COLOR6.fullmatch(color) else "",
                "items": _clean_list(
                    one.get("items"),
                    DESKTOP_FOLDER_ITEMS_MAX,
                    lambda v: _desktop_path(v) and not v.startswith("folder:"),
                ),
            }
        )
    settings["desktop_folders"] = folders
    folder_ids = {f["id"] for f in folders}

    def _known(value: str) -> bool:
        return _desktop_path(value) and (not value.startswith("folder:") or value[7:] in folder_ids)

    settings["desktop_pinned"] = _clean_list(settings.get("desktop_pinned"), DESKTOP_PINNED_MAX, _known)
    settings["desktop_icons"] = _clean_list(settings.get("desktop_icons"), DESKTOP_ICONS_MAX, _known)
    settings["desktop_widgets"] = _clean_desktop_widgets(settings.get("desktop_widgets"))
    # 1.6.4: Lage der Symbole - nur fuer Symbole, die auf dem Desktop liegen
    grid = settings.get("desktop_icon_grid")
    clean_grid: dict[str, list[int]] = {}
    if isinstance(grid, dict):
        for key, cell in grid.items():
            if (
                key in settings["desktop_icons"]
                and isinstance(cell, list)
                and len(cell) == 2
                and all(isinstance(n, int) and not isinstance(n, bool) and 0 <= n < DESKTOP_GRID_MAX for n in cell)
            ):
                clean_grid[key] = [cell[0], cell[1]]
    settings["desktop_icon_grid"] = clean_grid
    # 1.6.4: eigene Farben der Symbole - nur #rrggbb, nur fuer Programme
    colors = settings.get("desktop_icon_colors")
    clean_colors: dict[str, str] = {}
    if isinstance(colors, dict):
        for key, value in colors.items():
            if len(clean_colors) >= DESKTOP_COLORS_MAX:
                break
            if isinstance(key, str) and _desktop_path(key) and isinstance(value, str) and _HEX_COLOR6.fullmatch(value):
                clean_colors[key] = value.lower()
    settings["desktop_icon_colors"] = clean_colors
    # 1.6.5: Reihenfolge im Startmenue je Kategorie
    order = settings.get("desktop_start_order")
    clean_order: dict[str, list[str]] = {}
    if isinstance(order, dict):
        for cat in DESKTOP_START_CATS:
            paths = _clean_list(order.get(cat), DESKTOP_START_MAX, lambda v: _desktop_path(v) and not v.startswith("folder:"))
            if paths:
                clean_order[cat] = paths
    settings["desktop_start_order"] = clean_order


# 1.6.0: Farben der Bewegung - Hex, rgb()/hsl(), Namen oder var(--x); nichts,
# was eine CSS-Angabe beenden koennte (wie MOTION_COLOR im Injector).
_MOTION_COLOR = re.compile(r"[#a-zA-Z0-9(),.%\s/-]{1,80}")


def _clean_background(values: dict[str, Any]) -> None:
    """Drop invalid values of the dashboard background extras (in place).

    The second color, the direction and the image are put into a CSS
    background. A direction or size outside the list, a second color with
    characters that end a declaration, or an image that is not one of the files
    the upload produced is thrown away instead of being passed on.
    """
    # "to bottom" and "cover" are what an empty value means; the panel shows
    # the empty entry for them, so they are not kept as a second spelling.
    if values.get("dash_direction") not in DASH_DIRECTIONS or (
        values.get("dash_direction") == "to bottom"
    ):
        values.pop("dash_direction", None)
    if values.get("dash_image_size") not in DASH_IMAGE_SIZES or (
        values.get("dash_image_size") == "cover"
    ):
        values.pop("dash_image_size", None)
    if not is_media_url(values.get("dash_image")):
        values.pop("dash_image", None)
    # 1.6.0: bewegter Hintergrund - nur die bekannten Arten und Tempi
    if values.get("dash_motion") not in DASH_MOTIONS:
        values.pop("dash_motion", None)
    if values.get("dash_motion_speed") not in DASH_MOTION_SPEEDS:
        values.pop("dash_motion_speed", None)
    for key in ("dash_motion_color1", "dash_motion_color2", "dash_motion_color3"):
        if not isinstance(values.get(key), str) or not _MOTION_COLOR.fullmatch(values[key].strip()):
            values.pop(key, None)
    color = values.get("dash_color2")
    if isinstance(color, str) and any(char in color for char in ";{}<>\"'\\\n"):
        values.pop("dash_color2", None)
    # 1.6.1: zweifarbiger Kartenrahmen - eine Farbe ohne Zeichen, die eine
    # Deklaration beenden, und nur die bekannten Aufteilungen
    # 1.6.2: App-Rahmen - Farben ohne Zeichen, die eine Deklaration beenden,
    # Abstand 0..48 und Ecken 0..64 px
    for key in ("app_frame_color", "app_frame_line"):
        color = values.get(key)
        if isinstance(color, str) and any(char in color for char in ";{}<>\"'\\\n"):
            values.pop(key, None)
    for key, top in (("app_frame_gap", 48), ("app_frame_radius", 64)):
        if key in values:
            try:
                number = float(values[key])
            except (TypeError, ValueError):
                values.pop(key, None)
                continue
            if not math.isfinite(number):
                values.pop(key, None)
                continue
            values[key] = str(int(min(max(number, 0), top)))
    color = values.get("card_border_color2")
    if isinstance(color, str) and any(char in color for char in ";{}<>\"'\\\n"):
        values.pop("card_border_color2", None)
    if values.get("card_border_two_sides") not in CARD_BORDER_TWO_SIDES or not values.get("card_border_two_sides"):
        values.pop("card_border_two_sides", None)


def _clean_dash_particles(values: dict[str, Any]) -> None:
    """Check the particles of the dashboards (1.6.5), in place.

    Kept is only what differs from the default - a theme without particles
    stays as small as before.
    """
    prefix = "dash_particles"
    for name, (low, high) in DESKTOP_PARTICLES_RANGES.items():
        key = f"{prefix}_{name}"
        try:
            values[key] = str(int(max(low, min(high, float(values[key])))))
        except (KeyError, TypeError, ValueError, OverflowError):
            values.pop(key, None)
    for name, allowed in DESKTOP_PARTICLES_CHOICES.items():
        if values.get(f"{prefix}_{name}") not in allowed:
            values.pop(f"{prefix}_{name}", None)
    for name in ("color", "line_color", "stroke_color"):
        key = f"{prefix}_{name}"
        if not _HEX_COLOR6.fullmatch(str(values.get(key) or "")):
            values.pop(key, None)
    if not _clean_desktop_image(values.get(f"{prefix}_image")):
        values.pop(f"{prefix}_image", None)
    for key, default in THEME_EXTRAS.items():
        if key.startswith(f"{prefix}_") and key in values and values[key] == default:
            del values[key]


def _merge_theme(data: Any) -> dict[str, Any]:
    """Return a sanitised theme section.

    Only the variables from THEME_VARIABLES survive, and only as strings -
    whatever ends up here is handed to the frontend as CSS, so nothing else is
    allowed through.
    """
    theme: dict[str, Any] = {
        "enabled": bool(DEFAULT_THEME["enabled"]),
        "name": str(DEFAULT_THEME["name"]),
        "set_default": bool(DEFAULT_THEME["set_default"]),
        "dark": {},
        "light": {},
        "custom": {"dark": [], "light": []},
        "bind_bubble": False,
        "bind_mushroom": False,
    }
    if not isinstance(data, dict):
        return theme

    # 1.6.0: Bubble Card / Mushroom anbinden
    theme["bind_bubble"] = bool(data.get("bind_bubble", False))
    theme["bind_mushroom"] = bool(data.get("bind_mushroom", False))

    # 1.6.0: eigene Variablen je Modus
    custom = data.get("custom")
    if isinstance(custom, dict):
        theme["custom"] = {
            mode: clean_custom_vars(custom.get(mode)) for mode in ("dark", "light")
        }

    theme["enabled"] = bool(data.get("enabled", theme["enabled"]))
    theme["set_default"] = bool(data.get("set_default", theme["set_default"]))

    name = data.get("name")
    if isinstance(name, str) and name.strip():
        theme["name"] = name.strip()

    # Der alte Projektname wird auf den neuen gezogen. Nur genau dieser eine
    # Wert - ein selbst vergebener Name bleibt unangetastet.
    if theme["name"] == LEGACY_THEME_NAME:
        theme["name"] = str(DEFAULT_THEME["name"])

    for mode in ("dark", "light"):
        raw = data.get(mode)
        if not isinstance(raw, dict):
            continue
        values: dict[str, Any] = {}
        for key in THEME_VARIABLES:
            value = raw.get(key)
            if isinstance(value, (int, float)) and not isinstance(value, bool):
                value = str(value)
            if isinstance(value, str) and value.strip():
                values[key] = value.strip()

        # The extras are not CSS variables, they are the per side / per corner
        # values the theme page composes the two card variables from. The
        # switches stay booleans, the numbers stay strings.
        for key, default in THEME_EXTRAS.items():
            value = raw.get(key)
            if isinstance(default, bool):
                if value is not None:
                    values[key] = bool(value)
                continue
            if isinstance(value, (int, float)) and not isinstance(value, bool):
                value = str(value)
            if isinstance(value, str) and value.strip():
                values[key] = value.strip()

        _clean_background(values)
        _clean_dash_particles(values)
        theme[mode] = values

    return theme


def normalize(data: Any) -> dict[str, Any]:
    """Return a complete, sanitised configuration dictionary."""
    config = default_config()
    if not isinstance(data, dict):
        return config

    config["layout"] = _merge_section(DEFAULT_LAYOUT, data.get("layout"))
    config["appearance"] = _merge_section(DEFAULT_APPEARANCE, data.get("appearance"))
    config["advanced"] = _merge_section(DEFAULT_ADVANCED, data.get("advanced"))
    config["header"] = _merge_section(DEFAULT_HEADER, data.get("header"))
    # 1.5.6: only the two known positions
    if config["header"].get("position") not in ("top", "bottom"):
        config["header"]["position"] = "top"
    # 1.6.2: Stil des aktiven Reiters
    if config["header"].get("tab_style") not in HEADER_TAB_STYLES:
        config["header"]["tab_style"] = ""
    config["header"]["links"] = _clean_header_links(
        config["header"].get("links"), entities=True
    )
    # 1.6.1: ausklappbares Menue - Links wie in einem Popup (auch Webadressen)
    config["header"]["menu"] = config["header"].get("menu") is True
    menu_icon = config["header"].get("menu_icon")
    if not isinstance(menu_icon, str) or not _ICON_NAME.fullmatch(menu_icon):
        config["header"]["menu_icon"] = DEFAULT_HEADER["menu_icon"]
    config["header"]["menu_links"] = _clean_menu_links(config["header"].get("menu_links"))
    config["settings"] = _merge_section(DEFAULT_SETTINGS, data.get("settings"))
    config["settings"]["favorites"] = _clean_favorites(
        config["settings"].get("favorites")
    )
    if config["settings"].get("favorites_place") not in FAVORITES_PLACES:
        config["settings"]["favorites_place"] = DEFAULT_SETTINGS["favorites_place"]
    raw_items = config["settings"].get("monitor_counts_items")
    config["settings"]["monitor_counts_items"] = (
        [key for key in COUNT_ITEMS if key in raw_items]
        if isinstance(raw_items, list)
        else list(COUNT_ITEMS)
    )
    for key in ("monitor_place", "monitor_backup_place", "monitor_counts_place"):
        if config["settings"].get(key) not in MONITOR_PLACES:
            config["settings"][key] = DEFAULT_SETTINGS[key]
    for key in ("menu_order", "menu_hidden"):
        config["settings"][key] = _clean_paths(config["settings"].get(key))
    config["settings"]["menu_items"] = _clean_menu_items(config["settings"].get("menu_items"))
    config["settings"]["monitor_sensors"] = _clean_sensors(config["settings"].get("monitor_sensors"))
    # 1.5.7: Schatten der Zeilen - ein Text ohne Zeichen, mit denen er aus
    # seiner CSS-Regel ausbrechen koennte (wie css() im Injector).
    shadow = config["settings"].get("list_shadow")
    shadow = shadow.strip() if isinstance(shadow, str) else ""
    if len(shadow) > LIST_SHADOW_MAX or any(char in shadow for char in ";{}<>\\\n\r") or "/*" in shadow:
        shadow = ""
    config["settings"]["list_shadow"] = shadow
    _clean_desktop(config["settings"])
    config["theme"] = _merge_theme(data.get("theme"))

    order = data.get("order")
    if isinstance(order, list):
        config["order"] = [str(key) for key in order if isinstance(key, str)]

    items = data.get("items")
    if isinstance(items, dict):
        clean_items: dict[str, Any] = {}
        for key, value in items.items():
            if not isinstance(key, str):
                continue
            if key.startswith(KEY_PREFIX_HEADING):
                defaults = DEFAULT_HEADING
            elif key.startswith(KEY_PREFIX_POPUP):
                defaults = DEFAULT_POPUP
            else:
                defaults = DEFAULT_ITEM
            clean_items[key] = _merge_section(defaults, value)
            # 1.5.9: Schrift- und Icongroesse einer Gruppe - 0 (Standard) oder
            # 8 bis 40 px (Schrift) bzw. 8 bis 48 px (Icon).
            for field, top in (("font_size", 40), ("icon_size", 48)):
                if field in clean_items[key]:
                    size = clean_items[key][field]
                    size = int(size) if isinstance(size, (int, float)) and not isinstance(size, bool) else 0
                    clean_items[key][field] = 0 if size <= 0 else min(top, max(8, size))
            # 1.6.0: Einrueckung (0-80) und Abstand darunter (0-40)
            for field, top in (("indent", 80), ("space_below", 40)):
                if field in clean_items[key]:
                    size = clean_items[key][field]
                    size = int(size) if isinstance(size, (int, float)) and not isinstance(size, bool) else 0
                    clean_items[key][field] = max(0, min(top, size))
            clean_items[key]["hide_for"] = _clean_user_ids(
                value.get("hide_for") if isinstance(value, dict) else None
            )
            # 1.5.9: Infozeile - ein Template-Text, hoechstens 500 Zeichen.
            if "info" in clean_items[key]:
                info = clean_items[key]["info"]
                info = info.strip() if isinstance(info, str) else ""
                clean_items[key]["info"] = info if len(info) <= INFO_TEMPLATE_MAX else ""
            if "info_type" in clean_items[key]:
                kind = clean_items[key]["info_type"]
                clean_items[key]["info_type"] = kind if isinstance(kind, str) and kind in INFO_TYPES else ""
                for field in ("info_entity", "info_entity2"):
                    entity = clean_items[key].get(field)
                    entity = entity.strip() if isinstance(entity, str) else ""
                    clean_items[key][field] = (
                        entity if len(entity) <= 255 and _ENTITY_ID.fullmatch(entity) else ""
                    )
            if key.startswith(KEY_PREFIX_POPUP):
                clean_items[key]["links"] = _clean_popup_links(
                    value.get("links") if isinstance(value, dict) else None
                )
                _clean_popup_card(clean_items[key])
        config["items"] = clean_items

    return config


#: Woher ein Eintrag im Verlauf stammt.
HISTORY_SOURCES = ("panel", "reset", "start")


def _clean_history(raw: Any) -> list[dict[str, Any]]:
    """Return a sanitised history list, oldest first.

    The file is under our control, but a half written or hand edited one must
    not be able to take the integration down - so nothing is trusted.
    """
    entries: list[dict[str, Any]] = []
    if not isinstance(raw, dict) or not isinstance(raw.get("entries"), list):
        return entries
    for item in raw["entries"]:
        if not isinstance(item, dict) or not isinstance(item.get("config"), dict):
            continue
        ts = item.get("ts")
        user = item.get("user")
        source = item.get("source")
        entries.append(
            {
                "id": item["id"] if isinstance(item.get("id"), int) else 0,
                "ts": ts if isinstance(ts, str) else None,
                "user": user[:64] if isinstance(user, str) and user else None,
                "source": source if source in HISTORY_SOURCES else "panel",
                "config": normalize(item["config"]),
            }
        )
    # ids have to be unique - they are what the panel points at
    seen: set[int] = set()
    next_id = max((entry["id"] for entry in entries), default=0) + 1
    for entry in entries:
        if entry["id"] <= 0 or entry["id"] in seen:
            entry["id"] = next_id
            next_id += 1
        seen.add(entry["id"])
    return entries[-HISTORY_MAX:]


class SidebarHubStore:
    """Thin wrapper around the Home Assistant Store helper."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Initialise the store."""
        self._store: Store[dict[str, Any]] = Store(
            hass, STORAGE_VERSION, STORAGE_KEY
        )
        self._history_store: Store[dict[str, Any]] = Store(
            hass, HISTORY_STORAGE_VERSION, HISTORY_STORAGE_KEY
        )
        self._config: dict[str, Any] = default_config()
        self._history: list[dict[str, Any]] = []
        self._loaded = False

    @property
    def config(self) -> dict[str, Any]:
        """Return the current configuration."""
        return self._config

    @property
    def history(self) -> list[dict[str, Any]]:
        """Return the saved states, oldest first."""
        return self._history

    async def async_load(self) -> dict[str, Any]:
        """Load the configuration from disk."""
        if not self._loaded:
            try:
                raw = await self._store.async_load()
            except Exception:  # noqa: BLE001 - never block setup on bad storage
                _LOGGER.exception("Could not read the stored configuration")
                raw = None
            self._config = normalize(raw)
            try:
                self._history = _clean_history(await self._history_store.async_load())
            except Exception:  # noqa: BLE001 - the history is a bonus
                _LOGGER.exception("Could not read the history")
                self._history = []
            self._loaded = True
        return self._config

    async def async_save(
        self,
        data: Any,
        *,
        user: str | None = None,
        source: str = "panel",
        record: bool = True,
    ) -> dict[str, Any]:
        """Validate, store and return the new configuration.

        With ``record`` the new state also goes into the history - unless it
        is identical to the current one, so pressing Save twice does not fill
        the list with copies. The switch entities pass ``record=False``: hiding
        the header is a toggle, not a design, and a few clicks on a dashboard
        button would otherwise push every real state out of the list.
        """
        new = normalize(data)
        previous = self._config
        self._config = new
        self._loaded = True
        await self._store.async_save(self._config)
        if record and new != previous:
            await self._async_record(previous, new, user, source)
        return self._config

    async def async_reset(self, *, user: str | None = None) -> dict[str, Any]:
        """Reset the configuration back to the defaults."""
        previous = self._config
        self._config = default_config()
        self._loaded = True
        await self._store.async_save(self._config)
        if self._config != previous:
            await self._async_record(previous, self._config, user, "reset")
        return self._config

    async def _async_record(
        self,
        previous: dict[str, Any],
        new: dict[str, Any],
        user: str | None,
        source: str,
    ) -> None:
        """Append a state to the history and write it out."""
        try:
            if not self._history:
                # Without this there would be no way back to what was there
                # before the very first entry.
                self._history.append(self._entry(previous, None, "start", None))
            stamp = datetime.now(timezone.utc).isoformat(timespec="seconds")
            self._history.append(self._entry(new, user, source, stamp))
            del self._history[:-HISTORY_MAX]
            await self._history_store.async_save({"entries": self._history})
        except Exception:  # noqa: BLE001 - a broken history must not break saving
            _LOGGER.exception("Could not write the history")

    def _entry(
        self,
        config: dict[str, Any],
        user: str | None,
        source: str,
        stamp: str | None,
    ) -> dict[str, Any]:
        """Build one history entry."""
        next_id = max((entry["id"] for entry in self._history), default=0) + 1
        return {
            "id": next_id,
            "ts": stamp,
            "user": user[:64] if isinstance(user, str) and user else None,
            "source": source if source in HISTORY_SOURCES else "panel",
            "config": normalize(config),
        }

    async def async_remove(self) -> None:
        """Delete the stored configuration."""
        await self._store.async_remove()
        await self._history_store.async_remove()
        self._config = default_config()
        self._history = []
        self._loaded = False
