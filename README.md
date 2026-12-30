<p align="center">
  <img src="docs/logo.png" alt="HA Style Hub Logo" width="160">
</p>

<h1 align="center">HA Style Hub</h1>

<p align="center">
  <a href="https://hacs.xyz"><img src="https://img.shields.io/badge/HACS-custom-orange.svg" alt="HACS"></a>
  <a href="https://github.com/jayjojayson/HA-Style-Hub/releases"><img src="https://img.shields.io/badge/version-1.6.5-blue.svg" alt="Version"></a>
  <a href="https://github.com/jayjojayson/HA-Style-Hub/actions/workflows/validate.yml"><img src="https://github.com/jayjojayson/HA-Style-Hub/actions/workflows/validate.yml/badge.svg" alt="Validate"></a>
  <a href="https://github.com/jayjojayson/HA-Style-Hub/releases"><img src="https://img.shields.io/github/downloads/jayjojayson/HA-Style-Hub/total.svg" alt="Downloads"></a>
  <a href="https://github.com/jayjojayson/HA-Style-Hub/blob/main/LICENSE"><img src="https://img.shields.io/github/license/jayjojayson/HA-Style-Hub.svg" alt="License"></a>
  <a href="docs/README_de.md"><img src="https://img.shields.io/badge/Sprache-Deutsch-red.svg" alt="Deutsch"></a>
  <a href="README.md"><img src="https://img.shields.io/badge/language-English-blue.svg" alt="English"></a>
</p>

<p align="center">
If you like the app, I would be happy about a star rating ⭐. 🤗 
</p>

<div align="center">

[![Buy Me a Coffee](https://img.shields.io/badge/Ko--fi-Buy%20Me%20a%20Coffee-darkgreen?style=flat&logo=ko-fi&logoColor=white)](https://ko-fi.com/jayjojayson)
[![Support](https://img.shields.io/badge/%20-Support%20Me-darkgreen?style=flat&logo=paypal&logoColor=white)](https://www.paypal.me/quadFlyerFW)
</div>

Style Home Assistant from a graphical panel. The **sidebar** first: order, names,
icons, visibility, a multi column grid layout, groups and the complete
look — including *Settings*, *Notifications* and the *user entry*, which Home
Assistant normally keeps pinned to the bottom. And then **Home Assistant itself**,
through a real theme built in the same panel.

📖 **Documentation: <https://jayjojayson.github.io/HA-Style-Hub/>** (English / Deutsch)  
🇩🇪 **Deutsche Anleitung: [README_de.md](docs/README_de.md)**

<details>
<summary>🎬 <b>HA Style: Be creative, just one more pixel!</b> · the animation video</summary>

<br>

Dinner is getting cold, the header floats a little higher and everyone only
wanted to change one colour. Two minutes of animation with its own song - for
all who never quite finish styling their Home Assistant. A click on the picture
opens the video.

[![Animation video: Just One More Pixel](docs/img/one-more-pixel-play.webp)](https://jayjojayson.github.io/HA-Style-Hub/#one-more-pixel)

</details>

---

## Features

| | |
|---|---|
| 🧱 **Grid layout** | 1 to 4 columns while the sidebar is expanded, 1 to 3 while it is collapsed |
| 🔀 **Free order** | drag and drop, including Settings, Notifications and the user entry |
| 🏷️ **Groups** | bundle entries under a name with an icon, font and icon size, a border, a radius, a height and capital letters on or off; indent their entries and set the space below (1.6.0) - the name is hidden while the sidebar is collapsed |
| ℹ️ **Info lines** | a second line under any entry - CPU and RAM, time since the last backup, active automations and more from a list or your own Home Assistant template, updated live |
| 🗂️ **Fold groups** | put an entry into a group - by choosing the group at the entry or by dragging it to the right - then fold the whole block away with a click - since 1.6.0 on request also in the collapsed sidebar |
| 🪟 **Popup links** | one sidebar entry that opens a window with several pages - dashboards, panels or pages of the settings - with a Lovelace card from your dashboard (YAML) or with a website |
| 🌐 **Web links** | sidebar entries and popup tiles can also point to any website - they open in a new tab |
| 💡 **Hints on demand** | the explanations next to the fields can be folded away one by one with a small info icon (the browser remembers which); one tick on the Info page hides them all |
| ✏️ **Rename** | give every entry your own label |
| 🎨 **Own icons** | any `mdi:` icon per entry |
| 👁️ **Hide** | switch entries off without removing the dashboard - for everyone or only for single users (also groups, links and popups) |
| 📐 **Width** | separate widths for the expanded and the collapsed sidebar |
| 🌈 **Appearance** | background and gradients (built from the GUI), hover colors, text and icon colors, font, size and weight, icon size, corner radius, borders |
| 🖼️ **Per entry styling** | own text, icon and background color, and a column span |
| 📐 **Borders per side** | border width per side and corner radius per corner |
| 🔔 **Notification drawer** | optionally styled to match the sidebar |
| 🌓 **Theme editor** | builds a real Home Assistant theme with 309 variables, dark and light - including the dashboard background (color, gradient or image) and the state colors per device type - with an anchored live preview, YAML export and import of existing themes |
| 🧭 **Dashboard header** | colours, gradient, opacity and blur, height, border, corners, a border around each button and tab, icon and title size, tab colours, the style of the selected tab (line, pill, outlined, text only), the four buttons on the right, an own drop-down menu on the far right, the bar at the top or at the bottom - and a switch that hides the bar completely |
| 📻 **Radio card** | the card *HA-Style-Hub-Radio* for your dashboards: stations from the *Radio Browser* with a tuning dial, search and favourites, artist and title of the running song - as a normal card or floating above the page, collapsible to a slim bar (1.6.5) |
| 🏠 **HA-Settings** | settings for Home Assistant itself: the menu entries of the Settings page as rounded boxes with your own colors and sizes, Devices & services (and optionally Apps) as a slim list instead of a grid with its own row shadow and hover, own colors and fonts for the group headers of the tables, striped rows, and the Settings page itself: order, hidden entries, own names, subtitles and icon colors per entry, columns, tiles, a favourites bar, a system monitor with own entities, the last backup with *Create backup now* and an overview with counters - the profile page and the page of an integration follow along |
| 🖥️ **Desktop view** | the Settings page as a desktop like on a PC: taskbar, start menu with every page of the settings, programs in windows (several at once - no more jumping between browser tabs), widgets (cameras and a radio included), folders, tools (calculator, notes, screenshot, Draw, PixelFlop, Explorer, Games, YouTube, Radio), animated particles and a tray next to the clock - switched on per browser, so the PC shows the desktop while phone and tablet keep the normal page (1.6.4) |
| 🎨 **Choose a palette** | pick a main color and both theme modes are worked out from it - with text that stays readable |
| 🕘 **History** | the last 10 saved states with what changed and who saved; one click loads an earlier state back into the page |
| 🎚️ **Switch entities** | hiding the header and hiding the sidebar are real `switch` entities, so they can be put on a dashboard or used in an automation |
| 🙈 **Hide the sidebar** | the whole sidebar can disappear; the panel stays reachable at `/ha-style-hub` |
| 🖌️ **Theme templates** | twelve finished looks - Glass, Contrast, Flat, Warm, Nord, Solarized, Catppuccin, Gruvbox, Dracula, Paper, OLED and myOwn (the author's own theme) - that fill both modes with one click, then stay editable |
| 🔷 **Shapes with one click** | soft, round, crisp or square corners for cards and controls, pill, soft or crisp buttons (1.6.2) |
| 🖼️ **Floating frame** | on wide screens Home Assistant sits in a frame with round corners, a little inside the window (1.6.2) |
| 📱 **This device** | enlarge the dashboards on one tablet, no bouncing, no text selection - only for that browser (1.6.2) |
| 🩺 **Diagnosis** | versions, what HA Style Hub finds on the page and other tools that change the sidebar - to copy into an issue (1.6.2) |
| 🌊 **Animated backgrounds** | drifting colour patches, a wandering gradient or a slow colour change behind the dashboard (1.6.0) - and animated particles, from a network of lines to falling snow (1.6.5) |
| 🫧 **Bubble Card and Mushroom** | bound to the theme with one tick each - accent, corners and font sizes follow your theme (1.6.0) |
| 🧩 **Sidebar templates** | rows or tiles, each calm or bold - grid and look of the sidebar with one click, in the colours of your theme |
| ⏻ **Restart button** | optional entry in the grid that restarts Home Assistant, for administrators only; a window in the look of your theme asks first and checks the configuration |
| 💾 **Export / import** | one page for everything: the complete configuration, or sidebar, theme (`.yaml`), header and HA-Settings on their own - as a file or pasted into a dialog |
| ⚡ **Live preview** | every change is visible immediately, saved only on demand; *Before* shows the saved state for comparison |
| 👆 **Click in the preview** | every page shows a model of Home Assistant - click what you want to change and its fields open next to it; on the Theme page down to a single element (a switch, a table row, a chart color) |
| 🔎 **Search** | finds every setting by its label (or theme variable) and jumps right to it - `Ctrl K` |
| 🔢 **Change counter** | unsaved changes counted per area, changed fields marked with their previous value |
| 🔄 **Instant sync** | after saving, every open browser updates through the event bus |
| 🧩 **No build step** | plain JavaScript, no npm, no bundler |

## Requirements

* Home Assistant **2025.3 or newer** (the grid needs the `ha-md-list` sidebar)
* Home Assistant **2026.5 or newer** for the full tile look (icon above the label)

The integration detects the sidebar generation at runtime and falls back
gracefully on older versions. Best is actual System 2026.10.

## Installation

### HACS (custom repository)

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=jayjojayson&repository=HA-Style-Hub&category=integration)

1. HACS → ⋮ → *Custom repositories*
2. Add `https://github.com/jayjojayson/HA-Style-Hub`, category *Integration*
3. Install **HA Style Hub**, then restart Home Assistant
4. *Settings → Devices & services → Add integration → HA Style Hub*

### Manual

1. Copy `custom_components/ha_style_hub` into your `config/custom_components/`
2. Restart Home Assistant
3. *Settings → Devices & services → Add integration → HA Style Hub*

Afterwards a **HA Style Hub** entry appears in the sidebar. It opens the
configuration panel.

## Usage

Since 1.4.0 every page of the panel is a **stage**: on the left a model of
Home Assistant, on the right a column with the fields. You click in the model
on what you want to change - an entry of the sidebar, the header bar, a card,
the menu entries of the Settings page - and its fields open on the right. The
chosen part is outlined and labelled (*"Cards · selected"*).

* **Bar at the top.** The four areas **Sidebar**, **Theme**, **Header** and
  **HA-Settings**, next to them the search over all settings. On the right the
  counter of unsaved changes (*"3 unsaved"*, or *"All saved"*), **Discard**,
  **Save** and the **clock icon** for the [history](#the-history), then the
  icons for **Export / Import** and **Info**.
* **Search.** Searches every setting by its label - on the theme page also by
  the CSS variable name (`Ctrl K`, on a Mac `⌘ K`). A hit opens the page,
  unfolds the group and marks the field.
* **Keyboard.** `Ctrl S` saves, `Ctrl Z` goes one step back (also after
  *Discard*), `Ctrl Y` or `Ctrl Shift Z` one step forward again - on a Mac with
  `⌘`. Typing in one field counts as one step. In the search and in open
  dialogs the browser's own undo stays.
* **Changes are visible.** A changed field carries a dot and the value it had
  before (*"changed, before 2"*); groups show *"2 changed"*, the areas in the
  bar count along. Groups fold open and closed; the browser remembers it.
* **Accordion.** The small icon switch next to *Simple / All* (Theme, Header,
  HA-Settings) and next to the title on *Sidebar › Appearance* chooses how groups open: as an accordion (default) only one
  group is open at a time - the one you clicked in the preview or in the
  column - or individually, so several can stay open. The browser remembers
  the choice.
* **Before.** The switch below every preview shows the saved state for
  comparison. Changing a field switches it off again.
* **Sidebar.** *Layout*, *Entries* and *Appearance* sit at the top of the
  field column. On *Entries* the chosen entry folds open right in the list:
  name, icon, column width, the colours as three tiles (icon, text,
  background - a click opens the field), hide, *Visible for* (per user, 1.5.8),
  up / down, remove for groups and links, *Reset* back to the saved state. A click on an entry in the
  preview selects it, dragging it there reorders it; in the list you can drag
  as before (to the right to put it into the group above). Since 1.5.9 every entry
  also has the field **Group**: choose a group and the entry moves
  to the end of it; *– none –* takes it out again. In the preview an
  entry dropped onto a group lands in it. The entry you edit shows
  its own colours in the preview, even when it is the page that is currently
  open (1.5.8) - on the other tabs the preview shows the active page as Home
  Assistant does: own colours of *Appearance › active entry* come first, an
  own icon colour of the entry always stays. The arrow of a group that can
  be collapsed folds its group in the preview as well, to try it out (nothing
  is saved). Groups disappear in the collapsed sidebar - with **Show groups in
  the collapsed sidebar too** (1.6.0, *Layout › Behaviour*) a group stays there
  as a slim row with its icon (a line without an icon) and a small arrow; a
  click folds it just like in the expanded sidebar.
  **Templates** (1.5.8, on *Layout* and *Appearance*): four finished looks for
  the sidebar - *Rows · Calm*, *Rows · Bold*, *Tiles · Calm* and *Tiles · Bold*.
  A template sets the grid (columns, rows or tiles, gaps, heights, width) and
  the appearance; the colours come from your theme (primary colour, text,
  cards), so every template fits light and dark. Title, own CSS, the
  notifications, *Layout › Behaviour* and everything set on single entries
  stay as they are. Nothing is saved until you press *Save*; *Discard* or
  `Ctrl Z` takes it back. The dialog marks the template that matches the
  current values. On *Appearance* a click
  on a part of the sidebar (title, entries, badge, notifications, background)
  opens its group. Below the preview: *Expanded / Collapsed*; at the bottom of
  the *Layout* column **Leave the sidebar as it is** (1.6.0: HA Style Hub does
  not touch the sidebar at all - header, theme and HA-Settings keep working, the
  sidebar settings stay saved) and **Hide the sidebar completely (kiosk mode)**. A click on the
  header or the cards of the dashboard next to it leads to the Header page or
  to the Theme page (cards). On the other pages the sidebar stands collapsed
  next to the model, as in Home Assistant; a click on it or on *↖ Sidebar page*
  at the bottom left of the preview (Theme, Header) leads to the Sidebar page.
* **Theme.** The preview shows every colourable element: cards, sliders and
  badges, state colours (devices, climate, security, weather), table, input
  fields, status colours, dialog and code, text and font, chart, energy,
  controls, dashboard background. A click opens the matching groups on the
  right; *Simple* shows only those, *All 24 groups* all of them. **Choose a palette** and **Templates** open a
  dialog. Below the preview *Dark / Light*, *Copy to light* and *Clear this
  mode*; at the bottom of the column the name of the theme, *Register the theme
  in Home Assistant* and *Use it as the default theme right away*. A click on
  the sidebar or the header bar in the preview leads to their own page; the
  card *Card design* opens the group *Cards* (border, colour, corners, shadow,
  title size of all cards; since 1.6.0 with two sliders on top: **Card
  transparency** - the alpha of `--ha-card-background`, locked for a gradient -
  and **Text size** - `--ha-font-size-scale`, 80 to 130 %). Inside the tiles every element can be clicked on
  its own - icons and switches, badge, slider and chips, every state color,
  table header and rows, input fields, status colors, the parts of the dialog
  and every color of the code, heading, text and link, chart lines, the 54
  chart colors, the energy bars and legend, the controls: all groups with its
  variables open (even with the accordion on) and its fields are marked
  briefly, like a hit of the search. The tile carries the name of the element
  (*"Dialog and code: Property · selected"*); a click next to the elements
  selects the whole tile as before.
* **Header.** The header bar is selected in the preview - like most dashboards
  with view tabs of icons, text and icon plus text; a click on the view tabs or
  the buttons opens their group. *Simple* shows only the group selected in
  the preview expanded, *All fields* expands all groups (a click in the
  preview then only scrolls to its group). **Templates**
  (*Glass / Slim / Detached*) as a dialog, **Position of the header**
  (*Top* / *Bottom*, since 1.5.6) and **Hide the header completely (kiosk
  mode)** at the bottom. *Bottom* puts the bar at the lower edge of the
  dashboard - handy on a tablet or phone; the content keeps its distance at
  the bottom instead. While a dashboard is being edited, Home Assistant shows
  its toolbar at the top as usual. The group *Theme colors of the header* holds the theme
  variables of the header (`--app-header-background-color`,
  `--app-header-text-color`, `--app-header-border-bottom`, `--app-theme-color`)
  for dark and light; they only apply while the theme is registered, and own
  values under *Color and gradient* take precedence.
* **HA-Settings.** The preview shows the Settings page, *Devices & services*
  or a table - picked at the top of the field column (*Settings page / Devices
  & services / Tables*, like *Layout / Entries / Appearance* on the Sidebar
  page). On the Settings page the menu entries, the favourites bar, the system
  monitor and the tip line are clickable. On the Settings page *Simple* shows
  the topic clicked in the preview with all its fields; *All fields* puts the
  topics - menu entries, favourites bar, system monitor - one below the other,
  independent of the preview.
* **Export / Import.** One page for everything: the complete configuration,
  and sidebar, theme (`.yaml`), header and HA-Settings on their own.
* **Info.** Welcome text, author and links, support, the master switch **HA
  Style Hub active** (off: the integration no longer changes the sidebar, the
  header and the HA-Settings pages; a registered theme stays), *Write debug
  output to the browser console*, *Hide all hints in the settings columns*
  (1.5.7, only this browser), **This device**, **Diagnosis** (both 1.6.2) and
  **Reset everything**. Since 1.6.2 the page opens with the **cog** at the top
  right (*Settings & info*): the welcome text spans the full width and folds
  away with a click on its title (the browser remembers it), below it the
  cards stand in up to three columns. The card **Basic settings** gathers
  *HA Style Hub active*, *Do not change the sidebar*, *Hide the sidebar
  completely* and *Hide the header completely* (both kiosk mode) - the same
  switches as on the pages Sidebar and Header, a change shows on both.

**This device** (1.6.2): settings for the browser you are using right now,
kept there and not in Home Assistant - handy for a wall tablet. *Enlarge
dashboards* (80 to 160 %) zooms the view of every dashboard on this device
(the header stays as it is, the edit mode is not zoomed). *No bouncing when
scrolling past the end* and *No text selection by long press* stop the page
from bouncing and the blue selection that a long press makes on a touch
screen; input fields can still be selected.

**Diagnosis** (1.6.2): *Show* lists what HA Style Hub finds in this browser -
the version in the browser and on the server, the Home Assistant version, the
page and its width, whether the sidebar and the header were found (and which
structure of the sidebar), the switches *Do not change the sidebar* and
kiosk-mode, whether the theme is in use, the settings of this device and other
tools that change the sidebar or the header too (Browser Mod, card-mod,
custom-sidebar and kiosk-mode, recognised by their loaded files). The header
only exists on dashboards: on the page of the panel (or in the settings) the
report says so and names the dashboard where it was found last, together with
*hidden* and the position. *Copy* puts
the text on the clipboard for an issue or a forum post. If the version in the
browser differs from the one on the server, a note says so: usually an old file
is still in the cache of the browser or the Companion app.

**Hints in the field columns** (1.5.7): the explanations next to the fields of
*Sidebar*, *Theme*, *Header* and *HA-Settings* are shown by default, each with a
small **info icon**. A click on the icon folds that hint away (it leaves only the
icon), another click opens it again - HA Style Hub remembers which hints you
closed, so you decide yourself which ones stay open. If you know the fields
well, tick *Hide all hints in the settings columns* on the **Info** page: all
hints and their icons disappear and the columns become as compact as possible.
Both settings are kept in the browser, not in the configuration. Notes that
report a state of the page (for example *The whole sidebar disappears*) stay
visible.

On a tablet the search becomes an icon and the field column gets narrower; on
*Entries* the column shows either the chosen entry or, via *All entries*, the
list. On a phone the four areas sit in a bar at the bottom with the counter,
*Discard*, *Save* and the history above it; the preview stands on top, the
fields below it.

Changes are applied immediately. They are only written to `.storage` when you
press **Save**; **Discard** returns to the stored state.

**Links in the sidebar:** under *Sidebar → Entries* the **plus** opens a dialog
with the choices **group**, **link** and **popup link** (button *Group, link, popup*). A link is a shortcut to
a page of Home Assistant - automations, scenes, scripts, blueprints, devices,
entities, helpers, areas, the system pages, the tools (states, actions,
template, ...) and more. Pick the page from the list or enter one yourself with
*Own path or web address* (for example `/config/tools/state`; a full address
copied from the browser works too). Since 1.5.7 a link may also point to
**any other website**: enter a web address such as `https://www.home-assistant.io`
and the entry opens it in a **new tab** (Home Assistant stays as it is). Until
you rename it, the entry shows the host name (`home-assistant.io`) and the
*open in new* icon; only `http://` and `https://` addresses without spaces or
special characters are accepted, up to 500 characters. The header and the
favourites bar stay inside Home Assistant. After that the link is a normal entry: name, icon, colours,
position, column span, hiding and groups work as for every other
entry and the bin removes it again. Since 1.6.2 the target can be changed
afterwards: under *Address* in the entry pick a page from the same list as in
the dialog *Group, Link, Popup* or type a page or web address (it takes effect
when you leave the field or press Enter). Colours, group, users and position
stay; a name or icon you set yourself stays as well, the automatic ones follow
the new page. The same works for the links of a popup and for the links of
the header, its drop-down menu and the favourites bar (header and favourites:
pages of Home Assistant only; there the address is the last line of a link,
below name, icon and colour); an invalid or duplicate address is refused and
the old one comes back. **Icons are picked, not typed:** every icon field
(sidebar entries, popup links, header links and its menu, favourites, the
entries of the Settings page) offers Home Assistant's icon picker. If that
cannot be loaded, a click into the field opens a list of common icons - a
click or tap takes one over, typing searches all icons Home Assistant brings
along (English names such as *light*, *door* or *star*), *Default* empties the
field. Typing `mdi:…` by hand still works. Links into the settings are only shown to
administrators. Ctrl-click or the middle mouse button open the page in a new
tab; since 1.5.5 a right-click offers *Open link in new tab* as well, like on
the entries of Home Assistant. While the sidebar is collapsed, links, popups and the restart entry show
their name as a tooltip on hover, like the entries of Home Assistant (1.5.4).

**Info lines** (1.5.9): every entry (pages, links, popups, Settings and the
other fixed entries - not groups) has the selection **Info line**. Choose what
the small second line under the name should show:

| Choice | Shows |
| --- | --- |
| State of an entity | the state of one entity, numbers with their unit (e.g. `21.5 °C`) |
| Two entities | two states side by side (`7 % \| Open`) |
| CPU and RAM (System Monitor) | `CPU 7 % \| RAM 22 %` - the sensors of the System Monitor integration are found by themselves |
| Time since … (e.g. last backup) | `5 min ago`, `3 h ago`, `2 days ago` - for a sensor with a point in time, prefilled with the last automatic backup |
| Active automations | `12 of 15 active` |
| Available updates | `2 updates` or `Up to date` |
| Lights on | `3 lights on` |
| People at home | `2 at home` |
| Custom template | opens the code field for your own template |

Entities are typed or picked from the suggestions (entity ID or name). Words
such as *active* are written in the language of the panel at the time you
choose. **Custom template** opens the field for a Home Assistant template
(Jinja, the same as in *Developer tools › Template*); it starts with the
template of the choice before, so a ready line is easy to adjust. Entries with a
template from an earlier build of 1.5.9 show up as *Custom template*. Home
Assistant calculates the template and sends every change,
so the line stays up to date by itself - for every user, not only for admins.
The inspector shows the result (or the error) live while you type, the preview
shows the line as well. An empty result shows no line; with the sidebar
collapsed the lines are hidden. Colour and font size of all info lines are set
under *Appearance › Text and icons*. Examples for your own template (adjust the entity IDs to your system):

```jinja
CPU: {{ states('sensor.system_monitor_processor_use') }} % | RAM: {{ states('sensor.system_monitor_memory_usage') }} %
{{ ((now() - states('sensor.backup_last_successful_automatic_backup') | as_datetime).total_seconds() / 3600) | int }} hours ago
{{ states.automation | selectattr('state', 'eq', 'on') | list | count }} active | {{ states.automation | selectattr('state', 'eq', 'off') | list | count }} inactive
{{ 'Protection on' if is_state('switch.adguard_home_protection', 'on') else 'Protection off' }}
```

**Visible for single users** (1.5.8): the eye hides an entry for everyone. Under
*Entries* every entry - pages of Home Assistant, groups, links and
popups - also has the block **Visible for** with all users of Home Assistant
(as under *Settings › People › Users*, without the system users). Untick a user
and the entry is hidden for this user only, in every browser they sign in with;
users added later see it. This is meant for entries Home Assistant's own
sidebar editor does not know - groups, links and popups of HA Style Hub - so
a user without admin rights does not end up with entries that are of no use
to them. In the list the entry shows *hidden for 2*; the preview shows the
sidebar as **you** see it. A **group** whose entries are all gone for
a user - hidden here, hidden by the user in Home Assistant's own sidebar
editor, or not available to them - disappears by itself, so no empty group
names are left. Since 1.5.9 this also works for a group without assigned entries:
then the entries standing below it up to the next group count. Hiding is a matter of the look, not a permission: the pages
themselves stay reachable through their address as before.

**Popup links in the sidebar** (1.5.1): the third choice of the dialog,
*Popup link*. Give it a name, pick pages one after the other - first the
dashboards and pages of your sidebar, then the pages of Home Assistant as for a
link, or an own path or web address (1.5.7) - and *Create popup*. The popup is one entry in the
sidebar; a click on it in Home Assistant opens a window with the chosen pages
as tiles, a click on a tile opens the page without a reload (Ctrl-click,
⌘-click on a Mac, or the middle mouse button: new tab - the dialog and the
entry say so as well; a tile with a web address always opens in a new tab). The tiles always fill the window row by row: up to four
per row on a computer (5 → 3 + 2, 7 → 4 + 3), two per row on a phone; a last
row with fewer tiles is filled by wider tiles. The window
closes with the cross, a click next to it, `Esc` or a change of page. Under
*Entries* the popup works like every entry (name, icon, column span, colors,
hide, group); in addition its links can be renamed, get an own icon, be
moved, added (at most 24) and removed. The icon color of the entry also colors
the window. While a popup is selected under *Entries*, the preview shows its
window above the dashboard. Pages that sit in a popup can be hidden in the
sidebar with the eye. Links into the settings are only shown to
administrators; a popup with nothing left for a user does not appear for them.

**A website in the popup** (1.5.7): a popup can also show a **website**, like a
small browser window inside Home Assistant - for example Grafana, a router
page or a status page right on top of your dashboard. Choose *Website* under
*Content of the window* (in the dialog or later at the entry) and enter the web
address (`http://` or `https://`, no spaces or special characters, at most 500
characters). A click on the entry opens the window with the page; the arrow in
the header opens it in a new tab, the cross or a click next to the window
closes it. Links and card stay stored - switching back loses nothing. **Window
size:** 900 px wide, without a fixed height the page gets 70 % of the screen (at
most 640 px). The page runs in a sandboxed frame: it may use scripts, forms and
downloads and open links in new tabs, but it cannot redirect Home Assistant's
own page, and no referrer is sent. **Limits you should know:** many websites
forbid being embedded in other pages (`X-Frame-Options` / `frame-ancestors`)
and stay empty - for those use a normal web link or a tile in a popup with
links, which open in a new tab; services in your own network (e.g. Grafana with
`allow_embedding`) often work when they allow it. If Home Assistant is opened
with `https`, the browser blocks an `http://` page inside it (use an
`https://` address). Whether a page may be embedded is decided by that website,
not by HA Style Hub.

**A card in the popup** (1.5.3): instead of links a popup can show a Lovelace
card - built by Home Assistant itself, exactly as on a dashboard. Choose
*Card (YAML)* under *Content of the window* (in the dialog or later at the
entry) and paste the code of a card: on a dashboard *Edit card → ⋮ → Edit in
code editor*, copy everything. Several cards go into a `vertical-stack` or
`grid`; custom cards work as long as they are installed (HACS) - if one is not
loaded yet on the page where the popup is opened, the resources of the
dashboards are loaded first. The code is read by the YAML parser of Home
Assistant itself - the one that reads `configuration.yaml` and dashboards in
YAML mode; values like `on`, `off`, `yes`, `no` therefore belong in quotes
(`"on"`), otherwise they become `true`/`false`. Tags such as `!include` or
`!secret` and references (`*name`) are refused. Below the field a line tells
whether the code is valid (with the line of an error); while it is not, the
last valid card stays active. At most 50 KB of code. Buttons and switches of the card work as on the
dashboard; if the card opens a more-info dialog, the popup makes way for it.
Links and card are kept side by side - switching back to *Links* loses
nothing. **Window size:** *Window width* and *Window height* in px, `0` =
automatic: 560 px wide with links, 600 px with a card (900 px with a website), the height follows the
content up to 85 % of the screen. A fixed height (at most the height of the
screen) makes the card fill the whole window below the title. The window never
shows a scroll bar; a card that is taller than the window can still be
scrolled with the wheel or a swipe. On a phone the window is never wider than
the screen. The preview on the
Sidebar page shows the real card and the chosen size.

**Buttons and links in the header:** on the **Header** page, the card *Buttons
on the right side* hides Home Assistant's own buttons and adds your own in front of
them. *Show the restart button in the header* puts the restart button there
(administrators only). Like the restart entry of the sidebar it opens a
window in the look of your theme: Home Assistant checks `configuration.yaml`
and all included files right away (like *Check configuration*), shows the
result - errors and warnings as text - and only *Restart* restarts; with an
invalid configuration the button stays locked. The **plus** next to *Links*
adds a link to a page of Home Assistant, from the same list as in the sidebar
or as an own path. Each link is a row in the box: the name is shown as tooltip,
icon and colour can be changed, the arrows change the order and the bin removes
it. **Sensors** (1.5.4): in the dialog of the plus, *Sensor / entity* instead
of *Page* puts the state of any entity into the header - e.g. the outside
temperature. Type the entity ID or its name (sensors are suggested first); the
button shows icon and value as Home Assistant formats them (*12.3 °C*,
*Closed*) and opens the more-info dialog on a click. The value changes as soon
as Home Assistant reports a new one - every 5 minutes, every minute or every
second, just as the sensor delivers (subscription to exactly these entities,
no polling). The tune button of the row opens icon (picker of Home Assistant),
**icon color**, **value color** (empty = like the icon) and **Show the value
only** (no icon). Without an own icon it uses the icon of the entity, without
an own name the tooltip shows the name of the entity. Sensors are shown to every user and
count towards the 12 entries. *Show CPU and memory in the header* adds two small values in front of the
buttons, updated every 5 seconds (for administrators a click opens the
hardware page; on very narrow screens they are not shown). *Show storage space*
(below it) adds the free and the used disk space in the same style (e.g. *FREE
7.5 GB*, *USED 50.5 GB*), refreshed every minute - administrators only, as Home
Assistant only gives the values to them. The box *View tabs*
additionally has a **hover** background with opacity for the tabs of the views
and the field **Colour of the right side**: it colours the buttons, own links
and CPU/RAM/storage on the right of the header, while *Tab colour* keeps
colouring the tabs. The theme has only one variable for this
(`--app-header-text-color`, *Text and icons* under *Theme colors of the
header*); it applies to the whole header.

**Style of the selected tab (1.6.2):** in the group *Tabs* the buttons
*Selected tab* choose how the tab of the open view stands out: *Line* (Home
Assistant's own style), *Pill* (a filled pill), *Outlined* (a pill with a
ring) or *Text only* (no line, bold). Pill and outlined take the colour of
*Line under the selected tab*, without one the text colour of the header; the
bar keeps its height. The preview shows the chosen style.

**Drop-down menu in the header (1.6.1):** the group *Drop-down menu* on the
**Header** page puts a button on the far right of the header, after Home
Assistant's buttons (*Icon of the button*, default `mdi:menu`). A click opens
a list below it - above it when the header sits at the bottom. The **plus**
next to *Entries* opens the same dialog as in the sidebar: *Group* adds a
title between the entries, *Link* adds a page of Home Assistant, an own path
or a web address (`https://…`, opens in a new tab). Each entry is a row with
name, icon and colour; the arrows change the order, at most 24 entries.
Ctrl or middle click opens a link in a new tab, the current page is
highlighted. The menu closes on a click next to it, with Esc and on a page
change; the arrow keys move through it. Links into the settings are only
shown to administrators, a group without visible links is left out and
without any link there is no button. While the group is selected the preview
shows the menu opened.

> **Settings, Notifications and the user entry**
> They only become sortable when *"Move Settings, Notifications and the user
> entry into the grid"* is switched on in the **Layout** tab. Without it, Home
> Assistant keeps them pinned to the bottom of the sidebar. Since 1.5.8 you
> don't have to look for it: moving one of the three (arrows, dragging in the
> list or in the preview) switches the option on by itself and says so;
> *Discard* or `Ctrl Z` takes it back. The entry itself also carries a note
> with the button *Make it movable*. They stay Home Assistant's own entries,
> so the badges for repairs, updates and notifications remain - unlike a link
> to `/config`.

### The theme

The **Theme** tab does not style the sidebar - it styles Home Assistant itself:
dashboards, dialogs and the settings pages. What is entered there is registered
as a real Home Assistant theme, exactly like a theme from `configuration.yaml`.

* **309 variables** in 26 groups, each one with its CSS variable name below
  the field, so it can be checked against the Home Assistant documentation -
  plus the 11 steps of the primary color scale that are computed. 24 groups
  are on the Theme page; since 1.4.8 among them the chart colors
  (`--color-1` … `--color-54` and the history line), energy, the weather state
  colors, the syntax colors of the code editor, Home Assistant's design tokens
  (`--ha-color-…` for text, surfaces, borders, fills and the content on them;
  corners, border widths and shadows) and the switches (`--ha-switch-…`). Big
  groups show their fields in two columns; the theme variables of the header are
  on the Header page (*Theme colors of the header*), those of the sidebar on
  *Sidebar › Appearance* (*Theme colors of the sidebar*). They are stored,
  registered, exported and imported with the theme; own values of the Header
  and Sidebar pages take precedence over them. Colors set on those pages are
  taken over into these variables automatically (both modes) as far as Home
  Assistant has a variable for them; a value set in the theme by hand stays.
  *Take over colors* in both groups copies all colors of the page at once
* **Dark and light** are kept separately. A switch decides which one is being
  edited, and *"Copy to light / dark"* takes one over to the other
* **Empty means untouched.** Only the fields that are filled in end up in the
  theme, everything else keeps the value Home Assistant brings along
* **Contrast check.** Below a text color a note appears when its contrast to
  its background is below 4.5 : 1 (WCAG AA) - e.g. text on the card
  background, header text on the header, sidebar text on the sidebar, text on
  a button fill. Only when one of the two colors is set by you
* **Quick colors.** A click into a color field shows the colors already in use
  (theme, header, sidebar) and the recently used ones as small swatches - one
  click takes a color over. *transparent* is always offered at the top (*No
  color*)
* **Scale of the primary color.** Newer controls of Home Assistant (buttons,
  switches, checkboxes, radio buttons, progress bars, links) take their color
  from the scale `--ha-color-primary-05` … `-95` and not from
  `--primary-color`. Home Assistant only computes that scale for its default
  theme, from the primary color of the user profile - a custom theme would
  keep Home Assistant's blue there. HA Style Hub computes the eleven steps
  from the primary color of each mode with the same formula as Home Assistant
  (OKLCH, `generateColorPalette`) and writes them into the registered and the
  exported theme. Nothing to set: the scale follows the primary color and is
  shown below the field. Only from a hex or `rgb()` color; with an empty field
  Home Assistant's scale stays
* **The preview** shows three mock cards - a dashboard, a settings page and a
  dialog with a code editor - with the values of the mode being edited. Empty fields are shown the way Home
  Assistant would show them, not the way this page happens to look. On a wide
  screen it stays anchored on the right while the fields scroll. It also picks
  up the font, the scale and the weight
* **Card border and radius** can be set per side and per corner, exactly like
  the sidebar entries on the appearance tab - e.g. only the top left and the
  bottom right corner rounded
* **Shapes with one click** (1.6.2): at the top of *Cards* two rows of buttons.
  *Shape of cards and controls* - soft, round, crisp or square - sets the
  corners of the cards (`--ha-card-border-radius`) and the radius steps Home
  Assistant uses for its controls and dialogs (`--ha-border-radius-sm` to
  `-6xl`). *Buttons, chips and badges* - pill, soft or crisp - sets
  `--ha-border-radius-pill`. Both apply to light and dark mode, the button of
  the current shape is highlighted, every value stays editable and Ctrl Z
  takes a click back.
* **Floating frame around the app** (1.6.2, group *Dashboard background*): on wide
  screens (from 1024 px) Home Assistant moves in from the window edge and sits
  in a frame with round corners. Home Assistant knows safe margins for the
  notch and the round corners of a phone (`--app-safe-area-inset-*`) - HA
  Style Hub makes them bigger by the distance, so the header, the sidebar, the
  pages and the dialogs move in by themselves and nothing is cut off. A fixed
  area that lets every click through paints the frame: an opening with round
  corners, a thin line and the area around it. Distance (0 to 48 px, default
  16), corners (0 to 64 px, default 24), the colour around the frame (default
  the second background) and the line (default the divider colour) can be set
  per mode. Like the animated background it works while this theme is the
  theme of Home Assistant. With a hidden sidebar (kiosk-mode) the view moves
  in on the left too.
* **Two-coloured card border** (1.6.1): *Two-coloured border* below the
  corners gives the border a second colour. Colour 1 is the field *Border
  color*, colour 2 goes to the right and bottom side, to the left and right
  side or to the bottom only. Home Assistant puts `--ha-card-border-color`
  into `border-color` of its cards, where up to four colours are valid - so
  this is a plain theme value (e.g. `#00e5ff #ff9800 #ff9800 #00e5ff`) and works
  for all cards built on Home Assistant's card (`ha-card`), Mushroom included.
  Bubble Card only knows a single border (`--bubble-border` as shorthand) and
  keeps colour 1; with a border per side it takes the widest side. A colour
  gradient along the border is not possible with a theme.
* **Shadow of the cards** without CSS: below the field, the checkbox *Design
  the shadow* opens (like *Set each side separately*) templates (no shadow,
  hint, soft, medium, strong, all around) and sliders for direction,
  distance, blur, spread, color, opacity and an inset shadow. They fill the field; a value typed by hand is read back into the
  sliders
* **Dashboard background** (`--lovelace-background`) - the background of every
  dashboard view that does not have one of its own. Three building blocks that
  can be combined:
  * a **color** (the field itself),
  * a **gradient** - tick *Use a gradient*, then pick the **second color** and
    the **direction** (down, up, right, left, the four diagonals, or radial from
    the top middle). The field above becomes the first color. A color left
    empty falls back to the page background / second background of the theme,
  * an **image** - *Choose image...* opens the file dialog of your computer.
    The integration stores the file for you (see below), so no path has to be
    typed. The image sits on top of the color or gradient; it can fill the
    view (cropping the edges), fit completely or be tiled, and it stays put
    while the dashboard scrolls unless *Let the image scroll with the page* is
    ticked.

  Dark and light have their own settings, including their own image. While no
  gradient and no image is active, the field may still hold any ready made CSS
  background. The preview shows the result behind the cards.

  **Replace the own background of dashboards** (1.6.0): a background set in a
  dashboard or a view beats the theme in Home Assistant, so the color,
  gradient or image from here does not show there. Ticked, the background of
  the theme is used on every dashboard.

  **Motion** (1.6.0): *Drifting colour patches* (soft patches in colour 1 and
  2 - empty = primary and accent colour), *Wandering gradient or image* (moves
  a gradient or an image back and forth; a plain color does not move; it also
  moves the own image of a dashboard) or *Slow colour change* (switches
  between up to three colours - with one it breathes towards it, without one
  the hue turns round), each slow, normal or fast. The preview shows it
  moving. HA Style Hub sets it on the dashboards of every browser that uses
  this theme - a theme file can only carry values, no animation, so it is not
  part of the YAML export. When the system asks for reduced motion nothing
  moves.

  **Particles** (1.6.5): animated particles between the background and the
  cards of your dashboards - above a color, a gradient, an image or the motion.

  ![A dashboard with animated particles at 10 % opacity](docs/img/en/theme-particles.gif)

  Tick *Show particles on the dashboards* and choose a template (*Network*,
  *Stars*, *Snow*, *Bubbles*, *Polygons*) or set everything on your own: number,
  shape or own image, colours, size, opacity, connecting lines, speed,
  direction and what happens when you point or click on a free spot. The
  settings are the same as for the [desktop view](#desktop-view-164), only quieter by
  default (20 % opacity, the clip shows 10 %), separately for dark and light.
  While you edit this group the preview keeps only the top cards, so you see
  every change right away; *Show all elements* brings the rest back. Cards with
  some transparency
  (*Cards › Card design*) let the particles shine through. While you scroll the
  particles stay in place, on other pages they do not run. On weak wall tablets
  use fewer particles or switch the lines off.

  > **The particles are not part of the theme itself.** You set them on the
  > *Theme* page, but a Home Assistant theme can only carry colors and other
  > values, no animation. HA Style Hub draws the particles on the dashboards
  > while its theme is active. That is why they are missing in the YAML export of
  > the theme and why the exported theme shows no particles without HA Style
  > Hub. The complete configuration (*Export / import*) contains them.

  Based on
  [particles.js](https://github.com/VincentGarreau/particles.js) by Vincent
  Garreau, see [Credits](#credits).

  **Where the image goes.** PNG, JPEG, GIF or WebP up to 8 MB (the content is
  checked, not the file name; SVG is refused because it can carry scripts). The
  file is stored as `ha_style_hub_media/background-<hash>.<ext>` in the Home
  Assistant configuration folder - since 1.6.2 no longer below `www`, because
  Home Assistant serves everything there at `/local/` without any login. The
  integration hands the image only to logged in users
  (`/api/ha_style_hub/media/...`, a request without login gets 401). The
  theme does not contain an address but a variable per image
  (`--ha-style-hub-bg-<hash>`); the frontend module loads the picture with the
  login of the user and fills the variable. Images from 1.6.1 and older are
  moved out of `www/ha_style_hub` at the next start. Only admins can upload. Files that no saved state (current or
  history) refers to any more are deleted on the next save or upload; files
  younger than ten minutes are kept; files in that folder that this integration
  did not create are never touched. Removing the integration deletes its images.
* **State colors per device type** - three groups (devices, climate, security)
  with the colors Home Assistant uses for an active light, switch, fan, media
  player, cover, vacuum, binary sensor, a person at home, heating, cooling,
  drying, fan only, auto, locked / unlocked / jammed locks and the alarm states.
  Home Assistant gives each of these types a color of its own, so
  *Icon, active* above does **not** change a light - that is what these fields
  are for. The preview shows twelve of them as round icons. Empty fields keep
  Home Assistant's color.
* **Register the theme in Home Assistant** is what actually publishes it. It
  then appears in the theme picker of every user profile. *"Use it as the
  default theme right away"* additionally sets it for everybody who follows the
  theme selected by the server. Switched off and saved, the theme disappears
  from Home Assistant again, but its values stay here
* **Delete theme** (1.5.9, below the switch) clears both modes, puts the name
  back to the default and switches the theme off. When you save, it is removed
  from Home Assistant; if it was the default theme, Home Assistant goes back to
  its own default. Until then *Discard* brings it back, afterwards the history
* **Export** (page *Export / Import*) writes the theme as a `.yaml` file - as a backup, or to put it
  into `configuration.yaml` by hand
* **Import** reads such a file back in: an export from here, a file from the
  `themes` folder, or the `themes` block of a `configuration.yaml`. Since 1.6.0
  variables without a field of their own (such as `my-accent-color`) are not
  left behind: they go to **Own variables**; wherever a field uses one of
  them (`var(--my-accent-color)`) the field gets the resolved value - also
  through chains and with a fallback (`var(--x, red)`). Variables of Home
  Assistant itself (`var(--primary-color)`) stay as they are. With **Keep
  references instead of resolving them** (1.6.1, in the import dialog) the
  fields keep `var(--my-…)` instead and follow the own variable - change it
  once under *Own variables* and every field that uses it changes too. The
  dialog remembers the choice in this browser
* **Calendar** (1.6.1): the preview shows the calendar card of Home Assistant -
  three weeks around today with the *Today* button and the view switch. Every
  part is clickable: the today circle leads to *Primary color* and *Text on
  primary*, day numbers and month to the text colors, the grid to *Dividers*,
  the buttons to the new group **Calendar**. That group holds the nine
  `--wa-color-brand-*` variables Home Assistant draws its buttons from
  (active view: `fill-loud` / `on-loud`, other views: `fill-normal` /
  `on-normal` / `border-normal`, Today button: `on-quiet` / `fill-quiet`).
  They apply to every button of this kind, not only in the calendar; empty
  means the design tokens. The calendar's own `--fc-*` variables are fixed
  inside the card by Home Assistant and cannot be set by a theme; the color
  of an event comes from the calendar entity
* **Scales for alerts** (1.6.0): from **Error**, **Warning** and **Success**
  the theme works out the scales `--ha-color-red-*`, `--ha-color-orange-*` and
  `--ha-color-green-*` (05 to 95) that newer alerts, badges and buttons use.
  Step 50 is your color; the other steps keep the lightness Home Assistant uses
  for its own scale. The chips under the three fields show the result
* **Bubble Card and Mushroom** (1.6.0): two ticks bind these cards to the
  theme. Bubble Card: accent = primary color, background and border like the
  cards, corners = card radius, round icons. Mushroom: entity color = primary
  color, info, success, warning and error from the theme, text sizes follow the
  text size of the theme, corners from the theme. Own variables or a field win
* **Own variables** (1.6.0, last group on the page) holds variables of your own
  as name and value, per mode. They become part of the theme and of the export
  and work anywhere with `var(--name)` - in the fields above and in your cards
  (e.g. with card-mod). Names may contain letters, digits, `-` and `_`; a name
  that has a field above is pointed out. The colour box next to a value - and
  next to every field that uses `var(--…)` - shows the resolved colour

Lengths may be entered as a plain number, the unit `px` is added where CSS
needs one. The `rgb-*` variables Home Assistant needs for transparent colors do
not appear in the theme at all - Home Assistant derives them itself from every
hex value.

> The theme is registered at runtime and lives in `.storage`, not in
> `configuration.yaml`. Calling `frontend.reload_themes` replaces the whole
> theme list with what is in the YAML - HA Style Hub notices that and registers
> its theme again by itself.

### Choose a palette

On the **Theme** page, the button **Choose a palette** opens a dialog that
builds the colors of both modes from a single main color: primary color, backgrounds, text, header,
icons, sliders and badges. Three choices shape the result - how strongly the
backgrounds are tinted, which accent color is used (same, neighbouring hue,
opposite hue or triad) and, of course, the main color itself.

* Text is chosen so that it stays readable: it is checked against its
  background with the contrast rule of the WCAG (7:1 for the main text, 4.5:1
  for secondary text and for text on the primary color). If the main color is
  too light or too dark for that, it is nudged - the result is therefore not
  always exactly the color you typed.
* Borders, shadows, fonts and the status colors (error, warning, success, info)
  are left as they are.
* Nothing is saved until you press **Save**; **Discard** brings the old colors
  back. Since the result is only a starting point, everything stays editable
  afterwards.

### The history

The **clock icon** at the top right opens the last **10 saved states**, newest
first. Every entry shows when it was saved, who saved it (or that it was a
reset) and - counted by area - what changed compared to the state before, for
example *"Header: 3 values"*.

* **Restore** loads that state into the page. It is *not* stored yet: **Save**
  keeps it, **Discard** takes it back. If there are unsaved changes, you are
  asked first.
* Hiding the header and hiding the sidebar are not touched by a restore - they
  are switches (also available as entities), not part of a look, and they are
  not recorded in the history either.
* A save that changes nothing is not recorded. A reset is.
* The history lives in its own file, `.storage/ha_style_hub.history`, and is
  only readable by administrators.

### HA-Settings

The **HA-Settings** page is for Home Assistant itself - not the sidebar, not a
dashboard. Five topics are listed on the left with their state; the middle
shows the fields of the chosen topic and the right column the matching preview
(the Settings page with favourites and system monitor, Devices & services, or
the tables). *Before* shows the saved state in the preview.

**Menu entries of the Settings page.** On the Settings page Home Assistant draws
a colored circle behind every icon.

* **Menu entries as rounded boxes** - switched on, the circle becomes a box
  with rounded corners. The **corner radius** decides how round (0 is sharp,
  large values give the circle back).
* **Box color** - one color for all entries. Left empty, every entry keeps the
  color Home Assistant gives it.
* **Icon color**, **box size** and **icon size** in px. The box is never
  smaller than the icon; 0 means "as Home Assistant draws it".
* **Border and corners of the entries** - each menu entry (the whole row) can
  get a border with a color and rounded corners. Like on the Appearance page
  you can set one value for all, or tick *Set each side separately* /
  *Set each corner separately* for four values. Empty means "as Home Assistant
  draws it" (no border), 0 is a real value.
* **Mouse Hover** and **Hover opacity (%)** - the colour of a menu entry under
  the mouse, on the Settings page and its sub-pages. Empty keeps Home
  Assistant's own effect. The same colour applies to the fields of the system
  monitor and of the backup box.
* **Hide the tip below the menu** - removes the changing tip line Home
  Assistant shows below the menu entries of the Settings page.
* **Columns and tiles** (at the end of the card):
  * **Columns** - one, two or three. With two or three columns the page gets
    wider (960 px with two columns instead of 600 px; with three columns as wide
    as Home Assistant lets the content of a settings page get, 1040 px). On a
    narrow screen there are fewer columns by themselves; a column never gets
    narrower than 220 px. Columns and tiles apply to the page *Settings › System*
    as well, so both pages look the same; order and hidden entries only apply to
    the Settings page.
  * **Show the entries as tiles** - the icon stands above the name, description
    and arrow are left out.
  * **Gap between the menu entries** (1.5.8, px) - space between the entries
    inside one card, handy when every entry has a border; 0 is Home Assistant's
    own look without a gap. With columns it applies in both directions.

**Settings page: order and favourites.** This card is about the Settings
page of Home Assistant itself (`/config`).

* **Order and visibility** - Home Assistant shows the menu entries in several
  blocks (cards). The list shows them block by block: the arrows move an entry
  inside its block, the eye hides it, the pencil opens the entry: an own
  **name**, an own **icon** (Home Assistant's icon picker, 1.5.5), **hide the
  subtitle**, **background of the icon box** and **icon color** (they win
  over the colors for all entries). The preview shows the
  entries with their second line (the subtitle) as on the real page - without
  it when *hide the subtitle* is set. An entry cannot move into another block.
  When every entry of a block is hidden, the block disappears. A hidden entry
  is only hidden - the page behind it stays reachable through its address.
* The list shows the entries your Settings page had when it was last open in
  this browser, with their names. Until then it shows a standard list; open
  the Settings page once and come back.
* **Favourites bar** - own links as a row of buttons, centred at the top of
  the Settings page. The plus opens the same dialog as for the sidebar links (a
  page from the list or an own path). In the list the name can be changed, the
  arrows change the order, the bin removes a favourite. At most 12.
* **Position** - *Above the cards* or *Centred in the header bar* of the
  Settings page. In the header bar the favourites take on the colours of the
  bar unless they have their own. In a window narrower than 1000 px there is no
  room next to title and buttons; then they stand above the cards.
* **Edit the look** - the button at the end of each favourite folds out its
  look, as for the groups of the sidebar: text colour, background,
  icon colour, icon, height, border colour, border, corner radius (each side
  and each corner separately if you like), capital letters and *Show the icon
  only, hide the text* (the name stays as tooltip). Empty means as
  given - above the cards like a card of Home Assistant, in the header bar
  matching the bar; 0 is a real value.

**System monitor.** A card of its own puts processor, memory and storage on the
Settings page - the values Home Assistant shows on its *Hardware* and *Storage*
pages. A click on a value opens that page. Like the cards of Home Assistant,
the boxes of the Settings page (system monitor, backup, counters) carry the
card shadow of the theme (`ha-card-box-shadow`, 1.5.4).

* **Show the system monitor on the Settings page** switches it on.
* **Position** - *At the top, below the favourites* or *At the end, below the
  menu entries*.
* **Show graphs** - processor and memory additionally as a curve of the last
  5 minutes, storage as a bar with used and total space. The curve starts when
  the browser tab first fetches the values; within the tab it survives a change
  of page.
* The monitor is as wide as the cards of the page, so it follows the columns.
  The three values always stand side by side; on a narrow screen (phone) they
  are written a little smaller.
* **Own values** - up to six entities of your own next to processor, memory
  and storage (e.g. CPU temperature or uptime), with value, unit and when it
  last changed; an own name is optional. A click opens the entity.
  **Show only own entities** hides processor, memory and storage; then only
  the own values stand there (and the hardware values are not fetched).
* From 80 % (storage 85 %) a value turns orange, from 95 % red (the warning
  and error colours of the theme).
* Processor and memory come every 5 seconds from Home Assistant's *hardware*
  integration, storage once a minute from the Supervisor - or, without a
  Supervisor (Container, Core), from the disk that holds the configuration.
  Without the hardware integration the monitor shows "not available".
* **Show the last backup (box of its own)** - belongs to the system monitor but
  stands in a box of its own, as wide as the page, with its own **position**
  (at the top - below the system monitor - or at the end). It works with or
  without the system monitor and shows the newest backup like the backup page
  of Home Assistant: **when** (for example "19 hr. ago", date and time below;
  orange when it is older than 7 days, red when there is no backup at all),
  **size** (and whether it was automatic or manual), **name** (and how many
  backups are stored) and **location** (for example "This system · NAS", with
  the next automatic backup below, or the locations where it failed). It is
  read once a minute at most and every 5 minutes while the page is open. A click
  opens the backup page. At 600 px width the four values stand two by two.
* **Show an overview box (counters)** - a third box in the style of the system
  monitor, with its own **position** (at the top - below system monitor and
  backup - or at the end). Under **What is counted** you pick the counters:
  devices (below: how many are unreachable - all their entities unavailable -
  and how many are disabled), entities (below: how many are unavailable),
  integrations (below: the number of entries and how many fail to set up),
  apps (only with the Supervisor; below: the memory of the running apps and
  the disk space of app data and configuration, read every 30 minutes),
  automations (below: how many are on), scenes (below: when one was last
  activated), scripts (below: how many are running, else when one last ran),
  custom cards (dashboard resources of type JavaScript module; below: all
  resources), blueprints (below: automation and script), users (without the
  system users; below: the administrators) and tokens (your own long-lived
  access tokens; below: when one was last used). Devices, entities, automations, scenes and scripts come
  straight from Home Assistant; the rest is asked once when the page opens and
  every 5 minutes - administrators only, a value Home Assistant does not hand
  out stays "–". A click on a counter opens its page.

**Devices & services as a list.** *Settings › Devices & services* shows the
integrations as a grid of cards. With **Show the integrations as a list instead
of a grid**, each integration gets a slim row of its own: name on the left,
count and symbols on the right.

* **Row height** (56 px by default, at least 32) and **gap between rows**
  (8 px by default). A row with an error message needs a little more room.
* **Maximum width of the list** - 0 means the full width, a value centers a
  narrower list.
* **Columns** *1 / 2 / 3* - the rows stand side by side in two or three columns
  of equal width; 1 is Home Assistant's normal list. On a narrow screen
  the list drops to fewer columns by itself; a column never gets narrower than
  260 px. Also applies to the Apps list.
* **Border width**, **corner radius** and **border color** of the rows. Left
  empty, the row looks as Home Assistant draws it; 0 is a real value (no
  border, sharp corners). *Set each side separately* and *Set each corner
  separately* give four values each; a side or corner left empty takes the
  overall value, or Home Assistant's own if there is none.
* **Border color for problems** - integrations with a setup error or that are
  not loaded get a colored border from Home Assistant (red or orange). Here
  you pick your own color for them. The normal border color does not touch
  these rows, so a problem stays visible.
* **Shadow of the rows** (1.5.7, in the group *Border, shadow and corners of
  the rows*) - left empty, the rows keep the card shadow of your theme. With
  *No shadow* (`none`) it disappears, which helps when the list is built as
  plain columns; any other `box-shadow` can be typed in or put together with
  *Design the shadow* (templates, direction, distance, blur, spread, color,
  opacity, inset). Clear the field to go back to the theme. Also applies to the
  Apps list and to the frame of the entries on the page of an integration.
* **Mouse hover** - the color the whole row takes on under the mouse, and its
  opacity (0-100 %). Left empty, Home Assistant's own effect stays.
* The preview shows grid and list side by side in miniature, including one row
  with a problem.

**Apps as a list.** Under the list view there is a checkbox **Use the list view
for apps as well**. Switched on, the *Apps* page (formerly add-ons) turns into
the same slim rows: icon, name and description on the left (the description is
cut off with "..." when the row is narrow), update / pre-release tags and the
status on the right. Height, gap, maximum width, border, shadow, corners and hover are
the ones of the list above - there is no second set of fields. The checkbox only
has an effect while the list view is on. The page *Install app* is not touched.

**Page of an integration.** Also under the list view: **Style the page of an
integration as well** (on by default). The entries on the page of a single
integration (Home Assistant 2026.10) get border, shadow, corners, border and
problem color, background, gap and hover of the list. The hover colors the rows
you can click there (1.5.7): the devices and the row *x devices*; the row of the
entry itself is not a button in Home Assistant and stays as it is. Below it **Row height on the integration
page** sets the height of the entries, devices and sub-entries there on its own
(32-120 px, 0 = like Home Assistant). **Background on errors** and **Background
when not loaded** (1.5.4) color the entries that need attention: Home Assistant
fills an entry with an error (e.g. a failed setup) red and one that is not
loaded or failed to unload orange - here you pick your own color or gradient;
empty keeps Home Assistant's. **Opacity of both backgrounds** (0-100 %) tones
a strong color down for both at once. While the checkbox is on, the preview of
*Devices & services* shows a small integration page below the list (1.5.5):
an entry with an error and two devices, one that is not loaded and a normal
hub - with border, shadow, corners, colors, background, gap, row height and the
backgrounds for problems as set; the mouse hover works there on the device rows
too (1.5.7).

**Tables: group headers and rows.** Tables in Home Assistant (automations, entities,
helpers, devices, ...) can be grouped, and the group header ("Ungrouped", the
name of an area, ...) is a row of its own. A card of its own sets how that row
looks: **background**, **text color**, **font size** (px) and **font weight**.
Empty and 0 mean "as Home Assistant draws it" (page background, medium weight).
With a color of its own the groups are easy to tell apart in a long list. The
preview shows a small table with two groups. Grouping itself is switched on in
the table.

Below that, under **Rows**, the rows of all tables:

* **Row color** - the background of every row. Empty keeps Home Assistant's.
* **Colour of every second row** - stripes make a long table easier to read.
  Empty means no stripes.
* **Mouse Hover** and **Hover opacity (%)** - the colour of the row under the
  mouse (0-100 %). Empty leaves Home Assistant's own effect.
* **Font size (px)** - 0 means as Home Assistant draws it, otherwise 10 to
  24 px. The row height does not change.
* A selected row keeps the colour Home Assistant gives it.

**Export and import.** The card *HA-Settings* on the page *Export / Import*
saves all HA-Settings as a
`.json` file (`ha-style-hub-settings-DATE.json`) and reads such a file back in -
by choosing the file or by pasting its text. A complete HA Style Hub export
works too; only its `settings` part is read. Keys that are missing fall back to
the default, unknown ones are ignored, and nothing is saved until you press
*Save*. Sidebar, theme and header are not touched.

> These functions work on the structure of the pages as found in the Home
> Assistant source (a `.icon-background` element in the navigation list; the
> integration cards with a header and an action bar; the cards of the Apps page;
> the `.group-header` row and the rows inside `ha-data-table`; the cards and
> the navigation list of `ha-config-dashboard`). They only touch those
> elements, only on pages under `/config`, and only in the browser where the
> page is open. Should a later Home Assistant version change the structure,
> nothing breaks - the pages simply stay as Home Assistant draws them.
> A card whose inner structure is not recognised keeps its normal height.

#### Desktop view (1.6.4)

> **A different way to use Home Assistant:** finally several windows open in
> Home Assistant at the same time - without jumping between browser tabs.
> Settings, dashboards, automations and tools sit side by side on one desktop.

![Switching the desktop view on and using it: start menu, docked windows, Explorer and Tetris](docs/img/en/desktop-demo.gif)

Instead of the Settings page a desktop like on a PC: a click on *Settings*
in the sidebar opens a desktop with a taskbar, a start menu, windows and
widgets. The pages themselves stay the pages of Home Assistant - they open as
programs in windows.

![Desktop view](docs/img/en/desktop.webp)

**Switch it on per browser.** Tick *Use the desktop view in this browser* on
the sub-page *HA-Settings › Desktop* - the Settings page leads there with the
button *Set up the desktop*. The same switch sits on the info page under
*This device*. The tick is stored in this browser only,
so the PC can show the desktop while phone and tablet keep the normal
Settings page. Below a window width of 900 px the normal page always stays.
How the desktop looks (taskbar, programs, widgets) is stored in Home
Assistant and applies to every browser that uses it.

* **Start button** with the Home Assistant logo: the start menu lists every
  page of the settings, the pages under *System*, all dashboards and panels
  and the tools - with search and categories. *Recently used* lists the
  programs opened last (per browser). At the bottom: the user,
  *Customize desktop* (opens *HA-Settings › Desktop*), *Restart* and
  *Leave desktop* (goes to the start page; the next click on *Settings*
  brings the desktop back). Dark or light follows Home Assistant. Pinning,
  colours and the other entries of the right-click menu keep the start menu
  open. **Your own order** (1.6.5): drag a program to another place in its
  category - with a finger press long first, then drag. The right-click menu
  has *Order* for the same (to the start, one place forward, back to the
  default order). *Recently used* always follows the use.
* **Open windows are remembered**: who leaves the desktop (or reloads the
  page) finds the same programs in the same place again on return - with
  size, position, maximised or docked state and the page they showed. This
  is stored per browser. Dashboards can be edited in a window as well - the
  card editor of Home Assistant keeps you on the desktop.
* **Right-click** (or a long press on touch) on a program: *Open*, *Open in
  new window*, *Pin to taskbar*, *Add to desktop* and *Symbol color* - 12
  colours to make important programs easy to find. A right-click on the
  desktop leads to *Add widget*, *New folder*, *Tools*, *Windows* (show the
  desktop, close all) and *Customize desktop*. Since 1.6.5 longer lists open
  as submenus next to the entry like in an operating system - by hovering, by
  a click or tap or with the arrow keys.
* **Windows**: move them by the title bar, resize them at every edge,
  minimise, maximise (also by a double click on the title bar); dragged to
  the top edge a window is maximised, to the left or right edge it is docked
  to that half.
* **Taskbar** (*HA-Settings › Desktop › Taskbar*): at the bottom or at the
  top, programs on the left, centred or on the right, height 36 to 72 px
  (the symbols and the clock on the right grow with it), own colour or
  *Transparent*. Pinned programs are sorted by drag and drop
  right in the taskbar. Pointing at a program shows its name at once and, for
  an open window, a small **preview** (1.6.5): click it to bring the window to
  the front or close the window with the cross. The preview is a still of the
  window; for games, YouTube and PixelFlop it shows their symbol or the picture
  of the video. *Preview of the windows* switches it off - the name stays.
* **Symbols on the desktop** lie in a grid; drag them to another place - on a
  taken place the two swap.
* **Tools** (start menu › *Tools*):
  * *Calculator* - point before line, percent, keyboard input.
  * *Notes* - simple notes with search, saved while typing in Home Assistant
    (`.storage/ha_style_hub.notes`) and the same in every browser.
  * *Screenshot* - a picture of the browser tab, optionally delayed and with
    the tool window hidden, saved as PNG in the local media folder under
    `ha-style-hub` (*Media › ha-style-hub*). Browsers only allow screen
    capture over https or localhost.
  * *Draw* - a simple drawing program: pen, marker, eraser, line, arrow,
    rectangle and ellipse, ten colours plus one of your own, stroke width,
    undo/redo (Ctrl+Z / Ctrl+Y). Paint on a white page or on an opened image
    (a screenshot, a drawing or a picture from your computer) and save it as
    PNG in *Media › ha-style-hub* or download it. Works with mouse, pen and
    finger.
  * *PixelFlop* (1.6.5) - an image editor for more than Draw can do: layers
    with opacity and blend mode, selections, crop, text, shapes, fill,
    filters, undo/redo and export as PNG or JPG. Open a picture from
    your computer with the menu or by drag & drop. The switch *Image | 3D*
    opens an area for simple 3D objects: box, cylinder, sphere, dome, cone,
    pyramid, wedge, tube, ring and text, moved, rotated and scaled with
    handles or exact numbers, joined, cut out or intersected. The result is
    exported as STL (for a 3D printer for example) or becomes an image layer;
    the outline of an image layer becomes a body. *Save Project* keeps layers
    and bodies in a `.pixelflop` file in your downloads to continue later.
    Five themes: *Dark*, *Light*, *Lite*, *Lite Dark* and *Modern*. It runs
    walled off in its own sandbox, works without the internet and remembers
    language, theme and the ruler unit per browser. Closing the window asks
    first when something is not saved or exported yet.
    This is a **reduced Lite version**. The full program for macOS, Windows
    and Linux is available on GitHub: [PixelFlop](https://github.com/jayjojayson/PixelFlop).
  * *Explorer* - a file manager in the style of the Windows 11 Explorer for
    the configuration folder of Home Assistant. Further storage locations
    (`media`, `share`, `ssl` and your own folders, see below) and hidden files
    and folders such as `.storage` are switched on with the gear in the
    Explorer or under *HA-Settings › Desktop › Explorer*. Copy, cut and paste (also Ctrl+C /
    Ctrl+X / Ctrl+V), move by drag & drop (Ctrl = copy), new folder or file,
    rename (F2), delete (asks once more - there is no recycle bin), upload
    (button or drag & drop from your computer) and download. The full path of
    the folder or the selected file is always shown at the bottom and can be
    copied. Views: large icons, medium icons, tiles, list and details
    (sortable columns); pictures show a preview. Back, forward, up, a
    breadcrumb you can click or type into and a search in the folder.
    A click on a picture opens the **picture view** over the desktop
    (previous/next, zoom, move, rotate, open in Draw, download, delete). Code
    files (YAML, JSON, HTML, JS, CSS, Python, text …) open in the **File
    editor** of Home Assistant in a desktop window with the file loaded;
    another file goes into the same window. This needs Home Assistant OS or
    Supervised with the app *File editor* (a stopped app can be started from
    the Explorer); without it - or for locations the app may not open
    (option `enforce_basepath`) - the file is shown read-only. Only
    administrators can use the Explorer; the server checks the storage
    locations and hidden entries on every request.

    | Location | What it is | Changes |
    | --- | --- | --- |
    | `config` | configuration of Home Assistant - always there | yes |
    | `media` | media folder, network storage of the kind *Media* included | yes |
    | `share` (1.6.5) | shared folder for apps, network storage of the kind *Share* included | yes |
    | `ssl` (1.6.5) | certificates and their keys | view and download only |
    | your own folders (1.6.5) | every folder you release in `configuration.yaml` with `allowlist_external_dirs` or as a further entry of `media_dirs` | yes |

    The Explorer sees what Home Assistant itself sees. On Home Assistant OS
    these are the first four. `/addons` and `/addon_configs` are not passed on
    to Home Assistant there - they are only offered in installations where
    they exist. Your own folders have to be visible to Home Assistant too (in
    a container as a volume):

    ```yaml
    homeassistant:
      allowlist_external_dirs:
        - /mnt/nas
    ```
  * *Games* (1.6.5) - twelve games: Tetris,
    Defender, Asteroids, Centipede, Pac-Man, Space Invaders, Snake,
    Mastermind, Minesweeper, Frogger, 2048 and *SEKTOR NULL 3D*, a 3D shooter
    in a polar station (needs WebGL 2, keyboard and mouse and a graphics card
    that can do a bit). Pick a game in the window, *All games* goes back, the
    buttons on the right show it in full screen or start it again. The
    games run walled off in their own sandbox - they cannot reach Home
    Assistant and load nothing from the internet. Most of them can be played
    with the keyboard, mouse or finger (Snake only with the keyboard, SEKTOR
    NULL 3D with keyboard and mouse).
  * *YouTube* (1.6.5) - search for videos and watch them in a desktop window:
    type a search at the top, click a result and it plays right there; the
    arrow leads back to the results. The link of a video, a Short, a playlist
    or a channel works as well - paste it or drag it
    into the window. Favourites and the videos watched last are kept per user
    in Home Assistant. Every entry has a cross to remove it, *Clear history*
    removes all watched videos. Minimised, the sound goes on.

    **Channels without an API key.** Paste the link of a channel
    (`youtube.com/@name`, `/channel/…`, `/c/…`, `/user/…` or just `@name`): it
    shows the newest videos and is remembered. The overview then lists your
    channels and *New from your channels* - the newest videos of all of them,
    fresh ones marked *NEW*. Up to 30 channels per user; the videos come from
    the public feed YouTube offers for every channel (the newest 15, refreshed
    at most every 15 minutes).

    **Set up the search once.** YouTube requires an API key of your own for
    searching. It is free and normally allows 100 searches a day (*Load more*
    counts as one). The first search - or the gear in the window - shows the
    way: enable the
    [YouTube Data API v3](https://console.cloud.google.com/apis/library/youtube.googleapis.com)
    in a Google project, create an API key under
    [Credentials](https://console.cloud.google.com/apis/credentials) and paste
    it. Restrict the key to the *YouTube Data API v3* but not to websites,
    because Home Assistant itself sends the request. The key is checked when
    saving, works for all users of the installation and can be deleted there
    again. Without a key links and channels still work and a search can be opened
    in a new tab.

    Security: only the official player (`youtube-nocookie.com/embed`) is
    loaded, in a sandboxed frame of a foreign origin - it cannot reach the
    page, the login or the data of Home Assistant and cannot redirect it. The
    address is built from the checked ID only; other websites cannot be
    opened. The search runs on the server: the key is kept in
    `.storage/ha_style_hub.youtube`, is never sent to a browser and is not
    part of an export; results are only shown as text. Channels are looked up on
    the server too: it only asks fixed addresses of `www.youtube.com` - once the
    public page of the channel to find its ID, then its feed. YouTube learns the
    search terms and the address of your Home Assistant (host only, without
    path) because the player demands it. Videos whose owner forbids embedding
    do not appear in the search; for links to them there is *Open on YouTube*.
  * *Radio* (1.6.5) - opens the *Radio Browser* in the media browser of Home
    Assistant. The entry appears when the integration *Radio Browser* is set
    up. **The radio plays on** when its window is closed: a symbol next to
    the clock opens the player, a right-click on it offers pause, next
    station, favourite and off. Leaving the desktop keeps the station too -
    a small floating player controls it there; drag it by mouse or touch to
    any place, a tap opens the whole player. Loading the page again ends it. *HA-Settings › Desktop › Desktop › Radio plays on*
    switches this off.
* **Folders**: right-click on the desktop › *New folder*. A folder gets a
  name, an icon and a colour and holds programs and files. Drag a program
  onto the folder (or right-click › *Put into folder*), drag it out again
  onto the desktop. Files are uploaded with the button or by drag & drop
  from your computer (onto the folder window or the folder on the desktop);
  screenshots and drawings can be moved in. The files live in the media
  folder under `ha-style-hub/folders/` - deleting a folder puts its programs
  back on the desktop and its files back into *Media › ha-style-hub*.
* **Next to the clock**: notifications, updates, repairs, processor, memory,
  the user and a strip that shows the desktop, plus up to four entities. A
  click on the clock opens a calendar.
* **Radio as a widget** (1.6.5): right-click on the desktop › *Add widget* ›
  *Radio*. A player in the colours of the station logo with a **tuning dial**:
  drag it, use the mouse wheel or the arrow keys and the next station snaps
  under the needle. The dial holds your favourites (the heart), without any it
  shows what you heard last and popular stations. The list button opens the
  *Radio Browser* inside the widget: favourites, recent, popular, nearby,
  countries, languages and genres - swipe the bar, drag it or use the mouse
  wheel. Artist and title of the running song appear when the station sends
  them. The search looks through your own
  country (as set in Home Assistant) and the popular stations, inside a
  folder through that folder. Playback runs in this browser or on a media
  player of Home Assistant that can browse and play media. There is a volume
  slider, a sleep timer (15 to 120 minutes, fades out) and the media keys of
  the keyboard work. Favourites and history are stored per user. The bars
  above the dial are decoration, not a measurement of the sound. Stations
  that only offer an unencrypted stream may stay silent when Home Assistant
  is opened over https - browsers block that.
* **Widgets**: system monitor, updates, repairs, entities, a clock and
  cameras - added
  in the panel or with a right-click on the desktop, moved by their title bar.
  Like the symbols they sit on a grid and never overlap: widgets stack in
  columns, a dragged widget shows its future place and the others make room;
  if a widget grows (more updates) or is collapsed with the arrow in its
  title bar, the widgets below move along. Every widget uses the same sizes
  (*Small*, *Medium*, *Large*, *Extra large*). The system monitor can hide
  its history and the bar of the storage (right-click › *Show history and
  bar*).
* **Cameras as widgets** (1.6.5): right-click on the desktop › *Add widget* ›
  *Camera* and pick one of your cameras - Reolink, ONVIF, generic … every
  `camera` entity works. The picture runs live in the player of Home Assistant
  itself: WebRTC if the camera and Home Assistant offer it, otherwise HLS or
  MJPEG. A click on the picture opens the camera large in its own window with
  sound control and full screen. In the right-click menu of the widget you
  choose another camera or switch from live video to a still every 10 seconds
  (saves data and power). A collapsed widget and a minimised window load no
  video.
* **Cards from Home Assistant as widgets**: right-click on the desktop ›
  *Add widget* › *Card from Home Assistant …* opens the card menu of Home
  Assistant - the same as in a dashboard, including your own cards from HACS.
  Choose a card, set it up in the card editor of Home Assistant (visual or
  as code) and watch the preview; an optional title and four widths
  complete it. The pencil in the title bar of the widget (or a right-click ›
  *Edit card*) opens the editor again. In the panel (*HA-Settings › Desktop › Widgets*) cards are added and
  edited the same way. A card may be up to 50 KB, all cards together 200 KB.
  Styles of UIX or card-mod (`uix:` / `card_mod:` in the YAML) work as in a
  dashboard.
* **Desktop**: one background colour or two as a gradient with its
  direction, a background image (a path in Home Assistant such as
  `/local/wallpaper.jpg` or an `http(s)` address), the Home Assistant logo in
  the middle and on request the sidebar of Home Assistant next to the
  desktop.
* **Particles** (1.6.5, *HA-Settings › Desktop › Particles*): animated
  particles above the background colour, the gradient or the background image,
  below symbols, widgets and windows. Five templates - *Network*, *Stars*,
  *Snow*, *Bubbles* and *Polygons* - and every setting on its own: number,
  shape (circle, square, triangle, polygon, star or your own image), colour or
  random colours, size, opacity, outline, connecting lines, speed, direction,
  behaviour at the edge and what happens when you point (connect, enlarge, push
  away) or click on the free desktop (add, remove, enlarge, push away). The
  preview in the panel shows it live. They pause while a maximised window
  covers the desktop or the tab is in the background and stand still when the
  system asks for reduced motion. The particles are based on
  [particles.js](https://github.com/VincentGarreau/particles.js) by Vincent
  Garreau, see [Credits](#credits).

![Start menu](docs/img/en/desktop-start.webp)

| Particles above the background | Preview of a window in the taskbar |
|---|---|
| ![Desktop with animated particles](docs/img/en/desktop-particles.webp) | ![Preview of a window above the taskbar](docs/img/en/desktop-preview.webp) |

![Tools: calculator, notes and screenshot](docs/img/en/desktop-tools.webp)

| Draw | A folder with programs and files |
|---|---|
| ![Draw - the drawing program of the desktop](docs/img/en/desktop-draw.webp) | ![Folder with programs and files](docs/img/en/desktop-folder.webp) |

| Explorer: doorbell pictures in the media folder | Explorer in the details view |
|---|---|
| ![Explorer with large icons and the path at the bottom](docs/img/en/desktop-explorer.webp) | ![Explorer with sortable columns and the storage locations](docs/img/en/desktop-explorer-details.webp) |

![The picture view of the Explorer](docs/img/en/desktop-viewer.webp)

| PixelFlop | Games |
|---|---|
| ![PixelFlop - the image editor of the desktop](docs/img/en/desktop-pixelflop.webp) | ![Games on the desktop](docs/img/en/desktop-games.webp) |

![Radio as a widget with the tuning dial, the station list and the player next to the clock](docs/img/en/desktop-radio.webp)

![PixelFlop - simple 3D objects in the theme Modern](docs/img/en/desktop-pixelflop-3d.webp)

| Cards from Home Assistant as widgets | Card menu and card editor of Home Assistant |
|---|---|
| ![Thermostat, weather and tile card on the desktop](docs/img/en/desktop-widgets.webp) | ![Card editor with preview, title and width](docs/img/en/desktop-cards.webp) |

| Two windows side by side | Right-click: pin, put on the desktop, colour |
|---|---|
| ![Two windows docked to the halves of the screen](docs/img/en/desktop-windows.webp) | ![Context menu of a program with symbol colours](docs/img/en/desktop-pin.webp) |

| Cameras live on the desktop | Submenus of the right-click menu |
| --- | --- |
| ![Two camera widgets and a camera in its own window](docs/img/en/desktop-camera.webp) | ![Right-click menu with the submenus for widgets and cameras](docs/img/en/desktop-menu.webp) |
| **Light mode, taskbar at the top, gradient and calendar** | **HA-Settings › Desktop in the panel** |
| ![Light desktop with the taskbar at the top](docs/img/en/desktop-light.webp) | ![Settings of the desktop view in the panel](docs/img/en/panel-desktop.webp) |

> **Several windows at the same time** (on by default): the first program
> shows the real page in its window - light and fast. Every further window
> loads Home Assistant once more with its own connection, like a second
> browser tab. That needs memory and takes a few seconds. On weak devices -
> e.g. a Raspberry Pi 4 as server or as display - switch it off; then a
> program replaces the page in the one window.

The desktop lives in its own file (`ha-style-hub-desktop.js`) that a browser
only loads when the desktop is switched on there.

### Radio card for dashboards (1.6.5)

The radio of the desktop as a card for every dashboard. *Edit dashboard › Add
card*, search for **HA-Style-Hub-Radio** - nothing has to be added under
*Resources*. The stations come from the integration *Radio Browser* of Home
Assistant; when it is missing the card links to its setup.

| Card with station list | Floating above the dashboard |
|---|---|
| ![The card HA-Style-Hub-Radio with tuning dial and station list](docs/img/en/radio-card.webp) | ![The floating radio card at the bottom right of a dashboard](docs/img/en/radio-card-floating.webp) |
| **Collapsed to a slim bar** | **The card editor** |
| ![The floating radio card collapsed to a bar with station and song](docs/img/en/radio-card-folded.webp) | ![The editor of the radio card in Home Assistant](docs/img/en/radio-card-editor.webp) |

* **One player everywhere**: card, widget on the desktop, the symbol next to
  the clock and the small floating player control the same radio with the same
  favourites. Playback runs in this browser or on a media player of Home
  Assistant.
* **Floating**: the player lies above the page. Drag it by its title bar or by
  the collapsed bar to any place - by mouse or touch, every browser remembers
  its own. In edit mode and inside the windows of the desktop view the card
  sits at its normal place.
* **Collapsible**: the arrow at the top right folds the card into a slim bar
  with station, song, play and next station.
* **Artist and title**: many stations send them along with the stream. A
  browser cannot read them, so Home Assistant opens the stream of the running
  station for a moment about every 15 seconds, reads the title and hangs up.
  Only public addresses are allowed, nothing in your home network. Stations
  that send no title show none and song lyrics are not part of the streams.
* **No card on the page?** While the radio plays the small floating player
  appears on every other page. *HA-Settings › Desktop › Desktop › Radio plays
  on* switches this off; then the radio ends when you leave the card.

Everything can be set in the card editor. In YAML:

```yaml
type: custom:ha-style-hub-radio
title: Kitchen            # empty: Radio
floating: true            # default false
position: bottom-right    # bottom-/top- with left, center or right
width: 340                # 260 to 560, floating only
collapsed: false          # start as a slim bar
background: station       # or theme: the card background of your theme
tab: fav                  # first list: fav, recent, popular, local, country, language, tag
media_player: media_player.kitchen   # default for playback, empty: this browser
show_song: true
show_equalizer: true
show_dial: true
show_volume: true
```

## How it works

HA Style Hub has two halves:

* a **Python backend** that stores the configuration in `.storage`, serves it
  over the websocket API and delivers the JavaScript files
* a **frontend module** that is loaded on every page, walks the shadow DOM down
  to `ha-sidebar` and adopts generated stylesheets into the relevant shadow roots

The order is **not** produced by moving DOM nodes — the entries are laid out in a
CSS grid and sorted with the `order` property. That keeps Home Assistant's own
rendering intact and survives every re-render without further work.

> **Thanks to UIX:** the way the stylesheets get into the shadow roots at the
> right moment - wait for `customElements.whenDefined`, then hook the element's
> `updated` method - follows the approach of [UIX](https://github.com/Lint-Free-Technology/uix),
> the successor of card-mod. UIX does not have to be installed.

## Uninstall

Remove the integration under *Settings → Devices & services*. The stored
configuration is deleted with it and the sidebar returns to its stock state
after a reload.

---

## Changelog

All changes of every version are in [docs/changelog.md](docs/changelog.md) (German: [docs/changelog_de.md](docs/changelog_de.md)).

## Credits

* **[UIX](https://github.com/Lint-Free-Technology/uix)** (UI eXtension, the
  successor of card-mod, MIT license) - the way HA Style Hub brings its
  stylesheets into the elements of Home Assistant follows its approach. This is
  used in many places: the header of the dashboards, the settings pages,
  Devices & services, apps, profile and tables. Many thanks for the groundwork! UIX does not have to be installed.
* **[particles.js](https://github.com/VincentGarreau/particles.js)** by
  **[Vincent Garreau](https://vincentgarreau.com)** (MIT license) - the
  animated particles of the dashboards and the desktop. HA Style Hub ships an adapted
  version (`www/ha-style-hub-particles.js`, license text and list of changes in
  the file). Many thanks for this great project!
* **[three.js](https://github.com/mrdoob/three.js)** (MIT license) and
  **[N8AO](https://github.com/N8python/n8ao)** (CC0) draw *SEKTOR NULL 3D*; its
  font is **Saira Condensed** (SIL Open Font License 1.1).

## License

MIT — see [LICENSE](LICENSE).
