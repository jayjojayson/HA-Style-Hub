/*!
 * HA Style Hub - Radio (1.6.5)
 *
 * Ein Player fuer alles: die Karte "HA-Style-Hub-Radio" fuer Dashboards, das
 * Widget und das Symbol neben der Uhr in der Desktop-Ansicht und der kleine
 * schwebende Player. Die Sender kommen aus der Integration Radio Browser, die
 * Wiedergabe uebernimmt dieser Browser oder ein Medienplayer von Home Assistant.
 */
(() => {
  "use strict";

  const VERSION = "1.6.5";
  if (window.__haStyleHubRadio) return;

  const RADIO_TEXT = {
    de: {
      w_radio: "Radio",
      rd_play: "Abspielen",
      rd_pause: "Anhalten",
      rd_stop: "Radio beenden",
      rd_prev: "Voriger Sender",
      rd_next: "Nächster Sender",
      rd_fav: "Zu den Favoriten",
      rd_unfav: "Aus den Favoriten entfernen",
      rd_stations: "Sender wählen",
      rd_dial: "Sender einstellen",
      rd_mute: "Stumm schalten",
      rd_unmute: "Ton einschalten",
      rd_volume: "Lautstärke",
      rd_target: "Wiedergabe auf",
      rd_here: "Dieser Browser",
      rd_sleep: "Einschlaftimer",
      rd_sleep_off: "Timer aus",
      rd_min: "{n} min",
      rd_live: "Live",
      rd_loading: "Verbinde …",
      rd_paused: "Angehalten",
      rd_ready: "Bereit",
      rd_off: "Kein Empfang",
      rd_choose: "Sender wählen",
      rd_error: "Dieser Sender lässt sich hier nicht abspielen",
      rd_search: "Sender suchen",
      rd_clear: "Eingabe löschen",
      rd_back: "Zurück",
      rd_none: "Nichts gefunden",
      rd_fav_none: "Noch keine Favoriten. Das Herz merkt sich einen Sender und legt ihn auf die Skala.",
      rd_failed: "Der Radio Browser antwortet gerade nicht",
      rd_found: "{land} und beliebte Sender",
      rd_found_popular: "Beliebte Sender",
      rd_tab_fav: "Favoriten",
      rd_tab_recent: "Zuletzt",
      rd_tab_popular: "Beliebt",
      rd_tab_local: "In der Nähe",
      rd_tab_country: "Länder",
      rd_tab_language: "Sprachen",
      rd_tab_tag: "Musikrichtungen",
      rd_setup: "Radio Browser einrichten",
      rd_setup_hint: "Die Sender kommen aus der Integration Radio Browser von Home Assistant. Sie ist noch nicht eingerichtet.",
      rd_window: "Radio Browser im Fenster öffnen",
      rd_keeps: "Das Radio spielt weiter - das Symbol neben der Uhr bedient es",
      rd_open: "Player öffnen",
      rd_fold: "Einklappen",
      rd_unfold: "Ausklappen",
      rd_move: "Zum Verschieben ziehen",
      rd_song: "Läuft gerade",
      rd_floats: "Schwebend",
      unavailable: "Nicht verfügbar",
    },
    en: {
      w_radio: "Radio",
      rd_play: "Play",
      rd_pause: "Pause",
      rd_stop: "Turn the radio off",
      rd_prev: "Previous station",
      rd_next: "Next station",
      rd_fav: "Add to favourites",
      rd_unfav: "Remove from favourites",
      rd_stations: "Choose a station",
      rd_dial: "Tune in a station",
      rd_mute: "Mute",
      rd_unmute: "Unmute",
      rd_volume: "Volume",
      rd_target: "Play on",
      rd_here: "This browser",
      rd_sleep: "Sleep timer",
      rd_sleep_off: "Timer off",
      rd_min: "{n} min",
      rd_live: "Live",
      rd_loading: "Connecting …",
      rd_paused: "Paused",
      rd_ready: "Ready",
      rd_off: "No reception",
      rd_choose: "Choose a station",
      rd_error: "This station cannot be played here",
      rd_search: "Search stations",
      rd_clear: "Clear the input",
      rd_back: "Back",
      rd_none: "Nothing found",
      rd_fav_none: "No favourites yet. The heart remembers a station and puts it on the dial.",
      rd_failed: "The Radio Browser does not answer right now",
      rd_found: "{land} and popular stations",
      rd_found_popular: "Popular stations",
      rd_tab_fav: "Favourites",
      rd_tab_recent: "Recent",
      rd_tab_popular: "Popular",
      rd_tab_local: "Nearby",
      rd_tab_country: "Countries",
      rd_tab_language: "Languages",
      rd_tab_tag: "Genres",
      rd_setup: "Set up Radio Browser",
      rd_setup_hint: "The stations come from the Radio Browser integration of Home Assistant. It is not set up yet.",
      rd_window: "Open Radio Browser in a window",
      rd_keeps: "The radio plays on - the symbol next to the clock controls it",
      rd_open: "Open the player",
      rd_fold: "Collapse",
      rd_unfold: "Expand",
      rd_move: "Drag to move",
      rd_song: "Now playing",
      rd_floats: "Floating",
      unavailable: "Unavailable",
    },
  };

  const isObj = (value) => !!value && typeof value === "object" && !Array.isArray(value);
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const num = (value, fallback) => (Number.isFinite(Number(value)) && value !== null && value !== "" ? Number(value) : fallback);
  const esc = (value) => String(value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
  const readJson = (key, fallback) => {
    try {
      const value = JSON.parse(window.localStorage.getItem(key));
      return value === null ? fallback : value;
    } catch (err) {
      return fallback;
    }
  };
  const writeJson = (key, value) => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      /* privates Fenster */
    }
  };
  /** Eine Seite von Home Assistant oeffnen - im Desktop als Fenster. */
  const openPage = (radio, path) => {
    if (radio.desk && radio.desk.active) {
      radio.desk.openApp(path);
      return;
    }
    window.history.pushState(null, "", path);
    window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
  };

  /* ------------------------------------------------ Werte und Styles */

  // Radio Browser und Medienplayer von Home Assistant, eigene Oberflaeche.
  // Es werden nur Sender aus dieser Quelle abgespielt; die Adresse des Streams
  // liefert Home Assistant.
  const RADIO_SOURCE = "media-source://radio_browser";
  const RADIO_ID = /^media-source:\/\/radio_browser\/[A-Za-z0-9-]{4,64}$/;
  const RADIO_FOLDER = /^media-source:\/\/radio_browser\/(popular|local|(country|language|tag)(\/[^\u0000-\u001f/?#]{1,120})?)$/;
  const RADIO_PLAYER = /^media_player\.[a-z0-9_]{1,240}$/;
  const RADIO_KEY = "ha_style_hub_radio";
  const RADIO_LOCAL = "ha-style-hub-radio";
  const RADIO_FAV_MAX = 60;
  const RADIO_RECENT_MAX = 30;
  const RADIO_DIAL_MAX = 60;
  const RADIO_STEP = 104;
  const RADIO_SLEEP = [15, 30, 45, 60, 90, 120];
  const RADIO_SETUP = "/config/integrations/dashboard/add?domain=radio_browser";
  const RADIO_TABS = [
    ["fav", "mdi:heart-outline"],
    ["recent", "mdi:history"],
    ["popular", "mdi:fire"],
    ["local", "mdi:map-marker-outline"],
    ["country", "mdi:earth"],
    ["language", "mdi:translate"],
    ["tag", "mdi:music-note-outline"],
  ];
  /** Bild eines Senders: nur eine normale Webadresse. */
  const radioPicture = (raw) => (typeof raw === "string" && raw.length <= 600 && /^https?:\/\/[^\s"'<>\\]+$/i.test(raw) ? raw : "");
  const radioStation = (raw) =>
    isObj(raw) && typeof raw.i === "string" && RADIO_ID.test(raw.i)
      ? { i: raw.i, n: (typeof raw.n === "string" && raw.n.replace(/\s+/g, " ").trim().slice(0, 120)) || "Radio", p: radioPicture(raw.p) }
      : null;
  const radioList = (raw, max) => {
    const out = [];
    (Array.isArray(raw) ? raw : []).forEach((one) => {
      const s = radioStation(one);
      if (s && out.length < max && !out.some((o) => o.i === s.i)) out.push(s);
    });
    return out;
  };
  /** Eigener Farbton je Sender - fuer Kachel und Schein ohne Logo. */
  const radioHue = (name) => [...String(name)].reduce((sum, ch) => (sum * 31 + ch.codePointAt(0)) % 360, 17);
  const radioInitials = (name) =>
    String(name)
      .split(/[\s\-_.|/&]+/)
      .filter((one) => /[\p{L}\p{N}]/u.test(one))
      .slice(0, 2)
      .map((one) => [...one][0].toUpperCase())
      .join("") || "R";
  /** Logo mit Ersatz (Anfangsbuchstaben), falls das Bild fehlt oder nicht laedt. */
  const radioArt = (s, cls, lazy) =>
    `<span class="rd-pic ${cls}" style="--h:${radioHue(s.n)}"><i>${esc(radioInitials(s.n))}</i>${
      s.p ? `<img src="${esc(s.p)}" alt="" referrerpolicy="no-referrer" draggable="false"${lazy ? ' loading="lazy"' : ""} decoding="async" />` : ""
    }</span>`;

  const RADIO_CSS = `
.rd { --rd: hsl(var(--h, 200) 85% 60%); display: block; color: var(--dk-fg); -webkit-user-select: none; user-select: none; }
.rd { --rd2: hsl(calc(var(--h, 200) + 55) 80% 55%); --rd-btn: linear-gradient(140deg, hsl(var(--h, 200) 80% 52%), hsl(calc(var(--h, 200) + 50) 76% 42%)); --rd-on: #fff; --rd-glow: hsl(var(--h, 200) 85% 45% / .5); --rd-tab: hsl(var(--h, 200) 70% 45%); }
.light .rd { --rd: hsl(var(--h, 200) 78% 44%); }
/* Sender mit Logo: das Logo gibt die Farben vor, alles andere bleibt neutral */
.rd[data-logo] { --rd: #fff; --rd2: rgba(255, 255, 255, .45); --rd-btn: #fff; --rd-on: #15181e; --rd-glow: rgba(0, 0, 0, .35); --rd-tab: rgba(255, 255, 255, .92); }
.light .rd[data-logo] { --rd: #1b1f24; --rd2: rgba(27, 31, 36, .45); --rd-btn: #1b1f24; --rd-on: #fff; --rd-tab: #1b1f24; }
.rd > :not(.rd-bg) { position: relative; z-index: 1; }
.wg[data-type="radio"] .wg-head { position: relative; z-index: 2; }
.rd-bg { position: absolute; inset: 0; z-index: 0; overflow: hidden; border-radius: inherit; pointer-events: none; }
.rd-bg::before { content: ""; position: absolute; inset: 0; background: radial-gradient(120% 90% at 12% 18%, hsl(var(--h, 200) 85% 52% / .5), transparent 62%), radial-gradient(110% 90% at 100% 100%, hsl(calc(var(--h, 200) + 55) 80% 48% / .42), transparent 60%); transition: opacity .6s; }
.rd-bg img { position: absolute; inset: -40%; width: 180%; height: 180%; object-fit: cover; filter: blur(46px) saturate(1.9); opacity: 0; transition: opacity .8s; }
.rd-bg img[data-ok] { opacity: .85; }
.rd[data-logo] .rd-bg::before { opacity: 0 !important; }
.rd-bg::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(12, 14, 20, .42), rgba(12, 14, 20, .66)); }
.light .rd-bg::after { background: linear-gradient(180deg, rgba(255, 255, 255, .62), rgba(255, 255, 255, .8)); }
.rd[data-state="idle"] .rd-bg::before, .rd[data-state="paused"] .rd-bg::before { opacity: .55; }
.rd ha-icon { --mdc-icon-size: 20px; }
.rd .rd-art ha-icon { --mdc-icon-size: 40px; }

.rd-pic { position: relative; display: grid; place-items: center; overflow: hidden; flex: none; background: linear-gradient(135deg, hsl(var(--h) 72% 52%), hsl(calc(var(--h) + 50) 70% 36%)); color: #fff; }
.rd-pic i { font-style: normal; font-weight: 700; letter-spacing: .02em; }
.rd-pic img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; background: #fff; opacity: 0; transition: opacity .25s; }
.rd-pic img[data-ok] { opacity: 1; }

.rd-top { display: flex; align-items: center; gap: 14px; padding: 4px 2px 10px; min-width: 0; }
.rd-art { position: relative; width: 84px; height: 84px; border-radius: 22px; flex: none; }
.rd-art .rd-pic { width: 100%; height: 100%; border-radius: inherit; font-size: 28px; box-shadow: 0 8px 24px rgba(0, 0, 0, .35), inset 0 0 0 1px rgba(255, 255, 255, .14); }
.rd-art::before, .rd-art::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: 0 0 0 2px var(--rd); opacity: 0; pointer-events: none; }
.rd[data-state="playing"] .rd-art::before { animation: rd-wave 2.8s ease-out infinite; }
.rd[data-state="playing"] .rd-art::after { animation: rd-wave 2.8s ease-out 1.4s infinite; }
@keyframes rd-wave { 0% { transform: scale(1); opacity: .75; } 70%, 100% { transform: scale(1.24); opacity: 0; } }
.rd-tx { flex: 1; min-width: 0; }
.rd-live { display: inline-flex; align-items: center; gap: 6px; font-size: 10px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--dk-fg2); height: 18px; }
.rd-live::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: currentColor; opacity: .5; }
.rd[data-state="playing"] .rd-live { color: var(--dk-fg); }
.rd[data-state="playing"] .rd-live::before { background: #ff4d4f; opacity: 1; box-shadow: 0 0 10px #ff4d4f; animation: rd-blink 2s ease-in-out infinite; }
.rd[data-state="error"] .rd-live { color: #ff8a80; }
.light .rd[data-state="error"] .rd-live { color: #b3261e; }
@keyframes rd-blink { 50% { opacity: .35; } }
.rd-n { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; font-size: 17px; font-weight: 600; line-height: 1.2; margin: 1px 0 3px; overflow-wrap: anywhere; }
.rd-s { display: block; font-size: 12px; color: var(--dk-fg2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
/* Titel, der gerade laeuft - lange Titel wandern durch */
.rd-song { display: flex; align-items: center; gap: 5px; font-size: 12.5px; font-weight: 500; margin: 1px 0 3px; min-width: 0; }
.rd-song[hidden] { display: none; }
.rd-song ha-icon { --mdc-icon-size: 15px; flex: none; opacity: .8; }
.rd-song > span { flex: 1; min-width: 0; overflow: hidden; white-space: nowrap; }
.rd-song > span > span { display: inline-block; padding-right: 2px; }
.rd-song[data-run] > span { -webkit-mask-image: linear-gradient(90deg, transparent, #000 8px calc(100% - 12px), transparent); mask-image: linear-gradient(90deg, transparent, #000 8px calc(100% - 12px), transparent); }
.rd-song[data-run] > span > span { animation: rd-walk var(--t, 12s) ease-in-out infinite alternate; }
@keyframes rd-walk { 0%, 12% { transform: translateX(6px); } 88%, 100% { transform: translateX(calc(-1 * var(--w, 0px) - 10px)); } }

.rd-eq { display: flex; align-items: flex-end; gap: 3px; height: 26px; margin: 0 2px 6px; }
.rd-eq i { flex: 1; height: 100%; border-radius: 2px; background: linear-gradient(180deg, var(--rd), var(--rd2)); transform: scaleY(.07); transform-origin: bottom; opacity: .5; transition: transform .4s, opacity .4s; }
.rd[data-state="playing"] .rd-eq i { opacity: .95; animation: rd-eq var(--d) ease-in-out var(--o) infinite alternate; }
.rd[data-state="loading"] .rd-eq i, .rd[data-tuning] .rd-eq i { opacity: .6; animation: rd-eq .28s steps(3) var(--o) infinite alternate; }
@keyframes rd-eq { 0% { transform: scaleY(.1); } 35% { transform: scaleY(var(--a)); } 70% { transform: scaleY(var(--b)); } 100% { transform: scaleY(var(--c)); } }

/* Senderskala: das Band laeuft unter der Nadel durch */
.rd-dial { position: relative; height: 58px; margin: 0 -12px 10px; overflow: hidden; cursor: grab; touch-action: pan-y; background: rgba(0, 0, 0, .22); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .05), inset 0 8px 16px rgba(0, 0, 0, .22), inset 0 -8px 16px rgba(0, 0, 0, .18); }
.light .rd-dial { background: rgba(255, 255, 255, .5); box-shadow: inset 0 1px 6px rgba(0, 0, 0, .1); }
.rd-dial[data-drag] { cursor: grabbing; }
.rd-dial:focus-visible { outline: 2px solid var(--rd); outline-offset: -2px; }
.rd-tape { position: absolute; left: 50%; top: 0; bottom: 0; display: flex; transition: transform .55s cubic-bezier(.2, .9, .25, 1.06); will-change: transform; }
.rd-dial[data-drag] .rd-tape { transition: none; }
.rd-mark { position: relative; width: ${RADIO_STEP}px; flex: none; display: flex; align-items: flex-end; justify-content: center; padding: 0 6px 9px; font-size: 11.5px; line-height: 1.2; color: var(--dk-fg2); text-align: center; }
.rd-mark span { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; transition: color .2s; }
.rd-mark::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 11px; opacity: .45;
  background: repeating-linear-gradient(90deg, currentColor 0 1px, transparent 1px ${RADIO_STEP / 8}px); }
.rd-mark::after { content: ""; position: absolute; left: 50%; top: 0; width: 2px; height: 20px; margin-left: -1px; border-radius: 0 0 2px 2px; background: currentColor; opacity: .8; }
.rd-tape::before, .rd-tape::after { content: ""; position: absolute; top: 0; width: ${RADIO_STEP * 5}px; height: 11px; opacity: .3; color: var(--dk-fg2); background: repeating-linear-gradient(90deg, currentColor 0 1px, transparent 1px ${RADIO_STEP / 8}px); }
.rd-tape::before { right: 100%; }
.rd-tape::after { left: 100%; }
.rd-mark[data-on] { color: var(--dk-fg); font-weight: 600; }
.rd-dial::before { content: ""; position: absolute; z-index: 2; left: 50%; top: 0; height: 34px; width: 2px; margin-left: -1px; border-radius: 0 0 2px 2px; background: #ff4d4f; box-shadow: 0 0 10px 1px rgba(255, 77, 79, .8); pointer-events: none; }
.rd-dial::after { content: ""; position: absolute; z-index: 1; inset: 0; pointer-events: none; background: radial-gradient(70px 60px at 50% 0, rgba(255, 120, 110, .2), transparent); }

.rd-keys { display: flex; align-items: center; justify-content: space-between; gap: 4px; margin-bottom: 8px; }
.rd-b { width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; color: var(--dk-fg); flex: none; transition: background .15s, transform .12s; }
.rd-b:hover { background: var(--dk-press); }
.rd-b:active { transform: scale(.93); }
.rd-b[aria-pressed="true"], .rd-b[aria-expanded="true"] { background: var(--dk-press); color: var(--rd); }
.rd-b[data-rd="rowfav"][aria-pressed="true"] { background: none; }
.rd-b[data-rd="fav"][aria-pressed="true"] { color: #ff5c7a; background: none; }
.rd-b[disabled] { opacity: .35; pointer-events: none; }
.rd-play { position: relative; width: 58px; height: 58px; border-radius: 50%; display: grid; place-items: center; flex: none; color: var(--rd-on); background: var(--rd-btn); box-shadow: 0 6px 22px var(--rd-glow), inset 0 1px 0 rgba(255, 255, 255, .3); transition: transform .12s, filter .15s; }
.rd-play:hover { filter: brightness(1.1); }
.rd-play:active { transform: scale(.95); }
.rd-play ha-icon { --mdc-icon-size: 32px; }
.rd[data-state="loading"] .rd-play::after { content: ""; position: absolute; inset: -5px; border-radius: 50%; border: 2px solid transparent; border-top-color: var(--rd); animation: rd-spin .8s linear infinite; }
@keyframes rd-spin { to { transform: rotate(360deg); } }
.rd-vol { display: flex; align-items: center; gap: 4px; }
.rd-vol .rd-b { width: 34px; height: 34px; }
.rd-vol .rd-b ha-icon { --mdc-icon-size: 19px; }
.rd-vol .rd-b small { position: absolute; font-size: 9px; font-weight: 700; transform: translate(9px, 9px); padding: 0 3px; border-radius: 6px; background: var(--rd); color: var(--rd-on); }
.rd-range { flex: 1; min-width: 0; height: 28px; margin: 0; background: none; -webkit-appearance: none; appearance: none; cursor: pointer; touch-action: none; }
.rd-range::-webkit-slider-runnable-track { height: 5px; border-radius: 3px; background: linear-gradient(90deg, var(--rd) var(--v, 60%), var(--dk-press) var(--v, 60%)); }
.rd-range::-moz-range-track { height: 5px; border-radius: 3px; background: var(--dk-press); }
.rd-range::-moz-range-progress { height: 5px; border-radius: 3px; background: var(--rd); }
.rd-range::-webkit-slider-thumb { -webkit-appearance: none; width: 16px; height: 16px; margin-top: -5.5px; border-radius: 50%; background: #fff; box-shadow: 0 1px 5px rgba(0, 0, 0, .45); }
.rd-range::-moz-range-thumb { width: 16px; height: 16px; border: 0; border-radius: 50%; background: #fff; box-shadow: 0 1px 5px rgba(0, 0, 0, .45); }

/* Fach unter dem Player: Sender, Wiedergabegeraet, Einschlaftimer */
.rd-box { margin: 10px -12px 0; padding: 10px 12px 0; border-top: 1px solid var(--dk-line); }
.rd-box[hidden] { display: none; }
.rd-q { display: flex; align-items: center; gap: 8px; height: 36px; padding: 0 10px; border-radius: 11px; background: var(--dk-field); box-shadow: inset 0 0 0 1px var(--dk-line); }
.rd-q:focus-within { box-shadow: inset 0 0 0 1px var(--rd); }
.rd-q ha-icon { --mdc-icon-size: 18px; color: var(--dk-fg2); flex: none; }
.rd-q input { flex: 1; min-width: 0; border: 0; outline: 0; background: none; color: inherit; font: inherit; font-size: 13px; -webkit-user-select: text; user-select: text; }
.rd-q input::placeholder { color: var(--dk-fg2); opacity: 1; }
.rd-q button { width: 24px; height: 24px; display: grid; place-items: center; border-radius: 50%; }
.rd-q button[hidden] { display: none; }
.rd-tabs { display: flex; gap: 5px; margin: 8px -12px 0; padding: 0 12px 6px; overflow-x: auto; scrollbar-width: none; overscroll-behavior-x: contain; touch-action: pan-x; -webkit-overflow-scrolling: touch; --l: 0px; --r: 0px; }
.rd-tabs[data-scroll] { cursor: grab; -webkit-mask-image: linear-gradient(90deg, transparent, #000 var(--l) calc(100% - var(--r)), transparent); mask-image: linear-gradient(90deg, transparent, #000 var(--l) calc(100% - var(--r)), transparent); }
.rd-tabs[data-more-l] { --l: 26px; }
.rd-tabs[data-more-r] { --r: 26px; }
.rd-tabs[data-grab] { cursor: grabbing; }
.rd-tabs[data-grab] .rd-tab { pointer-events: none; }
.rd-tabs::-webkit-scrollbar { display: none; }
.rd-tab { display: inline-flex; align-items: center; gap: 5px; height: 30px; padding: 0 11px 0 8px; border-radius: 15px; font-size: 12px; white-space: nowrap; background: var(--dk-field); color: var(--dk-fg2); flex: none; }
.rd-tab ha-icon { --mdc-icon-size: 16px; }
.rd-tab:hover { color: var(--dk-fg); }
.rd-tab[aria-selected="true"] { background: var(--rd-tab); color: var(--rd-on); }
.rd-cap { display: flex; align-items: center; gap: 4px; min-height: 28px; font-size: 12px; font-weight: 600; color: var(--dk-fg2); }
.rd-cap button { width: 28px; height: 28px; margin-left: -6px; border-radius: 50%; display: grid; place-items: center; color: var(--dk-fg); }
.rd-cap button:hover { background: var(--dk-hover); }
.rd-cap span { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.rd-cap em { font-style: normal; font-weight: 400; }
.rd-list { height: clamp(138px, calc(100vh - var(--dk-tb) - 500px), 272px); margin: 0 -8px; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; scrollbar-color: var(--dk-press) transparent; }
.rd-list[data-auto] { height: auto; max-height: 272px; }
.rd-row { display: flex; align-items: center; border-radius: 11px; padding-right: 4px; }
.rd-row:hover { background: var(--dk-hover); }
.rd-row[data-on] { background: var(--dk-press); }
.rd-go { flex: 1; min-width: 0; display: flex; align-items: center; gap: 10px; padding: 6px 4px 6px 8px; text-align: left; font-size: 13px; }
.rd-go > span:last-of-type { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.rd-go .rd-pic { width: 34px; height: 34px; border-radius: 9px; font-size: 12px; }
.rd-go .rd-ic { width: 34px; height: 34px; border-radius: 9px; display: grid; place-items: center; background: var(--dk-field); flex: none; }
.rd-go ha-icon.end { --mdc-icon-size: 18px; color: var(--dk-fg2); }
.rd-row[data-on] .rd-go { font-weight: 600; }
.rd-row .rd-b { width: 32px; height: 32px; color: var(--dk-fg2); }
.rd-row .rd-b ha-icon { --mdc-icon-size: 18px; }
.rd-note { padding: 18px 10px; text-align: center; font-size: 13px; line-height: 1.45; color: var(--dk-fg2); }
.rd-note button { display: inline-flex; margin-top: 10px; height: 34px; padding: 0 14px; align-items: center; border-radius: 17px; background: var(--rd-tab); color: var(--rd-on); font-weight: 500; }
.rd-mini-eq { display: inline-flex; align-items: flex-end; gap: 2px; width: 14px; height: 14px; flex: none; }
.rd-mini-eq i { flex: 1; height: 100%; border-radius: 1px; background: var(--rd, var(--dk-accent)); transform: scaleY(.2); transform-origin: bottom; }
.rd-mini-eq[data-run] i { --a: .9; --b: .35; --c: .7; animation: rd-eq .9s ease-in-out infinite alternate; }
.rd-mini-eq[data-run] i:nth-child(2) { animation-duration: .7s; --a: .4; --b: 1; --c: .5; }
.rd-mini-eq[data-run] i:nth-child(3) { animation-duration: 1.1s; --a: .7; --b: .3; --c: 1; }
.wg-tool[data-wg-act="radio"] { display: none; }
.wg[data-type="radio"][data-collapsed] .wg-tool[data-wg-act="radio"] { display: grid; }
.wg[data-type="radio"][data-collapsed] .wg-head { text-transform: none; letter-spacing: 0; font-size: 13px; }
.chip.rd-chip { gap: calc(7px * var(--dk-tbs)); }
.chip.rd-chip { --rd: var(--tb-fg, var(--dk-fg)); }
.chip.rd-chip .rd-pic { width: calc(24px * var(--dk-tbs)); height: calc(24px * var(--dk-tbs)); border-radius: calc(7px * var(--dk-tbs)); font-size: calc(10px * var(--dk-tbs)); }
.chip.rd-chip .rd-pic img { width: 100%; height: 100%; border-radius: 0; object-fit: contain; }
.pop.rad { width: 330px; padding: 14px 12px 12px; box-sizing: border-box; overflow: hidden; }
.pop.rad .rd-bg { border-radius: 14px; }
[data-narrow] .rd-art { width: 60px; height: 60px; border-radius: 17px; }
[data-narrow] .rd-art .rd-pic { font-size: 21px; }
[data-narrow] .rd-n { font-size: 15px; }
[data-narrow] .rd-top { gap: 11px; }
[data-narrow] .rd-b { width: 32px; height: 34px; }
[data-narrow] .rd-vol .rd-b { width: 30px; }
[data-narrow] .rd-play { width: 50px; height: 50px; }
[data-wide] .rd-art { width: 104px; height: 104px; border-radius: 26px; }
[data-wide] .rd-n { font-size: 21px; }
[data-wide] .rd-eq { height: 34px; }
[data-wide] .rd-keys { justify-content: center; gap: 16px; }
.rd[data-no-eq] .rd-eq, .rd[data-no-dial] .rd-dial, .rd[data-no-vol] .rd-vol, .rd[data-no-song] .rd-song { display: none; }
.rd[data-no-dial] .rd-eq { margin-bottom: 10px; }
.rd[data-no-vol] .rd-keys { margin-bottom: 0; }
@media (prefers-reduced-motion: reduce) {
  .rd *, .rd *::before, .rd *::after, .rd-mini-eq i { animation: none !important; transition: none !important; }
  .rd[data-state="playing"] .rd-eq i { transform: scaleY(var(--b)); }
}
`;
  /* --------------------------------- Radio: Player und Ansicht (1.6.5) */

  /**
   * Der eine Player hinter Karte, Widget, Taskleiste und kleinem Player. Er lebt
   * solange wie die Seite - nicht nur solange, wie ein Fenster offen ist. Spielt entweder
   * in diesem Browser oder auf einem Medienplayer von Home Assistant.
   */
  class RadioPlayer {
    constructor() {
      this.desk = null; // die Desktop-Ansicht meldet sich hier an
      this.views = new Set(); // alles, was den Player gerade zeigt
      this.song = "";
      this.songFor = "";
      this.songOff = new Map();
      this.station = null;
      this.status = "idle"; // idle, loading, playing, paused, error
      this.message = "";
      this.session = false; // es gibt etwas zu bedienen (Symbol neben der Uhr)
      this.audio = null;
      this.lent = null; // Player aus einem Fenster mit dem Medienbrowser
      this.url = "";
      this.run = 0;
      this.retry = 0;
      this.data = { fav: [], recent: [] };
      this.ready = false;
      this.user = "";
      this.folders = new Map();
      this.sent = {};
      this.pending = 0;
      this.sleepAt = 0;
      const saved = readJson(RADIO_LOCAL, {});
      const one = isObj(saved) ? saved : {};
      this.volume = clamp(num(one.vol, 0.6), 0, 1);
      this.muted = one.mute === true;
      this.target = RADIO_PLAYER.test(one.target) ? one.target : "";
      this.chosen = typeof one.target === "string" && one.chosen === true;
    }

    get hass() {
      const ha = document.querySelector("home-assistant");
      return (ha && ha.hass) || null;
    }

    get t() {
      const lang = String((this.hass && this.hass.language) || navigator.language || "en").toLowerCase();
      return lang.indexOf("de") === 0 ? RADIO_TEXT.de : RADIO_TEXT.en;
    }

    get dark() {
      const themes = this.hass && this.hass.themes;
      return themes && typeof themes.darkMode === "boolean" ? themes.darkMode : window.matchMedia("(prefers-color-scheme: dark)").matches;
    }

    /** Ist die Integration Radio Browser eingerichtet? */
    get installed() {
      const parts = this.hass && this.hass.config && this.hass.config.components;
      return Array.isArray(parts) && parts.indexOf("radio_browser") >= 0;
    }

    /** Beim Schliessen des Fensters weiterspielen? (HA-Settings > Desktop) */
    get keeps() {
      const hub = window.__sidebarHub;
      const s = (hub && hub.config && hub.config.settings) || {};
      return s.desktop_radio_keep !== false;
    }

    /** Alle Ansichten im naechsten Bild auf den Stand bringen. */
    changed() {
      if (this.frame) return;
      this.frame = window.requestAnimationFrame(() => {
        this.frame = 0;
        this.live().forEach((one) => {
          try {
            one.paint();
          } catch (err) {
            this.views.delete(one);
          }
        });
        if (this.float) this.float.update();
      });
    }

    /** Ansichten, die es noch gibt - Fenster des Desktops verschwinden ohne Abschied. */
    live() {
      this.views.forEach((one) => {
        let there = false;
        try {
          there = one.alive();
        } catch (err) {
          there = false;
        }
        if (!there) this.views.delete(one);
      });
      return [...this.views];
    }

    /** Ist der Player gerade irgendwo zu sehen (Desktop oder Karte)? */
    shown() {
      return this.live().some((one) => one.visible());
    }

    join(one) {
      this.views.add(one);
      this.changed();
    }

    part(one) {
      this.views.delete(one);
      this.changed();
      if (this.keeps) return;
      // Ohne "Radio spielt weiter" endet es mit der letzten Ansicht
      window.setTimeout(() => {
        if (!this.keeps && this.session && !this.target && !this.shown()) this.stop();
      }, 600);
    }

    set(status, message) {
      this.status = status;
      this.message = message || "";
      if (status === "playing" || status === "loading") this.session = true;
      this.listen();
      this.media();
      this.changed();
    }

    remember() {
      writeJson(RADIO_LOCAL, { vol: +this.volume.toFixed(3), mute: this.muted, target: this.target, chosen: this.chosen });
    }

    /** Vorgabe einer Karte - gilt, bis in diesem Browser selbst gewaehlt wird. */
    suggest(id) {
      if (this.chosen || this.session || !RADIO_PLAYER.test(id || "") || id === this.target) return;
      this.target = id;
      this.changed();
    }

    /* ------------------------------------------- Was laeuft gerade? */

    /**
     * Viele Sender schicken im Stream Interpret und Titel mit. Ein Browser
     * kommt daran nicht heran, deshalb fragt HA Style Hub auf dem Server nach.
     */
    listen() {
      const s = this.station;
      const on = !!s && !this.target && (this.status === "playing" || this.status === "loading");
      if (!on || this.songFor !== s.i) {
        window.clearTimeout(this.songTimer);
        this.songTimer = 0;
        this.song = "";
        this.songFor = on ? s.i : "";
      }
      if (on && this.status === "playing" && !this.songTimer) this.ask(1200);
    }

    ask(ms) {
      window.clearTimeout(this.songTimer);
      this.songTimer = window.setTimeout(async () => {
        const id = this.songFor;
        if (!id || this.songGone) return;
        if (document.hidden || (this.songOff.get(id) || 0) > Date.now()) {
          this.ask(15000);
          return;
        }
        let wait = 15000;
        try {
          const result = await this.hass.callWS({ type: "ha_style_hub/radio_title", station: id.slice(RADIO_SOURCE.length + 1) });
          if (id !== this.songFor) return;
          if (!result || result.supported === false) this.songOff.set(id, Date.now() + 600000);
          const raw = result && typeof result.title === "string" ? result.title.replace(/\s+/g, " ").trim().slice(0, 160) : "";
          const same = (a, b) => a.toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, "") === b.toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
          const song = raw && /[\p{L}\p{N}]/u.test(raw) && !same(raw, this.station.n) ? raw : "";
          if (song !== this.song) {
            this.song = song;
            this.media();
            this.changed();
          }
        } catch (err) {
          if (err && err.code === "unknown_command") {
            this.songGone = true; // Home Assistant wurde noch nicht neu gestartet
            return;
          }
          wait = 60000;
        }
        if (id === this.songFor) this.ask(wait);
      }, ms);
    }

    /* ------------------------------------------ Listen je Benutzer */

    async load() {
      const hass = this.hass;
      const user = (hass && hass.user && hass.user.id) || "";
      if (!hass || typeof hass.callWS !== "function" || (this.loading && this.user === user)) return this.loading;
      if (this.user && this.user !== user) this.data = { fav: [], recent: [] };
      this.user = user;
      this.ready = false;
      this.loading = hass
        .callWS({ type: "frontend/get_user_data", key: RADIO_KEY })
        .then((result) => {
          const value = isObj(result && result.value) ? result.value : {};
          // Was in der Zwischenzeit gehoert oder gemerkt wurde, bleibt
          this.data = { fav: radioList(this.data.fav.concat(value.fav || []), RADIO_FAV_MAX), recent: radioList(this.data.recent.concat(value.recent || []), RADIO_RECENT_MAX) };
          this.ready = true;
          if (!this.station && this.data.recent.length) this.station = this.data.recent[0];
          this.changed();
        })
        .catch(() => {
          this.loading = null;
        });
      return this.loading;
    }

    save() {
      if (!this.ready || !this.hass) return;
      window.clearTimeout(this.saveTimer);
      this.saveTimer = window.setTimeout(() => {
        this.hass.callWS({ type: "frontend/set_user_data", key: RADIO_KEY, value: { fav: this.data.fav, recent: this.data.recent } }).catch(() => null);
      }, 500);
    }

    isFav(station) {
      return !!station && this.data.fav.some((one) => one.i === station.i);
    }

    toggleFav(station) {
      const s = radioStation(station);
      if (!s) return;
      if (this.isFav(s)) this.data.fav = this.data.fav.filter((one) => one.i !== s.i);
      else if (this.data.fav.length < RADIO_FAV_MAX) this.data.fav = this.data.fav.concat([s]);
      this.save();
      this.changed();
    }

    heard(station) {
      this.data.recent = radioList([station].concat(this.data.recent), RADIO_RECENT_MAX);
      this.save();
    }

    /** Sender auf der Skala: die Favoriten, sonst Gehoertes und Beliebtes. */
    dial() {
      const fav = this.data.fav;
      const has = (list, s) => list.some((one) => one.i === s.i);
      let list;
      if (fav.length > 1) {
        list = fav.slice();
      } else {
        list = fav.concat(this.data.recent.filter((one) => !has(fav, one)));
        const popular = this.popular || [];
        if (list.length < 8) popular.slice(0, 10).forEach((one) => !has(list, one) && list.push(one));
        list.sort((a, b) => a.n.localeCompare(b.n));
      }
      if (this.station && !has(list, this.station)) list.push(this.station);
      return list.slice(0, RADIO_DIAL_MAX);
    }

    /** Ein Ordner des Radio Browsers (bleibt fuer diese Sitzung gemerkt). */
    browse(path) {
      const id = `${RADIO_SOURCE}/${path}`;
      if (!RADIO_FOLDER.test(id)) return Promise.reject(new Error("path"));
      const old = this.folders.get(id);
      if (old) return old;
      const job = this.hass.callWS({ type: "media_source/browse_media", media_content_id: id }).then((result) =>
        (result && Array.isArray(result.children) ? result.children : [])
          .map((one) => {
            if (!isObj(one) || typeof one.media_content_id !== "string") return null;
            if (one.can_play) return radioStation({ i: one.media_content_id, n: one.title, p: one.thumbnail });
            if (!RADIO_FOLDER.test(one.media_content_id)) return null;
            return { f: one.media_content_id.slice(RADIO_SOURCE.length + 1), n: String(one.title || "").slice(0, 120), p: radioPicture(one.thumbnail) };
          })
          .filter(Boolean)
      );
      this.folders.set(id, job);
      job.catch(() => this.folders.delete(id));
      return job;
    }

    async loadPopular() {
      if (this.popular || !this.installed) return;
      try {
        this.popular = await this.browse("popular");
        this.changed();
      } catch (err) {
        /* ohne Vorschlaege */
      }
    }

    /* ------------------------------------------ Wiedergabegeraete */

    /** Medienplayer, die Medien aus Home Assistant abspielen koennen. */
    targets() {
      const states = (this.hass && this.hass.states) || {};
      const PLAY = 512;
      const BROWSE = 131072;
      return Object.keys(states)
        .filter((id) => RADIO_PLAYER.test(id))
        .filter((id) => {
          const f = Number(states[id].attributes.supported_features) || 0;
          return (f & PLAY) === PLAY && (f & BROWSE) === BROWSE && states[id].state !== "unavailable";
        })
        .map((id) => ({ id, name: states[id].attributes.friendly_name || id, on: states[id].state === "playing" }))
        .sort((a, b) => a.name.localeCompare(b.name));
    }

    get remote() {
      return (this.target && this.hass && this.hass.states[this.target]) || null;
    }

    setTarget(id) {
      const next = RADIO_PLAYER.test(id) ? id : "";
      this.chosen = true;
      if (next === this.target) {
        this.remember();
        return;
      }
      const running = this.view().state === "playing" || this.view().state === "loading";
      const station = this.station;
      if (running) this.pause();
      this.target = next;
      this.remember();
      if (running && station) this.play(station);
      else this.set(station ? "paused" : "idle");
    }

    /** Was Widget und Taskleiste zeigen. */
    view() {
      const t = this.t;
      const out = { station: this.station, state: this.status, note: this.message, volume: this.volume, muted: this.muted, where: t.rd_here, session: this.session, extra: this.target ? "" : this.song };
      if (!this.target) return out;
      const state = this.remote;
      const a = (state && state.attributes) || {};
      out.where = a.friendly_name || this.target;
      out.volume = clamp(num(a.volume_level, 0), 0, 1);
      out.muted = a.is_volume_muted === true;
      if (this.status === "error") return out;
      const raw = state ? state.state : "unavailable";
      if (raw === "playing") out.state = "playing";
      else if (raw === "buffering" || Date.now() < this.pending) out.state = "loading";
      else out.state = raw === "unavailable" ? "error" : this.station ? "paused" : "idle";
      if (raw === "unavailable") out.note = t.unavailable;
      const title = typeof a.media_title === "string" ? a.media_title.trim() : "";
      if (raw === "playing" && title && !(this.station && title === this.station.n)) out.extra = title.slice(0, 160);
      return out;
    }

    /* --------------------------------------------------- Abspielen */

    async play(raw) {
      const station = radioStation(raw);
      if (!station) return;
      const run = ++this.run;
      this.station = station;
      this.retry = 0;
      this.heard(station);
      if (this.target) {
        this.quiet();
        this.session = true;
        this.pending = Date.now() + 12000;
        window.setTimeout(() => this.changed(), 12100);
        this.set("loading");
        try {
          await this.hass.callService("media_player", "play_media", { entity_id: this.target, media_content_id: station.i, media_content_type: "music" });
          this.sent[this.target] = station.i;
        } catch (err) {
          this.pending = 0;
          if (run === this.run) this.set("error", (err && err.message) || this.t.rd_error);
        }
        return;
      }
      this.quiet();
      // Noch im Klick anlegen - sonst verweigern manche Browser den Ton
      this.own();
      this.set("loading");
      try {
        this.url = await this.resolve(station);
      } catch (err) {
        if (run === this.run) this.set("error", this.t.rd_error);
        return;
      }
      if (run === this.run) this.tune();
    }

    async resolve(station) {
      const result = await this.hass.callWS({ type: "media_source/resolve_media", media_content_id: station.i });
      const url = result && result.url;
      if (typeof url !== "string" || !/^https?:\/\//i.test(url)) throw new Error("url");
      return url;
    }

    /** Das eigene Audio-Element (eins fuer alle Sender). */
    own(existing) {
      if (existing) {
        if (this.audio && this.audio !== existing) this.drop(this.audio);
        this.audio = existing;
        existing.__hsdBound = false;
      } else if (!this.audio) {
        this.audio = new Audio();
        this.audio.preload = "none";
      }
      const a = this.audio;
      if (!a.__hsdBound) {
        a.__hsdBound = true;
        const mine = () => a === this.audio && !this.lent && !this.target;
        a.addEventListener("playing", () => {
          if (!mine()) return;
          this.retry = 0;
          this.set("playing");
        });
        a.addEventListener("waiting", () => mine() && this.status === "playing" && this.set("loading"));
        // Von aussen angehalten (Kopfhoerer, Medientaste des Systems)
        a.addEventListener("pause", () => mine() && this.status === "playing" && !a.ended && this.set("paused"));
        const lost = () => mine() && a.getAttribute("src") && (this.status === "playing" || this.status === "loading") && this.again();
        a.addEventListener("ended", lost);
        a.addEventListener("error", lost);
      }
      a.volume = this.volume;
      a.muted = this.muted;
      return a;
    }

    drop(audio) {
      try {
        audio.pause();
        audio.removeAttribute("src");
        audio.load();
      } catch (err) {
        /* egal */
      }
    }

    /** Den Stream (neu) starten - Radio laeuft live, es gibt kein "Weiter". */
    tune() {
      const a = this.own();
      const run = this.run;
      a.src = this.url;
      const job = a.play();
      if (job && typeof job.catch === "function") {
        job.catch((err) => {
          if (run !== this.run || this.lent || (err && err.name === "AbortError")) return;
          if (err && err.name === "NotAllowedError") this.set("paused");
          else if (this.status === "loading" && !this.retryTimer) this.again();
        });
      }
    }

    /** Verbindung weg: dreimal neu versuchen, dann melden. */
    again() {
      const run = this.run;
      window.clearTimeout(this.retryTimer);
      if (this.retry >= 3 || (this.retry >= 1 && this.audio && this.audio.error && this.audio.error.code === 4)) {
        this.retryTimer = 0;
        this.drop(this.audio);
        this.set("error", this.t.rd_error);
        return;
      }
      this.retry += 1;
      this.set("loading");
      this.retryTimer = window.setTimeout(() => {
        this.retryTimer = 0;
        if (run === this.run && this.status === "loading") this.tune();
      }, [600, 2000, 5000][this.retry - 1]);
    }

    /** Alles, was hier im Browser laeuft, anhalten. */
    quiet() {
      window.clearTimeout(this.retryTimer);
      this.retryTimer = 0;
      if (this.lent) {
        const lent = this.lent;
        this.unlend();
        try {
          lent.audio.pause();
        } catch (err) {
          /* Fenster schon weg */
        }
      } else if (this.audio) {
        const status = this.status;
        this.status = "idle";
        this.drop(this.audio);
        this.status = status;
      }
    }

    toggle() {
      const state = this.view().state;
      if (state === "playing" || state === "loading") this.pause();
      else if (this.lent) this.lent.audio.play().catch(() => null);
      else if (this.station) this.play(this.station);
      else if (this.dial().length) this.play(this.dial()[0]);
    }

    pause() {
      this.run += 1;
      this.pending = 0;
      if (this.target) {
        const f = (this.remote && Number(this.remote.attributes.supported_features)) || 0;
        const service = f & 1 ? "media_pause" : f & 4096 ? "media_stop" : "turn_off";
        this.hass.callService("media_player", service, { entity_id: this.target }).catch(() => null);
        this.set("paused");
        return;
      }
      if (this.lent) {
        this.lent.audio.pause();
        return;
      }
      this.quiet();
      this.set(this.station ? "paused" : "idle");
    }

    /** Ganz aus: auch das Symbol neben der Uhr verschwindet. */
    stop() {
      this.setSleep(0);
      this.pause();
      this.quiet();
      this.session = false;
      this.set(this.station ? "paused" : "idle");
    }

    step(by) {
      const list = this.dial();
      if (!list.length) return;
      const at = this.station ? list.findIndex((one) => one.i === this.station.i) : -1;
      this.play(list[at < 0 ? 0 : (at + by + list.length) % list.length]);
    }

    setVolume(value) {
      const v = clamp(num(value, this.volume), 0, 1);
      if (this.target) {
        window.clearTimeout(this.volTimer);
        this.volTimer = window.setTimeout(() => this.hass.callService("media_player", "volume_set", { entity_id: this.target, volume_level: +v.toFixed(2) }).catch(() => null), 120);
        return;
      }
      this.volume = v;
      if (v > 0) this.muted = false;
      const a = this.lent ? this.lent.audio : this.audio;
      if (a) {
        a.volume = v;
        a.muted = this.muted;
      }
      this.remember();
      this.changed();
    }

    toggleMute() {
      if (this.target) {
        this.hass.callService("media_player", "volume_mute", { entity_id: this.target, is_volume_muted: !this.view().muted }).catch(() => null);
        return;
      }
      this.muted = !this.muted;
      const a = this.lent ? this.lent.audio : this.audio;
      if (a) a.muted = this.muted;
      this.remember();
      this.changed();
    }

    /** Einschlaftimer: wird in der letzten Viertelminute leiser und haelt an. */
    setSleep(minutes) {
      window.clearInterval(this.sleepTimer);
      this.sleepAt = minutes > 0 ? Date.now() + minutes * 60000 : 0;
      if (this.sleepAt) {
        this.sleepTimer = window.setInterval(() => {
          const left = this.sleepAt - Date.now();
          const a = this.lent ? this.lent.audio : this.audio;
          if (left <= 0) {
            window.clearInterval(this.sleepTimer);
            this.sleepAt = 0;
            this.pause();
            if (a) a.volume = this.volume;
          } else if (left < 15000 && a && !this.target) {
            a.volume = clamp((this.volume * left) / 15000, 0, 1);
          }
          this.changed();
        }, 1000);
      }
      this.changed();
    }

    /* ---------------------- Player im Fenster des Medienbrowsers */

    /** Der Player unten im Medienbrowser eines Fensters. */
    barOf(win) {
      try {
        const doc = win.kind === "frame" ? win.frame && win.frame.contentDocument : win.kind === "main" ? document : null;
        const ha = doc && doc.querySelector("home-assistant");
        const main = ha && ha.shadowRoot && ha.shadowRoot.querySelector("home-assistant-main");
        const panel = main && main.shadowRoot && main.shadowRoot.querySelector("ha-panel-media-browser");
        const bar = panel && panel.shadowRoot && panel.shadowRoot.querySelector("ha-bar-media-player");
        return bar || null;
      } catch (err) {
        return null;
      }
    }

    /** Laeuft in einem Fenster ein Radiosender, bedienen ihn Widget und Leiste mit. */
    look() {
      const lent = this.lent;
      if (lent) {
        const same = lent.bar.isConnected && lent.bar._browserPlayer === lent.bp;
        if (!same) {
          const next = lent.bar.isConnected ? lent.bar._browserPlayer : null;
          // Die Seite im Fenster hat gewechselt: das Radio spielt weiter
          if (!lent.bar.isConnected && this.keeps && lent.playing()) {
            this.carryOn(lent);
            return;
          }
          this.unlend();
          if (!next) this.set(this.station ? "paused" : "idle");
        }
      }
      if (!this.desk) return;
      this.desk.allWins().forEach((win) => {
        if (typeof win.path !== "string" || win.path.indexOf("/media-browser") !== 0) return;
        const bar = this.barOf(win);
        const bp = bar && bar._browserPlayer;
        if (!bp || !bp.player || (this.lent && this.lent.bp === bp)) return;
        const seen = bp === win.rdSeen;
        const id = bp.item && bp.item.media_content_id;
        if (seen && (bp.player.paused || !RADIO_ID.test(id))) return;
        win.rdSeen = bp;
        if (typeof id === "string" && RADIO_ID.test(id)) this.lend(win, bar, bp);
        else if (!this.target && (this.status === "playing" || this.status === "loading") && !this.lent) this.pause(); // dort spielt jetzt etwas anderes
      });
    }

    lend(win, bar, bp) {
      const station = radioStation({ i: bp.item.media_content_id, n: bp.item.title, p: bp.item.thumbnail });
      if (!station) return;
      this.run += 1;
      this.quiet();
      this.target = "";
      const audio = bp.player;
      const off = new AbortController();
      let stopped = 0;
      // Der Player von Home Assistant startet von selbst, sobald genug da ist
      const waits = () => audio.paused && audio.autoplay && !stopped && !audio.ended && !audio.error;
      const lent = { win, bar, bp, audio, off, url: bp.resolved && bp.resolved.url, playing: () => !audio.paused || waits() || Date.now() - stopped < 2500 };
      this.lent = lent;
      this.station = station;
      this.volume = audio.volume;
      this.muted = audio.muted;
      const on = (name, fn) => audio.addEventListener(name, () => this.lent === lent && fn(), { signal: off.signal });
      on("playing", () => this.set("playing"));
      on("waiting", () => this.set("loading"));
      on("pause", () => {
        stopped = Date.now();
        this.set("paused");
      });
      on("volumechange", () => {
        if (this.sleepAt && this.sleepAt - Date.now() < 16000) return;
        this.volume = audio.volume;
        this.muted = audio.muted;
        this.changed();
      });
      this.heard(station);
      this.set(waits() ? "loading" : audio.paused ? "paused" : audio.readyState > 2 ? "playing" : "loading");
    }

    unlend() {
      if (this.lent) this.lent.off.abort();
      this.lent = null;
    }

    /**
     * Ein Fenster schliesst: laeuft darin Radio, uebernimmt dieser Player.
     * done() ruft er, sobald sein Ton da ist - so entsteht keine Luecke.
     */
    takeOver(win, done) {
      this.look();
      const lent = this.lent;
      if (!lent || lent.win !== win) return false;
      if (!lent.playing() || !this.keeps) {
        this.quiet();
        this.drop(lent.audio); // auch die Verbindung zum Sender beenden
        this.session = false;
        this.set(this.station ? "paused" : "idle");
        return false;
      }
      return this.carryOn(lent, done);
    }

    /** Der Desktop geht zu (Dashboard, Seitenleiste). */
    leave() {
      const lent = this.lent;
      if (!this.keeps) {
        if (!this.target && this.session) this.stop();
      } else if (lent && lent.playing()) {
        this.carryOn(lent);
      } else if (lent) {
        this.unlend();
        this.session = false;
        this.set("paused");
      }
    }

    carryOn(lent, done) {
      this.moved = true;
      const direct = lent.win.kind === "main" && lent.bar._browserPlayer === lent.bp && !lent.audio.paused;
      this.unlend();
      this.run += 1;
      this.url = /^https?:\/\//i.test(lent.url || "") ? lent.url : "";
      if (direct) {
        // Gleiche Seite: dasselbe Audio-Element laeuft einfach weiter
        lent.bp._removed = true;
        lent.bar._browserPlayer = undefined;
        this.own(lent.audio);
        this.set("playing");
        return false;
      }
      if (!this.url) {
        this.play(this.station);
        return false;
      }
      this.set("loading");
      this.tune();
      if (done) {
        const a = this.audio;
        let once = false;
        const end = () => {
          if (once) return;
          once = true;
          a.removeEventListener("playing", end);
          done();
        };
        a.addEventListener("playing", end);
        window.setTimeout(end, 6000);
      }
      return !!done;
    }

    /* -------------------------------------------- Medientasten */

    media() {
      const ms = navigator.mediaSession;
      if (!ms || this.lent) return;
      try {
        const on = !this.target && this.session && this.station;
        if (!on) {
          if (this.msOn) {
            this.msOn = false;
            ms.metadata = null;
            ms.playbackState = "none";
            ["play", "pause", "stop", "nexttrack", "previoustrack"].forEach((name) => ms.setActionHandler(name, null));
          }
          return;
        }
        const s = this.station;
        const sig = `${s.i}|${this.song}`;
        if (this.msOn !== sig && typeof window.MediaMetadata === "function") {
          ms.metadata = new window.MediaMetadata({ title: this.song || s.n, artist: this.song ? s.n : "Radio", artwork: s.p ? [{ src: s.p }] : [] });
        }
        ms.playbackState = this.status === "playing" || this.status === "loading" ? "playing" : "paused";
        if (!this.msOn) {
          ms.setActionHandler("play", () => this.station && this.play(this.station));
          ms.setActionHandler("pause", () => this.pause());
          ms.setActionHandler("stop", () => this.stop());
          ms.setActionHandler("nexttrack", () => this.step(1));
          ms.setActionHandler("previoustrack", () => this.step(-1));
        }
        this.msOn = sig;
      } catch (err) {
        /* Browser ohne diese Tasten */
      }
    }
  }

  /** Die Oberflaeche des Radios - in Karte, Widget und Fenster neben der Uhr. */
  class RadioView {
    constructor(radio, box, opts) {
      this.radio = radio;
      this.opts = opts || {}; // onResize, tab
      this.mode = "";
      this.tab = "";
      this.path = "";
      this.title = "";
      this.query = "";
      this.items = [];
      this.job = 0;
      const t = radio.t;
      const bars = Array.from({ length: 22 }, (_, i) => {
        const r = (k) => (Math.abs(Math.sin((i + 1) * k * 12.9898)) * 0.75 + 0.22).toFixed(2);
        return `<i style="--d:${(0.55 + ((i * 7) % 9) * 0.08).toFixed(2)}s;--o:-${((i * 13) % 17) / 10}s;--a:${r(1.7)};--b:${r(3.1)};--c:${r(5.3)}"></i>`;
      }).join("");
      const btn = (act, icon, label, extra) => `<button class="rd-b" data-rd="${act}" title="${esc(label)}" aria-label="${esc(label)}"${extra || ""}><ha-icon icon="${icon}"></ha-icon></button>`;
      box.innerHTML = `
        <div class="rd" data-state="idle">
          <div class="rd-bg" aria-hidden="true"></div>
          <div class="rd-top">
            <button class="rd-art" data-rd="toggle" tabindex="-1" aria-hidden="true"></button>
            <div class="rd-tx"><span class="rd-live"></span><b class="rd-n"></b><div class="rd-song" hidden title="${esc(t.rd_song)}"><ha-icon icon="mdi:music-note"></ha-icon><span><span></span></span></div><small class="rd-s"></small></div>
          </div>
          <div class="rd-eq" aria-hidden="true">${bars}</div>
          <div class="rd-dial" data-no-press role="slider" tabindex="0" aria-label="${esc(t.rd_dial)}"><div class="rd-tape"></div></div>
          <div class="rd-keys">
            ${btn("fav", "mdi:heart-outline", t.rd_fav, ' aria-pressed="false"')}
            ${btn("prev", "mdi:skip-previous", t.rd_prev)}
            <button class="rd-play" data-rd="toggle"><ha-icon icon="mdi:play"></ha-icon></button>
            ${btn("next", "mdi:skip-next", t.rd_next)}
            ${btn("stations", "mdi:playlist-music-outline", t.rd_stations, ' aria-expanded="false"')}
          </div>
          <div class="rd-vol">
            ${btn("mute", "mdi:volume-high", t.rd_mute)}
            <input class="rd-range" data-no-press type="range" min="0" max="100" step="1" aria-label="${esc(t.rd_volume)}" />
            ${btn("target", "mdi:speaker", t.rd_target, ' aria-expanded="false"')}
            ${btn("sleep", "mdi:sleep", t.rd_sleep, ' aria-expanded="false"')}
          </div>
          <div class="rd-box" hidden></div>
        </div>`;
      this.root = box.querySelector(".rd");
      const $ = (sel) => this.root.querySelector(sel);
      this.el = { bg: $(".rd-bg"), art: $(".rd-art"), live: $(".rd-live"), name: $(".rd-n"), sub: $(".rd-s"), song: $(".rd-song"), dial: $(".rd-dial"), tape: $(".rd-tape"), play: $(".rd-play"), range: $(".rd-range"), box: $(".rd-box") };
      // Bilder erst zeigen, wenn sie da sind; fehlende bleiben beim Kuerzel
      this.root.addEventListener("load", (event) => {
        const img = event.target;
        if (img.tagName !== "IMG") return;
        img.setAttribute("data-ok", "");
        if (this.el.art.contains(img)) this.root.setAttribute("data-logo", "");
      }, true);
      this.root.addEventListener("error", (event) => event.target.tagName === "IMG" && event.target.remove(), true);
      this.root.addEventListener("click", (event) => this.click(event));
      this.el.range.addEventListener("input", () => {
        this.root.style.setProperty("--v", `${this.el.range.value}%`);
        this.radio.setVolume(Number(this.el.range.value) / 100);
      });
      this.bindDial();
      this.radio.load();
      this.radio.loadPopular();
      this.paint();
    }

    click(event) {
      const hit = event.target.closest && event.target.closest("[data-rd]");
      if (!hit || !this.root.contains(hit)) return;
      const r = this.radio;
      const act = hit.dataset.rd;
      if (act === "toggle") r.toggle();
      else if (act === "prev") r.step(-1);
      else if (act === "next") r.step(1);
      else if (act === "fav") r.toggleFav(r.station);
      else if (act === "mute") r.toggleMute();
      else if (act === "stations" || act === "target" || act === "sleep") this.open(this.mode === act ? "" : act);
      else if (act === "tab") this.goTab(hit.dataset.tab);
      else if (act === "back") this.goTab(this.tab);
      else if (act === "clear") {
        this.input.value = "";
        this.search("");
        this.input.focus();
      } else if (act === "row") {
        const one = this.items[Number(hit.dataset.k)];
        if (one && one.f) this.goFolder(one);
        else if (one) r.play(one);
      } else if (act === "rowfav") r.toggleFav(this.items[Number(hit.dataset.k)]);
      else if (act === "to") {
        r.setTarget(hit.dataset.to);
        this.open("");
      } else if (act === "nap") {
        r.setSleep(Number(hit.dataset.min));
        this.open("");
      } else if (act === "setup") openPage(this.radio, RADIO_SETUP);
    }

    /* -------------------------------------------------- Senderskala */

    bindDial() {
      const dial = this.el.dial;
      let start = null;
      const place = (x) => {
        this.el.tape.style.transform = `translateX(${x}px)`;
      };
      const index = (x) => clamp(Math.round(-x / RADIO_STEP - 0.5), 0, Math.max(0, this.marks.length - 1));
      dial.addEventListener("pointerdown", (event) => {
        if (event.button || !this.marks || !this.marks.length) return;
        start = { x: event.clientX, base: this.shift(), at: this.shift(), moved: false };
        dial.setPointerCapture(event.pointerId);
      });
      dial.addEventListener("pointermove", (event) => {
        if (!start) return;
        const dx = event.clientX - start.x;
        if (!start.moved && Math.abs(dx) < 5) return;
        if (!start.moved) {
          start.moved = true;
          dial.setAttribute("data-drag", "");
          this.root.setAttribute("data-tuning", "");
        }
        const min = -(this.marks.length - 0.5) * RADIO_STEP;
        const max = -0.5 * RADIO_STEP;
        let x = start.base + dx;
        if (x > max) x = max + (x - max) / 3;
        if (x < min) x = min + (x - min) / 3;
        start.at = x;
        place(x);
        const near = this.marks[index(x)];
        this.el.name.textContent = near.n;
        this.mark(near);
      });
      const end = (event) => {
        if (!start) return;
        const was = start;
        start = null;
        dial.removeAttribute("data-drag");
        this.root.removeAttribute("data-tuning");
        this.dialSig = "";
        let pick = null;
        if (event.type === "pointerup") {
          if (was.moved) {
            pick = this.marks[index(was.at)];
          } else {
            const box = dial.getBoundingClientRect();
            const at = Math.floor((event.clientX - box.left - box.width / 2 - was.base) / RADIO_STEP);
            pick = this.marks[at] || null;
          }
        }
        const now = this.radio.station;
        const state = this.radio.view().state;
        if (pick && (!now || pick.i !== now.i || state !== "playing")) this.radio.play(pick);
        else this.paint();
      };
      dial.addEventListener("pointerup", end);
      dial.addEventListener("pointercancel", end);
      dial.addEventListener("keydown", (event) => {
        const by = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[event.key];
        if (!by) return;
        event.preventDefault();
        event.stopPropagation();
        this.radio.step(by);
      });
      dial.addEventListener(
        "wheel",
        (event) => {
          // Ueber die Skala rollen: Sender fuer Sender
          event.preventDefault();
          const now = Date.now();
          const d = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
          if (Math.abs(d) < 8 || now - (this.wheelAt || 0) < 350) return;
          this.wheelAt = now;
          this.radio.step(d > 0 ? 1 : -1);
        },
        { passive: false }
      );
    }

    shift() {
      const s = this.radio.station;
      const at = s ? this.marks.findIndex((one) => one.i === s.i) : -1;
      return -(Math.max(0, at) + 0.5) * RADIO_STEP;
    }

    mark(station) {
      [...this.el.tape.children].forEach((node, i) => node.toggleAttribute("data-on", !!station && this.marks[i].i === station.i));
    }

    paintDial() {
      if (this.el.dial.hasAttribute("data-drag")) return;
      const list = this.radio.dial();
      const s = this.radio.station;
      const sig = JSON.stringify([list.map((one) => one.i), s && s.i]);
      if (this.dialSig === sig) return;
      this.dialSig = sig;
      const names = JSON.stringify(list.map((one) => [one.i, one.n]));
      if (this.namesSig !== names) {
        this.namesSig = names;
        this.el.tape.innerHTML = list.map((one) => `<div class="rd-mark"><span>${esc(one.n)}</span></div>`).join("");
      }
      this.marks = list;
      this.el.dial.hidden = !list.length;
      this.el.tape.style.transform = `translateX(${this.shift()}px)`;
      this.mark(s);
      const at = s ? list.findIndex((one) => one.i === s.i) : -1;
      this.el.dial.setAttribute("aria-valuemin", "1");
      this.el.dial.setAttribute("aria-valuemax", String(Math.max(1, list.length)));
      this.el.dial.setAttribute("aria-valuenow", String(Math.max(1, at + 1)));
      this.el.dial.setAttribute("aria-valuetext", s ? s.n : "");
    }

    /* ------------------------------------------------------- Zeichnen */

    paint() {
      const t = this.radio.t;
      const v = this.radio.view();
      const s = v.station;
      const root = this.root;
      root.dataset.state = v.state;
      root.style.setProperty("--h", String(radioHue(s ? s.n : "Radio")));
      const art = s ? `${s.n}|${s.p}` : "";
      if (this.artSig !== art) {
        this.artSig = art;
        this.el.art.innerHTML = s ? radioArt(s, "") : '<span class="rd-pic" style="--h:200"><ha-icon icon="mdi:radio-tower"></ha-icon></span>';
        root.removeAttribute("data-logo");
        this.el.bg.innerHTML = s && s.p ? `<img src="${esc(s.p)}" alt="" referrerpolicy="no-referrer" />` : "";
      }
      const put = (el, text) => {
        if (el.textContent !== text) el.textContent = text;
      };
      put(this.el.live, { playing: t.rd_live, loading: t.rd_loading, error: t.rd_off, paused: t.rd_paused, idle: t.rd_ready }[v.state]);
      if (!root.hasAttribute("data-tuning")) put(this.el.name, s ? s.n : t.rd_choose);
      this.el.name.title = s ? s.n : "";
      put(this.el.sub, v.state === "error" && v.note ? v.note : v.where);
      this.paintSong(v.extra || "");
      this.el.sub.title = this.el.sub.textContent;
      const icon = (btn, name) => {
        const el = btn.querySelector("ha-icon");
        if (el.getAttribute("icon") !== name) el.setAttribute("icon", name);
      };
      const busy = v.state === "playing" || v.state === "loading";
      icon(this.el.play, busy ? "mdi:pause" : "mdi:play");
      this.el.play.title = busy ? t.rd_pause : t.rd_play;
      this.el.play.setAttribute("aria-label", this.el.play.title);
      const by = (act) => root.querySelector(`.rd-b[data-rd="${act}"]`);
      const fav = by("fav");
      const isFav = this.radio.isFav(s);
      fav.disabled = !s;
      fav.setAttribute("aria-pressed", String(isFav));
      fav.title = isFav ? t.rd_unfav : t.rd_fav;
      fav.setAttribute("aria-label", fav.title);
      icon(fav, isFav ? "mdi:heart" : "mdi:heart-outline");
      const vol = Math.round(v.volume * 100);
      if (root.getRootNode().activeElement !== this.el.range) this.el.range.value = String(vol);
      root.style.setProperty("--v", `${v.muted ? 0 : vol}%`);
      icon(by("mute"), v.muted || !vol ? "mdi:volume-off" : vol < 45 ? "mdi:volume-medium" : "mdi:volume-high");
      const mute = by("mute");
      mute.title = v.muted ? t.rd_unmute : t.rd_mute;
      mute.setAttribute("aria-label", mute.title);
      icon(by("target"), this.radio.target ? "mdi:cast-audio-variant" : "mdi:speaker");
      by("target").title = `${t.rd_target}: ${v.where}`;
      const sleep = by("sleep");
      const left = this.radio.sleepAt ? Math.max(1, Math.ceil((this.radio.sleepAt - Date.now()) / 60000)) : 0;
      sleep.setAttribute("aria-pressed", String(!!left));
      let badge = sleep.querySelector("small");
      if (left && !badge) {
        badge = document.createElement("small");
        sleep.appendChild(badge);
      }
      if (badge) {
        if (left) put(badge, String(left));
        else badge.remove();
      }
      ["stations", "target", "sleep"].forEach((one) => by(one).setAttribute("aria-expanded", String(this.mode === one)));
      this.paintDial();
      this.paintRows();
    }

    /** Interpret und Titel; passt es nicht in die Zeile, wandert der Text. */
    paintSong(text) {
      const row = this.el.song;
      const inner = row.querySelector("span > span");
      if (inner.textContent !== text) {
        inner.textContent = text;
        row.title = text ? `${this.radio.t.rd_song}: ${text}` : "";
        if (row.hidden !== !text) {
          row.hidden = !text;
          if (this.opts.onResize) this.opts.onResize();
        }
        this.songWide = -1;
      }
      const wide = row.clientWidth;
      if (!text || wide === this.songWide) return;
      this.songWide = wide;
      const over = inner.scrollWidth - inner.parentNode.clientWidth;
      row.toggleAttribute("data-run", over > 4);
      row.style.setProperty("--w", `${Math.max(0, over)}px`);
      row.style.setProperty("--t", `${Math.max(6, Math.round(over / 14) + 4)}s`);
    }

    /** Leiste der Reiter: wischen, mit der Maus ziehen oder mit dem Mausrad rollen. */
    bindTabs(bar) {
      let start = null;
      const edges = () => {
        const max = bar.scrollWidth - bar.clientWidth;
        bar.toggleAttribute("data-scroll", max > 2);
        bar.toggleAttribute("data-more-l", bar.scrollLeft > 4);
        bar.toggleAttribute("data-more-r", bar.scrollLeft < max - 4);
      };
      bar.addEventListener("scroll", edges, { passive: true });
      if (typeof ResizeObserver === "function") new ResizeObserver(edges).observe(bar);
      bar.addEventListener(
        "wheel",
        (event) => {
          if (bar.scrollWidth <= bar.clientWidth + 2) return;
          event.preventDefault();
          event.stopPropagation();
          const by = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
          bar.scrollLeft += event.deltaMode === 1 ? by * 30 : by;
        },
        { passive: false }
      );
      // Finger rollen von selbst, die Maus zieht
      const move = (event) => {
        if (!start) return;
        const dx = event.clientX - start.x;
        if (!start.moved) {
          if (Math.abs(dx) < 5) return;
          start.moved = true;
          bar.setAttribute("data-grab", "");
        }
        bar.scrollLeft = start.left - dx;
      };
      const end = () => {
        window.removeEventListener("pointermove", move, true);
        window.removeEventListener("pointerup", end, true);
        window.removeEventListener("pointercancel", end, true);
        if (start && start.moved) {
          bar.removeAttribute("data-grab");
          // Der Klick nach dem Ziehen waehlt keinen Reiter
          const stop = (event) => {
            event.preventDefault();
            event.stopPropagation();
          };
          bar.addEventListener("click", stop, { capture: true, once: true });
          window.setTimeout(() => bar.removeEventListener("click", stop, { capture: true }), 60);
        }
        start = null;
      };
      bar.addEventListener("pointerdown", (event) => {
        if (event.pointerType !== "mouse" || event.button) return;
        start = { x: event.clientX, left: bar.scrollLeft, moved: false };
        window.addEventListener("pointermove", move, true);
        window.addEventListener("pointerup", end, true);
        window.addEventListener("pointercancel", end, true);
      });
      edges();
    }

    /* ------------------------------------- Fach: Sender, Geraet, Timer */

    open(mode) {
      const t = this.radio.t;
      const box = this.el.box;
      this.mode = mode;
      this.items = [];
      this.input = null;
      box.hidden = !mode;
      box.innerHTML = "";
      if (mode === "stations") {
        if (!this.radio.installed) {
          box.innerHTML = `<div class="rd-note">${esc(t.rd_setup_hint)}<br /><button data-rd="setup">${esc(t.rd_setup)}</button></div>`;
        } else {
          box.innerHTML = `
            <label class="rd-q"><ha-icon icon="mdi:magnify"></ha-icon><input type="text" placeholder="${esc(t.rd_search)}" aria-label="${esc(t.rd_search)}" autocomplete="off" spellcheck="false" maxlength="60" /><button data-rd="clear" hidden aria-label="${esc(t.rd_clear)}" title="${esc(t.rd_clear)}"><ha-icon icon="mdi:close"></ha-icon></button></label>
            <div class="rd-tabs" data-no-press role="tablist">${RADIO_TABS.map(([id, icon]) => `<button class="rd-tab" role="tab" data-rd="tab" data-tab="${id}"><ha-icon icon="${icon}"></ha-icon>${esc(t[`rd_tab_${id}`])}</button>`).join("")}</div>
            <div class="rd-cap"></div><div class="rd-list" data-no-press></div>`;
          this.input = box.querySelector("input");
          this.input.addEventListener("input", () => {
            window.clearTimeout(this.typing);
            this.typing = window.setTimeout(() => this.search(this.input.value), 220);
          });
          this.input.addEventListener("keydown", (event) => {
            if (event.key !== "Escape" || !this.input.value) return;
            event.stopPropagation();
            this.input.value = "";
            this.search("");
          });
          this.bindTabs(box.querySelector(".rd-tabs"));
          this.list = box.querySelector(".rd-list");
          this.list.addEventListener("scroll", () => {
            if (this.list.scrollTop + this.list.clientHeight > this.list.scrollHeight - 400) this.moreRows();
          });
          this.goTab(this.tab || this.opts.tab || (this.radio.data.fav.length ? "fav" : "popular"));
        }
      } else if (mode === "target") {
        const now = this.radio.target;
        const row = (id, name, icon, on) => `<div class="rd-row"${id === now ? " data-on" : ""}><button class="rd-go" data-rd="to" data-to="${esc(id)}"><span class="rd-ic"><ha-icon icon="${icon}"></ha-icon></span><span>${esc(name)}</span>${on ? '<span class="rd-mini-eq" data-run><i></i><i></i><i></i></span>' : ""}${id === now ? '<ha-icon class="end" icon="mdi:check"></ha-icon>' : ""}</button></div>`;
        box.innerHTML = `<div class="rd-cap"><span>${esc(t.rd_target)}</span></div><div class="rd-list" data-no-press data-auto>${row("", t.rd_here, "mdi:monitor-speaker", false)}${this.radio
          .targets()
          .map((one) => row(one.id, one.name, "mdi:speaker-wireless", one.on))
          .join("")}</div>`;
      } else if (mode === "sleep") {
        box.innerHTML = `<div class="rd-cap"><span>${esc(t.rd_sleep)}</span></div><div class="rd-tabs" style="flex-wrap:wrap">${RADIO_SLEEP.map((min) => `<button class="rd-tab" style="padding:0 12px" data-rd="nap" data-min="${min}">${esc(t.rd_min.replace("{n}", min))}</button>`).join("")}${
          this.radio.sleepAt ? `<button class="rd-tab" data-rd="nap" data-min="0"><ha-icon icon="mdi:close"></ha-icon>${esc(t.rd_sleep_off)}</button>` : ""
        }</div>`;
      }
      this.paint();
      if (this.opts.onResize) this.opts.onResize();
    }

    goTab(id) {
      this.tab = id;
      this.path = "";
      this.title = "";
      this.query = "";
      this.input.value = "";
      this.el.box.querySelectorAll("[data-tab]").forEach((one) => {
        const on = one.dataset.tab === id;
        one.setAttribute("aria-selected", String(on));
        if (on && one.scrollIntoView) {
          const bar = one.parentNode;
          bar.scrollLeft = clamp(one.offsetLeft - bar.offsetLeft - (bar.clientWidth - one.offsetWidth) / 2, 0, bar.scrollWidth);
        }
      });
      this.show();
    }

    goFolder(folder) {
      this.path = folder.f;
      this.title = this.folderName(folder);
      this.query = "";
      this.input.value = "";
      this.show();
    }

    search(raw) {
      this.query = String(raw || "").trim();
      this.show();
    }

    /** Laender in der Sprache des Benutzers. */
    folderName(folder) {
      const [kind, code] = folder.f.split("/");
      if (kind === "country" && /^[A-Z]{2}$/.test(code || "")) {
        try {
          return new Intl.DisplayNames([this.radio.hass.language || "en"], { type: "region" }).of(code) || folder.n;
        } catch (err) {
          return folder.n;
        }
      }
      return folder.n;
    }

    /** Die Liste zum Reiter, zum Ordner oder zur Suche. */
    async show() {
      const job = ++this.job;
      const t = this.radio.t;
      const r = this.radio;
      const q = this.query.toLocaleLowerCase();
      const hit = (one) => {
        const name = (one.f ? this.folderName(one) : one.n).toLocaleLowerCase();
        return q.split(/\s+/).every((word) => name.indexOf(word) >= 0);
      };
      const clear = this.el.box.querySelector('[data-rd="clear"]');
      if (clear) clear.hidden = !this.query;
      const live = !this.path && !q && (this.tab === "fav" || this.tab === "recent");
      const wait = live ? 0 : window.setTimeout(() => job === this.job && this.fill([], t.rd_loading), 150);
      let list = [];
      let cap = this.title || t[`rd_tab_${this.tab}`];
      try {
        const folders = this.tab === "country" || this.tab === "language" || this.tab === "tag";
        if (this.path) {
          list = await r.browse(this.path);
          if (q) list = list.filter(hit);
        } else if (q) {
          // Ueberall suchen: im eigenen Land, bei den beliebten und eigenen Sendern
          const code = String((r.hass.config && r.hass.config.country) || "").toUpperCase();
          const jobs = [r.browse("popular")];
          if (/^[A-Z]{2}$/.test(code)) jobs.push(r.browse(`country/${code}`));
          if (folders) jobs.push(r.browse(this.tab));
          const found = (await Promise.all(jobs.map((one) => one.catch(() => [])))).concat([r.data.fav, r.data.recent]);
          const seen = new Set();
          found
            .flat()
            .filter(hit)
            .forEach((one) => {
              const key = one.f || one.i;
              if (!seen.has(key)) {
                seen.add(key);
                list.push(one);
              }
            });
          const rank = (one) => (one.f ? 0 : one.n.toLocaleLowerCase().indexOf(q) === 0 ? 1 : 2);
          list.sort((a, b) => rank(a) - rank(b));
          cap = code ? t.rd_found.replace("{land}", this.folderName({ f: `country/${code}`, n: code })) : t.rd_found_popular;
        } else if (live) {
          list = r.data[this.tab];
        } else {
          list = await r.browse(this.tab);
          if (folders && this.tab === "country") list = list.slice().sort((a, b) => this.folderName(a).localeCompare(this.folderName(b), r.hass.language));
        }
      } catch (err) {
        window.clearTimeout(wait);
        if (job === this.job) this.fill([], t.rd_failed);
        return;
      }
      window.clearTimeout(wait);
      if (job !== this.job || !this.list || !this.list.isConnected) return;
      const head = this.el.box.querySelector(".rd-cap");
      head.innerHTML = `${this.path ? `<button data-rd="back" title="${esc(t.rd_back)}" aria-label="${esc(t.rd_back)}"><ha-icon icon="mdi:arrow-left"></ha-icon></button>` : ""}<span>${esc(cap)}</span><em>${list.length}</em>`;
      this.fill(list, q ? t.rd_none : this.tab === "fav" && !this.path ? t.rd_fav_none : t.rd_none);
    }

    fill(list, empty) {
      if (!this.list) return;
      this.items = list.slice();
      this.drawn = 0;
      this.list.innerHTML = list.length ? "" : `<div class="rd-note">${esc(empty)}</div>`;
      this.list.scrollTop = 0;
      this.moreRows();
    }

    /** Lange Listen (ganze Laender) kommen stueckweise. */
    moreRows() {
      if (this.drawn >= this.items.length) return;
      const t = this.radio.t;
      const from = this.drawn;
      const part = this.items.slice(from, from + 60);
      this.drawn += part.length;
      this.list.insertAdjacentHTML(
        "beforeend",
        part
          .map((one, i) => {
            const k = from + i;
            if (one.f) {
              const icon = { country: "mdi:flag-outline", language: "mdi:translate", tag: "mdi:music-note" }[one.f.split("/")[0]] || "mdi:folder-outline";
              const pic = one.p ? `<span class="rd-pic" style="--h:210"><img src="${esc(one.p)}" alt="" referrerpolicy="no-referrer" loading="lazy" /></span>` : `<span class="rd-ic"><ha-icon icon="${icon}"></ha-icon></span>`;
              return `<div class="rd-row"><button class="rd-go" data-rd="row" data-k="${k}">${pic}<span>${esc(this.folderName(one))}</span><ha-icon class="end" icon="mdi:chevron-right"></ha-icon></button></div>`;
            }
            return `<div class="rd-row" data-i="${esc(one.i)}"><button class="rd-go" data-rd="row" data-k="${k}" title="${esc(one.n)}">${radioArt(one, "", true)}<span>${esc(one.n)}</span></button><button class="rd-b" data-rd="rowfav" data-k="${k}" aria-label="${esc(t.rd_fav)}" title="${esc(t.rd_fav)}"><ha-icon icon="mdi:heart-outline"></ha-icon></button></div>`;
          })
          .join("")
      );
      this.paintRows();
    }

    /** Laufender Sender und Herzen in der Liste. */
    paintRows() {
      if (this.mode !== "stations" || !this.list) return;
      const live = !this.path && !this.query && (this.tab === "fav" || this.tab === "recent");
      if (live && JSON.stringify(this.items) !== JSON.stringify(this.radio.data[this.tab])) {
        // "Zuletzt" nicht unter dem Finger umsortieren, nur Neues zeigen
        const now = this.radio.data[this.tab];
        const same = now.length === this.items.length && now.every((one) => this.items.some((old) => old.i === one.i));
        if (!same) {
          const top = this.list.scrollTop;
          this.show().then(() => {
            if (this.list) this.list.scrollTop = top;
          });
          return;
        }
      }
      const s = this.radio.station;
      this.list.querySelectorAll(".rd-row[data-i]").forEach((row) => {
        const id = row.dataset.i;
        row.toggleAttribute("data-on", !!s && s.i === id);
        const heart = row.lastElementChild;
        const on = this.radio.isFav({ i: id });
        if (heart.getAttribute("aria-pressed") !== String(on)) {
          heart.setAttribute("aria-pressed", String(on));
          heart.dataset.rd = "rowfav";
          heart.style.color = on ? "#ff5c7a" : "";
          heart.querySelector("ha-icon").setAttribute("icon", on ? "mdi:heart" : "mdi:heart-outline");
        }
      });
    }
  }


  /* ------------------------------------------ Rahmen fuer Karte und Player */

  const SHELL_CSS = `
:host { color: var(--primary-text-color); }
*, *::before, *::after { box-sizing: border-box; }
[hidden] { display: none !important; }
button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; }
button:focus-visible, [tabindex]:focus-visible, input:focus-visible { outline: 2px solid var(--dk-accent); outline-offset: 1px; }
ha-icon { --mdc-icon-size: 20px; display: inline-flex; }
.hs { position: relative; height: 100%; display: flex; flex-direction: column; border-radius: inherit; font: 400 14px/1.35 var(--ha-font-family-body, var(--paper-font-body1_-_font-family, Roboto, system-ui, sans-serif)); color: var(--dk-fg); -webkit-user-select: none; user-select: none; -webkit-touch-callout: none;
  --dk-accent: var(--primary-color, #03a9f4); --dk-fg: #eef1f5; --dk-fg2: rgba(238, 241, 245, .72); --dk-line: rgba(255, 255, 255, .1); --dk-hover: rgba(255, 255, 255, .09); --dk-press: rgba(255, 255, 255, .15); --dk-field: rgba(255, 255, 255, .09); --dk-tb: 0px; }
.hs.light { --dk-fg: #1b1f24; --dk-fg2: rgba(27, 31, 36, .68); --dk-line: rgba(0, 0, 0, .09); --dk-hover: rgba(0, 0, 0, .06); --dk-press: rgba(0, 0, 0, .11); --dk-field: rgba(0, 0, 0, .06); }
.hs[data-plain] { --dk-fg: var(--primary-text-color); --dk-fg2: var(--secondary-text-color); }
.hs[data-plain] .rd-bg { display: none; }
.hs[data-plain] .hs-bar { background: none; }
.hs-head { position: relative; z-index: 2; display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 6px 8px 2px 14px; flex: none; }
.hs-head > ha-icon { --mdc-icon-size: 18px; color: var(--dk-fg2); }
.hs-head b { flex: 1; min-width: 0; font-weight: 600; font-size: 14px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.hs-head small { flex: none; font-size: 11px; padding: 2px 8px; border-radius: 9px; background: var(--dk-field); color: var(--dk-fg2); }
.hs-btn { width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; flex: none; }
@media (hover: hover) { .hs-btn:hover { background: var(--dk-press); } }
/* nach oben Platz fuer die Wellen um das Logo */
.hs-body { flex: 1; min-height: 0; margin-top: -12px; padding: 12px 14px 14px; }
.hs-bar { position: relative; z-index: 1; display: flex; align-items: center; gap: 4px; padding: 9px 8px 9px 10px; border-radius: inherit; min-height: 60px;
  background: linear-gradient(100deg, hsl(var(--h, 200) 70% 45% / .42), transparent 62%); }
.light .hs-bar { background: linear-gradient(100deg, hsl(var(--h, 200) 80% 60% / .34), transparent 62%); }
.hs-bar[data-logo] { background: none; }
.hs-open { flex: 1; min-width: 0; display: flex; align-items: center; gap: 10px; text-align: start; }
.hs-open > span:last-child { flex: 1; min-width: 0; }
.hs-open b, .hs-open small { display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.hs-open b { font-weight: 600; font-size: 13.5px; }
.hs-open small { font-size: 12px; color: var(--dk-fg2); }
.hs-open small:empty { display: none; }
.hs-bar .rd-pic { width: 40px; height: 40px; border-radius: 12px; font-size: 14px; }
.hs-bar .rd-mini-eq { --rd: currentColor; }
.hs[data-fold] .hs-head, .hs[data-fold] .hs-body, .hs:not([data-fold]) .hs-bar { display: none; }
`;

  /** Heller Hintergrund? Nach der Schriftfarbe, die das Theme hier vorgibt. */
  const isLight = (el, radio) => {
    const rgb = /^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/.exec(window.getComputedStyle(el).color || "");
    if (!rgb) return !radio.dark;
    return Number(rgb[1]) * 0.299 + Number(rgb[2]) * 0.587 + Number(rgb[3]) * 0.114 < 140;
  };

  /** Kopf, Ansicht und eingeklappte Leiste - in der Karte und schwebend gleich. */
  class RadioShell {
    constructor(radio, root, opts) {
      this.radio = radio;
      this.root = root; // .hs
      this.opts = opts; // fold(zu), stop(), resize()
      this.cfg = CARD_DEFAULT;
      this.folded = false;
      root.innerHTML = `<div class="hs-bar" data-grip role="group"></div>
        <div class="hs-head" data-grip><ha-icon icon="mdi:radio"></ha-icon><b></b><small hidden></small><button class="hs-btn" data-h="stop" hidden><ha-icon icon="mdi:close"></ha-icon></button><button class="hs-btn" data-h="fold" aria-expanded="true"><ha-icon icon="mdi:chevron-up"></ha-icon></button></div>
        <div class="hs-body"></div>`;
      this.bar = root.querySelector(".hs-bar");
      this.head = root.querySelector(".hs-head");
      this.body = root.querySelector(".hs-body");
      this.bar.addEventListener("load", (event) => event.target.tagName === "IMG" && event.target.setAttribute("data-ok", ""), true);
      this.bar.addEventListener("error", (event) => event.target.tagName === "IMG" && event.target.remove(), true);
      root.addEventListener("click", (event) => {
        const hit = event.target.closest && event.target.closest("[data-h]");
        if (!hit) return;
        const act = hit.dataset.h;
        if (act === "toggle") radio.toggle();
        else if (act === "next") radio.step(1);
        else if (act === "stop") this.opts.stop();
        else {
          this.opts.fold(act === "fold");
          const next = this.root.querySelector(this.folded ? '[data-h="open"].hs-btn' : '[data-h="fold"]');
          if (next && event.detail === 0) next.focus(); // mit der Tastatur bedient
        }
      });
      radio.load();
    }

    set(cfg, folded, note, stop) {
      this.cfg = cfg;
      this.folded = folded;
      this.note = note || "";
      this.canStop = !!stop;
      this.root.toggleAttribute("data-fold", folded);
      this.root.toggleAttribute("data-plain", cfg.background === "theme");
      if (!folded && !this.view) this.view = new RadioView(this.radio, this.body, { onResize: () => this.opts.resize && this.opts.resize(), tab: cfg.tab });
      if (this.view) {
        this.view.opts.tab = cfg.tab;
        [["eq", cfg.show_equalizer], ["dial", cfg.show_dial], ["vol", cfg.show_volume], ["song", cfg.show_song]].forEach(([one, on]) => this.view.root.toggleAttribute(`data-no-${one}`, !on));
      }
      this.paint();
    }

    paint() {
      const r = this.radio;
      const t = r.t;
      const root = this.root;
      root.classList.toggle("light", isLight(root.getRootNode().host || root, r));
      if (!this.folded) {
        const title = this.cfg.title || t.w_radio;
        const b = this.head.querySelector("b");
        if (b.textContent !== title) b.textContent = title;
        const small = this.head.querySelector("small");
        small.textContent = this.note;
        small.hidden = !this.note;
        const stop = this.head.querySelector('[data-h="stop"]');
        stop.hidden = !this.canStop;
        stop.title = t.rd_stop;
        stop.setAttribute("aria-label", t.rd_stop);
        const fold = this.head.querySelector('[data-h="fold"]');
        fold.title = t.rd_fold;
        fold.setAttribute("aria-label", t.rd_fold);
        this.view.paint();
        return;
      }
      const v = r.view();
      const s = v.station;
      const busy = v.state === "playing" || v.state === "loading";
      const name = s ? s.n : this.cfg.title || t.w_radio;
      const line = v.state === "error" ? v.note || t.rd_off : v.state === "loading" ? t.rd_loading : this.cfg.show_song && v.extra ? v.extra : r.target ? v.where : !s ? t.rd_choose : "";
      const btn = (act, icon, label) => `<button class="hs-btn" data-h="${act}" title="${esc(label)}" aria-label="${esc(label)}"><ha-icon icon="${icon}"></ha-icon></button>`;
      const art = s ? radioArt(s, "") : '<span class="rd-pic" style="--h:200"><ha-icon icon="mdi:radio-tower"></ha-icon></span>';
      // Logo und Text getrennt erneuern: das Bild soll beim Titelwechsel nicht flackern
      const sig = JSON.stringify([s, this.canStop, t.rd_open]);
      if (this.barSig !== sig) {
        this.barSig = sig;
        this.bar.innerHTML = `<button class="hs-open" data-h="open" title="${esc(t.rd_open)}">${art}<span class="rd-mini-eq" aria-hidden="true"><i></i><i></i><i></i></span><span><b></b><small></small></span></button>${btn("toggle", "mdi:play", t.rd_play)}${btn("next", "mdi:skip-next", t.rd_next)}${btn("open", "mdi:chevron-down", t.rd_unfold)}${this.canStop ? btn("stop", "mdi:close", t.rd_stop) : ""}`;
        this.bar.setAttribute("aria-label", t.w_radio);
        this.bar.style.setProperty("--h", String(radioHue(name)));
        this.bar.toggleAttribute("data-logo", !!(s && s.p));
      }
      const put = (el, text) => {
        if (el.textContent !== text) el.textContent = text;
      };
      put(this.bar.querySelector("b"), name);
      put(this.bar.querySelector("small"), line);
      const eq = this.bar.querySelector(".rd-mini-eq");
      eq.hidden = !busy || !this.cfg.show_equalizer;
      eq.toggleAttribute("data-run", v.state === "playing");
      const play = this.bar.querySelector('[data-h="toggle"]');
      const icon = busy ? "mdi:pause" : "mdi:play";
      if (play.firstElementChild.getAttribute("icon") !== icon) {
        play.firstElementChild.setAttribute("icon", icon);
        play.title = busy ? t.rd_pause : t.rd_play;
        play.setAttribute("aria-label", play.title);
      }
    }
  }

  /* ------------------------------------------------- Schwebender Player */

  const CARD_TAG = "ha-style-hub-radio";
  const CARD_LOCAL = "ha-style-hub-radio-card";
  const CARD_PLACES = ["bottom-right", "bottom-center", "bottom-left", "top-right", "top-center", "top-left"];
  const CARD_DEFAULT = {
    title: "",
    floating: false,
    position: "bottom-right",
    width: 340,
    collapsed: false,
    background: "station",
    tab: "",
    media_player: "",
    show_song: true,
    show_equalizer: true,
    show_dial: true,
    show_volume: true,
  };
  const cardConfig = (raw) => {
    const one = isObj(raw) ? raw : {};
    const out = { ...CARD_DEFAULT };
    if (typeof one.title === "string") out.title = one.title.trim().slice(0, 80);
    ["floating", "collapsed", "show_song", "show_equalizer", "show_dial", "show_volume"].forEach((key) => {
      if (typeof one[key] === "boolean") out[key] = one[key];
    });
    if (CARD_PLACES.indexOf(one.position) >= 0) out.position = one.position;
    if (one.background === "theme") out.background = "theme";
    if (RADIO_TABS.some(([id]) => id === one.tab)) out.tab = one.tab;
    if (RADIO_PLAYER.test(one.media_player || "")) out.media_player = one.media_player;
    out.width = Math.round(clamp(num(one.width, CARD_DEFAULT.width), 260, 560));
    return out;
  };
  /** Was dieser Browser sich merkt: ein- oder ausgeklappt und die Stelle. */
  const kept = () => {
    const value = readJson(CARD_LOCAL, {});
    return isObj(value) ? value : {};
  };
  const keep = (part) => writeJson(CARD_LOCAL, { ...kept(), ...part });
  /** Gemerktes gilt nur, solange die Karte noch gleich eingestellt ist. */
  const keptFold = (key, start) => {
    const one = kept()[key];
    return isObj(one) && one.for === start && typeof one.v === "boolean" ? one.v : start;
  };

  const FLOAT_CSS = `
:host { position: fixed; z-index: 6; left: 0; top: 0; margin-bottom: env(safe-area-inset-bottom, 0px); max-width: calc(100vw - 16px); }
.hs { height: auto; max-height: calc(100vh - 24px); max-height: calc(100dvh - 24px); border-radius: 22px; overflow: hidden; background: rgba(24, 27, 34, .86); -webkit-backdrop-filter: blur(22px) saturate(1.5); backdrop-filter: blur(22px) saturate(1.5); box-shadow: 0 12px 38px rgba(0, 0, 0, .42), inset 0 0 0 1px rgba(255, 255, 255, .1); animation: hs-in .28s ease-out; }
.hs.light { background: rgba(252, 252, 254, .9); box-shadow: 0 12px 38px rgba(20, 30, 50, .26), inset 0 0 0 1px rgba(0, 0, 0, .07); }
.hs[data-plain] { background: var(--ha-card-background, var(--card-background-color, #1c1c1c)); }
.hs:not([data-fold]) { width: min(var(--hs-w, 340px), calc(100vw - 16px)); }
.hs[data-fold] { border-radius: 28px; max-width: min(420px, calc(100vw - 16px)); }
.hs[data-fold] .hs-bar { padding: 6px 7px 6px 7px; min-height: 0; gap: 0; }
.hs[data-fold] .hs-bar .rd-pic { width: 40px; height: 40px; border-radius: 50%; }
.hs[data-fold] .hs-open { gap: 9px; padding-inline-end: 6px; }
.hs[data-fold] .hs-open > span:last-child { min-width: 56px; }
.hs-body { overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; }
[data-grip], [data-grip] button { cursor: grab; touch-action: none; }
[data-grip] .hs-btn { cursor: pointer; }
:host([data-drag]) .hs { box-shadow: 0 20px 54px rgba(0, 0, 0, .5), inset 0 0 0 1px rgba(255, 255, 255, .22); }
:host([data-drag]) * { cursor: grabbing !important; }
@keyframes hs-in { from { opacity: 0; transform: translateY(14px) scale(.97); } }
@media (prefers-reduced-motion: reduce) { .hs { animation: none; } }
`;
  const FLOAT_GAP = 12;

  /**
   * Ein Player ueber der Seite. Entweder gehoert er zu einer Karte mit
   * "schwebend" oder er erscheint klein, weil das Radio laeuft und die Seite
   * keine Karte hat. Beide liegen an derselben gemerkten Stelle.
   */
  class RadioFloat {
    constructor(radio, main) {
      this.radio = radio;
      this.main = main; // false im Fenster des Desktops: dort nur mit Karte
      this.cards = new Set();
      this.host = null;
      this.mode = "";
      this.open = false;
      radio.join({ paint: () => this.paint(), alive: () => !!document.defaultView, visible: () => this.mode === "card" });
      window.addEventListener("resize", () => this.place());
    }

    add(card) {
      this.cards.delete(card);
      this.cards.add(card);
      this.radio.changed();
    }

    remove(card) {
      if (this.cards.delete(card)) this.radio.changed();
    }

    paint() {
      const r = this.radio;
      const covered = this.main && r.desk && r.desk.active;
      const card = covered ? null : [...this.cards].filter((one) => one.isConnected).pop();
      this.mode = card ? "card" : "";
      if (!card && this.main && !covered && r.session && r.station && !r.shown()) this.mode = "mini";
      if (!this.mode) {
        if (this.host) this.host.remove();
        this.host = null;
        this.shell = null;
        this.open = false;
        return;
      }
      if (!this.host) this.build();
      const cfg = card ? card.cfg : CARD_DEFAULT;
      this.start = card ? cfg.position : kept().base || "bottom-center";
      if (card) {
        if (kept().base !== cfg.position) keep({ base: cfg.position });
        this.startFold = cfg.collapsed;
        this.open = !keptFold("flo", cfg.collapsed);
      } else if (this.was === "card") {
        this.open = false; // auf einer anderen Seite wieder klein
      }
      this.was = this.mode;
      this.host.style.setProperty("--hs-w", `${cfg.width}px`);
      this.shell.set(cfg, !this.open, "", !card);
      this.place();
    }

    build() {
      const host = document.createElement("div");
      host.setAttribute("data-hsd-radio", "");
      const root = host.attachShadow({ mode: "open" });
      root.innerHTML = `<style>${SHELL_CSS}${RADIO_CSS}${FLOAT_CSS}</style><div class="hs"></div>`;
      this.host = host;
      document.body.appendChild(host);
      const box = root.querySelector(".hs");
      this.shell = new RadioShell(this.radio, box, {
        fold: (shut) => {
          this.open = !shut;
          if (this.mode === "card") keep({ flo: { v: shut, for: this.startFold } });
          this.paint();
        },
        stop: () => this.radio.stop(),
        resize: () => this.place(),
      });
      this.bind(box);
      if (typeof ResizeObserver === "function") new ResizeObserver(() => this.place()).observe(box);
      root.addEventListener("keydown", (event) => {
        if (event.key !== "Escape" || !this.open || event.defaultPrevented) return;
        event.stopPropagation();
        this.shell.opts.fold(true);
      });
    }

    /** Linker Rand des Inhalts - die Startstelle liegt neben der Seitenleiste. */
    edge() {
      try {
        const main = document.querySelector("home-assistant").shadowRoot.querySelector("home-assistant-main");
        const left = main.shadowRoot.querySelector("partial-panel-resolver").getBoundingClientRect().left;
        return left > 0 && left < window.innerWidth / 2 ? left : 0;
      } catch (err) {
        return 0;
      }
    }

    room() {
      const w = this.host.offsetWidth;
      const h = this.host.offsetHeight;
      const safe = parseFloat(window.getComputedStyle(this.host).marginBottom) || 0;
      const gap = Math.min(FLOAT_GAP, Math.max(0, (document.documentElement.clientWidth - w) / 2));
      return { w, h, gap, x: Math.max(0, document.documentElement.clientWidth - w - 2 * gap), y: Math.max(0, window.innerHeight - h - safe - 2 * FLOAT_GAP) };
    }

    place() {
      if (!this.host || this.drag) return;
      const room = this.room();
      const pos = kept().pos;
      const own = isObj(pos) && (this.mode === "mini" || pos.for === this.start) && Number.isFinite(pos.x) && Number.isFinite(pos.y);
      let x;
      let y;
      if (own) {
        x = room.gap + clamp(pos.x, 0, 1) * room.x;
        y = FLOAT_GAP + clamp(pos.y, 0, 1) * room.y;
      } else {
        const [v, h] = this.start.split("-");
        const left = this.edge();
        const wide = document.documentElement.clientWidth;
        x = h === "left" ? left + room.gap : h === "right" ? wide - room.w - room.gap : left + (wide - left - room.w) / 2;
        y = v === "top" ? 56 + FLOAT_GAP : FLOAT_GAP + room.y;
      }
      this.put(clamp(x, room.gap, room.gap + room.x), clamp(y, FLOAT_GAP, FLOAT_GAP + room.y));
    }

    put(x, y) {
      this.at = { x, y };
      this.host.style.left = `${Math.round(x)}px`;
      this.host.style.top = `${Math.round(y)}px`;
    }

    /** Mit Maus oder Finger an die gewuenschte Stelle ziehen. */
    bind(box) {
      let start = null;
      let moved = false;
      // Am Fenster lauschen: ein schneller Zug ist sofort neben dem Player
      const move = (event) => {
        if (!start || event.pointerId !== start.id) return;
        const dx = event.clientX - start.x;
        const dy = event.clientY - start.y;
        if (!this.drag) {
          if (Math.hypot(dx, dy) < 6) return;
          this.drag = true;
          moved = true;
          this.host.setAttribute("data-drag", "");
        }
        const room = this.room();
        this.put(clamp(start.at.x + dx, room.gap, room.gap + room.x), clamp(start.at.y + dy, FLOAT_GAP, FLOAT_GAP + room.y));
      };
      const end = (event) => {
        if (!start || event.pointerId !== start.id) return;
        start = null;
        ["pointermove", "pointerup", "pointercancel"].forEach((name) => window.removeEventListener(name, name === "pointermove" ? move : end, true));
        if (!this.drag) return;
        this.drag = false;
        this.host.removeAttribute("data-drag");
        const room = this.room();
        const part = (value, gap, free) => (free > 0 ? +clamp((value - gap) / free, 0, 1).toFixed(4) : 0.5);
        keep({ pos: { x: part(this.at.x, room.gap, room.x), y: part(this.at.y, FLOAT_GAP, room.y), for: this.start } });
        window.setTimeout(() => {
          moved = false;
        }, 80);
      };
      box.addEventListener("pointerdown", (event) => {
        moved = false;
        if (start || event.button || !event.isPrimary || !event.target.closest("[data-grip]")) return;
        start = { id: event.pointerId, x: event.clientX, y: event.clientY, at: this.at };
        ["pointermove", "pointerup", "pointercancel"].forEach((name) => window.addEventListener(name, name === "pointermove" ? move : end, true));
      });
      // Der Klick am Ende des Ziehens loest keine Taste aus
      box.addEventListener(
        "click",
        (event) => {
          if (!moved) return;
          moved = false;
          event.preventDefault();
          event.stopPropagation();
        },
        true
      );
    }
  }

  /* ------------------------------------------- Karte fuer Dashboards */

  const CARD_CSS = `
:host { display: block; height: 100%; }
:host([hidden]) { display: none; }
ha-card { position: relative; height: 100%; overflow: hidden; }
.hs[data-fold] { justify-content: center; }
.hs-body { overflow-y: auto; scrollbar-width: thin; }
`;

  class RadioCard extends HTMLElement {
    constructor() {
      super();
      // Home Assistant laesst die schwebende Karte damit auch unsichtbar im Dashboard
      this.connectedWhileHidden = true;
      this.cfg = CARD_DEFAULT;
      this.edit = false;
      this.attachShadow({ mode: "open" });
    }

    static getConfigElement() {
      return document.createElement(`${CARD_TAG}-editor`);
    }

    static getStubConfig() {
      return {};
    }

    setConfig(config) {
      this.cfg = cardConfig(config);
      this.local = null;
      this.sync();
    }

    set hass(hass) {
      const old = this._hass;
      this._hass = hass;
      const r = kit.radio;
      if (!old) this.sync();
      else if (r.target && hass && old.states[r.target] !== hass.states[r.target]) r.changed();
    }

    get hass() {
      return this._hass;
    }

    set preview(value) {
      if (this.edit === !!value) return;
      this.edit = !!value;
      this.local = null;
      this.sync();
    }

    get preview() {
      return this.edit;
    }

    set editMode(value) {
      this.preview = value;
    }

    get editMode() {
      return this.edit;
    }

    /** Als Widget auf dem Desktop schwebt schon das Widget. */
    get inWidget() {
      for (let node = this; node; node = node.parentNode || node.host) {
        if (node.classList && node.classList.contains("wg")) return true;
      }
      return false;
    }

    /** Schweben? In den Fenstern des Desktops steht die Karte an ihrem Platz. */
    wants() {
      const desk = kit.radio.desk;
      return this.cfg.floating && !this.edit && !(desk && desk.active) && !this.inWidget;
    }

    connectedCallback() {
      this.sync();
    }

    disconnectedCallback() {
      if (kit.float) kit.float.remove(this);
      if (this.watch) this.watch.disconnect();
      this.watch = null;
      if (this.member) kit.radio.part(this.member);
      this.member = null;
    }

    sync() {
      if (!this.isConnected || !kit.radio.hass) return;
      const float = this.wants();
      if (this.cfg.media_player) kit.radio.suggest(this.cfg.media_player);
      if (this.hidden !== float) {
        this.hidden = float;
        this.style.display = float ? "none" : "";
        this.dispatchEvent(new CustomEvent("card-visibility-changed", { detail: { value: !float }, bubbles: true, composed: true }));
      }
      this.floats = float;
      if (float) kit.float.add(this);
      else kit.float.remove(this);
      if (!this.member) {
        this.member = { paint: () => this.paint(), alive: () => this.isConnected && !!document.defaultView, visible: () => !this.floats };
        kit.radio.join(this.member);
      }
      if (!float) this.draw();
    }

    draw() {
      if (!this.shell) {
        this.shadowRoot.innerHTML = `<style>${SHELL_CSS}${RADIO_CSS}${CARD_CSS}</style><ha-card><div class="hs"></div></ha-card>`;
        this.shell = new RadioShell(kit.radio, this.shadowRoot.querySelector(".hs"), {
          fold: (shut) => {
            if (this.edit) this.local = shut;
            else keep({ fold: { v: shut, for: this.cfg.collapsed } });
            this.draw();
          },
          stop: () => kit.radio.stop(),
        });
      }
      if (!this.watch && typeof ResizeObserver === "function") {
        this.watch = new ResizeObserver(() => {
          const wide = this.offsetWidth;
          if (!wide) return;
          this.shell.body.toggleAttribute("data-narrow", wide < 300);
          this.shell.body.toggleAttribute("data-wide", wide >= 400);
        });
        this.watch.observe(this);
      }
      const shut = this.edit ? (this.local === null ? this.cfg.collapsed : this.local) : keptFold("fold", this.cfg.collapsed);
      this.shell.set(this.cfg, shut, this.edit && this.cfg.floating ? kit.radio.t.rd_floats : "", false);
    }

    paint() {
      if (this.wants() !== this.floats) this.sync();
      else if (!this.floats && this.shell) this.shell.paint();
    }

    getCardSize() {
      if (this.floats) return 0;
      return this.shell && this.shell.folded ? 1 : 6;
    }

    getGridOptions() {
      return { columns: 12, min_columns: 6, rows: "auto" };
    }
  }

  /* ------------------------------------------------------------ Editor */

  const EDITOR_TEXT = {
    de: {
      title: "Titel",
      floating: "Schwebend über dem Dashboard",
      floating_hint: "Der Player liegt über der Seite und lässt sich mit Maus oder Finger an jede Stelle ziehen. Im Bearbeitungsmodus steht er an seinem Platz im Dashboard.",
      position: "Startposition",
      width: "Breite",
      collapsed: "Eingeklappt starten",
      collapsed_hint: "Eingeklappt bleibt eine schmale Leiste mit Sender, Wiedergabe und nächstem Sender. Jeder Browser merkt sich, wie die Karte zuletzt war.",
      background: "Hintergrund",
      bg_station: "Farben des Senders",
      bg_theme: "Karte des Themes",
      tab: "Erste Liste bei der Senderwahl",
      tab_auto: "Automatisch",
      media_player: "Vorgabe für die Wiedergabe",
      media_player_hint: "Leer: dieser Browser. In der Karte lässt sich jederzeit etwas anderes wählen.",
      show_song: "Interpret und Titel",
      show_equalizer: "Equalizer",
      show_dial: "Senderskala",
      show_volume: "Lautstärke und Geräte",
      reset: "Zurück an die Startposition",
      reset_done: "Der Player liegt wieder an der Startposition",
      places: { "bottom-right": "Unten rechts", "bottom-center": "Unten Mitte", "bottom-left": "Unten links", "top-right": "Oben rechts", "top-center": "Oben Mitte", "top-left": "Oben links" },
    },
    en: {
      title: "Title",
      floating: "Floating above the dashboard",
      floating_hint: "The player lies above the page and can be dragged anywhere by mouse or touch. In edit mode it sits at its place in the dashboard.",
      position: "Start position",
      width: "Width",
      collapsed: "Start collapsed",
      collapsed_hint: "Collapsed, a slim bar with the station, play and next station remains. Every browser remembers how the card was last left.",
      background: "Background",
      bg_station: "Colours of the station",
      bg_theme: "Card of the theme",
      tab: "First list when choosing a station",
      tab_auto: "Automatic",
      media_player: "Default for playback",
      media_player_hint: "Empty: this browser. Something else can be chosen in the card at any time.",
      show_song: "Artist and title",
      show_equalizer: "Equalizer",
      show_dial: "Station dial",
      show_volume: "Volume and devices",
      reset: "Back to the start position",
      reset_done: "The player is back at its start position",
      places: { "bottom-right": "Bottom right", "bottom-center": "Bottom centre", "bottom-left": "Bottom left", "top-right": "Top right", "top-center": "Top centre", "top-left": "Top left" },
    },
  };

  class RadioCardEditor extends HTMLElement {
    setConfig(config) {
      this.raw = isObj(config) ? config : {};
      this.draw();
    }

    set hass(hass) {
      this._hass = hass;
      if (this.form) this.form.hass = hass;
      else this.draw();
    }

    async draw() {
      if (!this._hass || !this.raw) return;
      if (!this.form) {
        if (this.loading) return;
        this.loading = true;
        if (!window.customElements.get("ha-form") && typeof window.loadCardHelpers === "function") {
          try {
            const helpers = await window.loadCardHelpers();
            const one = await helpers.createCardElement({ type: "entities", entities: [] });
            await one.constructor.getConfigElement();
          } catch (err) {
            /* der Dialog laedt das Formular selbst */
          }
        }
        const t = this.t;
        this.form = document.createElement("ha-form");
        this.form.computeLabel = (one) => t[one.name] || one.name;
        this.form.computeHelper = (one) => t[`${one.name}_hint`] || "";
        this.form.addEventListener("value-changed", (event) => {
          event.stopPropagation();
          this.change(event.detail.value);
        });
        this.reset = document.createElement("button");
        this.reset.type = "button";
        this.reset.textContent = t.reset;
        this.reset.style.cssText = "margin-top:16px;padding:9px 16px;border:1px solid var(--divider-color);border-radius:18px;background:none;color:var(--primary-color);font:inherit;font-weight:500;cursor:pointer";
        this.reset.addEventListener("click", () => {
          keep({ pos: null });
          this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message: t.reset_done }, bubbles: true, composed: true }));
          this.draw();
        });
        this.append(this.form, this.reset);
      }
      const cfg = cardConfig(this.raw);
      this.form.hass = this._hass;
      this.form.schema = this.schema(cfg.floating);
      this.form.data = { ...cfg, tab: cfg.tab || "auto", media_player: cfg.media_player || undefined };
      this.reset.hidden = !cfg.floating || !kept().pos;
    }

    get t() {
      return String(this._hass.language || "en").toLowerCase().indexOf("de") === 0 ? EDITOR_TEXT.de : EDITOR_TEXT.en;
    }

    schema(floating) {
      const t = this.t;
      const list = (options) => ({ select: { mode: "dropdown", options } });
      const grid = (schema) => ({ type: "grid", name: "", schema });
      const flag = (name) => ({ name, selector: { boolean: {} } });
      return [
        { name: "title", selector: { text: {} } },
        flag("floating"),
        ...(floating ? [grid([{ name: "position", selector: list(CARD_PLACES.map((one) => ({ value: one, label: t.places[one] }))) }, { name: "width", selector: { number: { min: 260, max: 560, step: 10, mode: "box", unit_of_measurement: "px" } } }])] : []),
        flag("collapsed"),
        grid([
          { name: "background", selector: list([{ value: "station", label: t.bg_station }, { value: "theme", label: t.bg_theme }]) },
          { name: "tab", selector: list([{ value: "auto", label: t.tab_auto }].concat(RADIO_TABS.map(([id]) => ({ value: id, label: kit.radio.t[`rd_tab_${id}`] })))) },
        ]),
        { name: "media_player", selector: { entity: { filter: { domain: "media_player" } } } },
        grid([flag("show_song"), flag("show_equalizer"), flag("show_dial"), flag("show_volume")]),
      ];
    }

    /** Nur was von der Vorgabe abweicht, kommt ins Dashboard. */
    change(value) {
      const next = cardConfig({ ...value, tab: value.tab === "auto" ? "" : value.tab });
      const out = {};
      Object.keys(this.raw).forEach((key) => {
        if (!(key in CARD_DEFAULT)) out[key] = this.raw[key];
      });
      Object.keys(CARD_DEFAULT).forEach((key) => {
        if (next[key] !== CARD_DEFAULT[key]) out[key] = next[key];
      });
      // Beim Tippen nicht das Leerzeichen am Ende schlucken
      if (typeof value.title === "string" && value.title) out.title = value.title.slice(0, 80);
      this.raw = out;
      this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: out }, bubbles: true, composed: true }));
      this.draw();
    }
  }

  /* -------------------------------------------------------------- Start */

  // Eine Seite in einem Fenster des Desktops bedient den Player des Desktops
  const above = (() => {
    try {
      return window.frameElement && window.frameElement.hasAttribute("data-hsd-frame") ? window.parent.__haStyleHubRadio || null : null;
    } catch (err) {
      return null;
    }
  })();
  const kit = {
    version: VERSION,
    css: RADIO_CSS,
    radio: above ? above.radio : new RadioPlayer(),
    float: null,
    art: radioArt,
    View: RadioView,
  };
  window.__haStyleHubRadio = kit;
  const begin = () => {
    kit.float = new RadioFloat(kit.radio, !above);
    if (!window.customElements.get(CARD_TAG)) window.customElements.define(CARD_TAG, RadioCard);
    if (!window.customElements.get(`${CARD_TAG}-editor`)) window.customElements.define(`${CARD_TAG}-editor`, RadioCardEditor);
  };
  if (document.body) begin();
  else document.addEventListener("DOMContentLoaded", begin, { once: true });
  const german = String(navigator.language || "").toLowerCase().indexOf("de") === 0;
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: CARD_TAG,
    name: "HA-Style-Hub-Radio",
    description: german ? "Radio für das Dashboard: Sender aus dem Radio Browser, als Karte oder schwebend, einklappbar" : "Radio for the dashboard: stations from the Radio Browser, as a card or floating, collapsible",
    preview: true,
    documentationURL: "https://github.com/jayjojayson/HA-Style-Hub",
  });
  window.dispatchEvent(new CustomEvent("ha-style-hub-radio-ready"));
})();
