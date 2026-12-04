"""The HA Style Hub integration.

HA Style Hub makes the Home Assistant sidebar configurable from a GUI:
order, names, icons, visibility, a multi column grid layout and the complete
look (colors, gradients, fonts, borders).

The integration has two halves:

* this Python backend, which stores the configuration in ``.storage``,
  exposes it over the websocket API and serves the two JavaScript files
* the frontend module ``www/ha-style-hub.js``, which is loaded on every page
  and applies the configuration to the (shadow DOM) sidebar at runtime
"""

from __future__ import annotations

import hashlib
import logging
from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant

from .const import (
    DOMAIN,
    INJECTOR_FILE,
    PANEL_COMPONENT_NAME,
    PANEL_FILE,
    PANEL_ICON,
    PANEL_TITLE,
    PANEL_URL_PATH,
    URL_BASE,
    VERSION,
)
from .media import (
    BackgroundMediaView,
    BackgroundUploadView,
    ensure_dir,
    media_dir,
    migrate_old_dir,
    old_media_dir,
    remove_all,
)
from .store import SidebarHubStore
from .theme import SidebarHubTheme
from .websocket_api import async_register as async_register_websocket_api

_LOGGER = logging.getLogger(__name__)

# hass.data keys
DATA_STORE = "store"
DATA_THEME = "theme"
DATA_STATIC = "static_registered"
DATA_WS = "websocket_registered"
DATA_INJECTOR_URL = "injector_url"

# Der Schalter, mit dem sich die Kopfzeile von einem Dashboard aus ausblenden
# laesst - siehe switch.py.
PLATFORMS: list[Platform] = [Platform.SWITCH]

WWW_DIR = Path(__file__).parent / "www"


def _asset_url(name: str) -> str:
    """URL of a JavaScript file with version and a checksum of its content.

    With the version alone a browser or the companion app could keep an older
    file of the same version from its cache - e.g. a 1.6.1 panel without the
    switch for the two-coloured card border. The checksum changes with every
    change of the file, so the new one is always loaded.
    """
    try:
        digest = hashlib.sha256((WWW_DIR / name).read_bytes()).hexdigest()[:8]
    except OSError:
        return f"{URL_BASE}/{name}?v={VERSION}"
    return f"{URL_BASE}/{name}?v={VERSION}-{digest}"


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up HA Style Hub from a config entry."""
    data = hass.data.setdefault(DOMAIN, {})

    # 1. Configuration store -------------------------------------------------
    store: SidebarHubStore = data.get(DATA_STORE) or SidebarHubStore(hass)
    data[DATA_STORE] = store
    await store.async_load()

    # 2. Serve the JavaScript files ------------------------------------------
    # Static paths cannot be removed again while Home Assistant runs, so they
    # are only registered once per start.
    if not data.get(DATA_STATIC):
        await hass.http.async_register_static_paths(
            [
                StaticPathConfig(
                    URL_BASE,
                    hass.config.path(f"custom_components/{DOMAIN}/www"),
                    cache_headers=False,
                )
            ]
        )
        # Der Ordner fuer hochgeladene Hintergrundbilder. 1.6.2: nicht mehr
        # unter www (dort ist alles ohne Anmeldung unter /local/ abrufbar) und
        # kein statischer Pfad mehr - die Bilder gibt es nur mit Anmeldung
        # ueber BackgroundMediaView. Bilder aus dem alten Ordner ziehen um.
        images = media_dir(hass)
        try:
            await hass.async_add_executor_job(ensure_dir, images)
            moved = await hass.async_add_executor_job(
                migrate_old_dir, old_media_dir(hass), images
            )
            if moved:
                _LOGGER.info(
                    "Moved %s background image(s) out of the public www folder",
                    len(moved),
                )
            hass.http.register_view(BackgroundMediaView(hass))
            hass.http.register_view(BackgroundUploadView(hass))
        except Exception:  # noqa: BLE001 - the images are a bonus, the rest must load
            _LOGGER.exception("Could not set up the background image folder")
        data[DATA_STATIC] = True

    # 3. Load the injector on every page -------------------------------------
    injector_url = await hass.async_add_executor_job(_asset_url, INJECTOR_FILE)
    panel_url = await hass.async_add_executor_job(_asset_url, PANEL_FILE)
    data[DATA_INJECTOR_URL] = injector_url
    frontend.add_extra_js_url(hass, injector_url)

    # 4. Register the configuration panel ------------------------------------
    if not frontend.async_panel_exists(hass, PANEL_URL_PATH):
        await panel_custom.async_register_panel(
            hass,
            frontend_url_path=PANEL_URL_PATH,
            webcomponent_name=PANEL_COMPONENT_NAME,
            module_url=panel_url,
            sidebar_title=PANEL_TITLE,
            sidebar_icon=PANEL_ICON,
            require_admin=True,
            config_panel_domain=DOMAIN,
        )

    # 5. Websocket API -------------------------------------------------------
    if not data.get(DATA_WS):
        async_register_websocket_api(hass)
        data[DATA_WS] = True

    # 6. Theme ---------------------------------------------------------------
    # Registers the theme from the theme page with the frontend and keeps it
    # registered, see theme.py.
    theme: SidebarHubTheme = data.get(DATA_THEME) or SidebarHubTheme(hass)
    data[DATA_THEME] = theme
    theme.async_listen()
    await theme.async_apply(store.config)

    # 7. Entitaeten ----------------------------------------------------------
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)

    _LOGGER.debug("HA Style Hub %s set up", VERSION)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload a config entry."""
    await hass.config_entries.async_unload_platforms(entry, PLATFORMS)

    frontend.async_remove_panel(hass, PANEL_URL_PATH, warn_if_unknown=False)

    data = hass.data.get(DOMAIN) or {}
    theme = data.pop(DATA_THEME, None)
    if isinstance(theme, SidebarHubTheme):
        theme.async_stop()

    injector_url = data.pop(DATA_INJECTOR_URL, None)
    if injector_url:
        try:
            frontend.remove_extra_js_url(hass, injector_url)
        except (KeyError, ValueError):
            pass

    return True


async def async_remove_entry(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Delete the stored configuration when the integration is removed."""
    data = hass.data.get(DOMAIN) or {}
    store = data.get(DATA_STORE)
    if isinstance(store, SidebarHubStore):
        await store.async_remove()
    try:
        await hass.async_add_executor_job(remove_all, media_dir(hass))
        # 1.6.2: falls noch etwas im alten, oeffentlichen Ordner liegt
        await hass.async_add_executor_job(remove_all, old_media_dir(hass))
    except Exception:  # noqa: BLE001 - never block removing the integration
        _LOGGER.exception("Could not remove the background images")
