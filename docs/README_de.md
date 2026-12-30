<p align="center">
  <img src="logo.png" alt="HA Style Hub Logo" width="160">
</p>

<h1 align="center">HA Style Hub</h1>

<p align="center">
  <a href="https://hacs.xyz"><img src="https://img.shields.io/badge/HACS-custom-orange.svg" alt="HACS"></a>
  <a href="https://github.com/jayjojayson/HA-Style-Hub/releases"><img src="https://img.shields.io/badge/version-1.6.5-blue.svg" alt="Version"></a>
  <a href="https://github.com/jayjojayson/HA-Style-Hub/actions/workflows/validate.yml"><img src="https://github.com/jayjojayson/HA-Style-Hub/actions/workflows/validate.yml/badge.svg" alt="Validate"></a>
  <a href="https://github.com/jayjojayson/HA-Style-Hub/releases"><img src="https://img.shields.io/github/downloads/jayjojayson/HA-Style-Hub/total.svg" alt="Downloads"></a>
  <a href="https://github.com/jayjojayson/HA-Style-Hub/blob/main/LICENSE"><img src="https://img.shields.io/github/license/jayjojayson/HA-Style-Hub.svg" alt="License"></a>
  <a href="README_de.md"><img src="https://img.shields.io/badge/Sprache-Deutsch-red.svg" alt="Deutsch"></a>
  <a href="../README.md"><img src="https://img.shields.io/badge/language-English-blue.svg" alt="English"></a>
</p>

<p align="center">
Wenn euch die App gefällt, würde ich mich über eine Sternebewertung ⭐ freuen. 🤗
</p>

<div align="center">

[![Buy Me a Coffee](https://img.shields.io/badge/Ko--fi-Buy%20Me%20a%20Coffee-darkgreen?style=flat&logo=ko-fi&logoColor=white)](https://ko-fi.com/jayjojayson)
[![Support](https://img.shields.io/badge/%20-Support%20Me-darkgreen?style=flat&logo=paypal&logoColor=white)](https://www.paypal.me/quadFlyerFW)
</div>

Die Seitenleiste von Home Assistant über eine grafische Oberfläche einrichten:
Reihenfolge, Namen, Icons, Sichtbarkeit, ein **mehrspaltiges Grid-Layout** und
das komplette Aussehen — inklusive *Einstellungen*, *Benachrichtigungen* und
*Benutzereintrag*, die Home Assistant sonst fest am unteren Rand verankert.

📖 **Dokumentation: <https://jayjojayson.github.io/HA-Style-Hub/de.html>** · 🇬🇧 **English guide: [README.md](../README.md)**

<details>
<summary>🎬 <b>HA Style: Be creative, just one more pixel!</b> · das Animationsvideo</summary>

<br>

Das Essen wird kalt, die Kopfzeile schwebt noch ein Stück höher und eigentlich
wollten alle nur kurz eine Farbe ändern. Zwei Minuten Animation mit eigenem
Song - für alle, die ihr Home Assistant nie ganz fertig gestylt haben. Ein Klick
auf das Bild öffnet das Video.

[![Animationsvideo: Just One More Pixel](img/one-more-pixel-play.webp)](https://jayjojayson.github.io/HA-Style-Hub/de.html#one-more-pixel)

</details>

## Funktionen

* **Grid-Layout** mit 1 bis 4 Spalten (ausgeklappt) und 1 bis 3 Spalten (eingeklappt)
* **Freie Reihenfolge** per Drag and Drop, auch für Einstellungen, Benachrichtigungen und Profil
* **Gruppen** mit Name, Icon, Schrift- und Icongröße, Rahmen, Eckenradius, Höhe,
  Einrückung der Einträge und Abstand darunter (1.6.0) und wahlweise
  Großbuchstaben, die Einträge der Seitenleiste zusammenfassen – ihr Name
  verschwindet im eingeklappten Zustand
* **Infozeilen**: eine zweite Zeile unter jedem Eintrag – CPU und RAM, Zeit seit
  dem letzten Backup, aktive Automationen und mehr aus einer Auswahl oder einem
  eigenen Template von Home Assistant, live aktualisiert
* **Gruppen zuklappen**: Einträge lassen sich einer Gruppe zuordnen – per
  Auswahl am Eintrag oder per Drag nach rechts – und mit einem Klick auf ihren
  Namen zusammenklappen; seit 1.6.0 auf Wunsch auch in der eingeklappten
  Seitenleiste
* **PopUp-Links**: ein Eintrag der Seitenleiste, der ein Fenster mit mehreren
  Seiten öffnet — Dashboards, Panels oder Seiten der Einstellungen —, um eine
  lange Seitenleiste zu bündeln, mit einer Lovelace-Karte aus deinem
  Dashboard (YAML) oder mit dem Inhalt einer Webseite
* **Weblinks**: Einträge der Seitenleiste und Kacheln eines PopUps können auch
  auf eine beliebige Webseite zeigen — sie öffnet in einem neuen Tab
* **Hinweise bei Bedarf**: die Erklärungen bei den Feldern lassen sich einzeln
  über ein kleines Info-Symbol einklappen (der Browser merkt sich welche); ein
  Haken auf der Info-Seite blendet sie alle aus
* **Umbenennen** und **eigene Icons** für jeden Eintrag
* **Ausblenden** einzelner Einträge — für alle oder nur für einzelne Benutzer
  (auch Gruppen, Links und PopUps)
* **Breite** getrennt für den ein- und ausgeklappten Zustand
* **Aussehen**: Hintergrund und Farbverläufe (über die Oberfläche zusammengestellt),
  Hover-Farben, Text- und Iconfarben, Schriftgröße und -stärke, Icongröße,
  Eckenradius, Rahmen
* **Scrollbalken** der Seitenleiste ausblendbar
* **Pro Eintrag**: eigene Text-, Icon- und Hintergrundfarbe sowie Spaltenbreite
* **Rahmen je Seite** und **Eckenradius je Ecke** einzeln einstellbar
* **Benachrichtigungsfenster** auf Wunsch im gleichen Design wie die Seitenleiste
* **Theme-Editor**: erzeugt ein echtes Home-Assistant-Theme aus 309 Variablen für
  Hell und Dunkel — darunter der Dashboard-Hintergrund (Farbe, Verlauf oder
  Bild) und die Zustandsfarben je Gerätetyp — mit fest stehender Live-Vorschau,
  Export als `.yaml` und Import bestehender Themes
* **Headermenu des Dashboards**: Farben und Verlauf, Deckkraft und
  Weichzeichner, Höhe, Rahmen, Ecken, ein Rahmen um jeden Button und Reiter,
  Icon- und Titelgröße, Farben der Reiter, der Stil des gewählten Reiters
  (Strich, Pille, umrandet, nur Text), die vier Button rechts, ein eigenes
  ausklappbares Menü ganz rechts, die Leiste oben oder unten — und ein
  Schalter, der die Leiste ganz ausblendet
* **HA-Settings**: Einstellungen für Home Assistant selbst: die Menüpunkte der
  Einstellungsseite als abgerundete Boxen in eigenen Farben und Größen,
  Geräte & Dienste (auf Wunsch auch Apps) als schmale Liste statt als Raster
  mit eigenem Schatten und Hover der Zeilen, eigene Farben und Schrift für die Gruppenköpfe der Tabellen, gestreifte
  Zeilen und die Einstellungsseite selbst: Reihenfolge, ausgeblendete
  Menüpunkte, eigene Namen, Untertitel und Symbolfarben je Punkt, Spalten,
  Kacheln, eine Favoriten-Leiste, ein Systemmonitor mit eigenen Entitäten, das
  letzte Backup mit *Backup jetzt erstellen* und eine Übersicht mit Zählern —
  Profilseite und die Seite einer Integration ziehen mit
* **Radio-Karte** (1.6.5): die Karte *HA-Style-Hub-Radio* für deine
  Dashboards - Sender aus dem *Radio Browser* mit Senderskala, Suche und
  Favoriten, Interpret und Titel des laufenden Songs, als normale Karte oder
  schwebend über der Seite, einklappbar zu einer schmalen Leiste
* **Desktop-Ansicht** (1.6.4): die Einstellungsseite als Desktop wie am PC -
  Taskleiste, Startmenü mit allen Seiten der Einstellungen, Programme in
  Fenstern (mehrere gleichzeitig - kein Springen mehr zwischen Browser-Tabs),
  Widgets (auch Kameras und Radio), Ordner, Tools (Taschenrechner, Notizen, Screenshot, Draw,
  PixelFlop, Explorer, Games, YouTube, Radio), animierte Partikel und ein
  Infobereich neben der Uhr. Je Browser
  einschaltbar: der PC zeigt den Desktop, Handy und Tablet die normale Seite
* **Farbpalette wählen**: Hauptfarbe wählen, und die Farben beider
  Theme-Modi werden daraus abgeleitet — mit gut lesbarem Text
* **Verlauf**: die letzten 10 gespeicherten Stände mit den Änderungen und dem
  Namen desjenigen, der gespeichert hat; ein Klick lädt einen früheren Stand
  zurück in die Seite
* **Schalter-Entitäten**: das Ausblenden der Kopfzeile und das der Seitenleiste
  gibt es auch als echte `switch`-Entitäten — für einen Knopf auf dem Dashboard
  oder für Automationen
* **Seitenleiste ausblenden**: die ganze Leiste verschwindet, das Panel bleibt
  unter `/ha-style-hub` erreichbar
* **Sidebar-Vorlagen**: Zeilen oder Kacheln, jeweils dezent oder kräftig –
  Raster und Aussehen der Seitenleiste mit einem Klick, in den Farben deines
  Themes
* **Theme-Vorlagen**: zwölf fertige Looks – Glas, Kontrast, Flach, Warm, Nord,
  Solarized, Catppuccin, Gruvbox, Dracula, Papier, OLED und myOwn (das Theme
  des Autors) –, die beide Modi mit
  einem Klick füllen und danach ganz normal weiter bearbeitet werden können
* **Formen mit einem Klick**: weiche, runde, kantige oder eckige Ecken für
  Karten und Bedienelemente, Knöpfe als Pille, weich oder kantig (1.6.2)
* **Schwebender Rahmen**: Auf breiten Bildschirmen steht Home Assistant in
  einem Rahmen mit runden Ecken, etwas vom Fensterrand abgerückt (1.6.2)
* **Dieses Gerät**: Dashboards auf einem Tablet vergrößern, kein Nachfedern,
  keine Textauswahl – nur für diesen Browser (1.6.2)
* **Diagnose**: Versionen, was HA Style Hub auf der Seite findet und welche
  anderen Werkzeuge die Seitenleiste verändern – zum Kopieren in ein Issue (1.6.2)
* **Bewegte Hintergründe**: wandernde Farbinseln, ein wandernder Verlauf oder
  ein langsamer Farbwechsel hinter dem Dashboard (1.6.0) – dazu animierte
  Partikel, vom Liniennetz bis zum Schneefall (1.6.5)
* **Bubble Card und Mushroom** mit je einem Haken ans Theme anbinden – Akzent,
  Ecken und Schriftgrößen folgen deinem Theme (1.6.0)
* **Neustart-Knopf** auf Wunsch im Raster — nur für Administratoren, mit
  Rückfrage in einem Fenster in der Optik deines Themes, das vorher die
  Konfiguration prüft
* **Export und Import** auf einer Seite: die komplette Konfiguration oder
  Sidebar, Theme (`.yaml`), Header und HA-Settings einzeln — als Datei oder
  über ein Eingabefenster
* **Live-Vorschau** — Änderungen sind sofort sichtbar, gespeichert wird erst auf Knopfdruck;
  *Vorher* zeigt zum Vergleich den gespeicherten Stand
* **Anklicken im Vorschaubild** — jede Seite zeigt ein nachgebautes Home Assistant;
  anklicken, was du ändern willst, und daneben stehen die Felder dazu — auf der
  Theme-Seite bis zum einzelnen Element (ein Schalter, eine Tabellenzeile, eine
  Diagrammfarbe)
* **Suche** über alle Einstellungen (auch nach Theme-Variablen), springt direkt zum Feld — `Strg K`
* **Änderungszähler** — ungespeicherte Änderungen je Bereich, geänderte Felder
  mit dem Wert von vorher
* **Sofortige Synchronisierung** aller offenen Browser nach dem Speichern
* **Kein Build-Schritt** — reines JavaScript ohne npm oder Bundler

## Voraussetzungen

* Home Assistant **2025.3 oder neuer**
* Home Assistant **2026.5 oder neuer** für die vollständige Kachelansicht
  (Icon über der Beschriftung)

## Installation

### HACS (benutzerdefiniertes Repository)

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=jayjojayson&repository=HA-Style-Hub&category=integration)

1. HACS → ⋮ → *Benutzerdefinierte Repositories*
2. `https://github.com/jayjojayson/HA-Style-Hub` als Kategorie *Integration* hinzufügen
3. **HA Style Hub** installieren und Home Assistant neu starten
4. *Einstellungen → Geräte & Dienste → Integration hinzufügen → HA Style Hub*

### Manuell

1. Ordner `custom_components/ha_style_hub` nach `config/custom_components/` kopieren
2. Home Assistant neu starten
3. *Einstellungen → Geräte & Dienste → Integration hinzufügen → HA Style Hub*

Danach erscheint der Eintrag **HA Style Hub** in der Seitenleiste und öffnet das
Konfigurationspanel.

## Bedienung

Seit 1.4.0 ist jede Seite des Panels eine **Bühne**: links ein nachgebautes
Home Assistant, rechts eine Spalte mit den Feldern. Du klickst im Bild an, was
du ändern willst — einen Eintrag der Seitenleiste, die Kopfzeile, eine Karte,
die Menüpunkte der Einstellungsseite — und rechts erscheinen die Felder dazu.
Das gewählte Element ist umrandet und beschriftet (*„Karten · ausgewählt“*).

* **Kopfleiste.** Die vier Bereiche **Sidebar**, **Theme**, **Header** und
  **HA-Settings**, daneben die Suche über alle Einstellungen. Rechts der Zähler
  der ungespeicherten Änderungen (*„3 ungespeichert“* bzw. *„Alles
  gespeichert“*), **Verwerfen**, **Speichern** und das **Uhr-Symbol** für den
  [Verlauf](#der-verlauf), danach die Symbole für **Export / Import** und
  **Info**.
* **Suche.** Sucht alle Einstellungen nach ihrer Beschriftung — auf der
  Theme-Seite auch nach dem CSS-Variablennamen (`Strg K`, am Mac `⌘ K`). Ein
  Treffer öffnet die Seite, klappt die Gruppe auf und markiert das Feld.
* **Tastatur.** `Strg S` speichert, `Strg Z` geht einen Schritt zurück (auch
  nach *Verwerfen*), `Strg Y` oder `Strg Umschalt Z` wieder einen vor — am Mac
  mit `⌘`. Tippen in einem Feld zählt als ein Schritt. In der Suche und in
  offenen Dialogen bleibt das Rückgängig des Browsers.
* **Änderungen sind sichtbar.** Ein geändertes Feld trägt einen Punkt und den
  Wert von vorher (*„geändert, vorher 2“*); Gruppen zeigen *„2 geändert“*, die
  Bereiche in der Kopfleiste zählen mit. Gruppen klappen auf und zu; der
  Browser merkt sich das.
* **Akkordeon.** Der kleine Symbol-Schalter neben *Einfach / Alle* (Theme,
  Header, HA-Settings) und neben dem Titel unter *Sidebar › Aussehen* bestimmt, wie Gruppen aufgehen: als Akkordeon (Standard)
  ist immer nur eine Gruppe offen — die, die du im Vorschaubild oder in der
  Spalte angeklickt hast —, einzeln bleiben mehrere offen. Der Browser merkt
  sich die Wahl.
* **Vorher.** Der Schalter unter jedem Vorschaubild zeigt zum Vergleich den
  gespeicherten Stand. Sobald du ein Feld änderst, geht er wieder aus.
* **Sidebar.** *Layout*, *Einträge* und *Aussehen* stehen oben in der
  Feldspalte. Unter *Einträge* klappt der gewählte Eintrag direkt in der Liste
  auf: Name, Icon, Spaltenbreite, die Farben als drei Kacheln (Icon, Text,
  Hintergrund — ein Klick öffnet das Feld), Ausblenden, nach oben / unten,
  Entfernen bei Gruppen und Links, *Zurücksetzen* auf den gespeicherten
  Stand. Ein Klick auf einen Eintrag im Vorschaubild wählt ihn aus, Ziehen dort
  sortiert um; jeder Eintrag hat seit 1.5.9 außerdem das Feld **Gruppe**:
  Gruppe wählen und der Eintrag rutscht an ihr Ende, *– keine –* nimmt ihn
  wieder heraus; in der Vorschau landet ein Eintrag, den du auf eine Gruppe
  ziehst, in ihr; in der Liste ziehst du wie bisher (nach rechts zum
  Zuordnen zur Gruppe darüber). Der Eintrag, den du bearbeitest, zeigt in der
  Vorschau seine eigenen Farben, auch wenn er die gerade geöffnete Seite ist
  (1.5.8) – in den anderen Reitern zeigt die Vorschau die aktive Seite so wie
  Home Assistant: eigene Farben unter *Aussehen › aktiver Eintrag* gehen vor,
  eine eigene Iconfarbe des Eintrags bleibt immer. Der Pfeil einer Gruppe,
  die sich zusammenklappen lässt, klappt ihre Gruppe auch in der Vorschau ein –
  zum Ausprobieren, gespeichert wird dabei nichts. In der eingeklappten
  Seitenleiste verschwinden Gruppen – mit **Gruppen auch eingeklappt zeigen**
  (1.6.0, *Layout › Verhalten*) bleibt eine Gruppe dort als schmale Zeile mit
  ihrem Icon (ohne Icon als Linie) und einem kleinen Pfeil; ein Klick klappt
  sie zu, genau wie ausgeklappt.
  **Vorlagen** (1.5.8, unter *Layout* und *Aussehen*): vier fertige Looks für
  die Seitenleiste – *Zeilen · Dezent*, *Zeilen · Kräftig*, *Kacheln · Dezent*
  und *Kacheln · Kräftig*. Eine Vorlage setzt das Raster (Spalten, Zeilen oder
  Kacheln, Abstände, Höhen, Breite) und das Aussehen; die Farben kommen aus
  deinem Theme (Primärfarbe, Text, Karten), darum passt jede Vorlage zu Hell
  und Dunkel. Titel, eigenes CSS, die Benachrichtigungen, *Layout › Verhalten*
  und alles, was an einzelnen Einträgen eingestellt ist, bleiben, wie sie sind.
  Gespeichert wird erst mit *Speichern*; *Verwerfen* oder `Strg Z` nimmt es
  zurück. Der Dialog markiert die Vorlage, die zu den aktuellen Werten passt. Unter *Aussehen* öffnet ein Klick auf einen Teil der
  Seitenleiste (Titel, Einträge, Badge, Benachrichtigungen, Hintergrund) seine
  Gruppe. Unter dem Bild: *Ausgeklappt / Eingeklappt*; unten in der Spalte
  *Layout* **Sidebar nicht anpassen** (1.6.0: HA Style Hub fasst die
  Seitenleiste gar nicht an – Header, Theme und HA-Settings wirken weiter, die
  Einstellungen der Seitenleiste bleiben gespeichert) und **Sidebar ganz
  ausblenden (kiosk-mode)**. Ein Klick auf den Header
  oder die Karten des Dashboards daneben führt auf die Seite Header bzw. auf die
  Theme-Seite (Karten). Auf den anderen Seiten steht die Seitenleiste
  eingeklappt neben dem Bild, wie in Home Assistant; ein Klick darauf oder auf
  *↖ Seite Sidebar* unten links im Vorschaubild (Theme, Header) führt auf die
  Seite Sidebar.
* **Theme.** Das Vorschaubild zeigt alle färbbaren Elemente: Karten, Regler und
  Badges, Zustandsfarben (Geräte, Klima, Sicherheit, Wetter), Tabelle,
  Eingabefelder, Statusfarben, Dialog und Code, Text und Schrift, Diagramm,
  Energie, Bedienelemente, Dashboard-Hintergrund. Ein Klick öffnet rechts die
  passenden Gruppen; *Einfach* zeigt nur diese, *Alle 24 Gruppen* alle. **Farbpalette wählen** und **Vorlagen** öffnen je einen
  Dialog. Unter dem Bild *Dunkel / Hell*, *Nach Hell kopieren* und *Diesen
  Modus leeren*; unten in der Spalte der Name des Themes, *Theme in Home
  Assistant eintragen* und *Gleich als Standard-Theme verwenden*. Ein Klick auf
  Seitenleiste oder Kopfzeile im Bild führt auf deren eigene Seite; die Karte
  *Card-Design* öffnet die Gruppe *Cards* (Rahmen, Farbe, Ecken, Schatten,
  Titelgröße aller Cards; seit 1.6.0 oben mit zwei Reglern: **Transparenz der
  Karten** – die Deckkraft von `--ha-card-background`, bei einem Verlauf
  gesperrt – und **Textgröße** – `--ha-font-size-scale`, 80 bis 130 %). In den Kacheln lässt sich jedes Element einzeln
  anklicken — Icons und Schalter, Badge, Regler und Chips, jede Zustandsfarbe,
  Tabellenkopf und Zeilen, Eingabefelder, Statusfarben, die Teile des Dialogs
  und jede Farbe im Code, Überschrift, Text und Link, Diagrammlinien, die 54
  Diagrammfarben, Energie-Balken und Legende, die Bedienelemente: alle Gruppen
  mit seinen Variablen gehen auf (auch mit Akkordeon), die Felder werden kurz
  markiert — wie ein Treffer der Suche. Die Kachel trägt den Namen des Elements
  (*„Dialog und Code: Eigenschaft · ausgewählt“*); ein Klick neben die Elemente
  wählt wie bisher die ganze Kachel.
* **Header.** Die Kopfzeile ist im Bild ausgewählt — wie bei den meisten
  Dashboards mit Reitern aus Icons, Text und Icon mit Text; ein Klick auf die
  Reiter oder die Buttons öffnet ihre Gruppe. *Einfach* zeigt nur die im Bild
  gewählte Gruppe aufgeklappt, *Alle Felder* klappt alle Gruppen auf (ein Klick
  ins Bild scrollt dann nur zu seiner Gruppe).
  **Vorlagen** (*Glas / Schlank / Abgesetzt*) als Dialog, **Position der
  Kopfzeile** (*Oben* / *Unten*, seit 1.5.6) und **Kopfzeile ganz
  ausblenden (kiosk-mode)** unten. *Unten* setzt die Leiste an den unteren
  Rand des Dashboards — praktisch auf Tablet oder Handy; der Inhalt hält den
  Abstand dann unten. Beim Bearbeiten eines Dashboards zeigt Home Assistant
  seine Werkzeugleiste wie gewohnt oben. Die Gruppe *Theme-Farben der Kopfzeile*
  enthält die Theme-Variablen der Kopfzeile (`--app-header-background-color`,
  `--app-header-text-color`, `--app-header-border-bottom`, `--app-theme-color`)
  für Dunkel und Hell; sie wirken nur, solange das Theme eingetragen ist, und
  eigene Werte unter *Farbe und Verlauf* haben Vorrang.
* **HA-Settings.** Das Bild zeigt die Einstellungsseite, *Geräte & Dienste*
  oder eine Tabelle — gewählt oben in der Feldspalte (*Einstellungsseite /
  Geräte & Dienste / Tabellen*, wie *Layout / Einträge / Aussehen* auf der
  Seite Sidebar). Auf der Einstellungsseite sind Menüpunkte, Favoriten-Leiste,
  Systemmonitor und die Tipp-Zeile anklickbar. Auf der Einstellungsseite
  zeigt *Einfach* das im Bild angeklickte Thema mit allen seinen Feldern;
  *Alle Felder* stellt die Themen – Menüpunkte, Favoriten-Leiste,
  Systemmonitor – untereinander, unabhängig vom Bild.
* **Export / Import.** Eine Seite für alles: die komplette Konfiguration sowie
  Sidebar, Theme (`.yaml`), Header und HA-Settings einzeln.
* **Info.** Willkommenstext, Autor und Links, Unterstützung, der Hauptschalter
  **HA Style Hub aktiv** (aus: die Integration ändert nichts mehr an Sidebar,
  Header und den HA-Settings-Seiten; ein eingetragenes Theme bleibt),
  *Debug-Ausgaben in der Browser-Konsole*, *Alle Hinweise in den
  Einstellungsspalten ausblenden* (1.5.7, nur in diesem Browser), **Dieses
  Gerät**, **Diagnose** (beide 1.6.2) und **Alles zurücksetzen**. Seit 1.6.2 öffnet
  das **Zahnrad** oben rechts die Seite (*Einstellungen & Info*): Der
  Willkommenstext steht über die volle Breite und klappt mit einem Klick auf
  seinen Titel ein (der Browser merkt es sich), darunter stehen die Karten in
  bis zu drei Spalten. Die Karte **Grundeinstellungen** sammelt *HA Style Hub
  aktiv*, *Sidebar nicht anpassen*, *Sidebar ganz ausblenden* und *Kopfzeile
  ganz ausblenden* (beide kiosk-mode) – dieselben Schalter wie auf den Seiten
  Sidebar und Header, eine Änderung zeigt sich auf beiden. Die
  Debug-Ausgaben gelten für alle vier Bereiche: In der Konsole (F12) stehen
  Zeilen mit `[HA Style Hub] [sidebar]`, `[theme]`, `[header]` und
  `[settings]`. *Alles zurücksetzen* setzt die *gesamte* Konfiguration auf die
  Standardwerte — Sidebar (Layout, Einträge, Reihenfolge, Aussehen), Theme,
  Header, HA-Settings und die beiden kiosk-mode-Schalter. Der Stand davor
  bleibt im Verlauf und lässt sich von dort wiederherstellen.

**Dieses Gerät** (1.6.2): Einstellungen für den Browser, in dem du gerade
bist – dort gespeichert, nicht in Home Assistant; praktisch für ein Wandtablet.
*Dashboards vergrößern* (80 bis 160 %) zoomt die Ansicht jedes Dashboards auf
diesem Gerät (die Kopfzeile bleibt, im Bearbeitungsmodus wird nicht gezoomt).
*Kein Nachfedern beim Scrollen über das Ende* und *Keine Textauswahl durch
langes Drücken* verhindern das Nachfedern der Seite und die blaue Markierung,
die langes Drücken auf einem Touchscreen erzeugt; Eingabefelder lassen sich
weiter markieren.

**Diagnose** (1.6.2): *Anzeigen* listet, was HA Style Hub in diesem Browser
findet – die Version im Browser und auf dem Server, die Version von Home
Assistant, die Seite und ihre Breite, ob Seitenleiste und Kopfzeile gefunden
wurden (und welcher Aufbau der Seitenleiste), die Schalter *Seitenleiste nicht
anpassen* und kiosk-mode, ob das Theme benutzt wird, die Einstellungen dieses
Geräts und andere Werkzeuge, die Seitenleiste oder Kopfzeile ebenfalls
verändern (Browser Mod, card-mod, custom-sidebar und kiosk-mode, erkannt an
ihren geladenen Dateien). Die Kopfzeile gibt es nur auf Dashboards: Auf der
Seite des Panels (oder in den Einstellungen) sagt der Bericht das und nennt das
Dashboard, auf dem sie zuletzt gefunden wurde, dazu *ausgeblendet* und die
Position. *Kopieren* legt den Text für ein Issue oder einen
Forumsbeitrag in die Zwischenablage. Weicht die Version im Browser von der auf
dem Server ab, steht ein Hinweis dabei: Meist liegt dann noch eine alte Datei im
Cache des Browsers oder der Companion-App.

**Hinweise in den Feldspalten** (1.5.7): Die Erklärungen bei den Feldern von
*Sidebar*, *Theme*, *Header* und *HA-Settings* sind standardmäßig sichtbar, jede
mit einem kleinen **Info-Symbol**. Ein Klick darauf klappt diesen Hinweis ein
(es bleibt nur das Symbol), ein weiterer Klick öffnet ihn wieder – HA Style Hub
merkt sich, welche Hinweise du eingeklappt hast, du bestimmst also selbst, welche
offen bleiben. Wer die Felder gut kennt, setzt auf der Seite **Info** den Haken
*Alle Hinweise in den Einstellungsspalten ausblenden*: dann verschwinden alle
Hinweise samt Symbolen, und die Spalten werden so kompakt wie möglich. Beides
wird im Browser gemerkt, nicht in der Konfiguration. Meldungen, die einen Zustand
der Seite anzeigen (z. B. *Die ganze Seitenleiste verschwindet*), bleiben sichtbar.

Auf dem Tablet wird die Suche zum Symbol und die Feldspalte schmaler; unter
*Einträge* zeigt die Spalte den gewählten Eintrag oder über *Alle Einträge* die
Liste. Auf dem Handy stehen die vier Bereiche in einer Leiste unten, darüber
Zähler, *Verwerfen*, *Speichern* und der Verlauf; das Vorschaubild steht oben,
die Felder darunter.

**Kachel- und Zeilenhöhe eingeklappt:** Unter *Sidebar → Layout* gibt es neben
der Kachel- und Zeilenhöhe (ausgeklappt) je ein Feld für den eingeklappten
Zustand. **0** heißt: wie ausgeklappt.

**Kein Aufblitzen des Original-Designs:** Auf den Einstellungsseiten und in der
Kopfzeile des Dashboards wird das Stylesheet schon geschrieben, während Home
Assistant das Element zeichnet — derselbe Weg, den
[UIX](https://github.com/Lint-Free-Technology/uix) (der Nachfolger von card-mod) geht. UIX muss dafür nicht installiert sein. Zusätzlich merkt sich
der Browser die zuletzt geladene Konfiguration, damit nach einem Neuladen der
Seite nicht erst auf den Server gewartet werden muss.

Jede Änderung
ist sofort zu sehen, gespeichert wird sie erst mit **Speichern**.
**Verwerfen** stellt den gespeicherten Stand wieder her. Das **Uhr-Symbol**
daneben öffnet den [Verlauf](#der-verlauf).

**Links in der Seitenleiste:** Unter *Sidebar → Einträge* öffnet das **Plus**
einen Dialog mit den Möglichkeiten **Gruppe**, **Link** und **PopUp-Link**
(Knopf *Gruppe, Link, PopUp*). Ein Link ist eine Abkürzung zu einer Seite von Home Assistant —
Automatisierungen, Szenen, Skripte, Blueprints, Geräte, Entitäten, Helfer,
Bereiche, System-Seiten, die Werkzeuge (Zustände, Aktionen, Template, …) und
mehr. Du wählst die Seite aus einer Liste oder gibst mit *Eigener Pfad oder
Webadresse* einen eigenen an (z. B. `/config/tools/state`; eine ganze Adresse
aus der Adresszeile geht auch). Seit 1.5.7 darf ein Link auch auf **eine
beliebige andere Webseite** zeigen: Gib eine Webadresse wie
`https://www.home-assistant.io` ein, und der Eintrag öffnet sie in einem
**neuen Tab** (Home Assistant bleibt, wie es ist). Bis du ihn umbenennst, zeigt
der Eintrag den Rechnernamen (`home-assistant.io`) und das Symbol *In neuem
Fenster öffnen*; angenommen werden nur Adressen mit `http://` oder `https://`
ohne Leer- und Sonderzeichen, bis zu 500 Zeichen. Kopfzeile und Favoriten-Leiste
bleiben in Home Assistant. Der Link ist danach ein normaler Eintrag: Name, Icon,
Farben, Position, Spaltenbreite, Ausblenden und Gruppen wirken
wie bei jedem anderen, der Papierkorb entfernt ihn wieder. Seit 1.6.2 lässt
sich das Ziel nachträglich ändern: Unter *Adresse* im Eintrag wählst du eine
Seite aus derselben Liste wie im Dialog *Gruppe, Link, PopUp* oder tippst eine
Seite bzw. Webadresse ein (gilt beim Verlassen des Felds oder mit Enter).
Farben, Gruppe, Benutzer und Position bleiben; ein selbst vergebener Name oder
ein eigenes Icon bleibt ebenfalls, die automatischen ziehen mit der neuen Seite
mit. Genauso geht es bei den
Links eines PopUps und bei den Links der Kopfzeile, ihres ausklappbaren Menüs
und der Favoriten-Leiste (Kopfzeile und Favoriten: nur Seiten von Home
Assistant; dort ist die Adresse die letzte Zeile eines Links, unter Name, Icon
und Farbe); eine ungültige oder doppelte Adresse wird abgelehnt und die alte
steht wieder im Feld. **Icons auswählen statt tippen:** Jedes Icon-Feld
(Einträge der Seitenleiste, Links eines PopUps, Links der Kopfzeile und ihr
Menü, Favoriten, Einträge der Einstellungsseite) bietet die Icon-Auswahl von
Home Assistant an. Lässt die sich nicht laden, öffnet ein Klick ins Feld eine
Liste gebräuchlicher Icons – Klicken oder Antippen übernimmt eines, Tippen
sucht unter allen Icons, die Home Assistant mitbringt (englische Begriffe wie
*light*, *door* oder *star*), *Standard* leert das Feld. `mdi:…` von Hand
einzutippen geht weiterhin. Links in die
Einstellungen sehen nur Administratoren. Strg-Klick oder die mittlere Maustaste
öffnen die Seite in einem neuen Tab; seit 1.5.5 bietet auch der Rechtsklick
*Link in neuem Tab öffnen* an, wie bei den Einträgen von Home Assistant. Bei eingeklappter Seitenleiste zeigen
Links, PopUps und der Neustart-Eintrag beim Überfahren mit der Maus ihren Namen
als Tooltip – wie die Einträge von Home Assistant (1.5.4).

**Infozeilen** (1.5.9): Jeder Eintrag (Seiten, Links, PopUps, Einstellungen und
die anderen festen Einträge – nicht Gruppen) hat die Auswahl
**Infozeile**. Wähle, was die kleine zweite Zeile unter dem Namen zeigen soll:

| Auswahl | Zeigt |
| --- | --- |
| Zustand einer Entität | den Zustand einer Entität, Zahlen mit Einheit (z. B. `21.5 °C`) |
| Zwei Entitäten | zwei Zustände nebeneinander (`7 % \| Offen`) |
| CPU und RAM (Systemmonitor) | `CPU 7 % \| RAM 22 %` – die Sensoren der Integration Systemmonitor werden von selbst gefunden |
| Zeit seit … (z. B. letztes Backup) | `vor 5 min`, `vor 3 Std.`, `vor 2 Tagen` – für einen Sensor mit Zeitpunkt, vorbelegt mit dem letzten automatischen Backup |
| Aktive Automationen | `12 von 15 aktiv` |
| Verfügbare Updates | `2 Updates` oder `Aktuell` |
| Eingeschaltete Lichter | `3 Lichter an` |
| Personen zu Hause | `2 zu Hause` |
| Eigenes Template | öffnet das Codefeld für ein eigenes Template |

Entitäten tippst du ein oder wählst sie aus den Vorschlägen (Entitäts-ID oder
Name). Wörter wie *aktiv* stehen in der Sprache, die das Panel beim Auswählen
hat. **Eigenes Template** öffnet das Feld für ein Template von Home Assistant
(Jinja, wie unter *Entwicklerwerkzeuge › Template*); darin steht zunächst das
Template der vorherigen Auswahl, eine fertige Zeile lässt sich so leicht
anpassen. Einträge mit einem Template aus einem früheren Stand von 1.5.9
erscheinen als *Eigenes Template*. Home Assistant rechnet das Template und
schickt jede Änderung, die Zeile bleibt also von selbst aktuell –
für jeden Benutzer, nicht nur für Admins. Der Inspektor zeigt das Ergebnis (oder
den Fehler) live beim Tippen, die Vorschau zeigt die Zeile ebenfalls. Ein leeres
Ergebnis zeigt keine Zeile; bei eingeklappter Seitenleiste sind die Zeilen
ausgeblendet. Farbe und Schriftgröße aller Infozeilen stellst du unter
*Aussehen › Text und Icons* ein. Beispiele für ein eigenes Template (Entity-IDs an dein System anpassen):

```jinja
CPU: {{ states('sensor.system_monitor_prozessornutzung') }} % | RAM: {{ states('sensor.system_monitor_arbeitsspeicherauslastung') }} %
Vor {{ ((now() - states('sensor.backup_last_successful_automatic_backup') | as_datetime).total_seconds() / 3600) | int }} Stunden
{{ states.automation | selectattr('state', 'eq', 'on') | list | count }} aktiv | {{ states.automation | selectattr('state', 'eq', 'off') | list | count }} inaktiv
{{ 'Schutz an' if is_state('switch.adguard_home_schutz', 'on') else 'Schutz aus' }}
```

**Sichtbar für einzelne Benutzer** (1.5.8): Das Auge blendet einen Eintrag für
alle aus. Unter *Einträge* hat jeder Eintrag – Seiten von Home Assistant,
Gruppen, Links und PopUps – zusätzlich den Block **Sichtbar für**
mit allen Benutzern von Home Assistant (wie unter *Einstellungen › Personen ›
Benutzer*, ohne die Systembenutzer). Nimmst du bei einem Benutzer den Haken weg,
ist der Eintrag nur für ihn ausgeblendet, in jedem Browser, in dem er sich
anmeldet; Benutzer, die später dazukommen, sehen ihn. Gedacht ist das für die
Einträge, die der Sidebar-Editor von Home Assistant nicht kennt –
Gruppen, Links und PopUps von HA Style Hub –, damit ein Benutzer ohne
Adminrechte nicht mit Einträgen dasteht, die ihm nichts nützen. In der Liste
zeigt der Eintrag *für 2 ausgeblendet*; die Vorschau zeigt die Seitenleiste so,
wie **du** sie siehst. Eine **Gruppe**, in der für einen
Benutzer kein Eintrag mehr übrig ist – hier ausgeblendet, vom Benutzer im
Sidebar-Editor von Home Assistant ausgeblendet oder für ihn nicht verfügbar –,
verschwindet von selbst, damit keine leeren Gruppen stehen bleiben. Seit
1.5.9 klappt das auch bei einer Gruppe ohne zugeordnete Einträge: Dann
zählen die Einträge, die bis zur nächsten Gruppe unter ihr stehen.
Ausblenden ist eine Frage der Ansicht, keine Berechtigung: Die Seiten selbst
bleiben über ihre Adresse erreichbar wie bisher.

**PopUp-Links in der Seitenleiste** (1.5.1): die dritte Möglichkeit im Dialog,
*PopUp Link*. Einen Namen vergeben, nacheinander Seiten aufnehmen — zuerst die
Dashboards und Seiten deiner Seitenleiste, dann die Seiten von Home Assistant
wie beim Link oder ein eigener Pfad bzw. eine Webadresse (1.5.7) — und *PopUp anlegen*. Das PopUp ist ein
Eintrag der Seitenleiste; ein Klick darauf öffnet in Home Assistant ein Fenster
mit den gewählten Seiten als Kacheln, ein Klick auf eine Kachel öffnet die Seite
ohne Neuladen (Strg-Klick, am Mac ⌘-Klick, oder die mittlere Maustaste: neuer
Tab – das steht auch im Dialog und beim Eintrag; eine Kachel mit Webadresse
öffnet immer in einem neuen Tab). Die Kacheln füllen das
Fenster immer Zeile für Zeile: am Computer bis zu vier je Zeile (5 → 3 + 2,
7 → 4 + 3), am Handy zwei; eine kürzere letzte Zeile füllen breitere Kacheln. Das Fenster schließt mit dem Kreuz, einem Klick
daneben, `Esc` oder einem Seitenwechsel. Unter *Einträge* verhält sich das
PopUp wie jeder Eintrag (Name, Icon, Spaltenbreite, Farben, Ausblenden,
Gruppe); dazu lassen sich seine Links umbenennen, mit eigenem Icon
versehen, verschieben, ergänzen (höchstens 24) und entfernen. Die Iconfarbe des
Eintrags färbt auch das Fenster. Solange unter *Einträge* ein PopUp gewählt
ist, zeigt das Vorschaubild sein Fenster über dem Dashboard. Seiten, die jetzt
im PopUp stehen, lassen sich in der Seitenleiste mit dem Auge ausblenden. Links
in die Einstellungen sehen nur Administratoren; ein PopUp, in dem für einen
Benutzer nichts übrig bleibt, erscheint bei ihm nicht.

**Eine Webseite im PopUp** (1.5.7): Ein PopUp kann auch eine **Webseite** zeigen,
wie ein kleines Browserfenster in Home Assistant – etwa Grafana, die Oberfläche
des Routers oder eine Statusseite direkt über dem Dashboard. Wähle bei *Inhalt
des Fensters* (im Dialog oder später beim Eintrag) *Webseite* und trage die
Webadresse ein (`http://` oder `https://`, ohne Leer- und Sonderzeichen, bis zu
500 Zeichen). Ein Klick auf den Eintrag öffnet das Fenster mit der Seite; der
Pfeil im Kopf öffnet sie in einem neuen Tab, das Kreuz oder ein Klick daneben
schließt das Fenster. Links und Karte bleiben gespeichert – wer zurückschaltet,
verliert nichts. **Größe:** 900 px breit; ohne feste Höhe bekommt die Seite 70 %
des Bildschirms (höchstens 640 px). Die Seite läuft in einem abgeschotteten
Rahmen: Sie darf Skripte, Formulare und Downloads nutzen und Links in neuen Tabs
öffnen, kann aber die Seite von Home Assistant selbst nicht umleiten; es wird
kein Referrer gesendet. **Grenzen, die du kennen solltest:** Viele Webseiten
verbieten, in andere Seiten eingebettet zu werden (`X-Frame-Options` /
`frame-ancestors`) und bleiben leer – dafür nimmst du einen normalen Weblink
oder ein PopUp mit Links, die in einem neuen Tab öffnen; Dienste im eigenen
Netz (z. B. Grafana mit `allow_embedding`) funktionieren oft, wenn sie es
erlauben. Ist Home Assistant mit `https` geöffnet, blockiert der Browser darin
eine `http://`-Seite (dann eine `https://`-Adresse verwenden). Ob eine Seite
eingebettet werden darf, entscheidet diese Webseite, nicht HA Style Hub.

**Eine Karte im PopUp** (1.5.3): statt Links kann ein PopUp eine
Lovelace-Karte zeigen – gebaut von Home Assistant selbst, genau wie im
Dashboard. Unter *Inhalt des Fensters* (im Dialog oder später beim Eintrag)
*Karte (YAML)* wählen und den Code einer Karte einfügen: im Dashboard *Karte
bearbeiten → ⋮ → Im Code-Editor bearbeiten*, alles kopieren. Mehrere Karten
gehören in einen `vertical-stack` oder ein `grid`; Custom Cards funktionieren,
solange sie installiert sind (HACS) – ist eine auf der Seite, auf der das PopUp
geöffnet wird, noch nicht geladen, werden zuerst die Ressourcen der Dashboards
geladen. Gelesen wird der Code vom YAML-Parser von Home Assistant selbst – dem,
der auch die `configuration.yaml` und Dashboards im YAML-Modus liest; Werte wie
`on`, `off`, `yes`, `no` gehören deshalb in Anführungszeichen (`"on"`), sonst
werden sie zu `true`/`false`. Tags wie `!include` oder `!secret` und Verweise
(`*name`) werden abgelehnt. Unter dem Feld steht, ob der Code gültig ist (bei
einem Fehler mit Zeile); solange er es nicht ist, bleibt die letzte gültige
Karte aktiv. Höchstens 50 KB Code. Knöpfe und Schalter der Karte funktionieren wie im
Dashboard; öffnet die Karte einen Mehr-Info-Dialog, macht das PopUp ihm Platz.
Links und Karte bleiben beide gespeichert – zurück auf *Links* geht nichts
verloren. **Fenstergröße:** *Fensterbreite* und *Fensterhöhe* in px, `0` =
automatisch: 560 px breit mit Links, 600 px mit Karte, die Höhe richtet sich
nach dem Inhalt bis 85 % des Bildschirms. Bei einer festen Höhe (höchstens so
hoch wie der Bildschirm) füllt die Karte das ganze Fenster unter dem Titel. Ein
Scrollbalken erscheint nie; ist die Karte höher als das Fenster, lässt sie sich
trotzdem mit dem Mausrad oder Wischen scrollen. Auf dem Handy ist das Fenster
nie breiter als der Bildschirm. Das Vorschaubild der Seite Sidebar zeigt die echte Karte und die
gewählte Größe.

**Buttons und Links im Header:** Auf der Seite **Header** blendet die Karte
*Buttons rechte Seite* die Buttons von Home Assistant aus und setzt eigene davor. *Neustart-
Button im Header anzeigen* stellt den Neustart-Button dorthin (nur für
Administratoren). Wie der Neustart-Eintrag der Sidebar öffnet er ein Fenster
in der Optik deines Themes: Home Assistant prüft sofort `configuration.yaml`
und alle eingebundenen Dateien (wie *Konfiguration prüfen*), zeigt das Ergebnis
— Fehler und Warnungen als Text — und erst *Neu starten* startet neu; bei
ungültiger Konfiguration bleibt der Knopf gesperrt. Das **Plus** neben *Links*
fügt einen Link zu einer Seite von Home Assistant hinzu — aus derselben Liste
wie in der Sidebar oder als eigener Pfad. Jeder Link ist eine Zeile in der Box:
Der Name erscheint als Tooltip, Icon und Farbe lassen sich ändern, die Pfeile
ändern die Reihenfolge, der Papierkorb entfernt ihn. Höchstens 12 Links.
**Sensoren** (1.5.4): Im Dialog des Plus setzt *Sensor / Entität* statt *Seite*
den Zustand einer beliebigen Entität in den Header – z. B. die
Außentemperatur. Entitäts-ID oder Namen tippen (Sensoren werden zuerst
vorgeschlagen); der Button zeigt Icon und Wert so, wie Home Assistant sie
formatiert (*12,3 °C*, *Geschlossen*), und öffnet beim Klick den
Mehr-Info-Dialog. Der Wert ändert sich, sobald Home Assistant einen neuen
meldet – alle 5 Minuten, jede Minute oder jede Sekunde, je nachdem, wie der
Sensor liefert (Abo genau dieser Entitäten, kein Abfragen im Takt). Der
Einstellknopf der Zeile klappt Icon (Auswahl von Home Assistant), **Farbe des
Icons**, **Farbe des Werts** (leer = wie das Icon) und **Nur den Wert
anzeigen** (ohne Icon) auf. Ohne eigenes Icon nimmt er das der Entität, ohne
eigenen Namen zeigt der Tooltip den Namen der Entität. Sensoren sehen alle
Benutzer; sie zählen zu den 12 Einträgen. *CPU
und RAM im Header anzeigen* setzt zwei kleine Werte vor die Buttons, alle 5
Sekunden neu (für Administratoren öffnet ein Klick die Hardware-Seite; auf sehr
schmalen Bildschirmen ausgeblendet). *Speicherplatz anzeigen* (direkt darunter)
setzt im gleichen Stil den freien und den belegten Speicherplatz dazu (z. B.
*FREI 7,5 GB*, *BELEGT 50,5 GB*), jede Minute neu — nur für Administratoren, weil
Home Assistant die Werte nur ihnen gibt. Die Box *Reiter der Ansichten* hat
zusätzlich einen **Maus-Hover**: Hintergrund und Deckkraft für die Reiter, und
das Feld **Farbe der rechten Seite**: es färbt die Buttons, eigene Links und
CPU/RAM/Speicher rechts in der Kopfzeile, während *Farbe der Reiter* weiter die
Reiter färbt. Das Theme hat dafür nur eine Variable
(`--app-header-text-color`, *Text und Icons* unter *Theme-Farben der
Kopfzeile*); sie gilt für die ganze Kopfzeile.

**Stil des gewählten Reiters (1.6.2):** In der Gruppe *Reiter* wählen die
Knöpfe *Gewählter Reiter*, wie sich der Reiter der offenen Ansicht abhebt:
*Strich* (der Stil von Home Assistant), *Pille* (gefüllte Pille), *Umrandet*
(Pille mit Ring) oder *Nur Text* (ohne Strich, fett). Pille und Umrandet nehmen
die Farbe von *Strich unter dem gewählten Reiter*, ohne sie die Textfarbe der
Kopfzeile; die Leiste bleibt gleich hoch. Die Vorschau zeigt den gewählten
Stil.

**Ausklappbares Menü im Header (1.6.1):** Die Gruppe *Ausklappbares Menü* auf
der Seite **Header** setzt ganz rechts in den Header einen Button, hinter die
Buttons von Home Assistant (*Icon des Buttons*, Standard `mdi:menu`). Ein
Klick öffnet darunter eine Liste – darüber, wenn der Header unten steht. Das
**Plus** neben *Einträge* öffnet denselben Dialog wie in der Sidebar:
*Gruppe* setzt einen Zwischentitel zwischen die Einträge, *Link* eine Seite
von Home Assistant, einen eigenen Pfad oder eine Webadresse (`https://…`,
öffnet in einem neuen Tab). Jeder Eintrag ist eine Zeile mit Name, Icon und
Farbe; die Pfeile ändern die Reihenfolge, höchstens 24 Einträge. Strg- oder
Mittelklick öffnet einen Link in einem neuen Tab, die aktuelle Seite ist
hervorgehoben. Das Menü schließt sich bei einem Klick daneben, mit Esc und
beim Seitenwechsel; mit den Pfeiltasten geht es durch die Liste. Links in die
Einstellungen sehen nur Administratoren, eine Gruppe ohne sichtbare Links
fällt weg und ohne einen einzigen Link gibt es keinen Button. Solange die
Gruppe gewählt ist, zeigt die Vorschau das Menü aufgeklappt.

> **Einstellungen, Benachrichtigungen und Profil**
> Diese drei Einträge lassen sich erst sortieren, wenn im Reiter **Layout** die
> Option *„Einstellungen, Benachrichtigungen und Profil ins Raster übernehmen“*
> aktiv ist. Ohne sie hält Home Assistant sie am unteren Rand fest. Seit 1.5.8
> musst du sie nicht suchen: Verschiebst du einen der drei (Pfeile, Ziehen in
> der Liste oder in der Vorschau), geht die Option von selbst an, und eine
> Meldung sagt es; *Verwerfen* oder `Strg Z` nimmt es zurück. Am Eintrag selbst
> steht außerdem ein Hinweis mit dem Knopf *Verschiebbar machen*. Es bleiben die
> Einträge von Home Assistant – die Zähler für Reparaturen, Updates und
> Benachrichtigungen bleiben also, anders als bei einem Link auf `/config`.

### Das Theme

Der Reiter **Theme** gestaltet nicht die Seitenleiste, sondern Home Assistant
selbst: Dashboards, Dialoge und die Einstellungsseiten. Was dort eingetragen
wird, meldet die Integration als echtes Home-Assistant-Theme an — genau wie ein
Theme aus der `configuration.yaml`.

* **309 Variablen** in 26 Gruppen, jeweils mit dem CSS-Variablennamen unter
  dem Feld, damit man ihn in der Home-Assistant-Dokumentation nachschlagen kann –
  dazu die 11 berechneten Stufen der Primärfarbe. 24 Gruppen stehen auf der
  Theme-Seite; seit 1.4.8 darunter die Diagrammfarben (`--color-1` …
  `--color-54` und die Verlaufslinie), Energie, die Zustandsfarben fürs Wetter,
  die Syntaxfarben des Code-Editors, die Design-Tokens von Home Assistant
  (`--ha-color-…` für Text, Flächen, Rahmen, Füllungen und den Inhalt darauf;
  Ecken, Rahmenbreiten und Schatten) und die Schalter (`--ha-switch-…`). Große
  Gruppen zeigen ihre Felder zweispaltig; die Theme-Variablen der Kopfzeile
  auf der Seite Header (*Theme-Farben der Kopfzeile*), die der Seitenleiste unter
  *Sidebar › Aussehen* (*Theme-Farben der Sidebar*). Sie werden mit dem Theme
  gespeichert, eingetragen, exportiert und importiert; eigene Werte der Seiten
  Header und Sidebar haben Vorrang. Farben, die du dort setzt, werden
  automatisch in diese Variablen übernommen (beide Modi), soweit Home Assistant
  dafür eine Variable hat; ein Wert, den du im Theme selbst gesetzt hast, bleibt.
  *Farben übernehmen* in beiden Gruppen kopiert alle Farben der Seite auf einmal
* **Dunkel und Hell** werden getrennt gespeichert. Ein Schalter bestimmt, welcher
  Modus gerade bearbeitet wird, *„Nach Hell/Dunkel kopieren“* überträgt den einen
  in den anderen
* **Leer heißt unverändert.** Nur ausgefüllte Felder landen im Theme, alles
  andere behält den Wert von Home Assistant
* **Kontrast-Prüfung.** Unter einer Textfarbe erscheint ein Hinweis, wenn ihr
  Kontrast zum Hintergrund unter 4,5 : 1 liegt (WCAG AA) – z. B. Text auf dem
  Kartenhintergrund, Kopfzeilentext auf der Kopfzeile, Sidebar-Text auf der
  Sidebar, Text auf einer Button-Fläche. Nur, wenn eine der beiden Farben von
  dir gesetzt ist
* **Farb-Schnellwahl.** Ein Klick in ein Farbfeld zeigt die Farben, die schon
  im Einsatz sind (Theme, Header, Sidebar), und die zuletzt benutzten als kleine
  Kästchen – ein Klick übernimmt die Farbe. Ganz oben steht immer
  *transparent* (*Ohne Farbe*)
* **Abstufungen der Primärfarbe.** Neuere Bedienelemente von Home Assistant
  (Buttons, Schalter, Checkboxen, Radio-Buttons, Fortschrittsbalken, Links)
  nehmen ihre Farbe aus der Skala `--ha-color-primary-05` … `-95` und nicht aus
  `--primary-color`. Home Assistant rechnet diese Skala nur für sein
  Standard-Theme aus der Primärfarbe im Profil aus — ein eigenes Theme bliebe
  dort im Blau von Home Assistant. HA Style Hub berechnet die elf Stufen aus der
  Primärfarbe jedes Modus mit derselben Formel wie Home Assistant (OKLCH,
  `generateColorPalette`) und schreibt sie ins eingetragene und ins exportierte
  Theme. Einzustellen gibt es nichts: Die Skala folgt der Primärfarbe und steht
  unter dem Feld. Nur aus einer Hex- oder `rgb()`-Farbe; bei leerem Feld bleibt
  die Skala von Home Assistant
* **Die Vorschau** zeigt drei nachgebaute Karten — ein Dashboard, eine
  Einstellungsseite und einen Dialog mit Code-Editor — mit den Werten des
  bearbeiteten Modus. Leere Felder werden
  so dargestellt, wie Home Assistant sie darstellen würde. Auf breiten
  Bildschirmen bleibt sie rechts stehen, während links die Felder scrollen.
  Schriftart, Skalierung und Stärke nimmt sie ebenfalls mit
* **Rahmen und Ecken der Karten** lassen sich je Seite und je Ecke festlegen,
  genau wie die Einträge der Seitenleiste unter Aussehen – z. B. nur die Ecken
  oben links und unten rechts gerundet
* **Formen mit einem Klick** (1.6.2): Oben in *Cards* stehen zwei Reihen
  Knöpfe. *Form der Karten und Bedienelemente* – weich, rund, kantig oder
  eckig – setzt die Ecken der Karten (`--ha-card-border-radius`) und die
  Rundungsstufen, die Home Assistant für Bedienelemente und Dialoge nutzt
  (`--ha-border-radius-sm` bis `-6xl`). *Knöpfe, Chips und Badges* – Pille,
  weich oder kantig – setzt `--ha-border-radius-pill`. Beides gilt für den
  hellen und den dunklen Modus, der Knopf der aktuellen Form ist
  hervorgehoben, jeder Wert bleibt änderbar und Strg Z nimmt einen Klick
  zurück.
* **Schwebender Rahmen um die App** (1.6.2, Gruppe *Dashboard-Hintergrund*): Auf
  breiten Bildschirmen (ab 1024 px) rückt Home Assistant vom Fensterrand ab
  und steht in einem Rahmen mit runden Ecken. Home Assistant kennt sichere
  Ränder für die Notch und die runden Ecken eines Handys
  (`--app-safe-area-inset-*`) – HA Style Hub macht sie um den Abstand größer,
  dadurch rücken Kopfzeile, Seitenleiste, Seiten und Dialoge von selbst nach
  innen und nichts wird abgeschnitten. Eine feste Fläche, die jeden Klick
  durchlässt, malt den Rahmen: eine Öffnung mit runden Ecken, eine feine Linie
  und die Fläche drumherum. Abstand (0 bis 48 px, Standard 16), Ecken (0 bis
  64 px, Standard 24), die Farbe um den Rahmen (Standard: zweiter Hintergrund)
  und die Linie (Standard: Farbe der Trennlinien) lassen sich je Modus
  einstellen. Wie der bewegte Hintergrund wirkt er, solange dieses Theme das
  Theme von Home Assistant ist. Mit ausgeblendeter Seitenleiste (kiosk-mode)
  rückt die Ansicht auch links ein.
* **Zweifarbiger Kartenrahmen** (1.6.1): *Zweifarbiger Rahmen* unter den Ecken
  gibt dem Rahmen eine zweite Farbe. Farbe 1 ist das Feld *Rahmenfarbe*,
  Farbe 2 bekommen die rechte und die untere Seite, die linke und die rechte
  Seite oder nur die untere. Home Assistant setzt `--ha-card-border-color` bei
  seinen Karten in `border-color` ein, dort sind bis zu vier Farben gültig –
  es ist also ein ganz normaler Wert des Themes (z. B. `#00e5ff #ff9800
  #ff9800 #00e5ff`) und wirkt bei allen Karten, die auf der Karte von Home
  Assistant (`ha-card`) aufbauen, Mushroom eingeschlossen. Bubble Card kennt
  nur einen Rahmen (`--bubble-border` als Kurzform) und behält Farbe 1; bei
  Rahmen je Seite nimmt sie die breiteste Seite. Ein Farbverlauf entlang des
  Rahmens ist mit einem Theme nicht möglich.
* **Schatten der Karten** ohne CSS: Unter dem Feld klappt die Checkbox
  *Schatten gestalten* (wie *Seiten einzeln festlegen*) Vorlagen (kein
  Schatten, Hauch, sanft, mittel, stark, rundum) und Regler für Richtung,
  Abstand, Unschärfe, Ausdehnung, Farbe, Deckkraft und einen Innenschatten auf. Sie füllen das Feld; ein von Hand eingetragener Wert wird in
  die Regler zurückgelesen
* **Dashboard-Hintergrund** (`--lovelace-background`) — der Hintergrund aller
  Dashboard-Ansichten, die keinen eigenen haben. Drei Bausteine, die sich
  kombinieren lassen:
  * eine **Farbe** (das Feld selbst),
  * ein **Farbverlauf** — Haken *Farbverlauf verwenden*, dann **zweite Farbe**
    und **Richtung** (nach unten, oben, rechts, links, die vier Diagonalen oder
    radial von oben Mitte). Das Feld darüber ist dann die erste Farbe. Eine
    leere Farbe nimmt den Seitenhintergrund bzw. zweiten Hintergrund des Themes,
  * ein **Bild** — *Bild auswählen…* öffnet den Dateidialog deines Rechners. Die
    Integration legt die Datei selbst ab, ein Pfad muss nicht eingetippt werden.
    Das Bild liegt über der Farbe bzw. dem Verlauf; es kann die Ansicht
    ausfüllen (Ränder werden beschnitten), ganz hineinpassen oder gekachelt
    werden und bleibt beim Scrollen stehen, solange *Bild beim Scrollen
    mitlaufen lassen* nicht angehakt ist.

  Dunkel und Hell haben je eigene Einstellungen, auch ein eigenes Bild. Solange
  weder Verlauf noch Bild aktiv sind, darf das Feld auch ein fertiger
  CSS-Hintergrund sein. Die Vorschau zeigt das Ergebnis hinter den Karten.

  **Eigenen Hintergrund der Dashboards ersetzen** (1.6.0): Ein Hintergrund,
  der in einem Dashboard oder einer Ansicht eingestellt ist, geht in Home
  Assistant dem Theme vor – dann ist Farbe, Verlauf oder Bild von hier dort
  nicht zu sehen. Mit Haken gilt auf allen Dashboards der Hintergrund des
  Themes.

  **Bewegung** (1.6.0): *Wandernde Farbinseln* (weiche Flecken in Farbe 1 und
  2 – leer = Primär- und Akzentfarbe), *Wandernder Verlauf oder Bild* (bewegt
  einen Verlauf oder ein Bild hin und her; eine einfache Farbe bewegt sich
  nicht; auch das eigene Bild eines Dashboards wandert) oder *Langsamer
  Farbwechsel* (wechselt zwischen bis zu drei Farben – mit einer atmet er zu
  ihr hin, ohne Farbe dreht sich der Farbton), jeweils langsam, normal oder
  schnell. Die Vorschau zeigt die Bewegung. HA Style Hub setzt das auf den
  Dashboards jedes Browsers, der dieses Theme benutzt – eine Theme-Datei kann
  nur Werte tragen, keine Animation, deshalb ist es nicht Teil des
  YAML-Exports. Wünscht das System weniger Bewegung, bewegt sich nichts.

  **Partikel** (1.6.5): animierte Partikel zwischen dem Hintergrund und den
  Karten deiner Dashboards – über Farbe, Verlauf, Bild oder Bewegung.

  ![Ein Dashboard mit animierten Partikeln bei 10 % Deckkraft](img/de/theme-particles.gif)

  *Partikel auf den Dashboards zeigen* anhaken und eine Vorlage wählen (*Netz*,
  *Sterne*, *Schnee*, *Blasen*, *Vielecke*) oder alles selbst einstellen:
  Anzahl, Form oder eigenes Bild, Farben, Größe, Deckkraft, Verbindungslinien,
  Geschwindigkeit, Richtung und was beim Zeigen oder beim Klick auf eine freie
  Stelle passiert. Die Einstellungen sind dieselben wie bei der
  Desktop-Ansicht, nur von Haus aus dezenter (20 % Deckkraft, der
  Clip zeigt 10 %) und getrennt für Hell und Dunkel. Solange du diese Gruppe
  bearbeitest, zeigt die Vorschau nur die oberen Karten – so siehst du jede
  Änderung sofort; *Alle Elemente zeigen* holt den Rest zurück. Karten mit etwas Transparenz (*Cards › Card-Design*) lassen die
  Partikel durchscheinen. Beim Scrollen bleiben sie stehen, auf anderen Seiten
  laufen sie nicht. Auf schwachen Wandtablets weniger Partikel nehmen oder die
  Linien ausschalten.

  > **Die Partikel sind nicht Bestandteil des Themes.** Eingestellt werden sie
  > auf der Seite *Theme*, aber ein Theme von Home Assistant kann nur Farben und
  > andere Werte tragen, keine Animation. HA Style Hub zeichnet die Partikel auf
  > den Dashboards, solange sein Theme aktiv ist. Deshalb fehlen sie im
  > YAML-Export des Themes und das exportierte Theme zeigt ohne HA Style Hub keine
  > Partikel. In der kompletten Konfiguration (*Export / Import*) sind sie
  > enthalten.

  Sie basieren auf
  [particles.js](https://github.com/VincentGarreau/particles.js) von Vincent
  Garreau, siehe [Credits](#credits).

  **Wohin das Bild kommt.** PNG, JPEG, GIF oder WebP bis 8 MB (geprüft wird der
  Inhalt, nicht der Dateiname; SVG wird abgelehnt, weil es Skripte enthalten
  kann). Die Datei landet als `ha_style_hub_media/background-<Hash>.<Endung>` im
  Konfigurationsordner von Home Assistant – seit 1.6.2 nicht mehr unter `www`,
  denn alles dort liefert Home Assistant unter `/local/` ohne Anmeldung aus. Die
  Integration gibt das Bild nur an angemeldete Benutzer heraus
  (`/api/ha_style_hub/media/…`, eine Anfrage ohne Anmeldung bekommt 401). Im
  Theme steht keine Adresse, sondern eine Variable je Bild
  (`--ha-style-hub-bg-<Hash>`); das Frontend-Modul lädt das Bild mit der
  Anmeldung des Benutzers und füllt die Variable. Bilder aus 1.6.1 und älter
  ziehen beim nächsten Start aus `www/ha_style_hub` um. Hochladen dürfen nur
  Administratoren. Bilder, auf die kein
  gespeicherter Stand (aktuell oder im Verlauf) mehr zeigt, werden beim nächsten
  Speichern oder Hochladen gelöscht; Dateien unter zehn Minuten bleiben, fremde
  Dateien in dem Ordner werden nie angefasst. Beim Entfernen der Integration
  verschwinden ihre Bilder.
* **„Theme in Home Assistant eintragen“** veröffentlicht es. Danach steht es in
  der Theme-Auswahl jedes Benutzerprofils. *„Gleich als Standard-Theme
  verwenden“* setzt es zusätzlich für alle, die dem vom Server gewählten Theme
  folgen. Ausgeschaltet und gespeichert verschwindet das Theme wieder aus Home
  Assistant, seine Werte bleiben aber hier erhalten
* **Theme löschen** (1.5.9, unter dem Schalter) leert beide Modi, setzt den
  Namen auf den Standard zurück und schaltet das Theme aus. Beim Speichern wird
  es aus Home Assistant entfernt; war es das Standard-Theme, kehrt Home
  Assistant zu seinem eigenen Standard zurück. Bis dahin holt *Verwerfen* es
  zurück, danach der Verlauf
* **Export** (Seite *Export / Import*) speichert das Theme als `.yaml`-Datei — als Sicherung oder um es von
  Hand in die `configuration.yaml` zu übernehmen
* **Import** liest so eine Datei wieder ein: einen Export von hier, eine Datei aus
  dem `themes`-Ordner oder den `themes`-Block einer `configuration.yaml`.
  Seit 1.6.0 bleiben Variablen ohne eigenes Feld (wie `my-accent-color`) nicht
  liegen: Sie landen unter **Eigene Variablen**; wo ein Feld eine davon
  nutzt (`var(--my-accent-color)`), bekommt es den aufgelösten Wert – auch über
  Ketten und mit Ersatzwert (`var(--x, red)`). Variablen von Home Assistant
  selbst (`var(--primary-color)`) bleiben stehen. Mit **Verweise behalten statt
  auflösen** (1.6.1, im Import-Dialog) behalten die Felder stattdessen
  `var(--my-…)` und folgen der eigenen Variable – einmal unter *Eigene
  Variablen* ändern und jedes Feld, das sie nutzt, ändert sich mit. Der Dialog
  merkt sich die Wahl in diesem Browser
* **Kalender** (1.6.1): Die Vorschau zeigt die Kalender-Karte von Home
  Assistant – drei Wochen rund um heute mit dem Knopf *Heute* und dem
  Umschalter der Ansicht. Jedes Teil ist anklickbar: Der Heute-Kreis führt zu
  *Primärfarbe* und *Text auf Primärfarbe*, Tageszahlen und Monat zu den
  Textfarben, das Raster zu *Trennlinien*, die Knöpfe zur neuen Gruppe
  **Kalender**. Sie enthält die neun `--wa-color-brand-*`-Variablen, aus denen
  Home Assistant seine Knöpfe zeichnet (aktive Ansicht: `fill-loud` /
  `on-loud`, andere Ansichten: `fill-normal` / `on-normal` / `border-normal`,
  Heute-Knopf: `on-quiet` / `fill-quiet`). Sie gelten für alle Knöpfe dieser
  Art, nicht nur im Kalender; leer heißt: aus den Design-Tokens. Die eigenen
  `--fc-*`-Variablen des Kalenders legt Home Assistant in der Karte fest, ein
  Theme kann sie nicht setzen; die Farbe eines Termins kommt von der
  Kalender-Entität
* **Abstufungen für Hinweise** (1.6.0): Aus **Fehler**, **Warnung** und
  **Erfolg** rechnet das Theme die Skalen `--ha-color-red-*`,
  `--ha-color-orange-*` und `--ha-color-green-*` (05 bis 95), die neuere
  Hinweise, Badges und Knöpfe nutzen. Stufe 50 ist deine Farbe; die anderen
  Stufen behalten die Helligkeiten, die Home Assistant für seine eigene Skala
  verwendet. Die Farbchips unter den drei Feldern zeigen das Ergebnis
* **Bubble Card und Mushroom** (1.6.0): zwei Haken binden diese Karten ans
  Theme an. Bubble Card: Akzent = Primärfarbe, Hintergrund und Rahmen wie bei
  den Karten, Ecken = Kartenradius, runde Icons. Mushroom: Farbe der Entitäten
  = Primärfarbe, Info, Erfolg, Warnung und Fehler aus dem Theme, Textgrößen
  folgen der Textgröße des Themes, Ecken aus dem Theme. Eigene Variablen oder
  ein Feld gehen vor
* **Eigene Variablen** (1.6.0, letzte Gruppe der Seite) nimmt Variablen ganz
  nach deinem Geschmack auf, als Name und Wert je Modus. Sie werden Teil des
  Themes und des Exports und wirken überall mit `var(--name)` – in den Feldern
  oben und in deinen Karten (z. B. mit card-mod). Namen dürfen Buchstaben,
  Ziffern, `-` und `_` enthalten; ein Name mit eigenem Feld oben wird
  angezeigt. Das Farbfeld neben einem Wert – und neben jedem Feld mit
  `var(--…)` – zeigt die aufgelöste Farbe

Längen dürfen als blanke Zahl eingetragen werden, die Einheit `px` wird ergänzt,
wo CSS eine braucht. Die `rgb-*`-Variablen, die Home Assistant für transparente
Farben nutzt, stehen gar nicht erst im Theme — die leitet Home Assistant selbst
aus jedem Hex-Wert ab.

> Das Theme wird zur Laufzeit angemeldet und liegt im `.storage`, nicht in der
> `configuration.yaml`. Ein Aufruf von `frontend.reload_themes` ersetzt die
> komplette Theme-Liste durch den Inhalt der YAML — HA Style Hub merkt das und
> trägt sein Theme selbstständig wieder ein.

### Farbpalette wählen

Auf der Seite **Theme** öffnet der Knopf **Farbpalette wählen** einen Dialog,
der die Farben beider Modi aus einer einzigen Hauptfarbe erzeugt: Primärfarbe, Hintergründe, Text,
Kopfzeile, Icons, Regler und Badges. Drei Auswahlen bestimmen das Ergebnis — wie
stark die Hintergründe getönt sind, welche Akzentfarbe verwendet wird (gleiche,
benachbarter Farbton, Gegenfarbe oder Dreiklang) und natürlich die Hauptfarbe.

* Die Texte werden so gewählt, dass sie lesbar bleiben: geprüft wird gegen den
  Hintergrund mit der Kontrastregel der WCAG (7:1 für den Haupttext, 4,5:1 für
  Nebentext und für Text auf der Primärfarbe). Ist die Hauptfarbe dafür zu hell
  oder zu dunkel, wird sie leicht angepasst — das Ergebnis ist also nicht immer
  exakt die eingegebene Farbe.
* Rahmen, Schatten, Schrift und die Statusfarben (Fehler, Warnung, Erfolg,
  Hinweis) bleiben, wie sie sind.
* Gespeichert wird erst mit **Speichern**, **Verwerfen** holt die alten Farben
  zurück. Das Ergebnis ist nur ein Ausgangspunkt, alles bleibt danach änderbar.

### Der Verlauf

Das **Uhr-Symbol** oben rechts öffnet die letzten **10 gespeicherten Stände**,
der neueste oben. Jeder Eintrag zeigt, wann gespeichert wurde, von wem (oder
dass es ein Zurücksetzen war) und — nach Bereichen gezählt — was sich gegenüber
dem Stand davor geändert hat, zum Beispiel *„Header: 3 Werte“*.

* **Wiederherstellen** lädt den Stand in die Seite. Er ist damit noch *nicht*
  gespeichert: **Speichern** übernimmt ihn, **Verwerfen** nimmt ihn zurück. Bei
  ungespeicherten Änderungen wird vorher nachgefragt.
* Das Ausblenden von Kopfzeile und Seitenleiste bleibt bei einer
  Wiederherstellung unberührt — es sind Schalter (auch als Entitäten), kein
  Teil eines Aussehens, und sie landen auch nicht im Verlauf.
* Ein Speichern ohne Änderung wird nicht festgehalten, ein Zurücksetzen schon.
* Der Verlauf liegt in einer eigenen Datei, `.storage/ha_style_hub.history`, und
  ist nur für Administratoren abrufbar.

### HA-Settings

Die Seite **HA-Settings** ist für Home Assistant selbst — nicht für die
Seitenleiste und kein Dashboard. Links stehen fünf Themen mit ihrem Status, in
der Mitte die Felder des gewählten Themas, rechts die passende Vorschau (die
Einstellungsseite mit Favoriten und Systemmonitor, Geräte & Dienste oder die
Tabellen). *Vorher* zeigt darin den gespeicherten Stand.

**Menüpunkte der Einstellungsseite.** Auf der Einstellungsseite zeichnet Home
Assistant hinter jedes Symbol einen farbigen Kreis.

* **Menüpunkte als abgerundete Boxen** — eingeschaltet wird aus dem Kreis eine
  Box mit abgerundeten Ecken. Der **Eckenradius** bestimmt, wie rund sie ist
  (0 ist eckig, große Werte ergeben wieder den Kreis).
* **Farbe der Box** — eine Farbe für alle Menüpunkte. Bleibt das Feld leer,
  behält jeder Menüpunkt die Farbe, die Home Assistant ihm gibt.
* **Farbe des Symbols**, **Größe der Box** und **Größe des Symbols** in px. Die
  Box ist nie kleiner als das Symbol; 0 heißt „wie Home Assistant es zeichnet“.
* **Rahmen und Ecken der Menüpunkte** — jeder Menüpunkt (die ganze Zeile) kann
  einen Rahmen mit Farbe und abgerundete Ecken bekommen. Wie auf der Seite
  „Aussehen“ gibt es einen Wert für alle, oder du hakst *Seiten einzeln
  festlegen* / *Ecken einzeln festlegen* an und gibst vier Werte an. Leer heißt
  „wie Home Assistant es zeichnet“ (kein Rahmen), 0 ist ein echter Wert.
* **Mouse Hover** und **Deckkraft beim Überfahren (%)** — die Farbe eines
  Menüpunkts unter der Maus, auf der Einstellungsseite und ihren Unterseiten.
  Leer bleibt der eigene Effekt von Home Assistant. Die gleiche Farbe gilt auch
  für die Felder des Systemmonitors und der Backup-Box.
* **Tipp unter dem Menü ausblenden** — entfernt die wechselnde Tipp-Zeile,
  die Home Assistant unter den Menüpunkten der Einstellungsseite zeigt.
* **Spalten und Kacheln** (am Ende der Karte):
  * **Spalten** — eine, zwei oder drei. Mit zwei oder drei Spalten wird die Seite
    breiter (zweispaltig 960 px statt 600 px; dreispaltig so breit, wie Home
    Assistant den Inhalt einer Einstellungsseite werden lässt, 1040 px). Auf einem
    schmalen Bildschirm werden es von selbst weniger Spalten; schmaler als 220 px
    wird eine Spalte nicht. Spalten und Kacheln gelten auch für die Seite
    *Einstellungen › System*, damit beide Seiten gleich aussehen; Reihenfolge und
    Ausblenden gelten nur für die Einstellungsseite.
  * **Menüpunkte als Kacheln anzeigen** — das Symbol steht über dem Namen,
    Beschreibung und Pfeil entfallen.
  * **Abstand zwischen den Menüpunkten** (1.5.8, px) — Platz zwischen den
    Einträgen innerhalb einer Karte, praktisch, wenn jeder Eintrag einen Rahmen
    hat; 0 ist das Aussehen von Home Assistant ohne Abstand. Mit Spalten gilt er
    in beide Richtungen.

**Einstellungsseite: Reihenfolge und Favoriten.** In dieser Karte geht es um
die Einstellungsseite von Home Assistant selbst (`/config`).

* **Reihenfolge und Sichtbarkeit** — Home Assistant zeigt die Menüpunkte in
  mehreren Blöcken (Karten). Die Liste zeigt sie Block für Block: Die Pfeile
  verschieben einen Punkt innerhalb seines Blocks, das Auge blendet ihn aus,
  der Stift klappt den Punkt auf: eigener **Name**, eigenes **Icon** (Auswahl
  von Home Assistant, 1.5.5), **Untertitel ausblenden**,
  **Hintergrund der Symbol-Box** und **Symbolfarbe** (sie gehen den Farben für
  alle Menüpunkte vor). Die Vorschau zeigt die Menüpunkte mit ihrer zweiten
  Zeile (dem Untertitel) wie auf der echten Seite — ohne, wenn *Untertitel
  ausblenden* gesetzt ist. In
  einen anderen Block lässt sich ein Punkt nicht verschieben. Sind alle Punkte
  eines Blocks ausgeblendet, verschwindet der Block. Ein ausgeblendeter Punkt
  ist nur ausgeblendet — die Seite dahinter bleibt über ihre Adresse
  erreichbar.
* Die Liste zeigt die Menüpunkte, die deine Einstellungsseite hatte, als sie
  zuletzt in diesem Browser geöffnet war, mit ihren Namen. Bis dahin steht dort
  eine Standardliste; öffne einmal die Einstellungsseite und komm zurück.
* **Favoriten-Leiste** — eigene Abkürzungen als Reihe von Buttons, mittig oben
  auf der Einstellungsseite. Das Plus öffnet denselben Dialog wie bei den Links
  der Seitenleiste (eine Seite aus der Liste oder ein eigener Pfad). In der
  Liste lässt sich der Name ändern, die Pfeile ändern die Reihenfolge, der
  Papierkorb entfernt einen Favoriten. Höchstens 12.
* **Position** — *Über den Karten* oder *Mittig in der Kopfleiste* der
  Einstellungsseite. In der Kopfleiste übernehmen die Favoriten die Farben der
  Leiste, solange sie keine eigenen haben. In einem Fenster schmaler als
  1000 px ist neben Titel und Buttons kein Platz; dann stehen sie über den
  Karten.
* **Aussehen bearbeiten** — der Button am Ende jedes Favoriten klappt sein
  Aussehen auf, wie bei den Gruppen der Sidebar: Textfarbe,
  Hintergrund, Iconfarbe, Icon, Höhe, Rahmenfarbe, Rahmen, Eckenradius (auf
  Wunsch je Seite und je Ecke einzeln), Großbuchstaben und *Nur Icon anzeigen,
  Text ausblenden* (der Name bleibt als Tooltip). Leer heißt wie
  vorgegeben — über den Karten wie eine Karte von Home Assistant, in der
  Kopfleiste passend zur Leiste; 0 ist ein echter Wert.

**Systemmonitor.** Eine eigene Karte setzt Prozessor, Arbeitsspeicher und
Speicher auf die Einstellungsseite — die Werte, die Home Assistant auf den
Seiten *Hardware* und *Speicher* zeigt. Ein Klick auf einen Wert öffnet die
passende Seite. Wie die Karten von Home Assistant tragen die Boxen der
Einstellungsseite (Systemmonitor, Backup, Zähler) den Kartenschatten aus dem
Theme (`ha-card-box-shadow`, 1.5.4).

* **Systemmonitor auf der Einstellungsseite anzeigen** schaltet ihn ein.
* **Position** — *Oben, unter der Favoriten-Leiste* oder *Am Ende, unter den
  Menüpunkten*.
* **Graphen anzeigen** — Prozessor und Arbeitsspeicher zusätzlich als Verlauf
  der letzten 5 Minuten, der Speicher als Balken mit belegtem und gesamtem
  Platz. Der Verlauf beginnt, sobald der Browser-Tab die Werte zum ersten Mal
  abruft; innerhalb des Tabs übersteht er einen Seitenwechsel.
* Der Monitor ist so breit wie die Karten der Seite und folgt damit den
  Spalten. Die drei Werte stehen immer nebeneinander; auf einem schmalen
  Bildschirm (Handy) etwas kleiner geschrieben.
* **Eigene Werte** — bis zu sechs eigene Entitäten neben Prozessor,
  Arbeitsspeicher und Speicher (z. B. CPU-Temperatur oder Laufzeit), mit Wert,
  Einheit und wann er sich zuletzt geändert hat; ein eigener Name ist
  freiwillig. Ein Klick öffnet die Entität. **Nur eigene Entitäten anzeigen**
  blendet Prozessor, Arbeitsspeicher und Speicher aus; dann stehen nur die
  eigenen Werte da (und die Hardware-Werte werden nicht abgerufen).
* Ab 80 % (Speicher 85 %) wird ein Wert orange, ab 95 % rot (Warn- und
  Fehlerfarbe des Themes).
* Prozessor und Arbeitsspeicher kommen alle 5 Sekunden aus der Integration
  *hardware* von Home Assistant, der Speicher einmal pro Minute vom Supervisor —
  ohne Supervisor (Container, Core) vom Datenträger mit der Konfiguration. Ohne
  die Hardware-Integration zeigt der Monitor „nicht verfügbar“.
* **Letztes Backup anzeigen (eigene Box)** — gehört zum Systemmonitor, steht
  aber in einer eigenen Box über die ganze Breite, mit eigener **Position**
  (oben – unter dem Systemmonitor – oder am Ende). Sie geht mit oder ohne
  Systemmonitor und zeigt das neueste Backup wie die Backup-Seite von Home
  Assistant: **wann** (z. B. „vor 19 Std.“, darunter Datum und Uhrzeit; orange,
  wenn es älter als 7 Tage ist, rot, wenn es noch gar keins gibt), **Größe**
  (und ob automatisch oder manuell), **Name** (und wie viele Backups vorhanden
  sind) und **Speicherort** (z. B. „Dieses System · NAS“, darunter das nächste
  automatische Backup oder die Orte, an denen es fehlgeschlagen ist). Gelesen
  wird beim Öffnen der Seite und alle 5 Minuten, solange sie offen ist. Ein
  Klick öffnet die Backup-Seite. Bei 600 px Breite stehen die vier Werte zu
  zweit.
* **Übersicht anzeigen (Zähler)** — eine dritte Box im Stil des Systemmonitors,
  mit eigener **Position** (oben – unter Systemmonitor und Backup – oder am
  Ende). Unter **Was gezählt wird** wählst du die Zähler: Geräte (darunter: wie
  viele nicht erreichbar sind – alle ihre Entitäten nicht verfügbar – und wie
  viele deaktiviert), Entitäten (darunter: wie viele nicht verfügbar sind),
  Integrationen (darunter: die Zahl der Einträge und wie viele mit Fehler),
  Apps (nur mit Supervisor; darunter: Arbeitsspeicher der laufenden Apps und
  Speicherplatz von App-Daten und -Konfiguration, alle 30 Minuten gelesen),
  Automationen (darunter: wie viele aktiv sind), Szenen (darunter: wann zuletzt
  eine aktiviert wurde), Skripte (darunter: wie viele gerade laufen, sonst wann
  zuletzt eins lief), Custom Cards (Dashboard-Ressourcen vom Typ
  JavaScript-Modul; darunter: alle Ressourcen), Blueprints (darunter:
  Automation / Skript), Benutzer (ohne die System-Benutzer; darunter: die
  Admins) und Token (deine eigenen Langzeit-Token; darunter: wann zuletzt
  einer genutzt wurde). Geräte, Entitäten, Automationen, Szenen und Skripte kommen
  direkt aus Home Assistant, der Rest wird beim Öffnen der Seite und alle 5
  Minuten abgefragt – nur für Administratoren; was Home Assistant nicht
  herausgibt, bleibt „–“. Ein Klick auf einen Zähler öffnet seine Seite.

**Geräte & Dienste als Liste.** *Einstellungen › Geräte & Dienste* zeigt die
Integrationen als Raster aus Karten. Mit **Integrationen als Liste statt als
Raster anzeigen** bekommt jede eine eigene schmale Zeile: der Name links, Anzahl
und Symbole rechts.

* **Höhe einer Zeile** (Standard 56 px, mindestens 32) und **Abstand zwischen
  den Zeilen** (Standard 8 px). Eine Zeile mit Fehlermeldung braucht etwas mehr
  Platz.
* **Maximale Breite der Liste** — 0 heißt volle Breite, ein Wert zentriert eine
  schmalere Liste.
* **Spalten** *1 / 2 / 3* — die Zeilen stehen in zwei oder drei gleich breiten
  Spalten nebeneinander; 1 ist die normale Liste von Home Assistant. Auf einem
  schmalen Bildschirm werden es von selbst weniger
  Spalten; schmaler als 260 px wird eine Spalte nicht. Gilt auch für die
  Apps-Liste.
* **Rahmenstärke**, **Eckenradius** und **Rahmenfarbe** der Zeilen. Leer
  heißt: so, wie Home Assistant die Zeile zeichnet; 0 ist ein echter Wert
  (kein Rahmen, eckige Ecken). Mit *Seiten einzeln festlegen* und *Ecken
  einzeln festlegen* gibt es je vier Werte; eine leere Seite oder Ecke nimmt den
  Gesamtwert, sonst den von Home Assistant.
* **Rahmenfarbe bei Problemen** — Integrationen mit Einrichtungsfehler oder die
  nicht geladen sind, bekommen von Home Assistant einen farbigen Rand (rot oder
  orange). Hier legst du eine eigene Farbe dafür fest. Die normale Rahmenfarbe
  ändert diese Zeilen nicht, damit ein Problem sichtbar bleibt.
* **Hintergrundfarbe der Zeilen** — eine Farbe oder ein Verlauf; leer bleibt die
  Kartenfarbe von Home Assistant. Gilt auch für die Apps-Liste und bleibt unter
  der Hover-Farbe sichtbar.
* **Schatten der Zeilen** (1.5.7, in der Gruppe *Rahmen, Shadow und Ecken der
  Zeilen*) — leer behalten die Zeilen den Kartenschatten deines Themes. Mit
  *Kein Schatten* (`none`) verschwindet er, praktisch, wenn die Liste als
  schlichte Spalten aufgebaut ist; jeder andere `box-shadow` lässt sich
  eintragen oder mit *Schatten gestalten* zusammenstellen (Vorlagen, Richtung,
  Abstand, Weichheit, Ausdehnung, Farbe, Deckkraft, nach innen). Feld leeren,
  um wieder den Schatten des Themes zu nehmen. Gilt auch für die Apps-Liste und
  den Rahmen der Einträge auf der Seite einer Integration.
* **Maus hover** — die Farbe, die die ganze Zeile unter der Maus annimmt, und
  ihre Deckkraft (0–100 %). Leer bleibt Home Assistants eigener Effekt.
* Die Vorschau zeigt Raster und Liste im Kleinen, auch eine Zeile mit Problem.

**Apps als Liste.** Unter der Listenansicht gibt es das Kästchen **Ansicht auch
für Apps übernehmen**. Ist es an, wird die Seite *Apps* (früher Add-ons) zu
denselben schmalen Zeilen: links Symbol, Name und Beschreibung (die Beschreibung
wird bei knappem Platz mit „…“ gekürzt), rechts die Marken für Update und
Vorabversion und der Status. Höhe, Abstand, maximale Breite, Rahmen, Schatten,
Ecken und Hover sind die der Liste darüber — es gibt keinen zweiten Satz Felder. Das
Kästchen wirkt nur, solange die Listenansicht an ist. Die Seite *App
installieren* bleibt unberührt.

**Seite einer Integration.** Ebenfalls unter der Listenansicht: **Auch die Seite
einer Integration gestalten** (Standard: an). Die Einträge auf der Seite
einer einzelnen Integration (Home Assistant 2026.10) bekommen Rahmen, Schatten,
Ecken, Rahmen- und Problemfarbe, Hintergrund, Abstand und Hover der Liste. Der
Hover färbt dort die anklickbaren Zeilen (1.5.7): die Geräte und die Zeile
*x Geräte*; die Zeile des Eintrags selbst ist in Home Assistant kein Knopf und
bleibt, wie sie ist. Darunter legt
**Zeilenhöhe auf der Integrationsseite** die Höhe der Einträge, Geräte und
Untereinträge dort eigens fest (32–120 px, 0 = wie Home Assistant).
**Hintergrund bei Fehlern** und **Hintergrund wenn nicht geladen** (1.5.4) färben
die Einträge, die Aufmerksamkeit brauchen: Home Assistant hinterlegt einen
Eintrag mit Fehler (z. B. Einrichtungsfehler) rot und einen, der nicht geladen
ist oder sich nicht entladen ließ, orange – hier wählst du eine eigene Farbe
oder einen Verlauf; leer bleibt die von Home Assistant. **Deckkraft beider
Hintergründe** (0–100 %) nimmt einer kräftigen Farbe für beide auf einmal die
Wucht. Solange das Kästchen an ist, zeigt die Vorschau von *Geräte & Dienste*
unter der Liste eine kleine Integrationsseite (1.5.5): einen Eintrag mit Fehler
und zwei Geräten, einen nicht geladenen und einen normalen Hub – mit Rahmen,
Ecken, Farben, Schatten, Hintergrund, Abstand, Zeilenhöhe und den Hintergründen
bei Problemen, wie eingestellt; auch der Maus-Hover wirkt dort auf den
Gerätezeilen (1.5.7).

**Tabellen: Gruppenköpfe und Zeilen.** Tabellen in Home Assistant (Automatisierungen,
Entitäten, Helfer, Geräte, …) lassen sich gruppieren, und der Gruppenkopf
(„Nicht gruppiert“, der Name eines Bereichs, …) ist eine eigene Zeile. Eine
eigene Karte legt fest, wie diese Zeile aussieht: **Hintergrund**,
**Textfarbe**, **Schriftgröße** (px) und **Schriftstärke**. Leer und 0 heißen
„wie Home Assistant es zeichnet“ (Seitenhintergrund, mittlere Stärke). Mit
eigener Farbe lassen sich die Gruppen in einer langen Liste leicht
unterscheiden. Die Vorschau zeigt eine kleine Tabelle mit zwei Gruppen. Das
Gruppieren selbst schaltest du in der Tabelle ein.

Darunter, unter **Zeilen**, die Zeilen aller Tabellen:

* **Farbe der Zeilen** — der Hintergrund jeder Zeile. Leer bleibt die Farbe von
  Home Assistant.
* **Farbe jeder zweiten Zeile** — Streifen machen eine lange Tabelle lesbarer.
  Leer heißt keine Streifen.
* **Mouse Hover** und **Deckkraft beim Überfahren (%)** — die Farbe der Zeile
  unter der Maus (0–100 %). Leer bleibt Home Assistants eigener
  Effekt.
* **Schriftgröße (px)** — 0 heißt wie Home Assistant es zeichnet, sonst 10 bis
  24 px. Die Zeilenhöhe ändert sich nicht.
* Eine ausgewählte Zeile behält die Farbe, die Home Assistant ihr gibt.

**Export und Import.** Die Karte *HA-Settings* auf der Seite *Export / Import*
speichert alle HA-Settings als
`.json`-Datei (`ha-style-hub-settings-DATUM.json`) und liest eine solche Datei
wieder ein — über die Dateiauswahl oder indem du den Text einfügst. Auch ein
vollständiger HA-Style-Hub-Export funktioniert; gelesen wird nur sein Teil
`settings`. Fehlende Schlüssel fallen auf den Standard zurück, Unbekanntes wird
ignoriert, und gespeichert wird erst mit *Speichern*. Seitenleiste, Theme und
Header bleiben unberührt.

> Diese Funktionen arbeiten mit dem Aufbau der Seiten, wie er im Quelltext von
> Home Assistant steht (ein Element `.icon-background` in der Navigationsliste;
> die Integrationskarten mit Kopf und Aktionsleiste; die Karten der Apps-Seite;
> die Zeile `.group-header` und die Zeilen in `ha-data-table`; die Karten und
> die Navigationsliste von `ha-config-dashboard`). Angefasst werden nur diese Elemente,
> nur auf Seiten unter `/config` und nur in dem Browser, in dem die Seite offen
> ist. Ändert eine spätere Home-Assistant-Version den Aufbau, geht nichts kaputt
> — die Seiten bleiben dann einfach so, wie Home Assistant sie zeichnet. Eine
> Karte, deren Innenleben nicht erkannt wird, behält ihre normale Höhe.

#### Desktop-Ansicht (1.6.4)

> **Eine andere Art, Home Assistant zu bedienen:** Endlich mehrere Fenster in
> Home Assistant gleichzeitig offen - ohne zwischen Browser-Tabs springen zu
> müssen. Einstellungen, Dashboards, Automationen und Tools liegen
> nebeneinander auf einem Desktop.

![Desktop-Ansicht einschalten und nutzen: Startmenü, angedockte Fenster, Explorer und Tetris](img/de/desktop-demo.gif)

Statt der Einstellungsseite ein Desktop wie am PC: Ein Klick auf
*Einstellungen* in der Seitenleiste öffnet einen Desktop mit Taskleiste,
Startmenü, Fenstern und Widgets. Die Seiten selbst bleiben die Seiten von
Home Assistant - sie öffnen sich als Programme in Fenstern.

![Desktop-Ansicht](img/de/desktop.webp)

**Je Browser einschalten.** Haken bei *Desktop-Ansicht in diesem Browser
verwenden* auf der Unterseite *HA-Settings › Desktop* - die Einstellungsseite
führt mit dem Button *Desktop einrichten* dorthin. Denselben Schalter gibt es
auf der Info-Seite unter *Dieses Gerät*. Der Haken gilt nur für
diesen Browser: So zeigt der PC den Desktop und Handy und Tablet behalten die
normale Einstellungsseite. Unter 900 px Fensterbreite bleibt immer die
normale Seite. Wie der Desktop aussieht (Taskleiste, Programme, Widgets),
steht in Home Assistant und gilt für jeden Browser, der ihn nutzt.

* **Start-Button** mit dem Home-Assistant-Logo: Das Startmenü zeigt alle
  Seiten der Einstellungen, die Seiten unter *System*, alle Dashboards und
  Panels und die Tools - mit Suche und Kategorien. *Kürzlich genutzt* zeigt
  die zuletzt geöffneten Programme (je Browser). Unten: der Benutzer, *Desktop gestalten*
  (öffnet *HA-Settings › Desktop*), *Neu starten* und *Desktop verlassen*
  (führt zur Startseite; der nächste Klick auf *Einstellungen* bringt den
  Desktop zurück). Dunkel oder hell richtet sich nach Home Assistant.
  Anheften, Farben und die anderen Einträge des Rechtsklick-Menüs lassen das
  Startmenü offen. **Eigene Reihenfolge** (1.6.5): Ein Programm in seiner
  Kategorie an einen anderen Platz ziehen - mit dem Finger erst lange drücken,
  dann ziehen. Im Rechtsklick-Menü geht dasselbe mit *Reihenfolge* (an den
  Anfang, ein Platz nach vorn, zurück zur Standard-Reihenfolge). *Kürzlich
  genutzt* richtet sich immer nach der Nutzung.
* **Offene Fenster bleiben gemerkt**: Wer den Desktop verlässt (oder die
  Seite neu lädt), findet beim nächsten Betreten dieselben Programme am
  selben Platz wieder - mit Größe, Lage, maximiert oder angedockt und der
  Seite, die sie zeigten. Gespeichert wird das je Browser. Auch Dashboards
  lassen sich im Fenster bearbeiten - der Karteneditor von Home Assistant
  lässt dich auf dem Desktop.
* **Rechtsklick** (oder langes Drücken bei Touch) auf ein Programm:
  *Öffnen*, *In neuem Fenster öffnen*, *An Taskleiste anheften*, *Zum
  Desktop hinzufügen* und *Farbe des Symbols* - 12 Farben, damit wichtige
  Programme leicht zu finden sind. Ein Rechtsklick auf den Desktop
  führt zu *Widget hinzufügen*, *Neuer Ordner*, *Tools*, *Fenster* (Desktop
  anzeigen, alle schließen) und *Desktop gestalten*. Seit 1.6.5 klappen
  längere Listen wie in einem Betriebssystem als Untermenü neben dem Eintrag
  auf - beim Darüberfahren, per Klick oder Tippen oder mit den Pfeiltasten.
* **Fenster**: an der Titelleiste verschieben, an jedem Rand in der Größe
  ändern, minimieren, maximieren (auch per Doppelklick auf die Titelleiste);
  an den oberen Rand gezogen wird ein Fenster maximiert, an den linken oder
  rechten Rand auf diese Hälfte angedockt.
* **Taskleiste** (*HA-Settings › Desktop › Taskleiste*): unten oder oben,
  Programme links, mittig oder rechts, Höhe 36 bis 72 px (Symbole und Uhr
  rechts wachsen mit), eigene Farbe oder *Transparent*. Angeheftete Programme werden per Drag & Drop direkt in der
  Taskleiste sortiert. Beim Zeigen auf ein Programm steht sein Name sofort da
  und bei einem offenen Fenster dazu eine kleine **Vorschau** (1.6.5): Ein Klick
  darauf holt das Fenster nach vorn, das Kreuz schließt es. Die Vorschau ist
  eine Momentaufnahme des Fensters; bei Spielen, YouTube und PixelFlop zeigt
  sie deren Symbol oder das Bild des Videos. *Vorschau der Fenster* schaltet
  sie aus - der Name bleibt.
* **Symbole auf dem Desktop** liegen in einem Raster; per Drag & Drop an einen
  anderen Platz ziehen - auf einem belegten Platz tauschen die beiden.
* **Tools** (Startmenü › *Tools*):
  * *Taschenrechner* - Punkt vor Strich, Prozent, Eingabe über die Tastatur.
  * *Notizen* - einfache Notizen mit Suche, beim Tippen in Home Assistant
    gespeichert (`.storage/ha_style_hub.notes`) und in jedem Browser gleich.
  * *Screenshot* - ein Bild des Browser-Tabs, auf Wunsch verzögert und mit
    ausgeblendetem Tool-Fenster, als PNG im lokalen Medienordner unter
    `ha-style-hub` gespeichert (*Medien › ha-style-hub*). Bildschirmaufnahmen
    erlauben Browser nur über https oder localhost.
  * *Draw* - ein einfaches Zeichenprogramm: Stift, Marker, Radierer, Linie,
    Pfeil, Rechteck und Ellipse, zehn Farben plus eine eigene, Strichstärke,
    Rückgängig/Wiederholen (Strg+Z / Strg+Y). Gemalt wird auf einer weißen
    Seite oder auf einem geöffneten Bild (ein Screenshot, eine Zeichnung oder
    ein Bild vom Rechner); gespeichert als PNG in *Medien › ha-style-hub* oder
    heruntergeladen. Klappt mit Maus, Stift und Finger.
  * *PixelFlop* (1.6.5) - ein Bildeditor für alles, was über Draw hinausgeht:
    Ebenen mit Deckkraft und Mischmodus, Auswahlen, Freistellen, Text, Formen,
    Füllen, Filter, Rückgängig/Wiederholen und Export als PNG oder
    JPG. Bilder vom Rechner kommen über das Menü oder per Drag & Drop hinein.
    Der Umschalter *Bild | 3D* öffnet einen Bereich für einfache 3D-Objekte:
    Quader, Zylinder, Kugel, Halbkugel, Kegel, Pyramide, Keil, Rohr, Ring und
    Text, mit Griffen oder genauen Zahlen verschoben, gedreht und skaliert,
    dazu verbunden, ausgeschnitten oder als Schnittmenge. Das Ergebnis geht als
    STL hinaus (zum Beispiel für den 3D-Drucker) oder wird zur Bildebene; der
    Umriss einer Bildebene wird zum Körper.
    *Projekt speichern* legt Ebenen und Körper als `.pixelflop`-Datei in deine
    Downloads, damit du später weitermachen kannst.
    Fünf Themes: *Dark*, *Light*, *Lite*, *Lite Dark* und *Modern*.
    Er läuft abgeschottet in einer eigenen Sandbox, braucht kein Internet und
    merkt sich Sprache, Theme und die Einheit der Lineale
    je Browser. Ist etwas noch nicht gespeichert oder exportiert, fragt das Fenster vor dem
    Schließen nach.
    Es ist eine **reduzierte Lite-Version**. Das vollständige Programm für
    macOS, Windows und Linux gibt es auf GitHub: [PixelFlop](https://github.com/jayjojayson/PixelFlop).
  * *Explorer* - ein Dateimanager im Stil des Explorers von Windows 11 für
    den Konfigurationsordner von Home Assistant. Weitere Speicherorte
    (`media`, `share`, `ssl` und eigene Ordner, siehe unten) und versteckte
    Dateien und Ordner wie `.storage` schaltet man mit dem Zahnrad im Explorer oder unter
    *HA-Settings › Desktop › Explorer* dazu. Kopieren, Ausschneiden und
    Einfügen (auch Strg+C / Strg+X / Strg+V), Verschieben per Drag & Drop
    (Strg = kopieren), neuer Ordner oder neue Datei, Umbenennen (F2), Löschen
    (fragt noch einmal nach - es gibt keinen Papierkorb), Hochladen (Knopf
    oder Drag & Drop vom Rechner) und Herunterladen. Unten steht immer der
    vollständige Pfad des Ordners oder der gewählten Datei - zum Kopieren.
    Ansichten: große Symbole, mittelgroße Symbole, Kacheln, Liste und Details
    (sortierbare Spalten); Bilder zeigen eine Vorschau. Zurück, Vorwärts,
    Hoch, eine Adressleiste zum Klicken oder Eintippen und eine Suche im
    Ordner. Ein Klick auf ein Bild öffnet die **Bildansicht** über dem
    Desktop (vor/zurück, Zoom, Verschieben, Drehen, in Draw öffnen,
    Herunterladen, Löschen). Code-Dateien (YAML, JSON, HTML, JS, CSS, Python,
    Text …) öffnen sich im **File editor** von Home Assistant in einem
    Fenster des Desktops, gleich mit der Datei geladen; eine weitere Datei
    kommt ins selbe Fenster. Dafür braucht es Home Assistant OS oder
    Supervised mit der App *File editor* (eine gestoppte App lässt sich aus
    dem Explorer starten); ohne sie - oder bei Speicherorten, die die App
    nicht öffnen darf (Option `enforce_basepath`) - wird die Datei nur zum
    Lesen gezeigt. Den Explorer können nur Administratoren nutzen; Speicherorte
    und versteckte Einträge prüft der Server bei jeder Anfrage.

    | Speicherort | Was es ist | Ändern |
    | --- | --- | --- |
    | `config` | Konfiguration von Home Assistant - immer da | ja |
    | `media` | Medienordner, auch Netzwerkspeicher der Art *Medien* | ja |
    | `share` (1.6.5) | gemeinsamer Ordner für Apps, auch Netzwerkspeicher der Art *Freigabe* | ja |
    | `ssl` (1.6.5) | Zertifikate und ihre Schlüssel | nur ansehen und herunterladen |
    | eigene Ordner (1.6.5) | jeder Ordner, den du in `configuration.yaml` mit `allowlist_external_dirs` oder als weiteren Eintrag von `media_dirs` freigibst | ja |

    Der Explorer sieht, was Home Assistant selbst sieht. Unter Home Assistant
    OS sind das die ersten vier. `/addons` und `/addon_configs` werden dort
    nicht an Home Assistant durchgereicht - sie stehen nur in Installationen
    zur Wahl, in denen es sie gibt. Auch eigene Ordner muss Home Assistant
    sehen können (im Container als Volume):

    ```yaml
    homeassistant:
      allowlist_external_dirs:
        - /mnt/nas
    ```
  * *Games* (1.6.5) - zwölf Spiele: Tetris, Defender,
    Asteroids, Centipede, Pac-Man, Space Invaders, Snake, Mastermind,
    Minesweeper, Frogger, 2048 und *SEKTOR NULL 3D*, ein 3D-Shooter in der
    Polarstation (braucht WebGL 2, Tastatur und Maus und eine Grafikkarte, die
    etwas kann). Im Fenster ein Spiel wählen, *Alle Spiele* führt zurück, die
    Knöpfe rechts zeigen es im Vollbild oder starten es neu. Die Spiele laufen
    abgeschottet in einer eigenen Sandbox - sie kommen nicht an Home
    Assistant heran und laden nichts aus dem Internet. Die meisten lassen
    sich mit Tastatur, Maus oder Finger spielen (Snake nur mit der Tastatur, SEKTOR
    NULL 3D mit Tastatur und Maus).
  * *YouTube* (1.6.5) - Videos suchen und in einem Fenster des Desktops
    ansehen: oben einen Suchbegriff eingeben, ein Ergebnis anklicken und es
    läuft direkt dort; der Pfeil führt zurück zu den Ergebnissen. Der Link zu
    einem Video, Short, einer Playlist oder einem Kanal
    geht auch - einfügen oder ins Fenster ziehen.
    Favoriten und zuletzt angesehene Videos merkt sich Home Assistant je
    Benutzer. Jeder Eintrag hat ein Kreuz zum Entfernen, *Verlauf löschen*
    entfernt alle angesehenen Videos. Minimiert läuft der Ton weiter.

    **Kanäle ohne API-Schlüssel.** Den Link eines Kanals einfügen
    (`youtube.com/@name`, `/channel/…`, `/c/…`, `/user/…` oder nur `@name`): Er
    zeigt die neuesten Videos und wird gemerkt. Die Übersicht zeigt dann deine
    Kanäle und *Neu aus deinen Kanälen* - die neuesten Videos von allen,
    frische mit *NEU* markiert. Bis zu 30 Kanäle je Benutzer; die Videos
    stammen aus dem öffentlichen Feed, den YouTube für jeden Kanal anbietet
    (die neuesten 15, höchstens alle 15 Minuten neu geholt).

    **Suche einmalig einrichten.** Für die Suche verlangt YouTube einen eigenen
    API-Schlüssel. Er ist kostenlos und erlaubt im Normalfall 100 Suchen am Tag
    (*Mehr laden* zählt als eine). Die erste Suche - oder das Zahnrad im
    Fenster - zeigt den Weg: in einem Google-Projekt die
    [YouTube Data API v3](https://console.cloud.google.com/apis/library/youtube.googleapis.com)
    aktivieren, unter
    [Anmeldedaten](https://console.cloud.google.com/apis/credentials) einen
    API-Schlüssel erstellen und einfügen. Den Schlüssel auf die *YouTube Data
    API v3* beschränken, aber nicht auf Webseiten, denn die Anfrage stellt Home
    Assistant selbst. Beim Speichern wird er geprüft, er gilt für alle Benutzer
    der Installation und lässt sich dort wieder löschen. Ohne Schlüssel laufen
    Links und Kanäle weiterhin und eine Suche lässt sich in einem neuen Tab
    öffnen.

    Sicherheit: Geladen wird nur der offizielle Player
    (`youtube-nocookie.com/embed`), abgeschottet in einem Rahmen mit fremdem
    Ursprung - er kommt weder an die Seite noch an die Anmeldung oder die Daten
    von Home Assistant und kann sie nicht umleiten. Die Adresse entsteht nur
    aus der geprüften ID; andere Webseiten lassen sich nicht öffnen. Die Suche
    läuft auf dem Server: Der Schlüssel liegt in
    `.storage/ha_style_hub.youtube`, geht nie an einen Browser und steht in
    keinem Export; Ergebnisse werden nur als Text gezeigt. Auch Kanäle sucht der
    Server: Er fragt nur feste Adressen von `www.youtube.com` - einmal die
    öffentliche Seite des Kanals für seine ID, danach seinen Feed. YouTube erfährt die
    Suchbegriffe und die Adresse deines Home Assistant (nur den Host, ohne
    Pfad), weil der Player das verlangt. Videos, deren Einbettung gesperrt ist,
    erscheinen nicht in der Suche; für Links dorthin gibt es *Auf YouTube
    öffnen*.
  * *Radio* (1.6.5) - öffnet den *Radio Browser* im Medienbrowser von Home
    Assistant. Der Eintrag erscheint, wenn die Integration *Radio Browser*
    eingerichtet ist. **Das Radio spielt weiter**, wenn sein Fenster zugeht:
    ein Symbol neben der Uhr öffnet den Player, ein Rechtsklick darauf bietet
    Anhalten, nächster Sender, Favorit und Beenden. Auch beim Verlassen des
    Desktops bleibt der Sender an - dort bedient ihn ein kleiner schwebender
    Player. Er lässt sich mit Maus oder Finger an jede Stelle ziehen, ein Tipp
    öffnet den ganzen Player. Neu laden beendet ihn. *HA-Settings › Desktop ›
    Desktop › Radio spielt weiter* schaltet das ab.
* **Ordner**: Rechtsklick auf den Desktop › *Neuer Ordner*. Ein Ordner
  bekommt Namen, Symbol und Farbe und nimmt Programme und Dateien auf.
  Programme zieht man auf den Ordner (oder Rechtsklick › *In Ordner legen*)
  und wieder heraus auf den Desktop. Dateien kommen per Knopf oder per Drag &
  Drop vom Rechner hinein (auf das Ordnerfenster oder den Ordner auf dem
  Desktop); Screenshots und Zeichnungen lassen sich hineinlegen. Die Dateien
  liegen im Medienordner unter `ha-style-hub/folders/` - wird ein Ordner
  gelöscht, kommen seine Programme zurück auf den Desktop und seine Dateien
  nach *Medien › ha-style-hub*.
* **Neben der Uhr**: Benachrichtigungen, Updates, Reparaturen, Prozessor,
  Arbeitsspeicher, der Benutzer und ein Streifen, der den Desktop zeigt -
  dazu bis zu vier Entitäten. Ein Klick auf die Uhr öffnet einen Kalender.
* **Radio als Widget** (1.6.5): Rechtsklick auf den Desktop › *Widget
  hinzufügen* › *Radio*. Ein Player in den Farben des Senderlogos mit einer
  **Senderskala**: ziehen, Mausrad oder Pfeiltasten und der nächste Sender
  rastet unter der Nadel ein. Auf der Skala liegen deine Favoriten (das
  Herz), ohne Favoriten zuletzt Gehörtes und beliebte Sender. Der Listenknopf
  öffnet den *Radio Browser* direkt im Widget: Favoriten, Zuletzt, Beliebt,
  In der Nähe, Länder, Sprachen und Musikrichtungen - die Leiste lässt sich
  wischen, ziehen und mit dem Mausrad rollen. Interpret und Titel des laufenden
  Songs erscheinen, wenn der Sender sie mitschickt. Die Suche geht durch dein
  Land (wie in Home Assistant eingestellt) und die beliebten Sender, in einem
  Ordner durch diesen Ordner. Abgespielt wird in diesem Browser oder auf einem
  Medienplayer von Home Assistant, der Medien durchsuchen und abspielen kann.
  Dazu gibt es Lautstärke, einen Einschlaftimer (15 bis 120 Minuten, wird am
  Ende leiser) und die Medientasten der Tastatur funktionieren. Favoriten und
  Verlauf gelten je Benutzer. Die Balken über der Skala sind Zierde und keine
  Messung des Tons. Sender, die nur einen unverschlüsselten Stream anbieten,
  können stumm bleiben, wenn Home Assistant über https geöffnet ist - das
  blockieren die Browser.
* **Widgets**: Systemmonitor, Updates, Reparaturen, Entitäten, Uhr und
  Kameras -
  im Panel oder per Rechtsklick auf den Desktop hinzugefügt, an ihrer
  Titelzeile verschoben. Wie die Symbole liegen sie auf einem Raster und
  überlappen nie: Widgets stapeln sich in Spalten, beim Ziehen zeigt ein
  Rahmen den künftigen Platz und die anderen machen Platz. Wächst ein Widget
  (mehr Updates) oder wird es mit dem Pfeil in der Titelzeile eingeklappt,
  rücken die Widgets darunter mit. Alle Widgets nutzen dieselben Größen
  (*Klein*, *Mittel*, *Groß*, *Sehr groß*). Der Systemmonitor kann seinen
  Verlauf und den Balken des Speichers ausblenden (Rechtsklick › *Verlauf
  und Balken anzeigen*).
* **Kameras als Widget** (1.6.5): Rechtsklick auf den Desktop › *Widget
  hinzufügen* › *Kamera* und eine deiner Kameras wählen - Reolink, ONVIF,
  generisch … jede `camera`-Entität funktioniert. Das Bild läuft live im
  Player von Home Assistant selbst: WebRTC, wenn Kamera und Home Assistant es
  anbieten, sonst HLS oder MJPEG. Ein Klick auf das Bild öffnet die Kamera groß
  in einem eigenen Fenster mit Ton-Regler und Vollbild. Im Rechtsklick-Menü des
  Widgets wählst du eine andere Kamera oder wechselst vom Live-Video zu einem
  Standbild alle 10 Sekunden (spart Daten und Strom). Ein eingeklapptes Widget
  und ein minimiertes Fenster laden kein Video.
* **Karten aus Home Assistant als Widgets**: Rechtsklick auf den Desktop ›
  *Widget hinzufügen* › *Karte aus Home Assistant …* öffnet das Kartenmenü
  von Home Assistant - dasselbe wie im Dashboard, eigene Karten aus HACS
  inklusive. Karte wählen, im Karteneditor von Home Assistant einrichten
  (visuell oder als Code) und in der Vorschau ansehen; ein Titel und vier
  Breiten runden es ab. Der Stift in der Titelzeile des Widgets (oder
  Rechtsklick › *Karte bearbeiten*) öffnet den Editor wieder. Im Panel (*HA-Settings › Desktop › Widgets*)
  werden Karten genauso hinzugefügt und bearbeitet. Eine Karte darf bis zu
  50 KB groß sein, alle Karten zusammen 200 KB. Stile von UIX oder card-mod
  (`uix:` / `card_mod:` im YAML) wirken wie im Dashboard.
* **Desktop**: eine Hintergrundfarbe oder zwei als Verlauf mit Richtung, ein
  Hintergrundbild (ein Pfad in Home Assistant wie `/local/wallpaper.jpg` oder
  eine `http(s)`-Adresse), das Home-Assistant-Logo in der Mitte und auf
  Wunsch die Seitenleiste von Home Assistant neben dem Desktop.
* **Partikel** (1.6.5, *HA-Settings › Desktop › Partikel*): animierte Partikel
  über der Hintergrundfarbe, dem Verlauf oder dem Hintergrundbild, unter
  Symbolen, Widgets und Fenstern. Fünf Vorlagen - *Netz*, *Sterne*, *Schnee*,
  *Blasen* und *Vielecke* - und jede Einstellung einzeln: Anzahl, Form (Kreis,
  Quadrat, Dreieck, Vieleck, Stern oder eigenes Bild), Farbe oder zufällige
  Farben, Größe, Deckkraft, Rand, Verbindungslinien, Geschwindigkeit, Richtung,
  Verhalten am Rand und was beim Zeigen (verbinden, vergrößern, wegschieben)
  oder beim Klick auf den freien Desktop passiert (hinzufügen, entfernen,
  vergrößern, wegschieben). Die Vorschau im Panel zeigt es live. Sie pausieren,
  solange ein maximiertes Fenster den Desktop verdeckt oder der Tab im
  Hintergrund liegt und stehen still, wenn das System weniger Bewegung wünscht.
  Die Partikel basieren auf
  [particles.js](https://github.com/VincentGarreau/particles.js) von Vincent
  Garreau, siehe [Credits](#credits).

![Startmenü](img/de/desktop-start.webp)

| Partikel über dem Hintergrund | Vorschau eines Fensters in der Taskleiste |
|---|---|
| ![Desktop mit animierten Partikeln](img/de/desktop-particles.webp) | ![Vorschau eines Fensters über der Taskleiste](img/de/desktop-preview.webp) |

![Tools: Taschenrechner, Notizen und Screenshot](img/de/desktop-tools.webp)

| Draw | Ein Ordner mit Programmen und Dateien |
|---|---|
| ![Draw - das Zeichenprogramm des Desktops](img/de/desktop-draw.webp) | ![Ordner mit Programmen und Dateien](img/de/desktop-folder.webp) |

| Explorer: Bilder der Klingel im Medienordner | Explorer in der Detailansicht |
|---|---|
| ![Explorer mit großen Symbolen und dem Pfad unten](img/de/desktop-explorer.webp) | ![Explorer mit sortierbaren Spalten und den Speicherorten](img/de/desktop-explorer-details.webp) |

![Die Bildansicht des Explorers](img/de/desktop-viewer.webp)

| PixelFlop | Games |
|---|---|
| ![PixelFlop - der Bildeditor des Desktops](img/de/desktop-pixelflop.webp) | ![Games auf dem Desktop](img/de/desktop-games.webp) |

![Radio als Widget mit Senderskala, Senderliste und dem Player neben der Uhr](img/de/desktop-radio.webp)

![PixelFlop - einfache 3D-Objekte im Theme Modern](img/de/desktop-pixelflop-3d.webp)

| Karten aus Home Assistant als Widgets | Kartenmenü und Karteneditor von Home Assistant |
|---|---|
| ![Thermostat-, Wetter- und Kachel-Karte auf dem Desktop](img/de/desktop-widgets.webp) | ![Karteneditor mit Vorschau, Titel und Breite](img/de/desktop-cards.webp) |

| Zwei Fenster nebeneinander | Rechtsklick: anheften, auf den Desktop, Farbe |
|---|---|
| ![Zwei Fenster an den Bildschirmhälften angedockt](img/de/desktop-windows.webp) | ![Kontextmenü eines Programms mit Symbolfarben](img/de/desktop-pin.webp) |

| Kameras live auf dem Desktop | Untermenüs im Rechtsklick-Menü |
|---|---|
| ![Zwei Kamera-Widgets und eine Kamera im eigenen Fenster](img/de/desktop-camera.webp) | ![Rechtsklick-Menü mit den Untermenüs für Widgets und Kameras](img/de/desktop-menu.webp) |
| **Heller Modus, Taskleiste oben, Verlauf und Kalender** | **HA-Settings › Desktop im Panel** |
| ![Heller Desktop mit Taskleiste oben](img/de/desktop-light.webp) | ![Einstellungen der Desktop-Ansicht im Panel](img/de/panel-desktop.webp) |

> **Mehrere Fenster gleichzeitig** (Standard an): Das erste Programm zeigt
> die echte Seite in seinem Fenster - leicht und schnell. Jedes weitere
> Fenster lädt Home Assistant noch einmal mit eigener Verbindung, wie ein
> zweiter Browser-Tab. Das braucht Arbeitsspeicher und dauert ein paar
> Sekunden. Auf schwachen Geräten - z. B. einem Raspberry Pi 4 als Server oder
> als Anzeige - besser ausschalten; dann ersetzt ein Programm die Seite im
> einen Fenster.

Der Desktop steckt in einer eigenen Datei (`ha-style-hub-desktop.js`), die
ein Browser nur lädt, wenn der Desktop dort eingeschaltet ist.

### Radio-Karte für Dashboards (1.6.5)

Das Radio des Desktops als Karte für jedes Dashboard. *Dashboard bearbeiten ›
Karte hinzufügen* und nach **HA-Style-Hub-Radio** suchen - unter *Ressourcen*
muss nichts eingetragen werden. Die Sender kommen aus der Integration *Radio
Browser* von Home Assistant; fehlt sie, führt die Karte zur Einrichtung.

| Karte mit Senderliste | Schwebend über dem Dashboard |
|---|---|
| ![Die Karte HA-Style-Hub-Radio mit Senderskala und Senderliste](img/de/radio-card.webp) | ![Die schwebende Radio-Karte unten rechts auf einem Dashboard](img/de/radio-card-floating.webp) |
| **Eingeklappt als schmale Leiste** | **Der Karteneditor** |
| ![Die schwebende Radio-Karte eingeklappt als Leiste mit Sender und Song](img/de/radio-card-folded.webp) | ![Der Editor der Radio-Karte in Home Assistant](img/de/radio-card-editor.webp) |

* **Überall derselbe Player**: Karte, Widget auf dem Desktop, das Symbol neben
  der Uhr und der kleine schwebende Player bedienen dasselbe Radio mit denselben
  Favoriten. Abgespielt wird in diesem Browser oder auf einem Medienplayer von
  Home Assistant.
* **Schwebend**: Der Player liegt über der Seite. An der Titelleiste oder an der
  eingeklappten Leiste lässt er sich an jede Stelle ziehen - mit Maus oder
  Finger, jeder Browser merkt sich seine eigene. Im Bearbeitungsmodus und in den
  Fenstern der Desktop-Ansicht steht die Karte an ihrem normalen Platz.
* **Einklappbar**: Der Pfeil oben rechts macht aus der Karte eine schmale Leiste
  mit Sender, Song, Wiedergabe und nächstem Sender.
* **Interpret und Titel**: Viele Sender schicken sie im Stream mit. Ein Browser
  kommt daran nicht heran, deshalb öffnet Home Assistant den Stream des laufenden
  Senders etwa alle 15 Sekunden kurz, liest den Titel und legt wieder auf.
  Erlaubt sind nur öffentliche Adressen, nichts aus deinem Heimnetz. Sender ohne
  diese Angabe zeigen keinen Titel und Songtexte sind in den Streams nicht
  enthalten.
* **Keine Karte auf der Seite?** Solange das Radio läuft, erscheint auf allen
  anderen Seiten der kleine schwebende Player. *HA-Settings › Desktop › Desktop ›
  Radio spielt weiter* schaltet das ab; dann endet das Radio, wenn du die Karte
  verlässt.

Alles lässt sich im Karteneditor einstellen. In YAML:

```yaml
type: custom:ha-style-hub-radio
title: Küche              # leer: Radio
floating: true            # Vorgabe false
position: bottom-right    # bottom-/top- mit left, center oder right
width: 340                # 260 bis 560, nur schwebend
collapsed: false          # als schmale Leiste starten
background: station       # oder theme: Kartenhintergrund deines Themes
tab: fav                  # erste Liste: fav, recent, popular, local, country, language, tag
media_player: media_player.kueche   # Vorgabe für die Wiedergabe, leer: dieser Browser
show_song: true
show_equalizer: true
show_dial: true
show_volume: true
```

## Deinstallation

Die Integration unter *Einstellungen → Geräte & Dienste* entfernen. Die
gespeicherte Konfiguration wird dabei gelöscht, die Seitenleiste ist nach einem
Neuladen wieder im Originalzustand.

## Changelog

Alle Änderungen jeder Version stehen ausführlich in [changelog_de.md](changelog_de.md) (englisch: [changelog.md](changelog.md)).

## Credits

* **[UIX](https://github.com/Lint-Free-Technology/uix)** (UI eXtension, der
  Nachfolger von card-mod, MIT-Lizenz) - der Weg, wie HA Style Hub seine
  Stylesheets in die Elemente von Home Assistant bringt, folgt diesem Ansatz.
  Das wird an vielen Stellen genutzt: Kopfzeile der Dashboards,
  Einstellungsseiten, Geräte & Dienste, Apps, Profil und Tabellen. Vielen Dank für die Vorarbeit! UIX muss dafür
  nicht installiert sein.
* **[particles.js](https://github.com/VincentGarreau/particles.js)** von
  **[Vincent Garreau](https://vincentgarreau.com)** (MIT-Lizenz) - die
  animierten Partikel der Dashboards und des Desktops. HA Style Hub liefert eine
  angepasste Fassung mit (`www/ha-style-hub-particles.js`, Lizenztext und Liste
  der Änderungen stehen in der Datei). Vielen Dank für dieses tolle Projekt!
* **[three.js](https://github.com/mrdoob/three.js)** (MIT-Lizenz) und
  **[N8AO](https://github.com/N8python/n8ao)** (CC0) zeichnen *SEKTOR NULL 3D*;
  die Schrift darin ist **Saira Condensed** (SIL Open Font License 1.1).

## Lizenz

MIT — siehe [LICENSE](../LICENSE).
