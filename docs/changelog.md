# Changelog

All changes of every version of **HA Style Hub** (until 1.1.6 the project was
called *Sidebar Hub*), newest first. A German version is in
[changelog_de.md](changelog_de.md).

Version numbers count up to `.9` and then move on to the next minor (1.2.9 →
1.3.0 → 1.3.1 → 1.3.2 → 1.3.3 → 1.3.4 → 1.3.5 → 1.3.6 → 1.3.7 →
1.3.8 → 1.3.9 → 1.4.0 → 1.4.1 → 1.4.2 → 1.4.3 → 1.4.4 → 1.4.5 →
1.4.6 → 1.4.7 → 1.4.8 → 1.4.9 → 1.5.0 → 1.5.1 → 1.5.2 → 1.5.3 → 1.5.4 → 1.5.5 → 1.5.6 → 1.5.7 → 1.5.8 → 1.5.9 → 1.6.0 → 1.6.1 → 1.6.2 → 1.6.3 → 1.6.4 → 1.6.5).

## 1.6.5

* **New: particles on your dashboards.** Animated particles between the
  background and the cards - above a colour, gradient, image or motion. Switched
  on under *Theme › Dashboard background*, separately for dark and
  light, with the same templates and settings as on the desktop. The particles
  are not part of the theme itself: HA Style Hub draws them while its theme is
  active, so they are missing in the YAML export.
* **Theme page: dashboard background at hand.** The group *Dashboard background*
  is now in the first overview. While it is open the preview keeps only the top
  cards, so color, image, motion and particles are visible right away.
* **New: particles on the desktop.** Animated particles above the background
  colour, the gradient or the background image - with five templates (*Network*,
  *Stars*, *Snow*, *Bubbles*, *Polygons*) and all settings: number, shape or own
  image, colours, size, opacity, outline, connecting lines, movement and the
  reaction to mouse and finger (*HA-Settings › Desktop › Particles*). They are
  based on [particles.js](https://github.com/VincentGarreau/particles.js) by
  Vincent Garreau (MIT license) - many thanks!
* **New: PixelFlop in the tools.** An image editor with layers, selections,
  text, shapes, filters, project files with all layers and export as PNG or JPG
  in a window of its own. Runs walled off in a sandbox and without the internet.
* **PixelFlop: simple 3D objects.** The switch *Image | 3D* opens an area with
  box, cylinder, sphere, dome, cone, pyramid, wedge, tube, ring and text. Move,
  rotate and scale with handles or exact numbers, join, cut out or intersect
  bodies, export as STL or turn the view into an image layer. The outline of an
  image layer becomes a body and STL files can be opened.
* **PixelFlop: five themes.** *Dark*, *Light*, *Lite*, *Lite Dark* and *Modern*
  as in the PixelFlop program - with the palette button or in the menu *View*.
* **PixelFlop: note on the Lite version.** The tool in HA Style Hub is a reduced
  version. The start and the menu *Help* point to the full program for macOS,
  Windows and Linux on [GitHub](https://github.com/jayjojayson/PixelFlop).
* **New: your own order in the start menu.** Drag programs to another place in
  their category - by mouse or with a long press by finger. The right-click menu
  offers *Order* with the way back to the default order.
* **Taskbar: names at once and a preview.** Pointing at a program shows its name
  immediately and a small picture of its window above it. A click brings the
  window to the front, the cross closes it. *Preview of the windows* switches
  the picture off.
* **New: cameras as widgets.** Right-click on the desktop › *Add widget* ›
  *Camera* lists every camera of Home Assistant (Reolink, ONVIF, generic …).
  The picture runs live in the player of Home Assistant - WebRTC, HLS or
  MJPEG, whatever the camera offers. A click opens the camera large in its own
  window; the right-click menu switches to a still every 10 seconds or to
  another camera. Collapsed widgets and minimised windows load no video.
* **New: YouTube in the tools.** Search for videos and watch them in a desktop
  window, with favourites and history per user; the link of a video, Short,
  playlist or channel works too. **Channels need no API key:** paste
  `youtube.com/@name` and the channel is remembered - the overview shows the
  newest videos of all your channels. Videos in the history can be removed one by
  one or all at once. The search uses the official interface of
  YouTube and needs a free API key once (the window shows the way, normally 100
  searches a day). The key stays on the server and is never sent to a browser.
  Only the official player is loaded, in a sandboxed frame of a foreign origin
  without access to Home Assistant; other websites cannot be opened.
* **New: Radio in the tools.** Opens the *Radio Browser* in the media browser
  of Home Assistant (when the integration is set up). **It plays on when the
  window is closed** or the desktop is left: a symbol next to the clock
  controls it, outside the desktop a small floating player. Can be
  switched off with *Radio plays on* under *HA-Settings › Desktop*.
* **New: Radio as a widget.** A player with a tuning dial for your favourites,
  the *Radio Browser* with search right inside the widget, volume, sleep timer
  and media keys. Plays in this browser or on a media player of Home
  Assistant. Colours follow the logo of the station.
* **New: the card HA-Style-Hub-Radio for dashboards.** The radio with tuning
  dial, search and favourites as a card with its own editor - inline or
  **floating above the page**, draggable by mouse or touch and collapsible to a
  slim bar. The editor sets start position, width, background, first list, media
  player and which parts are shown. Card, widget and floating player control the
  same radio.
* **Radio: the small player floats.** On pages without the card the player can
  be dragged anywhere and opens to the full player with a tap. The names in it
  are no longer selected as text.
* **Radio: artist and title.** Shown in card, widget, small player and in the
  media controls of the system when the station sends them. Home Assistant reads
  them from the stream, only from public addresses and only while you listen.
* **Radio: the bar with the lists scrolls.** Swipe it, drag it with the mouse or
  use the mouse wheel.
* **Right-click menus with submenus.** The menu of the desktop is short now:
  *Add widget*, *Tools* and *Windows* open next to the entry like in an
  operating system - so do the size of a widget, the folders and the symbol
  colour of a program. By mouse, touch or arrow keys. Tools can be started
  from there as well.
* **Explorer: more storage locations.** New are `share`, `ssl` (view and
  download only) and every folder you release in `configuration.yaml` with
  `allowlist_external_dirs` or further `media_dirs`. Locations that do not
  exist in an installation are no longer listed - on Home Assistant OS these
  are `/addons` and `/addon_configs`, which are not passed on to Home
  Assistant.
* **System monitor:** hiding the history now hides the bar of the storage as
  well.
* **New: Games in the tools of the desktop.** Twelve games - Tetris, Defender, Asteroids, Centipede, Pac-Man, Space
  Invaders, Snake, Mastermind, Minesweeper, Frogger, 2048 and the 3D shooter
  *SEKTOR NULL 3D* - in a window of
  their own: pick a game, *All games* goes back, the buttons on the right show
  it in full screen or start it again. Each game is a plain HTML file under `www/games` and runs
  walled off in a sandbox (no access to Home Assistant, no internet - the web
  font of Defender was removed). Messages of the games appear inside the game
  instead of as browser dialogs and *Restart* no longer asks. A click into
  the game brings its window to the front; keyboard keys go to the game.
* **Fix: windows asked to log in again.** Whoever logged in without *Keep me
  logged in* (for example on a work PC or over HTTPS from outside) only had
  the login in the memory of that one page. Every further window of the
  desktop starts Home Assistant anew in a frame - it found no login and showed
  the login page. The main window was not affected, which is why it only
  happened sometimes. Now the desktop lends the window the login: it stays in
  the browser storage only until the window has read it (usually a few
  hundred milliseconds), then it is removed again and the window does not
  write it back there. With *Keep me logged in* nothing changes.
* **Fix: long pages in a desktop window were cut off.** A dashboard that is
  higher than its window can now be scrolled to the end - with the mouse wheel,
  by touch or with the bar at the edge, header and background stay in place.
  Pages of Home Assistant that calculate with the height of the screen
  (history, activity, calendar, media, to-do lists, tools and large tables) now
  use the height of the window. A new tab of a dashboard starts at the top.
* **Fix: grey symbol for *Updates* on a fresh desktop.** Opened for the first
  time in a browser, the desktop showed a neutral symbol for *Updates* until
  the page was loaded again. Symbols and taskbar now follow as soon as the
  system pages are known.
* **Documentation:** a short clip in the readme shows the way to the desktop
  view and what it can do. And there is an animation video with its own song:
  *HA Style: Be creative, just one more pixel!* - to unfold at the top of the
  website and the readme.

## 1.6.4

* **New: desktop view of the Settings page.** Instead of the Settings page a
  desktop like on a PC - with a taskbar, a start menu, windows and widgets.
  Finally several windows open in Home Assistant at the same time - without
  jumping between browser tabs.
  Whether it appears is decided by each browser on its own: *Use the desktop
  view in this browser* on the new sub-page *HA-Settings › Desktop* (the
  Settings page leads there with the button *Set up the desktop*) or on the
  info page under *This device*. So the PC
  shows the desktop while phone and
  tablet keep the normal Settings page; below a window width of 900 px the
  normal page always stays. How the desktop looks is stored in Home Assistant
  and applies to every browser that uses it.
  * **Start button** with the Home Assistant logo. The start menu lists every
    page of the settings (with the names, icons and colours Home Assistant
    gives them), the pages under *System*, all dashboards and panels and the
    tools - with search and categories. *Recently used* lists the programs
    opened last (per browser; the six newest also on top of *All*). HA Style
    Hub has a coloured symbol and is also found under *More*. The right-click
    menu keeps the start menu open (pin, desktop, colour); only *Open* closes
    it. *Recently used* keeps the 12 newest programs, each once - the oldest
    drops out. Footer: user, *Customize desktop* (opens
    HA-Settings › Desktop), *Restart* and *Leave desktop*. Dark or light
    follows Home Assistant. With the taskbar centred the start menu opens in
    the middle of the desktop (like Windows 11), otherwise at the start
    button.
  * **Open windows are remembered.** Who leaves the desktop (start menu ›
    *Leave desktop*, another page in the sidebar or a reload) finds the same
    programs again on return - with size, position, maximised or docked state,
    the page they showed and their order. Stored per browser.
  * **Edit dashboards in a window.** The card editor of Home Assistant no
    longer throws you off the desktop: closing a dialog of Home Assistant
    (save, cancel, Esc) or a changed address of the same page keeps the
    window - only the sidebar of Home Assistant and the back button of the
    browser lead away from the desktop.
  * **Programs open in windows.** The first window shows the real page of
    Home Assistant - no reload. With *Several windows at the same time* (on
    by default) every further program opens in its own window next to it;
    each of those loads Home Assistant once more, so on weak devices (e.g. a
    Raspberry Pi as server or as display) it can be switched off - then a
    program replaces the page in the one window. Windows can be moved,
    resized from every edge, minimised, maximised (also by a double click on
    the title bar) and docked to the left or right half by dragging them to
    the edge.
  * **Right-click** (or a long press on touch) on a program: open, open in a
    new window, pin to the taskbar, put it on the desktop as a symbol or give
    its symbol a colour of its own (12 colours, back to the default at any
    time) - it then shows in that colour everywhere: start menu, taskbar,
    desktop and title bar. On
    the desktop itself: add a widget, *Show desktop*, *Close all windows*.
  * **Taskbar** at the bottom or at the top, programs on the left, centred or
    on the right, height 36 to 72 px, colour of its own or transparent. The
    right side (symbols, numbers, avatar and clock) grows with the height.
    Pinned programs show a mark while they are open; a click minimises or
    brings back their window. Their order is changed by drag and drop right
    in the taskbar.
  * **Symbols on the desktop** lie in a grid and can be moved by drag and
    drop; dropped on a taken place the two symbols swap. The places are
    stored in Home Assistant.
  * **Tools** in the start menu (category *Tools*), each in its own window and
    pinnable like any program:
    * *Calculator* - point before line, percent, plus/minus, keyboard input,
      decimal comma in German.
    * *Notes* - simple notes with search; the first line is the title. They
      are saved while typing, in their own storage file in Home Assistant
      (`.storage/ha_style_hub.notes`) and are the same in every browser.
    * *Screenshot* - takes a picture of the browser tab (optionally after 3,
      5 or 10 seconds and with the tool window hidden) and saves it as PNG in
      the local media folder under `ha-style-hub` (*Media › ha-style-hub*).
      The tool shows the last pictures, offers a download and opens the
      folder in the media browser. Browsers only allow screen capture over
      https or localhost; over plain http the tool says so.
    * *Draw* - a simple drawing program: pen, marker, eraser, line, arrow,
      rectangle and ellipse, ten colours plus one of your own, stroke width,
      undo/redo (also Ctrl+Z / Ctrl+Y) and *New* (undoable too). It paints on
      a white page or on an opened image - a screenshot, a drawing from
      *Media › ha-style-hub* or a picture from the computer - and saves the
      result as PNG in *Media › ha-style-hub* (`drawing-<date>.png`) or
      downloads it. Mouse, pen and finger; the eraser only removes strokes,
      never the image below. The drawing stays until the page is reloaded,
      even when the window is closed.
    * *Explorer* - a file manager in the style of the Windows 11 Explorer.
      It opens the configuration folder of Home Assistant; `media`, `addons`,
      `addon_configs` and hidden files and folders (names starting with a dot
      such as `.storage`) are switched on in the Explorer (gear) or under
      *HA-Settings › Desktop › Explorer* - stored in Home Assistant and
      checked by the server on every request. Command bar with *New* (folder
      or empty file), cut, copy, paste, rename, delete, upload, download,
      sort, view, properties and storage locations. Address bar with back,
      forward, up, refresh, clickable parts of the path (a click next to them
      turns them into a field for a path such as `/config/www`) and a search
      in the folder. On the left quick access (`www`, `custom_components`,
      `blueprints`, `themes`, `.storage` - only what exists) and the storage
      locations. Views: large icons, medium icons, tiles, list and details
      with sortable columns (name, date modified, type, size), folders always
      first; pictures up to 8 MB show a preview. The view and the last folder
      are remembered per browser.
      Selecting works like in Windows: click, Ctrl+click, Shift+click, drawing
      a frame, Ctrl+A; on touch a tap opens, the check mark on an entry
      selects and a long press opens the menu. Dragging with the mouse moves
      onto a folder, an entry on the left or a part of the path (Ctrl copies,
      into another storage location it always copies); files from the
      computer are dropped into the folder or onto a subfolder. If a name is
      taken the copy is named like in Windows `Name - Copy`. Keys: Ctrl+C/X/V,
      Del, F2, Enter, Backspace, Alt+←/→, F5 and the arrow keys. At the bottom
      the count, the selection with its size and the full path of the
      selection or the folder with a button to copy it; *Properties* shows
      type, location, size (for folders with their content) and date
      modified. Deleting is final (no recycle bin) and asks once more; the
      storage location itself cannot be deleted. Security: administrators only,
      only relative paths without `..`, symbolic links may not lead out of
      the storage location, files open through a short-lived signed address
      and are shown in the browser without scripts. The Explorer sees what
      Home Assistant itself sees: whether `/addons` and `/addon_configs` exist
      depends on the installation - if not, they are marked as not available.
      **Picture view:** a click on a picture (JPG, PNG, GIF, BMP, WebP, SVG
      …) opens it large over the desktop like a photo app - previous and next
      (arrows, buttons or swipe), zoom with the mouse wheel, buttons or two
      fingers, move by dragging, fit or actual size (double click), rotate,
      open in *Draw*, open in a new tab, download and delete (asks once more -
      then the next picture follows). The path and size are shown at the
      bottom; Esc closes.
      **File editor:** code files (YAML, JSON, HTML, JS, CSS, Python, text,
      logs, Markdown …) open in the *File editor* of Home Assistant (app
      `core_configurator`) in a window of the desktop - directly with the
      file loaded. Another file goes into the same window (the File editor
      asks itself if something is unsaved); closing the window with unsaved
      changes asks once more. The Explorer creates the ingress session for
      the window and keeps it alive. Is the app stopped the Explorer offers
      *Start and open*. It needs Home Assistant OS or Supervised with the app
      installed; without it - and for storage locations the app may not
      open (option `enforce_basepath`, `addons` is never visible to it) - the
      file is shown read-only in the same view. Right-click: *Open in File
      editor*, *View only* and *Open in a new tab*.
  * **Folders on the desktop.** Right-click on the desktop › *New folder*:
    a folder with name, icon (12 folder icons) and colour that holds programs
    and files. Programs are dragged onto the folder (it lights up) or put in
    with right-click › *Put into folder* - from the desktop, the start menu
    or the taskbar - and dragged out of the folder window back onto the
    desktop (to the spot) or into another folder. Files are uploaded with
    the button or by drag & drop from the computer onto the folder window or
    the folder on the desktop (up to 100 MB each); screenshots and drawings
    are moved in from *Media › ha-style-hub*. Images show a preview, a click
    opens a file (pictures, PDF, text, video and audio in a new tab, the rest
    is downloaded); deleting a file asks once more. The files live in the
    media folder under `ha-style-hub/folders/<id>/` and so also show up in the
    media browser. Deleting a folder (asks once more) puts its programs back
    on the desktop and its files back into *Media › ha-style-hub* - nothing is
    lost. Open folder windows come back like every other window.
  * **Next to the clock:** notifications, updates, repairs, processor,
    memory, the user and a strip that shows the desktop - each on request -
    plus up to four entities. A click on the clock opens a calendar.
  * **Widgets:** system monitor (processor, memory, storage), pending updates,
    repairs, entities of your choice and a clock. They are moved by their
    title bar; the position is stored in Home Assistant. Like the symbols
    they sit on a grid and never overlap: widgets stack in columns (aligned
    to each other and to the edge), while dragging a frame shows the future
    place and the other widgets make room. If a widget grows (more updates,
    a card loads) or is collapsed with the arrow in its title bar (only the
    title bar stays), the widgets below move along. All widgets share one size
    scale - *Small* 240, *Medium* 320, *Large* 420, *Extra large* 560 px - so
    *Medium* is equally wide everywhere; older widths are mapped onto it.
    The system monitor shows its history below processor and memory - it can
    be switched off per widget (right-click › *Show the history* or the
    checkbox in the panel).
  * **Cards from Home Assistant as widgets.** Right-click on the desktop ›
    *Add widget* › *Card from Home Assistant …* opens the card menu of Home
    Assistant - the same as in a dashboard with search, favourites and your
    own cards from HACS. The chosen card is set up in the card editor of Home
    Assistant (visual or as code) with a live preview, gets an optional title
    and one of four widths and lands on the desktop as a widget. The pencil
    in its title bar (or a right-click › *Edit card*) opens the editor again. The panel adds and edits cards
    the same way (*HA-Settings › Desktop › Widgets*). Your own cards load their
    dashboard resources on their own. Like in a dashboard each card sits in
    `hui-card`, so extensions such as UIX or card-mod apply their styles
    (`uix:` or `card_mod:` in the YAML) on the desktop and in the preview too
    - also with cards that redraw themselves completely (the style stays). A card may take up to 50 KB, all cards
    together 200 KB; the backend checks both.
  * **Background** of the desktop: one colour, two colours as a gradient
    (with its direction) or an image; on request the Home Assistant logo in
    the middle and the sidebar of Home Assistant next to the desktop.
  * In the panel: the new sub-page *HA-Settings › Desktop* with a preview,
    lists for the pinned programs, the desktop symbols and the widgets. The
    preview shows the widgets as arranged (collapsed, with or without history)
    and the window shows the page Devices & services with the values from the
    tab *Devices & services*.
  * The file of the desktop (`ha-style-hub-desktop.js`) is only loaded in a
    browser that has the desktop switched on. Backend: `settings.desktop_*`,
    new websocket command `ha_style_hub/desktop` (administrators only), with
    which the desktop stores pinned programs, symbols, their places and
    colours and widgets itself - without an entry in the history. For the tools:
    `ha_style_hub/notes`, `ha_style_hub/note_save`, `ha_style_hub/note_delete`,
    `ha_style_hub/screenshots` and the upload `/api/ha_style_hub/screenshot`
    (PNG only, administrators only).
* **Fix: system values of processor and memory.** The subscription of the
  values from Home Assistant could stay silent (e.g. after a new connection)
  while it still counted as active - monitor, header and desktop then only
  showed *Waiting for values* while the chart kept the last points. A watchdog
  now subscribes again when no value has come for 20 seconds or the
  subscription gets no answer.
* **Fix: setup on Home Assistant before 2026.5.** 1.5.6 to 1.6.3 used a
  function of Home Assistant that only exists since 2026.5, so the
  integration did not set up on older versions. It now asks in the older
  way there - the documented minimum 2025.3 applies again.
* **Texts:** no comma before "and" in the texts of the panel any more.
* *Diagnosis* also shows whether the desktop view is on in this browser and
  whether it is shown right now.

## 1.6.3

* **Fix: collapsed sidebar from Home Assistant 2026.12.** The icons stuck to
  the left edge instead of sitting in the middle. Home Assistant 2026.12
  changed how the entries are built: the text now sits in a link of its own
  (part `control`) that fills the rest of the row - even when the text is
  hidden while collapsed. HA Style Hub now makes this link zero wide without
  text; the whole area of the entry stays clickable. The same in the tile
  look (sidebar and menu of the Settings page): there the link pushed the
  icon to the top edge. Older versions of Home Assistant look as before.

## 1.6.2

* **Header: style of the selected tab.** In *Tabs* the new buttons *Selected
  tab* choose between *Line* (Home Assistant), *Pill*, *Outlined* and *Text
  only*. Pill and outlined lie on the part `base` of the tab and take the
  colour of the line under the selected tab (otherwise the text colour of the
  header); the line itself becomes transparent and the bar keeps its height.
  The preview shows the style. Backend `header.tab_style`.
* **Theme: shapes with one click.** At the top of *Cards*: *Shape of cards and
  controls* (soft, round, crisp, square) sets `--ha-card-border-radius` and the
  steps `--ha-border-radius-sm` to `-6xl`, *Buttons, chips and badges* (pill,
  soft, crisp) sets `--ha-border-radius-pill` - in both modes, the current
  shape highlighted, Ctrl Z takes it back. Large buttons for mouse and touch.
* **Theme: floating frame around the app.** In *Dashboard background*: on screens from
  1024 px Home Assistant moves in from the window edge and sits in a frame
  with round corners. The safe margins of Home Assistant
  (`--app-safe-area-inset-*`) grow by the distance, so header, sidebar, pages
  and dialogs move in by themselves; a fixed area that lets clicks through
  paints the opening, a thin line and the area around it. Distance, corners,
  colour and line per mode (sliders and colour fields), active while the theme
  is in use. With a hidden sidebar the view also moves in on the left.
* **Theme template "Paper".** Page and cards in one colour, the cards closed
  by a clear edge (at least 3 : 1 against the page) - for e-paper and calm wall
  panels.
* **Theme template "myOwn".** The author's own theme as the last template:
  dark blue grey with golden accents, translucent cards with a line at the
  bottom and on the left plus a large lower right corner, own colours for
  switches, sliders, tables and the energy dashboard. It fills the fields
  exactly as importing its theme file would. Twelve templates now.
* **Info: This device.** *Enlarge dashboards* (80 to 160 %), *No bouncing when
  scrolling past the end* and *No text selection by long press* - kept in the
  browser (`localStorage`), applied at once without saving.
* **Info: Diagnosis.** *Show* and *Copy* list the version in the browser and on
  the server, the Home Assistant version, page and width, sidebar (found,
  structure, entries), header, theme in use, this device and other tools that
  change the sidebar or the header (Browser Mod, card-mod, custom-sidebar,
  kiosk-mode). If the two versions differ a note explains the cache. The
  header only exists on dashboards - on the panel page the report says so and
  names the dashboard where it was found last, plus *hidden* and position.
* **Change the address of a link.** Links no longer have to be created anew
  when their target changes (forum request). A sidebar link has *Address* in
  its entry; the links of a popup, of the header, of the drop-down menu and of
  the favourites bar show their address too. Each has the page list of the
  dialog *Group, Link, Popup* plus a field for an own path or web address
  (takes effect when leaving the field or pressing Enter). Both come last:
  in the header, menu and favourites as the last line of a link below name,
  icon and colour, in a sidebar entry after name, icon and the colour tiles.
  Colours, group, users and position stay; a name or icon set by hand stays,
  automatic ones follow the new page. Invalid or duplicate addresses are
  refused (header and favourites: pages of Home Assistant only).
* **Pick icons instead of typing them.** Every icon field offers a selection
  now - so nobody has to know names like `mdi:star`. Home Assistant's icon
  picker is now also loaded through Home Assistant's icon selector when the
  first way does not bring it along. It now also sits at the links of a popup
  and at the icon of the header menu. If it still cannot be loaded, a click
  into an icon field opens an own list: common icons as tiles, a click or tap
  takes one over, typing searches all icons Home Assistant brings along
  (names and keywords, in English), *Default* empties the field. Arrow keys,
  Enter and Escape work too. Typing `mdi:…` by hand still works.
* **Security: background images no longer public.** Up to 1.6.1 uploaded
  dashboard images lived in `<config>/www/ha_style_hub/` - and Home Assistant
  serves everything below `www` at `/local/` without any login (the Spook
  repair "files anyone can download" points at it). Now they are stored in
  `<config>/ha_style_hub_media/` and handed out only to logged in users at
  `/api/ha_style_hub/media/<name>`; the old public path is gone. The theme
  carries a variable per image instead of an address, the frontend module
  loads the picture with the login of the user and fills it. Existing images
  move out of `www/ha_style_hub` automatically at the next start (the folder is
  removed when nothing else is in it); saved settings stay valid.
* **Info page rebuilt.** The page opens with a cog instead of the info icon
  (*Settings & info*). The welcome text spans the full width and folds away
  with a click on its title - the browser remembers it. Below it the cards
  stand in up to three columns (one on narrow screens). New card **Basic
  settings** with *HA Style Hub active*, *Do not change the sidebar*, *Hide the
  sidebar completely* and *Hide the header completely* - the same switches as
  on the pages Sidebar and Header, both stay in step. Debug output and hiding
  the hints are gathered in the card *This panel*.

## 1.6.1

* **Theme import: keep references instead of resolving them.** New tick in
  the import dialog of the theme page. Off (as in 1.6.0): a field that uses an
  own variable (`var(--my-accent-color)`) gets its value from the file. On: the
  field keeps `var(--my-…)` and follows the variable under *Own variables* -
  change it once there and every field that uses it changes too; the colour
  boxes still show the resolved colour. The dialog remembers the choice in
  this browser (`localStorage`, only a convenience). Wish from the forum.
* **Theme: calendar card in the preview.** New card *Calendar* in the theme
  preview (three weeks around today, *Today* button, view switch) with
  clickable parts plus a new group *Calendar* with nine variables:
  `wa-color-brand-fill-loud`, `-on-loud`, `-fill-normal`, `-on-normal`,
  `-border-normal`, `-fill-quiet`, `-on-quiet`, `-border-loud` and
  `-border-quiet`. Home Assistant sets them on `<html>` from the design tokens
  (`wa.globals.ts`) and draws `ha-button` from them - the view switch of the
  calendar uses *accent* (loud) for the active view and *filled* (normal) for
  the others. They apply to all such buttons. Today circle (`primary-color`,
  `text-primary-color`), grid (`divider-color`) and text come from fields that
  already exist; the preview leads there. Not themeable: the `--fc-classic-*`
  variables (declared on the host of `ha-full-calendar`) and event colors
  (from the calendar entity).
* **Header: drop-down menu.** New group *Drop-down menu* on the header page.
  Switched on, a button sits on the far right of the header (after Home
  Assistant's buttons; icon selectable, default `mdi:menu`). A click opens a
  list below it - above it when the header sits at the bottom - with entries
  of your own: pages of Home Assistant, your own paths and web addresses
  (these open in a new tab), each with name, icon and colour. Groups put a
  title between the entries. The entries are added with the same dialog as in
  the sidebar (*Group* or *Link*) and sorted with the arrows; at most 24.
  Ctrl or middle click opens a link in a new tab; the current page is
  highlighted. The menu closes on a click next to it, with Esc and on a page
  change; the arrow keys move through the entries. Links into the settings
  are only shown to administrators, a group without visible links is left
  out and without any link there is no button. The preview shows the menu
  opened as long as its group is selected. Backend `header.menu`,
  `header.menu_icon` and `header.menu_links`.
* **Theme: two-coloured card border.** In *Card design* the new switch
  *Two-coloured border* gives the card border a second colour: colour 1 is
  the field *Border color*, colour 2 goes to the right and bottom side, to the
  left and right side or to the bottom only. Home Assistant puts
  `--ha-card-border-color` into `border-color`, where up to four colours are
  valid - so the theme gets e.g. `#00e5ff #ff9800 #ff9800 #00e5ff` and every
  card built on `ha-card` follows. Together with *Set each corner separately*
  this gives cards rounded only at the top left and the bottom right. An
  imported theme with such a value is split back into the fields. The
  binding of Bubble Card writes `--bubble-border` (a shorthand with one width
  and one colour) as a valid value now: colour 1 and, with a border per side,
  the widest side - before, a border per side made it invalid. A gradient
  fill for sliders was checked as well: the sliders of Home Assistant, Bubble
  Card and Mushroom paint their fill with `background-color`, a theme cannot
  put a gradient there - so it is not offered.
* **Theme preview: controls next to the calendar.** The card *Controls* now
  sits in the free column right of the calendar instead of a row of its own
  across the full width. With two columns (narrow window) both still take
  the full width.

## 1.6.0

* **Own variables in the theme.** New last group *Own variables* on the theme
  page: variables of your own as name and value, per mode (e.g.
  `my-accent-color: rgba(97, 175, 255, 1)`). They become part of the theme
  (backend `theme.custom`, registered by `theme.py` next to the fields - a
  field always wins) and of the YAML export, so `var(--name)` works in the
  fields and in cards. Names: letters, digits, `-` and `_` (up to 64), no name
  that has a field of its own, no `rgb-*` or primary scale; values up to 300
  characters without `; { } < > \`; up to 200 per mode. Wrong, known or double
  names are pointed out under the row. Copying a mode and clearing it include
  the list. Wish from the forum.
* **Theme import resolves own variables.** Variables of the file without a
  field are no longer left behind but go to *Own variables*. In the fields,
  `var(--my-…)` is replaced by the value from the file - also through chains
  (`var(--a)` → `var(--b)` → value), with a fallback (`var(--x, red)`) and per
  mode. Variables of Home Assistant itself (`var(--primary-color)`) stay as
  they are, only their fallback is resolved. A file with only own variables is
  accepted; the message counts them.
* **Colour boxes show more colours.** The small colour box next to a field now
  also shows `rgb()`/`rgba()`, `#rgb` and `#rrggbbaa` (without alpha) instead of
  grey; next to a theme field with `var(--…)` it shows the colour of the own
  variable.
* **Groups in the collapsed sidebar.** New option *Show groups in the collapsed
  sidebar too* (`layout.groups_collapsed`, *Layout › Behaviour*, off by
  default). Collapsed, a group then stays as a slim row: its icon (a line
  without an icon) and the small arrow, no text. A click folds or opens it like
  in the expanded sidebar - folded entries are then also hidden collapsed. The
  preview *Collapsed* shows it. Wish from the forum.
* **Theme: scales for alerts.** From *Error*, *Warning* and *Success*
  (`error-color`, `warning-color`, `success-color`) the theme now also works
  out `--ha-color-red-*`, `--ha-color-orange-*` and `--ha-color-green-*`
  (05 to 95), from which Home Assistant takes fills, borders and text for
  danger, warning and success. Step 50 is the own color; the other steps keep
  the hand made lightness and chroma of Home Assistant's scale
  (`core.globals.ts`) and take hue, chroma and - towards the middle - lightness
  of the own color; out of sRGB they lose chroma. With Home Assistant's own
  red the result is exactly its scale. Same calculation in `theme.py` and the
  panel; chips under the three fields.
* **Theme: bind Bubble Card and Mushroom.** New group *Bubble Card and
  Mushroom* with two switches (`theme.bind_bubble`, `theme.bind_mushroom`).
  They add `--bubble-*` and `--mush-*` variables that only point to Home
  Assistant variables (e.g. `bubble-accent-color: var(--primary-color)`,
  `mush-rgb-danger: var(--rgb-error-color)`, `mush-card-primary-font-size:
  var(--ha-font-size-m)`), read from the sources of both cards. Fields and own
  variables win.
* **Theme: six new templates.** Nord, Solarized, Catppuccin (Mocha / Latte),
  Gruvbox, Dracula and OLED, each for dark and light and with error, warning,
  success and info colors - ten templates in total.
* **Theme: two sliders in *Card design*.** *Card transparency* (0 to 80 %)
  writes the alpha of `--ha-card-background` (the base color comes from the
  field, `card-background-color` or Home Assistant; locked for a gradient).
  *Text size* (80 to 130 %) writes `--ha-font-size-scale` (100 % = empty).
  Per mode, fields and sliders follow each other.
* **Animated dashboard backgrounds.** Under *Dashboard background* the new
  *Motion*: drifting colour patches (two layers in colour 1 and 2, empty =
  primary and accent colour), wandering gradient or image, slow colour change
  (between up to three colours on its own layer; one colour breathes, no
  colour turns the hue) - slow, normal or fast, per mode (`dash_motion`,
  `dash_motion_speed`, `dash_motion_color1` to `3`). Movements are wide and
  quick enough to be seen in the preview as well (patches 16/21 s, colour
  change 9 s per colour, gradient 18 s at normal speed). The injector writes it as its own stylesheet onto
  `<hui-view-background>` in the shadow root of `hui-root` - only while the
  browser uses this theme, again after a change of mode or theme (observer on
  `<html>`) and only with `prefers-reduced-motion: no-preference`. Not part of
  the YAML export. The theme preview shows it.
* **Replace the own background of dashboards.** New tick under *Dashboard
  background* (`dash_override`, per mode): Home Assistant puts the background
  of a dashboard or view (`--view-background`) before the theme. Ticked, the
  injector resets it on `<hui-view-background>` so the background of the theme
  shows on every dashboard.
* **Groups: indent entries and space below.** Two new fields at a group
  (`indent` 0 to 80 px, `space_below` 0 to 40 px): the entries assigned to the
  group move to the right (`margin-inline-start`), the group gets room below
  it before its first entry (`margin-bottom`). Both only in the expanded
  sidebar and in the preview. Wish from the forum.
* **Leave the sidebar as it is.** New switch on the sidebar page above
  *Hide the sidebar completely (kiosk mode)* (`layout.sidebar_off`): HA Style
  Hub then takes everything back on the sidebar (order, look, groups, links,
  popups, info lines, names, icons) and leaves it to Home Assistant; header,
  theme and HA-Settings keep working, kiosk mode still hides it. The sidebar
  settings stay saved. Wish from the forum.

## 1.5.9

* **Assign entries to a heading without dragging**
  ([#2](https://github.com/jayjojayson/HA-Style-Hub/issues/2)). Every entry
  (not headings) gets the field *Group* under *Entries*: a list of all
  groups (headings) plus *– none –*. Choosing a heading sets `parent` and moves the entry
  to the end of that group (directly below the heading if the group is empty);
  *– none –* clears `parent` and puts the entry behind the end of its former
  group, so it never stands inside a group it no longer belongs to. Like every
  change it is unsaved and one step for `Ctrl Z`. Dragging to the right in the
  list still works as before.
* **Preview: dropping onto a heading files the entry into its group.** Until
  now an entry dropped in the preview only joined a group when it was dropped
  onto an entry that already belonged to one - so the first entry of a group
  could not be assigned there. Dropped onto a heading it now lands directly
  below it with `parent` set.
* **Empty headings also without assigned entries.** Since 1.5.8 a heading
  disappears for a user when all of its entries are gone. That only looked at
  entries assigned with `parent`, so a heading whose entries simply stood below
  it stayed visible. Now, if no entry is assigned to a heading, the entries that
  stand below it in the order up to the next heading count (Settings,
  Notifications and the user entry only while they are in the grid). Injector
  and preview use the same rule. Assigned entries still take precedence.
* **Delete theme.** New button *Delete theme* below the theme switch. After a
  confirmation it clears both modes, puts the name back to the default and
  switches `enabled` and `set_default` off - unsaved, so *Discard* brings it
  back. When you save, the backend removes the theme from Home Assistant as
  before. New: if it was Home Assistant's default theme
  (`hass.data["frontend_default_theme"]`), `frontend.set_theme` sets the
  default back to `default`. This happens only when the theme is switched off
  or deleted and saved, never when the integration is unloaded. The hint of
  *Register the theme in Home Assistant* now also says that switching it off
  keeps the values.

* **List view with Home Assistant 2026.11.** Since 2026.11 the integration card
  has a new structure: logo, name and count sit in an `ha-row-item` inside the
  link, the separate header (`ha-integration-card-header`) and footer
  (`ha-integration-card-footer`) are gone. The injector only styled cards whose
  structure it knew, so with 2026.11 only the columns took effect while row
  height, border, background, corners, shadow and hover were left out. The card
  is now recognised by `.ripple-anchor > ha-row-item` as well and gets the same
  look as before: one line with name on the left and count on the right (via
  `::part(content)`), no padding above and below, the logo sized to the row
  height and the icons in front of the count. Cards of 2026.9 and 2026.10 keep
  their rules.

* **Info lines under the entries.** Every sidebar entry except headings gets
  the field *Info line (template)* (`items.<key>.info`, at most 500 characters).
  The injector subscribes to `render_template` for each entry with a template
  (one subscription per entry, `report_errors: false`; the command is open to
  every user, not only admins) and writes the result as plain text into a
  `<span class="sh-info" slot="supporting-text">` inside the entry - the
  second line Home Assistant's `ha-list-item-button` provides under the
  headline; the entry is re-rendered once so that the slot appears. Each change
  of a state used in the template updates the line. An empty result removes
  the line; with the sidebar collapsed it is hidden. Changed or removed
  templates end their subscription, switching HA Style Hub off removes all
  lines and subscriptions. Colour and size of all info lines: *Appearance ›
  Text and icons* (`appearance.info_color`, `appearance.info_size`; empty / 0 = secondary
  text colour, 11 px). In the panel the inspector shows the result or the
  template error live (`report_errors: true`), the preview shows the lines;
  its subscriptions end when the panel is closed. Backend: `info` in
  `DEFAULT_ITEM` (popups inherit it), stripped and limited to
  `INFO_TEMPLATE_MAX`.

* **Info line as a selection.** Instead of a bare template field the
  inspector offers the selection *Info line*: none, *State of an entity*, *Two
  entities*, *CPU and RAM (System Monitor)*, *Time since … (e.g. last backup)*,
  *Active automations*, *Available updates*, *Lights on*, *People at home* and
  *Custom template*. The choices that need entities show one or two entity
  fields with suggestions from the states (entity ID and name; *Time since*
  lists only sensors with `device_class: timestamp`). *CPU and RAM* looks up
  the System Monitor sensors by platform and translation key
  (`processor_use`, `memory_use_percent`) and falls back to the entity ID;
  *Time since* is prefilled with `sensor.backup_last_successful_automatic_backup`
  when it exists. The panel builds the template from the choice (numbers via
  `states(…, with_unit=True)`, other states via `state_translated`, times via
  `as_timestamp` and `now()`, counts via `states.<domain> | selectattr`) and
  stores it in `info` as before - the injector is unchanged. Words such as
  *active* follow the panel language at the time of choosing. *Custom template*
  opens the code field and keeps the template of the choice before as a
  starting point. New item fields `info_type`, `info_entity`, `info_entity2`;
  the backend only accepts the known types (`INFO_TYPES`) and entity IDs of
  the form `domain.object_id`. Entries with a template but without a type are
  shown as *Custom template*.

* **Checkbox *Hide in the sidebar* removed from the entry.** The eye next to
  the name in the list does the same; the field `hidden` stays unchanged.

* **Font size and icon size for groups.** Next to height, border and radius a
  group now has the fields *Font size (px)* and *Icon size (px)*. 0 keeps the
  standard (11 px text, 16 px icon); otherwise 8 to 40 px for the text and 8 to
  48 px for the icon. Injector: `font-size` on the heading row and
  `--mdc-icon-size` on its icon; the preview follows live. New fields
  `font_size` and `icon_size` in `DEFAULT_HEADING`, clamped by the backend.
  The icon of a group is now a box of exactly its size centred in the row
  (`display: flex`, `line-height: 0`) in the sidebar and in the preview - before,
  Home Assistant lined it up with the baseline of the text and depending on the
  font it sat a pixel or two too low in the preview.

* **"Section heading" is now called "Group".** A heading bundles the entries
  below it into a group, so the panel calls it that throughout: the button
  *Group, link, popup*, the section *Group* in the add dialog (*Add a group*),
  the field *Group* at the entry (before *Group (heading)*), *Group · n* in the
  list and the hints. Only the wording changes - keys (`heading:…`), settings
  and the sidebar stay as they are. README and docs page follow the new name.

## 1.5.8

* **Hide entries for single users** ([#1](https://github.com/jayjojayson/HA-Style-Hub/issues/1)).
  Every entry of the sidebar - pages of Home Assistant, section headings,
  links and popups - gets the block *Visible for* under *Entries*: one
  checkbox per user of Home Assistant (`config/auth/list`, without system
  users; owner first, then by name, your own marked *you*). An unticked user
  goes into the new key `items.<key>.hide_for` (list of user ids, empty = for
  everyone, so users added later see the entry). The injector treats the entry
  as hidden for exactly these users - the same rule as the eye, so it works for
  every kind of entry without special cases. Until Home Assistant knows the
  user, entries with `hide_for` stay hidden and the sidebar is checked again
  shortly after (at most 20 times every 0.5 s).
  * **Empty headings disappear.** A section heading whose entries (`parent`)
    are all gone for the current user - hidden by the eye or by `hide_for`,
    hidden by the user in Home Assistant's own sidebar editor (Home Assistant
    does not draw them), or not available (e.g. a popup without content) -
    is hidden as well. A heading without assigned entries stays as it is.
  * Panel: the list shows *hidden for n*; the preview of the sidebar shows it
    as the signed-in user sees it, including the empty headings. If the list
    of users cannot be loaded, the block says so instead of showing fields.
  * Backend: `hide_for` in `DEFAULT_ITEM` / `DEFAULT_HEADING` (popups inherit
    it), `_clean_user_ids` keeps only ids of `[A-Za-z0-9_-]{1,64}` without
    duplicates, at most 100 (`HIDE_FOR_MAX`) - the same rule as `cleanUserIds`
    in the injector and the panel. Older configurations stay valid (empty
    list).
  * Hiding is a matter of the look, not a permission: pages stay reachable by
    their address, as with the eye.
* **Settings, Notifications and the user entry can simply be moved.** Home
  Assistant pins these three to the bottom of the sidebar; they could only be
  sorted with *Move Settings, Notifications and the user entry into the grid*
  (`layout.merge_fixed`), which was easy to miss - moving them without it had
  no effect. Now moving one of them (arrows, dragging in the list or in the
  preview) switches the option on by itself, unsaved like every change, with a
  message; *Discard* or `Ctrl Z` takes both back in one step. While the option
  is off, the inspector of the three entries explains this and offers the
  button *Make it movable*. They remain Home Assistant's own entries, so the
  badges for repairs, updates and notifications stay - unlike a link to
  `/config`.

* **Templates for the sidebar.** A *Templates* button on *Layout* and
  *Appearance* opens four finished looks, like on the Theme and Header pages:
  *Rows · Calm*, *Rows · Bold*, *Tiles · Calm* (2 columns) and *Tiles · Bold*
  (3 columns, border, gradient). A template resets the grid keys
  (`columns`, `columns_collapsed`, `item_style`, `gap`, `tile_gap`,
  `tile_height(_collapsed)`, `row_height(_collapsed)`, `width`) and the
  appearance to the defaults and puts its own values on top. All colours are
  theme variables (`var(--primary-color)`, `color-mix(...)` with
  `--primary-text-color`, `--sidebar-background-color`, `--text-primary-color`),
  so the templates follow the active theme in light and dark. Kept: title and
  its colour, hiding title / toggle / labels, own CSS, the notification drawer,
  the font family, *Layout › Behaviour*, the collapsed width and everything on
  single entries. Unsaved like every change, one step for `Ctrl Z`; the dialog
  marks the matching template.
* **Preview of the active entry.** The preview now uses the same order as the
  injector for the page that is open: own *active entry* background and text
  colour (Appearance) first, otherwise the entry's own background under Home
  Assistant's light tint and its own text colour; an own icon colour of the
  entry always wins. On *Entries* the entry being edited is never drawn as the
  active page, so its own colours are always visible there.
* **Fold headings in the preview.** The arrow of a heading with *Can be
  collapsed* folds and unfolds its entries in the preview (only while the
  sidebar is expanded, like in Home Assistant). It is only a preview state -
  nothing is saved and the selection does not change.
* **Headings are always centred vertically.** Without an own height a heading
  had 14 px space above and 4 px below the text, so with a background or a
  border the text sat low; now it is 9 px on both sides (injector and
  preview). With an own height the text was and is centred.
* **Add dialog easier to read.** The three parts *Section heading*, *Link* and
  *Popup link* get their own colour with a small bar in front, and a line now
  separates *Section heading* from *Link* as well. The button *Heading, link,
  popup* above the list is lightly tinted in the accent colour so it is not
  overlooked.
* **HA-Settings: gap between the menu entries.** New field *Gap between the
  menu entries (px)* under the columns of the Settings page, key
  `settings.menu_gap` (0-40, 0 = like Home Assistant). The injector puts it on
  `ha-list-nav::part(base)` of the menu lists (one column: flex column with
  `gap`; with columns: `gap` of the grid in both directions, and the gaps are
  taken off the column width - otherwise two columns plus the gap no longer
  fit in one row and `auto-fill` falls back to a single column), also on
  *Settings › System*. The preview shows it.

## 1.5.7

* **Web links in the sidebar and in popups.** A link of the sidebar and a
  tile of a popup can now point to any website, not only to a page of Home
  Assistant. The key of the entry is `link:https://example.com/path`
  (popup tiles: `links[].path`). Only `http://` and `https://` addresses of up
  to 500 characters without spaces, quotes or `<>` are accepted
  (`EXTERNAL_URL` / `EXTERNAL_URL_MAX` in the injector and the panel,
  `_EXTERNAL_URL` / `EXTERNAL_URL_MAX` in `store.py` - the same rule in all
  three places, so `javascript:` and similar never get through). The
  *Header* links and the *Favourites* bar stay inside Home Assistant and still
  take paths only.
  * Dialog: the field is now *Own path or web address*. A full address of this
    Home Assistant is still reduced to its path; any other address stays a
    web link. In the dialogs of the header and the favourites a foreign
    address is answered with a hint instead of being added.
  * Sidebar: the entry opens the address in a **new tab**
    (`window.open(..., "_blank", "noopener,noreferrer")`, also for the middle
    mouse button and Enter) and never changes the page of Home Assistant. It
    is a real `<a>` with `target="_blank"` and `rel="noopener noreferrer"`, so
    the right-click menu of the browser works. Until you rename it, it shows
    the host name without `www.` and the icon `mdi:open-in-new`; it is never
    marked as the current page.
  * Popup: the tile of a web address behaves the same way (new tab, host name,
    *open in new* icon); the editor, its placeholders and the preview of the
    popup know the new kind, the list of entries shows *Web link*.
* **Website in a popup.** Besides *Links* and *Card (YAML)* a popup has a
  third content, *Website*: it shows the page of a web address right inside
  Home Assistant, like a small browser (`content: "web"` and the new field
  `url` of the popup; the same address rule as for web links). In the add
  dialog and at the entry the content is chosen with *Content of the window*;
  links and card stay stored, so switching back loses nothing.
  * Window: 900 px wide by default; without a fixed height the page gets
    70 % of the screen (at most 640 px). The header carries an *Open in a new
    tab* button; a note under the page tells that some websites forbid
    embedding.
  * The page runs in a sandboxed `<iframe>` (scripts, same origin, forms,
    popups and downloads allowed - top-level navigation is not;
    `referrerpolicy="no-referrer"`), so it cannot redirect Home Assistant's own
    page.
  * The panel warns when Home Assistant runs on `https` and the address is
    `http://` (mixed content is blocked by the browser) and shows a
    placeholder in the preview of the popup.
  * Backend: `POPUP_CONTENTS = ("links", "card", "web")`, `DEFAULT_POPUP["url"]`
    and `_clean_popup_card` (an invalid `url` is cleared, an old configuration
    without `url` stays valid).
  * Limits: whether a page may be embedded is decided by the website
    (`X-Frame-Options`, `frame-ancestors`); many stay blank, for those a web
    link or a popup with links opens them in a new tab. Pages of your own
    network often work when they allow it (e.g. Grafana `allow_embedding`).
* **Hints in the field columns are open by default and can be folded one by
  one.** The explanations in the right column of *Sidebar*, *Theme*, *Header*
  and *HA-Settings* (`.hint`, `.field-hint`, `.ps-hint`, `.fields-note` and the
  small text under checkboxes) are shown, each with a small info icon. A click
  on the icon folds that hint away, another click opens it again. The browser
  remembers which hints were closed (`localStorage`,
  `ha-style-hub-hints-closed`, a list of at most 300 keys built from the first
  100 characters of the text), so everyone decides which ones stay open. One
  observer on the panel dresses every hint, also the ones that are rebuilt
  later (the inspector of an entry, the lists of the header, ...), so no field
  had to be touched and no configuration key changed. Notes that report a state
  of the page (`data-show-when`, `data-hide-when`, `.hidden-note`,
  `.shadow-note`) and the hints of dialogs and of the Info page are not
  touched.
* **Switch *Hide all hints in the settings columns*.** New checkbox on the
  Info page: it hides the hints of all four columns including their info
  icons (`[data-hints="off"]` on the panel). Like the accordion it is a
  matter of the browser: stored in `localStorage` (`ha-style-hub-hints`), not
  in the configuration, so it neither changes the counter of unsaved changes
  nor the history. The individually closed hints stay remembered.
* **Shadow of the rows (Devices & services).** New field *Shadow of the rows*
  on HA-Settings › Devices & services, in the group now called *Border, shadow
  and corners of the rows*, with the shadow designer of the theme page under
  it (without the small preview box of the theme page - the big preview on
  the left shows the shadow anyway). Key `settings.list_shadow` (`""` = the card shadow of the theme, `none` =
  no shadow, or any `box-shadow`). The injector puts it on the `ha-card` of
  the integration rows and of the Apps list (also while hovering) and on
  `.config-entry-wrapper` on the page of an integration - not on the inner box
  of the devices, so it never lies twice. `store.py` keeps only a text of up to
  300 characters (`LIST_SHADOW_MAX`) without `; { } < > \`, line breaks or
  comments, like `css()` in the injector. The preview shows the theme's shadow
  while the field is empty.
* **Mouse hover on the page of an integration.** The hover color of the list
  now also colors the rows you can click on the page of an integration: the
  device rows (`ha-config-entry-device-row`, directly or in a sub-entry) and the
  row *x devices* (`.toggle-devices-row`). The color lies as background under
  the content, Home Assistant's ripple is silenced there
  (`--ha-ripple-hover-opacity: 0`), so the two never add up; without an own
  hover color Home Assistant's effect stays untouched. The row of the entry
  itself is no button in Home Assistant and gets no hover. The preview box
  *Page of an integration* shows the same: its device rows react to the mouse
  (with Home Assistant's light grey while no own color is set).

## 1.5.6

* **Header at the bottom.** New field *Position of the header* (*Top* /
  *Bottom*) at the bottom of the Header page, key `header.position`
  (`"top"` / `"bottom"`, anything else becomes `"top"` in `store.py`). With
  *Bottom* the injector moves `.header` of `hui-root` to the lower edge
  (`position: fixed; bottom: 0`, safe area at the bottom), and
  `hui-view-container` keeps its distance of `--header-height` at the bottom
  instead of the top; the line of `--app-header-border-bottom` moves to the
  top and the shadow while scrolling points up. All rules hang on `:host >
  div:not(.edit-mode)`, so the edit mode keeps Home Assistant's toolbar at
  the top. Templates and import keep the position like *hidden*; the
  preview of the Header page shows the bar at the bottom.
* **Restart dialog in the look of the theme.** The restart entry of the
  sidebar and the restart button of the header no longer use the small
  window of the browser (`window.confirm`). A dialog in the style of the
  popups (card background, corners and primary color of the theme, or the
  icon color of the restart entry) explains what happens and checks the
  configuration as soon as it opens - the same request as *Check
  configuration* (`POST /api/config/core/check_config`):
  * *checking* - spinner, *Restart* locked;
  * *valid* - green message, *Restart* calls `homeassistant.restart`;
  * *invalid* - red message with the errors (and warnings) as text,
    *Restart* stays locked (Home Assistant would refuse the restart anyway),
    *Check again* repeats the check after a fix;
  * *check not possible* (e.g. the `config` integration is not loaded) -
    a hint, a restart is still possible.

  *Cancel*, the X, Escape and a click next to it close it; *Cancel* has the
  focus, so Enter does not restart by accident. If Home Assistant refuses the
  restart, its message is shown in the dialog.

## 1.5.5

* **Preview of the page of an integration.** On the HA-Settings page, area
  *Devices & services*, a model of an integration page appears below the list
  as long as *Use the list view* and *Style the page of an integration as
  well* are on: section *Needs attention* with an entry with a setup error
  (two devices) and one that is not loaded, then a normal hub. It takes the
  same values as Home Assistant: border width, corners, border and problem
  color, row background, gap, row height of the integration page, and the
  backgrounds for errors / not loaded with their opacity. It is as wide as the
  list above it. A click on it opens the fields of the list.
* **Own icon for a menu entry of the Settings page.** The pencil under *Order
  and visibility* has an **Icon** field with Home Assistant's icon picker
  (`settings.menu_items[path].icon`, checked as an icon name in `store.py`).
  On the page an `<ha-icon>` takes the place of Home Assistant's symbol, with
  the same size and padding; sizes and colors of the icon boxes apply to it.
* **Own links of the sidebar** get a real address (`href`): a right-click
  offers *Open link in new tab*; a normal click still changes the page
  without a reload.

## 1.5.4

* **Sensors in the header.** The dialog behind the plus of *Links* (Header →
  *Buttons on the right side*) has a choice *Page* / *Sensor / entity*. A
  sensor is stored as `{"path": "", "entity": "sensor.x", name, icon, color}`
  in `header.links` (checked in `store.py`, each entity once; favourites and
  popups take no entities). In Home Assistant it is a pill-shaped button with
  icon (own or `ha-state-icon` of the entity) and the value from
  `hass.formatEntityState`. It is refreshed when Home Assistant reports a
  change (`subscribe_entities` for exactly these entities; without it every
  30 s) and without touching the observer of the header; a click fires
  `hass-more-info`. Per sensor: `color` (icon), `value_color` (value, empty =
  icon color) and `value_only`; the row of a sensor folds open like a
  favourite. The preview of the header shows value and colors as well.
* The link lists (header, favourites) get Home Assistant's icon picker also
  when it is loaded after the page.
* **Tooltips in the collapsed sidebar.** Own links, popups and the restart
  entry get an `<ha-tooltip for="…" placement="right">` with their name, like
  Home Assistant's entries - only while Home Assistant shows tooltips itself
  (collapsed, not on a phone).
* **Settings page:** system monitor, backup and counter boxes use the card
  shadow of the theme (`--ha-card-box-shadow`).
* **Page of an integration:** own backgrounds for entries with an error
  (`.state-error`) and for not loaded / failed unload
  (`settings.list_error_background`, `settings.list_warning_background`) with
  one opacity for both (`settings.list_problem_opacity`).

## 1.5.3

* **A Lovelace card in the popup.** A popup shows either links or a card -
  chosen under *Content of the window* in the dialog *Popup link* and at the
  entry. The card is pasted as YAML (the code editor of a dashboard card) and
  stored twice: as typed (`card_yaml`, for editing) and as configuration
  (`card`, for Home Assistant), each at most 50 KB (checked in the panel and
  in `store.py`). The YAML is read by Home Assistant's own parser
  (`homeassistant.util.yaml`) through the new websocket command
  `ha_style_hub/card_yaml` while typing (after a short pause), and once more
  when saving; errors come with their line. Tags (`!include`, `!secret`, ...)
  and references (`*name`) are refused - an include could read files of the
  configuration folder into a card every user can see. In Home Assistant the card is built with
  `loadCardHelpers().createCardElement`, receives every new `hass` while the
  window is open, and custom cards that are not loaded yet get the dashboard
  resources (`lovelace/resources`) first. The window now sits inside
  `home-assistant`, so events of the card (more-info, actions) reach Home
  Assistant; a more-info dialog closes the popup.
* **Window size** per popup: width and height in px (0 = automatic, at most
  4000); automatic height follows the content up to 85 % of the screen, a
  fixed height (at most the screen) is filled by the card (`ha-card` at 100 %
  height). No scroll bar in the window, scrolling still works.
* The preview on the Sidebar page shows the real card and the size.

## 1.5.2

* **Popup window:** the tiles fill every row - up to four per row on a
  computer, the rows as even as possible (5 → 3 + 2, 7 → 4 + 3), two per row
  on a phone (below 600 px); a shorter last row is filled by wider tiles. The
  preview on the Sidebar page uses the same rule.
* **How the popup is used** is written in the dialog *Popup link* and below the
  links of the entry: click, Ctrl-/⌘-click or middle mouse button for a new
  tab, `Esc`, cross or a click next to it closes the window.
* **Sidebar page:** the dashboard next to the sidebar shows suggested cards
  like the Header page (Light, Climate, Energy, History, Media); a click on
  them still leads to the Theme page.

## 1.5.1

* **Popup links in the sidebar.** The plus under *Sidebar → Entries* is now
  called *Heading, link, popup*; its dialog has a third part *Popup link*: a
  name and pages picked one by one (dashboards and pages of the sidebar first,
  then the pages of Home Assistant, or an own path). The popup is stored as
  `items["popup:<id>"]` with `links: [{path, name, icon}]` (at most 24,
  checked like the links of the header) and is one entry in the sidebar; a
  click opens a window with the pages as tiles (`<body>` > `.sh-popup-host`
  with its own shadow root, colors from the theme). Closes with the cross, a
  click next to it, `Esc`, a change of page or the choice of a page. Under
  *Entries* the popup has the fields of a link plus its list of links (rename,
  icon, move, add, remove); the preview of the Sidebar page shows the window
  while the popup is selected.
* **Quick colors:** *transparent* is always offered (*No color*).

## 1.5.0

* **Every element of the theme preview can be clicked.** What 1.4.9 brought
  for the tile *Controls* now works in all tiles: card title, icons on / off,
  switches, badge, slider, chips, every state color (devices, climate,
  security, weather), table header and rows, input field and drop-down, the
  four status colors, the area behind the dialog, the dialog, the code editor
  and every color of the code, scrollbar and buttons, heading, body text,
  small text, link and inline code, chart lines, history line, the 54 chart
  colors, energy bars and legend. All groups with the variables of the element
  open and the fields are marked; the tile shows the name of the element.
  Only the innermost element under the mouse is outlined.
* **Info page.** The texts of the four areas (Sidebar, Theme, Header,
  HA-Settings) describe all functions again, including those of 1.4.x.
* **Fixed: error of the backup button.** Since 1.4.8 two texts used the same
  key, so a failed start showed *"Failed::"* - and the message was cleared at
  once. Now *"The backup could not be started: …"* stays until the next try;
  a running backup is shown again after a change of page.
* **Clean-up.** 67 texts and 33 CSS rules of the old preview (before 1.4.0)
  that nothing used any more, unused key constants in `const.py`, and comments
  that no longer stood next to their code.

## 1.4.9

* **Menu preview with subtitles.** The menu entries in the preview of the
  Settings page show their second line as in Home Assistant; *hide the
  subtitle* removes it there as well. The injector remembers the real
  subtitles of your page (until then the English texts of the frontend, or a
  German translation).
* **Show only own entities** (`settings.monitor_sensors_only`) under *Own
  values* of the system monitor: processor, memory and storage disappear, the
  hardware values are no longer fetched. Without own values nothing changes.
* **Row height on the integration page** (`settings.list_entries_row_height`,
  0 = like Home Assistant, 32-120 px) below *Style the page of an
  integration as well*; it sets `--ha-row-item-min-height` and
  `--ha-row-item-padding-block` for the entries, devices and sub-entries.
* **Controls one by one.** Every element in the tile *Controls* of the theme
  preview can be clicked: all groups with its variables open at once (even
  with the accordion on) and the fields are marked.
* **Ctrl+Z / Cmd+Z** goes one step back, **Ctrl+Y** or **Ctrl+Shift+Z** one
  step forward again; *Discard* can be taken back as well.
* **Sidebar page** button moved into the preview (bottom left, arrow to the
  left) on the Theme and Header pages; on HA-Settings it is gone - a click on
  the sidebar in the preview still leads there.
* The hint of the Header page names the theme colors of the header instead of
  "only three theme variables".

## 1.4.8

* **Unsaved changes as a list.** A click on *n unsaved* at the top opens a
  dialog with every change, field by field and grouped by page: name and
  place of the field, old → new value (colors with a swatch). *Show* jumps to
  the field (switching dark / light when needed), *Reset* takes back this one
  change only; *Discard* takes back everything.
* **Contrast check** below text colors of the theme (WCAG AA, 4.5 : 1) - see
  *The theme*.
* **Quick colors** at every color field: colors in use and recently used ones.
* **Ctrl+S / Cmd+S saves** (when something changed).
* **Menu entries of the Settings page.** The pencil under *Order and
  visibility* opens an entry: own name, hide the subtitle, own background of
  the icon box and icon color (`settings.menu_items`). The injector writes the
  name into the text node Lit rendered (the markers of Lit stay untouched;
  when Home Assistant sets the text anew, the original is taken over again),
  subtitle and colors come as CSS. The preview shows name and colors.
* **Own values in the system monitor** (`settings.monitor_sensors`, up to
  six entities with an optional name): value with unit, "x min. ago" below, a
  click opens the more-info dialog. With own values the fields flow in rows.
* **Button "Create backup now"** below the backup box
  (`settings.monitor_backup_button`, on by default, administrators only):
  asks first, then starts `backup/generate_with_automatic_settings` - like the
  button on Home Assistant's backup page - and checks every 15 seconds until
  the new backup is there.
* **Profile page.** Since Home Assistant 2026.10 the profile page uses the menu
  list of the Settings page; icon boxes, colors, border, hover, columns and
  tiles apply there as well (`settings.profile_page`, on by default).
* **Page of an integration.** With the list view, the entries on the page of a
  single integration (`ha-config-entry-row`, Home Assistant 2026.10) get
  border width, corners, border and problem color, background and gap of the
  rows (`settings.list_entries`, on by default). Entries with a problem keep
  their warning background.
* **229 new theme variables** (now 309): chart colors 1-54 and the history
  line, energy (8), weather state colors (15), code editor syntax colors (the
  13 the editor uses), more for tables and inputs (table header, input label,
  dropdown arrow), label badge colors (5), the filter behind dialogs, the header
  in edit mode and the filter behind the header (*Theme colors of the header*;
  the blur of the Header page is taken over as `blur(…)`), Home Assistant's
  design tokens (91 `--ha-color-…` that the 2026.10 frontend uses, corners,
  border widths, shadows) and the switch variables (`--ha-switch-…`). Not
  taken over because the 2026.10 frontend no longer reads them:
  `--sidebar-selected-text-color`, `--slider-secondary-color`, most of the old
  `--input-…` line and border colors, and 12 design tokens without a single
  use. All new variables are stored, registered, exported and imported with the
  theme.
* **Theme preview:** new tiles *Chart* (five lines in colors 1-5, the history
  line, all 54 colors), *Energy* (bars and legend) and *Controls* (buttons,
  chips, checkboxes, switches, input field and surface from the design
  tokens), a weather row in *State colors*, syntax colors in the code of
  *Dialog and code*. The switches follow `--ha-switch-…` and the design tokens
  when they are set.
* **Info page:** the text about the theme names the number of variables.

## 1.4.7

* **Theme preview: groups of Card design and Cards.** A click on *Card design*
  opens *Cards* and also lists *Base colors* (collapsed) above it; *Cards*
  (the light card) lists *Base colors* too; *Sliders and badges* no longer
  does.
* **Shadow designer.** Below the field *Shadow* of the group *Cards*
  (`--ha-card-box-shadow`): six templates and sliders for direction (eight
  directions or all around), distance, blur, spread, color, opacity and inset.
  The result is written into the field as a normal `box-shadow`; a single
  shadow typed by hand (hex or `rgb()`/`rgba()` color) is read back into the
  sliders, for several shadows a note says that a slider replaces them. The
  designer opens with the checkbox *Design the shadow* and stays closed by
  default; the browser remembers it like the open groups.
* **Switch in the theme preview like Home Assistant 2026.10.** The toggles in
  the light card are drawn like `ha-switch`: a track with a border and a thumb
  with a small shadow, colored from the scale of the primary color (dark: track
  step 10, border 40, thumb 60; light: 90 / 40 / 40) - with Home Assistant's
  own scale while the theme has no primary color.
* **Settings page on a phone.** CPU, memory and storage of the system monitor
  stay side by side (a little smaller) instead of below each other. The
  favourites bar fills the width in equal columns: up to three favourites in
  one row, more in two even rows, at most four columns.
* **Overview box: second line for more counters.** Devices: unreachable (all
  entities unavailable) and disabled. Integrations: entries and how many fail
  to set up (`setup_error`, `setup_retry`, `failed_unload`,
  `migration_error`; disabled entries do not count). Apps: memory of the
  running apps (`/addons/<slug>/stats`) and disk space of app data and
  configuration (`/host/disks/default/usage`, depth 1, every 30 minutes; asked
  only once when the Supervisor does not know it). Scenes: last activation.
  Scripts: running, else last run. Blueprints: automation / script. Users:
  administrators. Tokens: last use. On a phone a long line is shortened; it is
  complete in the tooltip. The preview on the HA-Settings page shows the
  second lines with example values too. Not checked against a real
  Supervisor.

## 1.4.6

* **Fix: list view of Devices & services on Home Assistant 2026.10.** The
  integration card has a new structure since frontend 20260930
  (`ha-integration-card > ha-card > a.ripple-anchor > .card-content >
  ha-integration-card-header + ha-integration-card-footer`, no `.card-actions`
  any more). The injector only styled cards of the old structure, so row
  height, row background, border and corners no longer applied (columns and
  gap did, they sit on the container). Now both structures are recognised:
  `.card-content` becomes the row (name left, count and symbols right, without
  padding top and bottom), the header and the footer get their own small
  style sheet in their shadow roots. Since 2026.10 Home Assistant also tints
  the card on hover; with an own hover colour the row keeps its normal
  background underneath. Checked against the frontend source (tag
  20260930.3); not tested on a real 2026.10 installation.
* **Simple / All fields without hidden fields.** On the Header page and on
  *HA-Settings › Settings page* no field is hidden any more (e.g. icon size
  under *Dimensions*, box size under *Menu entries*). Header: *Simple* shows
  the group selected in the preview expanded and collapses the others,
  *All fields* expands all groups - a click in the preview then only scrolls,
  the accordion switch is hidden meanwhile. Settings page: *Simple* shows the
  clicked topic, *All fields* all topics one below the other, as before.
* **Theme: scale of the primary color.** Newer controls of Home Assistant
  (`ha-button`, `ha-switch`, checkboxes, radio buttons, progress bars, links)
  are colored from `--ha-color-primary-05` … `-95`. Home Assistant computes
  that scale only for the default theme from the profile color
  (`apply_themes_on_element.ts`); in a custom theme it stayed blue even with a
  different `primary-color`. The theme now gets the eleven steps from the
  primary color of each mode - backend (`theme.py`) and export (panel) use the
  formula of `generateColorPalette` with the constants of culori 4.0.2, which
  the frontend uses; checked against culori for 5,000 colors without a single
  difference. Only hex and `rgb()` values; named colors or `var(...)` leave
  Home Assistant's scale in place. The Theme page shows the scale below the
  primary color. Not checked on a real installation.
* **Header: colour of the right side.** New field in the group *View tabs*
  (`header.actions_color`): buttons of Home Assistant, own links and
  restart button, CPU/RAM/storage. *Tab colour* still colours the tabs only.
  An own colour set on a single link stays. Not taken over into the theme
  (the theme has only *Text and icons* for the whole header).

## 1.4.5

* **Accordion on Sidebar › Appearance.** The accordion switch also stands next
  to the title of the Appearance page (on by default, the same setting as on
  the other pages); Layout and Entries keep their groups as they are.
* **Panel colors go into the theme.** When a color changes on the Header page
  or on *Sidebar › Appearance*, the matching theme variable follows - in dark
  and light: header background (`--app-header-background-color`, with the
  background opacity as `color-mix()`; with a gradient the first color) and as
  `--app-theme-color` when it is a plain color, header text color
  (`--app-header-text-color`), border width and color
  (`--app-header-border-bottom`, the bottom side when set per side); sidebar
  background, text color, icon color, active icon color (or active text
  color), header background and title color (`--sidebar-...`). A theme
  variable only follows while it is empty or still holds the taken-over
  value - a value set in the theme by hand stays. Clearing the color clears
  the variable it filled. Nothing is taken over when the panel loads; after
  *Discard*, a restore from the history or an import the take-over starts
  fresh. *Take over colors* in both groups copies all colors of the page at
  once (for configurations from before 1.4.5).

## 1.4.4

* **HA-Settings › All fields.** On the Settings page *All fields* shows the
  three topics menu entries, favourites bar and system monitor one below the
  other, each with its title and separated by a line; a click in the preview
  scrolls to its topic. *Simple* shows the clicked topic only, as before.
* **Favourites: look in full width.** The fields of a favourite no longer
  start indented: text, background and icon colour as rows, the icon field on
  its own row, height, border and corner radius in one row, the border colour
  below.
* **Theme colors of the sidebar.** New group on *Sidebar › Appearance* with
  the six theme variables of the Home Assistant sidebar:
  `--sidebar-background-color`, `--sidebar-text-color`, `--sidebar-icon-color`,
  `--sidebar-selected-icon-color` (icon, text and highlight of the selected
  entry), `--sidebar-menu-button-background-color` and
  `--sidebar-menu-button-text-color` (the top area with the title). Dark and
  light, part of the theme (`THEME_VARIABLES`, now 80), so they are registered,
  exported and imported with it; changes count for the Sidebar area. The
  injector sets the values of the Appearance page on the sidebar itself, so
  they take precedence. The sidebar preview follows these variables.
* **Overview box (counters).** `settings.monitor_counts` (default off),
  `monitor_counts_place` (`top` / `end`) and `monitor_counts_items` (the
  counters shown, default all eleven). Counted: devices (`hass.devices`, else
  `config/device_registry/list`), entities (states; below: unavailable),
  integrations (`config_entries/get`, distinct domains; below: entries), apps
  (Supervisor `/addons`), automations (below: on), scenes, scripts, custom
  cards (`lovelace/resources` of type `module`; below: all resources),
  blueprints (`blueprint/list` for automation and script), users
  (`config/auth/list` without system users) and tokens (`auth/refresh_tokens`,
  type `long_lived_access_token` - the tokens of the signed-in user). Each
  question on its own; a missing value stays "–". At the top the box stands
  behind system monitor and backup box, at the end before the tip. Cells flow
  in rows (at least 116 px each). A click opens the page of the counter.
* **Calmer highlight boxes.** *Developed by* (Info) and *Complete
  configuration* (Export / Import) are tinted with the primary colour of the
  theme instead of being drawn in the text colour (white on a dark theme).

## 1.4.3

* **HA-Settings: Simple / All fields.** Next to the title of the HA-Settings
  column, shown on the Settings page (not on *Devices & services* and
  *Tables*). *Simple* hides box and icon size, *Border and corners of the menu
  entries*, the mouse hover and the graphs of the system monitor as long as
  they are on their default.
* **Accordion switch.** An icon switch next to *Simple / All* on the Theme,
  Header and HA-Settings pages. Accordion (the default): opening a group - by
  a click in the column or in the preview - closes the other groups of the
  same column; when a page is built only one group per column is open. Off:
  groups open individually as before. Stored per browser (`localStorage`
  `ha-style-hub-accordion`).
* **Menu icon centred.** In the collapsed sidebar of the preview the menu icon
  at the top is centred, as the injector does it in Home Assistant (also with a
  wider *Width collapsed*).
* **Fixed height.** The panel takes the height of the window (`100dvh`, or the
  height Home Assistant gives it, whichever is smaller). The preview keeps its
  size whatever groups are open; the field column scrolls in itself. This also
  removes the edge below the panel when it was shorter than the window.

## 1.4.2

* **Sidebar preview: mouse hover and scrollbar.** The hover colours from
  *Appearance* (background with opacity, text, icon) now show when the mouse
  is over an entry in the preview - as in the injector, an own hover
  background replaces the entry background. With *Hide the scrollbars*
  (*Layout › Behaviour*) the preview has no scrollbar either.
* **Theme colors of the header on the Header page.** The four theme
  variables of the header (`--app-header-background-color`,
  `--app-header-text-color`, `--app-header-border-bottom`, `--app-theme-color`)
  left the Theme page (*Simple / All 14 groups*) and are now the group *Theme
  colors of the header* on the Header page, with its own *Dark / Light* switch
  (the same mode as on the Theme page). They still belong to the theme and are
  stored, exported and imported with it; changes count for the Header area.
* **Theme: card *Card design*.** A new card in the preview (below *Sliders and
  badges*) opens the group *Cards*: border, colour, corners, shadow and title
  size of all cards.
* **Choose a palette.** The button *Palette from one color* is now called
  *Choose a palette* and fits in one line.
* **HA-Settings › Tables: Row color.** New `settings.table_row_background`
  (default empty): the background of every data row of the tables
  (`.mdc-data-table__row[aria-rowindex]`, selected rows excepted); *Colour of
  every second row* lies on top of it. Works without registering the theme.
* **Group titles stand out.** The titles of the foldable groups in the field
  column are tinted with the primary colour of the Home Assistant theme, a
  little stronger while the group is open.
* **Field column 438 px** on a PC (was 418 px).
* **Background of the theme.** The area around the preview uses the page
  background of the Home Assistant theme (`--primary-background-color`)
  instead of a slightly lighter shade, so the panel no longer shows an edge
  where it ends.

## 1.4.1

* **Sidebar in the previews.** On *Theme*, *Header* and *HA-Settings* the
  sidebar stands collapsed next to the model (as wide as *Width collapsed*,
  headings hidden, inner padding at most 4 px - as the injector draws it). A
  click on it, or on the new sign *Sidebar page ↗* below the preview, leads to
  the Sidebar page; *Expanded / Collapsed* only remains there.
* **Sidebar page: header and cards lead on.** The header bar and the cards of
  the sketched dashboard next to the sidebar are clickable (*Header page ↗*,
  *Cards and background · Theme ↗*) and open the Header page or the Theme page
  with the cards selected.
* **Sidebar preview closer to the injector.** Gap and inner padding of the
  list, the gap between icon and text of tiles (`tile_gap`), tile padding
  6 px 2 px, labels on two lines, headings as the injector draws them (14 px 12 px
  4 px, 11 px, weight 500, `.06em` upper case unless switched off, opacity .75,
  icon 16 px, caret on the right; height, background, colours, borders and
  corners of a heading), the default border colour of the entries
  (`--divider-color`) and Home Assistant's 1 px divider on the right of the
  sidebar as long as no own border is set.
* **The panel fits the window.** The preview is flexible in height (at least
  300 px), so its foot with *Before* and the switches below it stays in view;
  the field column is 418 px wide on a PC (was 404 px).
* **Theme: one element at a time.** With *All 15 groups* a click on another
  element closes the groups of the previous one before its own group opens.
* **Header preview like a dashboard.** Five icon tabs, two text tabs and two
  tabs with icon and text, no title; CPU and memory stacked (small label above
  the value); the four buttons of Home Assistant - add (+), search, Assist and
  edit (pencil) - each follows its *hide* switch.
* **Header: Show storage space.** New `header.show_disk` (default off) below
  *Show CPU and memory in the header*: the free and the used disk space
  (*Free* / *Used*, GB with one decimal) in the same block in front of the
  buttons. The values come from the Supervisor (`/host/info`) or, without one,
  from `ha_style_hub/disk` - both administrators only - and are refreshed every
  minute; a value that is missing is left out. A click opens the hardware page
  (with CPU / memory) or the storage page. Header templates keep CPU / memory
  and storage space. The card *Buttons and links on the right* is now *Buttons
  on the right side*.
* **HA-Settings: page switch at the top.** *Settings page / Devices & services /
  Tables* moved from below the preview to the top of the field column, in the
  style of *Layout / Entries / Appearance*; the topic below it names what is
  shown.
* **HA-Settings preview.** System monitor and backup are two boxes of their own
  with the same gap as to the menu blocks; favourites in the header bar are
  centred (as the injector places them); the tip line below the menu is shown
  and opens the menu entries.
* **Hover for system monitor and backup.** The *Mouse Hover* of the menu entries
  (`menu_hover_background`, `menu_hover_opacity`) also applies to the fields of
  the system monitor and of the backup box (`.shm-cell:hover`), in the preview
  as well.
* **Hide the tip below the menu.** New `settings.hide_tip` (default off) in the
  menu entries: hides `ha-tip` on the Settings page.
* **Devices & services: columns as buttons.** *1 / 2 / 3* instead of the two
  checkboxes *Two columns* / *Three columns*; stored as before in
  `list_two_columns` / `list_three_columns`, so existing configurations keep
  working. *Background colour of the rows* now sits next to *Maximum width of
  the list*.
* **Bigger previews for Devices & services and tables.** The list shows 15
  integrations, the table four areas with 13 rows and a *State* column.
* **Kiosk mode at the bottom of the column.** *Hide the sidebar completely
  (kiosk mode)* moved from the box *Advanced* to the bottom of the *Layout*
  column, styled like *Hide the header completely (kiosk mode)* on the Header
  page (the box *Advanced* is gone). The header switch got *(kiosk mode)* in
  its name.
* **Colour fields next to number fields** (e.g. *Border and corners of the menu
  entries*) take the width of their column instead of running into the next
  field. The fields of a section heading under *Entries*: height, border and
  corner radius in one row, the border colour below as a row of its own.

## 1.4.0

* **New layout of the panel ("stage").** A bar at the top instead of tabs: the
  four areas *Sidebar / Theme / Header / HA-Settings*, the search over all
  settings, the counter of unsaved changes, *Discard*, *Save*, the history and
  two icons for *Export / Import* and *Info*. Each page shows a model of Home
  Assistant on the left and a fixed column with the fields on the right (404 px
  on a PC). The panel uses the font and the colours of the active Home
  Assistant theme; text on the primary colour is chosen light or dark by its
  contrast (WCAG). The last opened page is remembered per browser
  (`localStorage` `ha-style-hub-page`); the very first visit opens the info
  page.
* **Click in the preview.** What is clicked in the model opens its fields; the
  chosen part is outlined and labelled (*"... · selected"*). *Before* below the
  preview shows the saved state (all previews at once), any change switches it
  off.
* **Changes are visible.** A changed field carries a dot and *"changed, before
  X"*; groups show *"n changed"*, the areas in the bar count along. Fields sit
  in groups that fold open and closed; what you fold yourself is remembered
  (`localStorage` `ha-style-hub-groups`).
* **Sidebar:** *Layout / Entries / Appearance* at the top of the field column.
  *Entries:* the chosen entry folds open in the list (name, icon, column width,
  colours as tiles, hide, up / down, remove, *Reset*); a click in the preview
  selects an entry, dragging it there reorders it. *Appearance:* a click on
  title, entries, badge, notifications or background opens the group.
  *Expanded / Collapsed* below the preview.
* **Theme:** the preview shows all colourable elements; each opens its groups
  from `THEME_GROUPS` (`THEME_SPOTS`). *Simple / All 15 groups*; *Palette from
  one color* and *Templates* as dialogs; *Dark / Light*, *Copy to light* and
  *Clear this mode* below the preview; name, *register* and *default* at the
  bottom of the column. Sidebar and header in the preview lead to their pages.
* **Header:** the header bar is selected; view tabs, title and buttons open
  their group. *Simple / All fields* hides rarely used fields that are still on
  their default. *Templates* (*Glass / Slim / Detached*) as a dialog, *Hide the
  header completely* at the bottom. Opacity and blur are sliders.
* **HA-Settings:** the preview shows the Settings page, *Devices & services*
  or a table (switch below the preview); menu entries, favourites bar and system
  monitor are clickable. *Border and corners* and *Mouse Hover* of the menu
  entries are open from the start.
* **Export / Import** on one page. New: **export and import of the sidebar
  alone** (`{version, sidebar: {layout, appearance, order, items}}`,
  `ha-style-hub-sidebar-DATE.json`); a complete export is accepted too, and the
  complete import also takes a sidebar file. *Hide the sidebar* stays as it is.
* **Info** page: welcome text in four areas, author and links (GitHub, issues,
  documentation), support (Ko-fi, PayPal), *HA Style Hub active*, debug output
  and *Reset everything* (moved here from the box *HA Style Hub Settings*).
* **Tablet** (panel narrower than 1180 px): search as an icon, narrower field
  column, *Entries* shows the entry or the list. **Phone** (narrower than
  700 px): areas in a bar at the bottom, counter / *Discard* / *Save* / history
  above it. Decided by the width of the panel (container queries), not of the
  window.
* Unchanged: configuration, keys, storage, injector and backend. Tests adapted
  to the new structure, new `v140.mjs`.

## 1.3.9

* **Page *Settings › System*.** `ha-config-system-navigation` is recognised like
  the Settings page: its navigation list sits directly in the page (without
  `ha-config-navigation` in between). It gets the width of `ha-config-section`
  and the columns and tiles of `settings.menu_columns` / `settings.menu_tiles`
  (`buildMenuLayoutCss(s, true)` leaves out order and hidden entries). The
  element is hooked like the others, so the layout is there with the first
  drawing.
* **Favourites.** Centred (`justify-content: center`). New
  `settings.favorites_place` (`page` / `header`): with `header` the bar hangs
  in the slot `title` of `ha-top-app-bar-fixed` and is positioned absolutely in
  the middle of the header bar; a second bar in the old place is only visible
  below 1000 px. Each favourite now carries its look (`DEFAULT_FAVORITE`:
  `text_color`, `background`, `height`, `border_color`, `border_width`,
  `border_split` + four sides, `radius`, `radius_split` + four corners,
  `uppercase`, `icon_only`; `color` stays the icon colour). The values become CSS variables
  on the button (`favoriteStyle()`), the defaults per place are in the
  stylesheet. Checked in `store.py` (`_clean_favorites`), injector and panel
  (`cleanFavorites`): colours as short strings, sizes -1 to 80 (corners to
  200), switches only as booleans; the first entry of a path wins.
* **System monitor** (`settings.monitor`, `monitor_place` `top` / `end`,
  `monitor_graphs`): a `<div class="sh-monitor">` in `ha-config-section` -
  first child (before Lit's markers) or before `ha-tip`. CPU and memory from
  `hardware/subscribe_system_status`, subscribed only while a monitor or the
  header needs the values and released 20 s after the last one is gone; the
  last 60 values are kept in the `sessionStorage` of the tab
  (`ha-style-hub-system`). Storage from `supervisor/api` `/host/info` when
  `hassio` is loaded, otherwise from the new command `ha_style_hub/disk`
  (administrators, `shutil.disk_usage` of the configuration folder, GB =
  1024³ bytes). Graphs as SVG paths, the layout follows its own width
  (container query). If the subscription fails (for example while Home
  Assistant is still starting), it is tried again at most every 30 s; a value
  older than 30 s is not shown as current.
* **Last backup** (`settings.monitor_backup`, `monitor_backup_place`): a
  `<div class="sh-backup">` with four fields, placed like the monitor (behind it
  when both are at the same place). Data from `backup/info` (newest backup by
  date, `next_automatic_backup`) and `backup/agents/info` (names of the
  locations), both for administrators; read when the page is shown and every
  5 minutes. Size: the largest file of all locations, 1024-based.
* **Menu entries: hover** (`settings.menu_hover_background`,
  `menu_hover_opacity`): `ha-list-item-button:hover::part(base)` gets the
  colour, the ripple of Home Assistant is muted.
* **Header:** `header.show_system` - CPU and memory in `.action-items` in front
  of the own buttons; new values only change text nodes, so the observer of
  the header is not woken up.
* The bar above the cards keeps 12 px from the header bar and sits closer to
  the first card (`margin: 44px 0 -24px`).
* 64 settings keys, 43 header keys. The panel has a new card *System monitor*
  (top of the right column) and a position selection for the favourites; each
  favourite folds out like a section heading. Columns and tiles moved to the
  end of the card *Menu entries of the Settings page*; the card for order and
  favourites is now called *Settings page: order and favourites*.

## 1.3.8

* **The Settings page itself (`ha-config-dashboard`).** Four new parts, all in
  the group `settings` (56 settings keys):
  * `settings.menu_order` / `settings.menu_hidden`: lists of paths. Every
    `ha-list-item-button` of the navigation lists gets its path as
    `data-sh-menu`; the order is a CSS `order` on the entry, hiding is
    `display: none`. Nothing is moved in the DOM, so Lit keeps drawing as
    before. Home Assistant draws the entries in several cards with a list
    each - an order therefore only works inside a block. A card whose entries
    are all hidden gets `data-sh-empty` and is hidden as well. The lists are
    checked in `store.py` (`_clean_paths`), in the injector and in the panel:
    only paths inside Home Assistant, each once, at most 80.
  * `settings.menu_columns` (1-3) and `settings.menu_tiles`: a grid on
    `ha-list-nav::part(base)`, the page width on `ha-config-section` (960 /
    1280 px), tiles through the parts of `ha-list-item-button`.
  * `settings.favorites`: a list like `header.links` (`{path, name, icon,
    color}`, at most 12). The injector puts a `<div class="sh-favorites">`
    into the `header` slot of `ha-config-section`.
  * The injector remembers the menu entries it finds (path and name, per
    block) in the `localStorage` of the browser (`ha-style-hub-menu`); the
    panel reads them for its list and falls back to a standard list.
* **Tables: rows.** `settings.table_zebra`, `settings.table_hover_background`,
  `settings.table_hover_opacity` and `settings.table_font_size` for
  `ha-data-table`. Stripes go by `aria-rowindex` (group headers have none), the
  hover colour is a `background-image`, so stripes and the selection stay
  underneath.
* Panel: new card *Settings page: order, columns and favourites* (since 1.3.9
  *Settings page: order and favourites*); the card of
  the tables is now called *Tables: group headers and rows*. The dialog of the
  links has a third mode for favourites. Export and import of the HA-Settings
  include the new lists.
* **New logo.** `www/ha-style-hub-logo.png` (100 × 88 px), `brand/icon.png`
  (256 × 256 px) and `brand/logo.png` (290 × 256 px), made from
  `docs/logo.png`.

## 1.3.7

* **Own buttons in the dashboard header.** `applyHeaderButtons()` appends
  plain `<button class="sh-header-button">` elements to `.action-items` of
  `hui-root` - at the end, behind Lit's markers - and moves them in front of
  Home Assistant's buttons with `order` (the bar is a flex container). The
  observer over the header puts them back when Home Assistant redraws the bar.
  They are hidden in edit mode and not created while the header is hidden or
  the integration is switched off. Icon colour, icon size and the border
  around the buttons apply to them too.
  * `header.show_restart`: the restart button (administrators only, with the
    confirmation of the sidebar entry; name and icon are taken from the item
    `action:restart` if set).
  * `header.links`: a list of `{path, name, icon, color}` - the first value of
    the configuration that is a list. It is checked in `store.py`
    (`_clean_header_links`), in the injector and in the panel
    (`cleanHeaderLinks`): only paths inside Home Assistant (`LINK_PATH`), each
    path once, at most 12, a valid icon name, short strings. Links below
    `/config` are only created for administrators. `default_config()` and
    every `normalize()` hand out a fresh list, never the one of the defaults.
  * Panel: the box *Buttons on the right* has the new checkbox and a list of
    the links with a plus. The plus opens the dialog of the sidebar entries in
    a header mode (link only). A header preset and the import of an older
    header export keep restart button and links.
* **Hover for the view tabs.** `header.tab_hover_background` and
  `header.tab_hover_opacity`: a background on `ha-tab-group-tab:hover` (and the
  older tab elements), mixed with `color-mix` as in the sidebar.
* 42 header keys.

## 1.3.6

* **List view in two or three columns.** New `settings.list_two_columns` and
  `settings.list_three_columns` (47 settings keys). Only one applies; the panel
  unchecks the other one, and if both arrive set (an edited import) three
  columns win. The container gets
  `repeat(auto-fill, minmax(max(min(100%, 260px), calc((100% - gaps) / N - 0.5px)), 1fr))`:
  at most N columns of equal width, fewer as soon as a column would get
  narrower than 260 px. Row height, gap, maximum width, border, background and
  hover work as before; with `list_apps` the Apps page follows. The preview in
  the panel shows the columns.
* **Links as sidebar entries.** A third kind of entry the injector adds itself,
  next to the section headings and the restart button. The key carries the
  target: `link:/config/automation`. There is no new field - the entry uses the
  defaults of a normal entry (`name`, `icon`, `hidden`, `span`, colours,
  `parent`), so order, hiding, renaming, colours and headings need no special
  case.
  * Injector: `applyLinks()` creates one element of the running sidebar
    generation per link (`data-sh-key`, `data-sh-link`). A click writes the
    address into the history and fires `location-changed`, the way Home
    Assistant navigates itself - no page reload; Ctrl/Cmd/Shift click and the
    middle button open a new tab. The link of the current page (or of a page
    below it) gets the class `selected`. In the narrow layout the drawer is
    closed afterwards (`hass-toggle-menu`).
  * Only paths inside Home Assistant are accepted: `LINK_PATH` asks for a
    leading `/`, no second one, and plain URL characters. Anything else in the
    configuration is ignored. Links below `/config` are not created for users
    without admin rights.
  * Panel: the plus opens the dialog `#add-modal` with the section heading and
    a grouped `<select>` (`LINK_GROUPS`, 36 pages; paths and icons as in
    `config-sections.ts` and the tools tabs of the current frontend) plus *Own
    path*. A full address pasted from the browser is reduced to its path. Name
    and icon are written into the entry when it is created; links that already
    exist are disabled in the list. A link row has the eye and a bin.

## 1.3.5

* **Styles are written while the element is drawn.** Until now the injector
  looked for the elements of the settings pages after a navigation and again
  every 150 ms; in between the browser painted the original design. Now it
  hooks into the element classes, the same way
  [UIX](https://github.com/Lint-Free-Technology/uix) (the successor of
  card-mod) does: `customElements.whenDefined(tag)`, then the method `updated`
  of the class is wrapped. Lit calls it after every render, in the same task,
  so the stylesheet is in place before the browser paints. UIX is not needed
  and nothing of it is used - only the approach is the same.
  * Hooked: `ha-integration-card`, `ha-integration-header`,
    `ha-config-navigation-list`, `ha-data-table`, `ha-config-apps-installed`,
    `supervisor-apps-card-content` (`styleSettingsElement()`) and `hui-root`
    (`styleHeaderElement()`). The container of the integration cards is found
    through the card (its root node), so its tag name does not matter.
  * The original `updated` always runs first and unchanged; an error in the
    integration's part is swallowed. Each element reports its first three
    renders only. The state lives in `window.__haStyleHubHooked`, so a second
    copy of the script does not wrap a class twice, and the call always goes to
    the copy loaded last.
  * The polling (`scheduleSettingsPage()`, `scheduleHeader()`) stays as a
    fallback - for elements that already existed and in case a frontend update
    changes how the elements render. Both paths share
    `classifySettingsRoot()` / `putSettingsSheets()`; the CSS of the settings
    pages is cached until the configuration changes.
  * Debug: the `[settings]` line now also shows `writtenWhileDrawing` and which
    classes are hooked.
* **Remembered configuration.** The configuration read from the server is kept
  in `localStorage` (`ha-style-hub-config`) and used until the server has
  answered after a reload. The live preview of the panel is not stored. If the
  server does not know the command (integration removed), the remembered state
  is dropped.
* **"HA Style Hub active".** `advanced.enabled` switches off sidebar, header
  and HA settings (only a registered theme stays), so it is called *HA Style Hub
  active* again and sits in *HA Style Hub Settings*, above the debug switch.
  *Advanced* only holds *Hide the sidebar (kiosk mode)*. No key changed.
* **The box *HA Style Hub Settings* folds.** A click on its heading closes or
  opens it (`data-fold="hub-settings"`), like the welcome box. The state is
  kept per browser, not in the configuration. The triangle that marks a
  foldable box is larger (24 px instead of 13 px) and takes the color of the
  heading.
* **New logo.** `www/ha-style-hub-logo.png` (101 × 88 px), `brand/icon.png`
  (256 × 256 px) and `brand/logo.png` (293 × 256 px), made from
  `docs/logo.png`.

## 1.3.4

* **Sidebar › Layout, right column.** Three boxes instead of two: *Advanced*
  (`advanced.enabled` and `layout.hide_sidebar`, moved here from the layout
  box), *Export and import (JSON)*, and *HA Style Hub Settings* (debug switch
  and the reset of the whole configuration, orange heading). No key changed -
  only where the fields sit.
* **Debug output for all four areas.** `debug(area, text, detail)` in the
  injector writes `[HA Style Hub] [sidebar|theme|header|settings]` lines. A
  line is written once per area until it changes, so the polling of the
  settings pages and the sidebar observer do not flood the console.
  * `sidebar`: structure generation, expanded, entries, hidden entries,
    columns, look - or "switched off" / "hidden (kiosk mode)".
  * `theme`: name, whether Home Assistant knows the theme, which theme this
    browser uses, the server default, dark mode, number of values per mode.
  * `header`: whether a dashboard (`hui-root`) was found and the stylesheet
    written.
  * `settings`: the path, what is wanted (menu icons, rows, table groups, list
    view, apps list) and how many matching elements were found.

## 1.3.3

* **Collapsed sidebar: own tile and row height.** New layout keys
  `tile_height_collapsed` and `row_height_collapsed` (`0` = same as
  `tile_height` / `row_height`). The injector passes the height per scope
  (`:host([expanded])` / `:host(:not([expanded]))`) into `tileRules()` /
  `rowRules()`; expanded keeps the old keys.
* **List view: row background.** New `settings.list_background` (colour or
  gradient, empty = Home Assistant). A colour goes into `background-color`, a
  gradient into `background` and is layered under the hover tint. Applies to
  Devices & services and, with `list_apps`, to the Apps page. Part of the
  preview, the JSON export/import and the key checks (45 settings keys).
* **Reset.** `ha_style_hub/reset` replaces the stored configuration with
  `default_config()` - sidebar (layout, appearance, entries, order), theme (and
  its registered HA theme), header, HA settings, both kiosk-mode switches - and
  writes a history entry. The button now sits in its own box (`.danger-zone`,
  orange) with an info text and a clearer confirmation.
* **Theme page.** The label *Bearbeiteter Modus* is now *Modus* (*Mode*), and
  the mode bar (switch, copy, clear) stays in one row from a card width of
  about 440 px.
* **Wording.** *Sidebar ausblenden (kiosk-mode)*, *Header ausblenden
  (kiosk-mode)*, *Headermenu des Dashboards*; the same in English and in the
  names of the two switch entities.

## 1.3.2

A review of the whole code, no new functions. Every fix has a check in
`bugs132.mjs` / `bugs_py.py` that fails on 1.3.1.

* **Panel: saving without a loaded configuration.** `_save()` had no guard, and
  a failed `ha_style_hub/get` fell back to the defaults and marked them as
  loaded - the next save would have replaced the stored configuration. Saving
  is now refused (`_loadFailed`), with a message.
* **Panel: save takes over what the server stored.** `store.py` turns theme
  numbers into text and an empty theme name into the default; the page kept its
  own values, so the history did not recognise the newest entry as the current
  state. Number fields of the theme now write text as well.
* **Panel: the two switches.** `header.hidden` and `layout.hide_sidebar` are
  also switch entities. Before saving, the page reads them again and takes the
  server value unless they were changed on the page (`_takeSwitches()`).
* **Panel: imports.** The main import wrote its error into the theme dialog
  (first `.modal-error` in the document); it accepted any object and reset
  everything the file did not contain - it now needs at least one known section
  and replaces only the sections present. A theme import with no known
  variable emptied both modes before reporting the error. The header import
  treated `"false"` as true, an empty number as 0 and accepted a file holding
  only `hidden`. The YAML reader dropped `primary-color: #03a9f4 # comment`.
  An empty theme is no longer exported as a name without a body.
* **Panel: entry list.** `_move()` let an entry jump above its own heading and
  never updated `parent` (`_leaveGroup()` now clears it when the entry is no
  longer directly inside its group); `_dropBefore()` moved a heading dropped on
  its own child to the end; `_childrenOf()` created default item configs as a
  side effect. The delegated `input` handler stored `"on"` for check boxes and a
  key `undefined` for the icon picker.
* **Panel: empty number fields** go back to the default of the field instead of
  0 (`_defaultOf()`); 0 is a real value for the opacities.
* **Panel: small things.** One timer for the status message (errors stay 5 s),
  feedback when a reset fails, header and history dialog close on a click on
  the backdrop, built in panels are named through `panel.<title>` like the
  sidebar does (not verified against a running Home Assistant).
* **Injector: values in CSS.** A new `css()` drops values with `;`, braces,
  comments, a backslash, a line break or unbalanced brackets / quotes before
  they reach a declaration; names, icons and the free CSS field are not
  affected. `color-mix()` is only used for real colors (`CSS.supports`).
* **Injector: stylesheets.** `bindSidebar()` no longer forgets the sheets of
  roots that survive a new sidebar (`<home-assistant>`, drawer, `hui-root`,
  notification drawer) - their old CSS stayed adopted and could not be changed
  any more. The list of sheets is pruned of detached roots. The header CSS
  respects `advanced.enabled`.
* **Injector: sidebar.** Collapsed headings only hide their entries while the
  heading exists, is visible and collapsible; headings react to Enter / Space;
  `applyName()` notices when Home Assistant changes a label and writes into the
  existing text node (`setText()`), so Lit can keep updating it; unlisted
  entries get `order: 100000` instead of 500; stale `data-sh-action` marks are
  removed; the old-version warning is logged once; `/config` is matched from
  the start of the path.
* **Backend.** New websocket command `ha_style_hub/subscribe` forwards saved
  configurations to every user - Home Assistant only lets administrators
  subscribe to the event directly; the injector falls back to the event when
  the command is missing. The upload view no longer prunes images (an unsaved
  earlier upload could be deleted) and takes `hass` from its constructor.
  `_with_unit()` / `_length()` use the same plain-number test as the panel
  (`nan`, `inf`, `1e3` no longer get `px`).
* **Removed:** four unused texts (`settings_preview`,
  `settings_icon_radius_hint`, `no_admin`, `copied`), two CSS rules that matched
  nothing, a duplicate key in `THEME_FALLBACK`, the unused `ownFallback`
  parameter, a dead `::part(end)` rule in the tile look.

## 1.3.1

* **Theme: dashboard background and state colors.** 22 new variables
  (`THEME_VARIABLES` in `const.py` and `THEME_GROUPS` in the panel, kept in step
  by `keys.py`). `--lovelace-background` is read by `hui-view-background`
  (`background: var(--view-background, var(--lovelace-background,
  var(--primary-background-color)))`), so any CSS background value is valid.
  The state colors are the names the frontend looks up for an entity:
  `--state-<domain>-<state>-color`, then `--state-<domain>-active|inactive-color`,
  then `--state-active|inactive-color`. Home Assistant defines a color for most
  domains in its own CSS (for example `--state-light-active-color:
  var(--amber-color)`), so the generic `--state-active-color` is never reached
  for them - hence one field per type. Variable names with an underscore
  (`media_player`, `fan_only`, `alarm_control_panel`) are allowed now, also in
  the YAML import. Checked against frontend 20260826. The preview got a
  background for the dashboard view and twelve state icons whose fallback is
  Home Assistant's own color.
* **Theme: gradient for the dashboard background.** A tick box *Use a gradient*
  under the dashboard background shows a second color and a direction (the same
  nine choices as the sidebar and the header). Stored per mode as the extras
  `dash_gradient`, `dash_color2`, `dash_direction`; the field
  `--lovelace-background` stays "color 1". `theme.background_value()` composes
  the final CSS (`linear-gradient(<direction>, <color 1>, <color 2>)`, or
  `radial-gradient(circle at 50% 0%, ...)`), the panel does the same in
  `backgroundValue()` for the preview and the YAML export, and `keys.py` plus a
  test with 13 cases make sure both produce the same string. A missing color
  falls back to `var(--primary-background-color)` / `var(--secondary-background-color)`.
* **Theme: background image upload.** A file dialog instead of a typed path. The
  panel POSTs the raw bytes to `/api/ha_style_hub/background` (authenticated,
  admin only, up to 8 MB, type detected from the first bytes: PNG, JPEG, GIF,
  WebP). The file is stored as `<config>/www/ha_style_hub/background-<12 hex of
  the sha256>.<ext>` and answered with its URL `/ha_style_hub-media/<name>`,
  which the integration serves through its own static path (created at setup;
  `/local` is not used because it only exists when `www` was there at start).
  Only that exact URL shape is accepted into the theme (`is_media_url()`),
  because it ends up inside `url('...')`. Extras: `dash_image`,
  `dash_image_size` (empty = cover, `contain`, `tile`), `dash_image_scroll`
  (default: `fixed`). The image is the top layer of the background, the
  gradient or color below it. Unused files are pruned on save, reset and upload
  (never files younger than ten minutes, never files that the config or the
  history still refer to, never files that do not match our name pattern);
  uninstalling the integration removes the images. In the panel preview the
  image uses `scroll` instead of `fixed`, because `fixed` would be positioned
  against the browser window, not the little preview.
* **HA-Settings: group headers of tables.** Four new keys
  (`table_group_background`, `table_group_color`, `table_group_size`,
  `table_group_weight`). The stylesheet goes into the shadow root of every
  `ha-data-table` below `/config` and styles `.group-header` (a
  `div.mdc-data-table__cell.group-header`; Home Assistant gives it the page
  background and `--ha-font-weight-medium`). Size is limited to 8-40 px, weight
  to `normal`, `bold` or 100-900; anything else is ignored. A table that appears
  later is picked up by the same polling as the other settings pages.
* **HA-Settings: list view for apps.** New key `list_apps`. The *Apps* page is
  `ha-config-apps-installed`: a grid (`.content`) of `ha-card[role=button]`, each
  with a `supervisor-apps-card-content` that has its own shadow root (`.app` with
  icon, title and description, `.footer` with the state and the tags). Two
  stylesheets are written: one into the page (single column, row height, gap,
  maximum width, border, corners, hover) and one into each card content (one
  flex row, description with ellipsis, tags in front of the state, no footer
  line). The `supervisor-apps-card-content` elements of the page *Install app*
  are left alone because the check goes by the host of the surrounding root.
  The hover of Home Assistant (`ha-card:hover { background-color }`) is reset to
  the card color while a hover color is set, otherwise both would be visible.
* **Fix: color field after the reset button.** The small color field next to a
  text field was not reset when the field was cleared with the cross - the text
  and the saved value were, the swatch kept the old color. It now goes back to
  neutral gray, and it follows when a hex value is typed (also for the colors of
  the sidebar entries). A value the swatch cannot show (`rgb(...)`, a gradient)
  leaves it gray instead of black.
* **Fix: spacing below "Settings" in the tile look.** An entry with a counter
  bubble (Settings with updates, Notifications) makes Home Assistant show the
  `end` area of the row item (the list item base class `ha-row-item` hides it
  only while nothing is slotted into it). The bubble inside is hidden in the tile look, but the empty
  area stayed a third row of the tile: icon and label moved up by half a gap, so
  there was more room below the label than on tiles without a bubble. The area is
  now hidden in the tile look. In the row look it is still shown.
* **HA-Settings: new arrangement.** On a wide screen the card *Tables: group
  headers* now stands in the left column under the menu entries, the list view
  and the export in the right one (`break-before: column` on the list view
  card). On a narrow screen the cards stay in one column in the same order.
* **Theme: new arrangement.** The *Typography* group (font, scale, weight) sits
  directly after *Cards* instead of at the very end, so the two columns of the
  page end at about the same height. In `THEME_GROUPS` (panel) and
  `THEME_VARIABLES` (`const.py`) the three variables moved accordingly - `keys.py`
  checks that both orders stay the same.

## 1.3.0

* **List view of Devices & services: border.** Four new fields on the
  HA-Settings page: **border width** (0-8 px), **corner radius** (0-60 px),
  **border color** and **border color for problems**. Width and radius are
  stored as -1 when the field is empty (= as Home Assistant draws it), so that
  0 can mean "no border" and "sharp corners". Home Assistant marks integrations
  with a setup error, a failed unload or that are not loaded through the state
  classes `state-error`, `state-failed-unload` and `state-not-loaded` on the
  card; the problem color is set for exactly those. The normal border color is
  deliberately not applied to them, otherwise it would hide the red border. The
  fields only take effect while the list view is on. The preview contains one
  row in the problem state.
* **HA-Settings: border and corners per side, hover.** 26 new keys. The
  menu entries (`menu_*`) get a border and corners: the stylesheet goes into the
  root of `ha-config-navigation-list` and styles
  `ha-list-item-button::part(base)`, so the row is meant, not the icon. The rows
  of the list view (`list_*`) can set each side (`*_side_*`) and each corner
  (`*_corner_*`) separately; a side or corner left empty takes the overall
  value, or Home Assistant's own (1 px, `--ha-border-radius-lg`). The hover is
  laid over the whole card (`ha-card:hover`, a gradient of one color with
  `color-mix` for the opacity) and the ripple of Home Assistant, which only
  covers the left part of the row, is switched off while a hover color is set.
  The German labels "Abstand zw. den Zeilen (px)" and "Maximale Breite Liste
  (px)" are shorter so that the fields sit on one line.
* **Logo.** The panel header now starts with the logo (transparent, 44 px high,
  cropped copy of 128 × 88 px in `www/ha-style-hub-logo.png`, served next to the
  panel; if the file is missing the header simply stays without it). The same
  logo is shipped as `brand/icon.png` (256 × 256 px, square) and
  `brand/logo.png` (373 × 256 px), the local brand images that Home Assistant
  2026.3 and later prefer over the brands repository. The original stays in
  `docs/logo.png`.
* **HA-Settings: export and import (JSON).** A new card at the bottom of the
  page, like the one on the header page. Export writes
  `{ "version", "settings" }`; import accepts that, a complete configuration
  export (only `settings` is read) or the bare settings object. Values are
  brought to the type of the field (a hand-written `"60"` becomes 60, nonsense
  falls back to the default), missing keys take the default, unknown keys are
  dropped. The dialog can be closed with Cancel, Escape or a click beside it;
  nothing is saved before *Save*.

## 1.2.9

* **Fix: list view of Devices & services.** In 1.2.8 the card styles were
  written against an assumed structure of the integration card and were not
  applied on Home Assistant 2026.9, so every entry stayed two-line and the row
  height had no effect. The list view now follows the real markup of
  `ha-integration-card` (frontend 20260826.7): the card is a single row with
  the clickable header (logo and name) on the left and the action bar on the
  right: the integration symbols first, the count (such as "10 devices") at the
  far right. The count
  remains a link to the devices, the name a link to the integration. The
  injector puts one stylesheet each into the roots of the container, the card
  and the card's header, and leaves other pages that use the header untouched.
  The arrow at the end of the row and the divider above the action bar are
  hidden; the logo shrinks with small row heights (minimum row height 32 px).

## 1.2.8

* **HA-Settings - menu entries of the Settings page.** Besides the rounded boxes
  there are now fields for the **box color** (one color for all entries - handy
  for a one-color scheme), the **icon color**, the **box size** and the **icon
  size**. Home Assistant sets the background of every icon inline, so the box
  color is applied with `!important`; the size works through the padding around
  the icon, because the box has no size of its own.
* **New: list view for Devices & services.** The integration cards are laid out
  as slim rows (header left, count and symbols right) instead of the grid of
  cards. Row height, gap and maximum width can be set. The injector finds the
  page in the shadow DOM, puts a stylesheet into the roots of the container,
  the cards and their footers, and watches the container so that cards loaded
  later get the same treatment. Cards whose structure is not recognised keep
  their normal height.
* **Reworked HA-Settings page** in the style of the Layout page: folding
  introduction, one card per topic, a preview next to each.
* **Theme page:** a folding box across the full width holds *Basics*,
  *Templates* and *Color palette* next to each other. Below it the fields stay
  on the left, preview and export on the right.
* **Welcome text:** the tip is a green callout like *Important* and *Note*; the
  missing colon after *Wichtig* is back.
* Renamed: *"Einstellungen (Site) von Home Assistant"* and *"Menüpunkte als
  abgerundete Boxen"*. The English Import button on the theme page said
  *"Importieren"*; fixed.

## 1.2.7

* **Fix - the red dot in the header.** A small dot appeared in front of the
  first header entry as soon as a border around single elements was set. Home
  Assistant keeps an empty menu button (0 x 0 px) in the bar, and a real
  border, even a thin one, draws a dot on an element without a size. The
  borders of the buttons are now drawn as an inner shadow, which paints
  nothing on an empty element and cannot overwrite the line under the active
  tab. The spacing between the buttons comes from `gap` instead of margins.
* **New menu entry HA-Settings** with the first function *Icons as rounded
  boxes* for the Settings page, including a corner radius and a preview. The
  panel now has four sections. See [HA-Settings](../README.md#ha-settings).
* **Color palette from one color** on the Theme page - see
  [Choose a palette](../README.md#choose-a-palette).
* **History of the last saved states** with a restore function - see
  [The history](../README.md#the-history). It needs a second storage file
  (`ha_style_hub.history`) and a new websocket command (`ha_style_hub/history`,
  administrators only). Switching the header or the sidebar on or off through
  the switch entities is not recorded.
* The welcome text names the new menu entry, the palette and the history.

## 1.2.6

* **Fix - title size and font weight on the header page.** Home Assistant shows
  *either* the dashboard title *or* the view tabs in the header, never both.
  As soon as a dashboard has more than one view there is no title, and the tabs
  set their own font, so both fields seemed to do nothing. They now apply to
  the title **and** the view tabs. (The label reads *"Title and tab size"*.)
* **Background opacity (%)** for the header. The blur behind the bar was
  working, but it only blurs what is *behind* the bar - with a solid colour
  there is nothing to see. Set the opacity below 100 and it becomes visible; an
  empty background uses the colour of the theme. The hint for this used to
  exist only in the code and is now shown under the fields.
* **A border around each element of the header** - the buttons (menu, +,
  search, assist, pencil) and the view tabs - with colour, width and corner
  radius, each group switchable. The tabs get their border as an inner shadow,
  so the line under the active view stays where it is.
* The welcome text is 15 px.
* Two labels on the header page were borrowed from the sidebar (*"Border of the
  entries"*, *"Sidebar border color"*) and now say what they mean.
* New file [changelog.md](changelog.md).

## 1.2.5

* The **welcome text** is one pixel larger, and the *Important* and *Note*
  paragraphs sit in a callout box - a coloured bar on the left and a hint of
  background, the way GitHub marks a note. Visible, without pushing itself in
  front of the rest.
* **Save and Discard show their label again** when the mouse rests on them.
  The label is drawn by the panel itself rather than left to the browser's own
  tooltip: that one cannot be styled, takes its time and stays away entirely
  in some setups. Under the buttons in the header, above them in the footer,
  where there is no room below.
* Wording: the checkbox now reads *"Sidebar ausblenden"*, and the box on the
  header page is called *"HA Button rechts"* (German only - the English texts
  were already using "buttons").

## 1.2.4

* **The four buttons Home Assistant puts at the right end of the header** -
  *Add* (+), *Search*, *Assist* and *Edit dashboard* - can be switched off
  individually. Home Assistant only gives those buttons a running number
  (`button-0`, `button-1`, …), and which number is which depends on how many
  are visible, so each one is recognised by its icon instead. A button whose
  icon is not one of the four is left alone, and if Home Assistant ever
  changes an icon the matching checkbox simply stops having an effect -
  nothing breaks.
* **The welcome card and the theme card can be folded away.** The state is
  remembered per browser, so the welcome text only has to be read once and
  the preview on the theme page moves up.
* **Save and Discard are icons now** - a floppy disk and a curved arrow. They
  take less width and need no translation; the wording stays as a tooltip and
  for screen readers.
* The **welcome text** was rewritten and now explains the three areas, the two
  switch entities and how saving, discarding and resetting work.
* The **Export / Import / Reset** buttons under *Sidebar → Layout* got the same
  explaining line the theme and header boxes already had.

## 1.2.3

* **The whole sidebar can be hidden**, with a checkbox under *Sidebar →
  Layout* and as a second switch entity. The content beside it gets the space.
  You cannot lock yourself out: the panel stays reachable at `/ha-style-hub`,
  and the switch is in Home Assistant.
* **The header page fills the width** now, laid out like the theme page:
  the settings on the left, preview, templates and export on the right, with
  the preview staying in view while you scroll.
* **Three templates for the header** - *Glass*, *Slim* and *Detached* - that
  fill the fields with one click. Whether the bar is hidden is left alone:
  that is a separate decision, not a question of looks.
* **Export and import of the header settings as a `.json` file**, so a look can
  be passed on to somebody else. The import also reads a complete HA Style Hub
  export and takes only the header part out of it; the sidebar and the theme
  stay untouched.
* The **menu** shows the active item in the primary colour, the same accent the
  submenu uses, and the top level is two pixels larger than the submenu so the
  two levels are easy to tell apart. The menu bar itself moved off the Home
  Assistant header colour onto the card background - in the default theme that
  colour *is* the primary colour, and the active item would have been invisible
  on it.
* The **welcome text** mentions the header page and the two switch entities.

## 1.2.2

* **The menu was rebuilt.** *Sidebar*, *Theme* and *Header* sit next to each
  other at the top; *Sidebar* opens a submenu with *Layout*, *Entries* and
  *Appearance*. Switching away from the sidebar and back returns to the page
  that was last open there.
* **The header settings moved to a page of their own**, next to *Theme*. They
  never were part of the theme - the theme page splits everything into light
  and dark, the header settings apply to both modes at once - so a page of
  their own is where they belong.
* **Hiding the header is now a switch entity.** It appears under the device
  *HA Style Hub* and can be put on a dashboard as a button or used in an
  automation, instead of having to open the panel for it. The checkbox in the
  panel and the switch are two views of the same value and always agree: both
  save through exactly the same path, and every open browser updates at once.
* The subtitle of the panel now reads *"Configure your Sidebar, Theme &
  Header"*.

## 1.2.1

* **The dashboard header can be styled**, in a box of its own at the top of the
  *Theme* page, with a small live preview next to the fields: background
  (including a gradient), a blur behind it, height, text and icon colour, icon
  and title size, title weight, the colours of the view tabs, and a border and
  corner radius - one value or one per side and corner, like everywhere else.
* **The header can be hidden** with one switch. The content below moves up by
  itself: the height is set through `--header-height`, and Home Assistant
  computes the offset of the view from that same variable.
* While a dashboard is being **edited**, Home Assistant shows its own toolbar
  with Save and Exit. None of the above touches it, and hiding never applies
  there - without that toolbar there would be no way out of the editor. To open
  the editor while the bar is hidden, add `?edit=1` to the dashboard address.
* These settings are **not part of the theme** and therefore not split into
  light and dark: Home Assistant only offers three theme variables for the
  header, so everything else is done with CSS that the integration writes into
  the header's own shadow DOM. One set of values applies to both modes.

## 1.2.0

* **Theme templates.** Four finished looks - *Glass*, *Contrast*, *Flat* and
  *Warm* - each filling both modes with one click. A template only writes into
  the fields of the theme page: afterwards every value is editable as usual and
  nothing is stored until you press Save. It runs through the same code as the
  YAML import, so a template replaces the current values instead of mixing into
  them.
* **Optional restart button in the grid.** Home Assistant has no such button in
  its sidebar, this one is created by the integration. It is off by default,
  only administrators ever see it (nobody else may call the service behind it),
  and it always asks before it restarts (since 1.5.6 in its own dialog with a
  check of the configuration). It is a regular entry: name, icon,
  colours, column span, position and heading are set under *Entries* like for
  any other one.
* The **icon field moved into the expandable part** of an entry row, which now
  holds text colour and background in one line and icon colour and the icon
  picker below it. Home Assistant's icon picker brings its own height of about
  56 px and offers no lever to change it - in the main row it had undone the
  compaction of 1.1.9. Closed rows are 38 px again.
* **Section headings got a height and a capital-letters switch.** The height
  field is empty (0) by default, which keeps the old behaviour: the text
  decides the height, and the heading sits closer to its own entries than to
  the ones above. Any other value gives the line exactly that height and
  centres the text in it. Capital letters are still the default and can be
  switched off per heading, which also drops the letter spacing that only
  makes sense for them.
* **Fix:** a heading could change its height when its group was folded open or
  shut. A heading is a grid cell, and a grid cell grows to the height of its
  row - which depends on whatever sits next to it. Folding a group changes how
  the rows are laid out, and the heading grew or shrank with them. It now keeps
  its own height whatever its neighbours do.
* The theme page's export box is now **"Export and import (YAML)"** - importing
  has been in there since 1.1.5, the heading had not caught up.
* A theme still carrying the old project name *"Sidebar Hub"* is **renamed to
  "HA Style Hub"** when the configuration is loaded. Only that exact legacy
  name; a name of your own stays untouched. If you had selected the old theme in
  your user profile, pick it again there under its new name.

## 1.1.9

* **Fix:** the entry directly below a heading could not be filed under it. To
  assign an entry you had to drop it on a *different* row, and the natural
  gesture for that first entry is to pull it right where it already is - which
  the code treated as "nothing happened". Pulling right in place now works for
  every entry, and dropping an entry onto the heading itself files it directly
  behind that heading.
* The entry list is **considerably more compact**: rows went from 54 to 38 px
  and the gap between them was halved.
* `--dark-primary-color` is **back**, and both it and `--light-primary-color`
  are relabelled *"Primary color, dark shade"* and *"light shade"*. They are not
  the primary colour for dark and light mode - they are a darker and a lighter
  shade of the same colour, used side by side within one mode. Removing the
  dark one in 1.1.8 was done on a wrong assumption.

## 1.1.8

* **Entries can be filed under a heading.** Drag an entry a little to the right
  and it snaps in under the heading above it; drag it back to the left to take
  it out. A heading always takes its group along when it is moved.
* **Headings can be folded.** Switch *"Can be collapsed"* on in the heading row
  and a click on the heading in the sidebar folds its entries away. Which
  headings are folded is remembered **per browser** - it is a view, not a
  setting: storing it in the configuration would apply it to every user and
  every device at once, and saving is reserved for administrators, so a normal
  user could not fold anything.
* Headings got a **border and a corner radius**, each as one value or one per
  side and per corner.
* The **icon fields offer Home Assistant's own icon picker** when it can be
  loaded; otherwise they stay plain text fields.
* *"HA Style Hub active"* is now called **"Sidebar active"** - it only switches
  off what happens to the sidebar. A registered theme is untouched by it.
* `--dark-primary-color` is gone from the theme page. With a separate dark and
  light mode right there, the primary color is already set per mode.

## 1.1.7

* **The project is now called HA Style Hub.** It does more than the sidebar by
  now - the theme editor styles Home Assistant itself - and the old name no
  longer said that. The integration folder and the domain are called
  `ha_style_hub`, so Home Assistant sees a **new integration**: remove the old
  one, add the new one. Export your configuration first and import it after,
  nothing is carried over automatically.
* **Section headings.** The `+` in the *Entries* box adds a divider. It has a
  name, an icon and its own colors, runs across the full width, has no target,
  and disappears while the sidebar is collapsed. Drag it wherever it belongs;
  the bin icon removes it again.
* The **Theme** tab no longer has a second scrollbar. The right hand column
  stays on the right and only stays put while it fits on screen - when it does
  not, it simply scrolls along with the page.
* A GitHub workflow validates the repository with hassfest and HACS on every
  push, and a second one attaches a zip to every release so downloads are
  counted.

## 1.1.6

* A third preview card on the **Theme** tab shows a dialog on its scrim, a
  markdown code snippet and a code editor, so the *Dialogs and code* group is
  visible while it is being set instead of only in Home Assistant itself.
* Empty fields there follow Home Assistant's own fallbacks: the dialog surface
  and the code editor fall back to the card background, markdown code to the
  page background. Without a scrim color of its own, the preview darkens the
  backdrop the way Home Assistant does.
* The *Cards* group keeps its English name in German too - that is what these
  are called throughout Home Assistant.

## 1.1.5

* **Themes can be imported.** Pick a theme file on the **Theme** tab, or paste
  its contents: an export from here, a file out of your `themes` folder, or the
  `themes` block of a `configuration.yaml`. The values land in the fields and
  can be worked on right away, which is the point - bring an existing theme in
  and keep refining it here.
* Only the variables this page offers are taken over; anything else is left
  behind and counted, so it is clear what did not make it. `rgb-*` variables
  are not counted, Home Assistant derives those itself.
* A border or radius written as a four value shorthand
  (`0px 3px 3px 0px`) is split back into the four fields with the switch
  turned on, so it stays editable instead of sitting in one box as a string.
* If the file holds several themes, a dropdown appears to pick one.
* The import replaces the current theme rather than merging into it. The theme
  name stays as it is, and nothing is stored until **Save**.

## 1.1.4

* The wide layout is the default now - the switch for it is gone. Appearance,
  Theme and Layout use the full width and fall back to one column on a narrow
  screen by themselves.
* **The Advanced tab is gone.** Its two boxes moved to where they belong: the
  *Advanced* box to **Layout**, *Additional CSS* to **Appearance**. Four tabs
  are left: Layout, Entries, Appearance, Theme.
* A short introduction at the top of the **Layout** tab explains what the four
  tabs do and how saving works.
* **Fix:** font scale and font weight had no effect in the theme preview. The
  preview used fixed pixel sizes, so only the font family came through. It now
  starts from Home Assistant's own base (14 px times the scale) and everything
  inside it follows.
* **Fix:** a border width or corner radius typed as a plain number did nothing.
  CSS throws away a length without a unit, so "5" was simply dropped - it now
  becomes "5px". A value that already has a unit (`1rem`, a `var()`) is left
  alone, and the labels say px.
* The four values for the sides and the corners always sit in one row now,
  on the theme tab as well as on the appearance tab.
* The `rgb-*` variables are no longer written into the theme. Home Assistant
  derives them itself, from every hex value rather than the six that were
  hard coded here.

## 1.1.3

* The wide layout is now a setting of its own, in the **Advanced** box, and it
  only applies where it helps: **Appearance**, **Theme** and **Advanced**.
  Layout and Entries stay in one column.
* The cards no longer sit in a grid but flow like newspaper columns, so they
  follow each other directly instead of leaving a gap whenever the card next
  to them happens to be taller.
* **Theme:** the preview, the theme box and the export stay anchored on the
  right while the variables scroll on the left - no more scrolling back up to
  see what a color did.
* **Theme:** the *Sidebar* box is gone. The sidebar has its own tab, with far
  more settings than five theme variables.
* **Theme:** card border and corner radius can be set per side and per corner,
  with the same switches as on the appearance page.
* **Theme:** font, scale and weight are dropdowns now instead of free text.

## 1.1.2

* **New: a theme editor.** The new **Theme** tab builds a real Home Assistant
  theme from 57 variables in twelve groups, separately for dark and light. The
  theme is registered at runtime, so it shows up in the theme picker of every
  user profile without touching `configuration.yaml`. On request it is set as
  the default theme straight away.
* A **live preview** with two mock cards - a dashboard and a settings page -
  shows the values of the mode being edited. Empty fields are drawn the way
  Home Assistant itself would draw them.
* *"Copy to light / dark"* takes every value of one mode over to the other,
  *"Clear this mode"* empties it.
* **Theme export** as a `.yaml` file, ready for `configuration.yaml`.
* The `rgb-*` variants Home Assistant uses for transparent colors are derived
  from the hex values automatically.
* `frontend.reload_themes` replaces the whole theme list with what is in the
  YAML. HA Style Hub listens for that event and registers its theme again, so it
  cannot silently disappear.

## 1.1.1

* **Fix:** the info badge colors were lost again after a while. The panel did
  not know those two keys, so it dropped them every time it reloaded the
  configuration and then wrote that gap back on the next save. A check now
  compares the key sets of all three files against each other.
* **Fix:** the font weight had no effect. A dropdown hands its value back as a
  number, and the number was discarded further down the line.
* A menu button sits next to save and discard. It appears whenever Home
  Assistant hides the sidebar itself - on a narrow screen or with *"always
  hide the sidebar"* - so the sidebar stays reachable from this page.
* The configuration page can be shown in two columns on wide screens.
* A font can be picked for the sidebar, and the *"Text and icons"* box is
  rearranged: colors and icon size first, then the three font fields.
* Hover: a background opacity in percent, and the box is now called
  *"Mouse hover"*.

## 1.1.0

* New option *"Hide the scrollbar"* under **Layout**. The list still scrolls,
  only the bar disappears.
* Hover colors are configurable: background, text and icon while the mouse is
  over an entry. Setting a hover background switches off the stock ripple tint
  so the chosen color is the one on screen.
* The background gradient can be built from the GUI - a switch, a second color
  and a direction from a dropdown (eight linear directions plus radial). A
  gradient written by hand into the background field still works unchanged.

## 1.0.9

* The notification drawer got its own text colors - one for the body and one
  for the header text and icons. They only appear once the drawer option is
  switched on and fall back to the sidebar text color while empty. A dark
  header background no longer forces an unreadable title.
* Renamed *"Counter bubble"* to *"Info badge"*, which says more plainly what
  it is.

## 1.0.8

* In the tile look the counter bubble of *Settings* and *Notifications* now
  sits on the icon instead of below the label. Its background and text color
  can be set under *Appearance*.
* **Export** now saves a `.json` file instead of opening a browser prompt.
  **Import** opens a dialog with a file picker and a text box, and reports
  broken JSON inline instead of throwing away what was pasted.

## 1.0.7

* Save and discard moved into the header bar, where they are always in reach.
  The bottom bar now only appears when the page is long enough to scroll, so it
  no longer sits empty under short pages.
* New field *"Gap between icon and label"* for the tile look. It only shows up
  while the tile look can actually apply - in the row look the two sit side by
  side and need no extra room.
* **Fix:** hidden entries reappeared in the sidebar. Since 1.0.4 the tile and
  row rules set `display: flex` on a state-scoped selector, which outweighed
  the `display: none` of a hidden entry. The entry is now made a flex container
  once, in the general rule, where it cannot win over that.

## 1.0.6

* New field *"Title color"* in the header section - the sidebar title took the
  color of the header block and could not be set on its own.

## 1.0.5

* Entry borders can be set per side and the corner radius per corner, so a
  single line at the bottom or one rounded corner is possible. A switch next to
  each field opens the four individual values; with the switch off the single
  value applies to all sides as before.
* New option *"Style the notification drawer to match"*: the background, the
  header background and the text color carry over to the panel that opens from
  the notifications entry. Off by default.

## 1.0.4

* **Fix:** in the tile look the configured tile height was applied to the inner
  box of an entry instead of the entry itself. The entry is the grid item, so
  the grid row could end up shorter than its own content and the label was
  clipped - most visible while collapsed with *"Move Settings, Notifications
  and the user entry into the grid"* switched on. Tile and row height now sit
  on the entry, which is what sizes the row.

## 1.0.3

* The icons are now centred in the collapsed sidebar whenever the labels are
  hidden - previously they stayed at the left edge of the cell in the row look,
  with empty space next to them.
* The header block now follows a custom collapsed width. Home Assistant hard
  codes it to 56px while collapsed, so its background stopped short of the
  sidebar edge; the menu button is centred in it as well.
* Header subtitle changed, footer rearranged: buttons on the left, the status
  message on the right.
* The *"Additional CSS"* box shows a greyed out example while it is empty.

## 1.0.2

* **Fix:** *"Hide the labels while collapsed"* had no effect as soon as the
  collapsed sidebar used more than one column. The tile rules forced the label
  visible again, after the option had already been evaluated. The decision is
  now passed into those rules instead of being layered on top.
* Removed the option *"Keep the fixed block pinned to the bottom"*. It only
  ever did anything while *"Move Settings, Notifications and the user entry
  into the grid"* was off, and there Home Assistant's own behaviour is the
  sensible one anyway. Existing configurations simply drop the value.
* The *"Columns (collapsed)"* field now points out that more than one column
  needs a wider collapsed sidebar.

## 1.0.1

* **Fix:** the frontend module could give up with *"home-assistant element not
  found"* and then apply nothing at all. It looked up the `home-assistant`
  element before Home Assistant had upgraded it, so its shadow root was still
  missing. Every lookup now waits for the shadow root, and the module keeps
  retrying instead of giving up once.
* Startup messages are quieter: waiting is logged as debug, a warning only
  appears after several failed attempts.

## 1.0.0

* First release.
