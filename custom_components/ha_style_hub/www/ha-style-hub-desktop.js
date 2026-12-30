/*
 * HA Style Hub - ha-style-hub-desktop.js
 * Version: 1.6.5
 *
 * Desktop view of the settings page (1.6.4).
 *
 * ha-style-hub.js loads this file only when the desktop view is switched on
 * in this browser (HA-Settings > Settings page > Desktop view). Instead of
 * the settings page a desktop appears: taskbar, start menu with every page
 * of the settings, windows, widgets and a tray next to the clock.
 *
 * How it is put together
 * ----------------------
 * - Everything lives in the shadow root of <home-assistant-main>, next to
 *   the drawer - the same stacking context as the page itself. The host is
 *   display: contents, so the windows of this desktop and the real page can
 *   be stacked in any order with z-index.
 * - The main window is the real page of Home Assistant: <partial-panel-
 *   resolver> gets position: fixed and the size of the window (plus
 *   contain: layout paint, so the fixed toolbars of the pages stay inside).
 *   Opening a program in it is a normal navigation - light, no reload.
 * - With "several windows" more programs open in their own window at the
 *   same time. Those are iframes with Home Assistant inside (same origin):
 *   each loads the frontend once more, which costs memory and time.
 * - The setup (taskbar, widgets, pinned programs) is stored in Home
 *   Assistant (settings.desktop_*). Whether the desktop is used at all is
 *   stored per browser (localStorage, see DEVICE_KEY in the injector).
 */

(() => {
  "use strict";

  const VERSION = "1.6.5";
  if (typeof window.__haStyleHubDesktop === "function") {
    return;
  }

  /* ---------------------------------------------------------- Texte */

  const TEXT = {
    de: {
      start: "Start",
      search: "Suchen …",
      cat_all: "Alle",
      cat_settings: "Einstellungen",
      cat_system: "System",
      cat_panels: "Dashboards & Panels",
      cat_more: "Weitere",
      no_results: "Nichts gefunden",
      open: "Öffnen",
      open_new: "In neuem Fenster öffnen",
      pin: "An Taskleiste anheften",
      unpin: "Von Taskleiste lösen",
      to_desktop: "Zum Desktop hinzufügen",
      from_desktop: "Vom Desktop entfernen",
      close: "Schließen",
      close_all: "Alle Fenster schließen",
      minimize: "Minimieren",
      maximize: "Maximieren",
      restore: "Wiederherstellen",
      restart: "Neu starten",
      leave: "Desktop verlassen",
      style_hub: "Desktop gestalten",
      profile: "Profil",
      show_desktop: "Desktop anzeigen",
      notifications: "Benachrichtigungen",
      updates: "Updates",
      repairs: "Reparaturen",
      cpu: "Prozessor",
      ram: "Arbeitsspeicher",
      disk: "Speicher",
      widget_add: "Widget hinzufügen",
      widget_remove: "Widget entfernen",
      widget_size: "Größe",
      size_s: "Klein",
      size_m: "Mittel",
      size_l: "Groß",
      size_xl: "Sehr groß",
      widget_collapse: "Einklappen",
      widget_chart: "Verlauf und Balken anzeigen",
      widget_expand: "Ausklappen",
      widget_edit: "Im HA Style Hub bearbeiten",
      w_system: "Systemmonitor",
      w_updates: "Updates",
      w_repairs: "Reparaturen",
      w_entities: "Entitäten",
      w_clock: "Uhr",
      w_card: "Karte aus Home Assistant",
      card_add: "Karte hinzufügen",
      card_edit: "Karte bearbeiten",
      card_pick: "Karte auswählen",
      card_configure: "Karte einrichten",
      card_back: "Zurück",
      card_cancel: "Abbrechen",
      card_save: "Speichern",
      card_code: "Code-Editor",
      card_visual: "Visueller Editor",
      card_title: "Titel (optional)",
      card_width: "Breite",
      card_preview: "Vorschau",
      card_loading: "Karten werden geladen …",
      card_load_failed: "Die Karten von Home Assistant ließen sich nicht laden",
      card_no_type: "Die Karte braucht einen Typ (type).",
      card_too_big: "Die Karte ist zu groß.",
      card_invalid: "Die Karte hat noch einen Fehler.",
      card_none: "Keine Karte eingerichtet",
      card_error: "Die Karte ließ sich nicht anzeigen",
      updates_none: "Alles ist aktuell",
      repairs_none: "Keine Reparaturen",
      entities_none: "Noch keine Entitäten gewählt. Im HA Style Hub unter HA-Settings › Einstellungsseite › Desktop-Ansicht auswählen.",
      more: "+{n} weitere",
      wait: "Warte auf Werte …",
      unavailable: "nicht verfügbar",
      of: "von",
      today: "Heute",
      prev_month: "Vorheriger Monat",
      next_month: "Nächster Monat",
      overview: "Übersicht",
      new_window_off: "Mehrere Fenster sind im HA Style Hub ausgeschaltet",
      unknown: "Seite",
      taskbar: "Taskleiste",
      tray: "Infobereich",
      saved_failed: "Konnte nicht gespeichert werden",
      cat_tools: "Tools",
      cat_recent: "Kürzlich genutzt",
      recent_none: "Noch nichts geöffnet",
      tool_calculator: "Taschenrechner",
      tool_notes: "Notizen",
      tool_screenshot: "Screenshot",
      tool_draw: "Draw",
      tool_explorer: "Explorer",
      tool_games: "Games",
      tool_youtube: "YouTube",
      tool_radio: "Radio",
      w_radio: "Radio",
      rd_play: "Abspielen",
      rd_pause: "Anhalten",
      rd_stop: "Radio beenden",
      rd_next: "Nächster Sender",
      rd_fav: "Zu den Favoriten",
      rd_unfav: "Aus den Favoriten entfernen",
      rd_window: "Radio Browser im Fenster öffnen",
      rd_keeps: "Das Radio spielt weiter - das Symbol neben der Uhr bedient es",
      tool_pixelflop: "PixelFlop",
      windows: "Fenster",
      folder_put_menu: "In Ordner legen",
      w_camera: "Kamera",
      cam_window: "In Fenster öffnen",
      cam_choose: "Kamera wählen",
      cam_live: "Live-Video (sonst Standbild alle 10 Sekunden)",
      cam_none: "Keine Kamera in Home Assistant gefunden",
      cam_none_chosen: "Keine Kamera gewählt. Rechtsklick (oder langes Drücken) auf das Widget › Kamera wählen.",
      cam_loading: "Kamera wird geladen …",
      yt_home: "Zur Übersicht",
      yt_input: "Suchen oder Link zu Video, Kanal oder Playlist einfügen",
      yt_fav: "Zu den Favoriten",
      yt_unfav: "Aus den Favoriten entfernen",
      yt_open: "Auf YouTube öffnen",
      yt_open_hint: "Öffnet YouTube in einem neuen Tab des Browsers",
      yt_hero: "YouTube auf dem Desktop",
      yt_hint: "Oben einen Suchbegriff eingeben und das Video direkt hier ansehen. Ein Link zu einem Video, einer Playlist oder einem Kanal geht auch ohne API-Schlüssel – einfügen oder aus einem anderen Tab hierher ziehen.",
      yt_to_channel: "Zurück zum Kanal",
      yt_chs: "Kanäle",
      yt_ch_add: "Kanal hinzufügen",
      yt_ch_how: "Link des Kanals oben einfügen, zum Beispiel https://www.youtube.com/@name – oder nur @name.",
      yt_ch_follow: "Kanal merken",
      yt_ch_on: "Gemerkt",
      yt_ch_all: "Alle Videos abspielen",
      yt_ch_added: "Kanal gemerkt – seine neuen Videos stehen in der Übersicht.",
      yt_ch_full: "Es sind schon 30 Kanäle gemerkt. Bitte erst einen entfernen.",
      yt_ch_newest: "Neueste Videos",
      yt_ch_loading: "Videos werden geladen …",
      yt_news: "Neu aus deinen Kanälen",
      yt_new: "NEU",
      yt_refresh: "Aktualisieren",
      yt_clear: "Verlauf löschen",
      yt_clear_sure: "Wirklich alle löschen?",
      yt_err_channel_none: "Diesen Kanal gibt es nicht. Bitte den Link prüfen.",
      yt_err_channel_failed: "Der Kanal ließ sich gerade nicht laden. Bitte später noch einmal versuchen oder den Link mit der Kanal-ID einfügen (youtube.com/channel/UC…).",
      yt_favs: "Favoriten",
      yt_recent: "Zuletzt angesehen",
      yt_playlist: "Playlist",
      yt_remove: "Entfernen",
      yt_privacy: "Hier läuft nur der offizielle Player von YouTube, abgeschottet von Home Assistant. Bilder und Videos kommen direkt von den Servern von YouTube, es gelten deren Bedingungen.",
      yt_only: "Dieses Fenster öffnet nur YouTube.",
      yt_page: "Diese Seite lässt YouTube nicht einbetten. Bitte den Link zu einem Video, einem Kanal oder einer Playlist einfügen.",
      yt_setup: "Suche einrichten",
      yt_setup_why: "Für die Suche verlangt YouTube einen eigenen API-Schlüssel. Er ist kostenlos, einmal angelegt gilt er für alle Benutzer dieses Home Assistant und reicht im Normalfall für 100 Suchen am Tag.",
      yt_setup_user: "Die Suche ist noch nicht eingerichtet. Das kann ein Administrator hier im YouTube-Fenster erledigen.",
      yt_step1: "Mit dem Google-Konto anmelden, ein Projekt anlegen (Name egal) und auf „Aktivieren“ klicken:",
      yt_step1_link: "YouTube Data API v3",
      yt_step2: "„Anmeldedaten erstellen“ › „API-Schlüssel“ wählen. Am besten den Schlüssel auf die „YouTube Data API v3“ beschränken:",
      yt_step2_link: "Anmeldedaten",
      yt_step3: "Den Schlüssel hier einfügen:",
      yt_key: "API-Schlüssel",
      yt_key_there: "Ein Schlüssel ist gespeichert – hier ersetzen",
      yt_key_save: "Prüfen und speichern",
      yt_key_save_go: "Speichern und suchen",
      yt_key_drop: "Schlüssel löschen",
      yt_key_note: "Der Schlüssel bleibt in deinem Home Assistant und wird an keinen Browser gesendet. Suchbegriffe gehen an YouTube.",
      yt_terms: "Nutzungsbedingungen von YouTube",
      yt_policy: "Datenschutzerklärung von Google",
      yt_checking: "Schlüssel wird geprüft …",
      yt_ready: "Die Suche ist eingerichtet.",
      yt_to_results: "Zurück zu den Ergebnissen",
      yt_results: "Ergebnisse für „{q}“",
      yt_outside: "Auf YouTube suchen",
      yt_outside_once: "Ohne Einrichtung auf YouTube suchen (neuer Tab)",
      yt_loading: "Suche läuft …",
      yt_empty: "Keine Videos gefunden.",
      yt_more: "Mehr laden",
      yt_live: "LIVE",
      yt_views: "{n} Aufrufe",
      yt_err_failed: "Die Suche hat nicht geklappt. Bitte später noch einmal versuchen.",
      yt_err_offline: "Home Assistant erreicht YouTube gerade nicht.",
      yt_err_quota: "Das Tageslimit deines API-Schlüssels ist erreicht. Es beginnt um Mitternacht pazifischer Zeit neu (in Deutschland meist 9 Uhr).",
      yt_err_key_invalid: "Der API-Schlüssel ist ungültig. Bitte über das Zahnrad prüfen.",
      yt_err_api_off: "Die „YouTube Data API v3“ ist im Google-Projekt noch nicht aktiviert (Schritt 1). Nach dem Aktivieren dauert es ein paar Minuten.",
      yt_err_key_blocked: "Der API-Schlüssel darf die Suche nicht nutzen. Bitte seine Einschränkungen prüfen (keine Beschränkung auf Webseiten, API: „YouTube Data API v3“).",
      yt_err_no_key: "Die Suche ist noch nicht eingerichtet.",
      yt_err_unauthorized: "Das dürfen nur Administratoren.",
      yt_blocked: "Dieses Video lässt sich nicht einbetten oder ist nicht verfügbar. „Auf YouTube öffnen“ zeigt es in einem neuen Tab.",
      ex_readonly: "nur ansehen und herunterladen",
      ex_about_media: "Medien, auch Netzwerkspeicher für Medien",
      ex_about_share: "gemeinsamer Ordner für Apps, auch Netzwerkspeicher",
      gm_back: "Alle Spiele",
      gm_restart: "Neu starten",
      gm_full: "Vollbild",
      gm_sektornull: "SEKTOR NULL 3D",
      gm_sektornull_d: "3D-Shooter in der Polarstation",
      px_dirty: "PixelFlop: Das Bild ist noch nicht gespeichert",
      px_discard: "Verwerfen und schließen",
      order: "Reihenfolge",
      order_first: "An den Anfang",
      order_prev: "Ein Platz nach vorn",
      order_next: "Ein Platz nach hinten",
      order_last: "Ans Ende",
      order_reset: "Standard-Reihenfolge",
      gm_count: "{n} Spiele",
      gm_note: "Kleine Spiele aus der Community - mit Tastatur, Maus oder Finger spielbar.",
      gm_tetris: "Tetris",
      gm_tetris_d: "Klassisches Blockstapeln",
      gm_defender: "Defender",
      gm_defender_d: "Neon-Weltraum-Shooter",
      gm_asteroids: "Asteroids",
      gm_asteroids_d: "Neon Edition",
      gm_centipede: "Centipede",
      gm_centipede_d: "Neon-Vektor-Edition",
      gm_pacman: "Pac-Man",
      gm_pacman_d: "Klassisches Labyrinth",
      gm_spaceinvaders: "Space Invaders",
      gm_spaceinvaders_d: "Pixel-Art-Edition",
      gm_snake: "Snake",
      gm_snake_d: "Klassisches Schlangen-Spiel",
      gm_mastermind: "Mastermind",
      gm_mastermind_d: "Knack den Code!",
      gm_minesweeper: "Minesweeper",
      gm_minesweeper_d: "Minen räumen",
      gm_frogger: "Frogger",
      gm_frogger_d: "Überquere die Straße!",
      gm_g2048: "2048",
      gm_g2048_d: "Verbinde die Kacheln",
      ex_new: "Neu",
      ex_new_folder: "Ordner",
      ex_new_file: "Leere Datei",
      ex_folder_default: "Neuer Ordner",
      ex_file_default: "Neue Datei.txt",
      ex_cut: "Ausschneiden",
      ex_copy: "Kopieren",
      ex_paste: "Einfügen",
      ex_rename: "Umbenennen",
      ex_delete: "Löschen",
      ex_delete_n: "{n} Elemente endgültig löschen",
      ex_delete_one: "„{name}“ endgültig löschen",
      ex_upload: "Hochladen",
      ex_download: "Herunterladen",
      ex_open: "Öffnen",
      ex_sort: "Sortieren",
      ex_view: "Ansicht",
      ex_view_large: "Große Symbole",
      ex_view_medium: "Mittelgroße Symbole",
      ex_view_list: "Liste",
      ex_view_details: "Details",
      ex_view_tiles: "Kacheln",
      ex_col_name: "Name",
      ex_col_modified: "Änderungsdatum",
      ex_col_type: "Typ",
      ex_col_size: "Größe",
      ex_asc: "Aufsteigend",
      ex_desc: "Absteigend",
      ex_back: "Zurück (Alt + ←)",
      ex_forward: "Vorwärts (Alt + →)",
      ex_up: "Übergeordneter Ordner",
      ex_refresh: "Aktualisieren (F5)",
      ex_search: "In „{name}“ suchen",
      ex_settings: "Speicherorte",
      ex_settings_hint: "config ist immer da. Weitere Speicherorte stehen hier, wenn Home Assistant sie sehen kann. Eigene Ordner gibst du in configuration.yaml mit allowlist_external_dirs oder media_dirs frei.",
      ex_hidden: "Versteckte Dateien und Ordner",
      ex_hidden_hint: "Namen mit Punkt, z. B. .storage – Änderungen dort können Home Assistant beschädigen.",
      ex_quick: "Schnellzugriff",
      ex_places: "Speicherorte",
      ex_unavailable: "In dieser Installation nicht vorhanden",
      ex_folder_type: "Dateiordner",
      ex_file_type: "{ext}-Datei",
      ex_file_plain: "Datei",
      ex_items: "{n} Elemente",
      ex_item: "1 Element",
      ex_selected: "{n} ausgewählt",
      ex_empty: "Dieser Ordner ist leer.",
      ex_no_match: "Keine Treffer für die Suche.",
      ex_loading: "Wird geladen …",
      ex_failed: "Fehler",
      ex_copy_path: "Pfad kopieren",
      ex_path_copied: "Pfad kopiert",
      ex_select_all: "Alles auswählen",
      ex_props: "Eigenschaften",
      ex_props_location: "Ort",
      ex_props_contains: "Inhalt",
      ex_props_contains_v: "{files} Dateien, {folders} Ordner",
      ex_pasting: "Wird eingefügt …",
      ex_pasted: "{n} eingefügt",
      ex_moved: "{n} verschoben",
      ex_deleted: "{n} gelöscht",
      ex_drop: "Zum Hochladen loslassen",
      ex_drop_into: "Nach „{name}“",
      ex_no_download_folder: "Ordner lassen sich nicht herunterladen – nur Dateien.",
      ex_admin: "Der Explorer ist nur für Administratoren.",
      ex_truncated: "Es werden nur die ersten 5000 Einträge gezeigt.",
      ex_copy_word: "Kopie",
      ex_open_image: "Ansehen",
      ex_open_editor: "Im {name} öffnen",
      ed_title: "File editor",
      ed_view: "Nur ansehen",
      ed_opening: "Wird geöffnet …",
      ed_none: "Einen File editor gibt es hier nicht (dafür braucht es Home Assistant OS oder Supervised mit der App „File editor“) – die Datei wird nur angezeigt.",
      ed_missing: "Die App „File editor“ ist nicht installiert (Einstellungen › Apps) – die Datei wird nur angezeigt.",
      ed_unmapped: "Diesen Speicherort sieht der {name} nicht – die Datei wird nur angezeigt.",
      ed_basepath: "Der {name} darf nur den Konfigurationsordner öffnen (Option „enforce_basepath“ der App) – die Datei wird nur angezeigt.",
      ed_chars: "Namen mit ' oder \\ kann der File editor nicht öffnen – die Datei wird nur angezeigt.",
      ed_too_big: "Die Datei ist größer als 5 MB – sie wird heruntergeladen.",
      ed_stopped: "{name} läuft nicht",
      ed_start: "{name} starten und öffnen",
      ed_starting: "{name} startet …",
      ed_dirty: "Im File editor ist noch etwas ungespeichert",
      ed_discard: "Schließen ohne Speichern",
      iv_prev: "Vorheriges Bild (←)",
      iv_next: "Nächstes Bild (→)",
      iv_zoom_in: "Vergrößern (+)",
      iv_zoom_out: "Verkleinern (−)",
      iv_fit: "Einpassen (0)",
      iv_actual: "Originalgröße (1)",
      iv_rotate: "Drehen (R)",
      iv_draw: "In Draw öffnen",
      iv_tab: "Im neuen Tab öffnen",
      iv_delete: "Löschen (Entf)",
      iv_close: "Schließen (Esc)",
      iv_failed: "Das Bild lässt sich nicht laden",
      iv_text_big: "Die Datei ist größer als 2 MB – zum Ansehen bitte herunterladen.",
      notes_new: "Neue Notiz",
      notes_delete: "Notiz löschen",
      notes_delete_sure: "Wirklich löschen?",
      notes_empty: "Noch keine Notizen",
      notes_untitled: "Ohne Titel",
      notes_placeholder: "Notiz schreiben … Die erste Zeile ist der Titel.",
      notes_saving: "Speichert …",
      notes_saved: "Gespeichert",
      notes_search: "Notizen durchsuchen",
      shot_take: "Screenshot aufnehmen",
      shot_delay: "Verzögerung",
      shot_now: "Sofort",
      shot_hide: "Dieses Fenster dabei ausblenden",
      shot_hint: "Der Browser fragt, was aufgenommen werden soll – am besten „Dieser Tab“. Das Bild landet in Medien › ha-style-hub.",
      shot_secure: "Bildschirmaufnahmen erlaubt der Browser nur über eine sichere Verbindung (https oder localhost). Über http steht das Tool nicht zur Verfügung.",
      shot_wait: "Aufnahme in {n} s …",
      shot_saving: "Wird gespeichert …",
      shot_saved: "Gespeichert in Medien › ha-style-hub",
      shot_failed: "Screenshot fehlgeschlagen",
      shot_cancel: "Aufnahme abgebrochen",
      shot_download: "Herunterladen",
      shot_media: "Im Medienbrowser öffnen",
      shot_recent: "Zuletzt gespeichert",
      shot_none: "Noch keine Screenshots",
      draw_pen: "Stift",
      draw_marker: "Marker",
      draw_eraser: "Radierer",
      draw_line: "Linie",
      draw_arrow: "Pfeil",
      draw_rect: "Rechteck",
      draw_ellipse: "Ellipse",
      draw_color: "Eigene Farbe",
      draw_size: "Strichstärke",
      draw_undo: "Rückgängig (Strg+Z)",
      draw_redo: "Wiederholen (Strg+Y)",
      draw_new: "Neu",
      draw_open: "Bild öffnen",
      draw_file: "Bild vom Gerät",
      draw_save: "In Medien speichern",
      draw_recent: "Zeichnungen und Screenshots",
      draw_none: "Noch nichts in Medien › ha-style-hub",
      draw_loading: "Wird geladen …",
      draw_load_failed: "Bild ließ sich nicht öffnen",
      draw_save_failed: "Speichern fehlgeschlagen",
      draw_cleared: "Neue Zeichnung",
      folder_new: "Neuer Ordner",
      folder_default: "Neuer Ordner",
      folder_name: "Name des Ordners",
      folder_look: "Symbol und Farbe",
      folder_programs: "Programme",
      folder_files: "Dateien",
      folder_upload: "Hochladen",
      folder_import: "Screenshots & Zeichnungen",
      folder_import_hint: "Ein Klick legt das Bild in diesen Ordner (es wird aus Medien › ha-style-hub hierher verschoben).",
      folder_import_none: "Keine Screenshots oder Zeichnungen in Medien › ha-style-hub",
      folder_imported: "In den Ordner gelegt",
      folder_empty_apps: "Programme auf den Ordner ziehen oder per Rechtsklick › In Ordner legen.",
      folder_empty_files: "Dateien hierher ziehen oder hochladen.",
      folder_files_failed: "Dateien ließen sich nicht laden",
      folder_drop: "Zum Hochladen loslassen",
      folder_uploading: "Wird hochgeladen … {n}/{m}",
      folder_uploaded: "{n} Datei(en) hochgeladen",
      folder_upload_failed: "Hochladen fehlgeschlagen",
      folder_to_desktop: "Auf den Desktop",
      folder_remove: "Aus dem Ordner nehmen",
      folder_delete: "Ordner löschen …",
      folder_delete_confirm: "Ordner wirklich löschen",
      folder_deleted: "Ordner gelöscht – Programme liegen wieder auf dem Desktop, Dateien in Medien › ha-style-hub",
      folder_full: "Der Ordner ist voll",
      folder_full_list: "Es gibt schon die größte Zahl an Ordnern",
      file_delete: "Löschen …",
      file_delete_confirm: "Endgültig löschen",
      calc_clear: "Löschen",
      calc_back: "Zurück",
      calc_error: "Fehler",
      icon_color: "Farbe des Symbols",
      icon_color_reset: "Standardfarbe",
    },
    en: {
      start: "Start",
      search: "Search …",
      cat_all: "All",
      cat_settings: "Settings",
      cat_system: "System",
      cat_panels: "Dashboards & panels",
      cat_more: "More",
      no_results: "Nothing found",
      open: "Open",
      open_new: "Open in new window",
      pin: "Pin to taskbar",
      unpin: "Unpin from taskbar",
      to_desktop: "Add to desktop",
      from_desktop: "Remove from desktop",
      close: "Close",
      close_all: "Close all windows",
      minimize: "Minimize",
      maximize: "Maximize",
      restore: "Restore",
      restart: "Restart",
      leave: "Leave desktop",
      style_hub: "Customize desktop",
      profile: "Profile",
      show_desktop: "Show desktop",
      notifications: "Notifications",
      updates: "Updates",
      repairs: "Repairs",
      cpu: "Processor",
      ram: "Memory",
      disk: "Storage",
      widget_add: "Add widget",
      widget_remove: "Remove widget",
      widget_size: "Size",
      size_s: "Small",
      size_m: "Medium",
      size_l: "Large",
      size_xl: "Extra large",
      widget_collapse: "Collapse",
      widget_chart: "Show history and bar",
      widget_expand: "Expand",
      widget_edit: "Edit in HA Style Hub",
      w_system: "System monitor",
      w_updates: "Updates",
      w_repairs: "Repairs",
      w_entities: "Entities",
      w_clock: "Clock",
      w_card: "Card from Home Assistant",
      card_add: "Add card",
      card_edit: "Edit card",
      card_pick: "Choose a card",
      card_configure: "Set up the card",
      card_back: "Back",
      card_cancel: "Cancel",
      card_save: "Save",
      card_code: "Code editor",
      card_visual: "Visual editor",
      card_title: "Title (optional)",
      card_width: "Width",
      card_preview: "Preview",
      card_loading: "Loading the cards …",
      card_load_failed: "The cards of Home Assistant could not be loaded",
      card_no_type: "The card needs a type.",
      card_too_big: "The card is too big.",
      card_invalid: "The card still has an error.",
      card_none: "No card set up",
      card_error: "The card could not be shown",
      updates_none: "Everything is up to date",
      repairs_none: "No repairs",
      entities_none: "No entities chosen yet. Pick them in HA Style Hub under HA-Settings › Settings page › Desktop view.",
      more: "+{n} more",
      wait: "Waiting for values …",
      unavailable: "unavailable",
      of: "of",
      today: "Today",
      prev_month: "Previous month",
      next_month: "Next month",
      overview: "Overview",
      new_window_off: "Several windows are switched off in HA Style Hub",
      unknown: "Page",
      taskbar: "Taskbar",
      tray: "Tray",
      saved_failed: "Could not be saved",
      cat_tools: "Tools",
      cat_recent: "Recently used",
      recent_none: "Nothing opened yet",
      tool_calculator: "Calculator",
      tool_notes: "Notes",
      tool_screenshot: "Screenshot",
      tool_draw: "Draw",
      tool_explorer: "Explorer",
      tool_games: "Games",
      tool_youtube: "YouTube",
      tool_radio: "Radio",
      w_radio: "Radio",
      rd_play: "Play",
      rd_pause: "Pause",
      rd_stop: "Turn the radio off",
      rd_next: "Next station",
      rd_fav: "Add to favourites",
      rd_unfav: "Remove from favourites",
      rd_window: "Open Radio Browser in a window",
      rd_keeps: "The radio plays on - the symbol next to the clock controls it",
      tool_pixelflop: "PixelFlop",
      windows: "Windows",
      folder_put_menu: "Put into folder",
      w_camera: "Camera",
      cam_window: "Open in a window",
      cam_choose: "Choose camera",
      cam_live: "Live video (otherwise a still every 10 seconds)",
      cam_none: "No camera found in Home Assistant",
      cam_none_chosen: "No camera chosen. Right-click (or long press) the widget › Choose camera.",
      cam_loading: "Loading the camera …",
      yt_home: "Back to the overview",
      yt_input: "Search or paste a video, channel or playlist link",
      yt_fav: "Add to favourites",
      yt_unfav: "Remove from favourites",
      yt_open: "Open on YouTube",
      yt_open_hint: "Opens YouTube in a new browser tab",
      yt_hero: "YouTube on the desktop",
      yt_hint: "Type a search above and watch the video right here. The link of a video, playlist or channel works too, even without an API key - paste it or drag it here from another tab.",
      yt_to_channel: "Back to the channel",
      yt_chs: "Channels",
      yt_ch_add: "Add a channel",
      yt_ch_how: "Paste the link of the channel above, for example https://www.youtube.com/@name - or just @name.",
      yt_ch_follow: "Remember channel",
      yt_ch_on: "Remembered",
      yt_ch_all: "Play all videos",
      yt_ch_added: "Channel remembered - its new videos appear in the overview.",
      yt_ch_full: "There are already 30 channels. Please remove one first.",
      yt_ch_newest: "Newest videos",
      yt_ch_loading: "Loading videos …",
      yt_news: "New from your channels",
      yt_new: "NEW",
      yt_refresh: "Refresh",
      yt_clear: "Clear history",
      yt_clear_sure: "Really delete all?",
      yt_err_channel_none: "There is no such channel. Please check the link.",
      yt_err_channel_failed: "The channel could not be loaded right now. Please try again later or paste the link with the channel id (youtube.com/channel/UC…).",
      yt_favs: "Favourites",
      yt_recent: "Watched recently",
      yt_playlist: "Playlist",
      yt_remove: "Remove",
      yt_privacy: "Only the official YouTube player runs here, sealed off from Home Assistant. Pictures and videos come straight from YouTube's servers and their terms apply.",
      yt_only: "This window only opens YouTube.",
      yt_page: "YouTube does not allow this page to be embedded. Please paste the link of a video, channel or playlist.",
      yt_setup: "Set up the search",
      yt_setup_why: "YouTube requires an API key of your own for searching. It is free, created once it works for all users of this Home Assistant and normally allows 100 searches a day.",
      yt_setup_user: "The search is not set up yet. An administrator can do that here in the YouTube window.",
      yt_step1: "Sign in with your Google account, create a project (any name) and click \"Enable\":",
      yt_step1_link: "YouTube Data API v3",
      yt_step2: "Choose \"Create credentials\" › \"API key\". It is best to restrict the key to the \"YouTube Data API v3\":",
      yt_step2_link: "Credentials",
      yt_step3: "Paste the key here:",
      yt_key: "API key",
      yt_key_there: "A key is stored - replace it here",
      yt_key_save: "Check and save",
      yt_key_save_go: "Save and search",
      yt_key_drop: "Delete the key",
      yt_key_note: "The key stays in your Home Assistant and is never sent to a browser. Search terms go to YouTube.",
      yt_terms: "YouTube Terms of Service",
      yt_policy: "Google Privacy Policy",
      yt_checking: "Checking the key …",
      yt_ready: "The search is ready.",
      yt_to_results: "Back to the results",
      yt_results: "Results for \"{q}\"",
      yt_outside: "Search on YouTube",
      yt_outside_once: "Search on YouTube without setup (new tab)",
      yt_loading: "Searching …",
      yt_empty: "No videos found.",
      yt_more: "Load more",
      yt_live: "LIVE",
      yt_views: "{n} views",
      yt_err_failed: "The search did not work. Please try again later.",
      yt_err_offline: "Home Assistant cannot reach YouTube right now.",
      yt_err_quota: "The daily limit of your API key is reached. It starts anew at midnight Pacific Time.",
      yt_err_key_invalid: "The API key is not valid. Please check it with the gear.",
      yt_err_api_off: "The \"YouTube Data API v3\" is not enabled in the Google project yet (step 1). After enabling it takes a few minutes.",
      yt_err_key_blocked: "The API key may not use the search. Please check its restrictions (no restriction to websites, API: \"YouTube Data API v3\").",
      yt_err_no_key: "The search is not set up yet.",
      yt_err_unauthorized: "Only administrators may do that.",
      yt_blocked: "This video cannot be embedded or is not available. \"Open on YouTube\" shows it in a new tab.",
      ex_readonly: "view and download only",
      ex_about_media: "media, including network storage for media",
      ex_about_share: "shared folder for apps, including network storage",
      gm_back: "All games",
      gm_restart: "Restart",
      gm_full: "Full screen",
      gm_sektornull: "SEKTOR NULL 3D",
      gm_sektornull_d: "3D shooter in a polar station",
      px_dirty: "PixelFlop: the picture is not saved yet",
      px_discard: "Discard and close",
      order: "Order",
      order_first: "To the start",
      order_prev: "One place forward",
      order_next: "One place back",
      order_last: "To the end",
      order_reset: "Default order",
      gm_count: "{n} games",
      gm_note: "Small games from the community - play them with keyboard, mouse or finger.",
      gm_tetris: "Tetris",
      gm_tetris_d: "Classic block stacker",
      gm_defender: "Defender",
      gm_defender_d: "Neon space shooter",
      gm_asteroids: "Asteroids",
      gm_asteroids_d: "Neon edition",
      gm_centipede: "Centipede",
      gm_centipede_d: "Neon vector edition",
      gm_pacman: "Pac-Man",
      gm_pacman_d: "Classic maze",
      gm_spaceinvaders: "Space Invaders",
      gm_spaceinvaders_d: "Pixel art edition",
      gm_snake: "Snake",
      gm_snake_d: "Classic snake game",
      gm_mastermind: "Mastermind",
      gm_mastermind_d: "Crack the code!",
      gm_minesweeper: "Minesweeper",
      gm_minesweeper_d: "Clear the mines",
      gm_frogger: "Frogger",
      gm_frogger_d: "Cross the road!",
      gm_g2048: "2048",
      gm_g2048_d: "Join the tiles",
      ex_new: "New",
      ex_new_folder: "Folder",
      ex_new_file: "Empty file",
      ex_folder_default: "New folder",
      ex_file_default: "New file.txt",
      ex_cut: "Cut",
      ex_copy: "Copy",
      ex_paste: "Paste",
      ex_rename: "Rename",
      ex_delete: "Delete",
      ex_delete_n: "Delete {n} items for good",
      ex_delete_one: "Delete “{name}” for good",
      ex_upload: "Upload",
      ex_download: "Download",
      ex_open: "Open",
      ex_sort: "Sort",
      ex_view: "View",
      ex_view_large: "Large icons",
      ex_view_medium: "Medium icons",
      ex_view_list: "List",
      ex_view_details: "Details",
      ex_view_tiles: "Tiles",
      ex_col_name: "Name",
      ex_col_modified: "Date modified",
      ex_col_type: "Type",
      ex_col_size: "Size",
      ex_asc: "Ascending",
      ex_desc: "Descending",
      ex_back: "Back (Alt + ←)",
      ex_forward: "Forward (Alt + →)",
      ex_up: "Up to the parent folder",
      ex_refresh: "Refresh (F5)",
      ex_search: "Search {name}",
      ex_settings: "Storage locations",
      ex_settings_hint: "config is always there. Further locations are listed when Home Assistant can see them. Release your own folders in configuration.yaml with allowlist_external_dirs or media_dirs.",
      ex_hidden: "Hidden files and folders",
      ex_hidden_hint: "Names starting with a dot such as .storage – changes there can break Home Assistant.",
      ex_quick: "Quick access",
      ex_places: "Storage locations",
      ex_unavailable: "Not available in this installation",
      ex_folder_type: "File folder",
      ex_file_type: "{ext} file",
      ex_file_plain: "File",
      ex_items: "{n} items",
      ex_item: "1 item",
      ex_selected: "{n} selected",
      ex_empty: "This folder is empty.",
      ex_no_match: "No items match your search.",
      ex_loading: "Loading …",
      ex_failed: "Error",
      ex_copy_path: "Copy path",
      ex_path_copied: "Path copied",
      ex_select_all: "Select all",
      ex_props: "Properties",
      ex_props_location: "Location",
      ex_props_contains: "Contains",
      ex_props_contains_v: "{files} files, {folders} folders",
      ex_pasting: "Pasting …",
      ex_pasted: "{n} pasted",
      ex_moved: "{n} moved",
      ex_deleted: "{n} deleted",
      ex_drop: "Drop to upload",
      ex_drop_into: "Into “{name}”",
      ex_no_download_folder: "Folders cannot be downloaded – only files.",
      ex_admin: "The Explorer is for administrators only.",
      ex_truncated: "Only the first 5000 entries are shown.",
      ex_copy_word: "Copy",
      ex_open_image: "View",
      ex_open_editor: "Open in {name}",
      ed_title: "File editor",
      ed_view: "View only",
      ed_opening: "Opening …",
      ed_none: "There is no File editor here (it needs Home Assistant OS or Supervised with the app “File editor”) – the file is only shown.",
      ed_missing: "The app “File editor” is not installed (Settings › Apps) – the file is only shown.",
      ed_unmapped: "The {name} cannot see this storage location – the file is only shown.",
      ed_basepath: "The {name} may only open the configuration folder (option “enforce_basepath” of the app) – the file is only shown.",
      ed_chars: "The File editor cannot open names with ' or \\ – the file is only shown.",
      ed_too_big: "The file is larger than 5 MB – it is downloaded.",
      ed_stopped: "{name} is not running",
      ed_start: "Start {name} and open",
      ed_starting: "{name} is starting …",
      ed_dirty: "Something is still unsaved in the File editor",
      ed_discard: "Close without saving",
      iv_prev: "Previous picture (←)",
      iv_next: "Next picture (→)",
      iv_zoom_in: "Zoom in (+)",
      iv_zoom_out: "Zoom out (−)",
      iv_fit: "Fit (0)",
      iv_actual: "Actual size (1)",
      iv_rotate: "Rotate (R)",
      iv_draw: "Open in Draw",
      iv_tab: "Open in a new tab",
      iv_delete: "Delete (Del)",
      iv_close: "Close (Esc)",
      iv_failed: "The picture cannot be loaded",
      iv_text_big: "The file is larger than 2 MB – please download it to view it.",
      notes_new: "New note",
      notes_delete: "Delete note",
      notes_delete_sure: "Really delete?",
      notes_empty: "No notes yet",
      notes_untitled: "Untitled",
      notes_placeholder: "Write a note … The first line is the title.",
      notes_saving: "Saving …",
      notes_saved: "Saved",
      notes_search: "Search notes",
      shot_take: "Take screenshot",
      shot_delay: "Delay",
      shot_now: "Now",
      shot_hide: "Hide this window meanwhile",
      shot_hint: "The browser asks what to capture - best choose \"This tab\". The image goes to Media › ha-style-hub.",
      shot_secure: "Browsers only allow screen capture over a secure connection (https or localhost). Over http the tool is not available.",
      shot_wait: "Capture in {n} s …",
      shot_saving: "Saving …",
      shot_saved: "Saved in Media › ha-style-hub",
      shot_failed: "Screenshot failed",
      shot_cancel: "Capture cancelled",
      shot_download: "Download",
      shot_media: "Open in the media browser",
      shot_recent: "Saved recently",
      shot_none: "No screenshots yet",
      draw_pen: "Pen",
      draw_marker: "Marker",
      draw_eraser: "Eraser",
      draw_line: "Line",
      draw_arrow: "Arrow",
      draw_rect: "Rectangle",
      draw_ellipse: "Ellipse",
      draw_color: "Own colour",
      draw_size: "Stroke width",
      draw_undo: "Undo (Ctrl+Z)",
      draw_redo: "Redo (Ctrl+Y)",
      draw_new: "New",
      draw_open: "Open image",
      draw_file: "Image from this device",
      draw_save: "Save to media",
      draw_recent: "Drawings and screenshots",
      draw_none: "Nothing in Media › ha-style-hub yet",
      draw_loading: "Loading …",
      draw_load_failed: "The image could not be opened",
      draw_save_failed: "Saving failed",
      draw_cleared: "New drawing",
      folder_new: "New folder",
      folder_default: "New folder",
      folder_name: "Name of the folder",
      folder_look: "Icon and colour",
      folder_programs: "Programs",
      folder_files: "Files",
      folder_upload: "Upload",
      folder_import: "Screenshots & drawings",
      folder_import_hint: "A click puts the image into this folder (it is moved here from Media › ha-style-hub).",
      folder_import_none: "No screenshots or drawings in Media › ha-style-hub",
      folder_imported: "Put into the folder",
      folder_empty_apps: "Drag programs onto the folder or use right-click › Put into folder.",
      folder_empty_files: "Drop files here or upload them.",
      folder_files_failed: "The files could not be loaded",
      folder_drop: "Release to upload",
      folder_uploading: "Uploading … {n}/{m}",
      folder_uploaded: "{n} file(s) uploaded",
      folder_upload_failed: "Upload failed",
      folder_to_desktop: "To the desktop",
      folder_remove: "Take out of the folder",
      folder_delete: "Delete folder …",
      folder_delete_confirm: "Really delete the folder",
      folder_deleted: "Folder deleted - programs are back on the desktop, files in Media › ha-style-hub",
      folder_full: "The folder is full",
      folder_full_list: "There are already as many folders as possible",
      file_delete: "Delete …",
      file_delete_confirm: "Delete for good",
      calc_clear: "Clear",
      calc_back: "Back",
      calc_error: "Error",
      icon_color: "Symbol color",
      icon_color_reset: "Default color",
    },
  };

  /* ------------------------------------------------------ Konstanten */

  // Lage des Hauptfensters und der letzten weiteren Fenster (pro Browser).
  const WIN_KEY = "ha-style-hub-desktop-win";
  // 1.6.4: Die offenen Fenster - beim naechsten Betreten kommen sie wieder.
  const SESSION_KEY = "ha-style-hub-desktop-session";
  const SESSION_MAX = 16;
  // Die Seiten der Einstellungen, wie Home Assistant sie zuletzt gezeigt hat
  // (Name, Symbol, Farbe) - fuer das Startmenue, auch bevor die Seite da ist.
  const APPS_KEY = "ha-style-hub-desktop-apps";
  // Einmalig: das Panel von HA Style Hub direkt bei der Desktop-Ansicht oeffnen.
  const GOTO_KEY = "ha-style-hub-goto";
  // Schmaler als das: die normale Einstellungsseite (Handy, kleines Tablet).
  const MIN_WIDTH = 900;
  const HA_BLUE = "#18BCF2";
  const TRAY_KEYS = ["notifications", "updates", "repairs", "cpu", "ram", "user", "peek"];
  const WIDGET_TYPES = ["system", "updates", "repairs", "entities", "clock", "camera", "radio", "card"];
  // 1.6.4: eine Groessenskala fuer alle Widgets (auch Karten) - "Mittel" ist
  // bei jedem Widget gleich breit. Alte Breiten werden darauf abgebildet.
  const WIDGET_SIZES = { s: 240, m: 320, l: 420, xl: 560 };
  const LEGACY_WIDTHS = { 220: 240, 260: 240, 300: 320, 340: 320, 400: 420, 440: 420, 600: 560 };
  const WG_PAD = 12;
  const WG_GAP = 12;
  // 1.6.4: Karten aus Home Assistant als Widget (gleiche Grenze wie die Popup-Karten)
  const CARD_SIZES = WIDGET_SIZES;
  const CARD_WIDTH_MAX = 640;
  const CARD_MAX = 51200;
  const CARDS_TOTAL_MAX = 204800;
  const widgetWidthMax = () => CARD_WIDTH_MAX;
  const SYSTEM_ITEMS = ["cpu", "ram", "disk"];
  const WIDGETS_MAX = 12;
  const PINNED_MAX = 24;
  const ICONS_MAX = 40;
  const LONG_PRESS = 520;
  const BAR_H = 36;
  // Unterseiten, die zu einem Programm gehoeren (Reiter derselben Seite).
  const ALIASES = {
    "/config/integrations": ["/config/devices", "/config/entities", "/config/helpers"],
    "/config/automation": ["/config/scene", "/config/script", "/config/blueprint"],
    "/config/areas": ["/config/labels", "/config/zone"],
    "/config/lovelace/dashboards": ["/config/lovelace"],
    "/config/person": ["/config/users"],
    "/config/apps": ["/config/app"],
  };
  const LINK_PATH = /^\/(?!\/)[A-Za-z0-9_\-./?=&%#~+]*$/;
  const ENTITY_ID = /^[a-z0-9_]+\.[a-z0-9_]+$/;
  const ICON_NAME = /^[a-z0-9-]+:[a-z0-9-]+$/i;
  const SVG_PATH = /^[MmLlHhVvCcSsQqTtAaZz0-9eE.,\s-]{1,6000}$/;
  // Tools des Desktops (keine Seite von Home Assistant): eigene Fenster
  const TOOLS = ["calculator", "notes", "screenshot", "draw", "explorer", "games", "youtube", "pixelflop"];
  const TOOL_ID = /^tool:(calculator|notes|screenshot|draw|explorer|games|youtube|pixelflop)$/;
  // 1.6.5: Radio unter Tools = der Radio Browser im Medienbrowser von Home Assistant
  const RADIO_PATH = "/media-browser/browser/app%2Cmedia-source%3A%2F%2Fradio_browser";
  const RADIO_LOOK = ["mdi:radio", "#e2574c"];
  // 1.6.5: Kamera als Widget und in einem eigenen Fenster
  const CAMERA_ID = /^camera\.[a-z0-9_]{1,240}$/;
  const CAMERA_WIN = /^camera:(camera\.[a-z0-9_]{1,240})$/;
  const CAMERA_SIZE = [860, 520];
  const CAMERA_COLOR = "#3f7fbf";
  const TOOL_LOOK = {
    calculator: ["mdi:calculator-variant-outline", "#5c6bc0", 360, 500],
    notes: ["mdi:note-text-outline", "#e0952b", 780, 540],
    screenshot: ["mdi:monitor-screenshot", "#18a38a", 520, 560],
    draw: ["mdi:draw", "#d0457a", 960, 680],
    explorer: ["mdi:folder-search-outline", "#e3a21a", 1000, 640],
    games: ["mdi:gamepad-variant-outline", "#7b52d6", 600, 780],
    youtube: ["mdi:youtube", "#e02f2f", 960, 640],
    pixelflop: ["mdi:image-edit-outline", "#4a55d6", 1180, 760],
  };
  // 1.6.5: Spiele - eigene HTML-Dateien unter www/games, im Fenster abgeschottet
  // (sandbox ohne allow-same-origin: kein Zugriff auf Home Assistant)
  const STATIC_URL = "/ha_style_hub-static/";
  const GAMES_URL = `${STATIC_URL}games/`;
  // 1.6.5: PixelFlop - Bildeditor, laeuft wie die Spiele abgeschottet; Logo in der Kachel
  const PIXELFLOP_URL = `${STATIC_URL}tools/pixelflop.html`;
  const TOOL_IMAGE = { pixelflop: `${STATIC_URL}tools/pixelflop.svg` };
  // Was sich PixelFlop und Spiele merken duerfen (je Browser): erlaubte Namen
  const APP_STORE = {
    pixelflop: /^pixelflop\.(lang|theme|unit|notice)$/,
    sektornull: /^sektorNull3D$/,
  };
  const APP_STORE_KEY = "ha-style-hub-app-";
  // Das iframe darf selbst keine Seiten oeffnen. Es nennt nur den Namen, die
  // Adresse steht fest hier - eine fremde Adresse kann es nicht uebergeben.
  const APP_LINKS = {
    pixelflop: {
      repo: "https://github.com/jayjojayson/PixelFlop",
      releases: "https://github.com/jayjojayson/PixelFlop/releases/latest",
    },
  };
  const GAMES = [
    ["tetris", "🧱", "#03a9f4"],
    ["defender", "🚀", "#00f2ff"],
    ["asteroids", "☄️", "#ff3d00"],
    ["centipede", "🐛", "#00ff00"],
    ["pacman", "👻", "#ffff00"],
    ["spaceinvaders", "👾", "#da8b2e"],
    ["snake", "🐍", "#00ff88"],
    ["mastermind", "🧠", "#ff6b35"],
    ["minesweeper", "💣", "#ff4444"],
    ["frogger", "🐸", "#00cc44"],
    ["g2048", "🔢", "#edc22e"],
    ["sektornull", "❄️", "#4fc3f7", 1180, 760],
  ];
  // 1.6.5: YouTube - nur der offizielle Player zum Einbetten, abgeschottet.
  // Die Adresse baut der Desktop selbst aus der geprueften Video- oder
  // Playlist-ID; eine eingegebene Adresse wird nie direkt geladen.
  const YT_ORIGIN = "https://www.youtube-nocookie.com";
  const YT_VIDEO = /^[A-Za-z0-9_-]{11}$/;
  const YT_LIST = /^(PL|UU|FL|OLAK5uy_)[A-Za-z0-9_-]{8,60}$/;
  const YT_KEY = "ha_style_hub_youtube";
  const YT_MAX = 48;
  const YT_CHANNEL = /^UC[A-Za-z0-9_-]{22}$/;
  const YT_CHANNELS_MAX = 30;
  const YT_PICTURE = /^https:\/\/yt3\.(googleusercontent|ggpht)\.com\/[A-Za-z0-9_\-/=]{10,400}$/;
  // Kategorien des Startmenues, die sich sortieren lassen
  const START_CATS = ["settings", "system", "panels", "tools", "more"];
  const START_MAX = 120;
  // Explorer: Speicherorte, Ansichten, eigene Einstellungen je Browser
  const EX_ROOTS = ["config", "media", "share", "ssl", "addons", "addon_configs"];
  const EX_DIR = /^dir_[0-9a-f]{8}$/;
  const EX_ROOT_ICONS = { config: "mdi:home-assistant", media: "mdi:image-multiple-outline", share: "mdi:folder-account-outline", ssl: "mdi:shield-key-outline", addons: "mdi:puzzle-outline", addon_configs: "mdi:folder-cog-outline" };
  const exRootIcon = (root) => EX_ROOT_ICONS[root] || "mdi:folder-network-outline";
  const EX_QUICK = [
    ["www", "mdi:web"],
    ["custom_components", "mdi:puzzle-outline"],
    ["blueprints", "mdi:floor-plan"],
    ["themes", "mdi:palette-outline"],
    [".storage", "mdi:database-outline"],
  ];
  const EX_VIEWS = ["large", "medium", "tiles", "list", "details"];
  const EX_SORTS = ["name", "modified", "type", "size"];
  const EX_KEY = "ha-style-hub-explorer";
  const EX_FILE_URL = "/api/ha_style_hub/explorer_file";
  const EX_UPLOAD_URL = "/api/ha_style_hub/explorer_upload";
  const EX_THUMB_MAX = 8 * 1024 * 1024;
  // Bildansicht und File editor
  const EX_IMAGE = /\.(png|jpe?g|gif|webp|svg|bmp|avif|ico)$/i;
  const CODE_FILE = /\.(ya?ml|json|jsonc|js|mjs|cjs|ts|html?|css|scss|txt|md|markdown|py|xml|conf|cfg|ini|log|sh|bash|csv|tsv|toml|jinja2?|j2|env|properties|lua|sql|service|rules|gitignore|dockerignore|bat|cmd|ps1|pem|crt|key|template|tmpl|ha_version|txt)$/i;
  const EDITOR_SLUG = "core_configurator";
  const EDITOR_MAX = 5 * 1024 * 1024;
  const TEXT_VIEW_MAX = 2 * 1024 * 1024;
  // Draw: Groesse einer neuen Zeichnung, Farben, freie Werkzeuge
  const DRAW_W = 1600;
  const DRAW_H = 1000;
  const DRAW_MAX = 2400;
  const DRAW_COLORS = ["#111111", "#ffffff", "#e5484d", "#f5a524", "#f7d046", "#30a46c", "#12a594", "#0090ff", "#6e56cf", "#d6409f"];
  const DRAW_FREE = ["pen", "marker", "eraser"];
  // Ordner des Desktops: "folder:<id>" - Programme und Dateien (Medien › ha-style-hub/folders/<id>)
  const FOLDER_ID = /^folder:([a-z0-9]{1,16})$/;
  const FOLDERS_MAX = 24;
  const FOLDER_ITEMS_MAX = 60;
  const FOLDER_COLOR = "#d9a21b";
  const FOLDER_SIZE = [760, 540];
  const FOLDER_FILE_URL = "/api/ha_style_hub/folder_file";
  const FOLDER_ICONS = ["mdi:folder", "mdi:folder-star", "mdi:folder-home", "mdi:folder-cog", "mdi:folder-image", "mdi:folder-music", "mdi:folder-text", "mdi:folder-account", "mdi:folder-heart", "mdi:folder-wrench", "mdi:folder-lightning", "mdi:folder-table"];
  const IMAGE_FILE = /\.(png|jpe?g|gif|webp|svg|bmp|avif)$/i;
  // Im Browser ansehen statt herunterladen
  const VIEW_FILE = /\.(png|jpe?g|gif|webp|svg|bmp|avif|pdf|txt|md|json|ya?ml|log|csv|mp4|webm|mp3|ogg|wav)$/i;
  const hasFiles = (event) => !!(event.dataTransfer && [...(event.dataTransfer.types || [])].indexOf("Files") >= 0);
  const fileIcon = (name) => {
    const ext = (String(name).split(".").pop() || "").toLowerCase();
    if (/^(pdf)$/.test(ext)) return "mdi:file-pdf-box";
    if (/^(zip|rar|7z|gz|tar)$/.test(ext)) return "mdi:folder-zip-outline";
    if (/^(mp3|ogg|wav|flac|m4a)$/.test(ext)) return "mdi:file-music-outline";
    if (/^(mp4|webm|mov|mkv)$/.test(ext)) return "mdi:file-video-outline";
    if (/^(ya?ml|json|js|py|css|html|sh)$/.test(ext)) return "mdi:file-code-outline";
    if (/^(xlsx?|csv|ods)$/.test(ext)) return "mdi:file-table-outline";
    if (/^(docx?|odt|txt|md|rtf|log)$/.test(ext)) return "mdi:file-document-outline";
    return "mdi:file-outline";
  };
  const fileSize = (bytes) => {
    const n = Number(bytes) || 0;
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(n < 10240 ? 1 : 0)} KB`;
    return `${(n / 1024 / 1024).toFixed(1)} MB`;
  };
  /** Ein Programm: Seite in Home Assistant oder ein Tool. */
  const isProgram = (raw) => typeof raw === "string" && (TOOL_ID.test(raw) || /^folder:[a-z0-9]{1,16}$/.test(raw) || (LINK_PATH.test(raw) && raw !== "/"));
  /** Die Karte, mit der Home Assistant eine Kamera zeigt (WebRTC, HLS oder MJPEG). */
  const cameraCard = (entity, live) =>
    entity && CAMERA_ID.test(entity)
      ? { type: "picture-entity", entity, camera_view: live === false ? "auto" : "live", show_name: false, show_state: false, tap_action: { action: "none" }, hold_action: { action: "none" }, double_tap_action: { action: "none" } }
      : null;
  /** Zeit einer YouTube-Adresse: "90", "90s" oder "1h2m3s" in Sekunden. */
  const ytSeconds = (raw) => {
    const m = /^(?:(\d{1,3})h)?(?:(\d{1,4})m)?(?:(\d{1,6})s?)?$/.exec(String(raw || ""));
    return m ? Number(m[1] || 0) * 3600 + Number(m[2] || 0) * 60 + Number(m[3] || 0) : 0;
  };
  /**
   * Eingabe im YouTube-Tool lesen: { v, l, s } = Video, Playlist, Startzeit;
   * { page } = Seite von YouTube, die sich nicht einbetten laesst; { q } = Suche.
   */
  const ytParse = (raw) => {
    const text = String(raw || "").trim();
    if (!text) return null;
    let url = null;
    if (/^(https?:\/\/)?([a-z0-9-]+\.)?(youtube\.com|youtu\.be|youtube-nocookie\.com)\//i.test(text)) {
      try {
        url = new URL(/^https?:\/\//i.test(text) ? text : `https://${text}`);
      } catch (err) {
        url = null;
      }
    }
    // "@name" oder eine Kanal-ID ohne Adresse
    if (!url && (/^@[^\s/?#]{2,100}$/.test(text) || YT_CHANNEL.test(text))) return { ch: text };
    if (!url) return /^https?:\/\//i.test(text) ? { bad: true } : { q: text.slice(0, 200) };
    const parts = url.pathname.split("/").filter(Boolean);
    let v = "";
    if (/youtu\.be$/i.test(url.hostname)) v = parts[0] || "";
    else if (["shorts", "live", "embed", "v"].indexOf(parts[0]) >= 0) v = parts[1] || "";
    else v = url.searchParams.get("v") || "";
    const l = url.searchParams.get("list") || "";
    // Kanal: @name, c/name, user/name oder die ID
    if (!v && !l) {
      let name = "";
      try {
        name = decodeURIComponent(/^(c|user|channel)$/.test(parts[0] || "") ? parts[1] || "" : parts[0] || "");
      } catch (err) {
        name = "";
      }
      if (parts[0] === "channel" && YT_CHANNEL.test(name)) return { ch: name };
      if (/^@[^\s/?#]{2,100}$/.test(name)) return { ch: name };
      if (/^(c|user)$/.test(parts[0] || "") && /^[^\s/?#]{1,100}$/.test(name)) return { ch: `${parts[0]}/${name}` };
    }
    const out = { v: YT_VIDEO.test(v) ? v : "", l: YT_LIST.test(l) ? l : "", s: ytSeconds(url.searchParams.get("t") || url.searchParams.get("start")) };
    if (out.v === "videoseries") out.v = "";
    return out.v || out.l ? out : { page: true };
  };
  // Raster der Desktop-Symbole
  const CELL_W = 92;
  const CELL_H = 100;
  const NOTES_TEXT_MAX = 20000;
  const SCREENSHOT_URL = "/api/ha_style_hub/screenshot";
  // Eigene Farben der Programm-Symbole (Rechtsklick › Farbe des Symbols)
  const PALETTE = ["#e53935", "#f4511e", "#f9a825", "#43a047", "#00897b", "#039be5", "#1e88e5", "#3949ab", "#8e24aa", "#d81b60", "#6d4c41", "#546e7a"];
  const HEX_COLOR = /^#[0-9a-f]{6}$/i;
  const COLORS_MAX = 100;
  // HA Style Hub selbst: farbig im Startmenue (auch unter "Weitere")
  const HSH_PATH = "/ha-style-hub";
  const HSH_COLOR = "#4f6bed";
  // Zuletzt genutzte Programme (pro Browser, wie bei einem Betriebssystem)
  const RECENT_KEY = "ha-style-hub-desktop-recent";
  const RECENT_MAX = 12;

  /* ----------------------------------------------------------- Hilfen */

  const esc = (raw) =>
    String(raw == null ? "" : raw).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  const num = (raw, fallback) => {
    const n = typeof raw === "number" ? raw : parseFloat(raw);
    return Number.isFinite(n) ? n : fallback;
  };
  const isObj = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
  const readJson = (key, fallback) => {
    try {
      const raw = JSON.parse(window.localStorage.getItem(key) || "null");
      return raw === null ? fallback : raw;
    } catch (err) {
      return fallback;
    }
  };
  const writeJson = (key, value) => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      /* privates Fenster - dann eben ohne */
    }
  };
  /** Ein CSS-Wert ohne Moeglichkeit, aus der Regel auszubrechen. */
  const cssValue = (raw) => {
    const text = typeof raw === "string" ? raw.trim() : "";
    if (!text || text.length > 400 || /[;{}\\<>\n\r]/.test(text) || text.indexOf("/*") >= 0) {
      return "";
    }
    let depth = 0;
    for (const ch of text) {
      if (ch === "(") depth += 1;
      if (ch === ")") depth -= 1;
      if (depth < 0) return "";
    }
    return depth === 0 ? text : "";
  };
  /** Ein Bild fuer den Hintergrund: Pfad in Home Assistant oder http(s). */
  const imageUrl = (raw) => {
    const text = typeof raw === "string" ? raw.trim() : "";
    if (!text || text.length > 500) return "";
    if (LINK_PATH.test(text) || /^https?:\/\/[A-Za-z0-9][A-Za-z0-9\-._~:/?#[\]@!$&()*+,=%]*$/i.test(text)) {
      return text.replace(/[()'\s]/g, (c) => ({ "(": "%28", ")": "%29", "'": "%27" })[c] || "%20");
    }
    return "";
  };
  /** Helligkeit einer Farbe (0 dunkel - 1 hell), null wenn unbekannt. */
  let lumaCanvas = null;
  const luma = (color) => {
    const text = cssValue(color);
    if (!text || /url\(|var\(/i.test(text)) return null;
    // Verlauf: Mittel der Farben darin
    if (/gradient/i.test(text)) {
      const stops = text.match(/#[0-9a-f]{3,8}\b|rgba?\([^)]*\)|hsla?\([^)]*\)/gi) || [];
      const values = stops.map((one) => luma(one)).filter((one) => one !== null);
      return values.length ? values.reduce((a, b) => a + b, 0) / values.length : null;
    }
    try {
      if (!lumaCanvas) {
        lumaCanvas = document.createElement("canvas");
        lumaCanvas.width = 1;
        lumaCanvas.height = 1;
      }
      const ctx = lumaCanvas.getContext("2d", { willReadFrequently: true });
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = "#000";
      ctx.fillStyle = text;
      ctx.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
      if (a < 40) return null;
      const lin = (v) => {
        const c = v / 255;
        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      };
      return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
    } catch (err) {
      return null;
    }
  };
  const uid = () => Math.random().toString(36).slice(2, 10);

  /** Fenster-Knoepfe und kleine Zeichen (eigene, schlichte Linien). */
  const ICONS = {
    min: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6.5h8" /></svg>',
    max: '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="2" width="8" height="8" rx="1.2" /></svg>',
    restore: '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="4" width="6" height="6" rx="1" /><path d="M4 4V2.8C4 2.4 4.4 2 4.8 2H9.2C9.6 2 10 2.4 10 2.8V7.2C10 7.6 9.6 8 9.2 8H8" /></svg>',
    close: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7" /></svg>',
    chevL: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M7.5 2.5L4 6l3.5 3.5" /></svg>',
    chevR: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M4.5 2.5L8 6l-3.5 3.5" /></svg>',
  };

  /* ------------------------------------------------------------- CSS */

  // 1.6.5: Player, Ansicht und Styles des Radios liegen in ha-style-hub-radio.js,
  // damit auch die Karte auf dem Dashboard sie nutzt.
  const RADIO = window.__haStyleHubRadio || { css: "", art: () => "", radio: null, View: null };

  const DESKTOP_CSS = `
:host { all: initial; display: contents; }
* { box-sizing: border-box; }
.dk {
  --dk-l: 0px;
  --dk-tb: 48px;
  --dk-tbs: 1;
  --dk-font: var(--ha-font-family-body, Roboto, "Segoe UI", system-ui, sans-serif);
  --dk-accent: var(--primary-color, #03a9f4);
  font-family: var(--dk-font);
  font-size: 14px;
  color: var(--dk-fg);
  -webkit-font-smoothing: antialiased;
}
.dk.dark {
  --dk-fg: #eef1f5;
  --dk-fg2: rgba(238, 241, 245, 0.66);
  --dk-panel: rgba(28, 32, 38, 0.86);
  --dk-panel-solid: #1c2026;
  --dk-line: rgba(255, 255, 255, 0.09);
  --dk-hover: rgba(255, 255, 255, 0.08);
  --dk-press: rgba(255, 255, 255, 0.14);
  --dk-shadow: 0 18px 50px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 255, 255, 0.06);
  --dk-bar: #23272e;
  --dk-bar-off: #1b1e23;
  --dk-glass: rgba(24, 28, 34, 0.62);
  --dk-field: rgba(255, 255, 255, 0.07);
}
.dk.light {
  --dk-fg: #1b1f24;
  --dk-fg2: rgba(27, 31, 36, 0.62);
  --dk-panel: rgba(250, 251, 253, 0.9);
  --dk-panel-solid: #f7f8fa;
  --dk-line: rgba(0, 0, 0, 0.08);
  --dk-hover: rgba(0, 0, 0, 0.055);
  --dk-press: rgba(0, 0, 0, 0.1);
  --dk-shadow: 0 18px 50px rgba(20, 30, 50, 0.25), 0 0 0 1px rgba(0, 0, 0, 0.06);
  --dk-bar: #eceef2;
  --dk-bar-off: #f4f5f7;
  --dk-glass: rgba(255, 255, 255, 0.6);
  --dk-field: rgba(0, 0, 0, 0.05);
}
button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; }
button:focus-visible, [tabindex]:focus-visible, input:focus-visible { outline: 2px solid var(--dk-accent); outline-offset: 1px; }
ha-icon, ha-svg-icon, ha-state-icon { --mdc-icon-size: 20px; display: inline-flex; }

/* Hintergrund */
.wall {
  position: fixed; z-index: 7; top: 0; bottom: 0; left: var(--dk-l); right: 0;
  background: var(--dk-wall); background-size: cover; background-position: center;
  overflow: hidden; touch-action: manipulation;
}
.dk[data-pos="top"] .wall .area { top: var(--dk-tb); bottom: 0; }
.area { position: absolute; left: 0; right: 0; top: 0; bottom: var(--dk-tb); }

/* 1.6.5: Partikel ueber Farbe oder Bild, unter Logo, Symbolen und Widgets */
.pt { position: absolute; inset: 0; pointer-events: none; }
.pt:empty { display: none; }

/* Desktop-Symbole */
.icons { position: absolute; inset: 0; pointer-events: none; }
.icons .icon { position: absolute; pointer-events: auto; touch-action: none; }
.icons .icon[data-drag] { z-index: 3; opacity: .85; transition: none; }
.icons .drop { position: absolute; width: 88px; height: 92px; border-radius: 10px; box-shadow: inset 0 0 0 2px var(--dk-icon-ring, rgba(255,255,255,.35)); background: var(--dk-icon-hover, rgba(255,255,255,.1)); pointer-events: none; }
.icons .drop[hidden] { display: none; }
/* Logo in der Mitte des Hintergrunds */
.logo { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -54%); display: none; pointer-events: none; }
.dk[data-logo] .logo { display: block; }
.logo::before { content: ""; position: absolute; inset: -60%; border-radius: 50%;
  background: radial-gradient(closest-side, rgba(24, 188, 242, 0.28), rgba(24, 188, 242, 0.08) 55%, transparent 75%); }
.logo ha-icon { position: relative; --mdc-icon-size: clamp(140px, 24vh, 260px); color: ${HA_BLUE}; opacity: 0.92;
  filter: drop-shadow(0 0 26px rgba(24, 188, 242, 0.55)) drop-shadow(0 10px 30px rgba(0, 0, 0, 0.25)); }
.dk.light .logo ha-icon { opacity: 0.85; filter: drop-shadow(0 0 22px rgba(24, 188, 242, 0.45)); }
.dk[data-pos="top"] .logo { top: calc(50% + var(--dk-tb) / 2); }
.dk[data-pos="bottom"] .logo { top: calc(50% - var(--dk-tb) / 2); }
.icon {
  width: 88px; height: 92px; border-radius: 10px; display: flex; flex-direction: column;
  align-items: center; justify-content: flex-start; gap: 6px; padding: 8px 4px 4px; text-align: center;
  color: var(--dk-icon-fg, #fff); text-shadow: var(--dk-icon-shadow, 0 1px 3px rgba(0, 0, 0, 0.75)); -webkit-user-select: none; user-select: none;
}
.icon:hover { background: var(--dk-icon-hover, rgba(255, 255, 255, 0.12)); }
.icon[data-sel] { background: var(--dk-icon-sel, rgba(255, 255, 255, 0.2)); box-shadow: inset 0 0 0 1px var(--dk-icon-ring, rgba(255, 255, 255, 0.35)); }
.icon .tile { width: 44px; height: 44px; border-radius: 12px; display: grid; place-items: center; box-shadow: 0 4px 12px rgba(0,0,0,0.35); }
.icon .tile ha-icon, .icon .tile ha-svg-icon { --mdc-icon-size: 26px; color: #fff; }
.icon .lbl { font-size: 12px; line-height: 1.2; max-height: 2.4em; overflow: hidden; word-break: break-word; }

/* Programm-Kachel (Startmenue, Symbole) */
.tile { background: var(--tile, #546e7a); color: #fff; }
/* 1.6.5: Logo eines Programms in der Kachel */
.tile .tile-img { width: 66%; height: 66%; display: block; object-fit: contain; pointer-events: none; filter: drop-shadow(0 1px 2px rgba(0, 0, 0, .35)); }

/* Widgets */
.wg {
  position: absolute; width: var(--w, 300px); border-radius: 16px; color: var(--dk-fg);
  background: var(--dk-glass); -webkit-backdrop-filter: blur(18px) saturate(1.3); backdrop-filter: blur(18px) saturate(1.3);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25), inset 0 0 0 1px var(--dk-line); overflow: hidden;
}
.wg[data-drag] { box-shadow: 0 18px 44px rgba(0, 0, 0, 0.4), inset 0 0 0 1px var(--dk-accent); opacity: 0.94; }
.wg-head {
  display: flex; align-items: center; gap: 8px; padding: 10px 12px 6px; cursor: grab; touch-action: none;
  font-size: 12px; font-weight: 600; letter-spacing: .02em; text-transform: uppercase; color: var(--dk-fg2);
  -webkit-user-select: none; user-select: none;
}
.wg-head > ha-icon { --mdc-icon-size: 16px; flex: none; }
.wg-head .ttl { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.wg-tools { display: flex; gap: 2px; margin: -4px -6px -4px 0; flex: none; }
.wg-tool { width: 28px; height: 28px; border-radius: 8px; display: grid; place-items: center; color: var(--dk-fg2); cursor: pointer; }
.wg-tool:hover { background: var(--dk-hover); color: var(--dk-fg); }
.wg-tool ha-icon { --mdc-icon-size: 18px; }
.wg[data-collapsed] .wg-body { display: none; }
.wg[data-nochart] .sys-cell svg, .wg[data-nochart] .sys-cell .bar { display: none; }
.wg[data-collapsed] .wg-head { padding-bottom: 10px; }
.wg { transition: top .18s ease, left .18s ease; }
.wg[data-drag], .widgets:not([data-dragging]) .wg.no-anim { transition: none; z-index: 3; }
.wg-slot { position: absolute; border-radius: 16px; box-shadow: inset 0 0 0 2px var(--dk-icon-ring, rgba(255,255,255,.35)); background: var(--dk-icon-hover, rgba(255,255,255,.08)); pointer-events: none; transition: top .12s ease, left .12s ease; }
.wg-slot[hidden] { display: none; }
.wg-head .cnt { min-width: 20px; height: 20px; padding: 0 6px; border-radius: 10px; background: var(--dk-accent); color: var(--dk-on-accent, #fff); font-size: 11px; display: grid; place-items: center; }
.wg-head .cnt[hidden] { display: none; }
.wg-body { padding: 2px 12px 12px; }
.wg-empty { color: var(--dk-fg2); font-size: 13px; padding: 6px 0 2px; }
/* 1.6.4: Karten aus Home Assistant als Widget */
.wg-body.wg-card { padding: 2px 8px 8px; max-height: calc(100vh - var(--dk-tb) - 90px); overflow: auto; overscroll-behavior: contain; color: var(--primary-text-color); }
.wg-body.wg-card > * { display: block; }
.wg-body.wg-card .wg-empty { padding: 6px 4px 2px; color: var(--dk-fg2); }

.wg-row { display: flex; align-items: center; gap: 10px; width: 100%; padding: 7px 8px; margin: 0 -8px; border-radius: 9px; text-align: left; width: calc(100% + 16px); }
.wg-row:hover { background: var(--dk-hover); }
.wg-row .t { flex: 1; min-width: 0; }
.wg-row .t b { display: block; font-weight: 500; font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.wg-row .t small { display: block; color: var(--dk-fg2); font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.wg-row .v { font-variant-numeric: tabular-nums; font-weight: 600; white-space: nowrap; }
.wg-row .ic { width: 30px; height: 30px; border-radius: 9px; display: grid; place-items: center; background: var(--dk-field); flex: none; }
.wg-more { font-size: 12px; color: var(--dk-fg2); padding: 4px 0 0; }
.sys { display: grid; grid-template-columns: repeat(var(--n, 3), minmax(0, 1fr)); gap: 8px; }
.sys-cell { background: var(--dk-field); border-radius: 12px; padding: 10px; min-width: 0; }
.sys-cell .k { font-size: 11px; color: var(--dk-fg2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sys-cell .n { font-size: 24px; font-weight: 600; line-height: 1.15; font-variant-numeric: tabular-nums; }
.sys-cell .n small { font-size: 12px; font-weight: 500; margin-left: 2px; color: var(--dk-fg2); }
.sys-cell .s { font-size: 11px; color: var(--dk-fg2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sys-cell svg { display: block; width: 100%; height: 26px; margin-top: 6px; }
.sys-cell svg .a { fill: color-mix(in srgb, var(--dk-accent) 22%, transparent); }
.sys-cell svg .l { fill: none; stroke: var(--dk-accent); stroke-width: 1.6; vector-effect: non-scaling-stroke; }
.sys-cell .bar { height: 6px; margin-top: 14px; border-radius: 3px; background: var(--dk-line); overflow: hidden; }
.sys-cell .bar i { display: block; height: 100%; width: 0; background: var(--dk-accent); border-radius: 3px; }
.sys-cell[data-level="warn"] { --dk-accent: #f0a020; }
.sys-cell[data-level="crit"] { --dk-accent: #e5484d; }
.clock-big { font-size: 44px; font-weight: 300; line-height: 1; letter-spacing: -.01em; font-variant-numeric: tabular-nums; padding: 2px 0 4px; }
.clock-date { color: var(--dk-fg2); font-size: 14px; }

/* Fenster */
.win {
  position: fixed; z-index: var(--z, 20); left: var(--x); top: var(--y); width: var(--w); height: var(--h);
  border-radius: 10px; background: var(--dk-panel-solid); box-shadow: var(--dk-shadow);
  display: flex; flex-direction: column;
}
.win[hidden] { display: none; }
.win[data-max] { border-radius: 0; }
.win-bar {
  height: ${BAR_H}px; flex: none; display: flex; align-items: center; gap: 8px; padding: 0 4px 0 12px;
  background: var(--dk-bar-off); border-radius: 10px 10px 0 0; touch-action: none; -webkit-user-select: none; user-select: none;
  border-bottom: 1px solid var(--dk-line);
}
.win[data-focus] .win-bar { background: var(--dk-bar); }
.win[data-max] .win-bar { border-radius: 0; }
.win-bar .ico { width: 20px; height: 20px; border-radius: 6px; display: grid; place-items: center; flex: none; }
.win-bar .ico ha-icon, .win-bar .ico ha-svg-icon { --mdc-icon-size: 14px; color: #fff; }
.win-bar .ttl { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: 13px; color: var(--dk-fg2); }
.win[data-focus] .win-bar .ttl { color: var(--dk-fg); }
.win-bar button { width: 40px; height: 28px; border-radius: 7px; display: grid; place-items: center; color: var(--dk-fg2); flex: none; }
.win-bar button:hover { background: var(--dk-hover); color: var(--dk-fg); }
.win-bar button.x:hover { background: #d93a3f; color: #fff; }
.win-bar svg { width: 12px; height: 12px; fill: none; stroke: currentColor; stroke-width: 1.3; }
.win-body { flex: 1; min-height: 0; position: relative; border-radius: 0 0 10px 10px; overflow: hidden; background: var(--primary-background-color, var(--dk-panel-solid)); }
.win[data-max] .win-body { border-radius: 0; }
.win-body iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; background: var(--primary-background-color, #111); }
.win-load { position: absolute; inset: 0; display: grid; place-items: center; color: var(--dk-fg2); font-size: 13px; }
.rs { position: absolute; z-index: 2; touch-action: none; }
.rs[data-e="n"] { top: -7px; left: 10px; right: 10px; height: 7px; cursor: ns-resize; }
.rs[data-e="s"] { bottom: -8px; left: 10px; right: 10px; height: 8px; cursor: ns-resize; }
.rs[data-e="e"] { right: -8px; top: 10px; bottom: 10px; width: 8px; cursor: ew-resize; }
.rs[data-e="w"] { left: -8px; top: 10px; bottom: 10px; width: 8px; cursor: ew-resize; }
.rs[data-e="ne"] { right: -10px; top: -10px; width: 20px; height: 20px; cursor: nesw-resize; }
.rs[data-e="nw"] { left: -10px; top: -10px; width: 20px; height: 20px; cursor: nwse-resize; }
.rs[data-e="se"] { right: -12px; bottom: -12px; width: 24px; height: 24px; cursor: nwse-resize; }
.rs[data-e="sw"] { left: -12px; bottom: -12px; width: 24px; height: 24px; cursor: nesw-resize; }
.win[data-max] .rs { display: none; }
.snap { position: fixed; z-index: 4990; border-radius: 12px; background: color-mix(in srgb, var(--dk-accent) 18%, transparent); box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--dk-accent) 60%, transparent); pointer-events: none; transition: all .12s ease; }
.snap[hidden] { display: none; }
.shield { position: fixed; inset: 0; z-index: 5300; }
.shield[hidden] { display: none; }

/* Tools */
.win-body.tool { background: var(--dk-panel-solid); color: var(--dk-fg); }
.calc { height: 100%; display: flex; flex-direction: column; padding: 10px; gap: 10px; }
.calc-out { flex: 0 0 auto; padding: 10px 8px 6px; text-align: right; min-height: 96px; display: flex; flex-direction: column; justify-content: flex-end; }
.calc-expr { color: var(--dk-fg2); font-size: 14px; min-height: 20px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; direction: ltr; }
.calc-num { font-size: 44px; font-weight: 300; font-variant-numeric: tabular-nums; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.calc-keys { flex: 1; display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: 1fr; gap: 6px; min-height: 0; }
.calc-keys button { border-radius: 10px; font-size: 20px; background: var(--dk-field); box-shadow: inset 0 0 0 1px var(--dk-line); font-variant-numeric: tabular-nums; }
.calc-keys button:hover { background: var(--dk-hover); }
.calc-keys button:active { background: var(--dk-press); }
.calc-keys button.num { font-weight: 500; }
.calc-keys button.fn, .calc-keys button.op { color: var(--dk-fg2); background: transparent; }
.calc-keys button.op { font-size: 22px; }
.calc-keys button.eq { background: var(--dk-accent); color: var(--dk-on-accent, #fff); box-shadow: none; font-size: 22px; }
.nt { height: 100%; display: grid; grid-template-columns: minmax(180px, 34%) minmax(0, 1fr); }
.nt-side { border-right: 1px solid var(--dk-line); display: flex; flex-direction: column; min-height: 0; }
.nt-top { display: flex; gap: 6px; padding: 10px; }
.nt-search { flex: 1; min-width: 0; display: flex; align-items: center; gap: 6px; height: 34px; padding: 0 8px; border-radius: 8px; background: var(--dk-field); box-shadow: inset 0 0 0 1px var(--dk-line); }
.nt-search ha-icon { --mdc-icon-size: 16px; color: var(--dk-fg2); }
.nt-search input { flex: 1; min-width: 0; border: 0; outline: 0; background: none; color: inherit; font: inherit; font-size: 13px; }
.nt-new { width: 34px; height: 34px; border-radius: 8px; display: grid; place-items: center; background: var(--dk-accent); color: var(--dk-on-accent, #fff); flex: none; }
.nt-list { flex: 1; overflow: auto; padding: 0 6px 8px; }
.nt-item { display: block; width: 100%; text-align: left; padding: 8px 10px; border-radius: 8px; margin-bottom: 2px; }
.nt-item:hover { background: var(--dk-hover); }
.nt-item[aria-selected="true"] { background: var(--dk-press); }
.nt-item b { display: block; font-weight: 600; font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.nt-item small { display: block; font-size: 12px; color: var(--dk-fg2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.nt-item small span { margin-right: 4px; }
.nt-empty { color: var(--dk-fg2); font-size: 13px; padding: 12px 8px; }
.nt-edit { display: flex; flex-direction: column; min-width: 0; min-height: 0; }
.nt-bar { display: flex; align-items: center; gap: 8px; padding: 8px 10px; border-bottom: 1px solid var(--dk-line); }
.nt-state { flex: 1; font-size: 12px; color: var(--dk-fg2); }
.nt-del { display: inline-flex; align-items: center; gap: 6px; height: 30px; padding: 0 10px; border-radius: 8px; font-size: 12px; color: var(--dk-fg2); }
.nt-del:hover { background: var(--dk-hover); color: #e5484d; }
.nt-del:disabled { opacity: .4; cursor: default; background: none; color: var(--dk-fg2); }
.nt-del ha-icon { --mdc-icon-size: 16px; }
.nt-edit textarea { flex: 1; min-height: 0; resize: none; border: 0; outline: 0; padding: 14px 16px; background: transparent; color: var(--dk-fg); font: inherit; font-size: 14px; line-height: 1.55; }
.sh { height: 100%; overflow: auto; padding: 16px; display: flex; flex-direction: column; gap: 12px; }
.sh-take { display: flex; align-items: center; justify-content: center; gap: 10px; height: 48px; border-radius: 12px; background: var(--dk-accent); color: var(--dk-on-accent, #fff); font-size: 15px; font-weight: 500; }
.sh-take:disabled { opacity: .45; cursor: default; }
.sh-take ha-icon { --mdc-icon-size: 22px; }
.sh-opts { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 18px; font-size: 13px; }
.sh-opts select { margin-left: 6px; height: 30px; border-radius: 7px; border: 0; padding: 0 6px; background: var(--dk-field); color: inherit; font: inherit; box-shadow: inset 0 0 0 1px var(--dk-line); }
.sh-check { display: inline-flex; align-items: center; gap: 6px; cursor: pointer; }
.sh-hint { margin: 0; font-size: 12px; color: var(--dk-fg2); line-height: 1.45; }
.sh-hint.warn, .sh-status.warn { color: #e5484d; }
.sh-status { font-size: 13px; min-height: 18px; }
.sh-last img { display: block; width: 100%; max-height: 220px; object-fit: contain; border-radius: 10px; background: var(--dk-field); box-shadow: inset 0 0 0 1px var(--dk-line); }
.sh-last-row { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 8px; }
.sh-last-row b { flex: 1 1 100%; font-weight: 500; font-size: 12px; color: var(--dk-fg2); word-break: break-all; }
.sh-last-row button { display: inline-flex; align-items: center; gap: 6px; height: 32px; padding: 0 10px; border-radius: 8px; font-size: 12px; background: var(--dk-field); box-shadow: inset 0 0 0 1px var(--dk-line); }
.sh-last-row button:hover { background: var(--dk-hover); }
.sh-last-row ha-icon { --mdc-icon-size: 16px; }
.sh-recent h4 { margin: 4px 0 8px; font-size: 12px; font-weight: 600; color: var(--dk-fg2); }
.sh-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(104px, 1fr)); gap: 8px; }
.sh-thumb { aspect-ratio: 16 / 10; border-radius: 8px; overflow: hidden; background: var(--dk-field); box-shadow: inset 0 0 0 1px var(--dk-line); display: grid; place-items: center; }
.sh-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
.sh-thumb:hover { box-shadow: 0 0 0 2px var(--dk-accent); }
.sh-none { font-size: 12px; color: var(--dk-fg2); }
/* 1.6.4: Ordner */
.icon[data-into] .tile, .drop[data-into] { box-shadow: 0 0 0 3px var(--dk-accent); }
.icon[data-into] { background: var(--dk-icon-hover, rgba(255,255,255,.12)); }
.icon[data-filedrop] { background: var(--dk-icon-hover, rgba(255,255,255,.12)); box-shadow: inset 0 0 0 2px var(--dk-accent); }
.fo { position: relative; height: 100%; display: flex; flex-direction: column; min-height: 0; }
.fo-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; padding: 8px 10px; border-bottom: 1px solid var(--dk-line); }
.fo-ico .tile { width: 30px; height: 30px; border-radius: 8px; }
.fo-ico .tile ha-icon { --mdc-icon-size: 18px; }
.fo-name { flex: 0 1 260px; min-width: 120px; height: 34px; padding: 0 10px; border-radius: 8px; border: 0; background: var(--dk-field); color: inherit; font: inherit; font-size: 14px; font-weight: 600; box-shadow: inset 0 0 0 1px var(--dk-line); }
.fo-name:focus { outline: 2px solid var(--dk-accent); outline-offset: -1px; }
.fo-sp { flex: 1; }
.fo-btn { width: 34px; height: 34px; border-radius: 8px; display: grid; place-items: center; color: var(--dk-fg); }
.fo-btn ha-icon { --mdc-icon-size: 20px; }
.fo-btn:hover { background: var(--dk-hover); }
.fo-btn[aria-pressed="true"] { background: var(--dk-accent); color: var(--dk-on-accent, #fff); }
.fo-txt { display: inline-flex; align-items: center; gap: 6px; height: 34px; padding: 0 12px; border-radius: 8px; font-size: 13px; background: var(--dk-field); box-shadow: inset 0 0 0 1px var(--dk-line); }
.fo-txt:hover { background: var(--dk-hover); }
.fo-txt ha-icon { --mdc-icon-size: 18px; }
.fo-look { display: flex; flex-direction: column; gap: 8px; padding: 8px 10px; border-bottom: 1px solid var(--dk-line); }
.fo-look[hidden] { display: none; }
.fo-icons, .fo-colors { display: flex; flex-wrap: wrap; gap: 4px; align-items: center; }
.fo-sw { width: 24px; height: 24px; border-radius: 50%; background: var(--c); }
.fo-sw[aria-pressed="true"] { box-shadow: 0 0 0 2px var(--dk-panel-solid), 0 0 0 4px var(--dk-accent); }
.fo-scroll { flex: 1; min-height: 0; overflow: auto; padding: 4px 12px 14px; }
.fo-scroll h4 { margin: 12px 2px 6px; font-size: 12px; font-weight: 600; letter-spacing: .03em; text-transform: uppercase; color: var(--dk-fg2); }
.fo-apps { display: flex; flex-wrap: wrap; gap: 4px; }
.fo-apps .icon { position: relative; left: auto; top: auto; color: var(--dk-fg); }
.fo-apps .icon .lbl { color: var(--dk-fg); text-shadow: none; }
.fo-files { display: grid; grid-template-columns: repeat(auto-fill, minmax(118px, 1fr)); gap: 8px; }
.fo-file { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 8px 6px; border-radius: 10px; text-align: center; min-width: 0; }
.fo-file:hover { background: var(--dk-hover); }
.fo-thumb { width: 100%; aspect-ratio: 4 / 3; border-radius: 8px; display: grid; place-items: center; overflow: hidden; background: var(--dk-field); box-shadow: inset 0 0 0 1px var(--dk-line); }
.fo-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
.fo-thumb ha-icon { --mdc-icon-size: 36px; color: var(--dk-fg2); }
.fo-fname { font-size: 12px; width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.fo-file small { font-size: 11px; color: var(--dk-fg2); }
.fo-empty { font-size: 13px; color: var(--dk-fg2); padding: 6px 2px; }
.fo-foot { min-height: 28px; display: flex; align-items: center; padding: 4px 12px; border-top: 1px solid var(--dk-line); font-size: 12px; }
.fo-status { color: var(--dk-fg2); }
.fo-status.warn { color: #e5484d; }
.fo-drop { position: absolute; inset: 6px; border-radius: 12px; border: 2px dashed var(--dk-accent); background: color-mix(in srgb, var(--dk-panel-solid) 85%, transparent); display: grid; place-content: center; justify-items: center; gap: 8px; font-size: 14px; pointer-events: none; z-index: 3; }
.fo-drop[hidden] { display: none; }
.fo-drop ha-icon { --mdc-icon-size: 40px; color: var(--dk-accent); }
.fo-pick { position: absolute; right: 10px; top: 56px; bottom: 40px; width: min(380px, calc(100% - 20px)); display: flex; flex-direction: column; gap: 8px; padding: 12px; border-radius: 12px; background: var(--dk-panel-solid); box-shadow: var(--dk-shadow); overflow: auto; z-index: 2; }
.fo-pick[hidden] { display: none; }
.fo-pick-h { display: flex; align-items: center; justify-content: space-between; font-size: 13px; }
.fo-pick p { margin: 0; font-size: 12px; color: var(--dk-fg2); line-height: 1.4; }
.fo-pick-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: 8px; }
.fo-ghost { position: fixed; z-index: 5300; pointer-events: none; display: flex; flex-direction: column; align-items: center; gap: 4px; width: 80px; opacity: .85; font-size: 12px; color: var(--dk-fg); }
/* 1.6.4: Explorer */
.ex { position: relative; height: 100%; display: flex; flex-direction: column; min-height: 0; container-type: inline-size; user-select: none; -webkit-user-select: none; }
.ex-cmd { display: flex; align-items: center; gap: 2px; padding: 6px 8px; border-bottom: 1px solid var(--dk-line); overflow-x: auto; scrollbar-width: none; }
.ex-cmd::-webkit-scrollbar { display: none; }
.ex-b { flex: none; min-width: 34px; height: 34px; padding: 0 8px; border-radius: 7px; display: inline-flex; align-items: center; justify-content: center; gap: 6px; font-size: 13px; color: var(--dk-fg); }
.ex-b ha-icon { --mdc-icon-size: 19px; }
.ex-b ha-icon.dn { --mdc-icon-size: 16px; margin-left: -4px; color: var(--dk-fg2); }
.ex-b:hover:not(:disabled) { background: var(--dk-hover); }
.ex-b:active:not(:disabled) { background: var(--dk-press); }
.ex-b:disabled { opacity: .38; cursor: default; }
.ex-div { flex: none; width: 1px; height: 22px; margin: 0 4px; background: var(--dk-line); }
.ex-sp { flex: 1; }
.ex-addr { display: flex; align-items: center; gap: 2px; padding: 6px 8px; border-bottom: 1px solid var(--dk-line); }
.ex-crumbs, .ex-path { flex: 1; min-width: 0; height: 34px; margin-left: 4px; border-radius: 7px; background: var(--dk-field); box-shadow: inset 0 0 0 1px var(--dk-line); }
.ex-crumbs { display: flex; align-items: center; gap: 0; padding: 0 4px; overflow-x: auto; scrollbar-width: none; cursor: text; }
.ex-crumbs::-webkit-scrollbar { display: none; }
.ex-crumbs[hidden], .ex-path[hidden] { display: none; }
.ex-cr { flex: none; height: 26px; padding: 0 6px; border-radius: 5px; display: inline-flex; align-items: center; gap: 6px; font-size: 13px; white-space: nowrap; cursor: pointer; }
.ex-cr ha-icon { --mdc-icon-size: 17px; color: var(--dk-accent); }
.ex-cr:hover, .ex-cr[data-into] { background: var(--dk-hover); }
.ex-chev { flex: none; --mdc-icon-size: 15px; color: var(--dk-fg2); }
.ex-path { padding: 0 10px; border: 0; color: inherit; font: inherit; font-size: 13px; user-select: text; -webkit-user-select: text; }
.ex-path:focus { outline: 2px solid var(--dk-accent); outline-offset: -1px; }
.ex-find { flex: 0 1 220px; min-width: 120px; height: 34px; margin-left: 6px; display: flex; align-items: center; gap: 6px; padding: 0 10px; border-radius: 7px; background: var(--dk-field); box-shadow: inset 0 0 0 1px var(--dk-line); }
.ex-find ha-icon { --mdc-icon-size: 17px; color: var(--dk-fg2); flex: none; }
.ex-find input { flex: 1; min-width: 0; border: 0; background: none; color: inherit; font: inherit; font-size: 13px; outline: none; user-select: text; -webkit-user-select: text; }
.ex-find:focus-within { box-shadow: inset 0 0 0 2px var(--dk-accent); }
.ex-main { flex: 1; min-height: 0; display: grid; grid-template-columns: 196px 1fr; }
.ex-nav { min-height: 0; overflow: auto; padding: 6px 6px 12px; border-right: 1px solid var(--dk-line); }
.ex-nav h5 { margin: 10px 8px 4px; font-size: 11px; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; color: var(--dk-fg2); }
.ex-nv { width: 100%; min-height: 32px; padding: 4px 8px; border-radius: 7px; display: flex; align-items: center; gap: 8px; font-size: 13px; text-align: left; flex-wrap: wrap; }
.ex-nv ha-icon { --mdc-icon-size: 18px; flex: none; color: var(--dk-accent); }
.ex-nv span { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ex-nv small { width: 100%; padding-left: 26px; font-size: 11px; color: var(--dk-fg2); white-space: normal; }
.ex-nv:hover:not(:disabled), .ex-nv[data-into] { background: var(--dk-hover); }
.ex-nv[aria-current="true"] { background: var(--dk-press); font-weight: 600; }
.ex-nv:disabled { opacity: .5; cursor: default; }
.ex-view { position: relative; min-height: 0; overflow: auto; outline: none; padding: 4px 6px 16px; }
.ex-view[aria-busy="true"] { opacity: .6; }
.ex-items { display: grid; gap: 2px; }
.ex-it { position: relative; display: flex; align-items: center; gap: 8px; min-width: 0; border-radius: 6px; cursor: default; -webkit-touch-callout: none; }
.ex-it:hover { background: var(--dk-hover); }
.ex-it[aria-selected="true"] { background: color-mix(in srgb, var(--dk-accent) 22%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--dk-accent) 55%, transparent); }
.ex-it[data-into] { box-shadow: inset 0 0 0 2px var(--dk-accent); background: color-mix(in srgb, var(--dk-accent) 14%, transparent); }
.ex-it[data-cut] .ex-ic, .ex-it[data-hidden] .ex-ic { opacity: .5; }
.ex-ic { flex: none; display: grid; place-items: center; color: var(--dk-fg2); overflow: hidden; }
.ex-ic.dir { color: #e3a21a; }
.ex-ic img { width: 100%; height: 100%; object-fit: cover; display: block; border-radius: 4px; }
.ex-nm { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 13px; }
.ex-ren { min-width: 0; flex: 1; height: 26px; padding: 0 6px; border-radius: 4px; border: 0; font: inherit; font-size: 13px; color: inherit; background: var(--dk-panel-solid); box-shadow: inset 0 0 0 2px var(--dk-accent); user-select: text; -webkit-user-select: text; outline: none; }
.ex-ck { position: absolute; left: 4px; top: 4px; z-index: 1; width: 20px; height: 20px; border-radius: 5px; display: none; place-items: center; background: var(--dk-panel-solid); box-shadow: inset 0 0 0 1.5px var(--dk-fg2); cursor: pointer; }
.ex-ck ha-icon { --mdc-icon-size: 15px; visibility: hidden; }
.ex-it:hover .ex-ck, .ex-it[aria-selected="true"] .ex-ck, .ex[data-selecting] .ex-ck { display: grid; }
.ex-it[aria-selected="true"] .ex-ck { background: var(--dk-accent); box-shadow: none; color: var(--dk-on-accent, #fff); }
.ex-it[aria-selected="true"] .ex-ck ha-icon { visibility: visible; }
.ex-c-modified, .ex-c-type, .ex-c-size { display: none; font-size: 12px; color: var(--dk-fg2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
/* Details */
.ex-view[data-view="details"] .ex-items { gap: 0; }
.ex-view[data-view="details"] .ex-it, .ex-head { display: grid; grid-template-columns: 22px minmax(140px, 1fr) 150px 130px 86px; align-items: center; gap: 8px; height: 32px; padding: 0 8px 0 30px; }
.ex-view[data-view="details"] .ex-ck { top: 6px; }
.ex-view[data-view="details"] .ex-ic { width: 22px; height: 22px; }
.ex-view[data-view="details"] .ex-ic ha-icon { --mdc-icon-size: 20px; }
.ex-view[data-view="details"] .ex-c-modified, .ex-view[data-view="details"] .ex-c-type, .ex-view[data-view="details"] .ex-c-size { display: block; }
.ex-view[data-view="details"] .ex-c-size { text-align: right; }
.ex-view[data-view="details"] .ex-ren { grid-column: 2; }
.ex-head { position: sticky; top: -4px; z-index: 2; height: 32px; margin: -4px -6px 2px; padding-left: 36px; padding-right: 14px; background: var(--dk-panel-solid); border-bottom: 1px solid var(--dk-line); }
.ex-head .ex-c-name { grid-column: 1 / span 2; }
.ex-h { height: 28px; display: flex; align-items: center; gap: 2px; padding: 0 4px; border-radius: 5px; font-size: 12px; color: var(--dk-fg2); white-space: nowrap; overflow: hidden; }
.ex-h ha-icon { --mdc-icon-size: 16px; }
.ex-h:hover { background: var(--dk-hover); color: var(--dk-fg); }
.ex-head .ex-h { display: flex; justify-content: flex-start; text-align: left; }
.ex-head .ex-h.ex-c-size { justify-content: flex-end; }
/* Liste */
.ex-view[data-view="list"] .ex-items { grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 0 6px; }
.ex-view[data-view="list"] .ex-it { height: 30px; padding: 0 8px 0 30px; }
.ex-view[data-view="list"] .ex-ck { top: 5px; }
.ex-view[data-view="list"] .ex-ic { width: 20px; height: 20px; }
.ex-view[data-view="list"] .ex-ic ha-icon { --mdc-icon-size: 18px; }
/* Kacheln */
.ex-view[data-view="tiles"] .ex-items { grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 4px; }
.ex-view[data-view="tiles"] .ex-it { display: grid; grid-template-columns: 52px 1fr; grid-template-rows: auto auto auto; column-gap: 10px; align-items: center; padding: 6px 8px; min-height: 64px; }
.ex-view[data-view="tiles"] .ex-ic { grid-row: 1 / span 3; width: 52px; height: 52px; }
.ex-view[data-view="tiles"] .ex-ic ha-icon { --mdc-icon-size: 44px; }
.ex-view[data-view="tiles"] .ex-nm, .ex-view[data-view="tiles"] .ex-ren { grid-column: 2; }
.ex-view[data-view="tiles"] .ex-c-type, .ex-view[data-view="tiles"] .ex-c-size { display: block; grid-column: 2; }
/* Symbole */
.ex-view[data-view="medium"] .ex-items { grid-template-columns: repeat(auto-fill, minmax(104px, 1fr)); gap: 4px; }
.ex-view[data-view="large"] .ex-items { grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 6px; }
.ex-view[data-view="medium"] .ex-it, .ex-view[data-view="large"] .ex-it { flex-direction: column; justify-content: flex-start; gap: 4px; padding: 8px 6px; text-align: center; }
.ex-view[data-view="medium"] .ex-ic { width: 64px; height: 56px; }
.ex-view[data-view="medium"] .ex-ic ha-icon { --mdc-icon-size: 52px; }
.ex-view[data-view="large"] .ex-ic { width: 120px; height: 96px; }
.ex-view[data-view="large"] .ex-ic ha-icon { --mdc-icon-size: 88px; }
.ex-view[data-view="medium"] .ex-ic img, .ex-view[data-view="large"] .ex-ic img { object-fit: contain; }
.ex-view[data-view="medium"] .ex-nm, .ex-view[data-view="large"] .ex-nm { width: 100%; white-space: normal; overflow-wrap: anywhere; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; font-size: 12px; line-height: 1.3; }
.ex-view[data-view="medium"] .ex-ren, .ex-view[data-view="large"] .ex-ren { width: 100%; flex: none; }
.ex-empty { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 36px 12px; color: var(--dk-fg2); font-size: 13px; text-align: center; }
.ex-empty ha-icon { --mdc-icon-size: 40px; opacity: .6; }
.ex-empty.warn { color: #e5484d; }
.ex-band { position: absolute; z-index: 3; pointer-events: none; border: 1px solid var(--dk-accent); background: color-mix(in srgb, var(--dk-accent) 16%, transparent); border-radius: 2px; }
.ex-ghost { position: fixed; z-index: 5300; pointer-events: none; display: flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 8px; background: var(--dk-accent); color: var(--dk-on-accent, #fff); font-size: 12px; font-weight: 600; box-shadow: var(--dk-shadow); }
.ex-ghost ha-icon { --mdc-icon-size: 16px; }
.ex-foot { min-height: 30px; display: flex; align-items: center; gap: 12px; padding: 2px 6px 2px 12px; border-top: 1px solid var(--dk-line); font-size: 12px; color: var(--dk-fg2); white-space: nowrap; }
.ex-msg { overflow: hidden; text-overflow: ellipsis; color: var(--dk-fg); }
.ex-msg.warn { color: #e5484d; }
.ex-where { min-width: 0; overflow: hidden; text-overflow: ellipsis; direction: rtl; text-align: left; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 11.5px; user-select: text; -webkit-user-select: text; }
.ex-foot .ex-b { height: 26px; min-width: 28px; }
.ex-foot .ex-b ha-icon { --mdc-icon-size: 16px; }
.ex-drop { position: absolute; inset: 6px; border-radius: 12px; border: 2px dashed var(--dk-accent); background: color-mix(in srgb, var(--dk-panel-solid) 70%, transparent); display: grid; place-content: center; justify-items: center; gap: 8px; font-size: 14px; pointer-events: none; z-index: 4; }
.ex-drop[hidden] { display: none; }
.ex-drop ha-icon { --mdc-icon-size: 40px; color: var(--dk-accent); }
.ex-pop { position: absolute; right: 10px; top: 52px; width: min(380px, calc(100% - 20px)); max-height: calc(100% - 70px); overflow: auto; display: flex; flex-direction: column; gap: 8px; padding: 12px; border-radius: 12px; background: var(--dk-panel-solid); box-shadow: var(--dk-shadow); z-index: 5; user-select: text; -webkit-user-select: text; }
.ex-pop[hidden] { display: none; }
.ex-pop-h { display: flex; align-items: center; justify-content: space-between; font-size: 14px; }
.ex-pop p { margin: 0; font-size: 12px; line-height: 1.4; color: var(--dk-fg2); }
.ex-opt { display: flex; align-items: flex-start; gap: 10px; padding: 8px; border-radius: 8px; cursor: pointer; }
.ex-opt:hover { background: var(--dk-hover); }
.ex-opt input { margin: 3px 0 0; width: 18px; height: 18px; accent-color: var(--dk-accent); flex: none; }
.ex-opt ha-icon { --mdc-icon-size: 20px; color: var(--dk-accent); flex: none; }
.ex-opt span { display: flex; flex-direction: column; gap: 2px; min-width: 0; font-size: 13px; }
.ex-opt small { font-size: 11.5px; color: var(--dk-fg2); overflow-wrap: anywhere; }
.ex-opt.off { opacity: .6; }
.ex-prop-top { display: flex; align-items: center; gap: 10px; padding: 4px 0 8px; border-bottom: 1px solid var(--dk-line); font-size: 14px; overflow-wrap: anywhere; }
.ex-prop-top .ex-ic { width: 40px; height: 40px; }
.ex-prop-top .ex-ic ha-icon { --mdc-icon-size: 36px; }
.ex-prop { display: grid; grid-template-columns: 110px 1fr; gap: 8px; font-size: 12.5px; }
.ex-prop span { color: var(--dk-fg2); }
.ex-prop b { font-weight: 500; overflow-wrap: anywhere; }
.ex-pathbtn { justify-content: flex-start; height: auto; min-height: 32px; padding: 6px 10px; background: var(--dk-field); box-shadow: inset 0 0 0 1px var(--dk-line); font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 11.5px; text-align: left; }
.ex-pathbtn span { overflow-wrap: anywhere; }
@container (max-width: 820px) { .ex-b.txt span { display: none; } .ex-find { flex-basis: 150px; } }
@container (max-width: 620px) { .ex-main { grid-template-columns: 1fr; } .ex-nav { display: none; } .ex-find { display: none; } .ex-view[data-view="details"] .ex-it, .ex-head { grid-template-columns: 22px minmax(120px, 1fr) 0 0 70px; } .ex-c-modified, .ex-c-type, .ex-h.ex-c-modified, .ex-h.ex-c-type { visibility: hidden; } }
@media (pointer: coarse) {
  .ex-view[data-view="details"] .ex-it, .ex-view[data-view="list"] .ex-it { height: 42px; }
  .ex-view[data-view="details"] .ex-ck, .ex-view[data-view="list"] .ex-ck { top: 11px; }
  .ex-ck { display: grid; }
  .ex-nv { min-height: 40px; }
}
/* 1.6.4: Bildansicht */
.iv { position: fixed; inset: 0; z-index: 5150; display: flex; flex-direction: column; background: rgba(12, 14, 18, .94); color: #eef1f5; backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
.iv[hidden] { display: none; }
.iv-bar { display: flex; align-items: center; gap: 4px; min-height: 52px; padding: 6px 10px 6px 16px; background: rgba(0, 0, 0, .35); overflow-x: auto; scrollbar-width: none; }
.iv-bar::-webkit-scrollbar { display: none; }
.iv-ico { --mdc-icon-size: 20px; flex: none; opacity: .8; margin-right: 4px; }
.iv-name { min-width: 60px; font-size: 14px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.iv-count { flex: none; margin-left: 8px; font-size: 12px; opacity: .7; }
.iv-zoomset { display: inline-flex; align-items: center; gap: 2px; }
.iv-zoomset[hidden] { display: none; }
.iv .ex-div { background: rgba(255, 255, 255, .2); }
.iv-b { flex: none; width: 40px; height: 40px; border-radius: 8px; display: grid; place-items: center; color: inherit; }
.iv-b[hidden] { display: none; }
.iv-b ha-icon { --mdc-icon-size: 22px; }
.iv-b:hover { background: rgba(255, 255, 255, .12); }
.iv-b.x:hover { background: #c42b1c; }
.iv-pct { flex: none; min-width: 64px; height: 34px; padding: 0 8px; border-radius: 8px; color: inherit; font-size: 13px; font-variant-numeric: tabular-nums; }
.iv-pct:hover { background: rgba(255, 255, 255, .12); }
.iv-note { display: flex; align-items: center; gap: 10px; padding: 8px 16px; background: rgba(227, 162, 26, .18); color: #ffd98a; font-size: 13px; }
.iv-note[hidden] { display: none; }
.iv-note ha-icon { --mdc-icon-size: 18px; flex: none; }
.iv-stage { position: relative; flex: 1; min-height: 0; overflow: hidden; touch-action: none; cursor: default; }
.iv[data-zoomed] .iv-stage { cursor: grab; }
.iv[data-zoomed] .iv-stage:active { cursor: grabbing; }
.iv-img { position: absolute; left: 50%; top: 50%; max-width: none; max-height: none; transform-origin: center; user-select: none; -webkit-user-select: none; -webkit-user-drag: none; transition: opacity .15s ease; image-rendering: auto; box-shadow: 0 8px 40px rgba(0, 0, 0, .45); }
.iv-img[hidden] { display: none; }
.iv-text { position: absolute; inset: 0; margin: 0; padding: 16px 20px; overflow: auto; font: 12.5px/1.55 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; white-space: pre; tab-size: 4; color: #e8ecf1; background: rgba(0, 0, 0, .25); user-select: text; -webkit-user-select: text; touch-action: auto; }
.iv-text[hidden] { display: none; }
.iv-msg { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); padding: 12px 18px; border-radius: 10px; background: rgba(0, 0, 0, .5); font-size: 14px; text-align: center; }
.iv-msg[hidden] { display: none; }
.iv-nav { position: absolute; top: 50%; transform: translateY(-50%); width: 48px; height: 72px; border-radius: 10px; background: rgba(0, 0, 0, .35); z-index: 1; }
.iv-nav.prev { left: 12px; }
.iv-nav.next { right: 12px; }
.iv-nav ha-icon { --mdc-icon-size: 32px; }
.iv-nav:hover { background: rgba(0, 0, 0, .6); }
.iv-foot { display: flex; align-items: center; gap: 12px; min-height: 34px; padding: 4px 16px; background: rgba(0, 0, 0, .35); font-size: 12px; opacity: .85; white-space: nowrap; }
.iv-path { min-width: 0; overflow: hidden; text-overflow: ellipsis; direction: rtl; text-align: left; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; user-select: text; -webkit-user-select: text; }
@media (pointer: coarse) { .iv-b { width: 44px; height: 44px; } .iv-nav { width: 52px; } }
/* 1.6.5: Games */
.gm { height: 100%; display: flex; flex-direction: column; min-height: 0; overflow: hidden; }
.gm-bar { display: flex; align-items: center; gap: 8px; min-height: 46px; padding: 6px 10px; border-bottom: 1px solid var(--dk-line); }
.gm-back { height: 34px; padding: 0 12px 0 8px; border-radius: 8px; display: inline-flex; align-items: center; gap: 6px; font-size: 13px; color: var(--dk-fg); }
.gm-back[hidden], .gm-btn[hidden], .gm-count[hidden] { display: none; }
.gm-back:hover, .gm-btn:hover { background: var(--dk-hover); }
.gm-back ha-icon, .gm-btn ha-icon { --mdc-icon-size: 19px; }
.gm-btn { width: 36px; height: 34px; border-radius: 8px; display: grid; place-items: center; color: var(--dk-fg); }
.gm-title { display: inline-flex; align-items: center; gap: 8px; font-size: 14px; }
.gm-ico { font-size: 18px; }
.gm-count { font-size: 12px; color: var(--dk-fg2); }
.gm-grid { flex: 1; min-height: 0; overflow: auto; display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 12px; padding: 14px; align-content: start; }
.gm-grid[hidden], .gm-play[hidden], .gm-note[hidden] { display: none; }
.gm-card { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 18px 10px 14px; border-radius: 14px; background: var(--dk-field); box-shadow: inset 0 0 0 1px var(--dk-line); color: var(--dk-fg); text-align: center; transition: transform .12s ease, box-shadow .12s ease; }
.gm-card:hover, .gm-card:focus-visible { transform: translateY(-2px); box-shadow: inset 0 0 0 2px var(--gm), 0 6px 18px color-mix(in srgb, var(--gm) 30%, transparent); outline: none; }
.gm-card:active { transform: scale(.97); }
.gm-icon { font-size: 34px; line-height: 1.1; }
.gm-card b { font-size: 14px; color: color-mix(in srgb, var(--gm) 70%, var(--dk-fg)); }
.gm-card small { font-size: 11.5px; color: var(--dk-fg2); }
.gm-play { position: relative; flex: 1; min-height: 0; background: #000; }
.gm-play iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; display: block; }
.cam { position: relative; height: 100%; background: #000; color: #dfe4ea; }
.cam-view { position: absolute; inset: 0; display: grid; place-items: center; overflow: hidden; }
.cam-view > * { width: 100%; height: 100%; display: block; --video-max-height: 100%; }
.cam-msg { position: absolute; inset: 0; display: grid; place-items: center; font-size: 13px; pointer-events: none; }
.cam-msg[hidden] { display: none; }
.wg-body.wg-cam { padding: 0; overflow: hidden; cursor: pointer; position: relative; min-height: 60px; }
.wg-cam > * { --ha-card-border-width: 0; --ha-card-border-radius: 0; --ha-card-background: transparent; --ha-card-box-shadow: none; pointer-events: none; }
.wg-cam[data-off]::after { content: attr(data-msg); position: absolute; inset: 0; display: grid; place-items: center; background: rgba(0,0,0,.62); color: #fff; font-size: 13px; }
.yt { height: 100%; display: flex; flex-direction: column; min-height: 0; position: relative; }
.yt-bar .gm-btn { flex: none; }
.yt-bar .gm-btn[hidden] { display: none; }
.yt-bar .gm-btn[disabled] { opacity: .38; background: none; cursor: default; }
.yt-bar .gm-btn[aria-pressed="true"] { color: #f5b301; }
.yt-in { flex: 1; min-width: 0; height: 34px; display: flex; align-items: center; gap: 8px; padding: 0 12px; border-radius: 17px; background: var(--dk-field); box-shadow: inset 0 0 0 1px var(--dk-line); }
.yt-in:focus-within { box-shadow: inset 0 0 0 2px var(--dk-accent); }
.yt-in ha-icon { --mdc-icon-size: 17px; color: var(--dk-fg2); flex: none; }
.yt-in input { flex: 1; min-width: 0; border: 0; outline: 0; background: none; color: inherit; font: inherit; font-size: 13px; }
.yt-open { flex: none; }
.yt-play { position: relative; flex: 1; min-height: 0; background: #000; }
.yt-play iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; display: block; }
.yt-play[hidden], .yt-home[hidden], .yt-msg[hidden] { display: none; }
.yt-home { flex: 1; min-height: 0; overflow: auto; padding: 16px 18px; }
.yt-hero { display: flex; align-items: center; gap: 16px; padding: 14px 16px; border-radius: 14px; background: var(--dk-field); box-shadow: inset 0 0 0 1px var(--dk-line); }
.yt-hero ha-icon { --mdc-icon-size: 44px; color: #ff3b30; flex: none; }
.yt-hero b { font-size: 15px; }
.yt-hero p { margin: 4px 0 0; font-size: 12.5px; line-height: 1.45; color: var(--dk-fg2); }
.yt-home h5 { margin: 18px 2px 8px; font-size: 12px; font-weight: 600; color: var(--dk-fg2); }
.yt-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(176px, 1fr)); gap: 14px 12px; }
.yt-card { position: relative; min-width: 0; }
.yt-item { display: block; width: 100%; padding: 0; border-radius: 12px; text-align: left; color: var(--dk-fg); }
.yt-th { position: relative; display: grid; place-items: center; aspect-ratio: 16 / 9; border-radius: 12px; overflow: hidden; background: #14171c; box-shadow: inset 0 0 0 1px var(--dk-line); }
.yt-th img { width: 100%; height: 100%; object-fit: cover; display: block; }
.yt-th > ha-icon { --mdc-icon-size: 40px; color: #8b95a1; }
.yt-th em { position: absolute; right: 6px; bottom: 6px; display: inline-flex; align-items: center; gap: 4px; padding: 2px 7px 2px 5px; border-radius: 6px; background: rgba(0,0,0,.72); color: #fff; font-size: 11px; font-style: normal; }
.yt-th em ha-icon { --mdc-icon-size: 14px; }
.yt-item:hover .yt-th, .yt-item:focus-visible .yt-th { box-shadow: 0 0 0 2px var(--dk-accent); }
.yt-item:focus-visible { outline: none; }
.yt-item b { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; margin: 7px 2px 0; font-size: 12.5px; font-weight: 500; line-height: 1.3; }
.yt-item small { display: block; margin: 2px 2px 0; font-size: 11.5px; color: var(--dk-fg2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.yt-del { position: absolute; top: 6px; right: 6px; width: 28px; height: 28px; border-radius: 8px; display: grid; place-items: center; background: rgba(0,0,0,.62); color: #fff; opacity: .82; }
.yt-del:hover { background: #d93a3f; opacity: 1; }
.yt-del ha-icon { --mdc-icon-size: 16px; }
.yt-card:hover .yt-del, .yt-del:focus-visible { opacity: 1; }
@media (hover: none) { .yt-del { opacity: 1; } }
.yt-rh { display: flex; align-items: center; gap: 12px; }
.yt-home .yt-rh h5 { flex: 1; min-width: 0; margin: 0 2px 10px; font-size: 13px; color: var(--dk-fg); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.yt-lk { display: inline-flex; align-items: center; gap: 6px; margin-bottom: 8px; padding: 6px 8px; border-radius: 8px; font-size: 12px; color: var(--dk-fg2); }
.yt-lk:hover { background: var(--dk-hover); color: var(--dk-fg); }
.yt-lk ha-icon { --mdc-icon-size: 15px; }
.yt-th em.live { background: #d7263d; font-weight: 600; }
.yt-th em.new { background: var(--dk-accent); color: var(--dk-on-accent, #fff); font-weight: 600; }
.yt-sec { display: flex; align-items: center; justify-content: space-between; gap: 10px; min-height: 34px; margin-top: 12px; }
.yt-home .yt-sec h5 { margin: 0 2px; }
.yt-sec .yt-lk { margin: 0; }
.yt-lk[disabled] { opacity: .5; }
.yt-lk[data-sure] { background: #d93a3f; color: #fff; }
.yt-chs { display: flex; flex-wrap: wrap; gap: 6px; }
.yt-ch { position: relative; width: 98px; }
.yt-ch > button:first-child { display: flex; flex-direction: column; align-items: center; gap: 7px; width: 100%; padding: 10px 6px 8px; border-radius: 12px; font-size: 12px; line-height: 1.25; text-align: center; color: var(--dk-fg); }
.yt-ch > button:first-child:hover { background: var(--dk-hover); }
.yt-ch > button:first-child > span:last-child { max-width: 100%; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow-wrap: anywhere; }
.yt-ch .yt-del { top: 4px; right: 8px; width: 24px; height: 24px; border-radius: 50%; }
.yt-ava { width: 56px; height: 56px; border-radius: 50%; display: grid; place-items: center; object-fit: cover; flex: none; background: var(--dk-accent); color: var(--dk-on-accent, #fff); font-size: 22px; font-weight: 600; }
.yt-ava.yt-plus { background: var(--dk-field); color: var(--dk-fg); box-shadow: inset 0 0 0 1px var(--dk-line); }
.yt-plus ha-icon { --mdc-icon-size: 24px; }
.yt-chh { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; margin-bottom: 18px; }
.yt-cht { flex: 1; min-width: 140px; }
.yt-cht b { display: block; font-size: 17px; overflow-wrap: anywhere; }
.yt-cht small { font-size: 12px; color: var(--dk-fg2); }
.yt-chh .yt-btn, .yt-sec .yt-btn { display: inline-flex; align-items: center; gap: 7px; }
.yt-chh .yt-btn ha-icon { --mdc-icon-size: 18px; }
.yt-th em:not(:has(ha-icon)) { padding: 2px 6px; font-variant-numeric: tabular-nums; }
.yt-wait { padding: 34px 10px; text-align: center; font-size: 13px; color: var(--dk-fg2); }
.yt-bad { color: var(--error-color, #e5484d); }
.yt-more { display: flex; justify-content: center; padding: 18px 0 4px; }
.yt-btn { height: 36px; padding: 0 16px; border-radius: 9px; font-size: 13px; color: var(--dk-fg); background: var(--dk-field); box-shadow: inset 0 0 0 1px var(--dk-line); white-space: nowrap; }
.yt-btn:hover { background: var(--dk-hover); }
.yt-btn.main { background: var(--dk-accent); color: var(--dk-on-accent, #fff); box-shadow: none; font-weight: 600; }
.yt-btn[disabled] { opacity: .5; cursor: default; }
.yt-set { max-width: 640px; margin: 6px auto; padding: 18px 20px; border-radius: 14px; background: var(--dk-field); box-shadow: inset 0 0 0 1px var(--dk-line); font-size: 13px; line-height: 1.5; }
.yt-set > b { font-size: 15px; }
.yt-set p { margin: 6px 0 10px; color: var(--dk-fg2); }
.yt-set ol { margin: 0 0 14px; padding-left: 20px; display: grid; gap: 7px; }
.yt-set a { color: var(--dk-accent); text-decoration: underline; text-underline-offset: 2px; }
.yt-kr { display: flex; flex-wrap: wrap; gap: 8px; }
.yt-kr input { flex: 1 1 220px; min-width: 0; height: 36px; box-sizing: border-box; padding: 0 12px; border: 0; outline: 0; border-radius: 9px; background: var(--dk-panel-solid); color: var(--dk-fg); font: inherit; box-shadow: inset 0 0 0 1px var(--dk-line); }
.yt-kr input:focus { box-shadow: inset 0 0 0 2px var(--dk-accent); }
.yt-set .yt-err { min-height: 20px; margin: 8px 0 0; color: var(--dk-fg); }
.yt-note { margin: 18px 2px 2px; font-size: 11.5px; line-height: 1.45; color: var(--dk-fg2); }
.yt-msg { position: absolute; left: 50%; bottom: 16px; transform: translateX(-50%); max-width: calc(100% - 40px); padding: 9px 14px; border-radius: 10px; background: var(--dk-panel-solid); color: var(--dk-fg); box-shadow: var(--dk-shadow); font-size: 12.5px; text-align: center; }
.app-frame { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; display: block; background: #14151d; }
.gm-note { padding: 8px 14px 12px; font-size: 12px; color: var(--dk-fg2); text-align: center; }
/* 1.6.4: Draw */
.dw { position: relative; height: 100%; display: flex; flex-direction: column; min-height: 0; }
.dw-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; padding: 8px 10px; border-bottom: 1px solid var(--dk-line); }
.dw-group { display: flex; align-items: center; gap: 2px; }
.dw-end { margin-left: auto; gap: 6px; }
.dw-btn { width: 34px; height: 34px; border-radius: 8px; display: grid; place-items: center; color: var(--dk-fg); }
.dw-btn ha-icon { --mdc-icon-size: 20px; }
.dw-btn:hover:not([disabled]) { background: var(--dk-hover); }
.dw-btn[aria-pressed="true"] { background: var(--dk-accent); color: var(--dk-on-accent, #fff); }
.dw-btn[disabled] { opacity: .35; cursor: default; }
.dw-colors { gap: 4px; }
.dw-sw { width: 22px; height: 22px; border-radius: 50%; background: var(--c); box-shadow: inset 0 0 0 1px rgba(127,127,127,.5); }
.dw-sw[aria-pressed="true"] { box-shadow: 0 0 0 2px var(--dk-bg-solid, #202020), 0 0 0 4px var(--dk-accent); }
.dw-pick { position: relative; width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; cursor: pointer; color: var(--dk-fg2); }
.dw-pick:hover { background: var(--dk-hover); }
.dw-pick input { position: absolute; inset: 0; opacity: 0; cursor: pointer; width: 100%; height: 100%; border: 0; padding: 0; }
.dw-pick ha-icon { --mdc-icon-size: 18px; pointer-events: none; }
.dw-size { display: flex; align-items: center; gap: 4px; font-size: 12px; color: var(--dk-fg2); }
.dw-size input { width: 90px; accent-color: var(--dk-accent); }
.dw-size span { min-width: 18px; font-variant-numeric: tabular-nums; }
.dw-txt { display: inline-flex; align-items: center; gap: 6px; height: 34px; padding: 0 12px; border-radius: 8px; font-size: 13px; background: var(--dk-field); box-shadow: inset 0 0 0 1px var(--dk-line); }
.dw-txt:hover { background: var(--dk-hover); }
.dw-txt ha-icon { --mdc-icon-size: 18px; }
.dw-ok { background: var(--dk-accent); color: var(--dk-on-accent, #fff); box-shadow: none; }
.dw-ok:hover { background: color-mix(in srgb, var(--dk-accent) 85%, #000); }
.dw-stage { flex: 1; min-height: 0; display: grid; place-items: center; background: repeating-conic-gradient(rgba(127,127,127,.08) 0 25%, transparent 0 50%) 0 0 / 20px 20px; }
.dw-paper { position: relative; box-shadow: 0 4px 18px rgba(0,0,0,.35); }
.dw-paper canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.dw-live { touch-action: none; cursor: crosshair; }
.dw-foot { display: flex; align-items: center; gap: 8px; min-height: 30px; padding: 6px 10px; border-top: 1px solid var(--dk-line); font-size: 12px; }
.dw-status { flex: 1; color: var(--dk-fg2); }
.dw-status.warn { color: #e5484d; }
.dw-link { display: inline-flex; align-items: center; gap: 6px; height: 26px; padding: 0 8px; border-radius: 7px; color: var(--dk-fg2); }
.dw-link:hover { background: var(--dk-hover); color: var(--dk-fg); }
.dw-link ha-icon { --mdc-icon-size: 16px; }
.dw-recent { position: absolute; right: 10px; top: 56px; bottom: 40px; width: min(360px, calc(100% - 20px)); display: flex; flex-direction: column; gap: 10px; padding: 12px; border-radius: 12px; background: var(--dk-panel-solid); box-shadow: var(--dk-shadow); overflow: auto; z-index: 2; }
.dw-recent[hidden] { display: none; }
.dw-recent-h { display: flex; align-items: center; justify-content: space-between; }
.dw-recent-h b { font-size: 13px; }
.dw-recent .dw-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); gap: 8px; }

/* Taskleiste */
.tb {
  position: fixed; z-index: 5000; left: var(--dk-l); right: 0; bottom: 0; height: var(--dk-tb);
  display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); align-items: center;
  padding: 0 6px; color: var(--tb-fg, var(--dk-fg));
  background: var(--tb-bg); -webkit-backdrop-filter: var(--tb-blur, blur(20px) saturate(1.4)); backdrop-filter: var(--tb-blur, blur(20px) saturate(1.4));
  box-shadow: 0 -1px 0 var(--dk-line);
}
.dk[data-pos="top"] .tb { top: 0; bottom: auto; box-shadow: 0 1px 0 var(--dk-line); }
.dk[data-tb-clear] .tb { box-shadow: none; text-shadow: 0 1px 3px rgba(0, 0, 0, 0.6); }
.tb-apps { position: relative; display: flex; align-items: center; gap: 4px; min-width: 0; height: 100%; }
.tb-btn[data-tb] { touch-action: none; }
.tb-btn[data-drag] { z-index: 2; background: var(--dk-press); transition: none; }
.tb-mark { position: absolute; top: 20%; bottom: 20%; width: 3px; border-radius: 2px; background: var(--dk-accent); pointer-events: none; }
.dk[data-align="left"] .tb-apps { grid-column: 1; justify-self: start; }
.dk[data-align="center"] .tb-apps { grid-column: 2; }
.dk[data-align="right"] .tb { display: flex; }
.dk[data-align="right"] .tb-apps { margin-left: auto; }
.tb-tray { grid-column: 3; justify-self: end; display: flex; align-items: center; gap: 2px; height: 100%; }
.tb-btn {
  position: relative; height: calc(var(--dk-tb) - 8px); min-width: calc(var(--dk-tb) - 8px); border-radius: 9px;
  display: grid; place-items: center; padding: 0 6px; flex: none;
}
.tb-btn:hover { background: var(--dk-hover); }
.tb-btn[aria-pressed="true"], .tb-btn:active { background: var(--dk-press); }
.tb-btn .tile { width: calc(var(--dk-tb) * 0.52); height: calc(var(--dk-tb) * 0.52); border-radius: 8px; display: grid; place-items: center; }
.tb-btn .tile ha-icon, .tb-btn .tile ha-svg-icon { --mdc-icon-size: calc(var(--dk-tb) * 0.34); color: #fff; }
.tb-btn::after {
  content: ""; position: absolute; left: 50%; bottom: 2px; width: 0; height: 3px; border-radius: 2px;
  background: var(--dk-accent); transform: translateX(-50%); transition: width .15s ease;
}
.dk[data-pos="top"] .tb-btn::after { bottom: auto; top: 2px; }
.tb-btn[data-run]::after { width: 6px; background: var(--tb-fg2, var(--dk-fg2)); }
.tb-btn[data-run][data-focus]::after { width: 16px; background: var(--dk-accent); }
.tb-start ha-icon { --mdc-icon-size: calc(var(--dk-tb) * 0.58); color: ${HA_BLUE}; filter: drop-shadow(0 1px 2px rgba(0,0,0,.25)); }
.tb-sep { width: 1px; height: 50%; background: var(--dk-line); margin: 0 4px; flex: none; }
.tb-sep[hidden] { display: none; }
.chip {
  height: calc(var(--dk-tb) - 12px); border-radius: calc(8px * var(--dk-tbs)); padding: 0 calc(8px * var(--dk-tbs)); display: inline-flex; align-items: center; gap: calc(5px * var(--dk-tbs));
  font-size: calc(12px * var(--dk-tbs)); font-variant-numeric: tabular-nums; white-space: nowrap;
}
.chip:hover { background: var(--dk-hover); }
.chip ha-icon, .chip ha-state-icon { --mdc-icon-size: calc(18px * var(--dk-tbs)); }
.chip .badge { min-width: calc(16px * var(--dk-tbs)); height: calc(16px * var(--dk-tbs)); padding: 0 calc(4px * var(--dk-tbs)); border-radius: calc(8px * var(--dk-tbs)); background: var(--dk-accent); color: var(--dk-on-accent, #fff); font-size: calc(10px * var(--dk-tbs)); font-weight: 600; display: grid; place-items: center; }
.chip .badge[data-warn] { background: #e5484d; }
.chip img { width: calc(24px * var(--dk-tbs)); height: calc(24px * var(--dk-tbs)); border-radius: 50%; object-fit: cover; }
.chip .ava { width: calc(24px * var(--dk-tbs)); height: calc(24px * var(--dk-tbs)); border-radius: 50%; display: grid; place-items: center; background: var(--dk-accent); color: var(--dk-on-accent, #fff); font-size: calc(11px * var(--dk-tbs)); font-weight: 600; }
.clock { height: calc(var(--dk-tb) - 8px); border-radius: calc(8px * var(--dk-tbs)); padding: 0 calc(10px * var(--dk-tbs)); display: flex; flex-direction: column; justify-content: center; align-items: flex-end; line-height: 1.25; font-variant-numeric: tabular-nums; }
.clock:hover { background: var(--dk-hover); }
.clock .tm { font-size: calc(13px * var(--dk-tbs)); font-weight: 500; }
.clock .dt { font-size: calc(11px * var(--dk-tbs)); color: var(--tb-fg2, var(--dk-fg2)); }
.peek { width: 8px; height: calc(var(--dk-tb) - 12px); margin-left: 4px; border-left: 1px solid var(--dk-line); }
.peek:hover { background: var(--dk-hover); }

/* Startmenue, Kontextmenue, Kalender */
.pop {
  position: fixed; z-index: 5100; border-radius: 14px; background: var(--dk-panel); color: var(--dk-fg);
  -webkit-backdrop-filter: blur(28px) saturate(1.5); backdrop-filter: blur(28px) saturate(1.5);
  box-shadow: var(--dk-shadow); animation: dk-in .14s ease-out;
}
.pop[hidden] { display: none; }
@keyframes dk-in { from { opacity: 0; transform: translateY(var(--from, 8px)); } to { opacity: 1; transform: none; } }
.sm { width: min(720px, calc(100vw - 24px)); height: min(600px, calc(100vh - var(--dk-tb) - 24px)); display: grid; grid-template-columns: 196px minmax(0, 1fr); grid-template-rows: minmax(0, 1fr) auto; overflow: hidden; }
.sm-rail { grid-row: 1; padding: 16px 10px; border-right: 1px solid var(--dk-line); display: flex; flex-direction: column; gap: 2px; overflow: auto; }
.sm-rail .brand { display: flex; align-items: center; gap: 10px; padding: 2px 8px 14px; font-weight: 600; font-size: 15px; }
.sm-rail .brand ha-icon { --mdc-icon-size: 28px; color: ${HA_BLUE}; }
.sm-cat { display: flex; align-items: center; gap: 10px; padding: 9px 10px; border-radius: 9px; text-align: left; color: var(--dk-fg2); }
.sm-cat:hover { background: var(--dk-hover); color: var(--dk-fg); }
.sm-cat[aria-current="true"] { background: var(--dk-press); color: var(--dk-fg); font-weight: 500; }
.sm-cat ha-icon { --mdc-icon-size: 18px; }
.sm-main { grid-row: 1; display: flex; flex-direction: column; min-height: 0; }
.sm-search { margin: 16px 18px 6px; display: flex; align-items: center; gap: 8px; height: 40px; padding: 0 12px; border-radius: 10px; background: var(--dk-field); box-shadow: inset 0 0 0 1px var(--dk-line); }
.sm-search ha-icon { --mdc-icon-size: 18px; color: var(--dk-fg2); }
.sm-search input { flex: 1; min-width: 0; border: 0; outline: 0; background: none; color: inherit; font: inherit; font-size: 14px; }
.sm-list { flex: 1; overflow: auto; padding: 6px 12px 14px; }
.sm-sec { font-size: 12px; font-weight: 600; color: var(--dk-fg2); padding: 12px 8px 6px; letter-spacing: .02em; }
.sm-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(104px, 1fr)); gap: 2px; }
.app { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 4px 10px; border-radius: 10px; text-align: center; min-width: 0; }
.app:hover { background: var(--dk-hover); }
.app:active { background: var(--dk-press); }
.app .tile { width: 40px; height: 40px; border-radius: 11px; display: grid; place-items: center; position: relative; }
.app .tile ha-icon, .app .tile ha-svg-icon { --mdc-icon-size: 22px; color: #fff; }
.app .lbl { font-size: 12px; line-height: 1.25; max-width: 100%; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.ctx .sw-row { display: grid; grid-template-columns: repeat(6, 26px); gap: 6px; padding: 4px 10px 6px; }
.ctx .sw-row button { width: 26px; height: 26px; padding: 0; border-radius: 8px; background: var(--sw); box-shadow: inset 0 0 0 1px rgba(255,255,255,.15); }
.ctx .sw-row button:hover { background: var(--sw); transform: scale(1.08); }
.ctx .sw-row button[aria-checked="true"] { box-shadow: 0 0 0 2px var(--dk-panel-solid), 0 0 0 4px var(--dk-fg); }
/* 1.6.5: Reihenfolge per Ziehen */
.sm-grid[data-sort] .app { -webkit-touch-callout: none; -webkit-user-select: none; user-select: none; }
.app[data-drag] { opacity: .28; background: var(--dk-hover); }
.sm[data-sorting] .app { cursor: grabbing; }
.sm[data-sorting] .app:not([data-drag]):hover { background: none; }
.sm-ghost { position: fixed; z-index: 5300; margin: 0; pointer-events: none; color: var(--dk-fg); background: var(--dk-panel-solid); box-shadow: var(--dk-shadow); }
.sm-empty { padding: 40px 10px; text-align: center; color: var(--dk-fg2); }
.sm-foot { grid-column: 1 / -1; display: flex; align-items: center; gap: 6px; padding: 10px 14px; border-top: 1px solid var(--dk-line); background: color-mix(in srgb, var(--dk-panel-solid) 55%, transparent); }
.sm-user { display: flex; align-items: center; gap: 10px; padding: 6px 10px 6px 6px; border-radius: 10px; margin-right: auto; }
.sm-user:hover { background: var(--dk-hover); }
.sm-user .ava, .sm-user img { width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; background: var(--dk-accent); color: var(--dk-on-accent, #fff); font-weight: 600; font-size: 13px; object-fit: cover; }
.sm-act { height: 36px; padding: 0 12px; border-radius: 9px; display: inline-flex; align-items: center; gap: 8px; color: var(--dk-fg2); font-size: 13px; }
.sm-act:hover { background: var(--dk-hover); color: var(--dk-fg); }
.sm-act ha-icon { --mdc-icon-size: 18px; }
.ctx { min-width: 220px; padding: 6px; z-index: 5200; border-radius: 12px; }
.ctx button { display: flex; align-items: center; gap: 10px; width: 100%; padding: 8px 10px; border-radius: 8px; text-align: left; font-size: 13px; }
.ctx button:hover, .ctx button:focus-visible { background: var(--dk-hover); outline: none; }
.ctx button[disabled] { opacity: .45; cursor: default; background: none; }
.ctx ha-icon { --mdc-icon-size: 18px; color: var(--dk-fg2); display: inline-flex; flex: none; width: 18px; height: 18px; }
.ctx-l { flex: 1; min-width: 0; }
.ctx-gap { width: 18px; flex: none; }
.ctx .ctx-more { margin: 0 -4px 0 8px; opacity: .75; }
.ctx button[aria-expanded="true"] { background: var(--dk-hover); }
.ctx-sub {
  position: absolute; z-index: 1; min-width: 210px; width: max-content; max-width: 340px; max-height: calc(100vh - 8px); overflow-y: auto; padding: 6px; box-sizing: border-box;
  border-radius: 12px; background: var(--dk-panel-solid); color: var(--dk-fg); box-shadow: var(--dk-shadow); animation: dk-in .12s ease-out; --from: 0px;
}
.ctx hr { border: 0; border-top: 1px solid var(--dk-line); margin: 5px 4px; }
.ctx .cap { font-size: 11px; color: var(--dk-fg2); padding: 6px 10px 2px; }
.cal { width: 300px; padding: 14px; }
.cal-head { display: flex; align-items: center; gap: 4px; margin-bottom: 8px; }
.cal-head b { flex: 1; font-weight: 600; font-size: 14px; padding-left: 4px; }
.cal-head button { width: 32px; height: 32px; border-radius: 8px; display: grid; place-items: center; }
.cal-head button:hover { background: var(--dk-hover); }
.cal-head svg { width: 12px; height: 12px; fill: none; stroke: currentColor; stroke-width: 1.5; }
.cal-big { font-size: 30px; font-weight: 300; font-variant-numeric: tabular-nums; }
.cal-sub { color: var(--dk-fg2); font-size: 13px; margin-bottom: 12px; }
.cal-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; text-align: center; font-size: 12px; }
.cal-grid span { height: 34px; display: grid; place-items: center; border-radius: 50%; font-variant-numeric: tabular-nums; }
.cal-grid .wd { color: var(--dk-fg2); font-size: 11px; height: 24px; }
.cal-grid .out { color: var(--dk-fg2); opacity: .5; }
.cal-grid .now { background: var(--dk-accent); color: var(--dk-on-accent, #fff); font-weight: 600; }
/* 1.6.5: Name und Vorschau ueber der Taskleiste */
.tip { position: fixed; z-index: 5200; max-width: min(320px, calc(100vw - 16px)); padding: 6px 10px; border-radius: 9px; background: var(--dk-panel-solid); color: var(--dk-fg); box-shadow: var(--dk-shadow); font-size: 12.5px; line-height: 1.35; pointer-events: none; }
.tip[hidden] { display: none; }
.tip > .tip-n { display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.tip[data-win] { padding: 8px; border-radius: 13px; pointer-events: auto; }
.tip-h { display: flex; align-items: center; gap: 8px; }
.tip-h .tile { width: 20px; height: 20px; border-radius: 6px; display: grid; place-items: center; flex: none; }
.tip-h .tile ha-icon, .tip-h .tile ha-svg-icon { --mdc-icon-size: 14px; color: #fff; }
.tip-h .tip-n { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.tip-x { width: 26px; height: 26px; border-radius: 7px; display: grid; place-items: center; flex: none; color: var(--dk-fg2); }
.tip-x:hover { background: #d93a3f; color: #fff; }
.tip-x svg { width: 11px; height: 11px; fill: none; stroke: currentColor; stroke-width: 1.4; }
.tip-pv { position: relative; display: block; margin-top: 8px; border-radius: 8px; overflow: hidden; background: var(--dk-field); box-shadow: inset 0 0 0 1px var(--dk-line); cursor: pointer; }
.tip-pv iframe { position: absolute; left: 0; top: 0; border: 0; transform-origin: 0 0; pointer-events: none; opacity: 0; transition: opacity .12s ease; }
.tip-pv iframe[data-on] { opacity: 1; }
.tip-pv:hover { box-shadow: 0 0 0 2px var(--dk-accent); }
.ctx-img { width: 18px; height: 18px; flex: none; }
.toast { position: fixed; z-index: 5250; left: 50%; transform: translateX(-50%); bottom: calc(var(--dk-tb) + 16px); padding: 10px 16px; border-radius: 10px; background: var(--dk-panel); box-shadow: var(--dk-shadow); font-size: 13px; }
.toast[hidden] { display: none; }
.dk[data-pos="top"] .toast { bottom: 16px; }
${RADIO.css}
`;

  /** Regeln im Shadow Root von <home-assistant-main>: die echte Seite als Fenster. */
  const MAIN_CSS = `
:host([data-hsd]) partial-panel-resolver {
  position: fixed !important;
  z-index: var(--hsd-z, 21) !important;
  left: var(--hsd-x, 0px) !important;
  top: var(--hsd-y, 0px) !important;
  width: var(--hsd-w, 100vw) !important;
  height: var(--hsd-h, 100vh) !important;
  min-height: 0 !important;
  max-height: none !important;
  contain: layout paint !important;
  overflow: hidden !important;
  border-radius: 0 0 var(--hsd-r, 10px) var(--hsd-r, 10px);
  background: var(--primary-background-color);
  /* 1.6.5: Ohne Desktop rollt der Browser die ganze Seite. Im Fenster rollt
     die Seite selbst; feste Kopfzeilen und Hintergruende bleiben stehen, denn
     sie richten sich nach dem Fenster darum. Als Rasterfeld bekommt jede Seite
     die Hoehe des Fensters, auch wenn ihr Element sonst "inline" ist. */
  display: grid !important;
  grid-template: minmax(0, 1fr) / minmax(0, 1fr) !important;
  /* Im Fenster gibt es keine Seitenleiste daneben: Kopfzeilen (Dashboard)
     ueber die ganze Breite des Fensters */
  --ha-sidebar-width: 0px !important;
  --ha-top-app-bar-width: 100% !important;
  --mdc-top-app-bar-width: 100% !important;
  --safe-area-content-inset-left: 0px !important;
  /* Panels mit fester Hoehe (z. B. HA Style Hub) nehmen die des Fensters */
  --hsh-panel-height: var(--hsd-h, 100vh);
}
:host([data-hsd]) partial-panel-resolver > * {
  min-width: 0 !important;
  min-height: 0 !important;
  height: 100% !important;
  overflow-x: hidden !important;
  overflow-y: auto !important;
  overscroll-behavior: contain;
}
:host([data-hsd="hidden"]) partial-panel-resolver { visibility: hidden !important; pointer-events: none !important; }
:host([data-hsd][data-hsd-drag]) partial-panel-resolver { pointer-events: none !important; }
`;

  // Diese Teile einer Seite haben keine Hoehe, die vom Fenster abhaengt
  const PAGE_SKIP = /^(hui-view|hui-card|ha-card|ha-data-table|ha-svg-icon|ha-icon|ha-icon-button|ha-button|ha-dialog|ha-dropdown|ha-dropdown-item|ha-menu-button|ha-list-item|lit-virtualizer|style|ha-style-hub-panel)$/;

  /** Regeln fuer Home Assistant in einem weiteren Fenster (iframe). */
  const FRAME_DRAWER_CSS = `
.sidebar-shell { display: none !important; }
.app-content { padding-inline-start: 0 !important; width: 100% !important; }
`;
  const FRAME_MAIN_CSS = `
ha-sidebar { display: none !important; }
:host { --mdc-drawer-width: 0px !important; --ha-sidebar-width: 0px !important; }
`;

  /* ---------------------------------------------------------- Desktop */

  /* ------------------------------------------------ Karten (1.6.4) */

  // Kartenmenue, Karteneditor und Karten selbst kommen von Home Assistant.
  // Der Dialog steht fuer sich, damit ihn auch das Panel nutzen kann.
  const haRoot = () => document.querySelector("home-assistant");
  const haMain = () => {
    const ha = haRoot();
    return ha && ha.shadowRoot ? ha.shadowRoot.querySelector("home-assistant-main") : null;
  };
  const haHass = () => {
    const ha = haRoot();
    return ha ? ha.hass : null;
  };
  const textFor = (hass) => TEXT[String((hass && hass.language) || "en").slice(0, 2)] || TEXT.en;
  const jsonSize = (value) => {
    try {
      return new TextEncoder().encode(JSON.stringify(value)).length;
    } catch (err) {
      return CARD_MAX + 1;
    }
  };
  const kit = { helpers: null, parts: null, partsFailed: false, names: null };

  /** Der Name einer Karte, so wie Home Assistant ihn im Kartenmenue zeigt. */
  const cardName = (card, hass) => {
    const type = card && typeof card.type === "string" ? card.type : "";
    if (!type) return "";
    if (type.indexOf("custom:") === 0) {
      const tag = type.slice(7);
      const known = (Array.isArray(window.customCards) ? window.customCards : []).find((one) => one && one.type === tag);
      return (known && known.name) || tag;
    }
    let name = "";
    try {
      name = hass && typeof hass.localize === "function" ? hass.localize(`ui.panel.lovelace.editor.card.${type}.name`) : "";
    } catch (err) {
      name = "";
    }
    return name || type.replace(/[-_]+/g, " ").replace(/^./, (c) => c.toUpperCase());
  };

  /** Den Code der Dashboards laden (wie beim ersten Oeffnen eines Dashboards). */
  const loadLovelaceCode = async () => {
    const main = haMain();
    const ppr = main && main.shadowRoot ? main.shadowRoot.querySelector("partial-panel-resolver") : null;
    const routes = (ppr && ppr.routerOptions && ppr.routerOptions.routes) || {};
    const route = routes.lovelace || Object.values(routes).find((one) => one && one.tag === "ha-panel-lovelace");
    if (route && typeof route.load === "function") await route.load();
  };

  /** Die Kartenhelfer von Home Assistant (createCardElement & Co.). */
  const cardHelpers = () => {
    if (!kit.helpers) {
      kit.helpers = (async () => {
        if (typeof window.loadCardHelpers !== "function") await loadLovelaceCode();
        if (typeof window.loadCardHelpers !== "function") throw new Error("loadCardHelpers");
        return window.loadCardHelpers();
      })().catch((err) => {
        kit.helpers = null;
        throw err;
      });
    }
    return kit.helpers;
  };

  /** Die Ressourcen der Dashboards (eigene Karten) - ueber HA Style Hub. */
  const loadResources = () => {
    const hub = window.__sidebarHub;
    if (!hub || typeof hub.loadLovelaceResources !== "function") return Promise.resolve();
    return Promise.race([Promise.resolve(hub.loadLovelaceResources()), new Promise((resolve) => window.setTimeout(resolve, 3000))]);
  };

  /** Eine Karte bauen - eigene Karten (custom:) laden vorher ihre Ressourcen. */
  const makeCard = async (config) => {
    const helpers = await cardHelpers();
    const type = String(config.type || "");
    if (type.indexOf("custom:") === 0) {
      const tag = type.slice(7);
      if (tag && !customElements.get(tag)) {
        await loadResources();
        await Promise.race([customElements.whenDefined(tag), new Promise((resolve) => window.setTimeout(resolve, 4000))]);
      }
    }
    // Wie im Dashboard in "hui-card" verpackt: Erweiterungen wie UIX oder
    // card-mod lesen die Konfiguration (uix:/card_mod:) dort - auch bei
    // Karten, die ihre Konfiguration anders ablegen.
    await Promise.race([customElements.whenDefined("hui-card"), new Promise((resolve) => window.setTimeout(resolve, 1500))]);
    const Wrap = customElements.get("hui-card");
    if (Wrap && typeof Wrap.prototype.load === "function") {
      const card = document.createElement("hui-card");
      card.hass = haHass();
      card.preview = false;
      card.config = config;
      card.load();
      return card;
    }
    return helpers.createCardElement(config);
  };

  /**
   * 1.6.4: Stile von UIX/card-mod an der Karte halten. Beide haengen ihren
   * Stil-Knoten einmal in die Karte (Schatten). Manche Karten zeichnen sich
   * neu, indem sie ihren Schatten komplett ersetzen - dann waere der Stil weg
   * (kurz rot, dann wieder Theme). Hier wird der Knoten sofort wieder
   * eingehaengt, sobald er fehlt.
   */
  const fixMods = (wrap) => {
    const el = wrap && (wrap._element || (wrap.localName === "hui-card" ? wrap.firstElementChild : wrap));
    if (!el) return;
    const nodes = [].concat(Array.isArray(el._uix) ? el._uix : [], Array.isArray(el._cardMod) ? el._cardMod : []);
    if (!nodes.length) return;
    const target = el.shadowRoot || el;
    nodes.forEach((node) => {
      if (node && node.nodeType === 1 && !node.isConnected) target.appendChild(node);
    });
    // Neu gezeichnet ohne Schatten-Wechsel: den Schatten beobachten
    if (el.shadowRoot && wrap.__hsdWatched !== el.shadowRoot) {
      if (wrap.__hsdWatch) wrap.__hsdWatch.disconnect();
      wrap.__hsdWatched = el.shadowRoot;
      wrap.__hsdWatch = new MutationObserver(() => fixMods(wrap));
      wrap.__hsdWatch.observe(el.shadowRoot, { childList: true });
    }
  };

  /** Kartenmenue und Karteneditor von Home Assistant bereitstellen. */
  const editorParts = () => {
    if (!kit.parts) {
      kit.parts = (async () => {
        const helpers = await cardHelpers();
        if (!customElements.get("hui-card-picker") || !customElements.get("hui-card-element-editor")) {
          // Der Editor des Stapels bringt Kartenmenue und Karteneditor mit
          helpers.createCardElement({ type: "vertical-stack", cards: [] });
          await customElements.whenDefined("hui-vertical-stack-card");
          const stack = customElements.get("hui-vertical-stack-card");
          if (stack && typeof stack.getConfigElement === "function") await stack.getConfigElement();
        }
        await Promise.race([
          Promise.all([customElements.whenDefined("hui-card-picker"), customElements.whenDefined("hui-card-element-editor")]),
          new Promise((resolve, reject) => window.setTimeout(() => reject(new Error("timeout")), 10000)),
        ]);
        const hass = haHass();
        if (hass && typeof hass.loadFragmentTranslation === "function") {
          try {
            await hass.loadFragmentTranslation("lovelace");
          } catch (err) {
            /* dann eben ohne Namen */
          }
        }
        // Eigene Karten erscheinen nur im Menue, wenn sie geladen sind
        await loadResources();
      })().catch((err) => {
        kit.parts = null;
        throw err;
      });
    }
    return kit.parts;
  };

  const CARD_CSS = `
:host { all: initial; display: contents; }
* { box-sizing: border-box; }
button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; }
button:focus-visible, input:focus-visible { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: 1px; }
ha-icon { --mdc-icon-size: 20px; display: inline-flex; }
.cd-back { position: fixed; inset: 0; z-index: 5400; background: rgba(0, 0, 0, 0.5); }
.cd {
  position: fixed; z-index: 5410; left: 50%; top: 50%; transform: translate(-50%, -50%);
  width: min(1180px, calc(100vw - 32px)); height: min(820px, calc(100vh - 32px));
  display: flex; flex-direction: column; border-radius: 16px; overflow: hidden;
  font-family: var(--ha-font-family-body, Roboto, "Segoe UI", system-ui, sans-serif); font-size: 14px; -webkit-font-smoothing: antialiased;
  background: var(--primary-background-color, #fafafa); color: var(--primary-text-color, #212121);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(127, 127, 127, 0.18);
}
.cd-head, .cd-foot { display: flex; align-items: center; gap: 8px; background: var(--card-background-color, #fff); }
.cd-head { padding: 10px 10px 10px 18px; border-bottom: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25)); }
.cd-head > ha-icon { color: var(--primary-color, #03a9f4); }
.cd-head b { font-size: 16px; font-weight: 600; }
.cd-step { color: var(--secondary-text-color, #727272); font-size: 13px; }
.cd-step::before { content: "·"; margin-right: 8px; }
.cd-x { margin-left: auto; width: 38px; height: 38px; border-radius: 10px; display: grid; place-items: center; }
.cd-x:hover, .cd-btn:hover:not([disabled]), .cd-sizes button:hover { background: rgba(127, 127, 127, 0.14); }
.cd-body { flex: 1; min-height: 0; overflow: auto; padding: 14px 18px; }
.cd-body.edit, .cd-body.code { display: grid; grid-template-columns: minmax(0, 1fr) minmax(280px, 42%); gap: 18px; overflow: hidden; padding: 0; }
.cd-edit { min-width: 0; overflow: auto; padding: 14px 4px 18px 18px; }
.cd-side { min-width: 0; overflow: auto; padding: 14px 18px 18px 4px; display: flex; flex-direction: column; gap: 12px; }
.cd-field { display: flex; flex-direction: column; gap: 6px; font-size: 12px; color: var(--secondary-text-color, #727272); }
.cd-field input { height: 40px; padding: 0 12px; border-radius: 8px; border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.35)); background: var(--card-background-color, #fff); color: var(--primary-text-color, inherit); font: inherit; font-size: 14px; }
.cd-field input:focus { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: -1px; }
.cd-sizes { display: flex; flex-wrap: wrap; gap: 6px; }
.cd-sizes button { height: 34px; padding: 0 14px; border-radius: 17px; font-size: 13px; box-shadow: inset 0 0 0 1px var(--divider-color, rgba(127, 127, 127, 0.35)); }
.cd-sizes button[aria-pressed="true"] { background: var(--primary-color, #03a9f4); color: var(--text-primary-color, #fff); box-shadow: none; }
.cd-cap { font-size: 12px; font-weight: 600; letter-spacing: .02em; text-transform: uppercase; color: var(--secondary-text-color, #727272); margin-top: 4px; }
.cd-prev { flex: 1; min-height: 180px; border-radius: 14px; padding: 16px; overflow: auto; background: rgba(127, 127, 127, 0.1); box-shadow: inset 0 0 0 1px var(--divider-color, rgba(127, 127, 127, 0.25)); }
.cd-prev-card { width: min(100%, var(--w, 340px)); margin: 0 auto; }
.cd-prev-card > * { display: block; }
.cd-note { color: var(--secondary-text-color, #727272); font-size: 13px; padding: 6px 2px; }
.cd-wait { height: 100%; min-height: 200px; display: grid; place-content: center; justify-items: center; gap: 10px; color: var(--secondary-text-color, #727272); }
.cd-wait ha-icon { --mdc-icon-size: 36px; opacity: .6; animation: cd-pulse 1.4s ease-in-out infinite; }
@keyframes cd-pulse { 50% { opacity: .2; } }
.cd-foot { padding: 10px 14px; border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25)); }
.cd-msg { flex: 1; min-width: 0; font-size: 13px; color: var(--error-color, #db4437); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; text-align: right; }
.cd-btn { display: inline-flex; align-items: center; gap: 6px; height: 38px; padding: 0 14px; border-radius: 10px; font-size: 14px; font-weight: 500; }
.cd-btn ha-icon { --mdc-icon-size: 18px; }
.cd-btn[hidden] { display: none; }
.cd-btn[disabled] { opacity: .45; cursor: default; }
.cd-ok { background: var(--primary-color, #03a9f4); color: var(--text-primary-color, #fff); }
.cd-ok:hover:not([disabled]) { background: color-mix(in srgb, var(--primary-color, #03a9f4) 85%, #000); }
@media (max-width: 1000px) {
  .cd-body.edit, .cd-body.code { grid-template-columns: minmax(0, 1fr); overflow: auto; }
  .cd-edit, .cd-side { overflow: visible; padding: 14px 18px; }
}
@media (max-width: 600px) {
  .cd { width: 100vw; height: 100vh; border-radius: 0; }
  .cd-btn span { display: none; }
  .cd-ok span, .cd-btn:not(:has(ha-icon)) { display: inline-flex; }
}
`;

  /**
   * Der Kartendialog: erst das Kartenmenue von Home Assistant, dann dessen
   * Karteneditor mit Vorschau. opts: card (vorhandene Karte oder null),
   * title, width, others (Bytes der uebrigen Karten), onSave({card, title, width}).
   */
  class CardDialog {
    constructor(opts) {
      this.opts = opts || {};
      this.fresh = !isObj(this.opts.card);
      this.config = this.fresh ? null : JSON.parse(JSON.stringify(this.opts.card));
      this.title = typeof this.opts.title === "string" ? this.opts.title.slice(0, 40) : "";
      this.width = clamp(Math.round(num(this.opts.width, CARD_SIZES.m)), 180, CARD_WIDTH_MAX);
      this.error = "";
      this.gui = true;
      this.guiAvailable = true;
      this.step = "";
      this.picker = null;
      this.editor = null;
      this.preview = null;
      this.build();
    }

    get hass() {
      return haHass();
    }

    get t() {
      return textFor(this.hass);
    }

    build() {
      const t = this.t;
      const main = haMain();
      const parent = (main && main.shadowRoot) || document.body;
      this.host = document.createElement("div");
      this.host.setAttribute("data-hsd-cards", "");
      this.host.style.display = "contents";
      this.shadow = this.host.attachShadow({ mode: "open" });
      const label = this.fresh ? t.card_add : t.card_edit;
      this.shadow.innerHTML = `
        <style>${CARD_CSS}</style>
        <div class="cd-back"></div>
        <section class="cd" role="dialog" aria-modal="true" aria-label="${esc(label)}">
          <header class="cd-head"><ha-icon icon="mdi:cards-outline"></ha-icon><b>${esc(label)}</b><span class="cd-step"></span><button class="cd-x" data-cd="close" title="${esc(t.card_cancel)}" aria-label="${esc(t.card_cancel)}"><ha-icon icon="mdi:close"></ha-icon></button></header>
          <div class="cd-body"></div>
          <footer class="cd-foot">
            <button class="cd-btn" data-cd="back"><ha-icon icon="mdi:arrow-left"></ha-icon><span>${esc(t.card_back)}</span></button>
            <button class="cd-btn" data-cd="mode"><ha-icon icon="mdi:code-braces"></ha-icon><span class="cd-mode-l"></span></button>
            <span class="cd-msg" role="status"></span>
            <button class="cd-btn" data-cd="close">${esc(t.card_cancel)}</button>
            <button class="cd-btn cd-ok" data-cd="save"><ha-icon icon="mdi:check"></ha-icon><span>${esc(t.card_save)}</span></button>
          </footer>
        </section>`;
      this.node = this.shadow.querySelector(".cd");
      // Ereignisse des Karteneditors bleiben im Dialog (sonst hoert ein Dashboard mit)
      ["config-changed", "GUImode-changed", "value-changed", "ll-rebuild"].forEach((name) => this.node.addEventListener(name, (event) => event.stopPropagation()));
      this.shadow.addEventListener("click", (event) => {
        const path = event.composedPath();
        const hit = path.find((one) => one && one.nodeType === 1 && one.getRootNode && one.getRootNode() === this.shadow && one.matches && one.matches("[data-cd], [data-cd-size]"));
        if (hit && !hit.disabled) this.clickOn(hit);
      });
      parent.appendChild(this.host);
      this.hassTick = window.setInterval(() => this.pushHass(), 400);
      CardDialog.current = this;
      this.goto(this.fresh ? "pick" : "edit");
    }

    close() {
      window.clearInterval(this.hassTick);
      window.clearTimeout(this.previewTimer);
      if (this.host) this.host.remove();
      this.host = null;
      if (CardDialog.current === this) CardDialog.current = null;
      if (typeof this.opts.onClose === "function") this.opts.onClose();
    }

    pushHass() {
      const hass = this.hass;
      if (!hass) return;
      [this.picker, this.editor, this.preview].forEach((el) => {
        if (el && el.hass !== hass) el.hass = hass;
      });
      if (this.preview) fixMods(this.preview);
    }

    async goto(step) {
      const t = this.t;
      this.step = step;
      this.picker = null;
      this.editor = null;
      this.preview = null;
      const body = this.shadow.querySelector(".cd-body");
      this.shadow.querySelector(".cd-step").textContent = step === "pick" ? t.card_pick : t.card_configure;
      body.className = `cd-body ${step}`;
      body.innerHTML = `<div class="cd-wait"><ha-icon icon="mdi:cards-outline"></ha-icon><span>${esc(t.card_loading)}</span></div>`;
      this.foot();
      try {
        if (!(step === "code" && kit.partsFailed)) await editorParts();
      } catch (err) {
        kit.partsFailed = true;
        console.warn("[HA Style Hub] card editor", err);
        if (!this.host || this.step !== step) return;
        // Ohne Kartenmenue von Home Assistant: den Code direkt bearbeiten
        if (step !== "code") {
          if (step === "pick") this.config = { type: "" };
          this.goto("code");
          return;
        }
      }
      if (!this.host || this.step !== step) return;
      const hass = this.hass;
      body.innerHTML = "";
      if (step === "pick") {
        const picker = document.createElement("hui-card-picker");
        picker.hass = hass;
        picker.lovelace = { views: [] };
        picker.addEventListener("config-changed", (event) => {
          event.stopPropagation();
          const config = event.detail && event.detail.config;
          if (!isObj(config)) return;
          this.config = JSON.parse(JSON.stringify(config));
          this.gui = !!this.config.type;
          this.error = "";
          this.goto("edit");
        });
        body.appendChild(picker);
        this.picker = picker;
        this.foot();
        return;
      }
      body.innerHTML = `
        <div class="cd-edit"></div>
        <aside class="cd-side">
          <label class="cd-field"><span>${esc(t.card_title)}</span><input type="text" maxlength="40" data-cd-title value="${esc(this.title)}" placeholder="${esc(cardName(this.config, hass) || t.w_card)}" /></label>
          <div class="cd-field"><span>${esc(t.card_width)}</span><div class="cd-sizes" role="group" aria-label="${esc(t.card_width)}">${Object.keys(CARD_SIZES)
            .map((key) => `<button data-cd-size="${CARD_SIZES[key]}" aria-pressed="${this.width === CARD_SIZES[key]}">${esc(t[`size_${key}`])}</button>`)
            .join("")}</div></div>
          <div class="cd-cap">${esc(t.card_preview)}</div>
          <div class="cd-prev"><div class="cd-prev-card" style="--w:${this.width}px"></div></div>
        </aside>`;
      const holder = body.querySelector(".cd-edit");
      let editor;
      if (step === "edit" && customElements.get("hui-card-element-editor")) {
        editor = document.createElement("hui-card-element-editor");
        editor.hass = hass;
        editor.lovelace = { views: [] };
        editor.value = this.config || { type: "" };
        if (!this.gui || !(this.config && this.config.type)) editor.GUImode = false;
        editor.addEventListener("config-changed", (event) => {
          event.stopPropagation();
          const detail = event.detail || {};
          if (isObj(detail.config)) this.config = detail.config;
          this.error = detail.error ? String(detail.error) : "";
          this.guiAvailable = detail.guiModeAvailable !== false;
          this.schedulePreview();
          this.foot();
        });
        editor.addEventListener("GUImode-changed", (event) => {
          event.stopPropagation();
          const detail = event.detail || {};
          this.gui = detail.guiMode !== false;
          if (typeof detail.guiModeAvailable === "boolean") this.guiAvailable = detail.guiModeAvailable;
          this.foot();
        });
      } else {
        // Ersatz: der Code-Editor von Home Assistant (YAML)
        this.gui = false;
        this.guiAvailable = false;
        editor = document.createElement("ha-yaml-editor");
        editor.hass = hass;
        editor.defaultValue = this.config || { type: "" };
        editor.addEventListener("value-changed", (event) => {
          event.stopPropagation();
          const detail = event.detail || {};
          if (detail.isValid === false) {
            this.error = t.card_invalid;
          } else if (isObj(detail.value)) {
            this.config = detail.value;
            this.error = "";
          } else {
            this.error = t.card_no_type;
          }
          this.schedulePreview();
          this.foot();
        });
      }
      holder.appendChild(editor);
      this.editor = editor;
      this.schedulePreview(true);
      this.foot();
    }

    /** Was noch gegen das Speichern spricht ("" = nichts). */
    problem() {
      const t = this.t;
      if (!isObj(this.config) || typeof this.config.type !== "string" || !this.config.type.trim()) return t.card_no_type;
      if (this.error) return this.error;
      const size = jsonSize(this.config);
      if (size > CARD_MAX || size + num(this.opts.others, 0) > CARDS_TOTAL_MAX) return t.card_too_big;
      return "";
    }

    /** Knoepfe und Hinweis unten im Dialog. */
    foot() {
      if (!this.host) return;
      const t = this.t;
      const q = (sel) => this.shadow.querySelector(sel);
      q('[data-cd="back"]').hidden = !(this.fresh && this.step !== "pick");
      const mode = q('[data-cd="mode"]');
      mode.hidden = this.step !== "edit";
      // Zurueck zum visuellen Editor nur, wenn die Karte einen hat
      mode.disabled = !this.gui && !this.guiAvailable;
      q(".cd-mode-l").textContent = this.gui ? t.card_code : t.card_visual;
      const problem = this.step === "pick" ? "" : this.problem();
      const save = q('[data-cd="save"]');
      save.hidden = this.step === "pick";
      save.disabled = this.step === "pick" || !!problem;
      q(".cd-msg").textContent = problem;
    }

    schedulePreview(now) {
      window.clearTimeout(this.previewTimer);
      this.previewTimer = window.setTimeout(() => this.renderPreview(), now ? 0 : 350);
    }

    async renderPreview() {
      if (!this.host) return;
      const box = this.shadow.querySelector(".cd-prev-card");
      if (!box) return;
      const t = this.t;
      const config = this.config;
      if (!isObj(config) || typeof config.type !== "string" || !config.type) {
        box.__key = "";
        box.__el = null;
        this.preview = null;
        box.innerHTML = `<div class="cd-note">${esc(t.card_no_type)}</div>`;
        return;
      }
      let key = "";
      try {
        key = JSON.stringify(config);
      } catch (err) {
        return;
      }
      if (box.__key === key) return;
      box.__key = key;
      let el = box.__el;
      if (el && el.localName === "hui-card" && typeof el.load === "function") {
        // Gleiche Huelle, neue Konfiguration (ohne Flackern)
        el.config = JSON.parse(key);
        el.load();
        return;
      }
      if (el && el.__hsdType === config.type && typeof el.setConfig === "function") {
        try {
          el.setConfig(JSON.parse(key));
          return;
        } catch (err) {
          /* neu bauen */
        }
      }
      try {
        el = await makeCard(JSON.parse(key));
      } catch (err) {
        if (box.__key !== key) return;
        box.innerHTML = `<div class="cd-note">${esc(t.card_error)}: ${esc((err && err.message) || String(err))}</div>`;
        box.__el = null;
        this.preview = null;
        return;
      }
      if (!this.host || box.__key !== key) return;
      el.__hsdType = config.type;
      el.hass = this.hass;
      el.addEventListener(
        "ll-rebuild",
        (event) => {
          event.stopPropagation();
          box.__key = "";
          box.__el = null;
          this.schedulePreview(true);
        },
        { once: true }
      );
      box.innerHTML = "";
      box.appendChild(el);
      box.__el = el;
      this.preview = el;
    }

    clickOn(hit) {
      if (hit.hasAttribute("data-cd-size")) {
        this.width = clamp(Math.round(Number(hit.dataset.cdSize)) || CARD_SIZES.m, 180, CARD_WIDTH_MAX);
        this.shadow.querySelectorAll("[data-cd-size]").forEach((one) => one.setAttribute("aria-pressed", String(one === hit)));
        const box = this.shadow.querySelector(".cd-prev-card");
        if (box) box.style.setProperty("--w", `${this.width}px`);
        return;
      }
      const act = hit.dataset.cd;
      if (act === "close") {
        this.close();
      } else if (act === "back") {
        this.config = null;
        this.error = "";
        this.goto("pick");
      } else if (act === "mode") {
        const editor = this.editor;
        if (!editor) return;
        if (typeof editor.toggleMode === "function") editor.toggleMode();
        else editor.GUImode = !editor.GUImode;
        this.gui = editor.GUImode !== false;
        this.foot();
      } else if (act === "save") {
        this.save();
      }
    }

    save() {
      if (this.step === "pick" || this.problem()) return;
      const input = this.shadow.querySelector("[data-cd-title]");
      const result = {
        card: JSON.parse(JSON.stringify(this.config)),
        title: input ? input.value.trim().slice(0, 40) : this.title,
        width: this.width,
      };
      const onSave = this.opts.onSave;
      this.close();
      if (typeof onSave === "function") onSave(result);
    }
  }
  CardDialog.current = null;

  const cardsOpen = () => !!(CardDialog.current && CardDialog.current.host);
  const closeCards = () => {
    if (CardDialog.current) CardDialog.current.close();
  };
  const openCards = (opts) => {
    closeCards();
    return new CardDialog(opts);
  };

  class Desktop {
    constructor(api) {
      this.api = api;
      this.hub = api.hub;
      this.active = false;
      this.wins = [];
      this.zTop = 20;
      this.radio = RADIO.radio;
      this.radio.desk = this;
      this.radio.join({ paint: () => this.radioPaintNow(), alive: () => true, visible: () => this.active });
      this.intentUntil = 0;
      this.catalog = this.readCatalog();
      this.notifications = 0;
      this.repairs = [];
      this.stamp = "";
      this.lastHass = null;
      this.lastStates = null;
      this.selIcon = "";
      this.cat = "all";
      this.query = "";
      this.mainWin = {
        id: "main",
        kind: "main",
        open: false,
        min: false,
        max: false,
        snap: "",
        path: "",
        ...this.readGeometry("main"),
      };
      this.onRoute = (event) => {
        this.wentBack = !!event && event.type === "popstate";
        this.routeChanged();
        this.fitPage();
        this.wentBack = false;
      };
      this.onResize = () => {
        window.clearTimeout(this.resizeTimer);
        this.resizeTimer = window.setTimeout(() => this.sync(), 80);
      };
      this.onKey = (event) => this.keyDown(event);
      this.onDown = (event) => this.globalDown(event);
      this.onHide = () => this.pauseParticles();
      window.addEventListener("location-changed", this.onRoute);
      window.addEventListener("popstate", this.onRoute);
      window.addEventListener("resize", this.onResize);
      // Neu laden oder Tab schliessen: die offenen Fenster merken
      window.addEventListener("pagehide", () => this.saveSession());
    }

    /* ------------------------------------------------------- Zugriff */

    get hass() {
      return this.hub && this.hub.root ? this.hub.root.hass : null;
    }

    get main() {
      return this.hub ? this.hub.main : null;
    }

    get t() {
      const language = String((this.hass && this.hass.language) || "en").slice(0, 2);
      return TEXT[language] || TEXT.en;
    }

    /** Die Einstellungen des Desktops (settings.desktop_*) - geprueft. */
    get cfg() {
      const s = (this.hub && this.hub.config && this.hub.config.settings) || {};
      const list = (raw, max, test) =>
        (Array.isArray(raw) ? raw : []).filter((one) => typeof one === "string" && test(one)).filter((one, i, all) => all.indexOf(one) === i).slice(0, max);
      const widgets = (Array.isArray(s.desktop_widgets) ? s.desktop_widgets : [])
        .filter((w) => isObj(w) && WIDGET_TYPES.indexOf(w.type) >= 0)
        .slice(0, WIDGETS_MAX)
        .map((w) => ({
          id: typeof w.id === "string" && /^[a-z0-9]{1,12}$/.test(w.id) ? w.id : uid(),
          type: w.type,
          x: clamp(num(w.x, 0.6), 0, 1),
          y: clamp(num(w.y, 0.05), 0, 1),
          w: clamp(LEGACY_WIDTHS[Math.round(num(w.w, 0))] || Math.round(num(w.w, WIDGET_SIZES.m)), 180, widgetWidthMax(w.type)),
          title: typeof w.title === "string" ? w.title.slice(0, 40) : "",
          collapsed: w.collapsed === true,
          chart: w.chart !== false,
          live: w.live !== false,
          card: w.type === "card" && isObj(w.card) ? w.card : null,
          items: (Array.isArray(w.items) ? w.items : [])
            .filter((one) => typeof one === "string" && (w.type === "system" ? SYSTEM_ITEMS.indexOf(one) >= 0 : w.type === "camera" ? CAMERA_ID.test(one) : ENTITY_ID.test(one)))
            .slice(0, w.type === "camera" ? 1 : 8),
        }));
      // 1.6.4: Ordner des Desktops
      const folders = [];
      (Array.isArray(s.desktop_folders) ? s.desktop_folders : []).forEach((one) => {
        if (!isObj(one) || typeof one.id !== "string" || !/^[a-z0-9]{1,16}$/.test(one.id) || folders.length >= FOLDERS_MAX) return;
        if (folders.some((f) => f.id === one.id)) return;
        folders.push({
          id: one.id,
          name: typeof one.name === "string" ? one.name.slice(0, 40) : "",
          icon: typeof one.icon === "string" && /^mdi:[a-z0-9-]{1,60}$/.test(one.icon) ? one.icon : "mdi:folder",
          color: typeof one.color === "string" && HEX_COLOR.test(one.color) ? one.color : "",
          items: list(one.items, FOLDER_ITEMS_MAX, (p) => isProgram(p) && !FOLDER_ID.test(p)),
        });
      });
      const known = (p) => !FOLDER_ID.test(p) || folders.some((f) => `folder:${f.id}` === p);
      return {
        position: s.desktop_taskbar_position === "top" ? "top" : "bottom",
        align: ["left", "center", "right"].indexOf(s.desktop_taskbar_align) >= 0 ? s.desktop_taskbar_align : "center",
        size: clamp(Math.round(num(s.desktop_taskbar_size, 48)), 36, 72),
        tbColor: cssValue(s.desktop_taskbar_background),
        tbClear: s.desktop_taskbar_transparent === true,
        wall: (() => {
          // Eine Farbe, zwei Farben = Verlauf, keine = eigener Hintergrund
          const one = cssValue(s.desktop_background);
          const two = cssValue(s.desktop_background2);
          const angle = clamp(Math.round(num(s.desktop_background_angle, 135)), 0, 360);
          if (one && two) return `linear-gradient(${angle}deg, ${one}, ${two})`;
          return one || two;
        })(),
        logo: s.desktop_logo !== false,
        image: imageUrl(s.desktop_image),
        particles: s.desktop_particles === true ? s : null,
        preview: s.desktop_taskbar_preview !== false,
        order: (() => {
          const raw = isObj(s.desktop_start_order) ? s.desktop_start_order : {};
          const out = {};
          START_CATS.forEach((cat) => {
            const paths = list(raw[cat], START_MAX, (p) => isProgram(p) && !FOLDER_ID.test(p));
            if (paths.length) out[cat] = paths;
          });
          return out;
        })(),
        sidebar: s.desktop_sidebar === true,
        multi: s.desktop_multi_window !== false,
        tray: list(s.desktop_tray, TRAY_KEYS.length, (k) => TRAY_KEYS.indexOf(k) >= 0),
        trayEntities: list(s.desktop_tray_entities, 4, (k) => ENTITY_ID.test(k)),
        clockDate: s.desktop_clock_date !== false,
        clockSeconds: s.desktop_clock_seconds === true,
        folders,
        pinned: list(s.desktop_pinned, PINNED_MAX, (p) => isProgram(p) && known(p)),
        icons: list(s.desktop_icons, ICONS_MAX, (p) => isProgram(p) && known(p)),
        colors: (() => {
          const raw = isObj(s.desktop_icon_colors) ? s.desktop_icon_colors : {};
          const out = {};
          Object.keys(raw)
            .slice(0, COLORS_MAX)
            .forEach((key) => {
              if (isProgram(key) && typeof raw[key] === "string" && HEX_COLOR.test(raw[key])) out[key] = raw[key];
            });
          return out;
        })(),
        grid: (() => {
          const raw = isObj(s.desktop_icon_grid) ? s.desktop_icon_grid : {};
          const out = {};
          Object.keys(raw).forEach((key) => {
            const cell = raw[key];
            if (isProgram(key) && Array.isArray(cell) && cell.length === 2 && cell.every((n) => Number.isInteger(n) && n >= 0 && n < 60)) {
              out[key] = [cell[0], cell[1]];
            }
          });
          return out;
        })(),
        widgets,
      };
    }

    get dark() {
      const themes = this.hass && this.hass.themes;
      if (themes && typeof themes.darkMode === "boolean") {
        return themes.darkMode;
      }
      return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    }

    /* ------------------------------------------- An / aus, Seitenwechsel */

    /** Soll der Desktop in diesem Fenster ueberhaupt laufen? */
    wanted() {
      const device = this.api.readDevice();
      const config = this.hub && this.hub.config;
      return (
        device.desktop === true &&
        !(config && config.advanced && config.advanced.enabled === false) &&
        window.innerWidth >= MIN_WIDTH &&
        !!this.main &&
        !!this.main.shadowRoot
      );
    }

    sync() {
      if (!this.wanted()) {
        this.deactivate();
        return;
      }
      this.routeChanged();
      this.fitPage();
      if (this.active) {
        this.layout();
      }
    }

    /** Die Einstellungen haben sich geaendert (Server oder Vorschau). */
    update() {
      if (!this.wanted()) {
        this.deactivate();
        return;
      }
      if (!this.active) {
        this.routeChanged();
        return;
      }
      this.renderAll();
    }

    isSettingsHome(path) {
      return path === "/config" || path === "/config/" || path === "/config/dashboard";
    }

    routeChanged() {
      if (!this.wanted()) {
        this.deactivate();
        return;
      }
      const path = window.location.pathname;
      const inConfig = path === "/config" || path.indexOf("/config/") === 0;
      let restoring = null;
      if (!this.active) {
        if (!inConfig) {
          return;
        }
        this.activate();
        restoring = this.restoreSession();
      } else if (!inConfig && Date.now() > this.intentUntil && !this.samePage(path)) {
        // Weg vom Desktop, ohne dass er es angestossen hat (Zurueck im
        // Browser, Seitenleiste): dann gilt wieder die normale Seite.
        this.deactivate();
        return;
      }
      const win = this.mainWin;
      if (this.isSettingsHome(path) && restoring && restoring.path) {
        // Zurueck auf dem Desktop: das Hauptfenster zeigt wieder seine Seite
        const target = restoring.path;
        window.setTimeout(() => {
          if (this.active && this.isSettingsHome(window.location.pathname)) {
            // Die Reihenfolge der Fenster bleibt wie beim Verlassen
            this.keepOrder = true;
            this.navigate(target);
            this.keepOrder = false;
          }
        }, 0);
      }
      if (this.isSettingsHome(path)) {
        win.open = false;
        win.path = "";
        this.scheduleCapture();
      } else {
        const wasOpen = win.open;
        win.open = true;
        win.min = false;
        win.path = path + window.location.search;
        this.remember(path);
        if (this.keepOrder && win.z) {
          /* wiederhergestellt: Lage wie beim Verlassen */
        } else if (!wasOpen || !win.z) {
          this.focus(win);
        } else if (this.focused() !== win) {
          this.focus(win);
        }
        this.scheduleCapture();
      }
      this.renderWindows();
      this.renderTaskbar();
    }

    /**
     * Gleiche Seite wie im Hauptfenster, nur andere Parameter (z. B. ein
     * Dialog von Home Assistant geht per "Zurueck" zu, ?edit=1 im Dashboard):
     * das bleibt im Fenster.
     */
    samePage(path) {
      const win = this.mainWin;
      if (!win || !win.open || typeof win.path !== "string") return false;
      const current = win.path.split(/[?#]/)[0].replace(/\/+$/, "");
      return !!current && current === String(path).replace(/\/+$/, "");
    }

    activate() {
      if (this.active || !this.main || !this.main.shadowRoot) {
        return;
      }
      this.active = true;
      const root = this.main.shadowRoot;
      this.mainStyle = document.createElement("style");
      this.mainStyle.setAttribute("data-hsd-style", "");
      this.mainStyle.textContent = MAIN_CSS;
      root.appendChild(this.mainStyle);
      this.pageTops = new Map();
      this.pagePath = "";
      this.onPageScroll = (event) => this.pageScrolled(event);
      root.addEventListener("scroll", this.onPageScroll, { capture: true, passive: true });
      this.host = document.createElement("div");
      this.host.setAttribute("data-hsd-host", "");
      this.host.style.display = "contents";
      this.shadow = this.host.attachShadow({ mode: "open" });
      this.shadow.innerHTML = `
        <style>${DESKTOP_CSS}</style>
        <div class="dk" part="desktop">
          <div class="wall"><div class="pt" aria-hidden="true"></div><div class="logo" aria-hidden="true"><ha-icon icon="mdi:home-assistant"></ha-icon></div><div class="area"><div class="icons" role="list"></div><div class="widgets"></div></div></div>
          <div class="wins"></div>
          <div class="snap" hidden></div>
          <nav class="tb" aria-label="${esc(this.t.taskbar)}">
            <div class="tb-apps"></div>
            <div class="tb-tray" aria-label="${esc(this.t.tray)}"></div>
          </nav>
          <div class="pop sm" role="dialog" hidden></div>
          <div class="pop cal" hidden></div>
          <div class="pop rad" role="dialog" aria-label="${esc(this.t.w_radio)}" hidden></div>
          <div class="pop ctx" role="menu" hidden></div>
          <div class="tip" role="tooltip" hidden></div>
          <div class="toast" role="status" hidden></div>
          <div class="shield" hidden></div>
        </div>`;
      root.appendChild(this.host);
      this.el = {
        dk: this.shadow.querySelector(".dk"),
        wall: this.shadow.querySelector(".wall"),
        area: this.shadow.querySelector(".area"),
        icons: this.shadow.querySelector(".icons"),
        widgets: this.shadow.querySelector(".widgets"),
        wins: this.shadow.querySelector(".wins"),
        snap: this.shadow.querySelector(".snap"),
        tb: this.shadow.querySelector(".tb"),
        apps: this.shadow.querySelector(".tb-apps"),
        tray: this.shadow.querySelector(".tb-tray"),
        sm: this.shadow.querySelector(".sm"),
        cal: this.shadow.querySelector(".cal"),
        rad: this.shadow.querySelector(".rad"),
        ctx: this.shadow.querySelector(".ctx"),
        toast: this.shadow.querySelector(".toast"),
        tip: this.shadow.querySelector(".tip"),
        pt: this.shadow.querySelector(".pt"),
        shield: this.shadow.querySelector(".shield"),
      };
      this.main.setAttribute("data-hsd", "hidden");
      this.bindEvents();
      document.addEventListener("keydown", this.onKey, true);
      document.addEventListener("pointerdown", this.onDown, true);
      document.addEventListener("visibilitychange", this.onHide);
      this.renderAll();
      this.startFeeds();
      this.tick = window.setInterval(() => this.everySecond(), 1000);
      this.hassTick = window.setInterval(() => this.pushHass(), 400);
      if (!this.wgObserver && typeof window.ResizeObserver === "function") {
        // Waechst oder schrumpft ein Widget, ruecken die darunter mit
        this.wgObserver = new window.ResizeObserver(() => this.scheduleWidgetLayout());
      }
      this.radioPaint();
      this.hub.log && this.hub.log("desktop on");
    }

    deactivate() {
      if (!this.active) {
        return;
      }
      if (typeof this.dragEnd === "function") this.dragEnd();
      window.clearTimeout(this.sessionTimer);
      this.saveSession();
      this.radio.leave();
      closeCards();
      this.active = false;
      window.clearInterval(this.tick);
      window.clearInterval(this.hassTick);
      window.clearInterval(this.edKeep);
      this.edKeep = 0;
      this.ivClose();
      this.stopFeeds();
      document.removeEventListener("keydown", this.onKey, true);
      document.removeEventListener("pointerdown", this.onDown, true);
      document.removeEventListener("visibilitychange", this.onHide);
      this.hideTip();
      this.stopParticles();
      this.wins.forEach((win) => {
        if (win.kind === "frame") this.dropFrame(win);
        if (win.kind === "tool" && win.tool === "notes") this.flushNote(win);
        if (win.ytEls) this.ytClose(win);
        if (win.camera) this.cameraStop(win);
        if (win.appStop) win.appStop();
      });
      this.wins = [];
      this.mainWin.open = false;
      if (this.host) this.host.remove();
      if (this.mainStyle) this.mainStyle.remove();
      window.clearTimeout(this.fitTimer);
      window.cancelAnimationFrame(this.pageFrame);
      if (this.main && this.main.shadowRoot && this.onPageScroll) this.main.shadowRoot.removeEventListener("scroll", this.onPageScroll, true);
      this.host = null;
      this.shadow = null;
      this.el = null;
      this.mainStyle = null;
      if (this.main) {
        ["data-hsd", "data-hsd-drag"].forEach((name) => this.main.removeAttribute(name));
        ["--hsd-x", "--hsd-y", "--hsd-w", "--hsd-h", "--hsd-z", "--hsd-r"].forEach((name) => this.main.style.removeProperty(name));
      }
      this.rdPop = null;
      this.rdTray = "";
      this.radioPaint();
      this.hub.log && this.hub.log("desktop off");
    }

    /** Zum Desktop verlassen: Seite wie ohne Desktop, Startseite. */
    leave() {
      // Zur Startseite von Home Assistant - jede Seite der Einstellungen
      // wuerde den Desktop sofort wieder oeffnen.
      this.deactivate();
      this.navigate("/", true);
    }

    /* -------------------------------------------------- Navigation */

    /* -------------------------------- Seite im Hauptfenster (1.6.5) */

    /** Die Seite im Hauptfenster - sie rollt dort selbst. */
    pageEl() {
      const ppr = this.main && this.main.shadowRoot && this.main.shadowRoot.querySelector("partial-panel-resolver");
      return (ppr && ppr.lastElementChild) || null;
    }

    /**
     * Viele Seiten rechnen mit der Hoehe des Bildschirms (100vh). Im Fenster
     * waere ihr unteres Ende abgeschnitten. Die Regeln nehmen deshalb die Hoehe
     * des Fensters; ohne Desktop gibt es die Variable nicht und es bleibt bei
     * 100vh. Karten und Tabellen selbst werden nicht durchsucht.
     */
    fitHeights() {
      const page = this.pageEl();
      if (!page) return;
      this.fitted = this.fitted || new WeakSet();
      const inner = (rules) => {
        for (const rule of rules) {
          if (rule.cssRules && rule.cssRules.length) inner(rule.cssRules);
          if (!rule.style || rule.style.length === 0) continue;
          ["height", "min-height", "max-height"].forEach((name) => {
            const value = rule.style.getPropertyValue(name);
            if (!/\b100d?vh\b/.test(value) || /--hs[dh]-/.test(value)) return;
            rule.style.setProperty(name, value.replace(/\b100(d?)vh\b/g, "var(--hsd-h, 100$1vh)"), rule.style.getPropertyPriority(name));
          });
        }
      };
      const walk = (el, depth) => {
        const tag = el.localName;
        if (depth > 10 || PAGE_SKIP.test(tag)) return;
        const root = el.shadowRoot;
        if (root) {
          [...(root.adoptedStyleSheets || []), ...root.styleSheets].forEach((sheet) => {
            if (this.fitted.has(sheet)) return;
            try {
              inner(sheet.cssRules);
              this.fitted.add(sheet);
            } catch (err) {
              /* fremdes Stylesheet: bleibt, wie es ist */
            }
          });
          for (const child of root.children) walk(child, depth + 1);
        }
        for (const child of el.children) walk(child, depth + 1);
      };
      walk(page, 0);
    }

    /** Nach einem Seitenwechsel: Hoehen anpassen und an die richtige Stelle rollen. */
    fitPage() {
      if (!this.active || !this.mainWin.open) return;
      const path = window.location.pathname;
      if (path !== this.pagePath) {
        this.pagePath = path;
        // Neue Ansicht oben beginnen, mit "Zurueck" dort, wo man war
        const top = this.wentBack ? this.pageTops.get(path) || 0 : 0;
        const until = Date.now() + 1500;
        window.cancelAnimationFrame(this.pageFrame);
        const place = () => {
          const page = this.pageEl();
          if (page) page.scrollTop = top;
          // Beim Zurueck erst rollen, wenn der Inhalt wieder hoch genug ist
          this.pageHold = top > 0 && Date.now() < until && !(page && page.scrollTop >= top - 1);
          if (this.pageHold) this.pageFrame = window.requestAnimationFrame(place);
        };
        place();
      }
      window.clearTimeout(this.fitTimer);
      this.fitHeights();
      // Seiten laden ihre Teile nach
      let left = 6;
      const again = () => {
        if (!this.active) return;
        this.fitHeights();
        left -= 1;
        if (left > 0) this.fitTimer = window.setTimeout(again, 250);
      };
      this.fitTimer = window.setTimeout(again, 120);
    }

    /** Beim Rollen: Stelle merken und der Kopfzeile Bescheid geben. */
    pageScrolled(event) {
      const page = event.target;
      if (page !== this.pageEl()) return;
      if (!this.pageHold && this.pagePath === window.location.pathname) {
        this.pageTops.delete(this.pagePath);
        this.pageTops.set(this.pagePath, page.scrollTop);
        if (this.pageTops.size > 40) this.pageTops.delete(this.pageTops.keys().next().value);
      }
      const root = page.shadowRoot && page.shadowRoot.querySelector("hui-root");
      if (root) root.toggleAttribute("scrolled", page.scrollTop > 0);
    }

    /** Eine Seite im Hauptfenster zeigen (Router von Home Assistant). */
    navigate(path, plain) {
      if (!LINK_PATH.test(path)) {
        return;
      }
      if (!plain) {
        this.intentUntil = Date.now() + 2500;
      }
      if (window.location.pathname + window.location.search !== path) {
        window.history.pushState(null, "", path);
      }
      window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false }, bubbles: true, composed: true }));
    }

    /** Ein Programm oeffnen: vorhandenes Fenster nach vorn, sonst oeffnen. */
    openApp(path, forceNew) {
      this.closePops();
      this.remember(path);
      if (TOOL_ID.test(path)) {
        this.openTool(path.slice(5));
        return;
      }
      if (FOLDER_ID.test(path)) {
        this.openFolder(path.slice(7));
        return;
      }
      const app = this.appFor(path);
      // Ein Programm oeffnet seine Seite; ein tieferer Pfad (z. B. ein Ordner
      // im Medienbrowser) bleibt erhalten.
      const target = path;
      const deep = !!app && path.split("?")[0] !== app.path;
      if (!forceNew) {
        const existing = this.wins.concat(this.mainWin.open ? [this.mainWin] : []).find((win) => {
          const current = this.appFor(win.path);
          return current && app && current.path === app.path;
        });
        if (existing) {
          existing.min = false;
          this.focus(existing);
          if (deep && existing.kind === "main") {
            this.navigate(target);
          } else if (deep && existing.kind === "frame" && existing.frame) {
            existing.path = target;
            this.lendTokens(existing.frame);
            existing.frame.src = target;
          }
          this.renderWindows();
          this.renderTaskbar();
          return;
        }
      }
      const multi = this.cfg.multi;
      if (forceNew && !multi) {
        this.toast(this.t.new_window_off);
      }
      if ((forceNew || this.mainWin.open) && multi) {
        this.openFrame(target, app);
        return;
      }
      this.navigate(target);
    }

    /* ------------------------------------------------------ Katalog */

    readCatalog() {
      const raw = readJson(APPS_KEY, {});
      const clean = (list) =>
        (Array.isArray(list) ? list : [])
          .filter((one) => isObj(one) && typeof one.path === "string" && LINK_PATH.test(one.path) && typeof one.name === "string")
          .map((one) => ({
            path: one.path,
            name: one.name.slice(0, 60),
            iconPath: typeof one.iconPath === "string" && SVG_PATH.test(one.iconPath) ? one.iconPath : "",
            color: cssValue(one.color),
            group: Math.round(num(one.group, 0)),
          }));
      return {
        settings: clean(raw.settings),
        system: clean(raw.system),
        more: clean(raw.more),
      };
    }

    saveCatalog() {
      writeJson(APPS_KEY, this.catalog);
    }

    /** Die Seiten, die Home Assistant gerade im Hauptfenster zeigt, merken. */
    scheduleCapture() {
      window.clearTimeout(this.captureTimer);
      let tries = 0;
      const run = () => {
        tries += 1;
        if (!this.capture() && tries < 12) {
          this.captureTimer = window.setTimeout(run, 400);
        }
      };
      this.captureTimer = window.setTimeout(run, 250);
    }

    capture() {
      if (!this.main) return false;
      const ppr = this.main.shadowRoot && this.main.shadowRoot.querySelector("partial-panel-resolver");
      if (!ppr) return false;
      const lists = [];
      const walk = (root, depth) => {
        if (!root || depth > 9) return;
        root.querySelectorAll("*").forEach((el) => {
          if (el.tagName === "HA-CONFIG-NAVIGATION-LIST" && Array.isArray(el.pages)) {
            lists.push(el);
          }
          if (el.shadowRoot) walk(el.shadowRoot, depth + 1);
        });
      };
      walk(ppr, 0);
      if (!lists.length) return false;
      const path = window.location.pathname;
      const entries = [];
      lists.forEach((list, group) => {
        list.pages.forEach((page) => {
          const entry = this.entryOf(page, group);
          if (entry && !entries.some((one) => one.path === entry.path)) {
            entries.push(entry);
          }
        });
      });
      if (!entries.length) return false;
      if (this.isSettingsHome(path)) {
        this.catalog.settings = entries;
      } else if (path === "/config/system") {
        this.catalog.system = entries;
      } else {
        const more = this.catalog.more.filter((one) => !entries.some((e) => e.path === one.path));
        this.catalog.more = more.concat(entries).slice(-30);
      }
      this.saveCatalog();
      if (this.el && !this.el.sm.hidden) this.renderStart();
      this.renderWindows();
      this.renderTaskbar();
      this.renderIcons();
      if (this.isSettingsHome(path) && !this.catalog.system.length) {
        this.loadSystemPages();
      }
      return true;
    }

    entryOf(page, group) {
      if (!page || typeof page.path !== "string" || !LINK_PATH.test(page.path)) return null;
      const hass = this.hass;
      let name = typeof page.name === "string" ? page.name : "";
      if (!name && page.translationKey && hass) {
        name = hass.localize(`ui.panel.config.dashboard.${page.translationKey}.main`) || "";
      }
      if (!name) return null;
      return {
        path: page.path,
        name: name.slice(0, 60),
        iconPath: typeof page.iconPath === "string" && SVG_PATH.test(page.iconPath) ? page.iconPath : "",
        color: cssValue(page.iconColor) || "",
        group,
      };
    }

    /**
     * Die Unterseiten von "System" kennt das Startmenue erst, wenn die Seite
     * einmal offen war. Damit sie gleich dabei sind, zeichnet der Desktop
     * die Seite einmal unsichtbar - geht das nicht, bleibt es bei "System".
     */
    async loadSystemPages() {
      if (this.systemTried) return;
      this.systemTried = true;
      try {
        const find = (root, tag, depth = 0) => {
          if (!root || depth > 8) return null;
          for (const el of root.querySelectorAll("*")) {
            if (el.tagName === tag) return el;
            if (el.shadowRoot) {
              const hit = find(el.shadowRoot, tag, depth + 1);
              if (hit) return hit;
            }
          }
          return null;
        };
        const panel = find(this.main.shadowRoot, "HA-PANEL-CONFIG");
        const route = panel && panel.routerOptions && panel.routerOptions.routes && panel.routerOptions.routes.system;
        if (!route || typeof route.load !== "function" || typeof route.tag !== "string") return;
        await route.load();
        const el = document.createElement(route.tag);
        el.hass = this.hass;
        el.narrow = false;
        el.isWide = true;
        el.showAdvanced = true;
        el.route = { prefix: "/config/system", path: "" };
        const box = document.createElement("div");
        box.setAttribute("aria-hidden", "true");
        box.style.cssText = "position:fixed;left:-10000px;top:0;width:800px;height:600px;visibility:hidden;pointer-events:none;";
        box.appendChild(el);
        // Im Baum von Home Assistant, damit die Seite ihre Kontexte (Sprache, ...) findet
        (this.shadow || document.body).appendChild(box);
        await new Promise((resolve) => window.setTimeout(resolve, 700));
        const lists = [];
        const walk = (root, depth) => {
          if (!root || depth > 6) return;
          root.querySelectorAll("*").forEach((one) => {
            if (one.tagName === "HA-CONFIG-NAVIGATION-LIST" && Array.isArray(one.pages)) lists.push(one);
            if (one.shadowRoot) walk(one.shadowRoot, depth + 1);
          });
        };
        walk(el.shadowRoot || el, 0);
        const entries = [];
        lists.forEach((list, group) => list.pages.forEach((page) => {
          const entry = this.entryOf(page, group);
          if (entry && !entries.some((one) => one.path === entry.path)) entries.push(entry);
        }));
        box.remove();
        if (entries.length) {
          this.catalog.system = entries;
          this.saveCatalog();
          if (this.el && !this.el.sm.hidden) this.renderStart();
          // Symbole auf dem Desktop und in der Taskleiste (z. B. Updates) nachziehen
          this.renderIcons();
          this.renderTaskbar();
        }
      } catch (err) {
        /* dann eben nur "System" */
      }
    }

    /** Die Panels der Seitenleiste (Dashboards, Verlauf, ...). */
    panels() {
      const hass = this.hass;
      if (!hass || !hass.panels) return [];
      const out = [];
      Object.values(hass.panels).forEach((panel) => {
        if (!panel || typeof panel.url_path !== "string") return;
        if (panel.url_path === "config" || panel.url_path === "profile") return;
        if (panel.require_admin && !(hass.user && hass.user.is_admin)) return;
        let name = "";
        if (panel.title) {
          name = hass.localize(`panel.${panel.title}`) || panel.title;
        } else if (panel.url_path === "lovelace") {
          name = hass.localize("panel.states") || this.t.overview;
        }
        if (!name) return;
        out.push({
          path: `/${panel.url_path}`,
          name: String(name).slice(0, 60),
          icon: typeof panel.icon === "string" && ICON_NAME.test(panel.icon) ? panel.icon : panel.url_path === "lovelace" ? "mdi:view-dashboard" : "mdi:view-dashboard-outline",
          color: `/${panel.url_path}` === HSH_PATH ? HSH_COLOR : "",
          panel: true,
        });
      });
      const name = (one) => one.name.toLocaleLowerCase();
      return out.sort((a, b) => (name(a) < name(b) ? -1 : name(a) > name(b) ? 1 : 0));
    }

    allApps() {
      const seen = new Set();
      const out = [];
      const add = (cat, list) =>
        list.forEach((one) => {
          if (!seen.has(one.path)) {
            seen.add(one.path);
            out.push(Object.assign({ cat }, one));
          }
        });
      add("settings", this.catalog.settings);
      add("system", this.catalog.system);
      add("more", this.catalog.more);
      // HA Style Hub auch unter "Weitere" (und unter Dashboards & Panels)
      const hsh = this.panels().find((one) => one.path === HSH_PATH);
      if (hsh) out.push(Object.assign({ cat: "more" }, hsh));
      add("panels", this.panels());
      add("tools", this.tools());
      return out;
    }

    /** Ein geoeffnetes Programm vorn in "Kuerzlich genutzt" merken. */
    remember(path) {
      const app = this.appFor(path);
      const key = app ? app.path : null;
      if (!key || !isProgram(key)) return;
      const list = this.recent().filter((one) => one !== key);
      list.unshift(key);
      writeJson(RECENT_KEY, list.slice(0, RECENT_MAX));
    }

    recent() {
      const raw = readJson(RECENT_KEY, []);
      return (Array.isArray(raw) ? raw : []).filter(isProgram).slice(0, RECENT_MAX);
    }

    /** Die Tools des Desktops (Taschenrechner, Notizen, Screenshot). */
    tools() {
      const list = TOOLS.map((id) => ({ path: `tool:${id}`, name: this.t[`tool_${id}`], icon: TOOL_LOOK[id][0], color: TOOL_LOOK[id][1], image: TOOL_IMAGE[id] || "", tool: id }));
      // 1.6.5: Radio - nur, wenn die Integration Radio Browser eingerichtet ist
      const parts = this.hass && this.hass.config && this.hass.config.components;
      if (Array.isArray(parts) && parts.indexOf("radio_browser") >= 0) {
        list.push({ path: RADIO_PATH, name: this.t.tool_radio, icon: RADIO_LOOK[0], color: RADIO_LOOK[1] });
      }
      return list;
    }

    /** Das Programm zu einem Pfad (laengster passender Pfad). */
    appFor(path) {
      if (!path) return null;
      if (TOOL_ID.test(path)) return this.tools().find((one) => one.path === path) || null;
      if (FOLDER_ID.test(path)) return this.folderApp(path);
      if (path === "editor:") return this.editorApp();
      if (CAMERA_WIN.test(path)) return this.cameraApp(path);
      const bare = String(path).split("?")[0].split("#")[0];
      let best = null;
      let bestLen = -1;
      this.allApps().forEach((app) => {
        const roots = [app.path].concat(ALIASES[app.path] || []);
        roots.forEach((root) => {
          if ((bare === root || bare.indexOf(root + "/") === 0) && root.length > bestLen) {
            best = app;
            bestLen = root.length;
          }
        });
      });
      if (best) return best;
      if (bare === "/profile" || bare.indexOf("/profile/") === 0) {
        return { path: "/profile", name: this.t.profile, icon: "mdi:account-circle", color: "" };
      }
      return null;
    }

    /** Fallback fuer Pfade ohne Eintrag (noch nie gesehen). */
    appOrGuess(path) {
      const app = this.appFor(path);
      if (app) return app;
      const bare = String(path || "").split("?")[0];
      const last = bare.split("/").filter(Boolean).pop() || this.t.unknown;
      const name = decodeURIComponent(last).replace(/[-_]+/g, " ");
      return { path: bare, name: name.charAt(0).toUpperCase() + name.slice(1), icon: "mdi:application-outline", color: "" };
    }

    /** Symbol eines Programms als HTML (Kachel mit Farbe). */
    tileHtml(app, extra) {
      const own = app && this.cfg.colors[app.path];
      const color = own || (app && app.color) || "#5b6b7a";
      const inner = app && app.image ? `<img class="tile-img" src="${esc(app.image)}" alt="" draggable="false" />` : app && app.iconPath ? `<ha-svg-icon data-path="${esc(app.iconPath)}"></ha-svg-icon>` : `<ha-icon icon="${esc((app && app.icon) || "mdi:application-outline")}"></ha-icon>`;
      return `<span class="tile" style="--tile:${esc(color)}">${inner}${extra || ""}</span>`;
    }

    /** ha-svg-icon bekommt seinen Pfad als Eigenschaft. */
    paintIcons(root) {
      root.querySelectorAll("ha-svg-icon[data-path]").forEach((icon) => {
        if (icon.path !== icon.dataset.path) icon.path = icon.dataset.path;
      });
      root.querySelectorAll("ha-state-icon[data-entity]").forEach((icon) => {
        const hass = this.hass;
        const state = hass && hass.states[icon.dataset.entity];
        icon.hass = hass;
        if (icon.stateObj !== state) icon.stateObj = state;
      });
    }

    /* ---------------------------------------------------- Zeichnen */

    renderAll() {
      if (!this.active) return;
      this.applyLook();
      this.renderIcons();
      this.renderWidgets();
      this.renderWindows();
      this.renderTaskbar();
      this.renderTray();
      if (!this.el.sm.hidden) this.renderStart();
      // Ordnerfenster: Inhalt neu; geloeschte Ordner schliessen
      this.wins
        .filter((win) => win.folder)
        .forEach((win) => {
          if (this.folderById(win.folder)) this.paintFolder(win);
          else window.setTimeout(() => this.wins.indexOf(win) >= 0 && this.closeWin(win), 0);
        });
    }

    /* --- Partikel (1.6.5): particles.js von Vincent Garreau (MIT), angepasst */

    /** Partikel zeigen, aendern oder wegnehmen - je nach Einstellung. */
    applyParticles(darkWall) {
      const s = this.cfg.particles;
      if (!s) {
        this.stopParticles();
        return;
      }
      const lib = window.__haStyleHubParticles;
      if (!lib) {
        // Erst laden, wenn jemand die Partikel wirklich nutzt
        if (!this.ptLoad) {
          this.ptLoad = import(`${STATIC_URL}ha-style-hub-particles.js?v=${VERSION}`)
            .then(() => this.active && this.applyLook())
            .catch(() => null);
        }
        return;
      }
      const still = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      const params = lib.params(s, { dark: darkWall, still });
      const sig = JSON.stringify(params);
      if (this.pt && this.ptSig === sig) {
        this.pauseParticles();
        return;
      }
      this.stopParticles();
      this.ptSig = sig;
      this.pt = lib(this.el.pt, this.el.wall, params, (event) => {
        const el = this.own(event);
        return !!(el && el.closest && el.closest(".wall") && !el.closest(".icon, .wg, button"));
      });
      this.pauseParticles();
    }

    stopParticles() {
      if (this.pt) this.pt.destroy();
      this.pt = null;
      this.ptSig = "";
    }

    /** Pause, solange niemand sie sieht (Tab im Hintergrund, Fenster maximiert). */
    pauseParticles() {
      if (this.pt) this.pt.pause(document.hidden || this.visibleWins().some((win) => win.max));
    }

    /** Farben, Lage der Taskleiste, Hintergrund, Seitenleiste. */
    applyLook() {
      const cfg = this.cfg;
      const dk = this.el.dk;
      dk.classList.toggle("dark", this.dark);
      dk.classList.toggle("light", !this.dark);
      dk.dataset.pos = cfg.position;
      dk.dataset.align = cfg.align;
      dk.toggleAttribute("data-tb-clear", cfg.tbClear);
      dk.style.setProperty("--dk-tb", `${cfg.size}px`);
      // Rechte Seite der Taskleiste waechst mit (48 px = 1)
      dk.style.setProperty("--dk-tbs", String(+(clamp(cfg.size / 48, 0.75, 1.6)).toFixed(3)));
      // Schrift auf der Akzentfarbe (Zaehler, Avatar, heute): dunkel auf hellem Akzent
      const accent = getComputedStyle(this.main).getPropertyValue("--primary-color").trim();
      const accentLuma = luma(accent);
      dk.style.setProperty("--dk-on-accent", accentLuma !== null && accentLuma > 0.45 ? "#1b1f24" : "#fff");
      // Hintergrund
      const fallback = this.dark
        ? "radial-gradient(1100px 760px at 18% 12%, rgba(40, 120, 170, 0.55), transparent 62%), radial-gradient(900px 700px at 88% 92%, rgba(24, 140, 130, 0.45), transparent 58%), linear-gradient(155deg, #0b1422, #12202f 52%, #0b1b23)"
        : "radial-gradient(1100px 760px at 18% 12%, rgba(120, 190, 235, 0.65), transparent 62%), radial-gradient(900px 700px at 88% 92%, rgba(130, 215, 200, 0.55), transparent 58%), linear-gradient(155deg, #dfeaf5, #eef3f8 52%, #e3eff0)";
      const layers = [];
      if (cfg.image) layers.push(`url("${cfg.image}")`);
      layers.push(cfg.wall || fallback);
      dk.style.setProperty("--dk-wall", layers.join(", "));
      dk.toggleAttribute("data-logo", cfg.logo);
      // Schrift der Symbole: hell auf dunklem, dunkel auf hellem Hintergrund
      let darkWall = this.dark;
      if (cfg.image) {
        darkWall = true;
      } else if (cfg.wall) {
        const l = luma(cfg.wall);
        darkWall = l === null ? true : l < 0.45;
      }
      const iconVars = darkWall
        ? ["#fff", "0 1px 3px rgba(0, 0, 0, 0.75)", "rgba(255, 255, 255, 0.12)", "rgba(255, 255, 255, 0.2)", "rgba(255, 255, 255, 0.35)"]
        : ["#1b1f24", "0 1px 2px rgba(255, 255, 255, 0.7)", "rgba(0, 0, 0, 0.06)", "rgba(0, 0, 0, 0.1)", "rgba(0, 0, 0, 0.2)"];
      ["--dk-icon-fg", "--dk-icon-shadow", "--dk-icon-hover", "--dk-icon-sel", "--dk-icon-ring"].forEach((name, i) => dk.style.setProperty(name, iconVars[i]));
      this.applyParticles(darkWall);
      // Taskleiste: eigene Farbe, durchsichtig oder passend zum Modus
      let tbBg = this.dark ? "rgba(18, 21, 26, 0.74)" : "rgba(244, 246, 249, 0.78)";
      let fgLight = !this.dark ? false : true;
      if (cfg.tbClear) {
        tbBg = "transparent";
        fgLight = true;
        dk.style.setProperty("--tb-blur", "none");
      } else {
        dk.style.removeProperty("--tb-blur");
        if (cfg.tbColor) {
          tbBg = cfg.tbColor;
          const l = luma(cfg.tbColor);
          if (l !== null) fgLight = l < 0.42;
        }
      }
      dk.style.setProperty("--tb-bg", tbBg);
      dk.style.setProperty("--tb-fg", fgLight ? "#f3f5f8" : "#1b1f24");
      dk.style.setProperty("--tb-fg2", fgLight ? "rgba(243,245,248,.66)" : "rgba(27,31,36,.6)");
      // Seitenleiste von Home Assistant daneben
      let left = 0;
      if (cfg.sidebar) {
        const drawer = this.main.shadowRoot.querySelector("ha-drawer");
        const shell = drawer && drawer.shadowRoot && drawer.shadowRoot.querySelector(".sidebar-shell");
        const sidebar = this.main.shadowRoot.querySelector("ha-sidebar");
        const box = (shell || sidebar) && (shell || sidebar).getBoundingClientRect();
        left = box && box.width > 0 && box.left < 10 ? Math.round(box.right) : 0;
      }
      dk.style.setProperty("--dk-l", `${left}px`);
      this.left = left;
    }

    /** Die Flaeche fuer Fenster (ohne Taskleiste und Seitenleiste). */
    areaRect() {
      const cfg = this.cfg;
      const left = this.left || 0;
      const top = cfg.position === "top" ? cfg.size : 0;
      return {
        x: left,
        y: top,
        w: Math.max(200, window.innerWidth - left),
        h: Math.max(200, window.innerHeight - cfg.size),
      };
    }

    layout() {
      if (!this.active) return;
      this.applyLook();
      this.renderWindows();
      this.renderWidgets();
    }

    /* --------------------------------------------------- Symbole */

    /** Zellen der Symbole: gespeicherte Lage, sonst die naechste freie Zelle (spaltenweise). */
    iconCells() {
      const cfg = this.cfg;
      const area = this.el.area.getBoundingClientRect();
      const rows = Math.max(1, Math.floor((area.height - 24) / CELL_H));
      const cols = Math.max(1, Math.floor((area.width - 24) / CELL_W));
      const taken = new Set();
      const cells = {};
      cfg.icons.forEach((path) => {
        const cell = cfg.grid[path];
        if (cell && cell[0] < cols && cell[1] < rows && !taken.has(`${cell[0]}:${cell[1]}`)) {
          cells[path] = cell;
          taken.add(`${cell[0]}:${cell[1]}`);
        }
      });
      cfg.icons.forEach((path) => {
        if (cells[path]) return;
        for (let i = 0; i < rows * cols; i += 1) {
          const c = Math.floor(i / rows);
          const r = i % rows;
          if (!taken.has(`${c}:${r}`)) {
            cells[path] = [c, r];
            taken.add(`${c}:${r}`);
            return;
          }
        }
        cells[path] = [0, 0];
      });
      return { cells, rows, cols };
    }

    renderIcons() {
      if (!this.active) return;
      const cfg = this.cfg;
      const { cells } = this.iconCells();
      this.cells = cells;
      const html = cfg.icons
        .map((path) => {
          const app = this.appOrGuess(path);
          const [c, r] = cells[path];
          return `<button class="icon" role="listitem" data-path="${esc(path)}" title="${esc(app.name)}" style="left:${12 + c * CELL_W}px;top:${12 + r * CELL_H}px"${this.selIcon === path ? " data-sel" : ""}>${this.tileHtml(app)}<span class="lbl">${esc(app.name)}</span></button>`;
        })
        .join("");
      if (this.el.icons.__html !== html) {
        this.el.icons.innerHTML = html;
        this.el.icons.__html = html;
        this.paintIcons(this.el.icons);
      }
    }

    /* --------------------------------------------------- Widgets */

    renderWidgets() {
      if (!this.active) return;
      const list = this.cfg.widgets;
      const keep = new Set(list.map((w) => w.id));
      this.el.widgets.querySelectorAll(".wg").forEach((node) => {
        if (!keep.has(node.dataset.id)) node.remove();
      });
      list.forEach((w) => {
        let node = this.el.widgets.querySelector(`.wg[data-id="${w.id}"]`);
        const sig = JSON.stringify([w.type, w.title, w.items, this.t === TEXT.de, w.card, w.type === "camera" && w.live]);
        if (!node || node.__sig !== sig) {
          if (!node) {
            node = document.createElement("section");
            node.className = "wg";
            node.dataset.id = w.id;
            this.el.widgets.appendChild(node);
          }
          node.__sig = sig;
          node.dataset.type = w.type;
          node.innerHTML = this.widgetFrame(w);
        }
        node.style.setProperty("--w", `${w.w}px`);
        this.paintWidgetTools(node, w);
        if (this.wgObserver && !node.__observed) {
          node.__observed = true;
          this.wgObserver.observe(node);
        }
        this.fillWidget(node, w);
      });
      this.layoutWidgets();
      this.syncSystemUse();
    }

    /** Knopf zum Ein-/Ausklappen und Zustand am Widget. */
    paintWidgetTools(node, w) {
      const t = this.t;
      node.toggleAttribute("data-collapsed", !!w.collapsed);
      node.toggleAttribute("data-nochart", w.type === "system" && w.chart === false);
      const fold = node.querySelector('[data-wg-act="fold"]');
      if (fold) {
        const label = w.collapsed ? t.widget_expand : t.widget_collapse;
        fold.title = label;
        fold.setAttribute("aria-label", label);
        fold.setAttribute("aria-expanded", String(!w.collapsed));
        const icon = fold.querySelector("ha-icon");
        const want = w.collapsed ? "mdi:chevron-down" : "mdi:chevron-up";
        if (icon && icon.getAttribute("icon") !== want) icon.setAttribute("icon", want);
      }
    }

    /**
     * 1.6.4: Widgets liegen wie die Symbole auf einem Raster - ohne
     * Ueberlappung. Jedes Widget faellt nach oben, bis es an den Rand oder an
     * ein Widget darueber stoesst, das sich mit ihm waagerecht ueberschneidet.
     * Die Reihenfolge kommt aus y; waechst oder klappt ein Widget, ruecken die
     * darunter mit. drag = { id, left, key } fuer das gerade gezogene Widget
     * (es bekommt nur einen Platzhalter).
     */
    computeWidgetLayout(drag) {
      const area = this.el.area.getBoundingClientRect();
      const width = area.width || window.innerWidth;
      const height = area.height || window.innerHeight;
      const items = this.cfg.widgets.map((w) => {
        const node = this.el.widgets.querySelector(`.wg[data-id="${w.id}"]`);
        const h = node ? node.offsetHeight || 120 : 120;
        const maxLeft = Math.max(WG_PAD, width - w.w - WG_PAD);
        let left = clamp(w.x * width, WG_PAD, maxLeft);
        let key = w.y * height;
        if (drag && drag.id === w.id) {
          left = clamp(drag.left, WG_PAD, maxLeft);
          key = drag.key;
        } else if (drag && drag.keys && drag.keys[w.id] !== undefined) {
          key = drag.keys[w.id];
        }
        return { id: w.id, w: w.w, h, left: Math.round(left), key };
      });
      items.sort((a, b) => a.key - b.key || a.left - b.left);
      const placed = [];
      items.forEach((one) => {
        let top = WG_PAD;
        placed.forEach((other) => {
          if (one.left < other.left + other.w && other.left < one.left + one.w) {
            top = Math.max(top, other.top + other.h + WG_GAP);
          }
        });
        one.top = top;
        placed.push(one);
      });
      return placed;
    }

    layoutWidgets(drag) {
      if (!this.el) return;
      const placed = this.computeWidgetLayout(drag);
      placed.forEach((one) => {
        const node = this.el.widgets.querySelector(`.wg[data-id="${one.id}"]`);
        if (!node) return;
        if (drag && drag.id === one.id) {
          const slot = this.wgSlot();
          slot.hidden = false;
          slot.style.left = `${one.left}px`;
          slot.style.top = `${one.top}px`;
          slot.style.width = `${one.w}px`;
          slot.style.height = `${one.h}px`;
          return;
        }
        node.style.left = `${one.left}px`;
        node.style.top = `${one.top}px`;
      });
      return placed;
    }

    /** Platzhalter, wo das gezogene Widget landen wird. */
    wgSlot() {
      let slot = this.el.widgets.querySelector(".wg-slot");
      if (!slot) {
        slot = document.createElement("div");
        slot.className = "wg-slot";
        slot.hidden = true;
        this.el.widgets.appendChild(slot);
      }
      return slot;
    }

    /** Hoehen haben sich geaendert (Inhalt, Karte geladen): neu anordnen. */
    scheduleWidgetLayout() {
      if (this.wgLayoutFrame) return;
      this.wgLayoutFrame = window.requestAnimationFrame(() => {
        this.wgLayoutFrame = 0;
        if (this.active && !this.wgDragging) this.layoutWidgets();
      });
    }

    /** Linke Kante einrasten: an andere Widgets, an den Rand, sonst 8-px-Raster. */
    snapWidgetLeft(left, w, id) {
      const area = this.el.area.getBoundingClientRect();
      const width = area.width || window.innerWidth;
      const maxLeft = Math.max(WG_PAD, width - w - WG_PAD);
      const lines = [WG_PAD, maxLeft];
      this.cfg.widgets.forEach((one) => {
        if (one.id === id) return;
        const node = this.el.widgets.querySelector(`.wg[data-id="${one.id}"]`);
        if (!node) return;
        const l = node.offsetLeft;
        const r = l + node.offsetWidth;
        lines.push(l, r - w, r + WG_GAP, l - WG_GAP - w);
      });
      let best = null;
      lines.forEach((line) => {
        const d = Math.abs(line - left);
        if (d <= 28 && (best === null || d < Math.abs(best - left))) best = line;
      });
      return clamp(best !== null ? best : Math.round(left / 8) * 8, WG_PAD, maxLeft);
    }

    widgetMeta(type) {
      const t = this.t;
      return {
        system: ["mdi:chart-areaspline", t.w_system],
        updates: ["mdi:package-up", t.w_updates],
        repairs: ["mdi:wrench-outline", t.w_repairs],
        entities: ["mdi:format-list-bulleted", t.w_entities],
        clock: ["mdi:clock-outline", t.w_clock],
        card: ["mdi:cards-outline", t.w_card],
        camera: ["mdi:cctv", t.w_camera],
        radio: ["mdi:radio", t.w_radio],
      }[type];
    }

    widgetFrame(w) {
      const [icon, label] = this.widgetMeta(w.type);
      const camera = w.type === "camera" ? w.items[0] : "";
      const name = w.type === "card" ? w.title || this.cardName(w.card) || label : w.title || (camera ? this.entityName(camera) : label);
      return `
        <header class="wg-head" data-drag-handle><ha-icon icon="${icon}"></ha-icon><span class="ttl">${esc(name)}</span><span class="cnt" hidden></span><span class="wg-tools">${
          w.type === "card" ? `<button class="wg-tool" data-wg-act="edit" title="${esc(this.t.card_edit)}" aria-label="${esc(this.t.card_edit)}"><ha-icon icon="mdi:pencil"></ha-icon></button>` : ""
        }${
          camera ? `<button class="wg-tool" data-wg-act="camera" title="${esc(this.t.cam_window)}" aria-label="${esc(this.t.cam_window)}"><ha-icon icon="mdi:open-in-new"></ha-icon></button>` : ""
        }${w.type === "radio" ? '<button class="wg-tool" data-wg-act="radio"><ha-icon icon="mdi:play"></ha-icon></button>' : ""}<button class="wg-tool" data-wg-act="fold"><ha-icon icon="mdi:chevron-up"></ha-icon></button></span></header>
        <div class="wg-body${w.type === "card" || w.type === "camera" ? " wg-card" : ""}${w.type === "camera" ? " wg-cam" : ""}"></div>`;
    }

    /** Die Karte eines Widgets: die eigene oder das Live-Bild der Kamera. */
    cardOf(w) {
      return w.type === "camera" ? cameraCard(w.items[0], w.live) : w.card;
    }

    fillWidget(node, w) {
      if (w.type === "radio") {
        this.fillRadio(node, w);
        return;
      }
      if (w.type === "camera") {
        const body = node.querySelector(".wg-body");
        // Eingeklappt laeuft kein Video
        if (w.collapsed || !w.items.length) {
          const html = w.items.length ? "" : `<div class="wg-empty">${esc(this.t.cam_none_chosen)}</div>`;
          if (body.__card || body.__html !== html) {
            body.innerHTML = html;
            body.__html = html;
            body.__card = null;
          }
          return;
        }
        const state = this.hass && this.hass.states[w.items[0]];
        body.toggleAttribute("data-off", !state || state.state === "unavailable");
        body.setAttribute("data-msg", this.t.unavailable);
      }
      if (w.type === "card" || w.type === "camera") {
        this.fillCard(node, w);
        return;
      }
      const body = node.querySelector(".wg-body");
      const count = node.querySelector(".cnt");
      const hass = this.hass;
      const t = this.t;
      let html = "";
      let badge = 0;
      if (w.type === "clock") {
        const now = new Date();
        const lang = (hass && hass.language) || undefined;
        let time;
        let date;
        try {
          time = now.toLocaleTimeString(lang, { hour: "2-digit", minute: "2-digit" });
          date = now.toLocaleDateString(lang, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
        } catch (err) {
          time = now.toLocaleTimeString();
          date = now.toLocaleDateString();
        }
        html = `<div class="clock-big">${esc(time)}</div><div class="clock-date">${esc(date)}</div>`;
      } else if (w.type === "system") {
        html = this.systemHtml(w.items.length ? w.items : SYSTEM_ITEMS);
      } else if (w.type === "updates") {
        const list = this.pendingUpdates();
        badge = list.length;
        if (!list.length) {
          html = `<div class="wg-empty">${esc(t.updates_none)}</div>`;
        } else {
          html =
            list
              .slice(0, 5)
              .map(
                (one) => `<button class="wg-row" data-more-info="${esc(one.entity)}"><span class="ic"><ha-state-icon data-entity="${esc(one.entity)}"></ha-state-icon></span><span class="t"><b>${esc(one.title)}</b><small>${esc(one.from)} → ${esc(one.to)}</small></span></button>`
              )
              .join("") + (list.length > 5 ? `<button class="wg-more" data-open="/config/updates">${esc(t.more.replace("{n}", list.length - 5))}</button>` : "");
        }
      } else if (w.type === "repairs") {
        const list = this.repairs;
        badge = list.length;
        if (!list.length) {
          html = `<div class="wg-empty">${esc(t.repairs_none)}</div>`;
        } else {
          html =
            list
              .slice(0, 5)
              .map(
                (one) => `<button class="wg-row" data-open="/config/repairs"><span class="ic"><ha-icon icon="${one.severity === "critical" || one.severity === "error" ? "mdi:alert-circle-outline" : "mdi:alert-outline"}"></ha-icon></span><span class="t"><b>${esc(one.title)}</b><small>${esc(one.domain)}</small></span></button>`
              )
              .join("") + (list.length > 5 ? `<button class="wg-more" data-open="/config/repairs">${esc(t.more.replace("{n}", list.length - 5))}</button>` : "");
        }
      } else if (w.type === "entities") {
        if (!w.items.length) {
          html = `<div class="wg-empty">${esc(t.entities_none)}</div>`;
        } else {
          html = w.items
            .map((id) => {
              const state = hass && hass.states[id];
              const name = state ? state.attributes.friendly_name || id : id;
              return `<button class="wg-row" data-more-info="${esc(id)}"><span class="ic"><ha-state-icon data-entity="${esc(id)}"></ha-state-icon></span><span class="t"><b>${esc(name)}</b></span><span class="v">${esc(this.stateText(id))}</span></button>`;
            })
            .join("");
        }
      }
      if (body.__html !== html) {
        body.innerHTML = html;
        body.__html = html;
      }
      this.paintIcons(body);
      if (count) {
        count.hidden = !(badge > 0);
        count.textContent = badge > 0 ? String(badge) : "";
      }
    }

    /* ---------------------------------------- Karten (1.6.4) */

    cardName(card) {
      return cardName(card, this.hass);
    }

    makeCard(config) {
      return makeCard(config);
    }

    fillCard(node, w) {
      const body = node.querySelector(".wg-body");
      if (!body) return;
      const t = this.t;
      const config = this.cardOf(w);
      if (!config || typeof config.type !== "string" || !config.type) {
        const html = `<div class="wg-empty">${esc(t.card_none)}</div>`;
        if (body.__html !== html) {
          body.innerHTML = html;
          body.__html = html;
        }
        return;
      }
      if (body.__card) {
        const hass = this.hass;
        if (hass && body.__card.hass !== hass) body.__card.hass = hass;
        return;
      }
      if (body.__loading) return;
      body.__loading = true;
      this.loadCardNames();
      this.makeCard(config)
        .then((card) => {
          body.__loading = false;
          if (!body.isConnected) return;
          const now = this.cfg.widgets.find((one) => one.id === w.id);
          if (w.type === "camera" && (!now || now.collapsed)) return;
          // Eigene Karten, die erst spaeter fertig werden, bauen sich neu
          card.addEventListener(
            "ll-rebuild",
            (event) => {
              event.stopPropagation();
              body.__card = null;
              const fresh = this.cfg.widgets.find((one) => one.id === w.id);
              if (fresh && body.isConnected) this.fillCard(node, fresh);
            },
            { once: true }
          );
          card.hass = this.hass;
          body.innerHTML = "";
          body.__html = "";
          body.appendChild(card);
          body.__card = card;
        })
        .catch((err) => {
          body.__loading = false;
          const html = `<div class="wg-empty">${esc(t.card_error)}: ${esc((err && err.message) || String(err))}</div>`;
          body.innerHTML = html;
          body.__html = html;
        });
    }

    /** Die Namen der Karten (Uebersetzung der Dashboards) - dann die Titel neu. */
    loadCardNames() {
      const hass = this.hass;
      if (kit.names || !hass || typeof hass.loadFragmentTranslation !== "function") return;
      kit.names = Promise.resolve(hass.loadFragmentTranslation("lovelace"))
        .catch(() => null)
        .then(() => {
          // Kurz warten, bis die neue Uebersetzung in hass steckt
          window.setTimeout(() => {
            if (!this.el) return;
            this.cfg.widgets.forEach((w) => {
              if (w.type !== "card" || w.title) return;
              const span = this.el.widgets.querySelector(`.wg[data-id="${w.id}"] .wg-head .ttl`);
              if (span) span.textContent = this.cardName(w.card) || this.t.w_card;
            });
          }, 300);
        });
    }

    /** Neue Zustaende an die Karten geben (Widgets und Kartendialog). */
    pushHass() {
      if (!this.el) return;
      const hass = this.hass;
      if (!hass) return;
      this.el.widgets.querySelectorAll(".wg-card").forEach((body) => {
        if (body.__card && body.__card.hass !== hass) body.__card.hass = hass;
        if (body.__card) fixMods(body.__card);
      });
      this.wins.forEach((win) => {
        if (win.camEl) this.cameraFeed(win);
        else if (win.camWait && !win.min && hass.states[win.camera] && hass.states[win.camera].state !== "unavailable") this.cameraStart(win);
      });
    }

    /** Der Kartendialog (Kartenmenue und Karteneditor von Home Assistant). */
    openCardDialog(id, pos) {
      if (!this.active || !this.el) return;
      this.closePops();
      const w = id ? this.cfg.widgets.find((one) => one.id === id && one.type === "card") : null;
      if (id && !w) return;
      if (!w && this.cfg.widgets.length >= WIDGETS_MAX) return;
      const where = pos || { x: 0.3, y: 0.1 };
      let others = 0;
      this.cfg.widgets.forEach((one) => {
        if (one.type === "card" && one.card && (!w || one.id !== w.id)) others += jsonSize(one.card);
      });
      openCards({
        card: w ? w.card : null,
        title: w ? w.title : "",
        width: w ? w.w : CARD_SIZES.m,
        others,
        onSave: (result) => {
          if (!this.active) return;
          if (w) {
            this.changeWidgets((list) => list.map((one) => (one.id === w.id ? Object.assign({}, one, { card: result.card, title: result.title, w: result.width }) : one)));
          } else {
            this.changeWidgets((list) =>
              list
                .concat([{ id: uid(), type: "card", x: +clamp(where.x, 0, 0.9).toFixed(4), y: +clamp(where.y, 0, 0.9).toFixed(4), w: result.width, title: result.title, items: [], card: result.card }])
                .slice(0, WIDGETS_MAX)
            );
          }
        },
      });
    }

    /** Text eines Zustands, wie Home Assistant ihn zeigt. */
    stateText(id) {
      const hass = this.hass;
      const state = hass && hass.states[id];
      if (!state) return this.t.unavailable;
      try {
        if (typeof hass.formatEntityState === "function") return hass.formatEntityState(state);
      } catch (err) {
        /* aeltere Version */
      }
      const unit = state.attributes.unit_of_measurement;
      return unit ? `${state.state} ${unit}` : state.state;
    }

    pendingUpdates() {
      const hass = this.hass;
      if (!hass || !hass.states) return [];
      return Object.keys(hass.states)
        .filter((id) => id.indexOf("update.") === 0 && hass.states[id].state === "on")
        .map((id) => {
          const a = hass.states[id].attributes || {};
          return {
            entity: id,
            title: String(a.title || a.friendly_name || id),
            from: String(a.installed_version || "–"),
            to: String(a.latest_version || "–"),
          };
        });
    }

    systemHtml(items) {
      const api = this.api;
      const hass = this.hass;
      const t = this.t;
      const fmt = api.numberFormat(hass);
      const feed = this.hub.systemFeed();
      const last = api.freshPoint(feed);
      const cells = items.map((kind) => {
        let n = "–";
        let unit = "%";
        let sub = feed.state === "unavailable" ? t.unavailable : t.wait;
        let viz = "";
        let level = "";
        if (kind === "cpu" || kind === "ram") {
          const key = kind === "cpu" ? "cpu" : "mem";
          if (last) {
            n = fmt.whole(last[key]);
            sub = kind === "cpu" ? `${api.systemText(hass).avg} ${fmt.whole(feed.points.reduce((a, b) => a + b.cpu, 0) / feed.points.length)} %` : `${fmt.one(last.used / 1024)} ${t.of} ${fmt.one((last.used + last.free) / 1024)} GB`;
            level = last[key] >= 95 ? "crit" : last[key] >= 80 ? "warn" : "";
          }
          const [area, line] = api.graphPaths(feed.points.map((one) => one[key]));
          viz = `<svg viewBox="0 0 59 100" preserveAspectRatio="none" aria-hidden="true"><path class="a" d="${area}"></path><path class="l" d="${line}"></path></svg>`;
        } else {
          const info = feed.disk;
          let width = 0;
          if (info && info.total) {
            const percent = (info.used / info.total) * 100;
            n = fmt.whole(percent);
            sub = `${fmt.one(info.used)} ${t.of} ${fmt.one(info.total)} GB`;
            width = clamp(percent, 0, 100);
            level = percent >= 95 ? "crit" : percent >= 85 ? "warn" : "";
          } else if (info && info.error) {
            sub = t.unavailable;
          }
          viz = `<div class="bar"><i style="width:${width.toFixed(1)}%"></i></div>`;
        }
        const label = kind === "cpu" ? t.cpu : kind === "ram" ? t.ram : t.disk;
        return `<button class="sys-cell" data-open="/config/hardware"${level ? ` data-level="${level}"` : ""}><div class="k">${esc(label)}</div><div class="n">${esc(n)}<small>${n === "–" ? "" : unit}</small></div><div class="s">${esc(sub)}</div>${viz}</button>`;
      });
      return `<div class="sys" style="--n:${items.length}">${cells.join("")}</div>`;
    }

    /** Werte vom Systemmonitor nur, solange ein Widget oder die Leiste sie zeigt. */
    syncSystemUse() {
      if (!this.hub || typeof this.hub.useSystem !== "function") return;
      const cfg = this.cfg;
      const wants = this.active && (cfg.widgets.some((w) => w.type === "system") || cfg.tray.indexOf("cpu") >= 0 || cfg.tray.indexOf("ram") >= 0);
      const disk = this.active && cfg.widgets.some((w) => w.type === "system" && (!w.items.length || w.items.indexOf("disk") >= 0));
      this.hub.useSystem("desktop", !!wants);
      this.hub.useSystem("desktopdisk", !!disk);
    }

    /** Vom Injector: neue Werte vom Systemmonitor. */
    onSystem() {
      if (!this.active) return;
      this.el.widgets.querySelectorAll('.wg[data-type="system"]').forEach((node) => {
        const w = this.cfg.widgets.find((one) => one.id === node.dataset.id);
        if (w) this.fillWidget(node, w);
      });
      this.renderTray();
    }

    /* --------------------------------------------------- Fenster */

    readGeometry(key) {
      const saved = readJson(WIN_KEY, {});
      const one = isObj(saved) && isObj(saved[key]) ? saved[key] : null;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const w = one ? num(one.w, 0) : 0;
      const h = one ? num(one.h, 0) : 0;
      return {
        x: one ? num(one.x, 80) : Math.round(vw * 0.08),
        y: one ? num(one.y, 40) : Math.round(vh * 0.05),
        w: w >= 360 ? w : Math.round(Math.min(1280, vw * 0.78)),
        h: h >= 260 ? h : Math.round(Math.min(860, vh * 0.8)),
        max: one ? one.max === true : false,
      };
    }

    saveGeometry(win) {
      const saved = readJson(WIN_KEY, {});
      const key = win.kind === "main" ? "main" : win.kind === "tool" ? win.path : "frame";
      const out = isObj(saved) ? saved : {};
      out[key] = { x: Math.round(win.x), y: Math.round(win.y), w: Math.round(win.w), h: Math.round(win.h), max: !!win.max };
      writeJson(WIN_KEY, out);
    }

    focused() {
      const open = this.visibleWins();
      return open.length ? open.reduce((a, b) => (b.z > a.z ? b : a)) : null;
    }

    visibleWins() {
      return this.wins.concat(this.mainWin.open ? [this.mainWin] : []).filter((win) => !win.min);
    }

    allWins() {
      return (this.mainWin.open ? [this.mainWin] : []).concat(this.wins);
    }

    focus(win) {
      if (!win) return;
      const top = this.focused();
      if (top === win && win.z) return;
      this.zTop += 2;
      win.z = this.zTop;
      // Nicht ins Unendliche zaehlen: neu durchnummerieren
      if (this.zTop > 4000) {
        const sorted = this.allWins().sort((a, b) => a.z - b.z);
        this.zTop = 20;
        sorted.forEach((one) => {
          this.zTop += 2;
          one.z = this.zTop;
        });
      }
    }

    /** Lage eines Fensters - maximiert, angedockt oder frei. */
    rectOf(win) {
      const area = this.areaRect();
      if (win.max) return { x: area.x, y: area.y, w: area.w, h: area.h };
      if (win.snap === "left") return { x: area.x, y: area.y, w: Math.round(area.w / 2), h: area.h };
      if (win.snap === "right") return { x: area.x + Math.round(area.w / 2), y: area.y, w: area.w - Math.round(area.w / 2), h: area.h };
      const w = clamp(win.w, 360, area.w);
      const h = clamp(win.h, 240, area.h);
      const x = clamp(win.x, area.x - w + 120, area.x + area.w - 120);
      const y = clamp(win.y, area.y, area.y + area.h - BAR_H);
      return { x, y, w, h };
    }

    renderWindows() {
      if (!this.active) return;
      const wins = this.allWins();
      const focused = this.focused();
      const keep = new Set(wins.map((win) => win.id));
      this.el.wins.querySelectorAll(".win").forEach((node) => {
        if (!keep.has(node.dataset.id) && !node.hasAttribute("data-leaving")) node.remove();
      });
      wins.forEach((win) => {
        let node = this.el.wins.querySelector(`.win[data-id="${win.id}"]`);
        if (!node) {
          node = this.buildWindow(win);
          this.el.wins.appendChild(node);
        }
        const app = this.appOrGuess(win.path);
        const title = win.titleExtra || app.name;
        const sig = `${title}|${app.iconPath || app.icon}|${app.color}`;
        if (win.camera) this.cameraSync(win);
        if (node.__sig !== sig) {
          node.__sig = sig;
          node.querySelector(".ico").outerHTML = this.tileHtml(app).replace('class="tile"', 'class="ico tile"');
          node.querySelector(".ttl").textContent = title;
          node.setAttribute("aria-label", title);
          if (win.kind === "frame") {
            const frame = node.querySelector("iframe");
            if (frame) frame.title = app.name;
          }
          this.paintIcons(node);
        }
        const r = this.rectOf(win);
        node.hidden = !!win.min;
        node.toggleAttribute("data-max", !!win.max || !!win.snap);
        node.toggleAttribute("data-focus", win === focused);
        node.style.setProperty("--x", `${r.x}px`);
        node.style.setProperty("--y", `${r.y}px`);
        node.style.setProperty("--w", `${r.w}px`);
        node.style.setProperty("--h", `${r.h}px`);
        node.style.setProperty("--z", String(win.z || 20));
        const maxBtn = node.querySelector('[data-act="max"]');
        const isMax = !!win.max || !!win.snap;
        maxBtn.innerHTML = isMax ? ICONS.restore : ICONS.max;
        maxBtn.title = isMax ? this.t.restore : this.t.maximize;
        maxBtn.setAttribute("aria-label", maxBtn.title);
        if (win.kind === "main") this.placeMain(win, r);
      });
      if (!this.mainWin.open && this.main) {
        this.main.setAttribute("data-hsd", "hidden");
      }
      this.pauseParticles();
      window.clearTimeout(this.sessionTimer);
      this.sessionTimer = window.setTimeout(() => this.saveSession(), 600);
    }

    /* ------------------------------------- Offene Fenster (1.6.4) */

    /** Welche Fenster offen sind - fuer das naechste Betreten des Desktops. */
    saveSession() {
      if (!this.active) return;
      const pick = (win) => ({
        x: Math.round(num(win.x, 0)),
        y: Math.round(num(win.y, 0)),
        w: Math.round(num(win.w, 0)),
        h: Math.round(num(win.h, 0)),
        max: !!win.max,
        snap: win.snap === "left" || win.snap === "right" ? win.snap : "",
        min: !!win.min,
        z: Math.round(num(win.z, 0)),
      });
      const main = this.mainWin;
      const mainPath = main.open && typeof main.path === "string" && LINK_PATH.test(main.path) ? main.path : "";
      const wins = this.wins
        .filter((win) => (win.kind === "frame" && typeof win.path === "string" && LINK_PATH.test(win.path)) || (win.kind === "tool" && (TOOLS.indexOf(win.tool) >= 0 || win.tool === "folder" || win.tool === "camera")))
        .slice(0, SESSION_MAX)
        .map((win) => Object.assign({ kind: win.kind, path: win.path }, pick(win)));
      writeJson(SESSION_KEY, { main: mainPath ? Object.assign({ path: mainPath }, pick(main)) : null, wins });
    }

    /**
     * Die Fenster vom letzten Mal wieder oeffnen (beim Betreten). Gibt das
     * Hauptfenster vom letzten Mal zurueck (oder null).
     */
    restoreSession() {
      const data = readJson(SESSION_KEY, null);
      if (!isObj(data)) return null;
      const area = this.areaRect();
      const geo = (one, win) => {
        win.x = num(one.x, area.x + 60);
        win.y = num(one.y, area.y + 30);
        if (num(one.w, 0) >= 360) win.w = one.w;
        if (num(one.h, 0) >= 240) win.h = one.h;
        win.max = one.max === true;
        win.snap = one.snap === "left" || one.snap === "right" ? one.snap : "";
        win.min = one.min === true;
      };
      const order = [];
      const multi = this.cfg.multi;
      (Array.isArray(data.wins) ? data.wins : []).slice(0, SESSION_MAX).forEach((one) => {
        if (!isObj(one) || typeof one.path !== "string") return;
        if (one.kind === "tool" && TOOL_ID.test(one.path)) {
          const id = one.path.slice(5);
          if (this.wins.some((win) => win.kind === "tool" && win.tool === id)) return;
          const [, , w, h] = TOOL_LOOK[id];
          const win = { id: `t${id}`, kind: "tool", tool: id, path: one.path, min: false, max: false, snap: "", x: 0, y: 0, w, h, z: 0 };
          geo(one, win);
          this.wins.push(win);
          order.push([num(one.z, 0), win]);
        } else if (one.kind === "tool" && FOLDER_ID.test(one.path)) {
          const id = one.path.slice(7);
          if (!this.folderById(id) || this.wins.some((win) => win.folder === id)) return;
          const win = { id: `fo${id}`, kind: "tool", tool: "folder", folder: id, path: one.path, min: false, max: false, snap: "", x: 0, y: 0, w: FOLDER_SIZE[0], h: FOLDER_SIZE[1], z: 0 };
          geo(one, win);
          this.wins.push(win);
          order.push([num(one.z, 0), win]);
        } else if (one.kind === "tool" && CAMERA_WIN.test(one.path)) {
          const id = CAMERA_WIN.exec(one.path)[1];
          if (this.wins.some((win) => win.camera === id)) return;
          const win = { id: `ca${uid()}`, kind: "tool", tool: "camera", camera: id, path: one.path, min: false, max: false, snap: "", x: 0, y: 0, w: CAMERA_SIZE[0], h: CAMERA_SIZE[1], z: 0 };
          geo(one, win);
          this.wins.push(win);
          order.push([num(one.z, 0), win]);
        } else if (one.kind === "frame" && multi && LINK_PATH.test(one.path)) {
          const win = { id: `f${uid()}`, kind: "frame", path: one.path, min: false, max: false, snap: "", x: 0, y: 0, w: Math.round(Math.min(1100, area.w * 0.62)), h: Math.round(Math.min(780, area.h * 0.72)), z: 0 };
          geo(one, win);
          this.wins.push(win);
          order.push([num(one.z, 0), win]);
        }
      });
      let main = null;
      if (isObj(data.main) && typeof data.main.path === "string" && LINK_PATH.test(data.main.path)) {
        main = data.main;
        const win = this.mainWin;
        if (num(main.w, 0) >= 360) {
          win.x = num(main.x, win.x);
          win.y = num(main.y, win.y);
          win.w = main.w;
          win.h = num(main.h, 0) >= 240 ? main.h : win.h;
        }
        win.max = main.max === true;
        win.snap = main.snap === "left" || main.snap === "right" ? main.snap : "";
        order.push([num(main.z, 0), win]);
      }
      // Gleiche Reihenfolge uebereinander wie beim Verlassen
      order.sort((a, b) => a[0] - b[0]).forEach(([, win]) => this.focus(win));
      if (this.wins.length) {
        this.renderWindows();
        this.renderTaskbar();
      }
      return main;
    }

    buildWindow(win) {
      const node = document.createElement("section");
      node.className = "win";
      node.dataset.id = win.id;
      node.setAttribute("role", "dialog");
      node.innerHTML = `
        <div class="win-bar">
          <span class="ico tile"></span><span class="ttl"></span>
          <button data-act="min" title="${esc(this.t.minimize)}" aria-label="${esc(this.t.minimize)}">${ICONS.min}</button>
          <button data-act="max">${ICONS.max}</button>
          <button class="x" data-act="close" title="${esc(this.t.close)}" aria-label="${esc(this.t.close)}">${ICONS.close}</button>
        </div>
        <div class="win-body${win.kind === "tool" ? " tool" : ""}">${win.kind === "frame" ? '<div class="win-load">…</div>' : ""}</div>
        ${["n", "s", "e", "w", "ne", "nw", "se", "sw"].map((e) => `<div class="rs" data-e="${e}"></div>`).join("")}`;
      if (win.kind === "frame") {
        const frame = document.createElement("iframe");
        frame.setAttribute("data-hsd-frame", "");
        frame.setAttribute("allow", "clipboard-read; clipboard-write; fullscreen");
        this.lendTokens(frame);
        frame.src = win.path;
        frame.addEventListener("load", () => this.frameLoaded(win, frame));
        node.querySelector(".win-body").appendChild(frame);
        win.frame = frame;
      }
      if (win.kind === "tool") {
        this.buildTool(win, node.querySelector(".win-body"));
      }
      return node;
    }

    /** Die echte Seite auf die Flaeche des Hauptfensters legen. */
    placeMain(win, r) {
      const main = this.main;
      if (!main) return;
      if (win.min) {
        main.setAttribute("data-hsd", "hidden");
        return;
      }
      main.setAttribute("data-hsd", "open");
      main.style.setProperty("--hsd-x", `${r.x}px`);
      main.style.setProperty("--hsd-y", `${r.y + BAR_H}px`);
      main.style.setProperty("--hsd-w", `${r.w}px`);
      main.style.setProperty("--hsd-h", `${Math.max(0, r.h - BAR_H)}px`);
      main.style.setProperty("--hsd-z", String((win.z || 20) + 1));
      main.style.setProperty("--hsd-r", win.max || win.snap ? "0px" : "10px");
    }

    openFrame(path, app) {
      const last = readJson(WIN_KEY, {});
      const base = isObj(last) && isObj(last.frame) ? last.frame : null;
      const area = this.areaRect();
      const count = this.wins.length;
      const w = base && num(base.w, 0) >= 360 ? base.w : Math.round(Math.min(1100, area.w * 0.62));
      const h = base && num(base.h, 0) >= 260 ? base.h : Math.round(Math.min(780, area.h * 0.72));
      const win = {
        id: `f${uid()}`,
        kind: "frame",
        path,
        min: false,
        max: false,
        snap: "",
        x: area.x + 60 + ((count * 34) % 240),
        y: area.y + 30 + ((count * 34) % 200),
        w,
        h,
        z: 0,
      };
      this.wins.push(win);
      this.focus(win);
      this.renderWindows();
      this.renderTaskbar();
      return app;
    }

    /**
     * Home Assistant im Fenster: ohne Seitenleiste, Titel und Fokus folgen
     * der Seite darin. Gleicher Ursprung - der Desktop kommt an alles heran.
     */
    frameLoaded(win, frame) {
      const node = frame.closest(".win");
      const loader = node && node.querySelector(".win-load");
      let tries = 0;
      const style = () => {
        tries += 1;
        try {
          const doc = frame.contentDocument;
          const ha = doc && doc.querySelector("home-assistant");
          const main = ha && ha.shadowRoot && ha.shadowRoot.querySelector("home-assistant-main");
          const drawer = main && main.shadowRoot && main.shadowRoot.querySelector("ha-drawer");
          if (main && main.shadowRoot && !main.shadowRoot.querySelector("style[data-hsd-frame]")) {
            const s = doc.createElement("style");
            s.setAttribute("data-hsd-frame", "");
            s.textContent = FRAME_MAIN_CSS;
            main.shadowRoot.appendChild(s);
          }
          if (drawer && drawer.shadowRoot && !drawer.shadowRoot.querySelector("style[data-hsd-frame]")) {
            const s = doc.createElement("style");
            s.setAttribute("data-hsd-frame", "");
            s.textContent = FRAME_DRAWER_CSS;
            drawer.shadowRoot.appendChild(s);
          }
          if (drawer && drawer.shadowRoot && drawer.shadowRoot.querySelector("style[data-hsd-frame]")) {
            if (loader) loader.remove();
            return;
          }
        } catch (err) {
          return;
        }
        if (tries < 80) window.setTimeout(style, 200);
      };
      style();
      try {
        const cw = frame.contentWindow;
        const follow = () => {
          try {
            const path = cw.location.pathname + cw.location.search;
            if (path !== win.path) {
              win.path = path;
              this.renderWindows();
              this.renderTaskbar();
            }
          } catch (err) {
            /* Seite weg */
          }
        };
        cw.addEventListener("location-changed", follow);
        cw.addEventListener("popstate", follow);
        cw.addEventListener(
          "pointerdown",
          () => {
            this.closePops();
            if (this.focused() !== win) {
              this.focus(win);
              this.renderWindows();
              this.renderTaskbar();
            }
          },
          true
        );
        follow();
      } catch (err) {
        /* fremder Ursprung - kommt nicht vor */
      }
    }

    dropFrame(win) {
      if (win.frame) {
        try {
          win.frame.src = "about:blank";
        } catch (err) {
          /* egal */
        }
        win.frame.remove();
        win.frame = null;
      }
    }

    closeWin(win) {
      // File editor mit ungespeicherten Aenderungen: erst fragen
      if (win.kind === "tool" && win.tool === "editor" && !win.edForce && this.edDirty(win)) {
        const r = this.rectOf(win);
        const t = this.t;
        this.menu(Math.max(8, r.x + r.w - 300), r.y + 40, [
          { cap: t.ed_dirty },
          { label: t.ed_discard, icon: "mdi:close-box-outline", run: () => {
            win.edForce = true;
            this.closeWin(win);
          } },
          { label: t.card_cancel, icon: "mdi:pencil-outline", run: () => {} },
        ]);
        return;
      }
      // 1.6.5: Bild in PixelFlop noch nicht gespeichert: erst fragen
      if (win.appDirty && !win.edForce) {
        const r = this.rectOf(win);
        const t = this.t;
        win.min = false;
        this.focus(win);
        this.renderWindows();
        this.menu(Math.max(8, r.x + r.w - 300), r.y + 40, [
          { cap: t.px_dirty },
          { label: t.px_discard, icon: "mdi:close-box-outline", run: () => {
            win.edForce = true;
            this.closeWin(win);
          } },
          { label: t.card_cancel, icon: "mdi:pencil-outline", run: () => {} },
        ]);
        return;
      }
      if (win.kind === "main") {
        this.saveGeometry(win);
        this.radio.takeOver(win);
        this.radioNote();
        win.open = false;
        this.navigate("/config/dashboard");
        return;
      }
      if (win.kind === "tool") {
        this.saveGeometry(win);
        if (win.tool === "notes") this.flushNote(win);
        if (win.shotUrl) URL.revokeObjectURL(win.shotUrl);
        if (win.drawResize) win.drawResize.disconnect();
        if (win.ex) this.exThumbsDrop(win);
        if (win.gmFrame) {
          window.removeEventListener("blur", win.gmBlur);
          win.gmFrame.src = "about:blank";
          win.gmFrame = null;
        }
        if (win.ytEls) this.ytClose(win);
        if (win.camera) this.cameraStop(win);
        if (win.appStop) win.appStop();
        if (win.edFrame) {
          try {
            win.edFrame.src = "about:blank";
          } catch (err) {
            /* egal */
          }
          win.edFrame = null;
        }
      }
      // 1.6.5: Radio im Fenster spielt weiter; das Fenster bleibt unsichtbar
      // stehen, bis der Ton des Desktops da ist
      const node = win.kind === "frame" ? this.el.wins.querySelector(`.win[data-id="${win.id}"]`) : null;
      const later =
        node &&
        this.radio.takeOver(win, () => {
          this.dropFrame(win);
          node.remove();
        });
      if (later) {
        node.setAttribute("data-leaving", "");
        node.hidden = true;
      } else {
        this.dropFrame(win);
      }
      if (node) this.radioNote();
      this.wins = this.wins.filter((one) => one !== win);
      this.renderWindows();
      this.renderTaskbar();
    }

    minimizeWin(win) {
      win.min = true;
      this.renderWindows();
      this.renderTaskbar();
    }

    toggleMax(win) {
      if (win.max || win.snap) {
        win.max = false;
        win.snap = "";
      } else {
        win.max = true;
      }
      this.focus(win);
      this.saveGeometry(win);
      this.renderWindows();
    }

    winById(id) {
      return id === "main" ? this.mainWin : this.wins.find((one) => one.id === id);
    }

    /* ---------------------------------------------- Ziehen, Groesse */

    startDrag(event, win, node, edge) {
      if (event.button !== undefined && event.button !== 0) return;
      event.preventDefault();
      this.closePops();
      this.focus(win);
      const area = this.areaRect();
      const start = { x: event.clientX, y: event.clientY };
      let rect = this.rectOf(win);
      const wasDocked = !edge && (win.max || win.snap);
      let moved = false;
      let snap = "";
      this.el.shield.hidden = false;
      this.el.shield.style.cursor = edge ? getComputedStyle(event.target).cursor : "grabbing";
      if (this.main) this.main.setAttribute("data-hsd-drag", "");
      const target = event.target;
      try {
        target.setPointerCapture(event.pointerId);
      } catch (err) {
        /* egal */
      }
      const move = (ev) => {
        const dx = ev.clientX - start.x;
        const dy = ev.clientY - start.y;
        if (!moved && Math.abs(dx) + Math.abs(dy) < 4) return;
        if (!moved && wasDocked) {
          // Angedockt/maximiert: beim Ziehen wieder in alter Groesse, unter dem Zeiger
          const ratio = (start.x - rect.x) / rect.w;
          win.max = false;
          win.snap = "";
          const free = this.rectOf(win);
          win.x = ev.clientX - free.w * ratio;
          win.y = Math.max(area.y, ev.clientY - BAR_H / 2);
          rect = { x: win.x, y: win.y, w: free.w, h: free.h };
          start.x = ev.clientX;
          start.y = ev.clientY;
        }
        moved = true;
        if (!edge) {
          win.x = rect.x + (ev.clientX - start.x);
          win.y = Math.max(area.y, rect.y + (ev.clientY - start.y));
          snap = "";
          if (ev.clientY <= area.y + 2) snap = "max";
          else if (ev.clientX <= area.x + 2) snap = "left";
          else if (ev.clientX >= area.x + area.w - 3) snap = "right";
          this.showSnap(snap, area);
        } else {
          let { x, y, w, h } = rect;
          if (edge.indexOf("e") >= 0) w = rect.w + dx;
          if (edge.indexOf("s") >= 0) h = rect.h + dy;
          if (edge.indexOf("w") >= 0) {
            w = rect.w - dx;
            x = rect.x + dx;
          }
          if (edge.indexOf("n") >= 0) {
            h = rect.h - dy;
            y = rect.y + dy;
          }
          if (w < 360) {
            if (edge.indexOf("w") >= 0) x -= 360 - w;
            w = 360;
          }
          if (h < 240) {
            if (edge.indexOf("n") >= 0) y -= 240 - h;
            h = 240;
          }
          if (y < area.y) {
            h -= area.y - y;
            y = area.y;
          }
          Object.assign(win, { x, y, w, h });
        }
        this.renderWindows();
      };
      // Ende des Ziehens - auf jedem Weg genau einmal. Geht die Zeiger-
      // Bindung verloren (Fenster neu gezeichnet, Maus ausserhalb des
      // Browsers losgelassen), landen die Ereignisse auf der Abdeckung:
      // auch dort endet das Ziehen, spaetestens bei der naechsten Bewegung
      // ohne gedrueckte Taste. So bleibt der Desktop nie blockiert.
      const shield = this.el.shield;
      let ended = false;
      const onShieldMove = (ev) => {
        if (ev.buttons === 0) up();
        else move(ev);
      };
      const up = () => {
        if (ended) return;
        ended = true;
        target.removeEventListener("pointermove", move);
        target.removeEventListener("pointerup", up);
        target.removeEventListener("pointercancel", up);
        target.removeEventListener("lostpointercapture", lost);
        shield.removeEventListener("pointermove", onShieldMove);
        shield.removeEventListener("pointerup", up);
        shield.removeEventListener("pointerdown", up);
        window.removeEventListener("pointerup", up, true);
        window.removeEventListener("blur", up);
        this.dragEnd = null;
        shield.hidden = true;
        if (this.main) this.main.removeAttribute("data-hsd-drag");
        this.showSnap("", area);
        try {
          if (snap === "max") win.max = true;
          else if (snap) win.snap = snap;
          if (moved) this.saveGeometry(win);
        } finally {
          this.renderWindows();
          this.renderTaskbar();
        }
      };
      // Bindung verloren: weiter ueber die Abdeckung, die Taste entscheidet
      const lost = () => {
        window.setTimeout(() => {
          if (!ended && !shield.matches(":hover")) up();
        }, 400);
      };
      this.dragEnd = up;
      target.addEventListener("pointermove", move);
      target.addEventListener("pointerup", up);
      target.addEventListener("pointercancel", up);
      target.addEventListener("lostpointercapture", lost);
      shield.addEventListener("pointermove", onShieldMove);
      shield.addEventListener("pointerup", up);
      shield.addEventListener("pointerdown", up);
      window.addEventListener("pointerup", up, true);
      window.addEventListener("blur", up);
      this.renderWindows();
      this.renderTaskbar();
    }

    showSnap(kind, area) {
      const el = this.el.snap;
      if (!kind) {
        el.hidden = true;
        return;
      }
      const half = Math.round(area.w / 2);
      const r = kind === "max" ? [area.x, area.y, area.w, area.h] : kind === "left" ? [area.x, area.y, half, area.h] : [area.x + half, area.y, area.w - half, area.h];
      Object.assign(el.style, { left: `${r[0] + 6}px`, top: `${r[1] + 6}px`, width: `${r[2] - 12}px`, height: `${r[3] - 12}px` });
      el.hidden = false;
    }

    /** Ein Widget verschieben; die Lage wird in Home Assistant gespeichert. */
    dragWidget(event, node) {
      if (event.button !== undefined && event.button !== 0) return;
      event.preventDefault();
      this.closePops();
      const id = node.dataset.id;
      const w = this.cfg.widgets.find((one) => one.id === id);
      if (!w) return;
      const area = this.el.area.getBoundingClientRect();
      const start = { x: event.clientX, y: event.clientY, left: node.offsetLeft, top: node.offsetTop };
      // Reihenfolge der anderen: so, wie sie beim Start lagen (kein Springen)
      const keys = {};
      this.el.widgets.querySelectorAll(".wg").forEach((one) => {
        keys[one.dataset.id] = one.offsetTop + one.offsetHeight / 2;
      });
      let moved = false;
      let plan = null;
      const handle = event.target.closest("[data-drag-handle]") || node;
      try {
        handle.setPointerCapture(event.pointerId);
      } catch (err) {
        /* egal */
      }
      const move = (ev) => {
        const dx = ev.clientX - start.x;
        const dy = ev.clientY - start.y;
        if (!moved && Math.abs(dx) + Math.abs(dy) < 4) return;
        if (!moved) {
          moved = true;
          this.wgDragging = true;
          node.setAttribute("data-drag", "");
          this.el.widgets.setAttribute("data-dragging", "");
        }
        const left = clamp(start.left + dx, 0, Math.max(0, area.width - node.offsetWidth));
        const top = clamp(start.top + dy, 0, Math.max(0, area.height - 40));
        node.style.left = `${Math.round(left)}px`;
        node.style.top = `${Math.round(top)}px`;
        // Wo es landen wuerde: Platzhalter zeigen, die anderen ruecken
        plan = { id, left: this.snapWidgetLeft(left, w.w, id), key: top + node.offsetHeight / 2, keys };
        this.layoutWidgets(plan);
      };
      const up = () => {
        handle.removeEventListener("pointermove", move);
        handle.removeEventListener("pointerup", up);
        handle.removeEventListener("pointercancel", up);
        this.wgDragging = false;
        node.removeAttribute("data-drag");
        this.el.widgets.removeAttribute("data-dragging");
        const slot = this.el.widgets.querySelector(".wg-slot");
        if (slot) slot.hidden = true;
        if (!moved || !plan) {
          this.layoutWidgets();
          return;
        }
        // Neue Reihenfolge und Spalte festhalten (y = Lage im Raster)
        const placed = this.computeWidgetLayout(plan);
        const width = area.width || 1;
        const height = area.height || 1;
        const at = {};
        placed.forEach((one) => {
          at[one.id] = one;
        });
        node.style.left = `${at[id].left}px`;
        node.style.top = `${at[id].top}px`;
        this.changeWidgets((list) =>
          list.map((one) => {
            const pos = at[one.id];
            if (!pos) return one;
            const next = { y: +clamp(pos.top / height, 0, 1).toFixed(4) };
            if (one.id === id) next.x = +clamp(pos.left / width, 0, 1).toFixed(4);
            return Object.assign({}, one, next);
          })
        );
      };
      handle.addEventListener("pointermove", move);
      handle.addEventListener("pointerup", up);
      handle.addEventListener("pointercancel", up);
    }

    /** Widget ein- oder ausklappen. */
    toggleWidget(id) {
      this.changeWidgets((list) => list.map((one) => (one.id === id ? Object.assign({}, one, { collapsed: !one.collapsed }) : one)));
    }

    /** Ein Symbol auf eine andere Zelle ziehen (belegt: die beiden tauschen). */
    dragIcon(event, node) {
      if (event.button !== undefined && event.button !== 0) return;
      const path = node.dataset.path;
      const start = { x: event.clientX, y: event.clientY, left: node.offsetLeft, top: node.offsetTop };
      const { rows, cols } = this.iconCells();
      let moved = false;
      let cell = null;
      let drop = null;
      let into = null;
      try {
        node.setPointerCapture(event.pointerId);
      } catch (err) {
        /* egal */
      }
      const move = (ev) => {
        const dx = ev.clientX - start.x;
        const dy = ev.clientY - start.y;
        if (!moved && Math.abs(dx) + Math.abs(dy) < 6) return;
        if (!moved) {
          moved = true;
          window.clearTimeout(this.pressTimer);
          node.setAttribute("data-drag", "");
          drop = document.createElement("div");
          drop.className = "drop";
          this.el.icons.appendChild(drop);
        }
        const left = start.left + dx;
        const top = start.top + dy;
        node.style.left = `${left}px`;
        node.style.top = `${top}px`;
        cell = [clamp(Math.round((left - 12) / CELL_W), 0, cols - 1), clamp(Math.round((top - 12) / CELL_H), 0, rows - 1)];
        drop.style.left = `${12 + cell[0] * CELL_W}px`;
        drop.style.top = `${12 + cell[1] * CELL_H}px`;
        // 1.6.4: Programm auf einen Ordner ziehen = hineinlegen
        const over = Object.keys(this.cells || {}).find((key) => key !== path && this.cells[key][0] === cell[0] && this.cells[key][1] === cell[1]);
        into = over && FOLDER_ID.test(over) && !FOLDER_ID.test(path) ? over : null;
        this.el.icons.querySelectorAll(".icon[data-into]").forEach((n) => n.removeAttribute("data-into"));
        if (into) {
          const target = this.el.icons.querySelector(`.icon[data-path="${into}"]`);
          if (target) target.setAttribute("data-into", "");
        }
        drop.toggleAttribute("data-into", !!into);
      };
      const up = () => {
        node.removeEventListener("pointermove", move);
        node.removeEventListener("pointerup", up);
        node.removeEventListener("pointercancel", up);
        if (!moved) return;
        this.suppressClick = Date.now();
        node.removeAttribute("data-drag");
        if (drop) drop.remove();
        this.el.icons.querySelectorAll(".icon[data-into]").forEach((n) => n.removeAttribute("data-into"));
        if (into) {
          this.el.icons.__html = "";
          this.putInFolder(path, into.slice(7));
          return;
        }
        const grid = {};
        Object.keys(this.cells || {}).forEach((key) => {
          grid[key] = this.cells[key].slice();
        });
        const from = grid[path];
        const other = Object.keys(grid).find((key) => key !== path && grid[key][0] === cell[0] && grid[key][1] === cell[1]);
        if (other && from) grid[other] = from;
        grid[path] = cell;
        this.el.icons.__html = "";
        this.save({ desktop_icon_grid: grid });
      };
      node.addEventListener("pointermove", move);
      node.addEventListener("pointerup", up);
      node.addEventListener("pointercancel", up);
    }

    /** Angeheftete Programme in der Taskleiste umsortieren. */
    dragTask(event, node, index) {
      if (event.button !== undefined && event.button !== 0) return;
      const start = event.clientX;
      const pinnedCount = (this.tbItems || []).filter((one) => one.pinned).length;
      const buttons = [...this.el.apps.querySelectorAll("[data-tb]")].slice(0, pinnedCount);
      const centers = buttons.map((one) => {
        const r = one.getBoundingClientRect();
        return r.left + r.width / 2;
      });
      let moved = false;
      let target = index;
      let mark = null;
      try {
        node.setPointerCapture(event.pointerId);
      } catch (err) {
        /* egal */
      }
      const move = (ev) => {
        const dx = ev.clientX - start;
        if (!moved && Math.abs(dx) < 6) return;
        if (!moved) {
          moved = true;
          window.clearTimeout(this.pressTimer);
          node.setAttribute("data-drag", "");
          mark = document.createElement("span");
          mark.className = "tb-mark";
          this.el.apps.appendChild(mark);
        }
        node.style.transform = `translateX(${dx}px)`;
        const x = ev.clientX;
        target = centers.filter((c) => c < x).length;
        // Ziel als Position nach dem Entfernen des gezogenen Programms
        const edgeIndex = clamp(target, 0, buttons.length);
        const box = this.el.apps.getBoundingClientRect();
        const ref = edgeIndex < buttons.length ? buttons[edgeIndex].getBoundingClientRect().left - 3 : buttons[buttons.length - 1].getBoundingClientRect().right + 1;
        mark.style.left = `${ref - box.left}px`;
      };
      const up = () => {
        node.removeEventListener("pointermove", move);
        node.removeEventListener("pointerup", up);
        node.removeEventListener("pointercancel", up);
        if (!moved) return;
        this.suppressClick = Date.now();
        node.style.transform = "";
        node.removeAttribute("data-drag");
        if (mark) mark.remove();
        let to = target > index ? target - 1 : target;
        to = clamp(to, 0, pinnedCount - 1);
        this.el.apps.__html = "";
        if (to === index) {
          this.renderTaskbar();
          return;
        }
        this.changeList("desktop_pinned", (list) => {
          const [one] = list.splice(index, 1);
          list.splice(to, 0, one);
          return list;
        });
      };
      node.addEventListener("pointermove", move);
      node.addEventListener("pointerup", up);
      node.addEventListener("pointercancel", up);
    }

    /* ------------------------------------------------------ Tools */

    /** Ein Tool oeffnen - jedes gibt es einmal. */
    openTool(id) {
      if (TOOLS.indexOf(id) < 0) return;
      const existing = this.wins.find((win) => win.kind === "tool" && win.tool === id);
      if (existing) {
        existing.min = false;
        this.focus(existing);
        this.renderWindows();
        this.renderTaskbar();
        return;
      }
      const saved = readJson(WIN_KEY, {});
      const geo = isObj(saved) && isObj(saved[`tool:${id}`]) ? saved[`tool:${id}`] : null;
      const area = this.areaRect();
      const [, , w, h] = TOOL_LOOK[id];
      const win = {
        id: `t${id}`,
        kind: "tool",
        tool: id,
        path: `tool:${id}`,
        min: false,
        max: geo ? geo.max === true : false,
        snap: "",
        x: geo ? num(geo.x, 0) : area.x + Math.round((area.w - w) / 2),
        y: geo ? num(geo.y, 0) : area.y + Math.round((area.h - h) / 3),
        w: geo && num(geo.w, 0) >= 360 ? geo.w : w,
        h: geo && num(geo.h, 0) >= 240 ? geo.h : h,
        z: 0,
      };
      this.wins.push(win);
      this.focus(win);
      this.renderWindows();
      this.renderTaskbar();
    }

    buildTool(win, body) {
      if (win.tool === "calculator") this.buildCalc(win, body);
      else if (win.tool === "notes") this.buildNotes(win, body);
      else if (win.tool === "screenshot") this.buildShot(win, body);
      else if (win.tool === "draw") this.buildDraw(win, body);
      else if (win.tool === "folder") this.buildFolder(win, body);
      else if (win.tool === "explorer") this.buildExplorer(win, body);
      else if (win.tool === "editor") this.buildEditor(win, body);
      else if (win.tool === "games") this.buildGames(win, body);
      else if (win.tool === "youtube") this.buildYouTube(win, body);
      else if (win.tool === "camera") this.buildCamera(win, body);
      else if (win.tool === "pixelflop") this.buildPixelFlop(win, body);
    }

    /* --- Ordner (1.6.4) */

    /** Ein Ordner des Desktops (oder null). */
    folderById(id) {
      return this.cfg.folders.find((one) => one.id === id) || null;
    }

    /** Den Ordner als Programm (Symbol, Name, Farbe). */
    folderApp(path) {
      const id = String(path).slice(7);
      const folder = this.folderById(id);
      if (!folder) return null;
      return { path, name: folder.name || this.t.folder_default, icon: folder.icon || "mdi:folder", color: folder.color || FOLDER_COLOR, folder: id };
    }

    /** Ordner aendern (Liste kopieren, aendern, speichern). */
    changeFolders(change, extra) {
      const folders = change(this.cfg.folders.map((one) => Object.assign({}, one, { items: one.items.slice() })));
      this.save(Object.assign({ desktop_folders: folders }, extra || {}));
    }

    /** Neuer Ordner - auf dem Desktop an der Stelle des Rechtsklicks. */
    newFolder(cell) {
      const t = this.t;
      if (this.cfg.folders.length >= FOLDERS_MAX) {
        this.toast(t.folder_full_list);
        return;
      }
      const id = uid();
      const path = `folder:${id}`;
      const extra = {};
      if (this.cfg.icons.length < ICONS_MAX) {
        extra.desktop_icons = this.cfg.icons.concat([path]);
        if (cell && !Object.keys(this.cells || {}).some((key) => this.cells[key][0] === cell[0] && this.cells[key][1] === cell[1])) {
          extra.desktop_icon_grid = Object.assign({}, this.cfg.grid, { [path]: cell });
        }
      }
      this.changeFolders((list) => list.concat([{ id, name: t.folder_default, icon: "mdi:folder", color: "", items: [] }]), extra);
      this.openApp(path);
      // Gleich umbenennen
      window.setTimeout(() => {
        const input = this.el.wins.querySelector(`.win[data-id="fo${id}"] [data-fo-name]`);
        if (input && !this.lastTouch) {
          input.focus();
          input.select();
        }
      }, 120);
    }

    /** Ein Programm in einen Ordner legen (vom Desktop: dort weg). */
    putInFolder(raw, id) {
      const folder = this.folderById(id);
      if (!folder || FOLDER_ID.test(raw) || !isProgram(raw)) return;
      // Ein Programm nur einmal (Unterseiten zaehlen zu ihrem Programm)
      const known = this.appFor(raw);
      const path = known && isProgram(known.path) && !FOLDER_ID.test(known.path) ? known.path : raw;
      if (path !== raw && this.cfg.icons.indexOf(raw) >= 0) {
        // vom Desktop gezogen: dort unter dem alten Pfad entfernen
        this.save({ desktop_icons: this.cfg.icons.filter((one) => one !== raw) });
      }
      if (folder.items.indexOf(path) < 0 && folder.items.length >= FOLDER_ITEMS_MAX) {
        this.toast(this.t.folder_full);
        return;
      }
      const extra = {};
      if (this.cfg.icons.indexOf(path) >= 0) {
        extra.desktop_icons = this.cfg.icons.filter((one) => one !== path);
        const grid = Object.assign({}, this.cfg.grid);
        delete grid[path];
        extra.desktop_icon_grid = grid;
      }
      this.el.icons.__html = "";
      this.changeFolders((list) => list.map((one) => (one.id === id && one.items.indexOf(path) < 0 ? Object.assign(one, { items: one.items.concat([path]) }) : one)), extra);
    }

    /** Ein Programm aus dem Ordner nehmen (auf Wunsch auf den Desktop, an cell). */
    takeFromFolder(path, id, toDesktop, cell) {
      const extra = {};
      if (toDesktop && this.cfg.icons.indexOf(path) < 0 && this.cfg.icons.length < ICONS_MAX) {
        extra.desktop_icons = this.cfg.icons.concat([path]);
        if (cell) extra.desktop_icon_grid = Object.assign({}, this.cfg.grid, { [path]: cell });
      }
      this.el.icons.__html = "";
      this.changeFolders((list) => list.map((one) => (one.id === id ? Object.assign(one, { items: one.items.filter((p) => p !== path) }) : one)), extra);
    }

    /** Ordner loeschen: Programme zurueck auf den Desktop, Dateien nach Medien › ha-style-hub. */
    async deleteFolder(id) {
      const t = this.t;
      const folder = this.folderById(id);
      if (!folder) return;
      const path = `folder:${id}`;
      const win = this.wins.find((one) => one.folder === id);
      if (win) this.closeWin(win);
      try {
        await this.hass.callWS({ type: "ha_style_hub/folder_release", folder_id: id });
      } catch (err) {
        /* keine Dateien oder kein Medienordner */
      }
      const icons = this.cfg.icons.filter((one) => one !== path);
      folder.items.forEach((one) => {
        if (icons.indexOf(one) < 0 && icons.length < ICONS_MAX) icons.push(one);
      });
      const grid = Object.assign({}, this.cfg.grid);
      delete grid[path];
      const colors = Object.assign({}, this.cfg.colors);
      delete colors[path];
      this.el.icons.__html = "";
      this.changeFolders((list) => list.filter((one) => one.id !== id), {
        desktop_icons: icons,
        desktop_icon_grid: grid,
        desktop_icon_colors: colors,
        desktop_pinned: this.cfg.pinned.filter((one) => one !== path),
      });
      this.toast(t.folder_deleted);
    }

    /** Ein Ordnerfenster oeffnen - jeden Ordner gibt es einmal. */
    openFolder(id) {
      if (!this.folderById(id)) return;
      const path = `folder:${id}`;
      const existing = this.wins.find((win) => win.folder === id);
      if (existing) {
        existing.min = false;
        this.focus(existing);
        this.renderWindows();
        this.renderTaskbar();
        return;
      }
      const saved = readJson(WIN_KEY, {});
      const geo = isObj(saved) && isObj(saved[path]) ? saved[path] : null;
      const area = this.areaRect();
      const [w, h] = FOLDER_SIZE;
      const offset = (this.wins.filter((one) => one.folder).length % 5) * 28;
      const win = {
        id: `fo${id}`,
        kind: "tool",
        tool: "folder",
        folder: id,
        path,
        min: false,
        max: geo ? geo.max === true : false,
        snap: "",
        x: geo ? num(geo.x, 0) : area.x + Math.round((area.w - w) / 2) + offset,
        y: geo ? num(geo.y, 0) : area.y + Math.round((area.h - h) / 3) + offset,
        w: geo && num(geo.w, 0) >= 360 ? geo.w : w,
        h: geo && num(geo.h, 0) >= 240 ? geo.h : h,
        z: 0,
      };
      this.wins.push(win);
      this.focus(win);
      this.renderWindows();
      this.renderTaskbar();
    }

    buildFolder(win, body) {
      const t = this.t;
      const media = this.hass && this.hass.panels && this.hass.panels["media-browser"];
      body.innerHTML = `
        <div class="fo">
          <div class="fo-bar">
            <span class="fo-ico"></span>
            <input class="fo-name" type="text" maxlength="40" data-fo-name aria-label="${esc(t.folder_name)}" />
            <button class="fo-btn" data-fo="look" title="${esc(t.folder_look)}" aria-label="${esc(t.folder_look)}"><ha-icon icon="mdi:palette-outline"></ha-icon></button>
            <span class="fo-sp"></span>
            <button class="fo-txt" data-fo="upload"><ha-icon icon="mdi:upload"></ha-icon><span>${esc(t.folder_upload)}</span></button>
            <button class="fo-txt" data-fo="import"><ha-icon icon="mdi:image-multiple-outline"></ha-icon><span>${esc(t.folder_import)}</span></button>
            ${media ? `<button class="fo-btn" data-fo="media" title="${esc(t.shot_media)}" aria-label="${esc(t.shot_media)}"><ha-icon icon="mdi:folder-image"></ha-icon></button>` : ""}
            <input type="file" multiple data-fo-file hidden />
          </div>
          <div class="fo-look" hidden>
            <div class="fo-icons">${FOLDER_ICONS.map((icon) => `<button class="fo-btn" data-fo-icon="${icon}" aria-label="${icon}"><ha-icon icon="${icon}"></ha-icon></button>`).join("")}</div>
            <div class="fo-colors">${PALETTE.map((c) => `<button class="fo-sw" data-fo-color="${c}" style="--c:${c}" aria-label="${c}"></button>`).join("")}<button class="fo-btn" data-fo-color="" title="${esc(t.icon_color_reset)}" aria-label="${esc(t.icon_color_reset)}"><ha-icon icon="mdi:palette-swatch-outline"></ha-icon></button></div>
          </div>
          <div class="fo-scroll">
            <h4>${esc(t.folder_programs)}</h4>
            <div class="fo-apps" role="list"></div>
            <h4>${esc(t.folder_files)}</h4>
            <div class="fo-files" role="list"></div>
          </div>
          <div class="fo-foot"><span class="fo-status" role="status"></span></div>
          <div class="fo-drop" hidden><ha-icon icon="mdi:tray-arrow-down"></ha-icon><span>${esc(t.folder_drop)}</span></div>
          <div class="fo-pick" hidden><div class="fo-pick-h"><b>${esc(t.folder_import)}</b><button class="fo-btn" data-fo="close-pick" aria-label="${esc(t.card_cancel)}"><ha-icon icon="mdi:close"></ha-icon></button></div><p>${esc(t.folder_import_hint)}</p><div class="fo-pick-grid"></div></div>
        </div>`;
      win.foEls = body;
      this.paintFolder(win);
      this.loadFolderFiles(win);

      const nameInput = body.querySelector("[data-fo-name]");
      const saveName = () => {
        const folder = this.folderById(win.folder);
        const name = nameInput.value.trim().slice(0, 40) || t.folder_default;
        if (folder && folder.name !== name) this.changeFolders((list) => list.map((one) => (one.id === win.folder ? Object.assign(one, { name }) : one)));
      };
      nameInput.addEventListener("change", saveName);
      nameInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") nameInput.blur();
      });
      body.addEventListener("change", (event) => {
        const el = event.target;
        if (el.matches("[data-fo-file]") && el.files && el.files.length) {
          this.uploadToFolder(win.folder, [...el.files], win);
          el.value = "";
        }
      });
      body.addEventListener("click", (event) => {
        const el = event.target.closest && event.target.closest("[data-fo], [data-fo-icon], [data-fo-color], [data-fo-app], [data-fo-file-name], [data-fo-import]");
        if (!el) return;
        if (Date.now() - (this.suppressClick || 0) < 400) return;
        const folder = this.folderById(win.folder);
        if (!folder) return;
        if (el.dataset.foIcon) {
          this.changeFolders((list) => list.map((one) => (one.id === win.folder ? Object.assign(one, { icon: el.dataset.foIcon }) : one)));
        } else if (el.dataset.foColor !== undefined) {
          this.changeFolders((list) => list.map((one) => (one.id === win.folder ? Object.assign(one, { color: el.dataset.foColor }) : one)));
        } else if (el.dataset.foApp) {
          this.openApp(el.dataset.foApp);
        } else if (el.dataset.foFileName) {
          this.openFolderFile(win, el.dataset.foFileName, false);
        } else if (el.dataset.foImport) {
          this.importToFolder(win, el.dataset.foImport);
        } else if (el.dataset.fo === "look") {
          const look = body.querySelector(".fo-look");
          look.hidden = !look.hidden;
          el.setAttribute("aria-pressed", String(!look.hidden));
        } else if (el.dataset.fo === "upload") {
          body.querySelector("[data-fo-file]").click();
        } else if (el.dataset.fo === "import") {
          this.showFolderPick(win, true);
        } else if (el.dataset.fo === "close-pick") {
          this.showFolderPick(win, false);
        } else if (el.dataset.fo === "media") {
          win.shotFolder = win.foFolderMedia || "";
          this.openMediaFolder(win);
        }
      });
      // Rechtsklick auf Programm oder Datei im Ordner
      body.addEventListener("contextmenu", (event) => {
        const el = event.target.closest && event.target.closest("[data-fo-app], [data-fo-file-name]");
        if (!el) return;
        event.preventDefault();
        event.stopPropagation();
        if (el.dataset.foApp) this.folderAppMenu(event.clientX, event.clientY, win, el.dataset.foApp);
        else this.folderFileMenu(event.clientX, event.clientY, win, el.dataset.foFileName);
      });
      // Programme aus dem Ordner ziehen: auf den Desktop oder in einen anderen Ordner
      body.addEventListener("pointerdown", (event) => {
        const el = event.target.closest && event.target.closest("[data-fo-app]");
        if (el && event.button === 0) this.dragFromFolder(event, el, win);
      });
      // Dateien vom Rechner hineinziehen
      let depth = 0;
      const drop = body.querySelector(".fo-drop");
      body.addEventListener("dragenter", (event) => {
        if (!hasFiles(event)) return;
        event.preventDefault();
        depth += 1;
        drop.hidden = false;
      });
      body.addEventListener("dragover", (event) => {
        if (!hasFiles(event)) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = "copy";
      });
      body.addEventListener("dragleave", () => {
        depth = Math.max(0, depth - 1);
        if (!depth) drop.hidden = true;
      });
      body.addEventListener("drop", (event) => {
        if (!hasFiles(event)) return;
        event.preventDefault();
        depth = 0;
        drop.hidden = true;
        this.uploadToFolder(win.folder, [...event.dataTransfer.files], win);
      });
    }

    /** Name, Symbol und Programme des Ordners zeichnen. */
    paintFolder(win) {
      const body = win.foEls;
      if (!body) return;
      const t = this.t;
      const folder = this.folderById(win.folder);
      if (!folder) return;
      const input = body.querySelector("[data-fo-name]");
      if (document.activeElement !== input && this.shadow.activeElement !== input && input.value !== (folder.name || t.folder_default)) input.value = folder.name || t.folder_default;
      const app = this.folderApp(win.path);
      const ico = body.querySelector(".fo-ico");
      const icoHtml = this.tileHtml(app);
      if (ico.__html !== icoHtml) {
        ico.innerHTML = icoHtml;
        ico.__html = icoHtml;
      }
      body.querySelectorAll("[data-fo-icon]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.foIcon === (folder.icon || "mdi:folder"))));
      body.querySelectorAll(".fo-sw").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.foColor === folder.color)));
      const apps = body.querySelector(".fo-apps");
      const html = folder.items.length
        ? folder.items
            .map((path) => {
              const one = this.appOrGuess(path);
              return `<button class="icon fo-app" role="listitem" data-fo-app="${esc(path)}" title="${esc(one.name)}">${this.tileHtml(one)}<span class="lbl">${esc(one.name)}</span></button>`;
            })
            .join("")
        : `<div class="fo-empty">${esc(t.folder_empty_apps)}</div>`;
      if (apps.__html !== html) {
        apps.innerHTML = html;
        apps.__html = html;
        this.paintIcons(apps);
      }
    }

    /** Die Dateien des Ordners laden und zeigen. */
    async loadFolderFiles(win) {
      const body = win.foEls;
      const hass = this.hass;
      if (!body || !hass) return;
      const list = body.querySelector(".fo-files");
      const t = this.t;
      try {
        const result = await hass.callWS({ type: "ha_style_hub/folder_files", folder_id: win.folder });
        win.foFolderMedia = result.folder || "";
        const items = Array.isArray(result.items) ? result.items : [];
        win.foFiles = items;
        if (!items.length) {
          list.innerHTML = `<div class="fo-empty">${esc(t.folder_empty_files)}</div>`;
          return;
        }
        list.innerHTML = items
          .map((one) => {
            const image = IMAGE_FILE.test(one.name);
            return `<button class="fo-file" role="listitem" data-fo-file-name="${esc(one.name)}" title="${esc(one.name)}"><span class="fo-thumb">${image ? `<img alt="" data-media="${esc(one.media_id)}" />` : `<ha-icon icon="${fileIcon(one.name)}"></ha-icon>`}</span><span class="fo-fname">${esc(one.name)}</span><small>${esc(fileSize(one.size))}</small></button>`;
          })
          .join("");
        // Vorschaubilder ueber die Medienquelle (signierte Adresse)
        list.querySelectorAll("img[data-media]").forEach((img) => {
          hass
            .callWS({ type: "media_source/resolve_media", media_content_id: img.dataset.media })
            .then((res) => {
              if (res && typeof res.url === "string" && LINK_PATH.test(res.url.split("?")[0])) img.src = res.url;
            })
            .catch(() => {});
        });
      } catch (err) {
        list.innerHTML = `<div class="fo-empty">${esc(t.folder_files_failed)}</div>`;
      }
    }

    folderStatus(win, text, warn) {
      const el = win && win.foEls && win.foEls.querySelector(".fo-status");
      if (!el) return;
      el.textContent = text || "";
      el.classList.toggle("warn", !!warn);
    }

    /** Dateien in einen Ordner hochladen (nacheinander, mit Fortschritt). */
    async uploadToFolder(id, files, win) {
      const t = this.t;
      const hass = this.hass;
      const target = win || this.wins.find((one) => one.folder === id);
      if (!hass || !files.length) return;
      let done = 0;
      let failed = 0;
      for (const file of files) {
        this.folderStatus(target, t.folder_uploading.replace("{n}", done + 1).replace("{m}", files.length));
        if (!target) this.toast(t.folder_uploading.replace("{n}", done + 1).replace("{m}", files.length));
        try {
          const url = `${FOLDER_FILE_URL}?folder=${encodeURIComponent(id)}&name=${encodeURIComponent(file.name || "file")}`;
          const response = await hass.fetchWithAuth(url, { method: "POST", body: file, headers: { "Content-Type": "application/octet-stream" } });
          if (!response.ok) {
            const result = await response.json().catch(() => ({}));
            throw new Error(result.message || response.status);
          }
        } catch (err) {
          failed += 1;
          this.folderStatus(target, `${t.folder_upload_failed}: ${file.name} (${(err && err.message) || err})`, true);
        }
        done += 1;
      }
      if (!failed) this.folderStatus(target, t.folder_uploaded.replace("{n}", done));
      if (!target) this.toast(failed ? t.folder_upload_failed : t.folder_uploaded.replace("{n}", done));
      if (target) this.loadFolderFiles(target);
    }

    /** Screenshots und Zeichnungen zum Hineinlegen zeigen. */
    async showFolderPick(win, show) {
      const box = win.foEls && win.foEls.querySelector(".fo-pick");
      if (!box) return;
      box.hidden = !show;
      if (!show) return;
      const grid = box.querySelector(".fo-pick-grid");
      const hass = this.hass;
      grid.innerHTML = `<div class="fo-empty">${esc(this.t.draw_loading)}</div>`;
      try {
        const result = await hass.callWS({ type: "ha_style_hub/screenshots", kinds: ["drawing", "screenshot"] });
        const items = Array.isArray(result.items) ? result.items : [];
        if (!items.length) {
          grid.innerHTML = `<div class="fo-empty">${esc(this.t.folder_import_none)}</div>`;
          return;
        }
        grid.innerHTML = items.map((one) => `<button class="sh-thumb" data-fo-import="${esc(one.name)}" title="${esc(one.name)}"><img alt="${esc(one.name)}" data-media="${esc(one.media_id)}" /></button>`).join("");
        grid.querySelectorAll("img[data-media]").forEach((img) => {
          hass
            .callWS({ type: "media_source/resolve_media", media_content_id: img.dataset.media })
            .then((res) => {
              if (res && typeof res.url === "string" && LINK_PATH.test(res.url.split("?")[0])) img.src = res.url;
            })
            .catch(() => {});
        });
      } catch (err) {
        grid.innerHTML = `<div class="fo-empty">${esc(this.t.folder_import_none)}</div>`;
      }
    }

    /** Einen Screenshot / eine Zeichnung in den Ordner legen (verschieben). */
    async importToFolder(win, name) {
      try {
        await this.hass.callWS({ type: "ha_style_hub/folder_import", folder_id: win.folder, name });
        this.folderStatus(win, this.t.folder_imported);
        this.showFolderPick(win, true);
        this.loadFolderFiles(win);
      } catch (err) {
        this.folderStatus(win, `${this.t.folder_upload_failed}: ${(err && err.message) || err}`, true);
      }
    }

    /** Eine Datei oeffnen (neuer Tab) oder herunterladen. */
    async openFolderFile(win, name, download) {
      const one = (win.foFiles || []).find((f) => f.name === name);
      if (!one) return;
      try {
        const res = await this.hass.callWS({ type: "media_source/resolve_media", media_content_id: one.media_id });
        const url = res && typeof res.url === "string" ? res.url : "";
        if (!url || !LINK_PATH.test(url.split("?")[0])) return;
        if (download || !VIEW_FILE.test(name)) {
          const a = document.createElement("a");
          a.href = url;
          a.download = name;
          document.body.appendChild(a);
          a.click();
          a.remove();
        } else {
          window.open(url, "_blank", "noopener");
        }
      } catch (err) {
        this.folderStatus(win, `${this.t.folder_files_failed}: ${(err && err.message) || err}`, true);
      }
    }

    folderAppMenu(x, y, win, path) {
      const t = this.t;
      this.menu(x, y, [
        { label: t.open, icon: "mdi:open-in-app", run: () => this.openApp(path) },
        "-",
        { label: t.folder_to_desktop, icon: "mdi:monitor-shimmer", run: () => this.takeFromFolder(path, win.folder, true), disabled: this.cfg.icons.indexOf(path) < 0 && this.cfg.icons.length >= ICONS_MAX },
        { label: t.folder_remove, icon: "mdi:folder-remove-outline", run: () => this.takeFromFolder(path, win.folder, false) },
      ]);
    }

    folderFileMenu(x, y, win, name) {
      const t = this.t;
      this.menu(x, y, [
        { label: t.open, icon: "mdi:open-in-new", run: () => this.openFolderFile(win, name, false) },
        { label: t.shot_download, icon: "mdi:download", run: () => this.openFolderFile(win, name, true) },
        "-",
        {
          label: t.file_delete,
          icon: "mdi:delete-outline",
          // Endgueltig - daher noch einmal nachfragen
          run: () =>
            window.setTimeout(
              () =>
                this.menu(x, y, [
                  { cap: name },
                  {
                    label: t.file_delete_confirm,
                    icon: "mdi:delete-forever-outline",
                    run: async () => {
                      try {
                        await this.hass.callWS({ type: "ha_style_hub/folder_file_delete", folder_id: win.folder, name });
                        this.loadFolderFiles(win);
                      } catch (err) {
                        this.folderStatus(win, `${t.folder_files_failed}: ${(err && err.message) || err}`, true);
                      }
                    },
                  },
                  { label: t.card_cancel, icon: "mdi:close", run: () => {} },
                ]),
              0
            ),
        },
      ]);
    }

    /** Ein Programm aus dem Ordnerfenster ziehen (Desktop, anderer Ordner). */
    dragFromFolder(event, el, win) {
      const path = el.dataset.foApp;
      const start = { x: event.clientX, y: event.clientY };
      let ghost = null;
      let target = null;
      const move = (ev) => {
        if (!ghost) {
          if (Math.abs(ev.clientX - start.x) + Math.abs(ev.clientY - start.y) < 8) return;
          ghost = document.createElement("div");
          ghost.className = "fo-ghost";
          ghost.innerHTML = el.innerHTML;
          this.el.dk.appendChild(ghost);
          this.paintIcons(ghost);
        }
        ghost.style.left = `${ev.clientX - 40}px`;
        ghost.style.top = `${ev.clientY - 30}px`;
        target = this.dropTargetAt(ev.clientX, ev.clientY, win);
        this.el.icons.querySelectorAll(".icon[data-into]").forEach((n) => n.removeAttribute("data-into"));
        if (target && target.folder && target.node) target.node.setAttribute("data-into", "");
      };
      const up = () => {
        window.removeEventListener("pointermove", move, true);
        window.removeEventListener("pointerup", up, true);
        window.removeEventListener("pointercancel", up, true);
        this.el.icons.querySelectorAll(".icon[data-into]").forEach((n) => n.removeAttribute("data-into"));
        if (!ghost) return;
        ghost.remove();
        this.suppressClick = Date.now();
        if (!target) return;
        if (target.folder && target.folder !== win.folder) {
          this.takeFromFolder(path, win.folder, false);
          window.setTimeout(() => this.putInFolder(path, target.folder), 0);
        } else if (target.desktop) {
          this.takeFromFolder(path, win.folder, true, target.cell);
        }
      };
      window.addEventListener("pointermove", move, true);
      window.addEventListener("pointerup", up, true);
      window.addEventListener("pointercancel", up, true);
    }

    /**
     * Was unter dem Zeiger liegt: ein Ordner-Symbol auf dem Desktop, eine
     * freie Stelle des Desktops (mit Zelle) oder nichts (ein Fenster).
     */
    dropTargetAt(x, y, fromWin) {
      const hit = this.shadow.elementsFromPoint ? this.shadow.elementsFromPoint(x, y) : [];
      const winNode = hit.find((n) => n.classList && n.classList.contains("win"));
      if (winNode) {
        const win = this.wins.find((one) => one.id === winNode.dataset.id);
        if (win && win.folder && win !== fromWin) return { folder: win.folder };
        return null;
      }
      const icon = hit.find((n) => n.classList && n.classList.contains("icon") && n.dataset.path);
      if (icon && FOLDER_ID.test(icon.dataset.path)) return { folder: icon.dataset.path.slice(7), node: icon };
      const area = this.el.icons.getBoundingClientRect();
      if (x < area.left || y < area.top || x > area.right || y > area.bottom) return null;
      if (hit.some((n) => n.classList && (n.classList.contains("tb") || n.classList.contains("wg")))) return null;
      const { rows, cols } = this.iconCells();
      const cell = [clamp(Math.round((x - area.left - 12 - 40) / CELL_W), 0, cols - 1), clamp(Math.round((y - area.top - 12 - 40) / CELL_H), 0, rows - 1)];
      const taken = Object.keys(this.cells || {}).some((key) => this.cells[key][0] === cell[0] && this.cells[key][1] === cell[1]);
      return { desktop: true, cell: taken ? null : cell };
    }

    /* --- Explorer (1.6.4): Dateien in Home Assistant verwalten */

    /**
     * Ein kleiner Dateimanager im Stil des Explorers von Windows 11: Befehle
     * oben, Adresse mit Pfad, links die Speicherorte, rechts der Ordner in
     * fuenf Ansichten. Alles laeuft ueber explorer.py - was erlaubt ist
     * (Speicherorte, versteckte Eintraege), prueft der Server.
     */
    exPrefs() {
      const raw = readJson(EX_KEY, {});
      const p = isObj(raw) ? raw : {};
      return {
        view: EX_VIEWS.indexOf(p.view) >= 0 ? p.view : "details",
        sort: EX_SORTS.indexOf(p.sort) >= 0 ? p.sort : "name",
        desc: p.desc === true,
        root: EX_ROOTS.indexOf(p.root) >= 0 || EX_DIR.test(p.root) ? p.root : "config",
        path: typeof p.path === "string" ? p.path.slice(0, 1000) : "",
      };
    }

    exSavePrefs(win) {
      const ex = win.ex;
      writeJson(EX_KEY, { view: ex.view, sort: ex.sort, desc: ex.desc, root: ex.root, path: ex.path });
    }

    buildExplorer(win, body) {
      const t = this.t;
      const prefs = this.exPrefs();
      win.ex = Object.assign(prefs, { back: [], fwd: [], items: [], sel: new Set(), anchor: "", filter: "", roots: [], hidden: false, quick: [], abs: "", token: 0, thumbs: new Map(), error: "" });
      const btn = (act, icon, label, text, more) =>
        `<button class="ex-b${text ? " txt" : ""}" data-ex="${act}" title="${esc(label)}" aria-label="${esc(label)}"${more || ""}><ha-icon icon="${icon}"></ha-icon>${text ? `<span>${esc(text)}</span>` : ""}${more && more.indexOf("aria-haspopup") >= 0 ? '<ha-icon class="dn" icon="mdi:chevron-down"></ha-icon>' : ""}</button>`;
      body.innerHTML = `
        <div class="ex">
          <div class="ex-cmd" role="toolbar">
            ${btn("new", "mdi:plus-circle-outline", t.ex_new, t.ex_new, ' aria-haspopup="menu"')}
            <span class="ex-div"></span>
            ${btn("cut", "mdi:content-cut", t.ex_cut)}
            ${btn("copy", "mdi:content-copy", t.ex_copy)}
            ${btn("paste", "mdi:content-paste", t.ex_paste)}
            ${btn("rename", "mdi:form-textbox", t.ex_rename)}
            ${btn("delete", "mdi:delete-outline", t.ex_delete)}
            <span class="ex-div"></span>
            ${btn("upload", "mdi:upload", t.ex_upload)}
            ${btn("download", "mdi:download", t.ex_download)}
            <span class="ex-div"></span>
            ${btn("sort", "mdi:sort", t.ex_sort, t.ex_sort, ' aria-haspopup="menu"')}
            ${btn("view", "mdi:view-grid-outline", t.ex_view, t.ex_view, ' aria-haspopup="menu"')}
            <span class="ex-sp"></span>
            ${btn("props", "mdi:information-outline", t.ex_props)}
            ${btn("settings", "mdi:cog-outline", t.ex_settings)}
            <input type="file" multiple data-ex-file hidden />
          </div>
          <div class="ex-addr">
            ${btn("back", "mdi:arrow-left", t.ex_back)}
            ${btn("fwd", "mdi:arrow-right", t.ex_forward)}
            ${btn("up", "mdi:arrow-up", t.ex_up)}
            ${btn("refresh", "mdi:refresh", t.ex_refresh)}
            <div class="ex-crumbs" data-ex-crumbs></div>
            <input class="ex-path" type="text" spellcheck="false" autocomplete="off" data-ex-path hidden />
            <label class="ex-find"><ha-icon icon="mdi:magnify"></ha-icon><input type="search" data-ex-find spellcheck="false" autocomplete="off" /></label>
          </div>
          <div class="ex-main">
            <nav class="ex-nav" data-ex-nav-pane></nav>
            <div class="ex-view" data-view="${win.ex.view}" tabindex="-1" data-ex-view></div>
          </div>
          <div class="ex-foot">
            <span class="ex-count"></span><span class="ex-selc"></span><span class="ex-msg" role="status"></span>
            <span class="ex-sp"></span>
            <span class="ex-where"></span>
            ${btn("copy-path", "mdi:content-copy", t.ex_copy_path)}
          </div>
          <div class="ex-drop" hidden><ha-icon icon="mdi:tray-arrow-down"></ha-icon><span></span></div>
          <div class="ex-pop" hidden></div>
        </div>`;
      win.exEls = body;
      this.exInit(win, body);
      this.exLoadRoots(win).then(() => this.exGo(win, win.ex.root, win.ex.path, { first: true }));
    }

    /** Ereignisse des Explorers (Maus, Touch, Tastatur, Ziehen). */
    exInit(win, body) {
      const ex = win.ex;
      const view = body.querySelector("[data-ex-view]");
      const pathInput = body.querySelector("[data-ex-path]");
      body.addEventListener("click", (event) => {
        const el = event.target.closest && event.target.closest("[data-ex], [data-ex-crumb], [data-ex-go], [data-ex-sort], [data-ex-crumbs]");
        if (!el) return;
        if (el.dataset.ex) this.exCommand(win, el.dataset.ex, el);
        else if (el.dataset.exCrumb !== undefined) {
          const parts = ex.path ? ex.path.split("/") : [];
          this.exGo(win, ex.root, parts.slice(0, Number(el.dataset.exCrumb)).join("/"));
        } else if (el.dataset.exGo) {
          const [root, ...rest] = el.dataset.exGo.split("/");
          this.exGo(win, root, rest.join("/"));
        } else if (el.dataset.exSort) {
          if (ex.sort === el.dataset.exSort) ex.desc = !ex.desc;
          else {
            ex.sort = el.dataset.exSort;
            ex.desc = false;
          }
          this.exSavePrefs(win);
          this.exPaintView(win);
        } else if (el.hasAttribute("data-ex-crumbs") && event.target === el) {
          this.exEditPath(win, true);
        }
      });
      // Pfad eingeben
      pathInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          this.exGoPath(win, pathInput.value);
        } else if (event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          this.exEditPath(win, false);
        }
      });
      pathInput.addEventListener("blur", () => this.exEditPath(win, false));
      // Suchen im Ordner
      const find = body.querySelector("[data-ex-find]");
      find.addEventListener("input", () => {
        ex.filter = find.value.trim().toLocaleLowerCase();
        this.exPaintView(win);
      });
      find.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && find.value) {
          event.preventDefault();
          event.stopPropagation();
          find.value = "";
          ex.filter = "";
          this.exPaintView(win);
        }
      });
      body.querySelector("[data-ex-file]").addEventListener("change", (event) => {
        const input = event.target;
        if (input.files && input.files.length) this.exUpload(win, [...input.files], ex.path);
        input.value = "";
      });

      // Auswaehlen: Maus wie in Windows (Strg, Umschalt, Rahmen), Touch per Tippen
      let press = null;
      view.addEventListener("pointerdown", (event) => {
        if (event.target.closest("input")) return;
        if (event.target.closest(".ex-head")) return;
        view.focus({ preventScroll: true });
        win.exEls.querySelector(".ex-pop").hidden = true;
        const item = event.target.closest("[data-ex-i]");
        const touch = event.pointerType !== "mouse";
        if (!item) {
          if (event.button === 0 && !touch) this.exBand(win, event, view);
          else if (event.button === 0) this.exSelect(win, [], "");
          return;
        }
        const name = item.dataset.exI;
        const check = !!event.target.closest("[data-ex-ck]");
        if (event.button === 2) {
          if (!ex.sel.has(name)) this.exSelect(win, [name], name);
          return;
        }
        if (event.button !== 0) return;
        if (touch) {
          // Lange druecken = Kontextmenue
          const longPress = () => {
            if (!press || press.long) return;
            window.clearTimeout(press.timer);
            press.long = true;
            ex.touchSel = true;
            if (!ex.sel.has(name)) this.exSelect(win, [name], name);
            this.exItemMenu(win, press.x, press.y);
          };
          press = { name, x: event.clientX, y: event.clientY, check, long: false, fire: longPress };
          press.timer = window.setTimeout(longPress, 550);
          return;
        }
        if (check || event.ctrlKey || event.metaKey) {
          const next = new Set(ex.sel);
          if (next.has(name)) next.delete(name);
          else next.add(name);
          this.exSelect(win, [...next], name);
        } else if (event.shiftKey && ex.anchor) {
          this.exSelect(win, this.exRange(win, ex.anchor, name), ex.anchor);
        } else if (!ex.sel.has(name)) {
          this.exSelect(win, [name], name);
        } else {
          win.exPending = name; // Klick ohne Ziehen: nur dieses Element
        }
        this.exDrag(win, event, item);
      });
      view.addEventListener("pointermove", (event) => {
        if (press && Math.abs(event.clientX - press.x) + Math.abs(event.clientY - press.y) > 10) {
          window.clearTimeout(press.timer);
          press = null;
        }
      });
      const endPress = (event) => {
        if (!press) return;
        window.clearTimeout(press.timer);
        const done = press;
        press = null;
        if (done.long || event.type === "pointercancel") return;
        if (done.check || (ex.touchSel && ex.sel.size)) {
          // Haken oder Auswahlmodus: Tippen waehlt (ab)
          const next = new Set(ex.sel);
          if (next.has(done.name)) next.delete(done.name);
          else next.add(done.name);
          ex.touchSel = true;
          this.exSelect(win, [...next], done.name);
        } else {
          this.exSelect(win, [done.name], done.name);
          this.exOpen(win, done.name, [done.x, done.y]);
        }
      };
      view.addEventListener("pointerup", endPress);
      view.addEventListener("pointercancel", endPress);
      view.addEventListener("dblclick", (event) => {
        const item = event.target.closest && event.target.closest("[data-ex-i]");
        if (item && !event.target.closest("input, [data-ex-ck]")) this.exOpen(win, item.dataset.exI, [event.clientX, event.clientY]);
      });
      view.addEventListener("contextmenu", (event) => {
        if (event.target.closest("input")) return;
        event.preventDefault();
        event.stopPropagation();
        // Touch: langer Druck (eigener Zeitgeber - auch auf dem iPhone)
        if (press) {
          press.fire();
          return;
        }
        if (this.lastTouch && event.pointerType !== "mouse") return;
        const item = event.target.closest("[data-ex-i]");
        if (item) {
          if (!ex.sel.has(item.dataset.exI)) this.exSelect(win, [item.dataset.exI], item.dataset.exI);
          this.exItemMenu(win, event.clientX, event.clientY);
        } else {
          this.exSelect(win, [], "");
          this.exBackMenu(win, event.clientX, event.clientY);
        }
      });
      body.querySelector("[data-ex-nav-pane]").addEventListener("contextmenu", (event) => event.preventDefault());

      // Dateien vom Rechner: in den Ordner oder auf einen Unterordner
      let depth = 0;
      const drop = body.querySelector(".ex-drop");
      const dropTarget = (event) => {
        const item = event.target.closest && event.target.closest('[data-ex-i][data-dir="1"]');
        return item ? item.dataset.exI : "";
      };
      const mark = (name) => {
        view.querySelectorAll("[data-into]").forEach((n) => n.removeAttribute("data-into"));
        if (name) {
          const node = this.exNode(win, name);
          if (node) node.setAttribute("data-into", "");
        }
        drop.querySelector("span").textContent = name ? this.t.ex_drop_into.replace("{name}", name) : this.t.ex_drop;
      };
      body.addEventListener("dragenter", (event) => {
        if (!hasFiles(event)) return;
        event.preventDefault();
        depth += 1;
        drop.hidden = false;
        mark(dropTarget(event));
      });
      body.addEventListener("dragover", (event) => {
        if (!hasFiles(event)) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = "copy";
        mark(dropTarget(event));
      });
      body.addEventListener("dragleave", () => {
        depth = Math.max(0, depth - 1);
        if (!depth) {
          drop.hidden = true;
          mark("");
        }
      });
      body.addEventListener("drop", (event) => {
        if (!hasFiles(event)) return;
        event.preventDefault();
        depth = 0;
        drop.hidden = true;
        const into = dropTarget(event);
        mark("");
        this.exUpload(win, [...event.dataTransfer.files], into ? this.exJoin(ex.path, into) : ex.path);
      });
    }

    exJoin(path, name) {
      return path ? `${path}/${name}` : name;
    }

    /** Das Element eines Eintrags in der Ansicht. */
    exNode(win, name) {
      const view = win.exEls && win.exEls.querySelector("[data-ex-view]");
      return view ? [...view.querySelectorAll("[data-ex-i]")].find((n) => n.dataset.exI === name) || null : null;
    }

    /** Einen Eintrag sichtbar machen - nur in der Ansicht scrollen, nie im Desktop. */
    exReveal(win, node) {
      const view = win.exEls.querySelector("[data-ex-view]");
      const head = view.querySelector(".ex-head");
      const v = view.getBoundingClientRect();
      const r = node.getBoundingClientRect();
      const topGap = head ? head.offsetHeight : 0;
      if (r.top < v.top + topGap) view.scrollTop -= v.top + topGap - r.top + 4;
      else if (r.bottom > v.bottom) view.scrollTop += r.bottom - v.bottom + 4;
    }

    exMsg(win, text, warn) {
      const el = win.exEls && win.exEls.querySelector(".ex-msg");
      if (!el) return;
      el.textContent = text || "";
      el.classList.toggle("warn", !!warn);
      window.clearTimeout(win.exMsgTimer);
      if (text && !warn) win.exMsgTimer = window.setTimeout(() => (el.textContent = ""), 4000);
    }

    exErr(err) {
      return (err && (err.message || err.code)) || String(err);
    }

    /** Speicherorte laden: welche es gibt und welche eingeschaltet sind. */
    async exLoadRoots(win) {
      const ex = win.ex;
      const hass = this.hass;
      if (!hass) return;
      try {
        const result = await hass.callWS({ type: "ha_style_hub/explorer_roots" });
        ex.roots = Array.isArray(result.roots) ? result.roots : [];
        ex.hidden = result.hidden === true;
        ex.error = "";
      } catch (err) {
        ex.roots = [];
        ex.error = err && err.code === "unauthorized" ? this.t.ex_admin : this.exErr(err);
      }
      // Schnellzugriff: nur Ordner, die es in config gibt
      ex.quick = [];
      if (!ex.error) {
        try {
          const top = await hass.callWS({ type: "ha_style_hub/explorer_list", root: "config", path: "" });
          const names = new Set((top.items || []).filter((one) => one.dir).map((one) => one.name));
          ex.quick = EX_QUICK.filter(([name]) => names.has(name));
        } catch (err) {
          /* ohne Schnellzugriff */
        }
      }
      this.exPaintNav(win);
    }

    /** Name eines Speicherorts (freigegebene Ordner heissen wie der Ordner). */
    exRootName(win, root) {
      const one = win.ex.roots.find((r) => r.id === root);
      return (one && one.name) || root;
    }

    /** Nur ansehen und herunterladen (z. B. ssl)? */
    exReadOnly(win, root) {
      const one = win.ex.roots.find((r) => r.id === (root || win.ex.root));
      return !!(one && one.read_only);
    }

    exRootOk(win, root) {
      const one = win.ex.roots.find((r) => r.id === root);
      return !!(one && one.enabled && one.available);
    }

    /** In einen Ordner wechseln (mit Verlauf fuer Zurueck/Vorwaerts). */
    async exGo(win, root, path, opts) {
      const ex = win.ex;
      const hass = this.hass;
      const o = opts || {};
      if (!hass) return;
      if (ex.error) {
        this.exPaintView(win);
        return;
      }
      if (!this.exRootOk(win, root)) {
        root = "config";
        path = "";
      }
      const token = ++ex.token;
      const view = win.exEls.querySelector("[data-ex-view]");
      if (!o.keep) view.setAttribute("aria-busy", "true");
      try {
        const result = await hass.callWS({ type: "ha_style_hub/explorer_list", root, path: path || "" });
        if (token !== ex.token) return;
        const changed = root !== ex.root || result.path !== ex.path;
        if (changed && !o.first && !o.hist) {
          ex.back.push([ex.root, ex.path]);
          if (ex.back.length > 50) ex.back.shift();
          ex.fwd = [];
        }
        if (changed) {
          this.exThumbsDrop(win);
          ex.filter = "";
          const find = win.exEls.querySelector("[data-ex-find]");
          if (find) find.value = "";
        }
        ex.root = root;
        ex.path = result.path || "";
        ex.abs = result.abs || "";
        ex.items = Array.isArray(result.items) ? result.items : [];
        ex.truncated = result.truncated === true;
        ex.loadError = "";
        const keep = changed ? [] : [...ex.sel].filter((n) => ex.items.some((one) => one.name === n));
        const select = Array.isArray(o.select) ? o.select.filter((n) => ex.items.some((one) => one.name === n)) : keep;
        ex.sel = new Set(select);
        ex.anchor = select[0] || "";
        this.exSavePrefs(win);
        if (changed) view.scrollTop = 0;
      } catch (err) {
        if (token !== ex.token) return;
        if (o.first && (root !== "config" || path)) {
          // Gemerkter Ordner gibt es nicht mehr: config
          this.exGo(win, "config", "", { first: true });
          return;
        }
        ex.loadError = this.exErr(err);
        this.exMsg(win, `${this.t.ex_failed}: ${ex.loadError}`, true);
      }
      view.removeAttribute("aria-busy");
      this.exPaintAddr(win);
      this.exPaintNav(win);
      this.exPaintView(win);
      if (Array.isArray(o.select) && o.select.length) {
        const node = this.exNode(win, o.select[0]);
        if (node) this.exReveal(win, node);
      }
    }

    exReload(win, select) {
      return this.exGo(win, win.ex.root, win.ex.path, { keep: true, select });
    }

    /** Eine eingegebene Adresse: /config/www, media/kamera oder config. */
    exGoPath(win, raw) {
      const ex = win.ex;
      const text = String(raw || "").trim().replace(/\\/g, "/");
      this.exEditPath(win, false);
      if (!text) return;
      let best = null;
      if (text.startsWith("/")) {
        ex.roots.forEach((r) => {
          if (!r.enabled || !r.available) return;
          const base = String(r.abs || "").replace(/\/+$/, "");
          if ((text === base || text.startsWith(`${base}/`)) && (!best || base.length > best.base.length)) best = { root: r.id, base };
        });
        if (best) {
          this.exGo(win, best.root, text.slice(best.base.length).replace(/^\/+/, ""));
          return;
        }
      } else {
        const [first, ...rest] = text.split("/");
        if (EX_ROOTS.indexOf(first) >= 0 && this.exRootOk(win, first)) {
          this.exGo(win, first, rest.join("/"));
          return;
        }
        this.exGo(win, ex.root, this.exJoin(ex.path, text));
        return;
      }
      this.exMsg(win, `${this.t.ex_failed}: ${text}`, true);
    }

    exEditPath(win, on) {
      const body = win.exEls;
      const input = body.querySelector("[data-ex-path]");
      const crumbs = body.querySelector("[data-ex-crumbs]");
      if (on) {
        input.value = win.ex.abs || "";
        input.hidden = false;
        crumbs.hidden = true;
        input.focus({ preventScroll: true });
        input.select();
      } else if (!input.hidden) {
        input.hidden = true;
        crumbs.hidden = false;
      }
    }

    /* Zeichnen */

    exPaintNav(win) {
      const ex = win.ex;
      const t = this.t;
      const nav = win.exEls.querySelector("[data-ex-nav-pane]");
      const entry = (go, icon, label, color, extra) =>
        `<button class="ex-nv" data-ex-go="${esc(go)}"${go === `${ex.root}/${ex.path}`.replace(/\/$/, "") ? ' aria-current="true"' : ""}${extra || ""}><ha-icon icon="${icon}"${color ? ` style="color:${color}"` : ""}></ha-icon><span>${esc(label)}</span></button>`;
      const quick = ex.quick.filter(([name]) => !name.startsWith(".") || ex.hidden);
      const places = ex.roots.filter((r) => r.enabled);
      nav.innerHTML = `
        ${quick.length ? `<h5>${esc(t.ex_quick)}</h5>${quick.map(([name, icon]) => entry(`config/${name}`, icon, name, "#e3a21a")).join("")}` : ""}
        <h5>${esc(t.ex_places)}</h5>
        ${places
          .map((r) =>
            r.available
              ? entry(r.id, exRootIcon(r.id), r.name || r.id, "")
              : `<button class="ex-nv" disabled title="${esc(t.ex_unavailable)}"><ha-icon icon="${exRootIcon(r.id)}"></ha-icon><span>${esc(r.name || r.id)}</span><small>${esc(t.ex_unavailable)}</small></button>`
          )
          .join("")}`;
    }

    exPaintAddr(win) {
      const ex = win.ex;
      const body = win.exEls;
      const parts = ex.path ? ex.path.split("/") : [];
      const crumbs = body.querySelector("[data-ex-crumbs]");
      crumbs.innerHTML =
        `<button class="ex-cr" data-ex-crumb="0"><ha-icon icon="${exRootIcon(ex.root)}"></ha-icon><span>${esc(this.exRootName(win, ex.root))}</span></button>` +
        parts.map((part, i) => `<ha-icon class="ex-chev" icon="mdi:chevron-right"></ha-icon><button class="ex-cr" data-ex-crumb="${i + 1}"><span>${esc(part)}</span></button>`).join("");
      crumbs.title = ex.abs;
      crumbs.scrollLeft = crumbs.scrollWidth;
      const find = body.querySelector("[data-ex-find]");
      const label = this.t.ex_search.replace("{name}", parts.length ? parts[parts.length - 1] : this.exRootName(win, ex.root));
      find.placeholder = label;
      find.setAttribute("aria-label", label);
      body.querySelector('[data-ex="back"]').disabled = !ex.back.length;
      body.querySelector('[data-ex="fwd"]').disabled = !ex.fwd.length;
      body.querySelector('[data-ex="up"]').disabled = !parts.length;
    }

    exType(item) {
      const t = this.t;
      if (item.dir) return t.ex_folder_type;
      const dot = item.name.lastIndexOf(".");
      return dot > 0 && dot < item.name.length - 1 ? t.ex_file_type.replace("{ext}", item.name.slice(dot + 1).toUpperCase()) : t.ex_file_plain;
    }

    exSorted(win) {
      const ex = win.ex;
      const lang = (this.hass && this.hass.language) || undefined;
      const byName = (a, b) => a.name.localeCompare(b.name, lang, { numeric: true, sensitivity: "base" });
      const key = {
        name: byName,
        modified: (a, b) => a.modified - b.modified || byName(a, b),
        type: (a, b) => this.exType(a).localeCompare(this.exType(b), lang) || byName(a, b),
        size: (a, b) => a.size - b.size || byName(a, b),
      }[ex.sort];
      const list = ex.items.filter((one) => !ex.filter || one.name.toLocaleLowerCase().indexOf(ex.filter) >= 0);
      return list.sort((a, b) => (a.dir !== b.dir ? (a.dir ? -1 : 1) : (ex.desc ? -1 : 1) * key(a, b)));
    }

    exPaintView(win) {
      const ex = win.ex;
      const t = this.t;
      const view = win.exEls.querySelector("[data-ex-view]");
      if (win.exRenaming) return;
      view.dataset.view = ex.view;
      if (ex.error || ex.loadError) {
        view.innerHTML = `<div class="ex-empty warn"><ha-icon icon="mdi:alert-circle-outline"></ha-icon><span>${esc(ex.error || `${t.ex_failed}: ${ex.loadError}`)}</span></div>`;
        this.exPaintSel(win);
        return;
      }
      const lang = (this.hass && this.hass.language) || undefined;
      const date = (ms) => {
        try {
          return new Date(ms).toLocaleString(lang, { dateStyle: "short", timeStyle: "short" });
        } catch (err) {
          return new Date(ms).toLocaleString();
        }
      };
      const items = this.exSorted(win);
      const arrow = (key) => (ex.sort === key ? `<ha-icon icon="${ex.desc ? "mdi:chevron-down" : "mdi:chevron-up"}"></ha-icon>` : "");
      const head =
        ex.view === "details"
          ? `<div class="ex-head" role="row">${["name", "modified", "type", "size"]
              .map((key) => `<button class="ex-h ex-c-${key}" data-ex-sort="${key}" role="columnheader" aria-sort="${ex.sort === key ? (ex.desc ? "descending" : "ascending") : "none"}"><span>${esc(t[`ex_col_${key}`])}</span>${arrow(key)}</button>`)
              .join("")}</div>`
          : "";
      const rows = items
        .map((one) => {
          const image = !one.dir && IMAGE_FILE.test(one.name);
          const icon = one.dir ? (one.link ? "mdi:folder-arrow-right-outline" : "mdi:folder") : image ? "mdi:file-image-outline" : fileIcon(one.name);
          const hiddenItem = one.name.startsWith(".");
          return `<div class="ex-it" role="row" data-ex-i="${esc(one.name)}" data-dir="${one.dir ? 1 : 0}"${hiddenItem ? " data-hidden" : ""}${image && one.size <= EX_THUMB_MAX ? " data-thumb" : ""} title="${esc(one.name)}">
            <span class="ex-ck" data-ex-ck aria-hidden="true"><ha-icon icon="mdi:check"></ha-icon></span>
            <span class="ex-ic${one.dir ? " dir" : ""}"><ha-icon icon="${icon}"></ha-icon></span>
            <span class="ex-nm">${esc(one.name)}</span>
            <span class="ex-c-modified">${esc(date(one.modified))}</span>
            <span class="ex-c-type">${esc(this.exType(one))}</span>
            <span class="ex-c-size">${one.dir ? "" : esc(fileSize(one.size))}</span>
          </div>`;
        })
        .join("");
      const empty = !items.length ? `<div class="ex-empty"><ha-icon icon="${ex.filter ? "mdi:magnify-close" : "mdi:folder-open-outline"}"></ha-icon><span>${esc(ex.filter ? t.ex_no_match : t.ex_empty)}</span></div>` : "";
      view.innerHTML = `${head}<div class="ex-items" role="grid" aria-multiselectable="true">${rows}</div>${empty}${ex.truncated ? `<div class="ex-empty"><span>${esc(t.ex_truncated)}</span></div>` : ""}`;
      this.exPaintSel(win);
      if (ex.view !== "details" && ex.view !== "list") this.exThumbs(win);
    }

    /** Auswahl, ausgeschnittene Eintraege, Leiste unten und Knoepfe. */
    exPaintSel(win) {
      const ex = win.ex;
      const t = this.t;
      const body = win.exEls;
      const clip = this.exClip;
      const cut = clip && clip.mode === "cut" && clip.root === ex.root && clip.base === ex.path ? new Set(clip.names) : null;
      body.querySelectorAll("[data-ex-i]").forEach((node) => {
        const name = node.dataset.exI;
        node.setAttribute("aria-selected", String(ex.sel.has(name)));
        node.toggleAttribute("data-cut", !!(cut && cut.has(name)));
      });
      const count = ex.items.length;
      body.querySelector(".ex-count").textContent = ex.error ? "" : count === 1 ? t.ex_item : t.ex_items.replace("{n}", count);
      const chosen = ex.items.filter((one) => ex.sel.has(one.name));
      const size = chosen.filter((one) => !one.dir).reduce((sum, one) => sum + one.size, 0);
      body.querySelector(".ex-selc").textContent = chosen.length ? `${t.ex_selected.replace("{n}", chosen.length)}${size ? ` · ${fileSize(size)}` : ""}` : "";
      const where = body.querySelector(".ex-where");
      // Markierungen links und rechts: der Pfad bleibt von links nach rechts,
      // auch wenn er vorne gekuerzt wird (direction: rtl)
      where.textContent = `\u200e${this.exAbs(win)}\u200e`;
      where.title = this.exAbs(win);
      const one = chosen.length === 1 ? chosen[0] : null;
      const set = (act, off) => {
        const b = body.querySelector(`[data-ex="${act}"]`);
        if (b) b.disabled = !!off;
      };
      const none = !chosen.length || !!ex.error;
      const fixed = this.exReadOnly(win);
      set("cut", none || fixed);
      set("copy", none);
      set("delete", none || fixed);
      set("rename", !one || fixed);
      set("download", none || chosen.some((c) => c.dir));
      set("paste", !clip || !!ex.error || fixed);
      set("new", !!ex.error || !!ex.loadError || fixed);
      set("upload", !!ex.error || !!ex.loadError || fixed);
      if (!chosen.length) ex.touchSel = false;
      body.querySelector(".ex").toggleAttribute("data-selecting", !!ex.touchSel);
    }

    /** Ganzer Pfad der Auswahl (ein Eintrag) oder des Ordners. */
    exAbs(win) {
      const ex = win.ex;
      if (!ex.abs) return "";
      const base = ex.abs.replace(/\/+$/, "");
      return ex.sel.size === 1 ? `${base}/${[...ex.sel][0]}` : base;
    }

    exSelect(win, names, anchor) {
      win.ex.sel = new Set(names);
      if (anchor !== undefined) win.ex.anchor = anchor;
      win.exPending = "";
      this.exPaintSel(win);
    }

    exRange(win, from, to) {
      const names = this.exSorted(win).map((one) => one.name);
      const a = names.indexOf(from);
      const b = names.indexOf(to);
      if (a < 0 || b < 0) return [to];
      return names.slice(Math.min(a, b), Math.max(a, b) + 1);
    }

    /** Vorschaubilder (nur Bilder bis 8 MB, hoechstens 3 gleichzeitig). */
    exThumbs(win) {
      const ex = win.ex;
      const hass = this.hass;
      const nodes = [...win.exEls.querySelectorAll("[data-ex-i][data-thumb]")];
      const queue = nodes.map((n) => n.dataset.exI);
      const folder = `${ex.root}/${ex.path}`;
      const put = (name, url) => {
        const node = this.exNode(win, name);
        const ic = node && node.querySelector(".ex-ic");
        if (ic && url) ic.innerHTML = `<img alt="" src="${url}" />`;
      };
      let running = 0;
      const next = () => {
        while (running < 3 && queue.length) {
          const name = queue.shift();
          const one = ex.items.find((i) => i.name === name);
          const key = `${folder}/${name}:${one ? one.modified : 0}`;
          if (ex.thumbs.has(key)) {
            put(name, ex.thumbs.get(key));
            continue;
          }
          running += 1;
          const url = `${EX_FILE_URL}?root=${encodeURIComponent(ex.root)}&path=${encodeURIComponent(this.exJoin(ex.path, name))}`;
          hass
            .fetchWithAuth(url)
            .then((res) => (res.ok ? res.blob() : null))
            .then((blob) => {
              if (!blob || `${ex.root}/${ex.path}` !== folder) return;
              const obj = URL.createObjectURL(blob);
              ex.thumbs.set(key, obj);
              put(name, obj);
            })
            .catch(() => {})
            .finally(() => {
              running -= 1;
              next();
            });
        }
      };
      if (hass && typeof hass.fetchWithAuth === "function") next();
    }

    exThumbsDrop(win) {
      if (!win.ex) return;
      win.ex.thumbs.forEach((url) => URL.revokeObjectURL(url));
      win.ex.thumbs.clear();
    }

    /* Befehle */

    exCommand(win, act, el) {
      const ex = win.ex;
      const t = this.t;
      const at = () => {
        const r = el.getBoundingClientRect();
        return [r.left, r.bottom + 4];
      };
      if (act === "back" && ex.back.length) {
        const [root, path] = ex.back.pop();
        ex.fwd.push([ex.root, ex.path]);
        this.exGo(win, root, path, { hist: true });
      } else if (act === "fwd" && ex.fwd.length) {
        const [root, path] = ex.fwd.pop();
        ex.back.push([ex.root, ex.path]);
        this.exGo(win, root, path, { hist: true });
      } else if (act === "up") {
        this.exUp(win);
      } else if (act === "refresh") {
        this.exLoadRoots(win).then(() => this.exReload(win));
      } else if (act === "new") {
        const [x, y] = at();
        this.menu(x, y, [
          { label: t.ex_new_folder, icon: "mdi:folder-plus-outline", run: () => this.exNew(win, true), disabled: this.exReadOnly(win) },
          { label: t.ex_new_file, icon: "mdi:file-plus-outline", run: () => this.exNew(win, false), disabled: this.exReadOnly(win) },
        ]);
      } else if (act === "cut" || act === "copy") {
        this.exToClip(win, act);
      } else if (act === "paste") {
        this.exPaste(win, ex.path);
      } else if (act === "rename") {
        if (ex.sel.size === 1) this.exRename(win, [...ex.sel][0]);
      } else if (act === "delete") {
        const [x, y] = at();
        this.exDeleteAsk(win, x, y);
      } else if (act === "upload") {
        win.exEls.querySelector("[data-ex-file]").click();
      } else if (act === "download") {
        this.exDownload(win);
      } else if (act === "sort") {
        const [x, y] = at();
        const mark = (on) => (on ? "mdi:check" : "");
        this.menu(x, y, [
          ...EX_SORTS.map((key) => ({ label: t[`ex_col_${key}`], icon: mark(ex.sort === key), run: () => this.exSetSort(win, key, ex.desc) })),
          "-",
          { label: t.ex_asc, icon: mark(!ex.desc), run: () => this.exSetSort(win, ex.sort, false) },
          { label: t.ex_desc, icon: mark(ex.desc), run: () => this.exSetSort(win, ex.sort, true) },
        ]);
      } else if (act === "view") {
        const [x, y] = at();
        this.exViewMenu(win, x, y);
      } else if (act === "settings") {
        this.exSettings(win, true);
      } else if (act === "pop-close") {
        this.exSettings(win, false);
      } else if (act === "props") {
        this.exProps(win);
      } else if (act === "copy-path") {
        this.exCopyPath(win);
      }
    }

    exViewMenu(win, x, y) {
      const ex = win.ex;
      const t = this.t;
      const icons = { large: "mdi:view-grid-outline", medium: "mdi:view-module-outline", tiles: "mdi:view-dashboard-outline", list: "mdi:view-list-outline", details: "mdi:view-headline" };
      this.menu(
        x,
        y,
        EX_VIEWS.map((key) => ({ label: `${ex.view === key ? "✓ " : ""}${t[`ex_view_${key}`]}`, icon: icons[key], run: () => this.exSetView(win, key) }))
      );
    }

    exSetView(win, view) {
      win.ex.view = view;
      this.exSavePrefs(win);
      this.exPaintView(win);
    }

    exSetSort(win, key, desc) {
      win.ex.sort = key;
      win.ex.desc = desc;
      this.exSavePrefs(win);
      this.exPaintView(win);
    }

    exUp(win) {
      const ex = win.ex;
      if (!ex.path) return;
      const parts = ex.path.split("/");
      const last = parts.pop();
      this.exGo(win, ex.root, parts.join("/"), { select: [last] });
    }

    /** Oeffnen: Ordner wechseln, Datei im Browser zeigen oder herunterladen. */
    exOpen(win, name, at) {
      const ex = win.ex;
      const one = ex.items.find((i) => i.name === name);
      if (!one) return;
      const kind = this.exKind(one);
      if (kind === "dir") this.exGo(win, ex.root, this.exJoin(ex.path, name));
      else if (kind === "image") this.ivOpen(win, name);
      else if (kind === "code") this.edOpen(win, name, at);
      else this.exFile(win, name, !VIEW_FILE.test(name));
    }

    /** Eine Datei ueber eine signierte Adresse (gilt kurz) oeffnen oder laden. */
    async exFile(win, name, download) {
      const ex = win.ex;
      const path = `${EX_FILE_URL}?root=${encodeURIComponent(ex.root)}&path=${encodeURIComponent(this.exJoin(ex.path, name))}${download ? "&download=1" : ""}`;
      try {
        const res = await this.hass.callWS({ type: "auth/sign_path", path, expires: 60 });
        const url = res && typeof res.path === "string" ? res.path : "";
        if (!url.startsWith(EX_FILE_URL)) return;
        if (download) {
          const a = document.createElement("a");
          a.href = url;
          a.download = name;
          document.body.appendChild(a);
          a.click();
          a.remove();
        } else {
          window.open(url, "_blank", "noopener");
        }
      } catch (err) {
        this.exMsg(win, `${this.t.ex_failed}: ${this.exErr(err)}`, true);
      }
    }

    exDownload(win) {
      const ex = win.ex;
      const chosen = ex.items.filter((one) => ex.sel.has(one.name));
      if (chosen.some((one) => one.dir)) {
        this.exMsg(win, this.t.ex_no_download_folder, true);
        return;
      }
      // nacheinander, sonst blockt der Browser weitere Downloads
      chosen.forEach((one, i) => window.setTimeout(() => this.exFile(win, one.name, true), i * 400));
    }

    /** Ein freier Name: "Neuer Ordner", "Neuer Ordner (2)" … */
    exFree(win, name) {
      const names = new Set(win.ex.items.map((one) => one.name.toLocaleLowerCase()));
      if (!names.has(name.toLocaleLowerCase())) return name;
      const dot = name.lastIndexOf(".");
      const stem = dot > 0 ? name.slice(0, dot) : name;
      const ext = dot > 0 ? name.slice(dot) : "";
      for (let n = 2; n < 1000; n += 1) {
        const next = `${stem} (${n})${ext}`;
        if (!names.has(next.toLocaleLowerCase())) return next;
      }
      return `${stem} ${uid()}${ext}`;
    }

    async exNew(win, folder) {
      const ex = win.ex;
      const name = this.exFree(win, folder ? this.t.ex_folder_default : this.t.ex_file_default);
      try {
        await this.hass.callWS({ type: "ha_style_hub/explorer_new", root: ex.root, path: ex.path, name, folder });
        await this.exReload(win, [name]);
        this.exRename(win, name);
      } catch (err) {
        this.exMsg(win, `${this.t.ex_failed}: ${this.exErr(err)}`, true);
      }
    }

    /** Umbenennen direkt am Eintrag (Enter = uebernehmen, Esc = abbrechen). */
    exRename(win, name) {
      const ex = win.ex;
      const node = this.exNode(win, name);
      if (!node || win.exRenaming) return;
      const label = node.querySelector(".ex-nm");
      const input = document.createElement("input");
      input.type = "text";
      input.className = "ex-ren";
      input.value = name;
      input.spellcheck = false;
      input.setAttribute("aria-label", this.t.ex_rename);
      label.hidden = true;
      label.after(input);
      win.exRenaming = true;
      this.exReveal(win, node);
      input.focus({ preventScroll: true });
      const one = ex.items.find((i) => i.name === name);
      const dot = name.lastIndexOf(".");
      if (one && !one.dir && dot > 0) input.setSelectionRange(0, dot);
      else input.select();
      let done = false;
      const finish = async (apply) => {
        if (done) return;
        done = true;
        const value = input.value.trim();
        input.remove();
        label.hidden = false;
        win.exRenaming = false;
        if (!apply || !value || value === name) {
          this.exPaintView(win);
          return;
        }
        try {
          await this.hass.callWS({ type: "ha_style_hub/explorer_rename", root: ex.root, path: this.exJoin(ex.path, name), name: value });
          await this.exReload(win, [value]);
        } catch (err) {
          this.exMsg(win, `${this.t.ex_failed}: ${this.exErr(err)}`, true);
          this.exPaintView(win);
        }
      };
      input.addEventListener("keydown", (event) => {
        event.stopPropagation();
        if (event.key === "Enter") {
          event.preventDefault();
          finish(true);
        } else if (event.key === "Escape") {
          event.preventDefault();
          finish(false);
        }
      });
      input.addEventListener("blur", () => finish(true));
      input.addEventListener("pointerdown", (event) => event.stopPropagation());
      input.addEventListener("dblclick", (event) => event.stopPropagation());
    }

    exToClip(win, mode) {
      const ex = win.ex;
      if (!ex.sel.size) return;
      this.exClip = { mode, root: ex.root, base: ex.path, names: [...ex.sel] };
      // alle Explorer-Fenster (es gibt eines, aber sicher ist sicher)
      this.wins.filter((one) => one.ex).forEach((one) => this.exPaintSel(one));
      this.exMsg(win, `${mode === "cut" ? this.t.ex_cut : this.t.ex_copy}: ${ex.sel.size}`);
    }

    /** Einfuegen in einen Ordner des aktuellen Speicherorts. */
    async exPaste(win, target, clipOverride) {
      const ex = win.ex;
      const clip = clipOverride || this.exClip;
      if (!clip) return;
      const t = this.t;
      const move = clip.mode === "cut" || clip.mode === "move";
      this.exMsg(win, t.ex_pasting);
      try {
        const result = await this.hass.callWS({
          type: "ha_style_hub/explorer_paste",
          mode: move ? "move" : "copy",
          src_root: clip.root,
          paths: clip.names.map((n) => this.exJoin(clip.base, n)),
          dst_root: ex.root,
          dst_path: target,
          copy_word: t.ex_copy_word,
        });
        if (clip.mode === "cut" && !clipOverride) this.exClip = null;
        const names = Array.isArray(result.names) ? result.names : [];
        this.exMsg(win, (move ? t.ex_moved : t.ex_pasted).replace("{n}", names.length));
        await this.exReload(win, target === ex.path ? names : [...ex.sel]);
      } catch (err) {
        this.exMsg(win, `${t.ex_failed}: ${this.exErr(err)}`, true);
        this.exReload(win);
      }
    }

    exDeleteAsk(win, x, y) {
      const ex = win.ex;
      const t = this.t;
      const names = [...ex.sel];
      if (!names.length) return;
      this.menu(x, y, [
        { cap: names.length === 1 ? names[0] : t.ex_selected.replace("{n}", names.length) },
        {
          label: names.length === 1 ? t.ex_delete_one.replace("{name}", names[0]) : t.ex_delete_n.replace("{n}", names.length),
          icon: "mdi:delete-forever-outline",
          run: async () => {
            try {
              const result = await this.hass.callWS({ type: "ha_style_hub/explorer_delete", root: ex.root, paths: names.map((n) => this.exJoin(ex.path, n)) });
              this.exMsg(win, t.ex_deleted.replace("{n}", result.deleted || names.length));
            } catch (err) {
              this.exMsg(win, `${t.ex_failed}: ${this.exErr(err)}`, true);
            }
            this.exReload(win, []);
          },
        },
        { label: t.card_cancel, icon: "mdi:close", run: () => {} },
      ]);
    }

    async exUpload(win, files, target) {
      const ex = win.ex;
      const t = this.t;
      const hass = this.hass;
      if (!hass || !files.length) return;
      const names = [];
      let failed = 0;
      for (const [i, file] of files.entries()) {
        this.exMsg(win, t.folder_uploading.replace("{n}", i + 1).replace("{m}", files.length));
        try {
          const url = `${EX_UPLOAD_URL}?root=${encodeURIComponent(ex.root)}&path=${encodeURIComponent(target)}&name=${encodeURIComponent(file.name || "file")}&copy_word=${encodeURIComponent(t.ex_copy_word)}`;
          const response = await hass.fetchWithAuth(url, { method: "POST", body: file, headers: { "Content-Type": "application/octet-stream" } });
          const result = await response.json().catch(() => ({}));
          if (!response.ok) throw new Error(result.message || response.status);
          names.push(result.name);
        } catch (err) {
          failed += 1;
          this.exMsg(win, `${t.folder_upload_failed}: ${file.name} (${this.exErr(err)})`, true);
        }
      }
      if (!failed) this.exMsg(win, t.folder_uploaded.replace("{n}", names.length));
      await this.exReload(win, target === ex.path ? names : [...ex.sel]);
    }

    exItemMenu(win, x, y) {
      const ex = win.ex;
      const t = this.t;
      const chosen = ex.items.filter((one) => ex.sel.has(one.name));
      if (!chosen.length) return;
      const one = chosen.length === 1 ? chosen[0] : null;
      const items = [];
      const fixed = this.exReadOnly(win);
      if (one) {
        const kind = this.exKind(one);
        const label = { image: t.ex_open_image, code: t.ex_open_editor.replace("{name}", this.edName || t.ed_title) }[kind] || t.ex_open;
        const icon = { dir: "mdi:folder-open-outline", image: "mdi:image-outline", code: "mdi:file-document-edit-outline" }[kind] || "mdi:open-in-new";
        items.push({ label, icon, run: () => this.exOpen(win, one.name, [x, y]) });
        if (kind === "code") items.push({ label: t.ed_view, icon: "mdi:eye-outline", run: () => this.ivOpenText(win, one.name, "") });
        if (kind !== "dir" && VIEW_FILE.test(one.name)) items.push({ label: t.iv_tab, icon: "mdi:open-in-new", run: () => this.exFile(win, one.name, false) });
      }
      if (!chosen.some((c) => c.dir)) items.push({ label: t.ex_download, icon: "mdi:download", run: () => this.exDownload(win) });
      items.push(
        "-",
        { label: t.ex_cut, icon: "mdi:content-cut", run: () => this.exToClip(win, "cut"), disabled: fixed },
        { label: t.ex_copy, icon: "mdi:content-copy", run: () => this.exToClip(win, "copy") }
      );
      if (one && one.dir && this.exClip && !fixed) items.push({ label: t.ex_paste, icon: "mdi:content-paste", run: () => this.exPaste(win, this.exJoin(ex.path, one.name)) });
      items.push(
        "-",
        { label: t.ex_rename, icon: "mdi:form-textbox", run: () => this.exRename(win, one.name), disabled: !one || fixed },
        { label: `${t.ex_delete} …`, icon: "mdi:delete-outline", run: () => window.setTimeout(() => this.exDeleteAsk(win, x, y), 0), disabled: fixed },
        "-",
        { label: t.ex_copy_path, icon: "mdi:content-copy", run: () => this.exCopyPath(win) },
        { label: t.ex_props, icon: "mdi:information-outline", run: () => this.exProps(win) }
      );
      this.menu(x, y, items);
    }

    exBackMenu(win, x, y) {
      const t = this.t;
      const ex = win.ex;
      if (ex.error) return;
      const fixed = this.exReadOnly(win);
      this.menu(x, y, [
        { label: t.ex_view, icon: "mdi:view-grid-outline", run: () => window.setTimeout(() => this.exViewMenu(win, x, y), 0) },
        { label: t.ex_sort, icon: "mdi:sort", run: () => window.setTimeout(() => this.exCommand(win, "sort", { getBoundingClientRect: () => ({ left: x, bottom: y - 4 }) }), 0) },
        { label: t.ex_refresh.replace(/\s*\(.*\)$/, ""), icon: "mdi:refresh", run: () => this.exReload(win) },
        "-",
        { label: t.ex_paste, icon: "mdi:content-paste", run: () => this.exPaste(win, ex.path), disabled: !this.exClip || fixed },
        { label: `${t.ex_new}: ${t.ex_new_folder}`, icon: "mdi:folder-plus-outline", run: () => this.exNew(win, true), disabled: this.exReadOnly(win) },
        { label: `${t.ex_new}: ${t.ex_new_file}`, icon: "mdi:file-plus-outline", run: () => this.exNew(win, false), disabled: this.exReadOnly(win) },
        { label: t.ex_upload, icon: "mdi:upload", run: () => win.exEls.querySelector("[data-ex-file]").click(), disabled: fixed },
        "-",
        { label: t.ex_select_all, icon: "mdi:select-all", run: () => this.exSelect(win, this.exSorted(win).map((one) => one.name), "") },
        { label: t.ex_copy_path, icon: "mdi:content-copy", run: () => this.exCopyPath(win) },
        { label: t.ex_props, icon: "mdi:information-outline", run: () => this.exProps(win) },
      ]);
    }

    async exCopyPath(win) {
      const text = this.exAbs(win);
      if (!text) return;
      let ok = false;
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch (err) {
        // ohne https: ueber ein verstecktes Feld
        const area = document.createElement("textarea");
        area.value = text;
        area.style.cssText = "position:fixed;opacity:0;left:0;top:0";
        document.body.appendChild(area);
        area.select();
        try {
          ok = document.execCommand("copy");
        } catch (err2) {
          ok = false;
        }
        area.remove();
      }
      this.exMsg(win, ok ? `${this.t.ex_path_copied}: ${text}` : text, !ok);
    }

    /** Einstellungen: Speicherorte und versteckte Eintraege (fuer alle Browser). */
    exSettings(win, show) {
      const ex = win.ex;
      const t = this.t;
      const pop = win.exEls.querySelector(".ex-pop");
      if (!show) {
        pop.hidden = true;
        return;
      }
      // Speicherorte, die es in dieser Installation nicht gibt, nur zeigen, wenn sie an sind
      const rows = ex.roots
        .filter((r) => r.available || r.enabled)
        .map(
          (r) => `
          <label class="ex-opt${r.available ? "" : " off"}">
            <input type="checkbox" data-ex-root="${esc(r.id)}"${r.enabled ? " checked" : ""}${r.id === "config" ? " disabled" : ""} />
            <ha-icon icon="${exRootIcon(r.id)}"></ha-icon>
            <span><b>${esc(r.name || r.id)}</b><small>${esc([r.abs, !r.available ? t.ex_unavailable : r.read_only ? t.ex_readonly : t[`ex_about_${r.id}`]].filter(Boolean).join(" – "))}</small></span>
          </label>`
        )
        .join("");
      pop.innerHTML = `
        <div class="ex-pop-h"><b>${esc(t.ex_settings)}</b><button class="ex-b" data-ex="pop-close" aria-label="${esc(t.close)}"><ha-icon icon="mdi:close"></ha-icon></button></div>
        <p>${esc(t.ex_settings_hint)}</p>
        ${rows}
        <label class="ex-opt">
          <input type="checkbox" data-ex-hidden${ex.hidden ? " checked" : ""} />
          <ha-icon icon="mdi:eye-off-outline"></ha-icon>
          <span><b>${esc(t.ex_hidden)}</b><small>${esc(t.ex_hidden_hint)}</small></span>
        </label>`;
      pop.hidden = false;
      pop.onchange = async () => {
        const roots = [...pop.querySelectorAll("[data-ex-root]")].filter((b) => b.checked && b.dataset.exRoot !== "config").map((b) => b.dataset.exRoot);
        const hidden = pop.querySelector("[data-ex-hidden]").checked;
        await this.save({ desktop_explorer_roots: roots, desktop_explorer_hidden: hidden });
        await this.exLoadRoots(win);
        this.exReload(win);
      };
    }

    /** Eigenschaften der Auswahl (ein Eintrag) oder des Ordners. */
    async exProps(win) {
      const ex = win.ex;
      const t = this.t;
      const pop = win.exEls.querySelector(".ex-pop");
      const one = ex.sel.size === 1 ? ex.items.find((i) => i.name === [...ex.sel][0]) : null;
      const parts = ex.path ? ex.path.split("/") : [];
      const name = one ? one.name : parts.length ? parts[parts.length - 1] : ex.root;
      const isDir = one ? one.dir : true;
      const rel = one ? this.exJoin(ex.path, one.name) : ex.path;
      const abs = this.exAbs(win);
      const lang = (this.hass && this.hass.language) || undefined;
      const row = (label, value, id) => `<div class="ex-prop"><span>${esc(label)}</span><b${id ? ` data-ex-prop="${id}"` : ""}>${esc(value)}</b></div>`;
      pop.innerHTML = `
        <div class="ex-pop-h"><b>${esc(t.ex_props)}</b><button class="ex-b" data-ex="pop-close" aria-label="${esc(t.close)}"><ha-icon icon="mdi:close"></ha-icon></button></div>
        <div class="ex-prop-top"><span class="ex-ic${isDir ? " dir" : ""}"><ha-icon icon="${isDir ? "mdi:folder" : fileIcon(name)}"></ha-icon></span><b>${esc(name)}</b></div>
        ${row(t.ex_col_type, one ? this.exType(one) : t.ex_folder_type)}
        ${row(t.ex_props_location, abs.slice(0, Math.max(0, abs.lastIndexOf("/"))) || "/")}
        ${row(t.ex_col_size, isDir ? "…" : `${fileSize(one.size)} (${one.size.toLocaleString(lang)} B)`, "size")}
        ${isDir ? row(t.ex_props_contains, "…", "contains") : ""}
        ${one ? row(t.ex_col_modified, new Date(one.modified).toLocaleString(lang)) : ""}
        <button class="ex-b txt ex-pathbtn" data-ex="copy-path"><ha-icon icon="mdi:content-copy"></ha-icon><span>${esc(abs)}</span></button>`;
      pop.onchange = null;
      pop.hidden = false;
      if (isDir) {
        try {
          const res = await this.hass.callWS({ type: "ha_style_hub/explorer_size", root: ex.root, path: rel });
          const size = pop.querySelector('[data-ex-prop="size"]');
          const contains = pop.querySelector('[data-ex-prop="contains"]');
          if (size) size.textContent = `${fileSize(res.size)} (${Number(res.size).toLocaleString(lang)} B)`;
          if (contains) contains.textContent = t.ex_props_contains_v.replace("{files}", res.files).replace("{folders}", res.folders);
        } catch (err) {
          const size = pop.querySelector('[data-ex-prop="size"]');
          if (size) size.textContent = this.exErr(err);
        }
      }
    }

    /** Rahmen ziehen (Maus): waehlt alles, was er beruehrt. */
    exBand(win, event, view) {
      const ex = win.ex;
      const add = event.ctrlKey || event.metaKey;
      const base = add ? new Set(ex.sel) : new Set();
      if (!add) this.exSelect(win, [], "");
      const box = view.getBoundingClientRect();
      const sx = event.clientX - box.left + view.scrollLeft;
      const sy = event.clientY - box.top + view.scrollTop;
      let band = null;
      const move = (ev) => {
        const x = ev.clientX - box.left + view.scrollLeft;
        const y = ev.clientY - box.top + view.scrollTop;
        if (!band) {
          if (Math.abs(x - sx) + Math.abs(y - sy) < 6) return;
          band = document.createElement("div");
          band.className = "ex-band";
          view.appendChild(band);
        }
        const l = Math.min(x, sx);
        const tp = Math.min(y, sy);
        const w = Math.abs(x - sx);
        const h = Math.abs(y - sy);
        Object.assign(band.style, { left: `${l}px`, top: `${tp}px`, width: `${w}px`, height: `${h}px` });
        const next = new Set(base);
        view.querySelectorAll("[data-ex-i]").forEach((node) => {
          const r = node.getBoundingClientRect();
          const nl = r.left - box.left + view.scrollLeft;
          const nt = r.top - box.top + view.scrollTop;
          if (nl < l + w && nl + r.width > l && nt < tp + h && nt + r.height > tp) next.add(node.dataset.exI);
        });
        ex.sel = next;
        this.exPaintSel(win);
      };
      const up = () => {
        window.removeEventListener("pointermove", move, true);
        window.removeEventListener("pointerup", up, true);
        if (band) band.remove();
      };
      window.addEventListener("pointermove", move, true);
      window.addEventListener("pointerup", up, true);
    }

    /** Ziehen (Maus): auf einen Ordner, die Navigation oder die Adresse - Strg = kopieren. */
    exDrag(win, event, item) {
      const ex = win.ex;
      const start = { x: event.clientX, y: event.clientY };
      let ghost = null;
      let target = null;
      const clear = () => win.exEls.querySelectorAll("[data-into]").forEach((n) => n.removeAttribute("data-into"));
      const find = (x, y) => {
        const hit = this.shadow.elementsFromPoint ? this.shadow.elementsFromPoint(x, y) : [];
        for (const node of hit) {
          if (!win.exEls.contains(node)) continue;
          if (node.dataset && node.dataset.exI !== undefined) {
            return node.dataset.dir === "1" && !ex.sel.has(node.dataset.exI) ? { node, root: ex.root, path: this.exJoin(ex.path, node.dataset.exI) } : null;
          }
          if (node.dataset && node.dataset.exGo) {
            const [root, ...rest] = node.dataset.exGo.split("/");
            return { node, root, path: rest.join("/") };
          }
          if (node.dataset && node.dataset.exCrumb !== undefined) {
            const parts = ex.path ? ex.path.split("/") : [];
            return { node, root: ex.root, path: parts.slice(0, Number(node.dataset.exCrumb)).join("/") };
          }
        }
        return null;
      };
      const move = (ev) => {
        if (!ghost) {
          if (Math.abs(ev.clientX - start.x) + Math.abs(ev.clientY - start.y) < 8) return;
          win.exPending = "";
          ghost = document.createElement("div");
          ghost.className = "ex-ghost";
          this.el.dk.appendChild(ghost);
        }
        target = find(ev.clientX, ev.clientY);
        if (target && target.root === ex.root && target.path === ex.path) target = null;
        clear();
        if (target) target.node.setAttribute("data-into", "");
        const copy = ev.ctrlKey || ev.metaKey || (target && target.root !== ex.root);
        ghost.innerHTML = `<ha-icon icon="${copy ? "mdi:content-copy" : "mdi:file-move-outline"}"></ha-icon><span>${ex.sel.size}</span>`;
        ghost.style.left = `${ev.clientX + 12}px`;
        ghost.style.top = `${ev.clientY + 12}px`;
        ghost.dataset.copy = copy ? "1" : "";
      };
      const up = () => {
        window.removeEventListener("pointermove", move, true);
        window.removeEventListener("pointerup", up, true);
        window.removeEventListener("pointercancel", up, true);
        clear();
        if (!ghost) {
          // Klick auf ein schon gewaehltes Element: nur noch dieses
          if (win.exPending === item.dataset.exI) this.exSelect(win, [item.dataset.exI], item.dataset.exI);
          return;
        }
        const copy = ghost.dataset.copy === "1";
        ghost.remove();
        if (!target) return;
        // In einen anderen Speicherort: dorthin kopieren und dort zeigen
        const clip = { mode: copy ? "copy" : "move", root: ex.root, base: ex.path, names: [...ex.sel] };
        if (target.root === ex.root) {
          this.exPaste(win, target.path, clip);
        } else {
          const from = { root: ex.root, path: ex.path };
          this.hass
            .callWS({ type: "ha_style_hub/explorer_paste", mode: "copy", src_root: from.root, paths: clip.names.map((n) => this.exJoin(from.path, n)), dst_root: target.root, dst_path: target.path, copy_word: this.t.ex_copy_word })
            .then((res) => this.exMsg(win, this.t.ex_pasted.replace("{n}", (res.names || []).length)))
            .catch((err) => this.exMsg(win, `${this.t.ex_failed}: ${this.exErr(err)}`, true));
        }
      };
      window.addEventListener("pointermove", move, true);
      window.addEventListener("pointerup", up, true);
      window.addEventListener("pointercancel", up, true);
    }

    /** Tasten im Explorer wie in Windows. */
    exKey(win, event) {
      const ex = win.ex;
      if (!ex || win.exRenaming) return false;
      const key = event.key;
      const mod = event.ctrlKey || event.metaKey;
      const lower = String(key).toLowerCase();
      if (mod && lower === "a") {
        this.exSelect(win, this.exSorted(win).map((one) => one.name), "");
        return true;
      }
      if (mod && (lower === "c" || lower === "x")) {
        if (!ex.sel.size) return false;
        this.exToClip(win, lower === "x" ? "cut" : "copy");
        return true;
      }
      if (mod && lower === "v") {
        if (!this.exClip) return false;
        this.exPaste(win, ex.path);
        return true;
      }
      if (key === "Delete" && ex.sel.size) {
        const node = this.exNode(win, [...ex.sel][0]);
        const r = node ? node.getBoundingClientRect() : { left: 200, bottom: 200 };
        this.exDeleteAsk(win, r.left + 20, r.bottom);
        return true;
      }
      if (key === "F2" && ex.sel.size === 1) {
        this.exRename(win, [...ex.sel][0]);
        return true;
      }
      if (key === "F5") {
        this.exReload(win);
        return true;
      }
      if (key === "Enter" && ex.sel.size === 1) {
        this.exOpen(win, [...ex.sel][0], this.exCenter(win));
        return true;
      }
      if (key === "Backspace" || (event.altKey && key === "ArrowUp")) {
        this.exUp(win);
        return true;
      }
      if (event.altKey && (key === "ArrowLeft" || key === "ArrowRight")) {
        this.exCommand(win, key === "ArrowLeft" ? "back" : "fwd", null);
        return true;
      }
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End"].indexOf(key) >= 0 && !event.altKey) {
        const nodes = [...win.exEls.querySelectorAll("[data-ex-i]")];
        if (!nodes.length) return true;
        const names = nodes.map((n) => n.dataset.exI);
        const current = ex.sel.size ? names.indexOf([...ex.sel].pop()) : -1;
        // Spalten: Eintraege in der ersten Zeile
        const top = nodes[0].offsetTop;
        const cols = Math.max(1, nodes.filter((n) => n.offsetTop === top).length);
        const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -cols, ArrowDown: cols }[key];
        let next = key === "Home" ? 0 : key === "End" ? names.length - 1 : current < 0 ? 0 : clamp(current + step, 0, names.length - 1);
        if (cols === 1 && (key === "ArrowLeft" || key === "ArrowRight")) return true;
        const name = names[next];
        if (event.shiftKey && ex.anchor) {
          ex.sel = new Set(this.exRange(win, ex.anchor, name));
          // zuletzt gewaehlt ans Ende (fuer den naechsten Schritt)
          ex.sel.delete(name);
          ex.sel.add(name);
          this.exPaintSel(win);
        } else {
          this.exSelect(win, [name], name);
        }
        this.exReveal(win, nodes[next]);
        return true;
      }
      return false;
    }

    /* --- Anmeldung fuer Fenster (1.6.5) */

    /**
     * Wer sich ohne "Angemeldet bleiben" anmeldet, hat die Zugangsdaten nur im
     * Speicher dieser einen Seite - jede Seite im Fenster (iframe) startet
     * Home Assistant neu und fand bisher keine Anmeldung: Sie zeigte die
     * Anmeldeseite. Jetzt leiht der Desktop dem Fenster die Anmeldung: Sie
     * steht nur so lange im Browser-Speicher, bis das Fenster sie gelesen hat
     * (meist wenige Hundert Millisekunden), danach wird sie wieder entfernt
     * und das Fenster schreibt sie nicht mehr dorthin zurueck.
     */
    lendTokens(frame) {
      let stored = null;
      try {
        stored = window.localStorage.getItem("hassTokens");
      } catch (err) {
        return;
      }
      if (stored && !this.tokenLoans) return; // "Angemeldet bleiben": nichts zu tun
      const auth = this.hass && this.hass.auth;
      const data = auth && auth.data;
      if (!data || !data.refresh_token || !data.access_token) return;
      try {
        window.localStorage.setItem("hassTokens", JSON.stringify(data));
      } catch (err) {
        return;
      }
      this.tokenLoans = (this.tokenLoans || 0) + 1;
      const start = Date.now();
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        this.tokenLoans = Math.max(0, (this.tokenLoans || 1) - 1);
        if (!this.tokenLoans) {
          try {
            window.localStorage.removeItem("hassTokens");
          } catch (err) {
            /* egal */
          }
        }
      };
      const check = () => {
        if (done) return;
        try {
          const cache = frame.contentWindow && frame.contentWindow.__tokenCache;
          if (cache && cache.tokens) {
            cache.writeEnabled = false; // nicht dauerhaft speichern
            finish();
            return;
          }
        } catch (err) {
          finish();
          return;
        }
        if (Date.now() - start > 15000) {
          finish();
          return;
        }
        window.setTimeout(check, 20);
      };
      window.setTimeout(check, 20);
    }

    /* --- Games (1.6.5): kleine Spiele aus der Community */

    buildGames(win, body) {
      const t = this.t;
      body.innerHTML = `
        <div class="gm">
          <div class="gm-bar">
            <button class="gm-back" data-gm="back" hidden><ha-icon icon="mdi:arrow-left"></ha-icon><span>${esc(t.gm_back)}</span></button>
            <span class="gm-title"><span class="gm-ico"></span><b></b></span>
            <span class="gm-count"></span>
            <span class="ex-sp"></span>
            <button class="gm-btn" data-gm="full" title="${esc(t.gm_full)}" aria-label="${esc(t.gm_full)}" hidden><ha-icon icon="mdi:fullscreen"></ha-icon></button>
            <button class="gm-btn" data-gm="restart" title="${esc(t.gm_restart)}" aria-label="${esc(t.gm_restart)}" hidden><ha-icon icon="mdi:restart"></ha-icon></button>
          </div>
          <div class="gm-grid">
            ${GAMES.map(
              ([id, icon, color]) => `
              <button class="gm-card" data-game="${id}" style="--gm:${color}">
                <span class="gm-icon">${icon}</span>
                <b>${esc(t[`gm_${id}`])}</b>
                <small>${esc(t[`gm_${id}_d`])}</small>
              </button>`
            ).join("")}
          </div>
          <div class="gm-play" hidden></div>
          <div class="gm-note">${esc(t.gm_note)}</div>
        </div>`;
      body.querySelector(".gm-count").textContent = t.gm_count.replace("{n}", GAMES.length);
      body.addEventListener("click", (event) => {
        const card = event.target.closest("[data-game]");
        if (card) {
          this.gmStart(win, card.dataset.game);
          return;
        }
        const btn = event.target.closest("[data-gm]");
        if (!btn) return;
        if (btn.dataset.gm === "back") this.gmStop(win);
        else if (btn.dataset.gm === "restart" && win.gmGame) this.gmStart(win, win.gmGame);
        else if (btn.dataset.gm === "full" && win.gmFrame && win.gmFrame.requestFullscreen) {
          const frame = win.gmFrame;
          Promise.resolve(frame.requestFullscreen()).then(() => frame.focus()).catch(() => null);
        }
      });
      win.gmEls = body;
      // Spiele setzen den Fokus selbst - das darf die Leiste nicht wegscrollen
      [body, body.querySelector(".gm")].forEach((el) =>
        el.addEventListener("scroll", () => {
          if (el.scrollTop) el.scrollTop = 0;
        })
      );
      // Klick ins Spiel (fremder Ursprung): das Fenster nach vorn holen
      win.gmBlur = this.frontOnFrame(win, () => win.gmFrame);
      window.addEventListener("blur", win.gmBlur);
    }

    frontOnFrame(win, frame) {
      return () =>
        window.setTimeout(() => {
          const one = frame();
          if (one && this.shadow && this.shadow.activeElement === one) {
            this.closePops();
            if (this.focused() !== win) {
              this.focus(win);
              this.renderWindows();
              this.renderTaskbar();
            }
          }
        }, 0);
    }

    gmStart(win, id) {
      const t = this.t;
      const game = GAMES.find((g) => g[0] === id);
      if (!game) return;
      const body = win.gmEls;
      const play = body.querySelector(".gm-play");
      play.innerHTML = "";
      // Ein 3D-Spiel braucht Platz: Fenster fuer das Spiel groesser, danach wie vorher
      const [, , , gw, gh] = game;
      if (gw && !win.max && !win.snap && !win.gmBack) {
        const area = this.areaRect();
        const w = Math.min(area.w - 24, Math.max(win.w, gw));
        const h = Math.min(area.h - 24, Math.max(win.h, gh));
        win.gmBack = { x: win.x, y: win.y, w: win.w, h: win.h };
        Object.assign(win, { w, h, x: clamp(win.x - (w - win.w) / 2, area.x + 12, area.x + area.w - w - 12), y: clamp(win.y - (h - win.h) / 2, area.y + 12, area.y + area.h - h - 12) });
        this.renderWindows();
      }
      if (win.appStop) win.appStop();
      const frame = document.createElement("iframe");
      frame.setAttribute("sandbox", "allow-scripts allow-pointer-lock");
      frame.setAttribute("allow", "autoplay; fullscreen");
      frame.title = t[`gm_${id}`];
      if (APP_STORE[id]) this.appStore(win, frame, id, {});
      frame.src = `${GAMES_URL}${id}.html?v=${VERSION}`;
      play.appendChild(frame);
      win.gmFrame = frame;
      win.gmGame = id;
      play.hidden = false;
      body.querySelector(".gm-grid").hidden = true;
      body.querySelector(".gm-note").hidden = true;
      body.querySelector(".gm-back").hidden = false;
      body.querySelector('[data-gm="restart"]').hidden = false;
      body.querySelector('[data-gm="full"]').hidden = !document.fullscreenEnabled;
      body.querySelector(".gm-count").hidden = true;
      body.querySelector(".gm-title b").textContent = t[`gm_${id}`];
      body.querySelector(".gm-ico").textContent = game[1];
      const focusGame = () => {
        frame.focus({ preventScroll: true });
        body.scrollTop = 0;
        body.querySelector(".gm").scrollTop = 0;
      };
      frame.addEventListener("load", focusGame);
      window.setTimeout(focusGame, 60);
    }

    gmStop(win) {
      const body = win.gmEls;
      if (win.gmFrame) win.gmFrame.src = "about:blank";
      win.gmFrame = null;
      win.gmGame = "";
      if (win.appStop) win.appStop();
      if (win.gmBack) {
        if (!win.max && !win.snap) Object.assign(win, win.gmBack);
        win.gmBack = null;
        this.renderWindows();
      }
      body.querySelector(".gm-play").innerHTML = "";
      body.querySelector(".gm-play").hidden = true;
      body.querySelector(".gm-grid").hidden = false;
      body.querySelector(".gm-note").hidden = false;
      body.querySelector(".gm-back").hidden = true;
      body.querySelector('[data-gm="restart"]').hidden = true;
      body.querySelector('[data-gm="full"]').hidden = true;
      body.querySelector(".gm-count").hidden = false;
      body.querySelector(".gm-title b").textContent = "";
      body.querySelector(".gm-ico").textContent = "";
    }

    /* --- PixelFlop (1.6.5): Bildeditor in einem abgeschotteten iframe */

    /**
     * Wie die Spiele: sandbox ohne allow-same-origin, das iframe kommt weder an
     * die Seite noch an die Anmeldung von Home Assistant. Dazu darf es nur
     * Dateien zum Herunterladen anbieten (Projekt, Export) und die Zwischenablage nutzen.
     */
    buildPixelFlop(win, body) {
      const frame = document.createElement("iframe");
      frame.className = "app-frame";
      frame.setAttribute("sandbox", "allow-scripts allow-downloads");
      frame.setAttribute("allow", "clipboard-read; clipboard-write; fullscreen");
      frame.title = this.t.tool_pixelflop;
      const german = String((this.hass && this.hass.language) || "").toLowerCase().indexOf("de") === 0;
      this.appStore(win, frame, "pixelflop", { "pixelflop.lang": german ? "de" : "en", "pixelflop.theme": this.dark ? "dark" : "light" });
      frame.src = `${PIXELFLOP_URL}?v=${VERSION}`;
      body.appendChild(frame);
      win.appFrame = frame;
      const blur = this.frontOnFrame(win, () => win.appFrame);
      window.addEventListener("blur", blur);
      const stop = win.appStop;
      win.appStop = () => {
        stop();
        window.removeEventListener("blur", blur);
      };
    }

    /**
     * Einstellungen fuer ein abgeschottetes iframe: Es bekommt sie im Namen mit
     * und meldet Aenderungen. Angenommen werden nur Nachrichten dieses iframes,
     * nur erlaubte Namen und nur kurzer Text; gespeichert je Browser.
     */
    appStore(win, frame, id, first) {
      const key = `${APP_STORE_KEY}${id}`;
      const test = APP_STORE[id];
      const read = () => {
        const raw = readJson(key, {});
        const out = {};
        Object.keys(isObj(raw) ? raw : {}).forEach((name) => {
          if (test.test(name) && typeof raw[name] === "string" && raw[name].length <= 4000) out[name] = raw[name];
        });
        return out;
      };
      frame.name = `hsh:${JSON.stringify(Object.assign({}, first, read()))}`;
      const listen = (event) => {
        if (event.source !== frame.contentWindow || !isObj(event.data)) return;
        const data = event.data;
        if (data.hsh === "dirty") {
          win.appDirty = data.on === true;
          return;
        }
        if (data.hsh === "link") {
          const links = APP_LINKS[id] || {};
          if (typeof data.to === "string" && Object.prototype.hasOwnProperty.call(links, data.to)) window.open(links[data.to], "_blank", "noopener,noreferrer");
          return;
        }
        if (data.hsh !== "store" || typeof data.k !== "string" || !test.test(data.k)) return;
        const all = read();
        if (data.v === null) delete all[data.k];
        else if (typeof data.v === "string" && data.v.length <= 4000) all[data.k] = data.v;
        writeJson(key, all);
      };
      window.addEventListener("message", listen);
      win.appStop = () => {
        window.removeEventListener("message", listen);
        win.appStop = null;
        win.appDirty = false;
      };
    }

    /* --------------------------------------------- Radio (1.6.5) */

    /** Alle Ansichten des Radios auf den Stand bringen. */
    radioPaint() {
      this.radio.changed();
    }

    radioPaintNow() {
      if (this.active && this.el) {
        this.el.widgets.querySelectorAll('.wg[data-type="radio"]').forEach((node) => {
          const w = this.cfg.widgets.find((one) => one.id === node.dataset.id);
          if (w) this.fillRadio(node, w);
        });
        if (!this.el.rad.hidden && this.rdPop) this.rdPop.paint();
        const v = this.radio.view();
        const sig = JSON.stringify([v.session, v.state === "playing", v.station]);
        if (this.rdTray !== sig) {
          this.rdTray = sig;
          this.renderTray();
        }
      }
    }

    fillRadio(node, w) {
      const body = node.querySelector(".wg-body");
      if (!body.__radio) {
        body.__radio = new RADIO.View(this.radio, body, { onResize: () => this.radioResized() });
      } else {
        body.__radio.paint();
      }
      node.toggleAttribute("data-narrow", w.w < 300);
      node.toggleAttribute("data-wide", w.w >= 400);
      const v = this.radio.view();
      const busy = v.state === "playing" || v.state === "loading";
      const button = node.querySelector('[data-wg-act="radio"]');
      const icon = busy ? "mdi:pause" : "mdi:play";
      if (button.firstElementChild.getAttribute("icon") !== icon) button.firstElementChild.setAttribute("icon", icon);
      button.title = busy ? this.t.rd_pause : this.t.rd_play;
      button.setAttribute("aria-label", button.title);
      const title = w.title || (w.collapsed && v.station ? v.station.n : this.t.w_radio);
      const span = node.querySelector(".ttl");
      if (span.textContent !== title) span.textContent = title;
    }

    /** Nach dem Schliessen kurz sagen, wo das Radio jetzt bedient wird. */
    radioNote() {
      const v = this.radio.view();
      if (!this.radio.target && this.radio.session && !this.radio.lent && (v.state === "playing" || v.state === "loading") && this.radio.moved) this.toast(this.t.rd_keeps);
      this.radio.moved = false;
    }

    radioResized() {
      this.scheduleWidgetLayout();
      if (!this.el.rad.hidden) this.placeRadio();
    }

    /** Symbol neben der Uhr, solange das Radio laeuft oder angehalten ist. */
    radioChip() {
      const v = this.radio.view();
      if (!v.session || !v.station) return "";
      return `<button class="chip rd-chip" data-radio aria-haspopup="dialog" data-tip="${esc(v.station.n)}" aria-label="${esc(`${this.t.w_radio}: ${v.station.n}`)}">${RADIO.art(v.station, "")}<span class="rd-mini-eq"${v.state === "playing" ? " data-run" : ""}><i></i><i></i><i></i></span></button>`;
    }

    toggleRadio() {
      const pop = this.el.rad;
      if (!pop.hidden) {
        this.closePops();
        return;
      }
      this.closePops();
      if (!this.rdPop || this.rdPop.root.parentNode !== pop) this.rdPop = new RADIO.View(this.radio, pop, { onResize: () => this.radioResized() });
      else this.rdPop.open("");
      pop.hidden = false;
      this.placeRadio();
      this.rdPop.paint();
    }

    placeRadio() {
      const pop = this.el.rad;
      const cfg = this.cfg;
      const chip = this.el.tray.querySelector("[data-radio]");
      const at = chip ? chip.getBoundingClientRect() : { left: window.innerWidth, right: window.innerWidth };
      pop.style.left = `${Math.round(clamp((at.left + at.right) / 2 - pop.offsetWidth / 2, (this.left || 0) + 8, window.innerWidth - pop.offsetWidth - 8))}px`;
      pop.style.top = cfg.position === "top" ? `${cfg.size + 8}px` : "auto";
      pop.style.bottom = cfg.position === "top" ? "auto" : `${cfg.size + 8}px`;
    }

    radioMenu(x, y) {
      const t = this.t;
      const r = this.radio;
      const v = r.view();
      const busy = v.state === "playing" || v.state === "loading";
      this.menu(x, y, [
        { label: busy ? t.rd_pause : t.rd_play, icon: busy ? "mdi:pause" : "mdi:play", run: () => r.toggle() },
        { label: t.rd_next, icon: "mdi:skip-next", run: () => r.step(1) },
        { label: r.isFav(v.station) ? t.rd_unfav : t.rd_fav, icon: r.isFav(v.station) ? "mdi:heart-off-outline" : "mdi:heart-outline", run: () => r.toggleFav(v.station) },
        "-",
        { label: t.rd_window, icon: "mdi:open-in-new", run: () => this.openApp(RADIO_PATH), disabled: !r.installed },
        { label: t.rd_stop, icon: "mdi:stop", run: () => r.stop() },
      ]);
    }

    /* --- Kamera (1.6.5): Live-Bild als Widget und im Fenster */

    entityName(id) {
      const state = this.hass && this.hass.states[id];
      return (state && state.attributes.friendly_name) || id;
    }

    /** Alle Kameras als Menuezeilen (current bekommt den Haken). */
    cameraItems(current, run) {
      const states = (this.hass && this.hass.states) || {};
      const list = Object.keys(states)
        .filter((id) => CAMERA_ID.test(id))
        .map((id) => ({ id, name: this.entityName(id), off: states[id].state === "unavailable" }))
        .sort((a, b) => a.name.localeCompare(b.name));
      if (!list.length) return [{ label: this.t.cam_none, icon: "mdi:cctv-off", disabled: true }];
      return list.map((one) => ({ label: one.name, icon: one.id === current ? "mdi:check" : one.off ? "mdi:cctv-off" : "mdi:cctv", run: () => run(one.id) }));
    }

    cameraApp(path) {
      const id = CAMERA_WIN.exec(path)[1];
      return { path, name: this.entityName(id), icon: "mdi:cctv", color: CAMERA_COLOR };
    }

    /** Eine Kamera gross in einem eigenen Fenster - jede Kamera einmal. */
    openCamera(id) {
      if (!CAMERA_ID.test(id)) return;
      this.closePops();
      const path = `camera:${id}`;
      const existing = this.wins.find((win) => win.camera === id);
      if (existing) {
        existing.min = false;
        this.focus(existing);
        this.renderWindows();
        this.renderTaskbar();
        return;
      }
      const saved = readJson(WIN_KEY, {});
      const geo = isObj(saved) && isObj(saved[path]) ? saved[path] : null;
      const area = this.areaRect();
      const [w, h] = CAMERA_SIZE;
      const offset = (this.wins.filter((one) => one.camera).length % 5) * 30;
      const win = {
        id: `ca${uid()}`,
        kind: "tool",
        tool: "camera",
        camera: id,
        path,
        min: false,
        max: geo ? geo.max === true : false,
        snap: "",
        x: geo ? num(geo.x, 0) : area.x + Math.round((area.w - w) / 2) + offset,
        y: geo ? num(geo.y, 0) : area.y + Math.round((area.h - h) / 3) + offset,
        w: geo && num(geo.w, 0) >= 360 ? geo.w : w,
        h: geo && num(geo.h, 0) >= 240 ? geo.h : h,
        z: 0,
      };
      this.wins.push(win);
      this.focus(win);
      this.renderWindows();
      this.renderTaskbar();
    }

    buildCamera(win, body) {
      body.innerHTML = `<div class="cam"><div class="cam-view"></div><div class="cam-msg">${esc(this.t.cam_loading)}</div></div>`;
      win.camBody = body;
      this.cameraStart(win);
    }

    /**
     * Das Video laeuft im Player von Home Assistant (ha-camera-stream: WebRTC,
     * HLS oder MJPEG, je nachdem was die Kamera kann). Seine Bausteine laedt
     * Home Assistant erst mit einer Karte - die wird deshalb zuerst gebaut.
     */
    async cameraStart(win) {
      const token = (win.camToken = (win.camToken || 0) + 1);
      const view = win.camBody.querySelector(".cam-view");
      const msg = win.camBody.querySelector(".cam-msg");
      const t = this.t;
      const state = this.hass && this.hass.states[win.camera];
      if (!state || state.state === "unavailable") {
        msg.textContent = `${this.entityName(win.camera)}: ${t.unavailable}`;
        msg.hidden = false;
        win.camWait = true;
        return;
      }
      win.camWait = false;
      try {
        const card = await this.makeCard(cameraCard(win.camera, true));
        if (win.camToken !== token || !view.isConnected) return;
        let el = card;
        if (!customElements.get("ha-camera-stream")) {
          // Kurz zeigen, dann ist der Player da (oder es bleibt bei der Karte)
          card.hass = this.hass;
          view.replaceChildren(card);
          await Promise.race([customElements.whenDefined("ha-camera-stream"), new Promise((resolve) => window.setTimeout(resolve, 6000))]);
          if (win.camToken !== token || !view.isConnected) return;
        }
        if (customElements.get("ha-camera-stream")) {
          el = document.createElement("ha-camera-stream");
          el.controls = true;
          el.muted = true;
          el.fitMode = "contain";
        }
        win.camEl = el;
        this.cameraFeed(win);
        view.replaceChildren(el);
        msg.hidden = true;
      } catch (err) {
        if (win.camToken !== token) return;
        msg.textContent = `${t.card_error}: ${(err && err.message) || err}`;
        msg.hidden = false;
      }
    }

    cameraFeed(win) {
      const hass = this.hass;
      const el = win.camEl;
      if (!el || !hass) return;
      if (el.localName === "ha-camera-stream") {
        const state = hass.states[win.camera];
        if (state && el.stateObj !== state) el.stateObj = state;
      }
      if (el.hass !== hass) el.hass = hass;
    }

    /** Video anhalten (Fenster zu oder minimiert). */
    cameraStop(win) {
      win.camToken = (win.camToken || 0) + 1;
      win.camEl = null;
      const view = win.camBody && win.camBody.querySelector(".cam-view");
      if (view) view.replaceChildren();
    }

    /** Minimierte Kamerafenster laden kein Video; zurueckgeholte schon. */
    cameraSync(win) {
      if (!win.camBody) return;
      if (win.min && !win.camPaused) {
        win.camPaused = true;
        this.cameraStop(win);
      } else if (!win.min && win.camPaused) {
        win.camPaused = false;
        this.cameraStart(win);
      }
    }

    /* --- YouTube (1.6.5): der offizielle Player, abgeschottet */

    /**
     * Sicherheit: Geladen wird nur youtube-nocookie.com/embed/ mit einer geprueften ID.
     * Das iframe ist ein fremder Ursprung - der Browser laesst es weder an die
     * Seite noch an die Anmeldung von Home Assistant. Die sandbox verbietet
     * zusaetzlich, die Seite wegzuleiten. Es wird kein Skript von YouTube in
     * Home Assistant geladen; Titel und Fehler kommen per postMessage und
     * werden nur als Text verwendet.
     */
    buildYouTube(win, body) {
      const t = this.t;
      body.innerHTML = `
        <div class="yt">
          <div class="gm-bar yt-bar">
            <button class="gm-btn" data-yt="home" title="${esc(t.yt_home)}" aria-label="${esc(t.yt_home)}" disabled><ha-icon icon="mdi:arrow-left"></ha-icon></button>
            <label class="yt-in"><ha-icon icon="mdi:magnify"></ha-icon><input type="text" data-yt-in spellcheck="false" autocomplete="off" placeholder="${esc(t.yt_input)}" aria-label="${esc(t.yt_input)}" /></label>
            <button class="gm-btn" data-yt="fav" title="${esc(t.yt_fav)}" aria-label="${esc(t.yt_fav)}" aria-pressed="false" disabled><ha-icon icon="mdi:star-outline"></ha-icon></button>
            <button class="gm-btn" data-yt="setup" title="${esc(t.yt_setup)}" aria-label="${esc(t.yt_setup)}"${this.ytAdmin() ? "" : " hidden"}><ha-icon icon="mdi:cog-outline"></ha-icon></button>
            <button class="gm-back yt-open" data-yt="open" title="${esc(t.yt_open_hint)}"><ha-icon icon="mdi:open-in-new"></ha-icon><span>${esc(t.yt_open)}</span></button>
          </div>
          <div class="yt-home"></div>
          <div class="yt-play" hidden></div>
          <div class="yt-msg" role="status" hidden></div>
        </div>`;
      win.ytEls = body;
      // view: "" = Uebersicht, "search" = Ergebnisse, "setup" = Suche einrichten
      // view "channel" = ein Kanal; feeds: neueste Videos der gemerkten Kanaele
      win.yt = { data: { fav: [], recent: [], ch: [] }, now: null, view: "", key: null, res: null, wait: "", error: "", feeds: {}, channel: null };
      win.titleExtra = "";
      const input = body.querySelector("[data-yt-in]");
      const go = () => this.ytGo(win, input.value);
      input.addEventListener("keydown", (event) => {
        event.stopPropagation();
        if (event.key === "Enter") {
          event.preventDefault();
          go();
        }
      });
      // Eingefuegter Link: gleich abspielen
      input.addEventListener("paste", (event) => {
        const text = (event.clipboardData && event.clipboardData.getData("text")) || "";
        const hit = ytParse(text);
        if (hit && (hit.v || hit.l || hit.ch)) {
          event.preventDefault();
          this.ytGo(win, text);
        }
      });
      body.addEventListener("click", (event) => {
        const drop = event.target.closest("[data-yt-del]");
        const channel = event.target.closest("[data-yt-ch]");
        const card = event.target.closest("[data-yt-item]");
        if (drop) {
          this.ytRemove(win, drop.dataset.ytDel);
          return;
        }
        if (channel) {
          this.ytChannel(win, channel.dataset.ytCh);
          return;
        }
        if (card) {
          const [v, l] = card.dataset.ytItem.split("|");
          const hit = !l && this.ytKnown(win).find((one) => one.v === v);
          this.ytPlay(win, { v, l, s: 0, t: hit ? hit.t : "", c: hit ? hit.c : "" });
          return;
        }
        const btn = event.target.closest("[data-yt]");
        if (!btn) return;
        if (btn.dataset.yt === "home") this.ytBack(win);
        else if (btn.dataset.yt === "more") this.ytSearch(win, win.yt.res && win.yt.res.q, true);
        else if (btn.dataset.yt === "setup") this.ytSetup(win, "");
        else if (btn.dataset.yt === "save-key") this.ytSaveKey(win);
        else if (btn.dataset.yt === "drop-key") this.ytSaveKey(win, true);
        else if (btn.dataset.yt === "outside") this.ytTab(`https://www.youtube.com/results?search_query=${encodeURIComponent(btn.dataset.q || "")}`);
        else if (btn.dataset.yt === "fav") this.ytFav(win);
        else if (btn.dataset.yt === "follow") this.ytFollow(win);
        else if (btn.dataset.yt === "add") this.ytAdd(win);
        else if (btn.dataset.yt === "clear") this.ytClear(win, btn);
        else if (btn.dataset.yt === "refresh") this.ytFeeds(win, true);
        else if (btn.dataset.yt === "uploads" && win.yt.channel && win.yt.channel.id) this.ytPlay(win, { v: "", l: `UU${win.yt.channel.id.slice(2)}`, s: 0, t: win.yt.channel.n });
        else if (btn.dataset.yt === "open") this.ytOutside(win);
      });
      // Link aus einem anderen Tab hineinziehen
      const link = (event) => event.dataTransfer && [...event.dataTransfer.types].some((type) => type === "text/uri-list" || type === "text/plain");
      body.addEventListener("dragover", (event) => {
        if (!link(event)) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = "copy";
      });
      body.addEventListener("drop", (event) => {
        if (!link(event)) return;
        event.preventDefault();
        event.stopPropagation();
        this.ytGo(win, (event.dataTransfer.getData("text/uri-list") || event.dataTransfer.getData("text/plain")).split("\n")[0]);
      });
      win.ytBlur = this.frontOnFrame(win, () => win.ytFrame);
      window.addEventListener("blur", win.ytBlur);
      win.ytMessage = (event) => this.ytMessage(win, event);
      window.addEventListener("message", win.ytMessage);
      this.ytHome(win);
      this.ytLoad(win);
    }

    ytAdmin() {
      const hass = this.hass;
      return !!(hass && hass.user && hass.user.is_admin);
    }

    ytClose(win) {
      window.removeEventListener("blur", win.ytBlur);
      window.removeEventListener("message", win.ytMessage);
      this.ytStop(win);
      win.ytEls = null;
    }

    ytStop(win) {
      window.clearInterval(win.ytHello);
      if (win.ytFrame) win.ytFrame.src = "about:blank";
      win.ytFrame = null;
      const play = win.ytEls && win.ytEls.querySelector(".yt-play");
      if (play) play.replaceChildren();
    }

    /** Favoriten und Verlauf: je Benutzer in Home Assistant gespeichert. */
    async ytLoad(win) {
      const clean = (raw) =>
        (Array.isArray(raw) ? raw : [])
          .filter((one) => isObj(one))
          .map((one) => ({
            v: YT_VIDEO.test(one.v) ? one.v : "",
            l: YT_LIST.test(one.l) ? one.l : "",
            t: typeof one.t === "string" ? one.t.slice(0, 160) : "",
            c: typeof one.c === "string" ? one.c.slice(0, 80) : "",
            p: YT_VIDEO.test(one.p) ? one.p : "",
          }))
          .filter((one) => one.v || one.l)
          .slice(0, YT_MAX);
      try {
        const result = await this.hass.callWS({ type: "frontend/get_user_data", key: YT_KEY });
        const value = (result && result.value) || {};
        if (!win.yt) return;
        const channels = (Array.isArray(value.ch) ? value.ch : [])
          .filter((one) => isObj(one) && YT_CHANNEL.test(one.id))
          .map((one) => ({ id: one.id, n: typeof one.n === "string" ? one.n.slice(0, 80) : "", p: YT_PICTURE.test(one.p) ? one.p : "" }))
          .slice(0, YT_CHANNELS_MAX);
        // Was in der Zwischenzeit angesehen oder gemerkt wurde, bleibt
        const early = win.yt.data;
        const join = (now, old, key) => now.concat(old.filter((one) => !now.some((other) => key(other) === key(one))));
        win.yt.data = {
          fav: join(early.fav, clean(value.fav), (one) => this.ytKey(one)),
          recent: join(early.recent, clean(value.recent), (one) => this.ytKey(one)),
          ch: join(early.ch, channels, (one) => one.id),
        };
      } catch (err) {
        /* ohne Listen */
      }
      if (!win.yt || !win.ytEls) return;
      win.yt.ready = true;
      this.ytPaint(win);
      this.ytFeeds(win);
      if (win.yt.now) this.ytBar(win);
    }

    ytSave(win) {
      if (!win.yt.ready) return;
      this.hass.callWS({ type: "frontend/set_user_data", key: YT_KEY, value: win.yt.data }).catch(() => null);
    }

    ytKey(one) {
      return `${one.v || ""}|${one.l || ""}`;
    }

    /** Eingabe: Link abspielen, sonst bei YouTube suchen (neuer Tab). */
    ytGo(win, raw) {
      const hit = ytParse(raw);
      const input = win.ytEls.querySelector("[data-yt-in]");
      if (!hit) return;
      if (hit.v || hit.l) {
        input.value = "";
        input.blur();
        this.ytPlay(win, hit);
        return;
      }
      if (hit.ch) {
        input.value = "";
        input.blur();
        this.ytChannel(win, hit.ch, true);
        return;
      }
      if (hit.bad) {
        this.ytMsg(win, this.t.yt_only);
        return;
      }
      if (hit.page) {
        this.ytMsg(win, this.t.yt_page);
        return;
      }
      this.ytSearch(win, hit.q);
    }

    /* Kanaele (1.6.5): ohne API-Schluessel, ueber den oeffentlichen Feed von YouTube */

    /** Alle Videos, deren Titel gerade bekannt sind (Suche, Kanaele). */
    ytKnown(win) {
      const yt = win.yt;
      return ((yt.res && yt.res.items) || []).concat((yt.channel && yt.channel.items) || [], ...Object.values(yt.feeds).map((one) => one.items));
    }

    /** Antwort des Servers: nur gueltige Videos. */
    ytVideos(raw) {
      return (Array.isArray(raw) ? raw : []).filter((one) => isObj(one) && YT_VIDEO.test(one.v));
    }

    /**
     * Einen Kanal oeffnen. ref: "@name", "c/name", "user/name" oder die ID;
     * add: aus einem Link - der Kanal wird gleich gemerkt.
     */
    async ytChannel(win, ref, add) {
      const yt = win.yt;
      this.ytStop(win);
      yt.now = null;
      yt.view = "channel";
      const known = yt.data.ch.find((one) => one.id === ref);
      const channel = { id: known ? known.id : "", n: known ? known.n : ref.replace(/^(c|user)\//, ""), p: known ? known.p : "", items: known && yt.feeds[ref] ? yt.feeds[ref].items : [], busy: true, error: "" };
      yt.channel = channel;
      this.ytMsg(win, "");
      this.ytPaint(win);
      this.ytBar(win);
      const here = () => win.ytEls && yt.channel === channel;
      try {
        if (!known) {
          const found = await this.hass.callWS({ type: "ha_style_hub/youtube_channel", ref });
          if (!here() || !YT_CHANNEL.test(found.id)) return;
          channel.id = found.id;
          channel.n = String(found.name || channel.n).slice(0, 80);
          channel.p = YT_PICTURE.test(found.picture) ? found.picture : "";
          const there = yt.data.ch.some((one) => one.id === channel.id);
          if (add && !there) this.ytFollow(win);
          else this.ytPaint(win);
        }
        const answer = (await this.hass.callWS({ type: "ha_style_hub/youtube_feed", channels: [channel.id] }))[channel.id] || {};
        if (!here()) return;
        if (answer.error) throw { code: answer.error };
        channel.items = this.ytVideos(answer.items);
        if (answer.name && !channel.n) channel.n = String(answer.name).slice(0, 80);
        yt.feeds[channel.id] = { items: channel.items };
      } catch (err) {
        channel.error = this.t[`yt_err_${err && err.code}`] || this.t.yt_err_channel_failed;
      }
      channel.busy = false;
      if (here()) this.ytPaint(win);
    }

    /** Den offenen Kanal merken oder nicht mehr merken. */
    ytFollow(win) {
      const yt = win.yt;
      const channel = yt.channel;
      if (!channel || !channel.id) return;
      const at = yt.data.ch.findIndex((one) => one.id === channel.id);
      if (at >= 0) {
        yt.data.ch.splice(at, 1);
      } else if (yt.data.ch.length >= YT_CHANNELS_MAX) {
        this.ytMsg(win, this.t.yt_ch_full);
        return;
      } else {
        yt.data.ch.unshift({ id: channel.id, n: channel.n, p: channel.p });
        this.ytMsg(win, this.t.yt_ch_added);
        window.clearTimeout(win.ytMsgOff);
        win.ytMsgOff = window.setTimeout(() => win.ytEls && this.ytMsg(win, ""), 4000);
      }
      this.ytSave(win);
      this.ytPaint(win);
    }

    /** "Kanal hinzufuegen": Eingabefeld oben, mit Hinweis. */
    ytAdd(win) {
      const input = win.ytEls.querySelector("[data-yt-in]");
      this.ytMsg(win, this.t.yt_ch_how);
      input.focus();
    }

    /** Die neuesten Videos der gemerkten Kanaele holen. */
    async ytFeeds(win, force) {
      const yt = win.yt;
      const ids = yt.data.ch.map((one) => one.id);
      if (!ids.length || yt.feedBusy || (!force && yt.feedAt && Date.now() - yt.feedAt < 600000)) return;
      yt.feedBusy = true;
      this.ytPaint(win);
      try {
        const answer = await this.hass.callWS({ type: "ha_style_hub/youtube_feed", channels: ids });
        ids.forEach((id) => {
          const one = answer[id];
          if (one && !one.error) yt.feeds[id] = { items: this.ytVideos(one.items) };
        });
        yt.feedError = ids.every((id) => !answer[id] || answer[id].error) ? this.t[`yt_err_${answer[ids[0]] && answer[ids[0]].error}`] || this.t.yt_err_channel_failed : "";
        yt.feedAt = Date.now();
      } catch (err) {
        yt.feedError = this.t.yt_err_channel_failed;
      }
      yt.feedBusy = false;
      if (win.ytEls) this.ytPaint(win);
    }

    /** Verlauf leeren: der Knopf fragt einmal nach. */
    ytClear(win, btn) {
      if (!btn.hasAttribute("data-sure")) {
        btn.setAttribute("data-sure", "");
        btn.querySelector("span").textContent = this.t.yt_clear_sure;
        window.setTimeout(() => {
          if (!btn.isConnected) return;
          btn.removeAttribute("data-sure");
          btn.querySelector("span").textContent = this.t.yt_clear;
        }, 4000);
        return;
      }
      win.yt.data.recent = [];
      this.ytSave(win);
      this.ytPaint(win);
    }

    /** Eine Karte fuer ein Video (Suche, Kanal, neue Videos). */
    ytCard(one, o) {
      const t = this.t;
      const length = one.live ? t.yt_live : this.ytLength(one.sec);
      const badge = length || (o && o.fresh ? t.yt_new : "");
      return `
          <div class="yt-card">
            <button class="yt-item" data-yt-item="${esc(one.v)}|" title="${esc(one.t)}">
              <span class="yt-th"><img src="https://i.ytimg.com/vi/${esc(one.v)}/mqdefault.jpg" alt="" loading="lazy" referrerpolicy="no-referrer" />${badge ? `<em${one.live ? ' class="live"' : !length ? ' class="new"' : ""}>${esc(badge)}</em>` : ""}</span>
              <b>${esc(one.t)}</b>${o && o.bare ? "" : `<small>${esc(one.c)}</small>`}<small>${esc(this.ytFacts(one))}</small>
            </button>
          </div>`;
    }

    ytAvatar(one) {
      return one.p
        ? `<img class="yt-ava" src="${esc(one.p)}" alt="" loading="lazy" referrerpolicy="no-referrer" />`
        : `<span class="yt-ava">${esc((one.n || "?").replace(/^@/, "").charAt(0).toUpperCase() || "?")}</span>`;
    }

    /** Neu = in den letzten drei Tagen erschienen und noch nicht angesehen. */
    ytFresh(win, one) {
      const time = Date.parse(one.date);
      return !!time && Date.now() - time < 3 * 86400000 && !win.yt.data.recent.some((other) => other.v === one.v);
    }

    ytPaintChannel(win, home) {
      const t = this.t;
      const one = win.yt.channel;
      const on = win.yt.data.ch.some((other) => other.id === one.id);
      const cards = one.items.map((video) => this.ytCard(video, { bare: true, fresh: this.ytFresh(win, video) })).join("");
      home.innerHTML = `
        <div class="yt-chh">${this.ytAvatar(one)}<div class="yt-cht"><b>${esc(one.n)}</b><small>${esc(t.yt_ch_newest)}</small></div>
          ${one.id ? `<button class="yt-btn${on ? "" : " main"}" data-yt="follow" aria-pressed="${on}"><ha-icon icon="${on ? "mdi:check" : "mdi:plus"}"></ha-icon><span>${esc(on ? t.yt_ch_on : t.yt_ch_follow)}</span></button>
          <button class="yt-btn" data-yt="uploads"><ha-icon icon="mdi:playlist-play"></ha-icon><span>${esc(t.yt_ch_all)}</span></button>` : ""}
        </div>
        ${cards ? `<div class="yt-grid">${cards}</div>` : ""}
        ${one.error ? `<p class="yt-wait yt-bad">${esc(one.error)}</p>` : one.busy && !cards ? `<p class="yt-wait">${esc(t.yt_ch_loading)}</p>` : !cards ? `<p class="yt-wait">${esc(t.yt_empty)}</p>` : ""}`;
    }

    /* Suche: laeuft auf dem Server ueber die offizielle YouTube Data API */

    async ytSearch(win, q, more) {
      const yt = win.yt;
      const hass = this.hass;
      if (!q || !hass) return;
      const old = more && yt.res && yt.res.q === q ? yt.res : null;
      if (old && (old.busy || !old.next)) return;
      if (!old) {
        this.ytStop(win);
        yt.now = null;
        yt.res = { q, items: [], next: "", busy: true, error: "" };
        yt.view = "search";
        win.ytEls.querySelector("[data-yt-in]").value = q;
      }
      const res = yt.res;
      res.busy = true;
      res.error = "";
      this.ytMsg(win, "");
      this.ytPaint(win);
      this.ytBar(win);
      try {
        if (yt.key !== true) yt.key = (await hass.callWS({ type: "ha_style_hub/youtube_info" })).key === true;
        if (!win.ytEls || yt.res !== res) return;
        if (!yt.key) {
          yt.res = null;
          this.ytSetup(win, q);
          return;
        }
        const answer = await hass.callWS({ type: "ha_style_hub/youtube_search", query: q, page: old ? old.next : "", language: String(hass.language || "").slice(0, 10) });
        const items = (Array.isArray(answer.items) ? answer.items : []).filter((one) => isObj(one) && YT_VIDEO.test(one.v) && !res.items.some((other) => other.v === one.v));
        res.items = res.items.concat(items);
        res.next = typeof answer.next === "string" ? answer.next : "";
      } catch (err) {
        const code = err && err.code;
        res.error = this.t[`yt_err_${code}`] || this.t.yt_err_failed;
        if (code === "no_key") yt.key = false;
      }
      res.busy = false;
      if (!win.ytEls || yt.res !== res) return;
      this.ytPaint(win);
      this.ytBar(win);
    }

    /** Suche einrichten: der eigene API-Schluessel (nur Administratoren). */
    ytSetup(win, q) {
      this.ytStop(win);
      win.yt.now = null;
      win.yt.view = "setup";
      win.yt.wait = q || "";
      win.yt.error = "";
      this.ytMsg(win, "");
      this.ytPaint(win);
      this.ytBar(win);
      if (win.yt.key === null) {
        this.hass
          .callWS({ type: "ha_style_hub/youtube_info" })
          .then((info) => {
            win.yt.key = info.key === true;
            if (win.ytEls && win.yt.view === "setup") this.ytPaint(win);
          })
          .catch(() => null);
      }
    }

    async ytSaveKey(win, drop) {
      const yt = win.yt;
      const input = win.ytEls.querySelector("[data-yt-key]");
      const key = drop ? "" : input ? input.value.trim() : "";
      if (!drop && !key) return;
      const buttons = win.ytEls.querySelectorAll('[data-yt="save-key"], [data-yt="drop-key"]');
      buttons.forEach((b) => (b.disabled = true));
      const error = win.ytEls.querySelector(".yt-err");
      error.textContent = drop ? "" : this.t.yt_checking;
      try {
        const answer = await this.hass.callWS({ type: "ha_style_hub/youtube_key", key });
        yt.key = answer.key === true;
        if (!win.ytEls) return;
        if (yt.key && yt.wait) {
          const q = yt.wait;
          yt.wait = "";
          this.ytSearch(win, q);
          return;
        }
        if (yt.key) {
          this.ytHome(win);
          this.ytMsg(win, this.t.yt_ready);
          return;
        }
        this.ytPaint(win);
      } catch (err) {
        if (!win.ytEls) return;
        buttons.forEach((b) => (b.disabled = false));
        error.textContent = this.t[`yt_err_${err && err.code}`] || this.t.yt_err_failed;
      }
    }

    /** Zurueck: vom Video zu den Ergebnissen, sonst zur Uebersicht. */
    ytBack(win) {
      if (win.yt.now && ((win.yt.view === "search" && win.yt.res) || (win.yt.view === "channel" && win.yt.channel))) {
        this.ytStop(win);
        win.yt.now = null;
        this.ytMsg(win, "");
        this.ytBar(win);
        const home = win.ytEls.querySelector(".yt-home");
        if (win.yt.view === "channel") this.ytPaint(win);
        home.scrollTop = win.yt.scroll || 0;
        return;
      }
      this.ytHome(win);
    }

    ytTab(url) {
      window.open(url, "_blank", "noopener,noreferrer");
    }

    ytOutside(win) {
      const now = win.yt.now;
      if (!now && win.yt.view === "channel" && win.yt.channel && win.yt.channel.id) this.ytTab(`https://www.youtube.com/channel/${win.yt.channel.id}`);
      else if (!now) this.ytTab("https://www.youtube.com/");
      else if (now.v) this.ytTab(`https://www.youtube.com/watch?v=${now.v}${now.l ? `&list=${now.l}` : ""}`);
      else this.ytTab(`https://www.youtube.com/playlist?list=${now.l}`);
    }

    ytPlay(win, one) {
      if (!win.yt.now) win.yt.scroll = win.ytEls.querySelector(".yt-home").scrollTop;
      if (win.yt.view === "setup") win.yt.view = "";
      this.ytStop(win);
      const body = win.ytEls;
      const play = body.querySelector(".yt-play");
      const known = win.yt.data.fav.concat(win.yt.data.recent).find((other) => this.ytKey(other) === this.ytKey(one));
      win.yt.now = { v: one.v || "", l: one.l || "", t: (known && known.t) || one.t || "", c: (known && known.c) || one.c || "", p: (known && known.p) || "" };
      const query = new URLSearchParams({ autoplay: "1", rel: "0", playsinline: "1", enablejsapi: "1", origin: window.location.origin });
      if (one.l) query.set("list", one.l);
      if (one.s > 0) query.set("start", String(one.s));
      const lang = this.hass && this.hass.language;
      if (lang && /^[a-zA-Z-]{2,10}$/.test(lang)) query.set("hl", lang);
      const frame = document.createElement("iframe");
      frame.setAttribute("sandbox", "allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox");
      frame.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture; fullscreen");
      // YouTube verlangt den Ursprung als Referer (sonst Fehler 153); Pfad und Token gehen nie mit
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      frame.title = this.t.tool_youtube;
      frame.src = `${YT_ORIGIN}/embed/${one.v || "videoseries"}?${query}`;
      play.replaceChildren(frame);
      win.ytFrame = frame;
      let tries = 0;
      win.ytHello = window.setInterval(() => {
        tries += 1;
        if (tries > 30 || win.ytFrame !== frame) {
          window.clearInterval(win.ytHello);
          return;
        }
        try {
          frame.contentWindow.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), YT_ORIGIN);
        } catch (err) {
          /* noch nicht geladen */
        }
      }, 500);
      this.ytMsg(win, "");
      this.ytBar(win);
      this.ytSeen(win);
    }

    /** Nachrichten des Players: nur vom eigenen iframe und nur als Text. */
    ytMessage(win, event) {
      if (!win.ytFrame || event.source !== win.ytFrame.contentWindow || event.origin !== YT_ORIGIN) return;
      let data = null;
      try {
        data = typeof event.data === "string" && event.data.length < 200000 ? JSON.parse(event.data) : null;
      } catch (err) {
        return;
      }
      if (!isObj(data) || !win.yt.now) return;
      if (data.event === "initialDelivery") window.clearInterval(win.ytHello);
      if (data.event === "onError") {
        this.ytMsg(win, this.t.yt_blocked);
        return;
      }
      const video = isObj(data.info) && isObj(data.info.videoData) ? data.info.videoData : null;
      if (!video || typeof video.title !== "string" || !video.title) return;
      const now = win.yt.now;
      const id = YT_VIDEO.test(video.video_id) ? video.video_id : "";
      if (now.v && !now.l && id !== now.v) return;
      const title = video.title.slice(0, 160);
      const channel = typeof video.author === "string" ? video.author.slice(0, 80) : "";
      if (now.t === title && now.c === channel) return;
      now.t = title;
      now.c = channel;
      if (!now.p) now.p = id;
      win.yt.data.fav.concat(win.yt.data.recent).forEach((one) => {
        if (this.ytKey(one) === this.ytKey(now)) Object.assign(one, { t: now.t, c: now.c, p: now.p });
      });
      this.ytSave(win);
      this.ytBar(win);
    }

    ytSeen(win) {
      const now = win.yt.now;
      const list = win.yt.data.recent.filter((one) => this.ytKey(one) !== this.ytKey(now));
      list.unshift(Object.assign({}, now));
      win.yt.data.recent = list.slice(0, 24);
      this.ytSave(win);
    }

    ytFav(win) {
      const now = win.yt.now;
      if (!now) return;
      const fav = win.yt.data.fav;
      const at = fav.findIndex((one) => this.ytKey(one) === this.ytKey(now));
      if (at >= 0) fav.splice(at, 1);
      else fav.unshift(Object.assign({}, now));
      win.yt.data.fav = fav.slice(0, YT_MAX);
      this.ytSave(win);
      this.ytBar(win);
    }

    ytRemove(win, raw) {
      const cut = raw.indexOf(":");
      if (raw.slice(0, cut) === "ch") {
        win.yt.data.ch = win.yt.data.ch.filter((one) => one.id !== raw.slice(cut + 1));
        this.ytSave(win);
        this.ytPaint(win);
        return;
      }
      const list = raw.slice(0, cut) === "fav" ? "fav" : "recent";
      win.yt.data[list] = win.yt.data[list].filter((one) => this.ytKey(one) !== raw.slice(cut + 1));
      this.ytSave(win);
      this.ytPaint(win);
    }

    ytBar(win) {
      const body = win.ytEls;
      const t = this.t;
      const now = win.yt.now;
      const on = !!now && win.yt.data.fav.some((one) => this.ytKey(one) === this.ytKey(now));
      body.querySelector(".yt-home").hidden = !!now;
      body.querySelector(".yt-play").hidden = !now;
      const back = body.querySelector('[data-yt="home"]');
      back.disabled = !now && !win.yt.view;
      back.title = now && win.yt.view === "search" ? t.yt_to_results : now && win.yt.view === "channel" ? t.yt_to_channel : t.yt_home;
      back.setAttribute("aria-label", back.title);
      const fav = body.querySelector('[data-yt="fav"]');
      fav.disabled = !now;
      fav.setAttribute("aria-pressed", String(on));
      fav.title = on ? t.yt_unfav : t.yt_fav;
      fav.setAttribute("aria-label", fav.title);
      fav.querySelector("ha-icon").setAttribute("icon", on ? "mdi:star" : "mdi:star-outline");
      const title = now && now.t ? `${now.t} – ${t.tool_youtube}` : "";
      if (win.titleExtra !== title) {
        win.titleExtra = title;
        this.renderWindows();
      }
    }

    ytHome(win) {
      this.ytStop(win);
      win.yt.now = null;
      win.yt.view = "";
      win.yt.res = null;
      win.yt.channel = null;
      win.ytEls.querySelector("[data-yt-in]").value = "";
      this.ytMsg(win, "");
      this.ytPaint(win);
      this.ytBar(win);
      if (win.yt.ready) this.ytFeeds(win);
    }

    /** "1:02:03" */
    ytLength(sec) {
      const n = Math.max(0, Math.round(num(sec, 0)));
      if (!n) return "";
      const h = Math.floor(n / 3600);
      const m = Math.floor((n % 3600) / 60);
      return `${h ? `${h}:${String(m).padStart(2, "0")}` : m}:${String(n % 60).padStart(2, "0")}`;
    }

    /** "1,2 Mio. Aufrufe · vor 3 Monaten" */
    ytFacts(one) {
      const lang = (this.hass && this.hass.language) || undefined;
      const out = [];
      try {
        if (typeof one.views === "number") out.push(this.t.yt_views.replace("{n}", new Intl.NumberFormat(lang, { notation: "compact", maximumFractionDigits: 1 }).format(one.views)));
        const time = Date.parse(one.date);
        if (time) {
          const days = Math.max(0, (Date.now() - time) / 86400000);
          const [value, unit] = days < 1 ? [Math.floor(days * 24), "hour"] : days < 7 ? [Math.floor(days), "day"] : days < 31 ? [Math.floor(days / 7), "week"] : days < 365 ? [Math.floor(days / 30.44), "month"] : [Math.floor(days / 365.25) || 1, "year"];
          out.push(new Intl.RelativeTimeFormat(lang, { numeric: "always" }).format(-Math.max(1, value), unit));
        }
      } catch (err) {
        /* ohne */
      }
      return out.join(" · ");
    }

    ytPaintSearch(win, home) {
      const t = this.t;
      const res = win.yt.res;
      const cards = res.items.map((one) => this.ytCard(one)).join("");
      const top = home.scrollTop;
      home.innerHTML = `
        <div class="yt-rh"><h5>${esc(t.yt_results.replace("{q}", res.q))}</h5><button class="yt-lk" data-yt="outside" data-q="${esc(res.q)}"><ha-icon icon="mdi:open-in-new"></ha-icon>${esc(t.yt_outside)}</button></div>
        ${cards ? `<div class="yt-grid">${cards}</div>` : ""}
        ${res.busy ? `<p class="yt-wait">${esc(t.yt_loading)}</p>` : res.error ? `<p class="yt-wait yt-bad">${esc(res.error)}</p>` : !cards ? `<p class="yt-wait">${esc(t.yt_empty)}</p>` : ""}
        ${!res.busy && res.next ? `<div class="yt-more"><button class="yt-btn" data-yt="more">${esc(t.yt_more)}</button></div>` : ""}`;
      home.scrollTop = res.items.length ? top : 0;
    }

    ytPaintSetup(win, home) {
      const t = this.t;
      const q = win.yt.wait;
      const outside = q ? `<button class="yt-lk" data-yt="outside" data-q="${esc(q)}"><ha-icon icon="mdi:open-in-new"></ha-icon>${esc(t.yt_outside_once)}</button>` : "";
      const link = (url, text) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${esc(text)}</a>`;
      if (!this.ytAdmin()) {
        home.innerHTML = `<div class="yt-set"><b>${esc(t.yt_setup)}</b><p>${esc(t.yt_setup_user)}</p>${outside}</div>`;
        return;
      }
      home.innerHTML = `
        <div class="yt-set">
          <b>${esc(t.yt_setup)}</b>
          <p>${esc(t.yt_setup_why)}</p>
          <ol>
            <li>${esc(t.yt_step1)} ${link("https://console.cloud.google.com/apis/library/youtube.googleapis.com", t.yt_step1_link)}</li>
            <li>${esc(t.yt_step2)} ${link("https://console.cloud.google.com/apis/credentials", t.yt_step2_link)}</li>
            <li>${esc(t.yt_step3)}</li>
          </ol>
          <div class="yt-kr">
            <input type="password" data-yt-key autocomplete="off" spellcheck="false" placeholder="${esc(win.yt.key ? t.yt_key_there : "AIza…")}" aria-label="${esc(t.yt_key)}" />
            <button class="yt-btn main" data-yt="save-key">${esc(q ? t.yt_key_save_go : t.yt_key_save)}</button>
            ${win.yt.key ? `<button class="yt-btn" data-yt="drop-key">${esc(t.yt_key_drop)}</button>` : ""}
          </div>
          <p class="yt-err" role="status"></p>
          <p class="yt-note">${esc(t.yt_key_note)} ${link("https://www.youtube.com/t/terms", t.yt_terms)} · ${link("https://policies.google.com/privacy", t.yt_policy)}</p>
          ${outside}
        </div>`;
      const input = home.querySelector("[data-yt-key]");
      input.addEventListener("keydown", (event) => {
        event.stopPropagation();
        if (event.key === "Enter") this.ytSaveKey(win);
      });
    }

    ytPaint(win) {
      const t = this.t;
      const home = win.ytEls && win.ytEls.querySelector(".yt-home");
      if (!home) return;
      if (win.yt.view === "search" && win.yt.res) {
        this.ytPaintSearch(win, home);
        return;
      }
      if (win.yt.view === "setup") {
        this.ytPaintSetup(win, home);
        return;
      }
      if (win.yt.view === "channel" && win.yt.channel) {
        this.ytPaintChannel(win, home);
        return;
      }
      const card = (list) => (one) => {
        const thumb = one.v || one.p;
        const name = one.t || (one.v ? one.v : t.yt_playlist);
        return `
          <div class="yt-card">
            <button class="yt-item" data-yt-item="${esc(this.ytKey(one))}" title="${esc(name)}">
              <span class="yt-th">${thumb ? `<img src="https://i.ytimg.com/vi/${esc(thumb)}/mqdefault.jpg" alt="" loading="lazy" referrerpolicy="no-referrer" />` : '<ha-icon icon="mdi:playlist-play"></ha-icon>'}${one.l ? `<em><ha-icon icon="mdi:playlist-play"></ha-icon>${esc(t.yt_playlist)}</em>` : ""}</span>
              <b>${esc(name)}</b><small>${esc(one.c)}</small>
            </button>
            <button class="yt-del" data-yt-del="${list}:${esc(this.ytKey(one))}" title="${esc(t.yt_remove)}" aria-label="${esc(t.yt_remove)}: ${esc(name)}"><ha-icon icon="mdi:close"></ha-icon></button>
          </div>`;
      };
      const { fav, recent, ch } = win.yt.data;
      const top = home.scrollTop;
      const fresh = ch
        .reduce((all, one) => all.concat((win.yt.feeds[one.id] || { items: [] }).items), [])
        .sort((a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0))
        .slice(0, 12);
      const channels = `
        <div class="yt-sec"><h5>${esc(t.yt_chs)}</h5></div>
        <div class="yt-chs">${ch
          .map((one) => `<div class="yt-ch"><button data-yt-ch="${esc(one.id)}" title="${esc(one.n)}">${this.ytAvatar(one)}<span>${esc(one.n)}</span></button><button class="yt-del" data-yt-del="ch:${esc(one.id)}" title="${esc(t.yt_remove)}" aria-label="${esc(t.yt_remove)}: ${esc(one.n)}"><ha-icon icon="mdi:close"></ha-icon></button></div>`)
          .join("")}<div class="yt-ch"><button data-yt="add"><span class="yt-ava yt-plus"><ha-icon icon="mdi:plus"></ha-icon></span><span>${esc(t.yt_ch_add)}</span></button></div></div>
        ${ch.length ? `<div class="yt-sec"><h5>${esc(t.yt_news)}</h5><button class="yt-lk" data-yt="refresh"${win.yt.feedBusy ? " disabled" : ""}><ha-icon icon="mdi:refresh"></ha-icon><span>${esc(t.yt_refresh)}</span></button></div>${fresh.length ? `<div class="yt-grid">${fresh.map((one) => this.ytCard(one, { fresh: this.ytFresh(win, one) })).join("")}</div>` : `<p class="yt-wait${win.yt.feedError ? " yt-bad" : ""}">${esc(win.yt.feedBusy ? t.yt_ch_loading : win.yt.feedError || t.yt_empty)}</p>`}` : ""}`;
      home.innerHTML = `
        <div class="yt-hero"><ha-icon icon="mdi:youtube"></ha-icon><div><b>${esc(t.yt_hero)}</b><p>${esc(t.yt_hint)}</p></div></div>
        ${channels}
        ${fav.length ? `<h5>${esc(t.yt_favs)}</h5><div class="yt-grid">${fav.map(card("fav")).join("")}</div>` : ""}
        ${recent.length ? `<div class="yt-sec"><h5>${esc(t.yt_recent)}</h5><button class="yt-lk" data-yt="clear"><ha-icon icon="mdi:delete-sweep-outline"></ha-icon><span>${esc(t.yt_clear)}</span></button></div><div class="yt-grid">${recent.map(card("recent")).join("")}</div>` : ""}
        <p class="yt-note">${esc(t.yt_privacy)}</p>`;
      home.scrollTop = top;
    }

    ytMsg(win, text) {
      const msg = win.ytEls && win.ytEls.querySelector(".yt-msg");
      if (!msg) return;
      msg.textContent = text;
      msg.hidden = !text;
    }

    /* --- File editor (1.6.4): Code-Dateien aus dem Explorer bearbeiten */

    /**
     * Code-Dateien oeffnen sich im File editor von Home Assistant (App
     * core_configurator) in einem Fenster des Desktops. Das Fenster laedt die
     * Ingress-Adresse der App direkt (gleicher Ursprung) - mit ?loadfile=, so
     * wie es der Configurator vorsieht. Ist das Fenster schon offen, bekommt
     * es die Datei ueber seine eigene Funktion loadfile() (fragt selbst nach,
     * wenn noch etwas ungespeichert ist).
     */
    exKind(one) {
      if (!one || one.dir) return "dir";
      if (EX_IMAGE.test(one.name)) return "image";
      const dot = one.name.lastIndexOf(".");
      if (CODE_FILE.test(one.name) || dot <= 0) return "code";
      return "file";
    }

    /** Infos zur App File editor (zwischengespeichert fuer 20 Sekunden). */
    async edInfo(force) {
      if (!force && this.edCache && Date.now() - this.edCache.at < 20000) return this.edCache;
      const hass = this.hass;
      let info = null;
      try {
        const i = await hass.callWS({ type: "supervisor/api", endpoint: `/addons/${EDITOR_SLUG}/info`, method: "get" });
        info = { name: i.name, state: i.state, url: i.ingress_url, version: i.version, enforce: !(i.options && i.options.enforce_basepath === false) };
      } catch (err) {
        try {
          const i = await hass.callWS({ type: "supervisor/ingress/info", slug: EDITOR_SLUG });
          info = { name: i.name, state: i.state, url: i.ingress_url, version: i.version, enforce: true };
        } catch (err2) {
          info = null;
        }
      }
      if (info && (!info.version || !info.url)) info = { missing: true, name: info.name };
      this.edCache = info ? Object.assign(info, { at: Date.now() }) : { none: true, at: Date.now() };
      if (info && info.name) this.edName = info.name;
      return this.edCache;
    }

    /** Ingress-Sitzung (Cookie) anlegen und am Leben halten. */
    async edSession(force) {
      const hass = this.hass;
      if (this.edSess && !force) return this.edSess;
      let session = "";
      try {
        session = (await hass.callWS({ type: "supervisor/api", endpoint: "/ingress/session", method: "post" })).session;
      } catch (err) {
        session = (await hass.callWS({ type: "supervisor/ingress/session", slug: EDITOR_SLUG })).session;
      }
      document.cookie = `ingress_session=${session};path=/api/hassio_ingress/;SameSite=Strict${location.protocol === "https:" ? ";Secure" : ""}`;
      this.edSess = session;
      if (!this.edKeep) {
        this.edKeep = window.setInterval(async () => {
          if (!this.edSess || !this.hass) return;
          try {
            await this.hass.callWS({ type: "supervisor/api", endpoint: "/ingress/validate_session", method: "post", data: { session: this.edSess } });
          } catch (err) {
            try {
              await this.hass.callWS({ type: "supervisor/ingress/validate_session", session: this.edSess });
            } catch (err2) {
              this.edSession(true).catch(() => {});
            }
          }
        }, 60000);
      }
      return session;
    }

    /** Pfad, unter dem der File editor die Datei sieht (oder ""). */
    edPath(win, name) {
      const ex = win.ex;
      const rel = this.exJoin(ex.path, name);
      if (ex.root === "config") return `/homeassistant/${rel}`;
      if (ex.root === "addons" || ex.root === "ssl" || EX_DIR.test(ex.root)) return "";
      const r = ex.roots.find((one) => one.id === ex.root);
      const base = r ? String(r.abs || "").replace(/\/+$/, "") : "";
      return base ? `${base}/${rel}` : "";
    }

    async edOpen(win, name, at) {
      const ex = win.ex;
      const t = this.t;
      const one = ex.items.find((i) => i.name === name);
      if (!one) return;
      if (one.size > EDITOR_MAX) {
        this.exMsg(win, t.ed_too_big, true);
        this.exFile(win, name, true);
        return;
      }
      this.exMsg(win, t.ed_opening);
      const info = await this.edInfo();
      if (info.none || info.missing) {
        this.exMsg(win, "");
        this.ivOpenText(win, name, info.missing ? t.ed_missing : t.ed_none);
        return;
      }
      const path = this.edPath(win, name);
      if (!path || /['\\]/.test(path)) {
        this.exMsg(win, "");
        this.ivOpenText(win, name, path ? t.ed_chars : t.ed_unmapped.replace("{name}", info.name));
        return;
      }
      if (ex.root !== "config" && info.enforce) {
        this.exMsg(win, "");
        this.ivOpenText(win, name, t.ed_basepath.replace("{name}", info.name));
        return;
      }
      if (info.state !== "started" && info.state !== "startup") {
        this.exMsg(win, "");
        const [x, y] = at || this.exCenter(win);
        this.menu(x, y, [
          { cap: t.ed_stopped.replace("{name}", info.name) },
          {
            label: t.ed_start.replace("{name}", info.name),
            icon: "mdi:play",
            run: async () => {
              this.exMsg(win, t.ed_starting.replace("{name}", info.name));
              try {
                await this.hass.callWS({ type: "supervisor/api", endpoint: `/addons/${EDITOR_SLUG}/start`, method: "post", timeout: 120 });
                await this.edInfo(true);
                this.edOpen(win, name, at);
              } catch (err) {
                this.exMsg(win, `${t.ex_failed}: ${this.exErr(err)}`, true);
              }
            },
          },
          { label: t.ed_view, icon: "mdi:eye-outline", run: () => this.ivOpenText(win, name, "") },
          { label: t.card_cancel, icon: "mdi:close", run: () => {} },
        ]);
        return;
      }
      try {
        await this.edSession();
      } catch (err) {
        this.exMsg(win, `${t.ex_failed}: ${this.exErr(err)}`, true);
        return;
      }
      this.exMsg(win, "");
      this.edShow(path, name, info);
    }

    /** Fenster des File editors oeffnen oder die Datei darin laden. */
    edShow(path, name, info) {
      const target = encodeURI(path);
      const url = `${info.url}?loadfile=${encodeURIComponent(target)}`;
      const existing = this.wins.find((one) => one.kind === "tool" && one.tool === "editor");
      if (existing) {
        existing.min = false;
        this.focus(existing);
        let done = false;
        try {
          const cw = existing.edFrame && existing.edFrame.contentWindow;
          if (cw && typeof cw.loadfile === "function" && existing.edUrl && existing.edUrl.split("?")[0] === url.split("?")[0]) {
            cw.loadfile(target, name);
            done = true;
          }
        } catch (err) {
          done = false;
        }
        if (!done && existing.edFrame) {
          existing.edUrl = url;
          existing.edFrame.src = url;
        }
        this.renderWindows();
        this.renderTaskbar();
        return;
      }
      const saved = readJson(WIN_KEY, {});
      const geo = isObj(saved) && isObj(saved["editor:"]) ? saved["editor:"] : null;
      const area = this.areaRect();
      const w = Math.round(Math.min(1200, area.w * 0.8));
      const h = Math.round(Math.min(800, area.h * 0.85));
      const win = {
        id: "teditor",
        kind: "tool",
        tool: "editor",
        path: "editor:",
        edUrl: url,
        min: false,
        max: geo ? geo.max === true : false,
        snap: "",
        x: geo ? num(geo.x, 0) : area.x + Math.round((area.w - w) / 2),
        y: geo ? num(geo.y, 0) : area.y + Math.round((area.h - h) / 3),
        w: geo && num(geo.w, 0) >= 360 ? geo.w : w,
        h: geo && num(geo.h, 0) >= 240 ? geo.h : h,
        z: 0,
      };
      this.wins.push(win);
      this.focus(win);
      this.renderWindows();
      this.renderTaskbar();
    }

    editorApp() {
      return { path: "editor:", name: this.edName || this.t.ed_title, icon: "mdi:file-document-edit-outline", color: "#3d7fd6" };
    }

    buildEditor(win, body) {
      body.innerHTML = '<div class="win-load">…</div>';
      const frame = document.createElement("iframe");
      frame.setAttribute("allow", "clipboard-read; clipboard-write; fullscreen");
      frame.title = this.editorApp().name;
      frame.src = win.edUrl;
      frame.addEventListener("load", () => {
        const loader = body.querySelector(".win-load");
        if (loader) loader.remove();
        try {
          frame.contentWindow.addEventListener(
            "pointerdown",
            () => {
              this.closePops();
              if (this.focused() !== win) {
                this.focus(win);
                this.renderWindows();
                this.renderTaskbar();
              }
            },
            true
          );
        } catch (err) {
          /* fremder Ursprung - kommt nicht vor */
        }
      });
      body.appendChild(frame);
      win.edFrame = frame;
    }

    /** Ungespeichert im File editor? (Der Configurator markiert das rot.) */
    edDirty(win) {
      try {
        const doc = win.edFrame && win.edFrame.contentDocument;
        return !!(doc && doc.querySelector(".markdirty.red"));
      } catch (err) {
        return false;
      }
    }

    exCenter(win) {
      const r = win.exEls ? win.exEls.getBoundingClientRect() : { left: 200, top: 200, width: 400, height: 300 };
      return [r.left + r.width / 2 - 120, r.top + r.height / 3];
    }

    /* --- Bildansicht (1.6.4): Bilder als Fenster ueber dem Desktop */

    /**
     * Bilder des Ordners in einer Ansicht wie "Fotos" von Windows: vor und
     * zurueck, Zoom (Mausrad, Knoepfe, zwei Finger), verschieben, drehen,
     * in Draw oeffnen, herunterladen und loeschen. Text-Dateien, die der
     * File editor nicht oeffnen kann, zeigt dieselbe Ansicht nur zum Lesen.
     */
    ivOpen(win, name) {
      const ex = win.ex;
      const list = this.exSorted(win).filter((one) => !one.dir && EX_IMAGE.test(one.name));
      const index = Math.max(0, list.findIndex((one) => one.name === name));
      if (!list.length) return;
      this.ivBuild();
      this.iv = { win, root: ex.root, base: ex.path, abs: ex.abs, list, index, mode: "image", urls: new Map(), rot: 0, scale: 1, fit: true, px: 0, py: 0, note: "" };
      this.ivShow();
    }

    ivOpenText(win, name, note) {
      const ex = win.ex;
      const one = ex.items.find((i) => i.name === name);
      if (!one) return;
      this.ivBuild();
      this.iv = { win, root: ex.root, base: ex.path, abs: ex.abs, list: [one], index: 0, mode: "text", urls: new Map(), rot: 0, scale: 1, fit: true, px: 0, py: 0, note: note || "" };
      this.ivShow();
    }

    ivBuild() {
      if (this.el.iv) {
        this.el.iv.hidden = false;
        return;
      }
      const t = this.t;
      const btn = (act, icon, label, cls) => `<button class="iv-b${cls ? ` ${cls}` : ""}" data-iv="${act}" title="${esc(label)}" aria-label="${esc(label)}"><ha-icon icon="${icon}"></ha-icon></button>`;
      const box = document.createElement("div");
      box.className = "iv";
      box.setAttribute("role", "dialog");
      box.setAttribute("aria-modal", "true");
      box.innerHTML = `
        <div class="iv-bar">
          <ha-icon class="iv-ico" icon="mdi:image-outline"></ha-icon>
          <span class="iv-name"></span><span class="iv-count"></span>
          <span class="ex-sp"></span>
          <span class="iv-zoomset">
            ${btn("out", "mdi:magnify-minus-outline", t.iv_zoom_out)}
            <button class="iv-pct" data-iv="fit" title="${esc(t.iv_fit)}"></button>
            ${btn("in", "mdi:magnify-plus-outline", t.iv_zoom_in)}
            ${btn("actual", "mdi:numeric-1-box-outline", t.iv_actual)}
            ${btn("rotate", "mdi:rotate-right", t.iv_rotate)}
            <span class="ex-div"></span>
            ${btn("draw", "mdi:draw", t.iv_draw)}
          </span>
          ${btn("tab", "mdi:open-in-new", t.iv_tab)}
          ${btn("download", "mdi:download", t.ex_download)}
          ${btn("delete", "mdi:delete-outline", t.iv_delete)}
          <span class="ex-div"></span>
          ${btn("close", "mdi:close", t.iv_close, "x")}
        </div>
        <div class="iv-note" hidden><ha-icon icon="mdi:information-outline"></ha-icon><span></span></div>
        <div class="iv-stage">
          <img class="iv-img" alt="" draggable="false" />
          <pre class="iv-text" hidden></pre>
          <div class="iv-msg" hidden></div>
          ${btn("prev", "mdi:chevron-left", t.iv_prev, "iv-nav prev")}
          ${btn("next", "mdi:chevron-right", t.iv_next, "iv-nav next")}
        </div>
        <div class="iv-foot"><span class="iv-path"></span><span class="ex-sp"></span><span class="iv-info"></span></div>`;
      this.el.dk.appendChild(box);
      this.el.iv = box;
      box.addEventListener("click", (event) => {
        const el = event.target.closest && event.target.closest("[data-iv]");
        if (el) this.ivCommand(el.dataset.iv, el);
      });
      box.addEventListener("contextmenu", (event) => {
        if (!event.target.closest("pre")) event.preventDefault();
      });
      const stage = box.querySelector(".iv-stage");
      const img = box.querySelector(".iv-img");
      // Mausrad: Zoom an der Stelle des Zeigers
      stage.addEventListener(
        "wheel",
        (event) => {
          if (!this.iv || this.iv.mode !== "image") return;
          event.preventDefault();
          this.ivZoomAt(event.deltaY < 0 ? 1.2 : 1 / 1.2, event.clientX, event.clientY);
        },
        { passive: false }
      );
      // Ziehen (verschieben), zwei Finger (Zoom), Wischen (vor/zurueck)
      const pts = new Map();
      let start = null;
      let pinch = null;
      let lastTap = 0;
      stage.addEventListener("pointerdown", (event) => {
        if (!this.iv || this.iv.mode !== "image" || event.target.closest("button")) return;
        if (event.button !== 0) return;
        event.preventDefault();
        stage.setPointerCapture(event.pointerId);
        pts.set(event.pointerId, [event.clientX, event.clientY]);
        if (pts.size === 2) {
          const [a, b] = [...pts.values()];
          pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), scale: this.iv.scale };
          start = null;
        } else if (pts.size === 1) {
          start = { x: event.clientX, y: event.clientY, px: this.iv.px, py: this.iv.py, moved: false, fit: this.iv.fit, type: event.pointerType, bg: event.target === stage };
        }
      });
      stage.addEventListener("pointermove", (event) => {
        if (!this.iv || !pts.has(event.pointerId)) return;
        pts.set(event.pointerId, [event.clientX, event.clientY]);
        if (pinch && pts.size === 2) {
          const [a, b] = [...pts.values()];
          const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
          const factor = (pinch.scale * (d / pinch.d)) / this.iv.scale;
          this.ivZoomAt(factor, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
          return;
        }
        if (!start) return;
        const dx = event.clientX - start.x;
        const dy = event.clientY - start.y;
        if (Math.abs(dx) + Math.abs(dy) > 4) start.moved = true;
        if (!start.fit) {
          this.iv.px = start.px + dx;
          this.iv.py = start.py + dy;
          this.ivPaint();
        } else {
          img.style.setProperty("--iv-swipe", `${dx}px`);
        }
      });
      const end = (event) => {
        if (!this.iv || !pts.has(event.pointerId)) return;
        pts.delete(event.pointerId);
        if (pts.size < 2) pinch = null;
        if (!start || pts.size) return;
        const done = start;
        start = null;
        img.style.removeProperty("--iv-swipe");
        const dx = event.clientX - done.x;
        if (done.fit && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(event.clientY - done.y)) {
          this.ivStep(dx < 0 ? 1 : -1);
          return;
        }
        if (!done.moved) {
          // Doppelklick / doppeltes Tippen: einpassen oder 100 %
          const now = Date.now();
          if (now - lastTap < 320) {
            lastTap = 0;
            if (this.iv.fit) this.ivZoomAt(1 / this.iv.scale, event.clientX, event.clientY);
            else this.ivFit();
          } else {
            lastTap = now;
            if (done.bg && done.type === "mouse") this.ivClose(); // Klick neben das Bild
          }
        }
      };
      stage.addEventListener("pointerup", end);
      stage.addEventListener("pointercancel", end);
      this.ivResize = new ResizeObserver(() => {
        if (this.iv && this.iv.fit) this.ivFit();
      });
      this.ivResize.observe(stage);
    }

    /** Eintrag zeigen (Bild laden, Nachbarn vorladen). */
    async ivShow() {
      const iv = this.iv;
      const box = this.el.iv;
      const t = this.t;
      if (!iv || !box) return;
      const one = iv.list[iv.index];
      if (!one) {
        this.ivClose();
        return;
      }
      const image = iv.mode === "image";
      box.dataset.mode = iv.mode;
      box.querySelector(".iv-ico").setAttribute("icon", image ? "mdi:image-outline" : fileIcon(one.name));
      box.querySelector(".iv-name").textContent = one.name;
      box.querySelector(".iv-count").textContent = image && iv.list.length > 1 ? `${iv.index + 1} / ${iv.list.length}` : "";
      const abs = `${String(iv.abs || "").replace(/\/+$/, "")}/${one.name}`;
      box.querySelector(".iv-path").textContent = `\u200e${abs}\u200e`;
      box.querySelector(".iv-path").title = abs;
      box.querySelector(".iv-zoomset").hidden = !image;
      box.querySelector('[data-iv="prev"]').hidden = !image || iv.list.length < 2;
      box.querySelector('[data-iv="next"]').hidden = !image || iv.list.length < 2;
      box.querySelector('[data-iv="delete"]').hidden = !image;
      const note = box.querySelector(".iv-note");
      note.hidden = !iv.note;
      note.querySelector("span").textContent = iv.note;
      const img = box.querySelector(".iv-img");
      const pre = box.querySelector(".iv-text");
      const msg = box.querySelector(".iv-msg");
      msg.hidden = true;
      img.hidden = !image;
      pre.hidden = image;
      const lang = (this.hass && this.hass.language) || undefined;
      const info = box.querySelector(".iv-info");
      info.textContent = `${fileSize(one.size)} · ${new Date(one.modified).toLocaleString(lang, { dateStyle: "short", timeStyle: "short" })}`;
      if (!image) {
        pre.textContent = "";
        if (one.size > TEXT_VIEW_MAX) {
          msg.textContent = t.iv_text_big;
          msg.hidden = false;
          return;
        }
        try {
          const res = await this.hass.fetchWithAuth(this.ivUrl(one.name));
          if (!res.ok) throw new Error(res.status);
          const text = await res.text();
          if (this.iv !== iv) return;
          pre.textContent = text;
          pre.scrollTop = 0;
        } catch (err) {
          msg.textContent = `${t.ex_failed}: ${this.exErr(err)}`;
          msg.hidden = false;
        }
        box.focus && box.focus();
        return;
      }
      img.removeAttribute("src");
      img.style.opacity = "0";
      try {
        const url = await this.ivBlob(one.name);
        if (this.iv !== iv || iv.list[iv.index] !== one) return;
        img.onload = () => {
          if (this.iv !== iv) return;
          iv.nw = img.naturalWidth || 1;
          iv.nh = img.naturalHeight || 1;
          iv.rot = 0;
          info.textContent = `${iv.nw} × ${iv.nh} · ${fileSize(one.size)} · ${new Date(one.modified).toLocaleString(lang, { dateStyle: "short", timeStyle: "short" })}`;
          this.ivFit();
          img.style.opacity = "1";
        };
        img.onerror = () => {
          msg.textContent = t.iv_failed;
          msg.hidden = false;
        };
        img.src = url;
      } catch (err) {
        msg.textContent = `${t.iv_failed}: ${this.exErr(err)}`;
        msg.hidden = false;
      }
      // Nachbarn vorladen
      [iv.index + 1, iv.index - 1].forEach((i) => {
        const next = iv.list[i];
        if (next && next.size <= EX_THUMB_MAX * 4) this.ivBlob(next.name).catch(() => {});
      });
    }

    ivUrl(name) {
      const iv = this.iv;
      return `${EX_FILE_URL}?root=${encodeURIComponent(iv.root)}&path=${encodeURIComponent(this.exJoin(iv.base, name))}`;
    }

    async ivBlob(name) {
      const iv = this.iv;
      if (iv.urls.has(name)) return iv.urls.get(name);
      const promise = this.hass.fetchWithAuth(this.ivUrl(name)).then(async (res) => {
        if (!res.ok) throw new Error(res.status);
        return URL.createObjectURL(await res.blob());
      });
      iv.urls.set(name, promise);
      try {
        const url = await promise;
        iv.urls.set(name, url);
        return url;
      } catch (err) {
        iv.urls.delete(name);
        throw err;
      }
    }

    /** Groesse fuer "einpassen" (kleine Bilder bleiben bei 100 %). */
    ivFitScale() {
      const iv = this.iv;
      const stage = this.el.iv.querySelector(".iv-stage").getBoundingClientRect();
      const turned = iv.rot % 180 !== 0;
      const w = turned ? iv.nh : iv.nw;
      const h = turned ? iv.nw : iv.nh;
      return Math.min(1, (stage.width - 32) / w, (stage.height - 32) / h);
    }

    ivFit() {
      const iv = this.iv;
      if (!iv || iv.mode !== "image" || !iv.nw) return;
      iv.scale = Math.max(0.01, this.ivFitScale());
      iv.fit = true;
      iv.px = 0;
      iv.py = 0;
      this.ivPaint();
    }

    ivZoomAt(factor, cx, cy) {
      const iv = this.iv;
      if (!iv || iv.mode !== "image" || !iv.nw) return;
      const next = clamp(iv.scale * factor, 0.02, 16);
      const stage = this.el.iv.querySelector(".iv-stage").getBoundingClientRect();
      const ox = (cx === undefined ? stage.left + stage.width / 2 : cx) - (stage.left + stage.width / 2);
      const oy = (cy === undefined ? stage.top + stage.height / 2 : cy) - (stage.top + stage.height / 2);
      const k = next / iv.scale;
      iv.px = ox - (ox - iv.px) * k;
      iv.py = oy - (oy - iv.py) * k;
      iv.scale = next;
      iv.fit = Math.abs(next - this.ivFitScale()) < 0.001;
      if (iv.fit) {
        iv.px = 0;
        iv.py = 0;
      }
      this.ivPaint();
    }

    ivPaint() {
      const iv = this.iv;
      const box = this.el.iv;
      const img = box.querySelector(".iv-img");
      img.style.width = `${iv.nw}px`;
      img.style.height = `${iv.nh}px`;
      img.style.transform = `translate(calc(-50% + ${iv.px}px + var(--iv-swipe, 0px)), calc(-50% + ${iv.py}px)) rotate(${iv.rot}deg) scale(${iv.scale})`;
      box.querySelector(".iv-pct").textContent = `${Math.round(iv.scale * 100)} %`;
      box.toggleAttribute("data-zoomed", !iv.fit);
    }

    ivStep(dir) {
      const iv = this.iv;
      if (!iv || iv.mode !== "image" || iv.list.length < 2) return;
      iv.index = (iv.index + dir + iv.list.length) % iv.list.length;
      this.ivShow();
    }

    ivCommand(act, el) {
      const iv = this.iv;
      const t = this.t;
      if (!iv) return;
      const one = iv.list[iv.index];
      if (act === "close") this.ivClose();
      else if (act === "prev") this.ivStep(-1);
      else if (act === "next") this.ivStep(1);
      else if (act === "in") this.ivZoomAt(1.25);
      else if (act === "out") this.ivZoomAt(1 / 1.25);
      else if (act === "fit") this.ivFit();
      else if (act === "actual") this.ivZoomAt(1 / iv.scale);
      else if (act === "rotate") {
        iv.rot = (iv.rot + 90) % 360;
        this.ivFit();
      } else if (act === "tab" && one) {
        this.ivSigned(one.name, false);
      } else if (act === "download" && one) {
        this.ivSigned(one.name, true);
      } else if (act === "draw" && one) {
        this.ivToDraw(one.name);
      } else if (act === "delete" && one) {
        const r = el ? el.getBoundingClientRect() : { left: 300, bottom: 80 };
        this.menu(Math.max(8, r.left - 180), r.bottom + 4, [
          { cap: one.name },
          { label: t.ex_delete_one.replace("{name}", one.name), icon: "mdi:delete-forever-outline", run: () => this.ivDelete() },
          { label: t.card_cancel, icon: "mdi:close", run: () => {} },
        ]);
      }
    }

    async ivSigned(name, download) {
      const iv = this.iv;
      const path = `${EX_FILE_URL}?root=${encodeURIComponent(iv.root)}&path=${encodeURIComponent(this.exJoin(iv.base, name))}${download ? "&download=1" : ""}`;
      try {
        const res = await this.hass.callWS({ type: "auth/sign_path", path, expires: 60 });
        const url = res && typeof res.path === "string" && res.path.startsWith(EX_FILE_URL) ? res.path : "";
        if (!url) return;
        if (download) {
          const a = document.createElement("a");
          a.href = url;
          a.download = name;
          document.body.appendChild(a);
          a.click();
          a.remove();
        } else {
          window.open(url, "_blank", "noopener");
        }
      } catch (err) {
        this.toast(`${this.t.ex_failed}: ${this.exErr(err)}`);
      }
    }

    /** Das Bild in Draw oeffnen - darauf malen und als Zeichnung speichern. */
    async ivToDraw(name) {
      const iv = this.iv;
      try {
        const res = await this.hass.fetchWithAuth(this.ivUrl(name));
        if (!res.ok) throw new Error(res.status);
        const blob = await res.blob();
        this.ivClose();
        this.openTool("draw");
        const win = this.wins.find((one) => one.kind === "tool" && one.tool === "draw");
        if (win) this.drawLoad(win, blob);
      } catch (err) {
        if (this.iv === iv) this.toast(`${this.t.ex_failed}: ${this.exErr(err)}`);
      }
    }

    async ivDelete() {
      const iv = this.iv;
      const one = iv && iv.list[iv.index];
      if (!one) return;
      try {
        await this.hass.callWS({ type: "ha_style_hub/explorer_delete", root: iv.root, paths: [this.exJoin(iv.base, one.name)] });
      } catch (err) {
        this.toast(`${this.t.ex_failed}: ${this.exErr(err)}`);
        return;
      }
      const url = iv.urls.get(one.name);
      if (typeof url === "string") URL.revokeObjectURL(url);
      iv.urls.delete(one.name);
      iv.list.splice(iv.index, 1);
      if (iv.index >= iv.list.length) iv.index = iv.list.length - 1;
      const win = iv.win;
      if (win && win.ex && win.ex.root === iv.root && win.ex.path === iv.base) this.exReload(win, iv.list[iv.index] ? [iv.list[iv.index].name] : []);
      if (!iv.list.length) this.ivClose();
      else this.ivShow();
    }

    ivClose() {
      const iv = this.iv;
      if (!iv) return;
      iv.urls.forEach((url) => {
        if (typeof url === "string") URL.revokeObjectURL(url);
      });
      this.iv = null;
      if (this.el.iv) {
        this.el.iv.hidden = true;
        this.el.iv.querySelector(".iv-img").removeAttribute("src");
        this.el.iv.querySelector(".iv-text").textContent = "";
      }
      // Auswahl im Explorer auf das zuletzt gezeigte Bild
      const one = iv.list[iv.index];
      if (one && iv.win && iv.win.ex && iv.win.ex.root === iv.root && iv.win.ex.path === iv.base && iv.mode === "image") {
        this.exSelect(iv.win, [one.name], one.name);
        const node = this.exNode(iv.win, one.name);
        if (node) this.exReveal(iv.win, node);
      }
    }

    /** Tasten der Bildansicht. */
    ivKey(event) {
      const iv = this.iv;
      if (!iv) return false;
      const key = event.key;
      if (key === "Escape") {
        if (!this.el.ctx.hidden) return false;
        this.ivClose();
        return true;
      }
      if (iv.mode !== "image") return false;
      if (key === "ArrowRight" || key === "PageDown" || key === " ") this.ivStep(1);
      else if (key === "ArrowLeft" || key === "PageUp") this.ivStep(-1);
      else if (key === "Home") {
        iv.index = 0;
        this.ivShow();
      } else if (key === "End") {
        iv.index = iv.list.length - 1;
        this.ivShow();
      } else if (key === "+" || key === "=") this.ivZoomAt(1.25);
      else if (key === "-") this.ivZoomAt(1 / 1.25);
      else if (key === "0") this.ivFit();
      else if (key === "1") this.ivZoomAt(1 / iv.scale);
      else if (key === "r" || key === "R") this.ivCommand("rotate");
      else if (key === "Delete") this.ivCommand("delete", this.el.iv.querySelector('[data-iv="delete"]'));
      else return false;
      return true;
    }

    /* --- Draw (1.6.4): einfaches Zeichenprogramm */

    /**
     * Gezeichnet wird auf zwei Ebenen: unten der Hintergrund (weiss oder ein
     * geoeffnetes Bild), darueber die Striche. Jede Aktion steht in einer
     * Liste - Rueckgaengig/Wiederholen zeichnen die Liste neu. Der Radierer
     * nimmt nur Striche weg, nie das Bild darunter. Die Zeichnung bleibt bis
     * zum Neuladen der Seite erhalten, auch wenn das Fenster zu ist.
     */
    buildDraw(win, body) {
      const t = this.t;
      if (!this.drawDoc) {
        this.drawDoc = { w: DRAW_W, h: DRAW_H, bg: null, actions: [], redo: [], tool: "pen", color: "#e5484d", size: 6, saved: true };
      }
      const doc = this.drawDoc;
      win.draw = doc;
      const tools = [
        ["pen", "mdi:pencil-outline", t.draw_pen],
        ["marker", "mdi:marker", t.draw_marker],
        ["eraser", "mdi:eraser", t.draw_eraser],
        ["line", "mdi:vector-line", t.draw_line],
        ["arrow", "mdi:arrow-top-right", t.draw_arrow],
        ["rect", "mdi:rectangle-outline", t.draw_rect],
        ["ellipse", "mdi:ellipse-outline", t.draw_ellipse],
      ];
      const media = this.hass && this.hass.panels && this.hass.panels["media-browser"];
      body.innerHTML = `
        <div class="dw">
          <div class="dw-bar" role="toolbar" aria-label="${esc(t.tool_draw)}">
            <div class="dw-group">${tools
              .map(([id, icon, label]) => `<button class="dw-btn" data-draw-tool="${id}" title="${esc(label)}" aria-label="${esc(label)}" aria-pressed="${doc.tool === id}"><ha-icon icon="${icon}"></ha-icon></button>`)
              .join("")}</div>
            <div class="dw-group dw-colors">${DRAW_COLORS.map((c) => `<button class="dw-sw" data-draw-color="${c}" style="--c:${c}" aria-label="${c}" aria-pressed="${doc.color === c}"></button>`).join("")}<label class="dw-pick" title="${esc(t.draw_color)}"><input type="color" data-draw-custom value="${esc(doc.color)}" aria-label="${esc(t.draw_color)}" /><ha-icon icon="mdi:palette-outline"></ha-icon></label></div>
            <label class="dw-size" title="${esc(t.draw_size)}"><ha-icon icon="mdi:circle-medium"></ha-icon><input type="range" min="1" max="48" value="${doc.size}" data-draw-size aria-label="${esc(t.draw_size)}" /><span data-draw-size-v>${doc.size}</span></label>
            <div class="dw-group">
              <button class="dw-btn" data-draw="undo" title="${esc(t.draw_undo)}" aria-label="${esc(t.draw_undo)}"><ha-icon icon="mdi:undo"></ha-icon></button>
              <button class="dw-btn" data-draw="redo" title="${esc(t.draw_redo)}" aria-label="${esc(t.draw_redo)}"><ha-icon icon="mdi:redo"></ha-icon></button>
              <button class="dw-btn" data-draw="new" title="${esc(t.draw_new)}" aria-label="${esc(t.draw_new)}"><ha-icon icon="mdi:file-outline"></ha-icon></button>
              <button class="dw-btn" data-draw="open" title="${esc(t.draw_open)}" aria-label="${esc(t.draw_open)}"><ha-icon icon="mdi:folder-open-outline"></ha-icon></button>
            </div>
            <input type="file" accept="image/*" data-draw-file hidden />
          </div>
          <div class="dw-stage"><div class="dw-paper"><canvas class="dw-bg"></canvas><canvas class="dw-ink"></canvas><canvas class="dw-live"></canvas></div></div>
          <div class="dw-foot"><span class="dw-status" role="status"></span>${media ? `<button class="dw-link" data-draw="media"><ha-icon icon="mdi:folder-image"></ha-icon><span>${esc(t.shot_media)}</span></button>` : ""}
            <button class="dw-txt" data-draw="download"><ha-icon icon="mdi:download"></ha-icon><span>${esc(t.shot_download)}</span></button>
            <button class="dw-txt dw-ok" data-draw="save"><ha-icon icon="mdi:content-save-outline"></ha-icon><span>${esc(t.draw_save)}</span></button>
          </div>
          <div class="dw-recent" hidden><div class="dw-recent-h"><b>${esc(t.draw_recent)}</b><button class="dw-btn" data-draw="close-recent" aria-label="${esc(t.card_cancel)}"><ha-icon icon="mdi:close"></ha-icon></button></div>
            <button class="dw-txt" data-draw="file"><ha-icon icon="mdi:upload"></ha-icon><span>${esc(t.draw_file)}</span></button>
            <div class="dw-grid"></div></div>
        </div>`;
      const bg = body.querySelector(".dw-bg");
      const ink = body.querySelector(".dw-ink");
      const live = body.querySelector(".dw-live");
      [bg, ink, live].forEach((c) => {
        c.width = doc.w;
        c.height = doc.h;
      });
      win.drawEls = { body, bg, ink, live };
      this.drawPaint(win);
      this.drawFit(win);
      if (!win.drawResize && typeof window.ResizeObserver === "function") {
        win.drawResize = new window.ResizeObserver(() => this.drawFit(win));
        win.drawResize.observe(body.querySelector(".dw-stage"));
      }

      // Zeichnen: Maus, Stift und Finger gleichermassen
      let stroke = null;
      const point = (event) => {
        const r = live.getBoundingClientRect();
        return [((event.clientX - r.left) / r.width) * doc.w, ((event.clientY - r.top) / r.height) * doc.h];
      };
      live.addEventListener("pointerdown", (event) => {
        if (event.button !== undefined && event.button !== 0) return;
        event.preventDefault();
        try {
          live.setPointerCapture(event.pointerId);
        } catch (err) {
          /* egal */
        }
        stroke = { tool: doc.tool, color: doc.color, size: doc.size, points: [point(event)] };
        this.drawLive(win, stroke);
      });
      live.addEventListener("pointermove", (event) => {
        if (!stroke) return;
        const p = point(event);
        if (DRAW_FREE.indexOf(stroke.tool) >= 0) {
          const last = stroke.points[stroke.points.length - 1];
          if (Math.abs(p[0] - last[0]) + Math.abs(p[1] - last[1]) < 1.2) return;
          stroke.points.push(p);
        } else {
          stroke.points[1] = p;
        }
        this.drawLive(win, stroke);
      });
      const end = () => {
        if (!stroke) return;
        const done = stroke;
        stroke = null;
        live.getContext("2d").clearRect(0, 0, doc.w, doc.h);
        if (DRAW_FREE.indexOf(done.tool) < 0 && done.points.length < 2) return;
        doc.actions.push(done);
        doc.redo = [];
        doc.saved = false;
        this.drawStroke(ink.getContext("2d"), done);
        this.drawState(win);
      };
      live.addEventListener("pointerup", end);
      live.addEventListener("pointercancel", end);

      body.addEventListener("input", (event) => {
        const el = event.target;
        if (el.matches("[data-draw-size]")) {
          doc.size = clamp(Math.round(Number(el.value)) || 6, 1, 48);
          body.querySelector("[data-draw-size-v]").textContent = doc.size;
        } else if (el.matches("[data-draw-custom]")) {
          doc.color = el.value;
          this.drawState(win);
        }
      });
      body.addEventListener("change", (event) => {
        const el = event.target;
        if (el.matches("[data-draw-file]") && el.files && el.files[0]) {
          this.drawLoad(win, el.files[0]);
          el.value = "";
        }
      });
      body.addEventListener("click", (event) => {
        const el = event.target.closest && event.target.closest("[data-draw], [data-draw-tool], [data-draw-color], [data-draw-url]");
        if (!el) return;
        if (el.dataset.drawTool) {
          doc.tool = el.dataset.drawTool;
          this.drawState(win);
        } else if (el.dataset.drawColor) {
          doc.color = el.dataset.drawColor;
          if (doc.tool === "eraser") doc.tool = "pen";
          this.drawState(win);
        } else if (el.dataset.drawUrl) {
          this.drawLoad(win, el.dataset.drawUrl);
        } else {
          this.drawAct(win, el.dataset.draw);
        }
      });
      this.drawState(win);
    }

    /** Die Zeichenflaeche passend ins Fenster (Seitenverhaeltnis bleibt). */
    drawFit(win) {
      const els = win.drawEls;
      if (!els || !els.body.isConnected) return;
      const doc = win.draw;
      const stage = els.body.querySelector(".dw-stage");
      const paper = els.body.querySelector(".dw-paper");
      const w = Math.max(40, stage.clientWidth - 24);
      const h = Math.max(40, stage.clientHeight - 24);
      const scale = Math.min(w / doc.w, h / doc.h);
      paper.style.width = `${Math.round(doc.w * scale)}px`;
      paper.style.height = `${Math.round(doc.h * scale)}px`;
    }

    /** Knoepfe und Hinweise passend zum Stand. */
    drawState(win) {
      const els = win.drawEls;
      if (!els) return;
      const doc = win.draw;
      const body = els.body;
      body.querySelectorAll("[data-draw-tool]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.drawTool === doc.tool)));
      body.querySelectorAll("[data-draw-color]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.drawColor === doc.color && doc.tool !== "eraser")));
      const custom = body.querySelector("[data-draw-custom]");
      if (custom && /^#[0-9a-f]{6}$/i.test(doc.color)) custom.value = doc.color;
      body.querySelector('[data-draw="undo"]').disabled = !doc.actions.length;
      const last = doc.actions[doc.actions.length - 1];
      body.querySelector('[data-draw="new"]').disabled = (!doc.actions.length && !doc.bg) || !!(last && last.tool === "clear");
      body.querySelector('[data-draw="redo"]').disabled = !doc.redo.length;
      body.querySelector(".dw-live").style.cursor = doc.tool === "eraser" ? "cell" : "crosshair";
    }

    drawStatus(win, text, warn) {
      const el = win.drawEls && win.drawEls.body.querySelector(".dw-status");
      if (!el) return;
      el.textContent = text || "";
      el.classList.toggle("warn", !!warn);
    }

    /** Einen Strich oder eine Form zeichnen. */
    drawStroke(ctx, s) {
      const pts = s.points;
      if (!pts.length) return;
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = s.tool === "marker" ? s.size * 2.2 : s.tool === "eraser" ? s.size * 2 : s.size;
      ctx.strokeStyle = s.color;
      ctx.fillStyle = s.color;
      ctx.globalAlpha = s.tool === "marker" ? 0.35 : 1;
      ctx.globalCompositeOperation = s.tool === "eraser" ? "destination-out" : s.tool === "marker" ? "multiply" : "source-over";
      if (s.tool === "eraser") ctx.strokeStyle = ctx.fillStyle = "#000";
      if (DRAW_FREE.indexOf(s.tool) >= 0) {
        if (pts.length === 1) {
          ctx.beginPath();
          ctx.arc(pts[0][0], pts[0][1], ctx.lineWidth / 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Weich: Kurven durch die Mitten der Punkte
          ctx.beginPath();
          ctx.moveTo(pts[0][0], pts[0][1]);
          for (let i = 1; i < pts.length - 1; i += 1) {
            const mx = (pts[i][0] + pts[i + 1][0]) / 2;
            const my = (pts[i][1] + pts[i + 1][1]) / 2;
            ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
          }
          const last = pts[pts.length - 1];
          ctx.lineTo(last[0], last[1]);
          ctx.stroke();
        }
      } else if (pts.length > 1) {
        const [a, b] = pts;
        ctx.beginPath();
        if (s.tool === "rect") {
          ctx.rect(Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]));
        } else if (s.tool === "ellipse") {
          ctx.ellipse((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.abs(b[0] - a[0]) / 2, Math.abs(b[1] - a[1]) / 2, 0, 0, Math.PI * 2);
        } else {
          ctx.moveTo(a[0], a[1]);
          ctx.lineTo(b[0], b[1]);
        }
        ctx.stroke();
        if (s.tool === "arrow") {
          const angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
          const head = Math.max(12, s.size * 3.2);
          ctx.beginPath();
          ctx.moveTo(b[0], b[1]);
          ctx.lineTo(b[0] - head * Math.cos(angle - 0.45), b[1] - head * Math.sin(angle - 0.45));
          ctx.lineTo(b[0] - head * Math.cos(angle + 0.45), b[1] - head * Math.sin(angle + 0.45));
          ctx.closePath();
          ctx.fill();
        }
      }
      ctx.restore();
    }

    /** Vorschau des Strichs, der gerade entsteht. */
    drawLive(win, stroke) {
      const ctx = win.drawEls.live.getContext("2d");
      const doc = win.draw;
      ctx.clearRect(0, 0, doc.w, doc.h);
      if (stroke.tool === "eraser") {
        // Radierer: auf der Strich-Ebene direkt wirken (sichtbar beim Ziehen)
        const ink = win.drawEls.ink.getContext("2d");
        this.drawStroke(ink, { tool: "eraser", color: "#000", size: stroke.size, points: stroke.points.slice(-2) });
        return;
      }
      this.drawStroke(ctx, stroke);
    }

    /** Beide Ebenen aus der Liste neu zeichnen. */
    drawPaint(win) {
      const els = win.drawEls;
      if (!els) return;
      const doc = win.draw;
      const bg = els.bg.getContext("2d");
      bg.fillStyle = "#ffffff";
      bg.fillRect(0, 0, doc.w, doc.h);
      // "Neu" (clear) blendet auch das geoeffnete Bild aus
      const cleared = doc.actions.some((one) => one.tool === "clear");
      if (doc.bg && !cleared) bg.drawImage(doc.bg, 0, 0, doc.w, doc.h);
      const ink = els.ink.getContext("2d");
      ink.clearRect(0, 0, doc.w, doc.h);
      doc.actions.forEach((one) => (one.tool === "clear" ? ink.clearRect(0, 0, doc.w, doc.h) : this.drawStroke(ink, one)));
    }

    drawAct(win, act) {
      const doc = win.draw;
      const t = this.t;
      if (act === "undo" && doc.actions.length) {
        doc.redo.push(doc.actions.pop());
        doc.saved = false;
        this.drawPaint(win);
      } else if (act === "redo" && doc.redo.length) {
        doc.actions.push(doc.redo.pop());
        doc.saved = false;
        this.drawPaint(win);
      } else if (act === "new") {
        // Leeren ist ein Schritt wie jeder andere: Rueckgaengig holt alles zurueck
        const last = doc.actions[doc.actions.length - 1];
        if ((!doc.actions.length && !doc.bg) || (last && last.tool === "clear")) return;
        doc.actions.push({ tool: "clear", points: [] });
        doc.redo = [];
        doc.saved = false;
        this.drawPaint(win);
        this.drawStatus(win, t.draw_cleared);
      } else if (act === "open") {
        this.drawRecent(win, true);
      } else if (act === "close-recent") {
        this.drawRecent(win, false);
      } else if (act === "file") {
        win.drawEls.body.querySelector("[data-draw-file]").click();
      } else if (act === "download") {
        this.drawExport(win).then((blob) => {
          if (!blob) return;
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = `drawing-${new Date().toISOString().slice(0, 19).replace(/[T:]/g, "-")}.png`;
          document.body.appendChild(a);
          a.click();
          a.remove();
          window.setTimeout(() => URL.revokeObjectURL(url), 4000);
        });
        return;
      } else if (act === "save") {
        this.drawSave(win);
        return;
      } else if (act === "media") {
        this.openMediaFolder(win);
        return;
      }
      this.drawState(win);
    }

    /** Neue Groesse der Zeichnung (z. B. fuer ein geoeffnetes Bild). */
    drawResizeDoc(win, w, h) {
      const doc = win.draw;
      doc.w = w;
      doc.h = h;
      const els = win.drawEls;
      [els.bg, els.ink, els.live].forEach((c) => {
        c.width = w;
        c.height = h;
      });
      this.drawPaint(win);
      this.drawFit(win);
    }

    /** Ein Bild oeffnen (Datei oder Bild aus Medien) - darauf wird gemalt. */
    async drawLoad(win, source) {
      const t = this.t;
      this.drawStatus(win, t.draw_loading);
      try {
        let blob = source;
        if (typeof source === "string") {
          const response = await fetch(source, { credentials: "same-origin" });
          if (!response.ok) throw new Error(response.status);
          blob = await response.blob();
        }
        if (!blob || !/^image\//.test(blob.type || "image/png")) throw new Error("no image");
        const image = await createImageBitmap(blob);
        // Grosse Bilder werden verkleinert (hoechstens 2400 px an der langen Seite)
        const scale = Math.min(1, DRAW_MAX / Math.max(image.width, image.height));
        const doc = win.draw;
        doc.bg = image;
        doc.actions = [];
        doc.redo = [];
        doc.saved = true;
        this.drawResizeDoc(win, Math.max(1, Math.round(image.width * scale)), Math.max(1, Math.round(image.height * scale)));
        this.drawRecent(win, false);
        this.drawStatus(win, "");
        this.drawState(win);
      } catch (err) {
        this.drawStatus(win, `${t.draw_load_failed}: ${(err && err.message) || err}`, true);
      }
    }

    /** Liste der gespeicherten Zeichnungen und Screenshots zum Oeffnen. */
    async drawRecent(win, show) {
      const box = win.drawEls && win.drawEls.body.querySelector(".dw-recent");
      if (!box) return;
      box.hidden = !show;
      if (!show) return;
      const grid = box.querySelector(".dw-grid");
      const hass = this.hass;
      grid.innerHTML = `<div class="sh-none">${esc(this.t.draw_loading)}</div>`;
      try {
        const result = await hass.callWS({ type: "ha_style_hub/screenshots", kinds: ["drawing", "screenshot"] });
        win.shotFolder = result.folder || win.shotFolder;
        const items = Array.isArray(result.items) ? result.items : [];
        if (!items.length) {
          grid.innerHTML = `<div class="sh-none">${esc(this.t.draw_none)}</div>`;
          return;
        }
        const urls = await Promise.all(
          items.map((one) =>
            hass
              .callWS({ type: "media_source/resolve_media", media_content_id: one.media_id })
              .then((res) => (res && typeof res.url === "string" ? res.url : ""))
              .catch(() => "")
          )
        );
        grid.innerHTML = items
          .map((one, i) =>
            urls[i] && LINK_PATH.test(urls[i].split("?")[0])
              ? `<button class="sh-thumb" data-draw-url="${esc(urls[i])}" title="${esc(one.name)}"><img src="${esc(urls[i])}" alt="${esc(one.name)}" loading="lazy" /></button>`
              : ""
          )
          .join("");
      } catch (err) {
        grid.innerHTML = `<div class="sh-none">${esc(this.t.draw_none)}</div>`;
      }
    }

    /** Hintergrund und Striche zu einem PNG zusammenfuegen. */
    drawExport(win) {
      const els = win.drawEls;
      const doc = win.draw;
      const out = document.createElement("canvas");
      out.width = doc.w;
      out.height = doc.h;
      const ctx = out.getContext("2d");
      ctx.drawImage(els.bg, 0, 0);
      ctx.drawImage(els.ink, 0, 0);
      return new Promise((resolve) => out.toBlob(resolve, "image/png"));
    }

    /** In den Medien von Home Assistant speichern (Medien › ha-style-hub). */
    async drawSave(win) {
      const t = this.t;
      const hass = this.hass;
      this.drawStatus(win, t.shot_saving);
      try {
        const blob = await this.drawExport(win);
        if (!blob) throw new Error("no image");
        const response = await hass.fetchWithAuth(`${SCREENSHOT_URL}?kind=drawing`, { method: "POST", body: blob, headers: { "Content-Type": "image/png" } });
        const result = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(result.message || response.status);
        win.shotFolder = result.folder || win.shotFolder;
        win.draw.saved = true;
        this.drawStatus(win, `${t.shot_saved} · ${result.name || ""}`);
      } catch (err) {
        this.drawStatus(win, `${t.draw_save_failed}: ${(err && err.message) || err}`, true);
      }
    }

    /** Tasten im Zeichenfenster: Rueckgaengig und Wiederholen. */
    drawKey(win, event) {
      const mod = event.ctrlKey || event.metaKey;
      if (!mod) return false;
      const key = String(event.key).toLowerCase();
      if (key === "z" && !event.shiftKey) {
        this.drawAct(win, "undo");
        return true;
      }
      if (key === "y" || (key === "z" && event.shiftKey)) {
        this.drawAct(win, "redo");
        return true;
      }
      return false;
    }

    /* --- Taschenrechner */

    buildCalc(win, body) {
      const t = this.t;
      const sep = this.decimalSep();
      win.calc = { tokens: [], entry: "0", fresh: false, done: false, expr: "", error: false };
      const keys = [
        ["C", "clear", "fn"], ["⌫", "back", "fn"], ["%", "%", "fn"], ["÷", "/", "op"],
        ["7", "7"], ["8", "8"], ["9", "9"], ["×", "*", "op"],
        ["4", "4"], ["5", "5"], ["6", "6"], ["−", "-", "op"],
        ["1", "1"], ["2", "2"], ["3", "3"], ["+", "+", "op"],
        ["±", "neg", "fn"], ["0", "0"], [sep, "."], ["=", "=", "eq"],
      ];
      body.innerHTML = `
        <div class="calc">
          <div class="calc-out" aria-live="polite"><div class="calc-expr"></div><div class="calc-num">0</div></div>
          <div class="calc-keys">${keys
            .map(([label, key, kind]) => `<button data-calc="${esc(key)}" class="${kind || "num"}"${key === "clear" ? ` title="${esc(t.calc_clear)}"` : key === "back" ? ` title="${esc(t.calc_back)}"` : ""}>${esc(label)}</button>`)
            .join("")}</div>
        </div>`;
      body.addEventListener("click", (event) => {
        const key = event.target.closest && event.target.closest("[data-calc]");
        if (key) this.calcPress(win, key.dataset.calc);
      });
    }

    decimalSep() {
      const lang = (this.hass && this.hass.language) || undefined;
      try {
        return (1.5).toLocaleString(lang).replace(/\d/g, "").charAt(0) || ".";
      } catch (err) {
        return ".";
      }
    }

    /** Tastatur: true, wenn die Taste fuer den Rechner war. */
    calcKey(win, event) {
      if (event.ctrlKey || event.metaKey || event.altKey) return false;
      const map = { Enter: "=", "=": "=", Escape: "clear", Delete: "clear", Backspace: "back", ",": ".", ".": ".", "+": "+", "-": "-", "*": "*", "/": "/", "%": "%" };
      const key = /^[0-9]$/.test(event.key) ? event.key : map[event.key];
      if (!key) return false;
      this.calcPress(win, key);
      return true;
    }

    calcPress(win, key) {
      const c = win.calc;
      if (!c) return;
      const isOp = (one) => ["+", "-", "*", "/"].indexOf(one) >= 0;
      if (c.error && key !== "clear") {
        Object.assign(c, { tokens: [], entry: "0", fresh: false, done: false, expr: "", error: false });
      }
      if (/^[0-9]$/.test(key)) {
        if (c.fresh || c.done) {
          c.entry = key;
          if (c.done) c.expr = "";
          c.fresh = false;
          c.done = false;
        } else if (c.entry.replace(/[-.]/g, "").length < 16) {
          c.entry = c.entry === "0" ? key : c.entry === "-0" ? `-${key}` : c.entry + key;
        }
      } else if (key === ".") {
        if (c.fresh || c.done) {
          c.entry = "0.";
          if (c.done) c.expr = "";
          c.fresh = false;
          c.done = false;
        } else if (c.entry.indexOf(".") < 0) {
          c.entry += ".";
        }
      } else if (isOp(key)) {
        if (c.fresh && c.tokens.length && isOp(c.tokens[c.tokens.length - 1])) {
          c.tokens[c.tokens.length - 1] = key;
        } else {
          c.tokens.push(this.calcNum(c.entry), key);
        }
        c.fresh = true;
        c.done = false;
        // Zwischenergebnis zeigen
        const partial = this.calcEval(c.tokens.slice(0, -1));
        if (partial !== null) c.entry = this.calcStr(partial);
        c.expr = this.calcExpr(c.tokens);
      } else if (key === "=") {
        if (!c.tokens.length) {
          c.done = true;
        } else {
          const tokens = c.tokens.concat([this.calcNum(c.entry)]);
          const result = this.calcEval(tokens);
          c.expr = `${this.calcExpr(tokens)} =`;
          c.tokens = [];
          c.done = true;
          c.fresh = false;
          if (result === null) {
            c.error = true;
            c.entry = "0";
          } else {
            c.entry = this.calcStr(result);
          }
        }
      } else if (key === "%") {
        const value = this.calcNum(c.entry);
        const last = c.tokens[c.tokens.length - 1];
        let out = value / 100;
        if (last === "+" || last === "-") {
          const base = this.calcEval(c.tokens.slice(0, -1));
          if (base !== null) out = (base * value) / 100;
        }
        c.entry = this.calcStr(out);
        c.fresh = false;
      } else if (key === "neg") {
        if (c.entry !== "0") c.entry = c.entry.charAt(0) === "-" ? c.entry.slice(1) : `-${c.entry}`;
        c.fresh = false;
        c.done = false;
      } else if (key === "back") {
        if (!c.fresh && !c.done) {
          c.entry = c.entry.length > 1 ? c.entry.slice(0, -1) : "0";
          if (c.entry === "-" || c.entry === "") c.entry = "0";
        }
      } else if (key === "clear") {
        if (c.entry !== "0" && !c.fresh && !c.done) {
          c.entry = "0";
        } else {
          Object.assign(c, { tokens: [], entry: "0", fresh: false, done: false, expr: "", error: false });
        }
      }
      this.paintCalc(win);
    }

    calcNum(text) {
      const n = Number(text);
      return Number.isFinite(n) ? n : 0;
    }

    /** Punkt vor Strich; null bei Division durch 0. */
    calcEval(tokens) {
      if (!tokens.length) return null;
      const list = tokens.slice();
      if (list.length % 2 === 0) list.pop();
      const sums = [list[0]];
      const ops = [];
      for (let i = 1; i < list.length; i += 2) {
        const op = list[i];
        const n = list[i + 1];
        if (op === "*" || op === "/") {
          if (op === "/" && n === 0) return null;
          sums[sums.length - 1] = op === "*" ? sums[sums.length - 1] * n : sums[sums.length - 1] / n;
        } else {
          ops.push(op);
          sums.push(n);
        }
      }
      let out = sums[0];
      ops.forEach((op, i) => {
        out = op === "+" ? out + sums[i + 1] : out - sums[i + 1];
      });
      if (!Number.isFinite(out)) return null;
      return parseFloat(out.toPrecision(12));
    }

    calcStr(n) {
      if (Math.abs(n) >= 1e16 || (Math.abs(n) < 1e-10 && n !== 0)) return n.toExponential(8).replace(/\.?0+e/, "e");
      return String(parseFloat(n.toPrecision(12)));
    }

    /** Zahl wie in der Sprache von Home Assistant (Komma, Tausender). */
    calcShow(text) {
      if (/e/i.test(text)) return text.replace(".", this.decimalSep());
      const lang = (this.hass && this.hass.language) || undefined;
      const neg = text.charAt(0) === "-";
      const [whole, frac] = text.replace("-", "").split(".");
      let grouped = whole;
      try {
        grouped = Number(whole).toLocaleString(lang, { maximumFractionDigits: 0, useGrouping: true });
      } catch (err) {
        grouped = whole;
      }
      return `${neg ? "-" : ""}${grouped}${frac !== undefined ? this.decimalSep() + frac : ""}`;
    }

    calcExpr(tokens) {
      const sign = { "+": "+", "-": "−", "*": "×", "/": "÷" };
      return tokens.map((one) => (typeof one === "number" ? this.calcShow(this.calcStr(one)) : sign[one])).join(" ");
    }

    paintCalc(win) {
      const node = this.el && this.el.wins.querySelector(`.win[data-id="${win.id}"]`);
      if (!node) return;
      const c = win.calc;
      const shown = c.error ? this.t.calc_error : this.calcShow(c.entry);
      const num = node.querySelector(".calc-num");
      num.textContent = shown;
      num.style.fontSize = shown.length > 14 ? "26px" : shown.length > 10 ? "34px" : "";
      node.querySelector(".calc-expr").textContent = c.expr;
    }

    /* --- Notizen */

    buildNotes(win, body) {
      const t = this.t;
      win.notes = { list: [], sel: "", dirty: false, timer: 0, query: "", confirm: 0 };
      body.innerHTML = `
        <div class="nt">
          <aside class="nt-side">
            <div class="nt-top">
              <label class="nt-search"><ha-icon icon="mdi:magnify"></ha-icon><input type="search" placeholder="${esc(t.notes_search)}" aria-label="${esc(t.notes_search)}" /></label>
              <button class="nt-new" data-nt="new" title="${esc(t.notes_new)}" aria-label="${esc(t.notes_new)}"><ha-icon icon="mdi:plus"></ha-icon></button>
            </div>
            <div class="nt-list" role="listbox"></div>
          </aside>
          <section class="nt-edit">
            <div class="nt-bar"><span class="nt-state"></span><button class="nt-del" data-nt="delete"><ha-icon icon="mdi:trash-can-outline"></ha-icon><span>${esc(t.notes_delete)}</span></button></div>
            <textarea spellcheck="true" placeholder="${esc(t.notes_placeholder)}" maxlength="${NOTES_TEXT_MAX}"></textarea>
          </section>
        </div>`;
      const area = body.querySelector("textarea");
      const search = body.querySelector(".nt-search input");
      body.addEventListener("click", (event) => {
        const el = event.target.closest && event.target.closest("[data-nt], [data-note]");
        if (!el) return;
        if (el.dataset.note) {
          this.flushNote(win);
          win.notes.sel = el.dataset.note;
          this.paintNotes(win, true);
        } else if (el.dataset.nt === "new") {
          this.flushNote(win);
          const id = uid();
          win.notes.list.unshift({ id, text: "", updated: Date.now(), local: true });
          win.notes.sel = id;
          win.notes.query = "";
          search.value = "";
          this.paintNotes(win, true);
          area.focus();
        } else if (el.dataset.nt === "delete") {
          this.deleteNote(win);
        }
      });
      area.addEventListener("input", () => {
        const note = win.notes.list.find((one) => one.id === win.notes.sel);
        if (!note) {
          // Noch keine Notiz gewaehlt: neue anlegen
          const id = uid();
          win.notes.list.unshift({ id, text: area.value, updated: Date.now(), local: true });
          win.notes.sel = id;
        } else {
          note.text = area.value;
          note.updated = Date.now();
        }
        win.notes.dirty = true;
        this.noteState(win, this.t.notes_saving);
        window.clearTimeout(win.notes.timer);
        win.notes.timer = window.setTimeout(() => this.flushNote(win), 700);
        this.paintNotes(win, false);
      });
      search.addEventListener("input", () => {
        win.notes.query = search.value;
        this.paintNotes(win, false);
      });
      this.loadNotes(win);
    }

    async loadNotes(win) {
      const hass = this.hass;
      if (!hass) return;
      try {
        const result = await hass.callWS({ type: "ha_style_hub/notes" });
        win.notes.list = (result && Array.isArray(result.notes) ? result.notes : []).map((one) => ({ id: one.id, text: String(one.text || ""), updated: num(one.updated, 0) }));
        if (!win.notes.list.some((one) => one.id === win.notes.sel)) {
          win.notes.sel = win.notes.list.length ? win.notes.list[0].id : "";
        }
      } catch (err) {
        this.noteState(win, `${this.t.saved_failed}: ${(err && (err.message || err.code)) || err}`);
      }
      this.paintNotes(win, true);
    }

    noteTitle(note) {
      const first = (note.text || "").split("\n").find((line) => line.trim()) || "";
      return first.trim().slice(0, 80) || this.t.notes_untitled;
    }

    /** Liste neu, den Text nur beim Wechsel der Notiz (sonst springt der Cursor). */
    paintNotes(win, withText) {
      const node = this.el && this.el.wins.querySelector(`.win[data-id="${win.id}"]`);
      if (!node) return;
      const t = this.t;
      const n = win.notes;
      const lang = (this.hass && this.hass.language) || undefined;
      const q = n.query.trim().toLocaleLowerCase();
      const list = n.list
        .slice()
        .sort((a, b) => b.updated - a.updated)
        .filter((one) => !q || one.text.toLocaleLowerCase().indexOf(q) >= 0);
      const when = (ms) => {
        try {
          const d = new Date(ms);
          return d.toDateString() === new Date().toDateString()
            ? d.toLocaleTimeString(lang, { hour: "2-digit", minute: "2-digit" })
            : d.toLocaleDateString(lang, { day: "2-digit", month: "2-digit", year: "numeric" });
        } catch (err) {
          return "";
        }
      };
      node.querySelector(".nt-list").innerHTML = list.length
        ? list
            .map((one) => {
              const lines = one.text.split("\n").filter((line) => line.trim());
              return `<button class="nt-item" role="option" data-note="${esc(one.id)}" aria-selected="${one.id === n.sel}"><b>${esc(this.noteTitle(one))}</b><small><span>${esc(when(one.updated))}</span> ${esc((lines[1] || "").slice(0, 60))}</small></button>`;
            })
            .join("")
        : `<div class="nt-empty">${esc(t.notes_empty)}</div>`;
      const area = node.querySelector("textarea");
      const note = n.list.find((one) => one.id === n.sel);
      if (withText) {
        area.value = note ? note.text : "";
      }
      node.querySelector(".nt-del").disabled = !note;
    }

    noteState(win, text) {
      const node = this.el && this.el.wins.querySelector(`.win[data-id="${win.id}"]`);
      const state = node && node.querySelector(".nt-state");
      if (state) state.textContent = text;
    }

    async flushNote(win) {
      const n = win.notes;
      if (!n || !n.dirty) return;
      window.clearTimeout(n.timer);
      n.dirty = false;
      const note = n.list.find((one) => one.id === n.sel);
      const hass = this.hass;
      if (!note || !hass) return;
      // Leere neue Notiz: nicht speichern
      if (note.local && !note.text.trim()) return;
      try {
        const saved = await hass.callWS({ type: "ha_style_hub/note_save", note_id: note.id, text: note.text.slice(0, NOTES_TEXT_MAX) });
        note.local = false;
        if (saved && typeof saved.updated === "number") note.updated = saved.updated;
        this.noteState(win, this.t.notes_saved);
      } catch (err) {
        n.dirty = true;
        this.noteState(win, `${this.t.saved_failed}: ${(err && (err.message || err.code)) || err}`);
      }
    }

    async deleteNote(win) {
      const n = win.notes;
      const note = n.list.find((one) => one.id === n.sel);
      if (!note) return;
      const node = this.el.wins.querySelector(`.win[data-id="${win.id}"]`);
      const button = node.querySelector(".nt-del span");
      // Zweimal klicken: erst fragen, dann loeschen
      if (Date.now() - n.confirm > 3000) {
        n.confirm = Date.now();
        button.textContent = this.t.notes_delete_sure;
        window.setTimeout(() => {
          if (button.isConnected) button.textContent = this.t.notes_delete;
        }, 3000);
        return;
      }
      n.confirm = 0;
      button.textContent = this.t.notes_delete;
      window.clearTimeout(n.timer);
      n.dirty = false;
      n.list = n.list.filter((one) => one.id !== note.id);
      n.sel = n.list.length ? n.list.slice().sort((a, b) => b.updated - a.updated)[0].id : "";
      this.paintNotes(win, true);
      if (note.local) return;
      try {
        await this.hass.callWS({ type: "ha_style_hub/note_delete", note_id: note.id });
      } catch (err) {
        this.noteState(win, `${this.t.saved_failed}: ${(err && (err.message || err.code)) || err}`);
      }
    }

    /* --- Screenshot */

    buildShot(win, body) {
      const t = this.t;
      const can = !!(window.isSecureContext && navigator.mediaDevices && typeof navigator.mediaDevices.getDisplayMedia === "function");
      body.innerHTML = `
        <div class="sh">
          <button class="sh-take" data-shot="take"${can ? "" : " disabled"}><ha-icon icon="mdi:camera-outline"></ha-icon><span>${esc(t.shot_take)}</span></button>
          <div class="sh-opts">
            <label>${esc(t.shot_delay)}
              <select data-shot-delay>
                <option value="0">${esc(t.shot_now)}</option><option value="3">3 s</option><option value="5">5 s</option><option value="10">10 s</option>
              </select>
            </label>
            <label class="sh-check"><input type="checkbox" data-shot-hide checked /><span>${esc(t.shot_hide)}</span></label>
          </div>
          <p class="sh-hint${can ? "" : " warn"}">${esc(can ? t.shot_hint : t.shot_secure)}</p>
          <div class="sh-status" role="status"></div>
          <div class="sh-last" hidden>
            <img alt="" />
            <div class="sh-last-row"><b></b>
              <button data-shot="download"><ha-icon icon="mdi:download"></ha-icon><span>${esc(t.shot_download)}</span></button>
              ${this.hass && this.hass.panels && this.hass.panels["media-browser"] ? `<button data-shot="media"><ha-icon icon="mdi:folder-image"></ha-icon><span>${esc(t.shot_media)}</span></button>` : ""}
            </div>
          </div>
          <div class="sh-recent"><h4>${esc(t.shot_recent)}</h4><div class="sh-grid"></div></div>
        </div>`;
      body.addEventListener("click", (event) => {
        const el = event.target.closest && event.target.closest("[data-shot], [data-shot-url]");
        if (!el) return;
        if (el.dataset.shotUrl) {
          window.open(el.dataset.shotUrl, "_blank", "noopener");
        } else if (el.dataset.shot === "take") {
          this.takeShot(win, body);
        } else if (el.dataset.shot === "download" && win.shotUrl) {
          const a = document.createElement("a");
          a.href = win.shotUrl;
          a.download = win.shotName || "screenshot.png";
          document.body.appendChild(a);
          a.click();
          a.remove();
        } else if (el.dataset.shot === "media") {
          this.openMediaFolder(win);
        }
      });
      this.loadShots(win, body);
    }

    shotStatus(body, text, warn) {
      const el = body.querySelector(".sh-status");
      el.textContent = text || "";
      el.classList.toggle("warn", !!warn);
    }

    /**
     * Bild aufnehmen: Der Browser fragt, was geteilt wird (am besten dieser
     * Tab). getDisplayMedia muss direkt im Klick aufgerufen werden.
     */
    takeShot(win, body) {
      const t = this.t;
      const delay = Number(body.querySelector("[data-shot-delay]").value) || 0;
      const hide = body.querySelector("[data-shot-hide]").checked;
      let request;
      try {
        request = navigator.mediaDevices.getDisplayMedia({
          video: { displaySurface: "browser", frameRate: 5 },
          audio: false,
          preferCurrentTab: true,
          selfBrowserSurface: "include",
          surfaceSwitching: "exclude",
        });
      } catch (err) {
        this.shotStatus(body, `${t.shot_failed}: ${err.message || err}`, true);
        return;
      }
      request
        .then(async (stream) => {
          const restore = () => {
            if (hide && win.min) {
              win.min = false;
              this.focus(win);
              this.renderWindows();
              this.renderTaskbar();
            }
          };
          try {
            if (hide) {
              win.min = true;
              this.renderWindows();
              this.renderTaskbar();
            }
            const toast = this.el.toast;
            for (let left = delay; left > 0; left -= 1) {
              if (!hide) this.shotStatus(body, t.shot_wait.replace("{n}", left));
              await new Promise((resolve) => window.setTimeout(resolve, 1000));
            }
            if (toast) toast.hidden = true;
            // Der Hinweis "Tab wird geteilt" des Browsers soll weg sein
            await new Promise((resolve) => window.setTimeout(resolve, 450));
            const video = document.createElement("video");
            video.muted = true;
            video.playsInline = true;
            video.srcObject = stream;
            await video.play();
            await new Promise((resolve) => window.requestAnimationFrame(() => window.requestAnimationFrame(resolve)));
            const canvas = document.createElement("canvas");
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            canvas.getContext("2d").drawImage(video, 0, 0);
            stream.getTracks().forEach((track) => track.stop());
            restore();
            const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
            if (!blob) throw new Error("no image");
            if (win.shotUrl) URL.revokeObjectURL(win.shotUrl);
            win.shotUrl = URL.createObjectURL(blob);
            const last = body.querySelector(".sh-last");
            last.hidden = false;
            last.querySelector("img").src = win.shotUrl;
            this.shotStatus(body, t.shot_saving);
            const hass = this.hass;
            const response = await hass.fetchWithAuth(SCREENSHOT_URL, { method: "POST", body: blob, headers: { "Content-Type": "image/png" } });
            const result = await response.json().catch(() => ({}));
            if (!response.ok) throw new Error(result.message || response.status);
            win.shotName = result.name || "screenshot.png";
            win.shotFolder = result.folder || "";
            last.querySelector("b").textContent = win.shotName;
            this.shotStatus(body, t.shot_saved);
            this.loadShots(win, body);
          } catch (err) {
            stream.getTracks().forEach((track) => track.stop());
            restore();
            this.shotStatus(body, `${t.shot_failed}: ${(err && err.message) || err}`, true);
          }
        })
        .catch((err) => {
          this.shotStatus(body, err && err.name === "NotAllowedError" ? t.shot_cancel : `${t.shot_failed}: ${(err && err.message) || err}`, !(err && err.name === "NotAllowedError"));
        });
    }

    async loadShots(win, body) {
      const hass = this.hass;
      const grid = body.querySelector(".sh-grid");
      if (!hass || !grid) return;
      try {
        const result = await hass.callWS({ type: "ha_style_hub/screenshots" });
        win.shotFolder = result.folder || win.shotFolder;
        const items = Array.isArray(result.items) ? result.items : [];
        if (!items.length) {
          grid.innerHTML = `<div class="sh-none">${esc(this.t.shot_none)}</div>`;
          return;
        }
        const urls = await Promise.all(
          items.map((one) =>
            hass
              .callWS({ type: "media_source/resolve_media", media_content_id: one.media_id })
              .then((res) => (res && typeof res.url === "string" ? res.url : ""))
              .catch(() => "")
          )
        );
        grid.innerHTML = items
          .map((one, i) =>
            urls[i] && LINK_PATH.test(urls[i].split("?")[0])
              ? `<button class="sh-thumb" data-shot-url="${esc(urls[i])}" title="${esc(one.name)}"><img src="${esc(urls[i])}" alt="${esc(one.name)}" loading="lazy" /></button>`
              : `<span class="sh-thumb none" title="${esc(one.name)}"><ha-icon icon="mdi:image-outline"></ha-icon></span>`
          )
          .join("");
      } catch (err) {
        grid.innerHTML = "";
      }
    }

    /** Den Ordner im Medienbrowser von Home Assistant zeigen. */
    openMediaFolder(win) {
      const folder = win.shotFolder || "media-source://media_source/local/ha-style-hub";
      // Wie der Medienbrowser selbst: je Ebene "Typ,ID" (Ordner ohne Typ)
      const path = `/media-browser/browser/${encodeURIComponent("app,media-source://media_source")}/${encodeURIComponent(`,${folder}`)}`;
      this.openApp(path);
    }

    /* ------------------------------------------------- Taskleiste */

    renderTaskbar() {
      if (!this.active) return;
      const cfg = this.cfg;
      const t = this.t;
      const focused = this.focused();
      const wins = this.allWins();
      const appOfWin = (win) => this.appOrGuess(win.path);
      const items = [];
      // Angeheftete Programme - mit Markierung, wenn ein Fenster sie zeigt
      cfg.pinned.forEach((path) => {
        const app = this.appOrGuess(path);
        const win = wins.find((one) => appOfWin(one).path === app.path);
        items.push({ key: `p:${path}`, app, win, pinned: true });
      });
      // Offene Fenster, die nicht angeheftet sind
      wins.forEach((win) => {
        const app = appOfWin(win);
        if (items.some((one) => one.win === win)) return;
        items.push({ key: `w:${win.id}`, app, win, pinned: false });
      });
      this.tbItems = items;
      const html =
        `<button class="tb-btn tb-start" data-start aria-haspopup="dialog" aria-expanded="${!this.el.sm.hidden}" data-tip="${esc(t.start)}" aria-label="${esc(t.start)}"><ha-icon icon="mdi:home-assistant"></ha-icon></button>` +
        `<span class="tb-sep"${items.length ? "" : " hidden"}></span>` +
        items
          .map((item, index) => {
            const run = item.win ? " data-run" : "";
            const foc = item.win && item.win === focused ? " data-focus" : "";
            return `<button class="tb-btn" data-tb="${index}"${run}${foc} data-tip="${esc(item.app.name)}" aria-label="${esc(item.app.name)}">${this.tileHtml(item.app)}</button>`;
          })
          .join("");
      if (this.el.apps.__html !== html) {
        this.el.apps.innerHTML = html;
        this.el.apps.__html = html;
        this.paintIcons(this.el.apps);
        this.refreshTip();
      }
    }

    /* --- Name und Vorschau (1.6.5) */

    /** Zeigen auf einen Knopf der Taskleiste: der Name sofort, dann die Vorschau. */
    showTip(node) {
      const tip = this.el.tip;
      window.clearTimeout(this.tipOff);
      if (this.tipNode === node && !tip.hidden) return;
      window.clearTimeout(this.tipOn);
      if (!this.el.ctx.hidden || node.hasAttribute("data-drag") || (node.hasAttribute("data-start") && !this.el.sm.hidden)) return;
      const item = node.dataset.tb !== undefined ? (this.tbItems || [])[Number(node.dataset.tb)] : null;
      const win = this.cfg.preview && item && item.win && this.allWins().indexOf(item.win) >= 0 ? item.win : null;
      this.tipNode = node;
      this.tipWin = win;
      tip.toggleAttribute("data-win", !!win);
      tip.style.width = "";
      if (win) {
        const r = this.rectOf(win);
        const bodyH = Math.max(80, r.h - BAR_H);
        const scale = Math.min(248 / r.w, 170 / bodyH);
        const name = win.titleExtra || item.app.name;
        tip.innerHTML = `<div class="tip-h">${this.tileHtml(item.app)}<span class="tip-n">${esc(name)}</span><button class="tip-x" data-tip-close title="${esc(this.t.close)}" aria-label="${esc(this.t.close)}">${ICONS.close}</button></div><button class="tip-pv" data-tip-open tabindex="-1" aria-label="${esc(name)}" style="width:${Math.round(r.w * scale)}px;height:${Math.round(bodyH * scale)}px"></button>`;
        tip.style.width = `${Math.max(170, Math.round(r.w * scale)) + 16}px`;
        this.paintIcons(tip);
        // Erst der Name, die Vorschau einen Moment spaeter
        this.tipOn = window.setTimeout(() => this.paintPreview(win, r.w, bodyH, scale), 110);
      } else {
        tip.innerHTML = `<span class="tip-n">${esc(node.dataset.tip)}</span>`;
      }
      tip.hidden = false;
      this.placeTip();
    }

    placeTip() {
      const tip = this.el.tip;
      const node = this.tipNode;
      if (!node || tip.hidden) return;
      const b = node.getBoundingClientRect();
      const x = clamp(b.left + b.width / 2 - tip.offsetWidth / 2, 8, Math.max(8, window.innerWidth - tip.offsetWidth - 8));
      tip.style.left = `${Math.round(x)}px`;
      tip.style.top = this.cfg.position === "top" ? `${this.cfg.size + 6}px` : `${Math.round(window.innerHeight - this.cfg.size - 6 - tip.offsetHeight)}px`;
    }

    hideTip(wait) {
      window.clearTimeout(this.tipOff);
      const off = () => {
        window.clearTimeout(this.tipOn);
        this.tipNode = null;
        this.tipWin = null;
        if (this.el) {
          this.el.tip.hidden = true;
          this.el.tip.replaceChildren();
        }
      };
      if (wait) this.tipOff = window.setTimeout(off, wait);
      else off();
    }

    /** Die Taskleiste wurde neu gezeichnet: am neuen Knopf bleiben oder schliessen. */
    refreshTip() {
      const node = this.tipNode;
      if (!node || node.isConnected) return;
      const index = node.dataset.tb;
      const next = index !== undefined ? this.el.apps.querySelector(`[data-tb="${index}"]`) : null;
      const item = next && this.tbItems[Number(index)];
      if (!next || next.dataset.tip !== node.dataset.tip || (this.tipWin && item.win !== this.tipWin)) {
        this.hideTip();
        return;
      }
      this.tipNode = next;
      this.placeTip();
    }

    /**
     * Die Vorschau ist eine Momentaufnahme: Der Inhalt des Fensters wird in ein
     * iframe ohne Skripte kopiert und verkleinert gezeigt. Dort gibt es keine
     * Bausteine von Home Assistant, es laeuft und laedt also nichts doppelt.
     */
    async paintPreview(win, w, h, scale) {
      const box = this.el && this.el.tip.querySelector(".tip-pv");
      if (!box || this.tipWin !== win) return;
      const frame = document.createElement("iframe");
      frame.setAttribute("sandbox", "allow-same-origin");
      frame.setAttribute("tabindex", "-1");
      frame.setAttribute("aria-hidden", "true");
      frame.setAttribute("scrolling", "no");
      frame.style.cssText = `width:${w}px;height:${h}px;transform:scale(${scale})`;
      const loaded = new Promise((done) => {
        frame.addEventListener("load", done, { once: true });
        window.setTimeout(done, 120);
      });
      box.appendChild(frame);
      await loaded;
      if (this.tipWin !== win || !frame.contentDocument) return;
      // Minimiertes Fenster mit eigener Seite: kurz unsichtbar auslegen, sonst fehlen Tabellenzeilen
      const node = win.min && win.kind === "frame" ? this.el.wins.querySelector(`.win[data-id="${win.id}"]`) : null;
      if (node) {
        node.style.visibility = "hidden";
        node.hidden = false;
        await new Promise((done) => window.setTimeout(done, 220));
      }
      try {
        if (this.tipWin === win && this.el) this.copyWindow(win, frame, w, h);
      } catch (err) {
        this.hub.log && this.hub.log("preview", err && err.message);
      }
      if (node) {
        node.hidden = !!win.min;
        node.style.visibility = "";
      }
      frame.setAttribute("data-on", "");
    }

    /** Ein Platzhalter fuer Inhalte fremden Ursprungs (Spiele, YouTube, Apps). */
    copyHolder(win, doc) {
      const app = this.appOrGuess(win.path);
      const box = doc.createElement("div");
      const video = win.yt && win.yt.now && (win.yt.now.v || win.yt.now.p);
      const game = win.gmGame && GAMES.find((one) => one[0] === win.gmGame);
      box.setAttribute("style", `position:absolute;inset:0;display:grid;place-items:center;overflow:hidden;background:${video ? "#000" : `linear-gradient(150deg, ${this.cfg.colors[app.path] || app.color || "#5b6b7a"}, #14171c 85%)`}`);
      if (video || app.image) {
        const img = doc.createElement("img");
        img.setAttribute("referrerpolicy", "no-referrer");
        img.setAttribute("style", video ? "width:100%;height:100%;object-fit:contain" : "width:28%");
        img.src = video ? `https://i.ytimg.com/vi/${video}/mqdefault.jpg` : app.image;
        box.appendChild(img);
      } else {
        const text = doc.createElement("span");
        text.setAttribute("style", "font-size:150px;line-height:1");
        text.textContent = game ? game[1] : "";
        box.appendChild(text);
      }
      return box;
    }

    /** Den Inhalt eines Fensters in das Dokument des iframes kopieren. */
    copyWindow(win, frame, w, h) {
      const doc = frame.contentDocument;
      const view = frame.contentWindow;
      const later = [];
      const sheets = new Map();
      let left = 14000;
      const styles = (from, to) => {
        const list = from.adoptedStyleSheets;
        if (!list || !list.length) return;
        const out = [];
        [...list].forEach((sheet) => {
          if (!sheets.has(sheet)) {
            let copy = null;
            try {
              copy = new view.CSSStyleSheet();
              copy.replaceSync([...sheet.cssRules].map((rule) => rule.cssText).join("\n"));
            } catch (err) {
              copy = null;
            }
            sheets.set(sheet, copy);
          }
          if (sheets.get(sheet)) out.push(sheets.get(sheet));
        });
        to.adoptedStyleSheets = out;
      };
      // Lange Listen von Farben einzeln: als Text kommen nicht alle Werte heil an
      const looks = (node, el) => {
        if (!node.style || node.style.length < 40) return;
        el.removeAttribute("style");
        for (let i = 0; i < node.style.length; i += 1) {
          const name = node.style[i];
          el.style.setProperty(name, node.style.getPropertyValue(name), node.style.getPropertyPriority(name));
        }
      };
      const bare = (node) => {
        const el = doc.createElementNS(node.namespaceURI, node.localName);
        [...node.attributes].forEach((attr) => {
          if (/^on/i.test(attr.name) || attr.name === "autofocus" || attr.name === "autoplay") return;
          try {
            el.setAttribute(attr.name, attr.value);
          } catch (err) {
            /* Name geht nicht */
          }
        });
        looks(node, el);
        return el;
      };
      const picture = (node, pw, ph) => {
        const el = doc.createElement("canvas");
        el.width = Math.max(1, Math.min(1600, pw));
        el.height = Math.max(1, Math.round((el.width / Math.max(1, pw)) * ph));
        ["class", "style", "slot", "id"].forEach((name) => node.hasAttribute(name) && el.setAttribute(name, node.getAttribute(name)));
        try {
          el.getContext("2d").drawImage(node, 0, 0, el.width, el.height);
        } catch (err) {
          /* nicht lesbar */
        }
        return el;
      };
      const copy = (node, into) => {
        if (left <= 0) return;
        if (node.nodeType === 3) {
          into.appendChild(doc.createTextNode(node.data));
          return;
        }
        if (node.nodeType !== 1) return;
        left -= 1;
        const name = node.localName;
        if (/^(script|noscript|template|object|embed|base|meta|link|title)$/.test(name)) return;
        if (name === "iframe") {
          const hold = doc.createElement("div");
          hold.setAttribute("style", "position:absolute;inset:0");
          hold.appendChild(this.copyHolder(win, doc));
          into.appendChild(hold);
          return;
        }
        if (name === "canvas") {
          const el = picture(node, node.width, node.height);
          if (!node.style.width && !el.style.width) el.style.width = `${node.clientWidth || node.width}px`;
          into.appendChild(el);
          return;
        }
        if (name === "video") {
          const el = picture(node, node.videoWidth, node.videoHeight);
          el.style.cssText += ";width:100%;height:100%;object-fit:contain";
          into.appendChild(el);
          return;
        }
        const el = bare(node);
        if (name === "img" && node.currentSrc) {
          el.removeAttribute("srcset");
          el.removeAttribute("loading");
          el.setAttribute("src", node.currentSrc);
        }
        if (name === "input") {
          if (node.type === "checkbox" || node.type === "radio") el.toggleAttribute("checked", node.checked);
          else if (node.type === "password") el.removeAttribute("value");
          else if (node.type !== "file") el.setAttribute("value", node.value);
        }
        into.appendChild(el);
        if (name === "textarea") {
          el.textContent = node.value;
          return;
        }
        if (node.shadowRoot) {
          try {
            const root = el.attachShadow({ mode: "open" });
            styles(node.shadowRoot, root);
            node.shadowRoot.childNodes.forEach((one) => copy(one, root));
          } catch (err) {
            /* ohne Innenleben */
          }
        }
        node.childNodes.forEach((one) => copy(one, el));
        if (name === "select") el.selectedIndex = node.selectedIndex;
        if (node.scrollTop > 0 || node.scrollLeft > 0) later.push([el, node.scrollTop, node.scrollLeft]);
      };
      // Farben und Schriften der Seite, aus der der Inhalt kommt
      const from = win.kind === "frame" && win.frame ? win.frame.contentDocument : document;
      if (!from) return;
      [[from.documentElement, doc.documentElement], [from.body, doc.body]].forEach(([a, b]) => {
        [...a.attributes].forEach((attr) => !/^on/i.test(attr.name) && b.setAttribute(attr.name, attr.value));
        looks(a, b);
      });
      styles(from, doc);
      from.querySelectorAll("head > style, head > link[rel=stylesheet]").forEach((one) => {
        doc.head.appendChild(one.localName === "link" ? doc.importNode(one) : Object.assign(doc.createElement("style"), { textContent: one.sheet && one.sheet.cssRules.length ? [...one.sheet.cssRules].map((rule) => rule.cssText).join("\n") : one.textContent }));
      });
      const base = doc.createElement("style");
      base.textContent = "html,body{margin:0!important;height:100%!important;overflow:hidden!important}";
      doc.head.appendChild(base);
      if (win.kind === "tool") {
        const node = this.el.wins.querySelector(`.win[data-id="${win.id}"] .win-body`);
        const host = doc.createElement("div");
        doc.body.appendChild(host);
        const root = host.attachShadow({ mode: "open" });
        const css = doc.createElement("style");
        css.textContent = `${DESKTOP_CSS}\n.win-body{position:fixed!important;inset:0;width:${w}px;height:${h}px;border-radius:0!important}`;
        root.appendChild(css);
        const dk = bare(this.el.dk);
        root.appendChild(dk);
        const section = bare(node.parentNode);
        section.removeAttribute("style");
        section.removeAttribute("hidden");
        section.setAttribute("style", "display:contents");
        dk.appendChild(section);
        copy(node, section);
      } else {
        // Kette bis zur Seite: home-assistant › home-assistant-main › ha-drawer
        const ha = from.querySelector("home-assistant");
        const main = ha && ha.shadowRoot && ha.shadowRoot.querySelector("home-assistant-main");
        const page = main && main.shadowRoot && main.shadowRoot.querySelector("partial-panel-resolver");
        if (!page) return;
        const outer = bare(ha);
        doc.body.appendChild(outer);
        const outerRoot = outer.attachShadow({ mode: "open" });
        styles(ha.shadowRoot, outerRoot);
        const inner = bare(main);
        inner.setAttribute("data-hsd", "open");
        [["x", "0px"], ["y", "0px"], ["w", `${w}px`], ["h", `${h}px`], ["r", "0px"]].forEach(([key, value]) => inner.style.setProperty(`--hsd-${key}`, value));
        outerRoot.appendChild(inner);
        const innerRoot = inner.attachShadow({ mode: "open" });
        styles(main.shadowRoot, innerRoot);
        main.shadowRoot.querySelectorAll(":scope > style").forEach((one) => copy(one, innerRoot));
        const fix = doc.createElement("style");
        fix.textContent = MAIN_CSS;
        innerRoot.appendChild(fix);
        copy(page, innerRoot);
      }
      later.forEach(([el, top, leftPos]) => {
        el.scrollTop = top;
        el.scrollLeft = leftPos;
      });
    }

    clickTaskItem(index) {
      const item = (this.tbItems || [])[index];
      if (!item) return;
      this.closePops();
      const win = item.win;
      if (!win) {
        this.openApp(item.app.path);
        return;
      }
      if (win.min) {
        win.min = false;
        this.focus(win);
      } else if (this.focused() === win) {
        win.min = true;
      } else {
        this.focus(win);
      }
      this.renderWindows();
      this.renderTaskbar();
    }

    /* --------------------------------------------- Infobereich, Uhr */

    renderTray() {
      if (!this.active) return;
      const cfg = this.cfg;
      const t = this.t;
      const hass = this.hass;
      const parts = [];
      const fmt = this.api.numberFormat(hass);
      cfg.trayEntities.forEach((id) => {
        parts.push(`<button class="chip" data-more-info="${esc(id)}" data-tip="${esc((hass && hass.states[id] && hass.states[id].attributes.friendly_name) || id)}"><ha-state-icon data-entity="${esc(id)}"></ha-state-icon><span>${esc(this.stateText(id))}</span></button>`);
      });
      const feed = this.hub.systemFeed();
      const last = this.api.freshPoint(feed);
      cfg.tray.forEach((key) => {
        if (key === "notifications") {
          parts.push(`<button class="chip" data-notifications data-tip="${esc(t.notifications)}" aria-label="${esc(t.notifications)}"><ha-icon icon="${this.notifications ? "mdi:bell-badge-outline" : "mdi:bell-outline"}"></ha-icon>${this.notifications ? `<span class="badge">${this.notifications}</span>` : ""}</button>`);
        } else if (key === "updates") {
          const n = this.pendingUpdates().length;
          parts.push(`<button class="chip" data-open="/config/updates" data-tip="${esc(t.updates)}" aria-label="${esc(t.updates)}"><ha-icon icon="mdi:package-up"></ha-icon>${n ? `<span class="badge">${n}</span>` : ""}</button>`);
        } else if (key === "repairs") {
          const n = this.repairs.length;
          parts.push(`<button class="chip" data-open="/config/repairs" data-tip="${esc(t.repairs)}" aria-label="${esc(t.repairs)}"><ha-icon icon="mdi:wrench-outline"></ha-icon>${n ? `<span class="badge" data-warn>${n}</span>` : ""}</button>`);
        } else if (key === "cpu" || key === "ram") {
          const value = last ? `${fmt.whole(key === "cpu" ? last.cpu : last.mem)} %` : "–";
          parts.push(`<button class="chip" data-open="/config/hardware" data-tip="${esc(key === "cpu" ? t.cpu : t.ram)}"><ha-icon icon="${key === "cpu" ? "mdi:cpu-64-bit" : "mdi:memory"}"></ha-icon><span>${esc(value)}</span></button>`);
        } else if (key === "user") {
          parts.push(`<button class="chip" data-open="/profile" data-tip="${esc(t.profile)}" aria-label="${esc(t.profile)}">${this.avatarHtml()}</button>`);
        }
      });
      parts.push(this.radioChip());
      parts.push(`<button class="clock" data-clock aria-haspopup="dialog"><span class="tm"></span>${cfg.clockDate ? '<span class="dt"></span>' : ""}</button>`);
      if (cfg.tray.indexOf("peek") >= 0) {
        parts.push(`<button class="peek" data-peek data-tip="${esc(t.show_desktop)}" aria-label="${esc(t.show_desktop)}"></button>`);
      }
      const html = parts.join("");
      if (this.el.tray.__html !== html) {
        this.el.tray.innerHTML = html;
        this.el.tray.__html = html;
      }
      this.paintIcons(this.el.tray);
      this.paintClock();
    }

    avatarHtml() {
      const hass = this.hass;
      const user = hass && hass.user;
      const name = (user && user.name) || "?";
      const person = user && hass.states && Object.values(hass.states).find((one) => one.entity_id.indexOf("person.") === 0 && one.attributes.user_id === user.id);
      const picture = person && typeof person.attributes.entity_picture === "string" && LINK_PATH.test(person.attributes.entity_picture) ? person.attributes.entity_picture : "";
      if (picture) return `<img src="${esc(picture)}" alt="" />`;
      const initials = name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((one) => one.charAt(0).toUpperCase())
        .join("");
      return `<span class="ava">${esc(initials || "?")}</span>`;
    }

    paintClock() {
      if (!this.active) return;
      const cfg = this.cfg;
      const now = new Date();
      const lang = (this.hass && this.hass.language) || undefined;
      let time;
      let date = "";
      try {
        time = now.toLocaleTimeString(lang, cfg.clockSeconds ? { hour: "2-digit", minute: "2-digit", second: "2-digit" } : { hour: "2-digit", minute: "2-digit" });
        date = now.toLocaleDateString(lang, { day: "2-digit", month: "2-digit", year: "numeric" });
      } catch (err) {
        time = now.toLocaleTimeString();
        date = now.toLocaleDateString();
      }
      const tm = this.el.tray.querySelector(".clock .tm");
      const dt = this.el.tray.querySelector(".clock .dt");
      if (tm && tm.textContent !== time) tm.textContent = time;
      if (dt && dt.textContent !== date) dt.textContent = date;
      const clock = this.el.tray.querySelector(".clock");
      if (clock) {
        let full = "";
        try {
          full = now.toLocaleDateString(lang, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
        } catch (err) {
          full = date;
        }
        clock.dataset.tip = full;
      }
    }

    everySecond() {
      if (!this.active) return;
      if (!this.wanted()) {
        this.deactivate();
        return;
      }
      this.paintClock();
      this.radio.look();
      if (this.mainWin.open && !this.mainWin.min) this.fitHeights();
      const hass = this.hass;
      if (hass && hass !== this.lastHass) {
        if (this.radio.target && hass.states !== this.lastStates) this.radioPaint();
        const darkChanged = !this.lastHass || !this.lastHass.themes || this.lastHass.themes.darkMode !== (hass.themes && hass.themes.darkMode);
        const langChanged = !this.lastHass || this.lastHass.language !== hass.language;
        const statesChanged = hass.states !== this.lastStates;
        this.lastHass = hass;
        this.lastStates = hass.states;
        if (darkChanged || langChanged) {
          this.renderAll();
        } else if (statesChanged) {
          this.renderTray();
          this.el.widgets.querySelectorAll(".wg").forEach((node) => {
            const w = this.cfg.widgets.find((one) => one.id === node.dataset.id);
            if (w && (w.type === "entities" || w.type === "updates")) this.fillWidget(node, w);
          });
        }
      }
      if (new Date().getSeconds() === 0) {
        this.el.widgets.querySelectorAll('.wg[data-type="clock"]').forEach((node) => {
          const w = this.cfg.widgets.find((one) => one.id === node.dataset.id);
          if (w) this.fillWidget(node, w);
        });
      }
      // Das Hauptfenster darf nicht unter die Seitenleiste rutschen (Breite aendert sich)
      if (this.cfg.sidebar) {
        const before = this.left;
        this.applyLook();
        if (before !== this.left) this.renderWindows();
      }
    }

    /* ---------------------------------------- Benachrichtigungen, Reparaturen */

    startFeeds() {
      const hass = this.hass;
      const connection = hass && hass.connection;
      if (!connection) return;
      if (typeof connection.subscribeMessage === "function") {
        const store = {};
        connection
          .subscribeMessage(
            (message) => {
              if (!message || !message.notifications) return;
              if (message.type === "removed") {
                Object.keys(message.notifications).forEach((id) => delete store[id]);
              } else {
                if (message.type === "current") Object.keys(store).forEach((id) => delete store[id]);
                Object.assign(store, message.notifications);
              }
              this.notifications = Object.keys(store).length;
              this.renderTray();
            },
            { type: "persistent_notification/subscribe" }
          )
          .then((unsub) => {
            if (this.active) this.unsubNotes = unsub;
            else Promise.resolve(unsub()).catch(() => {});
          })
          .catch(() => {});
      }
      this.fetchRepairs();
      this.repairTimer = window.setInterval(() => this.fetchRepairs(), 300000);
      if (typeof connection.subscribeEvents === "function") {
        connection
          .subscribeEvents(() => this.fetchRepairs(), "repairs_issue_registry_updated")
          .then((unsub) => {
            if (this.active) this.unsubRepairs = unsub;
            else Promise.resolve(unsub()).catch(() => {});
          })
          .catch(() => {});
      }
      this.syncSystemUse();
    }

    stopFeeds() {
      [this.unsubNotes, this.unsubRepairs].forEach((unsub) => {
        if (typeof unsub === "function") {
          try {
            Promise.resolve(unsub()).catch(() => {});
          } catch (err) {
            /* Verbindung weg */
          }
        }
      });
      this.unsubNotes = null;
      this.unsubRepairs = null;
      window.clearInterval(this.repairTimer);
      if (this.hub && typeof this.hub.useSystem === "function") {
        this.hub.useSystem("desktop", false);
        this.hub.useSystem("desktopdisk", false);
      }
    }

    async fetchRepairs() {
      const hass = this.hass;
      if (!hass || typeof hass.callWS !== "function") return;
      try {
        const result = await hass.callWS({ type: "repairs/list_issues" });
        const issues = (result && Array.isArray(result.issues) ? result.issues : []).filter((one) => one && !one.ignored && !one.dismissed_version);
        const domains = [...new Set(issues.map((one) => one.domain).filter(Boolean))];
        let localize = null;
        if (typeof hass.loadBackendTranslation === "function" && domains.length) {
          try {
            localize = await hass.loadBackendTranslation("issues", domains);
          } catch (err) {
            localize = null;
          }
        }
        const say = localize || hass.localize;
        this.repairs = issues.map((one) => {
          let title = "";
          try {
            title = say(`component.${one.domain}.issues.${one.translation_key || one.issue_id}.title`, one.translation_placeholders || {}) || "";
          } catch (err) {
            title = "";
          }
          if (!title) title = String(one.translation_key || one.issue_id || "").replace(/_/g, " ");
          const domainName = (hass.localize && hass.localize(`component.${one.domain}.title`)) || one.domain;
          return { title, domain: domainName, severity: one.severity };
        });
      } catch (err) {
        this.repairs = [];
      }
      if (!this.active) return;
      this.renderTray();
      this.el.widgets.querySelectorAll('.wg[data-type="repairs"]').forEach((node) => {
        const w = this.cfg.widgets.find((one) => one.id === node.dataset.id);
        if (w) this.fillWidget(node, w);
      });
    }

    /* ------------------------------------------------- Startmenue */

    toggleStart(fromKeyboard) {
      if (!this.el.sm.hidden) {
        this.closePops();
        return;
      }
      this.closePops();
      this.query = "";
      this.renderStart();
      const sm = this.el.sm;
      sm.hidden = false;
      const cfg = this.cfg;
      const button = this.el.apps.querySelector("[data-start]");
      const b = button ? button.getBoundingClientRect() : { left: 12, right: 60 };
      const width = sm.offsetWidth;
      // Mittig: in der Mitte des Desktops (wie bei Windows 11), nicht ueber dem Startknopf
      const deskLeft = this.left || 0;
      let left = cfg.align === "center" ? deskLeft + (window.innerWidth - deskLeft) / 2 - width / 2 : cfg.align === "right" ? b.right - width : b.left;
      left = clamp(left, (this.left || 0) + 8, window.innerWidth - width - 8);
      sm.style.left = `${Math.round(left)}px`;
      if (cfg.position === "top") {
        sm.style.top = `${cfg.size + 8}px`;
        sm.style.bottom = "auto";
        sm.style.setProperty("--from", "-8px");
      } else {
        sm.style.bottom = `${cfg.size + 8}px`;
        sm.style.top = "auto";
        sm.style.setProperty("--from", "8px");
      }
      if (button) button.setAttribute("aria-expanded", "true");
      if (fromKeyboard || !this.lastTouch) {
        const input = sm.querySelector("input");
        if (input) window.setTimeout(() => input.focus(), 30);
      }
    }

    renderStart() {
      // Waehrend ein Programm gezogen wird, bleibt die Liste stehen
      if (this.smDrag) return;
      const oldList = this.el.sm.querySelector(".sm-list");
      const view = `${this.cat}|${this.query}`;
      const top = oldList && this.smView === view ? oldList.scrollTop : 0;
      this.smView = view;
      const t = this.t;
      const hass = this.hass;
      const cats = [
        ["all", "mdi:apps", t.cat_all],
        ["recent", "mdi:history", t.cat_recent],
        ["settings", "mdi:cog-outline", t.cat_settings],
        ["system", "mdi:server", t.cat_system],
        ["panels", "mdi:view-dashboard-outline", t.cat_panels],
        ["tools", "mdi:toolbox-outline", t.cat_tools],
      ];
      if (this.allApps().some((app) => app.cat === "more")) cats.push(["more", "mdi:dots-horizontal-circle-outline", t.cat_more]);
      const user = hass && hass.user;
      const pinned = this.cfg.pinned;
      const sm = this.el.sm;
      const keepInput = sm.querySelector(".sm-search input");
      const hadFocus = keepInput && this.shadow.activeElement === keepInput;
      sm.innerHTML = `
        <div class="sm-rail">
          <div class="brand"><ha-icon icon="mdi:home-assistant"></ha-icon><span>Home Assistant</span></div>
          ${cats.map(([id, icon, label]) => `<button class="sm-cat" data-cat="${id}" aria-current="${this.cat === id}"><ha-icon icon="${icon}"></ha-icon><span>${esc(label)}</span></button>`).join("")}
        </div>
        <div class="sm-main">
          <label class="sm-search"><ha-icon icon="mdi:magnify"></ha-icon><input type="search" placeholder="${esc(t.search)}" aria-label="${esc(t.search)}" value="${esc(this.query)}" /></label>
          <div class="sm-list"></div>
        </div>
        <div class="sm-foot">
          <button class="sm-user" data-open="/profile" title="${esc(t.profile)}">${this.avatarHtml().replace('class="ava"', 'class="ava"')}<span>${esc((user && user.name) || "")}</span></button>
          <button class="sm-act" data-open="/ha-style-hub" data-goto-desktop><ha-icon icon="mdi:palette-outline"></ha-icon><span>${esc(t.style_hub)}</span></button>
          <button class="sm-act" data-restart><ha-icon icon="mdi:restart"></ha-icon><span>${esc(t.restart)}</span></button>
          <button class="sm-act" data-leave><ha-icon icon="mdi:logout-variant"></ha-icon><span>${esc(t.leave)}</span></button>
        </div>`;
      this.renderStartList(pinned);
      if (top) sm.querySelector(".sm-list").scrollTop = top;
      const input = sm.querySelector(".sm-search input");
      input.addEventListener("input", () => {
        this.query = input.value;
        this.renderStartList(this.cfg.pinned);
      });
      if (hadFocus) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
    }

    /** Programme einer Kategorie in der eigenen Reihenfolge, Neues dahinter. */
    sortApps(cat, apps) {
      const order = this.cfg.order[cat];
      if (!order) return apps;
      const at = (app) => {
        const i = order.indexOf(app.path);
        return i < 0 ? order.length : i;
      };
      return apps.map((app, i) => [at(app), i, app]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((one) => one[2]);
    }

    saveOrder(cat, paths) {
      const order = Object.assign({}, this.cfg.order);
      if (paths) order[cat] = paths.slice(0, START_MAX);
      else delete order[cat];
      this.save({ desktop_start_order: order });
    }

    /** Ein Programm in seiner Kategorie verschieben (Menue, auch Tastatur). */
    moveApp(cat, path, step) {
      const paths = this.sortApps(cat, this.allApps().filter((app) => app.cat === cat)).map((app) => app.path);
      const from = paths.indexOf(path);
      if (from < 0) return;
      const to = clamp(step === "first" ? 0 : step === "last" ? paths.length - 1 : from + step, 0, paths.length - 1);
      paths.splice(to, 0, paths.splice(from, 1)[0]);
      this.saveOrder(cat, paths);
    }

    /**
     * 1.6.5: Ein Programm im Startmenue ziehen. Maus: einfach ziehen. Finger:
     * lange druecken und dann ziehen (kurz wischen scrollt die Liste weiter).
     */
    dragApp(event, node) {
      if (event.button > 0) return;
      const grid = node.closest(".sm-grid");
      const cat = grid.dataset.sort;
      const list = this.el.sm.querySelector(".sm-list");
      const touch = event.pointerType !== "mouse";
      const start = { x: event.clientX, y: event.clientY };
      const id = event.pointerId;
      let ghost = null;
      let shift = null;
      let last = start;
      let scroll = 0;
      this.smArmed = false;
      const arm = touch ? window.setTimeout(() => (this.smArmed = true), LONG_PRESS) : 0;
      const place = () => {
        ghost.style.left = `${last.x - shift.x}px`;
        ghost.style.top = `${last.y - shift.y}px`;
        const hit = [...grid.children].find((one) => {
          const b = one.getBoundingClientRect();
          return one !== node && last.x >= b.left && last.x <= b.right && last.y >= b.top && last.y <= b.bottom;
        });
        if (!hit || hit.getAnimations().length) return;
        const nodes = [...grid.children];
        const before = nodes.map((one) => one.getBoundingClientRect());
        if (nodes.indexOf(hit) > nodes.indexOf(node)) hit.after(node);
        else hit.before(node);
        // Die anderen gleiten an ihren neuen Platz
        nodes.forEach((one, i) => {
          if (one === node) return;
          const b = one.getBoundingClientRect();
          const dx = before[i].left - b.left;
          const dy = before[i].top - b.top;
          if (dx || dy) one.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], { duration: 140, easing: "ease-out" });
        });
      };
      const begin = () => {
        const b = node.getBoundingClientRect();
        shift = { x: start.x - b.left, y: start.y - b.top };
        window.clearTimeout(this.pressTimer);
        this.el.ctx.hidden = true;
        ghost = node.cloneNode(true);
        ghost.removeAttribute("data-app");
        ghost.className = "app sm-ghost";
        ghost.style.width = `${b.width}px`;
        this.el.dk.appendChild(ghost);
        this.paintIcons(ghost);
        node.setAttribute("data-drag", "");
        this.el.sm.setAttribute("data-sorting", "");
        this.smDrag = true;
        // Am Rand der Liste scrollen
        scroll = window.setInterval(() => {
          const l = list.getBoundingClientRect();
          const step = last.y < l.top + 34 ? -9 : last.y > l.bottom - 34 ? 9 : 0;
          if (step) {
            list.scrollTop += step;
            place();
          }
        }, 16);
      };
      const move = (ev) => {
        if (ev.pointerId !== id) return;
        last = { x: ev.clientX, y: ev.clientY };
        if (!ghost) {
          const far = Math.abs(last.x - start.x) + Math.abs(last.y - start.y);
          if (far < (touch ? 12 : 6)) return;
          if (touch && !this.smArmed) {
            end();
            return;
          }
          begin();
        }
        ev.preventDefault();
        place();
      };
      const end = (ev) => {
        if (ev && ev.pointerId !== id) return;
        window.clearTimeout(arm);
        window.clearInterval(scroll);
        this.smArmed = false;
        window.removeEventListener("pointermove", move, true);
        window.removeEventListener("pointerup", end, true);
        window.removeEventListener("pointercancel", end, true);
        this.dragEnd = null;
        if (!ghost) return;
        ghost.remove();
        node.removeAttribute("data-drag");
        this.smDrag = false;
        this.suppressClick = Date.now();
        if (!this.el) return;
        this.el.sm.removeAttribute("data-sorting");
        const paths = [...grid.children].map((one) => one.dataset.app);
        const old = this.sortApps(cat, this.allApps().filter((app) => app.cat === cat)).map((app) => app.path);
        if (grid.isConnected && ev && ev.type === "pointerup" && paths.join("|") !== old.join("|")) this.saveOrder(cat, paths);
        else this.renderStart();
      };
      this.dragEnd = () => end();
      window.addEventListener("pointermove", move, true);
      window.addEventListener("pointerup", end, true);
      window.addEventListener("pointercancel", end, true);
    }

    renderStartList(pinned) {
      const t = this.t;
      const list = this.el.sm.querySelector(".sm-list");
      if (!list) return;
      const q = this.query.trim().toLocaleLowerCase();
      // Kuerzlich genutzt: in der Reihenfolge der Nutzung
      // (hoechstens RECENT_MAX - das aelteste faellt heraus; jedes Programm nur einmal)
      const seen = new Set();
      const recentApps = this.recent()
        .map((path) => this.appFor(path))
        .filter((app) => app && !seen.has(app.path) && seen.add(app.path))
        .slice(0, RECENT_MAX)
        .map((app) => Object.assign({}, app, { cat: "recent" }));
      if (!q && this.cat === "recent") {
        list.innerHTML = recentApps.length
          ? `<div class="sm-sec">${esc(t.cat_recent)}</div><div class="sm-grid">${recentApps.map((app) => `<button class="app" data-app="${esc(app.path)}" title="${esc(app.name)}">${this.tileHtml(app)}<span class="lbl">${esc(app.name)}</span></button>`).join("")}</div>`
          : `<div class="sm-empty">${esc(t.recent_none)}</div>`;
        this.paintIcons(this.el.sm);
        return;
      }
      const apps = this.allApps().filter((app) => {
        if (q) return app.name.toLocaleLowerCase().indexOf(q) >= 0 || app.path.toLocaleLowerCase().indexOf(q) >= 0;
        return this.cat === "all" || app.cat === this.cat;
      });
      // Unter "Alle" oben die sechs zuletzt genutzten
      if (!q && this.cat === "all") apps.unshift(...recentApps.slice(0, 6));
      const titles = { recent: t.cat_recent, settings: t.cat_settings, system: t.cat_system, panels: t.cat_panels, tools: t.cat_tools, more: t.cat_more };
      const groups = q ? [["", apps, ""]] : (this.cat !== "all" ? [this.cat] : ["recent", "settings", "system", "panels", "tools", "more"]).map((cat) => [titles[cat] || "", this.sortApps(cat, apps.filter((app) => app.cat === cat)), START_CATS.indexOf(cat) >= 0 ? cat : ""]);
      let html = "";
      groups.forEach(([title, items, sort]) => {
        if (!items.length) return;
        html += `${title ? `<div class="sm-sec">${esc(title)}</div>` : ""}<div class="sm-grid"${sort ? ` data-sort="${sort}"` : ""}>${items
          .map((app) => `<button class="app" data-app="${esc(app.path)}" title="${esc(app.name)}">${this.tileHtml(app)}<span class="lbl">${esc(app.name)}</span></button>`)
          .join("")}</div>`;
      });
      if (!html) html = `<div class="sm-empty">${esc(t.no_results)}</div>`;
      list.innerHTML = html;
      this.paintIcons(this.el.sm);
    }

    /* ------------------------------------------------ Kalender */

    toggleCalendar() {
      const cal = this.el.cal;
      if (!cal.hidden) {
        this.closePops();
        return;
      }
      this.closePops();
      const now = new Date();
      this.calMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      this.renderCalendar();
      cal.hidden = false;
      const cfg = this.cfg;
      cal.style.right = "8px";
      cal.style.left = "auto";
      if (cfg.position === "top") {
        cal.style.top = `${cfg.size + 8}px`;
        cal.style.bottom = "auto";
      } else {
        cal.style.bottom = `${cfg.size + 8}px`;
        cal.style.top = "auto";
      }
    }

    renderCalendar() {
      const t = this.t;
      const lang = (this.hass && this.hass.language) || undefined;
      const now = new Date();
      const month = this.calMonth;
      let title;
      let big;
      let sub;
      const names = [];
      // Wochenbeginn: Montag, im amerikanischen Englisch Sonntag
      const first = String(lang || "").toLowerCase() === "en" || String(lang || "").toLowerCase() === "en-us" ? 0 : 1;
      try {
        title = month.toLocaleDateString(lang, { month: "long", year: "numeric" });
        big = now.toLocaleTimeString(lang, { hour: "2-digit", minute: "2-digit" });
        sub = now.toLocaleDateString(lang, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
        for (let i = 0; i < 7; i += 1) {
          const day = new Date(2024, 0, 7 + first + i); // 7.1.2024 war ein Sonntag
          names.push(day.toLocaleDateString(lang, { weekday: "short" }).slice(0, 2));
        }
      } catch (err) {
        title = `${month.getMonth() + 1}/${month.getFullYear()}`;
        big = now.toLocaleTimeString();
        sub = now.toLocaleDateString();
      }
      const startOffset = (month.getDay() - first + 7) % 7;
      const cells = [];
      for (let i = 0; i < 42; i += 1) {
        const day = new Date(month.getFullYear(), month.getMonth(), 1 - startOffset + i);
        const out = day.getMonth() !== month.getMonth();
        const isNow = day.toDateString() === now.toDateString();
        cells.push(`<span class="${out ? "out" : ""}${isNow ? " now" : ""}">${day.getDate()}</span>`);
      }
      this.el.cal.innerHTML = `
        <div class="cal-big">${esc(big)}</div>
        <div class="cal-sub">${esc(sub)}</div>
        <div class="cal-head">
          <b>${esc(title)}</b>
          <button data-cal="-1" title="${esc(t.prev_month)}" aria-label="${esc(t.prev_month)}">${ICONS.chevL}</button>
          <button data-cal="0" title="${esc(t.today)}" aria-label="${esc(t.today)}" style="width:auto;padding:0 8px;font-size:12px">${esc(t.today)}</button>
          <button data-cal="1" title="${esc(t.next_month)}" aria-label="${esc(t.next_month)}">${ICONS.chevR}</button>
        </div>
        <div class="cal-grid">${names.map((one) => `<span class="wd">${esc(one)}</span>`).join("")}${cells.join("")}</div>`;
    }

    /* -------------------------------------------- Kontextmenue */

    menu(x, y, items, keepStart) {
      // Aus dem Startmenue heraus bleibt es offen (dort wird weitergearbeitet)
      if (keepStart && !this.el.sm.hidden) {
        this.el.ctx.hidden = true;
        this.el.cal.hidden = true;
      } else {
        this.closePops();
      }
      this.ctxKeepStart = !!keepStart && !this.el.sm.hidden;
      const ctx = this.el.ctx;
      this.ctxItems = items;
      window.clearTimeout(this.subTimer);
      ctx.innerHTML = this.menuHtml(items, "");
      if (!ctx.__subs) {
        ctx.__subs = true;
        // Maus: Untermenue oeffnet beim Verweilen, das alte schliesst
        ctx.addEventListener("pointerover", (event) => {
          if (event.pointerType !== "mouse") return;
          const button = event.target.closest && event.target.closest("button");
          if (!button) return;
          window.clearTimeout(this.subTimer);
          this.subTimer = window.setTimeout(() => {
            if (ctx.hidden || !button.isConnected) return;
            if (button.dataset.ctxSub !== undefined && !button.disabled) {
              if (button.getAttribute("aria-expanded") !== "true") this.openSub(button, false);
            } else {
              const panel = button.closest(".ctx-sub");
              this.closeSubs(panel ? panel.dataset.path : "", true);
            }
          }, 140);
        });
        ctx.addEventListener("pointerleave", () => window.clearTimeout(this.subTimer));
      }
      ctx.hidden = false;
      const w = ctx.offsetWidth;
      const h = ctx.offsetHeight;
      ctx.style.left = `${Math.round(clamp(x, 4, window.innerWidth - w - 4))}px`;
      ctx.style.top = `${Math.round(clamp(y + h > window.innerHeight - 4 ? y - h : y, 4, window.innerHeight - h - 4))}px`;
      ctx.style.setProperty("--from", "4px");
      this.menuAt = Date.now();
      const firstButton = ctx.querySelector("button:not([disabled])");
      if (firstButton && !this.lastTouch) firstButton.focus({ preventScroll: true });
    }

    /** Zeilen eines Menues; Pfad = Stelle im Menue ("2" oder "2.0"). */
    menuHtml(items, prefix) {
      return items
        .map((item, index) => {
          const at = `${prefix}${index}`;
          if (item === "-") return "<hr />";
          if (item.cap) return `<div class="cap">${esc(item.cap)}</div>`;
          if (item.swatches) {
            return `<div class="sw-row" role="group" aria-label="${esc(item.label || "")}">${item.swatches
              .map((color) => `<button role="menuitemradio" data-ctx="${at}" data-sw="${esc(color)}" style="--sw:${esc(color)}" aria-checked="${item.current === color}" title="${esc(color)}" aria-label="${esc(color)}"></button>`)
              .join("")}</div>`;
          }
          const icon = item.image ? `<img class="ctx-img" src="${esc(item.image)}" alt="" />` : item.icon ? `<ha-icon icon="${esc(item.icon)}"></ha-icon>` : '<span class="ctx-gap"></span>';
          if (item.sub) {
            return `<button role="menuitem" aria-haspopup="menu" aria-expanded="false" data-ctx-sub="${at}"${item.disabled ? " disabled" : ""}>${icon}<span class="ctx-l">${esc(item.label)}</span><ha-icon class="ctx-more" icon="mdi:chevron-right"></ha-icon></button>`;
          }
          return `<button role="menuitem" data-ctx="${at}"${item.disabled ? " disabled" : ""}>${icon}<span class="ctx-l">${esc(item.label)}</span></button>`;
        })
        .join("");
    }

    /** Der Eintrag zu einer Stelle im Menue. */
    ctxItem(at) {
      let list = this.ctxItems || [];
      let item = null;
      String(at)
        .split(".")
        .forEach((part) => {
          item = (list && list[Number(part)]) || null;
          list = item && item.sub;
        });
      return item;
    }

    /** 1.6.5: Untermenue neben dem Eintrag oeffnen (rechts, sonst links). */
    openSub(button, focus) {
      const ctx = this.el.ctx;
      const at = button.dataset.ctxSub;
      const item = this.ctxItem(at);
      if (!item || !item.sub || button.disabled) return;
      const from = button.closest(".ctx-sub") || ctx;
      this.closeSubs(from === ctx ? "" : from.dataset.path, true);
      const sub = document.createElement("div");
      sub.className = "ctx-sub";
      sub.dataset.path = at;
      sub.setAttribute("role", "menu");
      sub.setAttribute("aria-label", item.label);
      sub.innerHTML = this.menuHtml(item.sub, `${at}.`);
      ctx.appendChild(sub);
      button.setAttribute("aria-expanded", "true");
      const base = ctx.getBoundingClientRect();
      const box = from.getBoundingClientRect();
      const row = button.getBoundingClientRect();
      const w = sub.offsetWidth;
      const h = sub.offsetHeight;
      const right = box.right - 3 + w <= window.innerWidth - 4;
      const x = right ? box.right - 3 : Math.max(4, box.left + 3 - w);
      const y = clamp(row.top - 6, 4, Math.max(4, window.innerHeight - h - 4));
      sub.style.left = `${Math.round(x - base.left)}px`;
      sub.style.top = `${Math.round(y - base.top)}px`;
      if (focus) {
        const first = sub.querySelector("button:not([disabled])");
        if (first) first.focus({ preventScroll: true });
      }
    }

    /** Untermenues schliessen: at und alles darunter (inner: nur darunter). */
    closeSubs(at, inner) {
      const ctx = this.el.ctx;
      ctx.querySelectorAll(".ctx-sub").forEach((sub) => {
        const path = sub.dataset.path;
        const below = !at || path.indexOf(`${at}.`) === 0;
        if (below || (!inner && path === at)) {
          const button = ctx.querySelector(`[data-ctx-sub="${path}"]`);
          if (button) button.setAttribute("aria-expanded", "false");
          sub.remove();
        }
      });
    }

    appMenu(x, y, path, from, cat) {
      const t = this.t;
      const cfg = this.cfg;
      const pinned = cfg.pinned.indexOf(path) >= 0;
      const onDesk = cfg.icons.indexOf(path) >= 0;
      const items = [
        { label: t.open, icon: "mdi:open-in-app", run: () => this.openApp(path), leave: true },
        { label: t.open_new, icon: "mdi:dock-window", run: () => this.openApp(path, true), disabled: !cfg.multi || TOOL_ID.test(path) || FOLDER_ID.test(path), leave: true },
        "-",
        pinned
          ? { label: t.unpin, icon: "mdi:pin-off-outline", run: () => this.changeList("desktop_pinned", (list) => list.filter((one) => one !== path)) }
          : { label: t.pin, icon: "mdi:pin-outline", run: () => this.changeList("desktop_pinned", (list) => list.concat([path]).slice(0, PINNED_MAX)), disabled: cfg.pinned.length >= PINNED_MAX },
        onDesk
          ? { label: t.from_desktop, icon: "mdi:monitor-off", run: () => this.changeList("desktop_icons", (list) => list.filter((one) => one !== path)) }
          : { label: t.to_desktop, icon: "mdi:monitor-shimmer", run: () => this.changeList("desktop_icons", (list) => list.concat([path]).slice(0, ICONS_MAX)), disabled: cfg.icons.length >= ICONS_MAX },
      ];
      // 1.6.4: In einen Ordner legen (Programme) bzw. Ordner loeschen
      if (FOLDER_ID.test(path)) {
        const id = path.slice(7);
        items.push("-", {
          label: t.folder_delete,
          icon: "mdi:folder-remove-outline",
          run: () =>
            window.setTimeout(
              () =>
                this.menu(x, y, [
                  { cap: (this.folderById(id) || {}).name || t.folder_default },
                  { label: t.folder_delete_confirm, icon: "mdi:delete-outline", run: () => this.deleteFolder(id) },
                  { label: t.card_cancel, icon: "mdi:close", run: () => {} },
                ]),
              0
            ),
        });
      } else if (cfg.folders.length) {
        items.push("-");
        const sub = [];
        items.push({ label: t.folder_put_menu, icon: "mdi:folder-arrow-right-outline", sub });
        cfg.folders.forEach((folder) => {
          const inside = folder.items.indexOf(path) >= 0;
          sub.push({ label: folder.name || t.folder_default, icon: inside ? "mdi:check" : folder.icon || "mdi:folder", run: () => this.putInFolder(path, folder.id), disabled: inside });
        });
      }
      const color = cfg.colors[path];
      if (!isProgram(path)) items.splice(1, items.length);
      else items.push(
        "-",
        {
          label: t.icon_color,
          icon: "mdi:palette-outline",
          sub: [
            { swatches: PALETTE, current: color, label: t.icon_color, run: (value) => this.changeColor(path, value) },
            { label: t.icon_color_reset, icon: "mdi:palette-swatch-outline", run: () => this.changeColor(path, ""), disabled: !color },
          ],
        }
      );
      if (cat) {
        // 1.6.5: Reihenfolge auch ohne Ziehen
        items.push({
          label: t.order,
          icon: "mdi:sort",
          sub: [
            { label: t.order_first, icon: "mdi:page-first", run: () => this.moveApp(cat, path, "first") },
            { label: t.order_prev, icon: "mdi:chevron-left", run: () => this.moveApp(cat, path, -1) },
            { label: t.order_next, icon: "mdi:chevron-right", run: () => this.moveApp(cat, path, 1) },
            { label: t.order_last, icon: "mdi:page-last", run: () => this.moveApp(cat, path, "last") },
            "-",
            { label: t.order_reset, icon: "mdi:restore", run: () => this.saveOrder(cat, null), disabled: !cfg.order[cat] },
          ],
        });
      }
      if (from === "task") {
        const item = (this.tbItems || []).find((one) => one.app.path === path || (one.win && this.appOrGuess(one.win.path).path === path));
        if (item && item.win) {
          items.push("-", { label: t.close, icon: "mdi:close", run: () => this.closeWin(item.win) });
        }
      }
      this.menu(x, y, items, from === "start");
    }

    wallMenu(x, y) {
      const t = this.t;
      const area = this.el.area.getBoundingClientRect();
      const px = area.width ? (x - area.left) / area.width : 0.5;
      const py = area.height ? (y - area.top) / area.height : 0.1;
      const add = (type, chosen) => () =>
        this.changeWidgets((list) =>
          list.concat([{ id: uid(), type, x: +clamp(px, 0, 0.9).toFixed(4), y: +clamp(py, 0, 0.9).toFixed(4), w: type === "clock" ? WIDGET_SIZES.s : WIDGET_SIZES.m, title: "", items: chosen || [] }]).slice(0, WIDGETS_MAX)
        );
      const full = this.cfg.widgets.length >= WIDGETS_MAX;
      const widgets = [];
      WIDGET_TYPES.forEach((type) => {
        const [icon, label] = this.widgetMeta(type);
        if (type === "camera") {
          // 1.6.5: gleich die Kamera waehlen
          widgets.push({
            label,
            icon,
            disabled: full,
            sub: this.cameraItems("", (id) => add(type, [id])()),
          });
          return;
        }
        if (type === "card") widgets.push("-");
        const run = type === "card" ? () => this.openCardDialog("", { x: px, y: py }) : add(type);
        widgets.push({ label: type === "card" ? `${label} …` : label, icon, run, disabled: full });
      });
      const items = [{ label: t.widget_add, icon: "mdi:widgets-outline", sub: widgets }];
      // 1.6.4: neuer Ordner an der Stelle des Rechtsklicks
      const iconArea = this.el.icons.getBoundingClientRect();
      const { rows, cols } = this.iconCells();
      const cell = [clamp(Math.round((x - iconArea.left - 12 - 40) / CELL_W), 0, cols - 1), clamp(Math.round((y - iconArea.top - 12 - 40) / CELL_H), 0, rows - 1)];
      items.push({ label: t.folder_new, icon: "mdi:folder-plus-outline", run: () => this.newFolder(cell), disabled: this.cfg.folders.length >= FOLDERS_MAX });
      items.push({ label: t.cat_tools, icon: "mdi:tools", sub: this.tools().map((one) => ({ label: one.name, icon: one.icon, image: one.image, run: () => this.openApp(one.path) })) });
      if (this.allWins().length) {
        items.push({
          label: t.windows,
          icon: "mdi:dock-window",
          sub: [
            { label: t.show_desktop, icon: "mdi:monitor", run: () => this.peek() },
            { label: t.close_all, icon: "mdi:close-box-multiple-outline", run: () => this.wins.slice().forEach((win) => this.closeWin(win)), disabled: !this.wins.length },
          ],
        });
      }
      items.push("-", { label: t.style_hub, icon: "mdi:palette-outline", run: () => this.openStyleHub() });
      this.menu(x, y, items);
    }

    widgetMenu(x, y, id) {
      const t = this.t;
      const w = this.cfg.widgets.find((one) => one.id === id);
      if (!w) return;
      const size = (px) => () => this.changeWidgets((list) => list.map((one) => (one.id === id ? Object.assign({}, one, { w: px }) : one)));
      const sizes = WIDGET_SIZES;
      const change = (values) => () => this.changeWidgets((list) => list.map((one) => (one.id === id ? Object.assign({}, one, values) : one)));
      const items = [
        { label: t.widget_size, icon: "mdi:resize", sub: Object.keys(sizes).map((key) => ({ label: t[`size_${key}`], icon: w.w === sizes[key] ? "mdi:check" : "", run: size(sizes[key]) })) },
        "-",
      ];
      if (w.type === "camera") {
        const id2 = w.items[0];
        if (id2) items.push({ label: t.cam_window, icon: "mdi:open-in-new", run: () => this.openCamera(id2) });
        items.push(
          { label: t.cam_choose, icon: "mdi:cctv", sub: this.cameraItems(id2, (one) => change({ items: [one] })()) },
          { label: t.cam_live, icon: w.live ? "mdi:check" : "", run: change({ live: !w.live }) },
          "-"
        );
      }
      if (w.type === "radio") {
        items.push({ label: t.rd_window, icon: "mdi:open-in-new", run: () => this.openApp(RADIO_PATH), disabled: !this.radio.installed });
        if (this.radio.session) items.push({ label: t.rd_stop, icon: "mdi:stop", run: () => this.radio.stop() });
        items.push("-");
      }
      if (w.type === "card") items.push({ label: t.card_edit, icon: "mdi:card-bulleted-settings-outline", run: () => this.openCardDialog(id) });
      if (w.type === "system") {
        // 1.6.4: Verlauf unter den Werten ein- oder ausblenden
        items.push({ label: t.widget_chart, icon: w.chart ? "mdi:check" : "", run: () => this.changeWidgets((list) => list.map((one) => (one.id === id ? Object.assign({}, one, { chart: !w.chart }) : one))) });
      }
      items.push(
        { label: t.widget_edit, icon: "mdi:pencil-outline", run: () => this.openStyleHub() },
        { label: t.widget_remove, icon: "mdi:delete-outline", run: () => this.changeWidgets((list) => list.filter((one) => one.id !== id)) }
      );
      this.menu(x, y, items);
    }

    windowMenu(x, y, win) {
      const t = this.t;
      const isMax = win.max || win.snap;
      this.menu(x, y, [
        { label: win.min ? t.restore : t.minimize, icon: "mdi:window-minimize", run: () => (win.min ? this.clickTaskItem((this.tbItems || []).findIndex((one) => one.win === win)) : this.minimizeWin(win)) },
        { label: isMax ? t.restore : t.maximize, icon: isMax ? "mdi:window-restore" : "mdi:window-maximize", run: () => this.toggleMax(win) },
        "-",
        { label: t.close, icon: "mdi:close", run: () => this.closeWin(win) },
      ]);
    }

    openStyleHub() {
      try {
        window.sessionStorage.setItem(GOTO_KEY, "settings:desktop");
      } catch (err) {
        /* egal */
      }
      this.openApp("/ha-style-hub");
    }

    peek() {
      const visible = this.visibleWins();
      if (visible.length) {
        this.peeked = visible;
        visible.forEach((win) => {
          win.min = true;
        });
      } else if (this.peeked) {
        this.peeked.forEach((win) => {
          win.min = false;
        });
        this.peeked = null;
      }
      this.renderWindows();
      this.renderTaskbar();
    }

    closePops() {
      if (!this.el) return;
      if (this.smDrag && typeof this.dragEnd === "function") this.dragEnd();
      ["sm", "cal", "ctx", "rad"].forEach((key) => {
        this.el[key].hidden = true;
      });
      const start = this.el.apps.querySelector("[data-start]");
      if (start) start.setAttribute("aria-expanded", "false");
    }

    toast(text) {
      const el = this.el && this.el.toast;
      if (!el) return;
      el.textContent = text;
      el.hidden = false;
      window.clearTimeout(this.toastTimer);
      this.toastTimer = window.setTimeout(() => {
        el.hidden = true;
      }, 3200);
    }

    /* ------------------------------------------- Speichern */

    /** Eine Liste (angeheftet, Symbole) aendern und in Home Assistant speichern. */
    changeList(key, change) {
      const current = key === "desktop_pinned" ? this.cfg.pinned : this.cfg.icons;
      this.save({ [key]: change(current.slice()) });
    }

    /** Eigene Farbe eines Programm-Symbols (leer = Standard). */
    changeColor(path, color) {
      const colors = Object.assign({}, this.cfg.colors);
      if (color && HEX_COLOR.test(color)) colors[path] = color;
      else delete colors[path];
      // Gezeichnete Symbole neu (sie merken sich ihr HTML)
      [this.el.icons, this.el.apps].forEach((node) => {
        node.__html = "";
      });
      this.save({ desktop_icon_colors: colors });
    }

    changeWidgets(change) {
      this.save({ desktop_widgets: change(this.cfg.widgets.map((w) => Object.assign({}, w))) });
    }

    async save(values) {
      // Sofort zeigen - der Server schickt den Stand ohnehin an alle zurueck.
      const settings = this.hub.config && this.hub.config.settings;
      if (settings) Object.assign(settings, values);
      this.renderAll();
      const hass = this.hass;
      if (!hass || typeof hass.callWS !== "function") return;
      try {
        await hass.callWS({ type: "ha_style_hub/desktop", values });
      } catch (err) {
        this.toast(`${this.t.saved_failed}: ${(err && (err.message || err.code)) || err}`);
      }
    }

    /* ---------------------------------------------- Ereignisse */

    bindEvents() {
      const sh = this.shadow;
      // Touch erkennen: dann kein Fokus ins Suchfeld (Tastatur), Antippen oeffnet
      sh.addEventListener(
        "pointerdown",
        (event) => {
          this.lastTouch = event.pointerType === "touch" || event.pointerType === "pen";
        },
        true
      );
      sh.addEventListener("pointerdown", (event) => this.pointerDown(event));
      // Logo des Senders neben der Uhr: zeigen, sobald es geladen ist
      this.el.tray.addEventListener("load", (event) => event.target.matches(".rd-pic img") && event.target.setAttribute("data-ok", ""), true);
      this.el.tray.addEventListener("error", (event) => event.target.matches(".rd-pic img") && event.target.remove(), true);
      // 1.6.4: Dateien vom Rechner auf ein Ordner-Symbol ziehen = hochladen
      const folderIcon = (event) => {
        const el = this.own(event);
        const icon = el && el.closest && el.closest(".icons .icon");
        return icon && FOLDER_ID.test(icon.dataset.path || "") ? icon : null;
      };
      const clearDrop = () => this.el && this.el.icons.querySelectorAll(".icon[data-filedrop]").forEach((n) => n.removeAttribute("data-filedrop"));
      sh.addEventListener("dragover", (event) => {
        if (!hasFiles(event)) return;
        const icon = folderIcon(event);
        clearDrop();
        if (!icon) {
          // Daneben fallen lassen oeffnet sonst die Datei im Browser (Desktop weg)
          const el = this.own(event);
          if (el && el.closest && el.closest(".wall, .icons") && !event.defaultPrevented) {
            event.preventDefault();
            event.dataTransfer.dropEffect = "none";
          }
          return;
        }
        event.preventDefault();
        event.dataTransfer.dropEffect = "copy";
        icon.setAttribute("data-filedrop", "");
      });
      sh.addEventListener("dragleave", clearDrop);
      sh.addEventListener("drop", (event) => {
        if (!hasFiles(event)) return;
        const icon = folderIcon(event);
        clearDrop();
        if (!icon) {
          const el = this.own(event);
          if (el && el.closest && el.closest(".wall, .icons")) event.preventDefault();
          return;
        }
        event.preventDefault();
        this.uploadToFolder(icon.dataset.path.slice(7), [...event.dataTransfer.files], null);
      });
      // Ziehen an Titelleiste, Rand oder Widget markiert keinen Text in der Seite
      sh.addEventListener("mousedown", (event) => {
        const el = this.own(event);
        if (el && el.closest(".win-bar, .rs, [data-drag-handle]") && !el.closest("button")) {
          event.preventDefault();
        }
      });
      // 1.6.5: Name eines Programms sofort zeigen, nicht erst nach Sekunden
      const tipFor = (event) => {
        const el = this.own(event);
        return (el && el.closest && el.closest(".tb [data-tip]")) || null;
      };
      sh.addEventListener("pointerover", (event) => {
        if (event.pointerType !== "mouse") return;
        const node = tipFor(event);
        const el = this.own(event);
        if (node) this.showTip(node);
        else if (el && el.closest && el.closest(".tip")) window.clearTimeout(this.tipOff);
        else if (this.tipNode) this.hideTip(this.tipWin ? 220 : 60);
      });
      this.host.addEventListener("pointerleave", () => this.tipNode && this.hideTip(120));
      sh.addEventListener("focusin", (event) => {
        const node = tipFor(event);
        if (node && node.matches(":focus-visible")) this.showTip(node);
      });
      sh.addEventListener("focusout", (event) => tipFor(event) && this.hideTip(80));
      sh.addEventListener("pointerdown", (event) => tipFor(event) && this.hideTip(), true);
      // Finger im Startmenue: nach langem Druck zieht er das Programm statt zu scrollen
      sh.addEventListener("touchmove", (event) => this.smArmed && event.cancelable && event.preventDefault(), { passive: false });
      sh.addEventListener("click", (event) => this.click(event));
      sh.addEventListener("dblclick", (event) => this.dblClick(event));
      sh.addEventListener("contextmenu", (event) => this.contextMenu(event));
      // Lange druecken = Rechtsklick (Touch)
      sh.addEventListener(
        "pointerdown",
        (event) => {
          if (event.pointerType === "mouse") return;
          const start = { x: event.clientX, y: event.clientY };
          const target = this.own(event);
          // Auf Karten (eigenes Halten) kein Kontextmenue
          if (target && target.closest && target.closest(".wg-card, [data-no-press]")) return;
          window.clearTimeout(this.pressTimer);
          const cancel = () => {
            window.clearTimeout(this.pressTimer);
            sh.removeEventListener("pointermove", moveCheck, true);
            sh.removeEventListener("pointerup", cancel, true);
            sh.removeEventListener("pointercancel", cancel, true);
          };
          const moveCheck = (ev) => {
            if (Math.abs(ev.clientX - start.x) + Math.abs(ev.clientY - start.y) > 10) cancel();
          };
          sh.addEventListener("pointermove", moveCheck, true);
          sh.addEventListener("pointerup", cancel, true);
          sh.addEventListener("pointercancel", cancel, true);
          this.pressTimer = window.setTimeout(() => {
            cancel();
            this.suppressClick = Date.now();
            this.contextFor(target, start.x, start.y);
          }, LONG_PRESS);
        },
        true
      );
      // Klick in die echte Seite: das Hauptfenster nach vorn, Navigation dort gilt als gewollt
      const ppr = this.main.shadowRoot.querySelector("partial-panel-resolver");
      if (ppr && !ppr.__hsdBound) {
        ppr.__hsdBound = true;
        const mark = () => {
          if (!this.active) return;
          this.intentUntil = Date.now() + 1500;
        };
        ppr.addEventListener(
          "pointerdown",
          () => {
            if (!this.active) return;
            mark();
            this.closePops();
            if (this.mainWin.open && this.focused() !== this.mainWin) {
              this.focus(this.mainWin);
              this.renderWindows();
              this.renderTaskbar();
            }
          },
          true
        );
        ppr.addEventListener("keydown", mark, true);
        ppr.addEventListener("click", mark, true);
      }
    }

    /** Das Element dieses Desktops, auf das gezeigt wurde (nicht eins in ha-icon & Co.). */
    own(event) {
      const path = event.composedPath();
      return path.find((node) => node && node.nodeType === 1 && node.getRootNode && node.getRootNode() === this.shadow) || null;
    }

    pointerDown(event) {
      const el = this.own(event);
      if (!el || !el.closest) return;
      const rs = el.closest(".rs");
      if (rs) {
        const win = this.winById(rs.closest(".win").dataset.id);
        if (win) this.startDrag(event, win, rs.closest(".win"), rs.dataset.e);
        return;
      }
      const bar = el.closest(".win-bar");
      if (bar && !el.closest("button")) {
        const win = this.winById(bar.closest(".win").dataset.id);
        if (win) this.startDrag(event, win, bar.closest(".win"), "");
        return;
      }
      const winNode = el.closest(".win");
      if (winNode) {
        const win = this.winById(winNode.dataset.id);
        if (win && this.focused() !== win) {
          this.focus(win);
          this.renderWindows();
          this.renderTaskbar();
        }
      }
      const handle = el.closest("[data-drag-handle]");
      if (handle && !el.closest("button")) {
        this.dragWidget(event, handle.closest(".wg"));
        return;
      }
      if (!el.closest(".pop") && !el.closest(".tip") && !el.closest("[data-start]") && !el.closest("[data-clock]") && !el.closest("[data-radio]")) {
        this.closePops();
      } else if (!this.el.ctx.hidden && !el.closest(".ctx")) {
        // Klick ins offene Startmenue: nur das Kontextmenue schliesst
        this.el.ctx.hidden = true;
      }
      // 1.6.5: Programme im Startmenue sortieren
      const app = el.closest(".sm-grid[data-sort] .app");
      if (app) this.dragApp(event, app);
      // Symbole auf dem Desktop und angeheftete Programme lassen sich ziehen
      const icon = el.closest(".icons .icon");
      if (icon) {
        this.dragIcon(event, icon);
      }
      const task = el.closest("[data-tb]");
      if (task) {
        const item = (this.tbItems || [])[Number(task.dataset.tb)];
        if (item && item.pinned) this.dragTask(event, task, Number(task.dataset.tb));
      }
      // Eine Karte im Widget darf das Hauptfenster oeffnen (Aktion "Navigieren")
      if (el.closest(".wg-card")) this.intentUntil = Date.now() + 1500;
      if (el.closest(".wall") && !el.closest(".icon") && this.selIcon) {
        this.selIcon = "";
        this.renderIcons();
      }
    }

    click(event) {
      if (this.suppressClick && Date.now() - this.suppressClick < 700) {
        event.preventDefault();
        return;
      }
      const el = this.own(event);
      if (!el || !el.closest) return;
      const t = (sel) => el.closest(sel);
      let hit;
      if ((hit = t("[data-act]"))) {
        const win = this.winById(hit.closest(".win").dataset.id);
        if (!win) return;
        if (hit.dataset.act === "min") this.minimizeWin(win);
        else if (hit.dataset.act === "max") this.toggleMax(win);
        else if (hit.dataset.act === "close") this.closeWin(win);
        return;
      }
      if (t("[data-tip-close]") || t("[data-tip-open]")) {
        const win = this.tipWin;
        const close = !!t("[data-tip-close]");
        this.hideTip();
        if (!win || this.allWins().indexOf(win) < 0) return;
        if (close) {
          this.closeWin(win);
        } else {
          this.closePops();
          win.min = false;
          this.focus(win);
          this.renderWindows();
          this.renderTaskbar();
        }
        return;
      }
      if (t("[data-start]")) {
        this.toggleStart(event.detail === 0);
        return;
      }
      if ((hit = t("[data-tb]"))) {
        this.clickTaskItem(Number(hit.dataset.tb));
        return;
      }
      if ((hit = t("[data-cat]"))) {
        this.cat = hit.dataset.cat;
        this.query = "";
        this.renderStart();
        return;
      }
      if ((hit = t("[data-app]"))) {
        this.openApp(hit.dataset.app);
        return;
      }
      if ((hit = t("[data-wg-act]"))) {
        const wid = hit.closest(".wg") && hit.closest(".wg").dataset.id;
        if (!wid) return;
        if (hit.dataset.wgAct === "fold") this.toggleWidget(wid);
        else if (hit.dataset.wgAct === "radio") this.radio.toggle();
        else if (hit.dataset.wgAct === "edit") this.openCardDialog(wid);
        else if (hit.dataset.wgAct === "camera") {
          const one = this.cfg.widgets.find((w) => w.id === wid);
          if (one && one.items[0]) this.openCamera(one.items[0]);
        }
        return;
      }
      // Klick auf das Bild einer Kamera: gross in einem Fenster
      if ((hit = t(".wg-cam"))) {
        const one = this.cfg.widgets.find((w) => w.id === hit.closest(".wg").dataset.id);
        if (one && one.items[0]) this.openCamera(one.items[0]);
        return;
      }
      if ((hit = t("[data-ctx-sub]"))) {
        const open = hit.getAttribute("aria-expanded") === "true";
        if (open && this.lastTouch) this.closeSubs(hit.dataset.ctxSub);
        else this.openSub(hit, event.detail === 0);
        return;
      }
      if ((hit = t("[data-ctx]"))) {
        const item = this.ctxItem(hit.dataset.ctx);
        const stay = this.ctxKeepStart && item && !item.leave;
        if (stay) {
          this.el.ctx.hidden = true;
        } else {
          this.closePops();
        }
        if (item && item.swatches && hit.dataset.sw) {
          item.run(hit.dataset.sw);
        } else if (item && item.run && !item.disabled) {
          item.run();
        }
        // Startmenue offen lassen und mit der Aenderung neu zeichnen
        if (stay && !this.el.sm.hidden) this.renderStart();
        return;
      }
      if ((hit = t("[data-cal]"))) {
        const step = Number(hit.dataset.cal);
        const now = new Date();
        this.calMonth = step === 0 ? new Date(now.getFullYear(), now.getMonth(), 1) : new Date(this.calMonth.getFullYear(), this.calMonth.getMonth() + step, 1);
        this.renderCalendar();
        return;
      }
      if (t("[data-radio]")) {
        this.toggleRadio();
        return;
      }
      if (t("[data-clock]")) {
        this.toggleCalendar();
        return;
      }
      if (t("[data-peek]")) {
        this.peek();
        return;
      }
      if (t("[data-notifications]")) {
        this.closePops();
        this.main.dispatchEvent(new CustomEvent("hass-show-notifications", { bubbles: true, composed: true }));
        return;
      }
      if (t("[data-restart]")) {
        this.closePops();
        if (typeof this.hub.restart === "function") this.hub.restart();
        return;
      }
      if (t("[data-leave]")) {
        this.closePops();
        this.leave();
        return;
      }
      if ((hit = t("[data-more-info]"))) {
        this.closePops();
        const ha = this.hub.root;
        ha.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: hit.dataset.moreInfo }, bubbles: true, composed: true }));
        return;
      }
      if ((hit = t("[data-open]"))) {
        if (hit.hasAttribute("data-goto-desktop")) {
          this.closePops();
          this.openStyleHub();
          return;
        }
        this.openApp(hit.dataset.open);
        return;
      }
      if ((hit = t(".icons .icon"))) {
        // Maus: markieren (Doppelklick oeffnet), Touch/Tastatur: oeffnen
        if (this.lastTouch || event.detail === 0) {
          this.openApp(hit.dataset.path);
        } else {
          this.selIcon = hit.dataset.path;
          this.renderIcons();
        }
      }
    }

    dblClick(event) {
      const el = this.own(event);
      if (!el || !el.closest) return;
      const icon = el.closest(".icons .icon");
      if (icon) {
        this.openApp(icon.dataset.path);
        return;
      }
      const bar = el.closest(".win-bar");
      if (bar && !el.closest("button")) {
        const win = this.winById(bar.closest(".win").dataset.id);
        if (win) this.toggleMax(win);
      }
    }

    contextMenu(event) {
      const el = this.own(event);
      if (!el || !el.closest) return;
      // Eingabefelder behalten ihr eigenes Menue
      if (el.closest("input")) return;
      event.preventDefault();
      if (this.menuAt && Date.now() - this.menuAt < 600) return;
      this.contextFor(el, event.clientX, event.clientY);
    }

    contextFor(el, x, y) {
      if (!el || !el.closest) return;
      let hit;
      if ((hit = el.closest("[data-app]"))) {
        const grid = hit.closest(".sm-grid[data-sort]");
        this.appMenu(x, y, hit.dataset.app, "start", grid ? grid.dataset.sort : "");
        this.el.sm.hidden = false;
        this.el.ctx.hidden = false;
        return;
      }
      if ((hit = el.closest("[data-tb]"))) {
        const item = (this.tbItems || [])[Number(hit.dataset.tb)];
        if (item) this.appMenu(x, y, item.app.path, "task");
        return;
      }
      // Ordnerfenster: Programme und Dateien (langes Druecken auf Touch)
      if ((hit = el.closest("[data-fo-app], [data-fo-file-name]"))) {
        const winNode = hit.closest(".win");
        const win = winNode && this.wins.find((one) => one.id === winNode.dataset.id);
        if (win && hit.dataset.foApp) this.folderAppMenu(x, y, win, hit.dataset.foApp);
        else if (win) this.folderFileMenu(x, y, win, hit.dataset.foFileName);
        return;
      }
      if ((hit = el.closest(".icons .icon"))) {
        this.appMenu(x, y, hit.dataset.path, "icon");
        return;
      }
      if (el.closest("[data-radio]")) {
        this.radioMenu(x, y);
        return;
      }
      if ((hit = el.closest(".wg"))) {
        this.widgetMenu(x, y, hit.dataset.id);
        return;
      }
      if ((hit = el.closest(".win-bar"))) {
        const win = this.winById(hit.closest(".win").dataset.id);
        if (win) this.windowMenu(x, y, win);
        return;
      }
      if (el.closest(".wall")) {
        this.wallMenu(x, y);
      }
    }

    /** Klick ausserhalb des Desktops (in die echte Seite): Menues zu. */
    globalDown(event) {
      if (!this.el) return;
      const path = event.composedPath();
      const inside = path.indexOf(this.host) >= 0;
      if (!inside) this.closePops();
      // Klicks in Dialogen von Home Assistant (Karteneditor im Dashboard,
      // Mehr-Infos …) gehoeren zum Fenster: was sie danach an der Adresse
      // aendern, ist gewollt. Nur die Seitenleiste fuehrt vom Desktop weg.
      if (this.active && !path.some((one) => one && one.tagName === "HA-SIDEBAR")) {
        this.intentUntil = Math.max(this.intentUntil, Date.now() + 1500);
      }
    }

    keyDown(event) {
      if (!this.el) return;
      // Im Kartendialog gehoeren die Tasten den Feldern von Home Assistant
      if (cardsOpen()) return;
      // Bildansicht offen: Tasten gehen an sie
      if (this.iv && this.el.ctx.hidden) {
        if (this.ivKey(event)) {
          event.preventDefault();
          event.stopPropagation();
        }
        return;
      }
      // Taschenrechner im Vordergrund: Tasten gehen an ihn
      const top = this.focused();
      if (top && top.kind === "tool" && top.tool === "draw" && !top.min && this.el.sm.hidden && this.el.ctx.hidden) {
        const target = event.composedPath()[0];
        const typing = target && target.matches && target.matches("input[type=text], textarea, [contenteditable]");
        if (!typing && this.drawKey(top, event)) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }
      }
      if (top && top.kind === "tool" && top.tool === "explorer" && !top.min && this.el.sm.hidden && this.el.ctx.hidden) {
        const target = event.composedPath()[0];
        const typing = target && target.matches && target.matches("input, textarea, select, [contenteditable]");
        if (!typing && this.exKey(top, event)) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }
      }
      if (top && top.kind === "tool" && top.tool === "calculator" && this.el.sm.hidden && this.el.ctx.hidden) {
        const target = event.composedPath()[0];
        const typing = target && target.matches && target.matches("input, textarea, select, [contenteditable]");
        if (!typing && this.calcKey(top, event)) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }
      }
      if (event.key === "Escape") {
        const open = !this.el.sm.hidden || !this.el.cal.hidden || !this.el.ctx.hidden || !this.el.rad.hidden;
        if (open) {
          event.stopPropagation();
          this.closePops();
          const start = this.el.apps.querySelector("[data-start]");
          if (start) start.focus({ preventScroll: true });
        }
        return;
      }
      // Pfeiltasten im Kontextmenue
      // 1.6.5: nach rechts ins Untermenue, nach links zurueck
      if (!this.el.ctx.hidden && (event.key === "ArrowRight" || event.key === "ArrowLeft")) {
        const at = this.shadow.activeElement;
        if (at && at.closest(".ctx")) {
          const sub = at.closest(".ctx-sub");
          if (event.key === "ArrowRight" && at.dataset.ctxSub !== undefined) this.openSub(at, true);
          else if (event.key === "ArrowLeft" && sub) {
            const parent = this.el.ctx.querySelector(`[data-ctx-sub="${sub.dataset.path}"]`);
            this.closeSubs(sub.dataset.path);
            if (parent) parent.focus({ preventScroll: true });
          } else return;
          event.preventDefault();
        }
        return;
      }
      if (!this.el.ctx.hidden && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
        const at = this.shadow.activeElement;
        const panel = (at && at.closest && at.closest(".ctx-sub")) || this.el.ctx;
        const buttons = [...panel.querySelectorAll("button:not([disabled])")].filter((one) => (one.closest(".ctx-sub") || this.el.ctx) === panel);
        const index = buttons.indexOf(this.shadow.activeElement);
        const next = buttons[(index + (event.key === "ArrowDown" ? 1 : -1) + buttons.length) % buttons.length];
        if (next) {
          event.preventDefault();
          next.focus();
        }
        return;
      }
      // Enter im Suchfeld: erstes Ergebnis oeffnen
      if (event.key === "Enter" && !this.el.sm.hidden && this.shadow.activeElement && this.shadow.activeElement.matches("input")) {
        const first = this.el.sm.querySelector("[data-app]");
        if (first) {
          event.preventDefault();
          this.openApp(first.dataset.app);
        }
      }
    }

    /** Fuer window.__sidebarHub.diagnose(). */
    diagnose() {
      return {
        version: VERSION,
        active: this.active,
        wanted: this.wanted(),
        windows: this.allWins().map((win) => ({ id: win.id, kind: win.kind, path: win.path, min: !!win.min, max: !!win.max, snap: win.snap || "" })),
        catalog: { settings: this.catalog.settings.length, system: this.catalog.system.length, more: this.catalog.more.length, panels: this.panels().length },
      };
    }
  }

  // 1.6.4: Der Kartendialog fuer das Panel (Widgets ohne aktiven Desktop)
  window.__haStyleHubCardDialog = (opts) => openCards(opts);
  window.__haStyleHubDesktop = (api) => new Desktop(api);
  window.__haStyleHubDesktop.version = VERSION;
})();
