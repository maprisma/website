/**
 * Maprisma App Catalog & Layout Config (Managed by Netcup Control · sha256:34729c18ee0c)
 * -----------------------------------------------------------------------------------
 * Source of truth: /mnt/Data/Projects/netcup-control/state/site-control.json
 * Regenerate via: netcup-control-core apply
 */
window.MAPRISMA_SITE = {
  "defaultCols": 2,
  "layoutStyle": "bento",
  "motion": "lively",
  "heroAppId": "maprisma",
  "heroScreenshot": "assets/screenshots/maprisma-map.webp",
  "categories": [
    {
      "id": "all",
      "label": "All Apps",
      "label_de": "Alle Apps",
      "enabled": true
    },
    {
      "id": "ai",
      "label": "AI & Voice",
      "label_de": "KI & Sprache",
      "enabled": true
    },
    {
      "id": "desktop",
      "label": "Desktop Apps",
      "label_de": "Desktop-Apps",
      "enabled": true
    },
    {
      "id": "monitors",
      "label": "Panel Monitors",
      "label_de": "Panel-Monitore",
      "enabled": true
    },
    {
      "id": "shell",
      "label": "Shell & Windowing",
      "label_de": "Shell & Fenster",
      "enabled": true
    }
  ]
};

window.MAPRISMA_APPS = [
  {
    "id": "maprisma",
    "name": "Maprisma",
    "version": "v2.2.8",
    "repoSlug": "maprisma/maprisma",
    "tagline": "Your AI agents, local LLMs, models & MCP tools on one visual map",
    "tagline_de": "Deine KI-Agenten, lokalen LLMs, Modelle & MCP-Tools auf einer Karte",
    "description": "See, connect and put to work your entire local and cloud AI setup. Draw a line to wire coding agents (Claude Code, Codex, Copilot, Gemini, Antigravity, OpenCode, Pi) to local LLMs (llama.cpp, Ollama, LM Studio, vLLM), MCP servers, and skill folders — and plan and run whole projects with a team of agents on the Projects tab, the AI Project Center: a lead, implementers and a read-only reviewer, with your approval before anything runs. Live agent activity reporting, an opt-in local activity log, SHA-256 verified installs, security checks, and full Undo.",
    "description_de": "Sieh, verbinde und nutze dein gesamtes lokales und Cloud-KI-Setup. Ziehe eine Linie, um Coding-Agenten (Claude Code, Codex, Copilot, Gemini, Antigravity, OpenCode, Pi) mit lokalen LLMs (llama.cpp, Ollama, LM Studio, vLLM), MCP-Servern und Skill-Ordnern zu verknüpfen — und plane und führe ganze Projekte mit einem Team aus Agenten im Projekte-Tab aus, dem AI Project Center: Leitung, Umsetzung und ein Prüfer nur mit Lesezugriff, und nichts läuft ohne deine Freigabe. Dazu Live-Aktivitätsberichte, ein optionales lokales Aktivitätsprotokoll, SHA-256-geprüfte Installationen, Sicherheitscheck und Rückgängig-Funktion.",
    "category": "ai",
    "categoryLabel": "AI & Voice",
    "categoryLabel_de": "KI & Sprache",
    "featured": true,
    "tech": "Flutter · Dart",
    "desktops": [
      "COSMIC",
      "KDE Plasma",
      "Hyprland",
      "Linux",
      "macOS"
    ],
    "icon": "assets/icons/maprisma.svg",
    "github": "https://github.com/maprisma/maprisma",
    "releases": "https://github.com/maprisma/maprisma/releases",
    "installCmd": "# Download the latest release archive from GitHub Releases, verify & install:\nsha256sum -c maprisma-*-x86_64.tar.gz.sha256\ntar -xzf maprisma-*-x86_64.tar.gz && cd maprisma-*\n./install.sh",
    "highlights": [
      "New in 2.1.5: run projects on a schedule — daily, on chosen weekdays or every few hours, even while Maprisma is closed",
      "New in 2.1.5: drag and drop to move cards and boxes, Ctrl+Up/Down, and a list of every keyboard shortcut",
      "AI Project Center: plan & run projects with a team of agents, approved by you",
      "Draw-to-connect 2D/3D map with live preview & Undo",
      "Live agent activity reports & opt-in local activity log (TXT/JSON/MCP)",
      "SHA-256 verified local LLM downloads & per-agent security check",
      "Also available for macOS (Apple Silicon)"
    ],
    "highlights_de": [
      "Neu in 2.1.5: Projekte nach Zeitplan ausführen — täglich, an gewählten Wochentagen oder alle paar Stunden, auch wenn Maprisma geschlossen ist",
      "Neu in 2.1.5: Karten und Boxen per Drag & Drop verschieben, Strg+Hoch/Runter und eine Liste aller Tastenkürzel",
      "AI Project Center: Projekte mit einem Agenten-Team planen & ausführen, mit deiner Freigabe",
      "Verbinden per Linie auf der 2D-/3D-Karte mit Vorschau & Undo",
      "Live-Aktivitätsberichte & optionales lokales Aktivitätsprotokoll (TXT/JSON/MCP)",
      "SHA-256-geprüfte lokale LLM-Downloads & Sicherheitscheck pro Agent",
      "Auch für macOS (Apple Silicon) verfügbar"
    ],
    "screenshots": [
      {
        "src": "assets/screenshots/maprisma-projects-tab.webp",
        "caption": "The Projects tab with a project open, next to the AI Map",
        "caption_de": "Der Projekte-Tab mit einem geöffneten Projekt, neben der KI-Karte"
      },
      {
        "src": "assets/screenshots/maprisma-project-center.webp",
        "caption": "AI Project Center: a project's goal, its plan and its team of agents",
        "caption_de": "AI Project Center: Ziel, Plan und Agenten-Team eines Projekts"
      },
      {
        "src": "assets/screenshots/maprisma-map.webp",
        "caption": "Visual map connecting MCP servers, coding agents, providers, and local models",
        "caption_de": "Visuelle Karte für MCP-Server, Coding-Agenten, Anbieter und lokale Modelle"
      },
      {
        "src": "assets/screenshots/maprisma-demo.gif",
        "caption": "Animated demo: wire an agent to a local LLM, model, MCP server, and skill folder",
        "caption_de": "Animierte Demo: Agent per Linie mit lokalem LLM, Modell, MCP-Server und Skills verbinden"
      },
      {
        "src": "assets/screenshots/maprisma-connect.webp",
        "caption": "Preview every connection before applying, with one-click Undo",
        "caption_de": "Jede Änderung vorab prüfen und jederzeit mit einem Klick rückgängig machen"
      },
      {
        "src": "assets/screenshots/maprisma-ask-ai.webp",
        "caption": "Ask AI assistant: configure MCP servers and skills through reviewed proposals",
        "caption_de": "Ask-AI-Assistent: MCP-Server und Skills über geprüfte Vorschläge einrichten"
      }
    ]
  },
  {
    "id": "theme",
    "name": "Maprisma Theme",
    "version": "v0.8.8",
    "repoSlug": "maprisma/theme",
    "tagline": "Unified theme manager, custom palette builder & workspace presets",
    "tagline_de": "Theme-Manager, eigener Farbpaletten-Editor & Workspace-Layouts",
    "description": "Every desktop theme in one keyboard-first gallery for COSMIC, KDE Plasma, and Hyprland. Create themes from any wallpaper, assign day/night schedules or per-workspace themes, configure fonts and blur, or ask a coding agent / local model to design a new palette.",
    "description_de": "Alle Desktop-Themes an einem Ort für COSMIC, KDE Plasma und Hyprland. Erstelle eigene Themes aus jedem Hintergrundbild, nutze Tag-/Nacht-Automatik oder Themes pro Arbeitsfläche, passe Schriften und Unschärfe an oder lass dir per Ask AI ein neues Theme entwerfen.",
    "category": "desktop",
    "categoryLabel": "Desktop Apps",
    "categoryLabel_de": "Desktop-Apps",
    "featured": true,
    "tech": "Flutter · Rust",
    "desktops": [
      "COSMIC",
      "KDE Plasma",
      "Hyprland"
    ],
    "icon": "assets/icons/theme.svg",
    "github": "https://github.com/maprisma/theme",
    "releases": "https://github.com/maprisma/theme/releases",
    "installCmd": "# AppImage from GitHub Releases (github.com/maprisma/theme/releases):\nsha256sum -c Maprisma-Theme-*-x86_64.AppImage.sha256\nchmod +x Maprisma-Theme-*-x86_64.AppImage\n./Maprisma-Theme-*-x86_64.AppImage\n# Or from source, with bar icon and desktop integration:\ngit clone https://github.com/maprisma/theme.git maprisma-theme\ncd maprisma-theme\n./tools/install-local",
    "highlights": [
      "Syncs desktop, terminal & editor colors (colors.toml)",
      "Generate themes from pictures or via Ask AI",
      "Drag-and-drop workspace layout presets"
    ],
    "highlights_de": [
      "Synchronisiert Desktop-, Terminal- & Editor-Farben (colors.toml)",
      "Themes aus Bildern oder per Ask AI generieren",
      "Workspace-Layouts bequem per Drag & Drop festlegen"
    ],
    "screenshots": [
      {
        "src": "assets/screenshots/theme-gallery.webp",
        "caption": "Keyboard-first theme gallery with live desktop previews and favorites",
        "caption_de": "Schnelle Theme-Galerie mit Live-Desktopvorschau und Favoriten"
      },
      {
        "src": "assets/screenshots/theme-ask-ai.webp",
        "caption": "Ask AI theme designer using local models or coding agents",
        "caption_de": "Ask-AI-Theme-Designer mit lokalen Modellen oder Coding-Agenten"
      },
      {
        "src": "assets/screenshots/theme-presets.webp",
        "caption": "Per-workspace window limits and tiling layout presets",
        "caption_de": "Fensterlimits und Tiling-Layouts pro Arbeitsfläche"
      },
      {
        "src": "assets/screenshots/theme-tokyo-night.webp",
        "caption": "Sample coordinated Tokyo Night desktop theme preview",
        "caption_de": "Beispielvorschau des abgestimmten Tokyo-Night-Themes"
      }
    ]
  },
  {
    "id": "chords",
    "name": "Maprisma Chords",
    "version": "v1.7.15",
    "repoSlug": "maprisma/chords",
    "tagline": "Chords, tabs, notation, Beat & Rhythm Practice, and animated Guitar/Violin/Bass Tuner for any song",
    "tagline_de": "Akkorde, Tabs, Noten, Beat- & Rhythmus-Übung und animiertes Stimmgerät für Gitarre, Violine & Bass",
    "description": "Drop an audio file, paste a YouTube link, or record desktop audio directly — Maprisma Chords analyses harmony, tempo, time signature (2/4, 3/4, 4/4, 5/4, 6/8, 7/4, 7/8), key, solos, bass, and drums with its own pure-Rust engine and bundled neural instrument tagger (zero ffmpeg or yt-dlp required). Practise along on drag-and-drop scrollable multi-instrument lanes with a live Beat lane, hideable chord & controls sidebar, Guitar/Piano/Bass chord diagrams, per-instrument notation, dedicated Rhythm Practice with a sample-accurate Rust sequencer, animated Guitar/Violin/Bass Tuner, PDF/ChordPro export, and Ask AI coaching.",
    "description_de": "Ziehe eine Audiodatei hinein, füge einen YouTube-Link ein oder nimm den Desktop-Ton direkt auf — Maprisma Chords erkennt Akkorde, Tempo, Taktart (2/4, 3/4, 4/4, 5/4, 6/8, 7/4, 7/8), Tonart, Solos, Bass und Schlagzeug komplett lokal mit seiner eigenen Pure-Rust-Engine samt neuralem Instrumenten-Tagger (ohne ffmpeg oder yt-dlp). Übe auf sortierbaren Mehrspur-Zeitachsen mit Beat-Spur, ausblendbarer Seitenleiste, Gitarren-/Klavier-/Bass-Akkorddiagrammen, Notenschrift pro Instrument, eigener Rhythmus-Übung mit samplegenauem Rust-Sequenzer, animiertem Stimmgerät für Gitarre/Violine/Bass, PDF-/ChordPro-Export und Ask-AI-Coaching.",
    "category": "desktop",
    "categoryLabel": "Desktop Apps",
    "categoryLabel_de": "Desktop-Apps",
    "featured": true,
    "tech": "Flutter · Rust · ONNX",
    "desktops": [
      "COSMIC",
      "KDE Plasma",
      "Hyprland",
      "Linux"
    ],
    "icon": "assets/icons/chords.svg",
    "github": "https://github.com/maprisma/chords",
    "releases": "https://github.com/maprisma/chords/releases",
    "installCmd": "# Clone & install locally (builds the pure-Rust audio/MIR engine, Flutter desktop app, and tray icon):\ngit clone https://github.com/maprisma/chords.git maprisma-chords\ncd maprisma-chords\n./tools/install-local",
    "highlights": [
      "New in 1.6: real time signature detection (2/4–7/8, e.g. Take Five in 5/4), a Rhythm Practice page with a sample-accurate Rust sequencer, 14 grooves and 10 percussion kits (Acoustic, Cajón, Latin, Jazz Brushes, 808, Woodblock, Tabla, Djembe, Darbuka, Taiko), song rhythm extraction, Ask AI presets and free Web Rhythm Packs, plus a hideable Practice sidebar",
      "Animated Guitar, Violin & Bass Tuner with live PipeWire microphone pitch detection (hybrid YIN + spectral: no octave jumps, no mains hum) and Karplus–Strong / bowed reference tones",
      "Pure-Rust audio & MIR engine with bundled neural instrument tagger (no ffmpeg or yt-dlp)",
      "Live Beat timeline lane alongside multi-instrument lanes (Guitar, Keys, Saxophone, Trumpet, Flute, Violin, Bass, Drums) with per-channel mute",
      "Switchable Guitar, Piano & 4-string Bass chord diagrams and standard notation (treble 8vb, concert treble & bass F-clef)",
      "Library manages both Songs (artist, style & category groups) and Rhythm Presets, with PDF/ChordPro export, slow-down & A–B loops",
      "Available in 8 languages (EN, DE, ES, FR, IT, NL, PL, PT) with native desktop theming"
    ],
    "highlights_de": [
      "Neu in 1.6: echte Taktart-Erkennung (2/4–7/8, z. B. Take Five in 5/4), Rhythmus-Übung mit samplegenauem Rust-Sequenzer, 14 Grooves und 10 Percussion-Sets (Akustik, Cajón, Latin, Jazz-Besen, 808, Woodblock, Tabla, Djembe, Darbuka, Taiko), Rhythmus aus Songs übernehmen, KI-Presets und kostenlose Web-Rhythmuspakete sowie ausblendbare Übungs-Seitenleiste",
      "Animiertes Stimmgerät für Gitarre, Violine & Bass mit Live-PipeWire-Mikrofon-Tonerkennung (hybrid YIN + spektral: keine Oktavsprünge, kein Netzbrummen) und authentischen Referenztönen",
      "Pure-Rust-Audio- & MIR-Engine mit gebündeltem neuralem Instrumenten-Tagger (ohne ffmpeg oder yt-dlp)",
      "Live-Beat-Zeitachse neben Mehrspur-Spuren (Gitarre, Tasten, Saxophon, Trompete, Flöte, Violine, Bass, Schlagzeug) mit Kanal-Stummschaltung",
      "Umschaltbare Gitarren-, Klavier- & 4-Saiter-Bass-Diagramme und Notenschrift (Gitarren-, Konzert-Violinschlüssel & Bassschlüssel)",
      "Bibliothek verwaltet Songs (Interpret-, Stil- & Kategoriengruppen) und Rhythmus-Presets mit PDF-/ChordPro-Export, Slow-Down & A–B-Schleifen",
      "In 8 Sprachen verfügbar (DE, EN, ES, FR, IT, NL, PL, PT) mit nativem Desktop-Theme"
    ],
    "screenshots": [
      {
        "src": "assets/screenshots/chords-practice-beat-164.webp",
        "caption": "Practice with the Beat lane right under Chords: detected time signature, bar starts, beats and off-beats, synced with tab and notation",
        "caption_de": "Üben mit Beat-Spur direkt unter den Akkorden: erkannte Taktart, Taktanfänge, Schläge und Off-Beats, synchron zu Tab und Noten"
      },
      {
        "src": "assets/screenshots/chords-tuner-164.webp",
        "caption": "Animated Guitar, Violin & Bass Tuner: live microphone pitch, cents gauge, tighten/loosen hints and per-string Tuned ✓",
        "caption_de": "Animiertes Stimmgerät für Gitarre, Violine & Bass: Live-Tonhöhe vom Mikrofon, Cent-Anzeige, Spannen-/Lockern-Hinweise und Gestimmt ✓ pro Saite"
      },
      {
        "src": "assets/screenshots/chords-rhythm-164.webp",
        "caption": "Rhythm Practice: Groove Wheel, strumming hand and 5-lane step sequencer, here a Balkan 7/8 groove with the Darbuka & Riq kit",
        "caption_de": "Rhythmus-Übung: Groove-Rad, Schlaghand und 5-spuriger Step-Sequenzer, hier ein Balkan-7/8-Groove mit dem Darbuka-&-Riq-Kit"
      },
      {
        "src": "assets/screenshots/chords-timeline.webp",
        "caption": "Multi-instrument Practice Timeline with Piano chord diagrams, Saxophone & Keys lanes, Notation, and per-channel audio mute",
        "caption_de": "Mehrspur-Übungszeitachse mit Klavier-Akkorddiagrammen, Saxophon- & Tasten-Spuren, Noten und Kanal-Stummschaltung"
      },
      {
        "src": "assets/screenshots/chords-bass-mode.webp",
        "caption": "4-string Bass chord preview, Guitar & Bass tab lanes, and Bass F-clef notation with inline instrument filter",
        "caption_de": "4-Saiter-Bass-Akkordvorschau, Gitarren- & Bass-Tabs sowie Notenschrift im Bassschlüssel mit Direktfilter"
      },
      {
        "src": "assets/screenshots/chords-sheet.webp",
        "caption": "Interactive Chord Sheet with Guitar/Piano/Bass diagrams, Capo/Transpose/Easy controls, and finger-by-finger chord preview",
        "caption_de": "Interaktives Songblatt mit Gitarren-/Klavier-/Bass-Diagrammen, Kapo/Transponieren/Einfach und Griffvorschau"
      },
      {
        "src": "assets/screenshots/chords-library.webp",
        "caption": "Private local song library with YouTube link paste, audio file drop, live desktop Listen capture, and Ask AI",
        "caption_de": "Private lokale Song-Bibliothek mit YouTube-Import, Audio-Drop, Desktop-Aufnahme und Ask AI"
      }
    ]
  },
  {
    "id": "radio",
    "name": "Maprisma Radio",
    "version": "v0.9.12",
    "repoSlug": "maprisma/radio",
    "tagline": "Stream thousands of international radio stations on an interactive 3D Earth globe",
    "tagline_de": "Tausende internationale Radiosender auf einem interaktiven 3D-Globus streamen",
    "description": "Spin the planet with your mouse and tune into live broadcasts anywhere on Earth. Maprisma Radio renders an interactive GPU-accelerated 3D Earth globe with Natural Earth coastlines and glowing city beacons backed by the open radio-browser.info directory. Filter both the globe and station list by genre (News, Jazz, Rock, Pop, Classical, Electronic, Chill & Lo-Fi, World, Talk, and more), search across stations, countries, and cities, manage a searchable drag-to-reorder Favorites list with 1–9 quick-play slots, and stream reliably over isolated mpv IPC with live ICY track titles and a native bar icon.",
    "description_de": "Drehe die Erdkugel mit der Maus und höre Live-Radiosender aus aller Welt. Maprisma Radio rendert einen interaktiven GPU-beschleunigten 3D-Globus mit Natural-Earth-Küstenlinien und leuchtenden Sender-Punkten auf Basis des offenen radio-browser.info-Verzeichnisses. Filtere Globus und Senderliste sofort nach Kategorie (Nachrichten, Jazz, Rock, Pop, Klassik, Elektronisch, Chill & Lo-Fi, Welt, Talk u. v. m.), suche nach Sendern, Ländern und Städten, verwalte deine durchsuchbare, per Drag-and-Drop sortierbare Favoritenliste mit 1–9 Schnellstart und streame stabil über isoliertes mpv-IPC mit Live-ICY-Titelanzeige und eigenem Bar-Icon.",
    "category": "desktop",
    "categoryLabel": "Desktop Apps",
    "categoryLabel_de": "Desktop-Apps",
    "featured": true,
    "tech": "Flutter · Rust · GLSL · mpv",
    "desktops": [
      "COSMIC",
      "KDE Plasma",
      "Hyprland",
      "Linux"
    ],
    "icon": "assets/icons/radio.svg",
    "github": "https://github.com/maprisma/radio",
    "releases": "https://github.com/maprisma/radio/releases",
    "installCmd": "# Clone & install locally (builds the Flutter desktop app, GLSL 3D globe, and Rust bar icon; requires mpv):\ngit clone https://github.com/maprisma/radio.git maprisma-radio\ncd maprisma-radio\n./tools/install-local",
    "highlights": [
      "Interactive 3D Earth globe (GLSL raycast shader + Natural Earth 50m coastlines) with mouse-drag inertia, scroll-wheel zoom (up to 6×), double-click fly-to, and pulsing active broadcast beacon",
      "Thousands of international stations via radio-browser.info with mirror failover, atomic local disk cache, live remote search, and built-in starter stations",
      "Instant category filtering across both globe and station list: News, Jazz, Rock, Pop, Classical, Electronic, Chill & Lo-Fi, Hip-Hop & Soul, Blues, Metal, Folk & Country, World & Latin, Talk & Culture, and Sports",
      "Manageable, searchable Favorites sidebar with drag-to-reorder, custom nicknames, Show on globe, Undo on removal, and 1–9 keyboard quick-play",
      "Background playback & on-air bar icon: closing the window while playing keeps streaming until stopped; active broadcast icon indicator and right-click Play, Pause & Stop menu on Hyprland/KDE + COSMIC applet",
      "Isolated system mpv JSON IPC streaming with strict HTTP(S) URL validation, live ICY track titles, codec/bitrate readout, and automatic reconnect backoff",
      "Freely resizable responsive layout (440×400 to 4K) with draggable side-panel splitters, see-through/glassy window support, light & dark globe themes, and 8 languages (EN, DE, FR, ES, IT, PT, NL, PL)"
    ],
    "highlights_de": [
      "Interaktiver 3D-Globus (GLSL-Raycast-Shader + Natural-Earth-50m-Küstenlinien) mit Maus-Drehung samt Nachlauf, Mausrad-Zoom (bis 6×), Doppelklick-Anflug und pulsierendem Live-Sender-Signal",
      "Tausende internationale Sender über radio-browser.info mit Spiegelserver-Failover, lokalem Cache, Live-Suche und eingebauter Startliste",
      "Sofortiger Kategoriefilter für Globus und Senderliste: Nachrichten, Jazz, Rock, Pop, Klassik, Elektronisch, Chill & Lo-Fi, Hip-Hop & Soul, Blues, Metal, Folk & Country, Welt & Latin, Talk & Kultur sowie Sport",
      "Verwaltbare, durchsuchbare Favoriten-Seitenleiste mit Drag-and-Drop-Sortierung, eigenen Namen, Auf-Globus-zeigen, Rückgängig-Funktion und 1–9 Schnellstart-Tasten",
      "Hintergrund-Wiedergabe & On-Air-Bar-Icon: Schließen des Fensters spielt weiter bis zum Stopp; aktives Sende-Symbol und Rechtsklick-Menü mit Play, Pause & Stopp unter Hyprland/KDE + COSMIC-Applet",
      "Isoliertes mpv-JSON-IPC-Streaming mit strikter HTTP(S)-Prüfung, Live-ICY-Titelanzeige, Codec-/Bitraten-Info und automatischer Wiederverbindung",
      "Frei skalierbares responsives Fenster (440×400 bis 4K) mit ziehbaren Seitenleisten, transparenten/Glassy-Fenstern, hellem & dunklem Globus-Design und 8 Sprachen (DE, EN, FR, ES, IT, PT, NL, PL)"
    ],
    "screenshots": [
      {
        "src": "assets/screenshots/radio-globe-012.webp",
        "caption": "Interactive 3D Earth globe with 4,500+ glowing radio beacons, searchable Favorites rail (1–9 quick-play), category chips, and live ICY track display",
        "caption_de": "Interaktiver 3D-Globus mit über 4.500 leuchtenden Sender-Punkten, durchsuchbarer Favoritenleiste (1–9 Schnellstart), Kategorie-Chips und Live-ICY-Titelanzeige"
      },
      {
        "src": "assets/screenshots/radio-search-012.webp",
        "caption": "Unified search and genre filtering narrow both the 3D globe beacons and the virtualized station drawer simultaneously",
        "caption_de": "Einheitliche Suche und Genre-Filter filtern gleichzeitig die leuchtenden Globus-Punkte und die Senderliste rechts"
      },
      {
        "src": "assets/screenshots/radio-light-012.webp",
        "caption": "Adaptive Light & Dark cartographic globe themes matching your Maprisma desktop palette and window transparency",
        "caption_de": "Adaptives helles und dunkles Globus-Design passend zur Maprisma-Desktop-Palette und Fenstertransparenz"
      }
    ]
  },
  {
    "id": "price-watch",
    "name": "Maprisma Price Watch",
    "version": "v0.1.5",
    "repoSlug": "maprisma/price-watch",
    "tagline": "Watch product prices in the shops you choose and get told when one drops",
    "tagline_de": "Produktpreise in Shops deiner Wahl im Blick behalten und bei jeder Preissenkung erfahren",
    "description": "Type a product or an EAN, or paste a shop's product page: Price Watch searches the web, shows each shop's delivered price (price plus shipping, converted to your currency at the European Central Bank's daily rate), and watches the pages you pick for as long as you like, also while its window is closed. Prices come only from the structured data shops put into their pages (JSON-LD, microdata, Open Graph); nothing is guessed. What is known about a shop (domain age, certificate, Impressum, your own warnings) is shown as evidence, never as a verdict, and the optional Ask AI only proposes products: Price Watch opens every page itself. No account, no shop logins; your watches and prices stay on your PC.",
    "description_de": "Tippe ein Produkt oder eine EAN ein oder füge die Produktseite eines Shops ein: Price Watch sucht im Web, zeigt für jeden Shop den Lieferpreis (Preis plus Versand, zum Tageskurs der Europäischen Zentralbank in deine Währung umgerechnet) und beobachtet die Seiten, die du auswählst, so lange du willst, auch bei geschlossenem Fenster. Preise stammen nur aus den strukturierten Daten der Shopseiten (JSON-LD, Microdata, Open Graph); nichts wird geraten. Was über einen Shop bekannt ist (Alter der Domain, Zertifikat, Impressum, eigene Warnungen), erscheint als Hinweis, nie als Urteil, und das optionale Ask AI schlägt nur Produkte vor: Price Watch öffnet jede Seite selbst. Kein Konto, kein Shop-Login; deine Watches und Preise bleiben auf deinem PC.",
    "category": "desktop",
    "categoryLabel": "Desktop Apps",
    "categoryLabel_de": "Desktop-Apps",
    "featured": true,
    "tech": "Flutter · Dart · Rust",
    "desktops": [
      "COSMIC",
      "KDE Plasma",
      "Hyprland",
      "Linux"
    ],
    "icon": "assets/icons/price-watch.svg",
    "github": "https://github.com/maprisma/price-watch",
    "releases": "https://github.com/maprisma/price-watch/releases",
    "installCmd": "# AppImage from GitHub Releases (github.com/maprisma/price-watch/releases), the app window only:\nsha256sum -c Maprisma-Price-Watch-*-x86_64.AppImage.sha256\nchmod +x Maprisma-Price-Watch-*-x86_64.AppImage\n./Maprisma-Price-Watch-*-x86_64.AppImage\n# Or from source, with bar icon and background checks (Flutter, Dart, cargo):\ngit clone https://github.com/maprisma/price-watch.git maprisma-price-watch\ncd maprisma-price-watch\nFLUTTER=/path/to/flutter/bin tools/install-local",
    "highlights": [
      "Search, see, pick: type a product, an EAN, or a shop's product page, tick the offers that show your product, and press Watch selected",
      "Wishes in the same line, read locally in 8 languages: “with PayPal”, “within 3 days”, “for 3 months”, “notify me below 300 €”",
      "Fair comparison by delivered price in your area's currency (ECB daily rates), with delivery time, payment methods, and stock as the shop's page states them",
      "Shop evidence, never a verdict: domain age (RDAP), certificate, Impressum, warnings you attach, and lookup links",
      "Background checks by a systemd user timer, each watch at its own interval, with one desktop notification for price drops; bar icon as KDE/Hyprland tray and COSMIC applet",
      "Web search via DuckDuckGo, plus Brave Search, Google, or your SearXNG server with your own keys; optional Ask AI with the helper chosen in Maprisma Settings",
      "Polite and local: https only, robots.txt honoured, one request per shop at a time; watches and prices stay in a local database"
    ],
    "highlights_de": [
      "Suchen, sehen, auswählen: Produkt, EAN oder Produktseite eines Shops eingeben, die passenden Angebote ankreuzen und Ausgewählte beobachten drücken",
      "Wünsche in derselben Zeile, lokal in 8 Sprachen gelesen: „mit PayPal“, „innerhalb von 3 Tagen“, „für 3 Monate“, „melde dich unter 300 €“",
      "Fairer Vergleich nach Lieferpreis in der Währung deines Gebiets (EZB-Tageskurse), mit Lieferzeit, Zahlungsarten und Lagerstand, wie die Shopseite sie nennt",
      "Hinweise zum Shop, nie ein Urteil: Alter der Domain (RDAP), Zertifikat, Impressum, eigene Warnungen und Links zum Nachschlagen",
      "Prüfung im Hintergrund per systemd-Benutzer-Timer, jede Watch in ihrem eigenen Takt, mit einer Desktop-Benachrichtigung bei Preissenkungen; Leisten-Icon als KDE/Hyprland-Tray und COSMIC-Applet",
      "Websuche über DuckDuckGo, mit eigenen Schlüsseln auch Brave Search, Google oder dein SearXNG-Server; optional Ask AI mit dem in Maprisma Settings gewählten Helfer",
      "Rücksichtsvoll und lokal: nur https, robots.txt wird beachtet, eine Anfrage pro Shop zur Zeit; Watches und Preise bleiben in einer lokalen Datenbank"
    ],
    "screenshots": [
      {
        "src": "assets/screenshots/price-watch-watches-011.webp",
        "caption": "Your watches with the best delivered price, the latest drop, and the shops of the selected watch (demo data)",
        "caption_de": "Deine Watches mit dem besten Lieferpreis, der letzten Preissenkung und den Shops der gewählten Watch (Demodaten)"
      },
      {
        "src": "assets/screenshots/price-watch-search-011.webp",
        "caption": "One line with your wishes: web results with delivered prices, an accessory flagged, nothing ticked for you",
        "caption_de": "Eine Zeile mit deinen Wünschen: Web-Treffer mit Lieferpreisen, ein Zubehörteil markiert, nichts vorab angekreuzt"
      },
      {
        "src": "assets/screenshots/price-watch-evidence-011.webp",
        "caption": "Shop evidence: what was found, what could not be checked, and links to look it up yourself",
        "caption_de": "Hinweise zum Shop: was gefunden wurde, was nicht geprüft werden konnte, und Links zum Selbstnachschlagen"
      },
      {
        "src": "assets/screenshots/price-watch-ask-ai-011.webp",
        "caption": "Ask AI proposes products for a vague wish; Price Watch reads every page itself",
        "caption_de": "Ask AI schlägt Produkte für einen ungefähren Wunsch vor; Price Watch liest jede Seite selbst"
      }
    ]
  },
  {
    "id": "ai-monitor",
    "name": "Maprisma AI Monitor",
    "version": "v0.1.0",
    "repoSlug": "maprisma/ai-monitor",
    "tagline": "See what your AI assistants are working on — across Claude Code, Antigravity, Gemini CLI, OpenCode, and more",
    "tagline_de": "Sieh auf einen Blick, woran deine KI-Assistenten arbeiten — für Claude Code, Antigravity, Gemini CLI, OpenCode und mehr",
    "description": "Connect your AI assistants on a visual radial map and follow live tasks, daily summaries, searchable history, and time, token, and payment-type breakdowns in plain language — without code snippets or prompts. AI Monitor makes no network connections, runs a write-only stdio MCP server by default (history read access is off unless switched on in Settings), redacts common secret patterns (API keys, tokens, passwords) before saving, and shares its SQLite database cleanly with the Omarchy plugin.",
    "description_de": "Verbinde deine KI-Assistenten auf einer visuellen Karte und verfolge laufende Aufgaben, Tagesübersichten, durchsuchbaren Verlauf sowie Zeit-, Token- und Abrechnungs-Auswertungen in klarer Alltagssprache — ohne Code oder Prompts. AI Monitor baut keine Netzwerkverbindungen auf, startet einen standardmäßig nur schreibenden stdio-MCP-Server (Lesezugriff auf den Verlauf ist standardmäßig aus), entfernt gängige Geheimnismuster (API-Schlüssel, Token, Passwörter) vor dem Speichern und teilt sich die SQLite-Datenbank nahtlos mit dem Omarchy-Plugin.",
    "category": "ai",
    "categoryLabel": "AI & Voice",
    "categoryLabel_de": "KI & Sprache",
    "featured": true,
    "tech": "Flutter · Dart · Rust",
    "desktops": [
      "COSMIC",
      "KDE Plasma",
      "Hyprland",
      "Linux"
    ],
    "icon": "assets/icons/ai-monitor.svg",
    "github": "https://github.com/maprisma/ai-monitor",
    "releases": "https://github.com/maprisma/ai-monitor/releases",
    "installCmd": "# Release archive (recommended — installs app, COSMIC applet & KDE/Hyprland tray):\nsha256sum -c maprisma-ai-monitor-*-x86_64.tar.gz.sha256\ntar -xzf maprisma-ai-monitor-*-x86_64.tar.gz && cd maprisma-ai-monitor-*\n./install.sh\n# Or portable AppImage (add `tray` for the KDE/Hyprland system-tray icon):\nsha256sum -c Maprisma-AI-Monitor-*-x86_64.AppImage.sha256\nchmod +x Maprisma-AI-Monitor-*-x86_64.AppImage\n./Maprisma-AI-Monitor-*-x86_64.AppImage",
    "highlights": [
      "Visual radial Map: drag or click to connect 8 AI assistants (Claude Code, Antigravity, Gemini CLI, OpenCode, Copilot CLI, LM Studio; guided setup for Codex & Goose) with exact-span edits and one-click Undo",
      "Live Today view, searchable History with Markdown export, and Stats by agent, topic, and payment type",
      "Native stdio MCP server: write-only by default, per-request opt-in for reading history, redacts common secret patterns (API keys, tokens, passwords) before saving, and topic mute switches",
      "Optional bar icons included: COSMIC panel applet and KDE Plasma / Hyprland system-tray icon that highlight while an agent is working",
      "Full COSMIC, KDE Plasma, and Hyprland theme & window-transparency support in 8 languages (EN, DE, FR, ES, IT, PT, NL, PL)"
    ],
    "highlights_de": [
      "Visuelle Karte: per Ziehen oder Klick bis zu 8 KI-Assistenten verbinden (Claude Code, Antigravity, Gemini CLI, OpenCode, Copilot CLI, LM Studio; geführte Einrichtung für Codex & Goose) mit zielgenauer Bearbeitung und 1-Klick-Undo",
      "Live-Tagesansicht, durchsuchbarer Verlauf mit Markdown-Export sowie Statistiken nach Agent, Thema und Zahlungsart",
      "Nativer stdio-MCP-Server: standardmäßig nur schreibend, Lesezugriff per Schalter je Anfrage, entfernt gängige Geheimnismuster (API-Schlüssel, Token, Passwörter) vor dem Speichern und Themen-Stummschaltung",
      "Optionale Leisten-Icons inklusive: COSMIC-Panel-Applet und KDE-Plasma-/Hyprland-Systembereich-Symbol, die bei aktiven Agenten aufleuchten",
      "Volle COSMIC-, KDE-Plasma- und Hyprland-Unterstützung für Design & Fenstertransparenz in 8 Sprachen (EN, DE, FR, ES, IT, PT, NL, PL)"
    ],
    "screenshots": [
      {
        "src": "assets/screenshots/ai-monitor-map.webp",
        "caption": "Radial agent map with live active indicators, connection controls, and per-agent payment type (demo data)",
        "caption_de": "Radiale Agenten-Karte mit Live-Status, Verbindungssteuerung und Zahlungsart pro Agent (Demodaten)"
      },
      {
        "src": "assets/screenshots/ai-monitor-today.webp",
        "caption": "Today view showing running tasks on the left and finished plain-language summaries on the right",
        "caption_de": "Heute-Ansicht mit laufenden Aufgaben links und fertigen Zusammenfassungen in Alltagssprache rechts"
      },
      {
        "src": "assets/screenshots/ai-monitor-stats.webp",
        "caption": "Stats view with daily stacked activity bars, time by agent and topic, and payment-type breakdown",
        "caption_de": "Statistik-Ansicht mit gestapelter Tagesaktivität, Zeit nach Agent und Thema sowie Abrechnungsübersicht"
      }
    ]
  },
  {
    "id": "wlan-monitor",
    "name": "Maprisma WLAN Monitor",
    "version": "v0.2.0",
    "repoSlug": "maprisma/wlan-monitor",
    "tagline": "See who is on your Wi-Fi in plain words, right from the panel",
    "tagline_de": "Im Klartext sehen, wer in deinem WLAN ist — direkt aus der Leiste",
    "description": "A radar icon in your panel that shows Wi-Fi signal quality in plain words, live throughput, VPN reachability warnings, and every device on your network grouped by Wi-Fi band or platform — with instant alerts when an unknown device joins.",
    "description_de": "Ein Radar-Icon in deiner Leiste zeigt Signalqualität in klaren Worten, Live-Durchsatz, VPN-Hinweise für dein Heimnetz und alle verbundenen Geräte gruppiert nach Frequenzband oder Hersteller — samt Warnpunkt bei neuen Geräten.",
    "category": "monitors",
    "categoryLabel": "Panel Monitors",
    "categoryLabel_de": "Panel-Monitore",
    "featured": false,
    "tech": "Rust (libcosmic) · Python",
    "desktops": [
      "COSMIC",
      "KDE Plasma",
      "Hyprland"
    ],
    "icon": "assets/icons/wlan.svg",
    "github": "https://github.com/maprisma/wlan-monitor",
    "releases": null,
    "installCmd": "git clone https://github.com/maprisma/wlan-monitor.git maprisma-wlan-monitor\ncd maprisma-wlan-monitor\n./install.sh",
    "highlights": [
      "Device list & interactive Wi-Fi band tree map",
      "VPN local-network block detection & FRITZ!Box mesh info",
      "Red badge alert when a new device joins"
    ],
    "highlights_de": [
      "Geräteliste & Netzwerkkarte nach WLAN-Bändern",
      "VPN-Heimnetz-Prüfung & FRITZ!Box-Mesh-Details",
      "Sofort-Hinweis, wenn ein neues Gerät beitritt"
    ],
    "screenshots": [
      {
        "src": "assets/screenshots/wlan-devices.webp",
        "caption": "Connected devices grouped by platform with signal quality and VPN check",
        "caption_de": "Verbundene Geräte nach Plattform gruppiert inklusive Signalstärke & VPN-Check"
      },
      {
        "src": "assets/screenshots/wlan-map.webp",
        "caption": "Network topology map organized by 6 GHz, 5 GHz, 2.4 GHz, and LAN",
        "caption_de": "Netzwerkkarte aufgeteilt nach 6 GHz, 5 GHz, 2,4 GHz und LAN"
      }
    ]
  },
  {
    "id": "llm-monitor",
    "name": "Maprisma LLM Monitor",
    "version": "v0.2.0",
    "repoSlug": "maprisma/llm-monitor",
    "tagline": "Live GPU/unified memory, context fill & tok/s monitor for local LLMs",
    "tagline_de": "GPU-/Unified-Memory, Kontext-Füllstand & Tok/s lokaler LLMs in Leiste & Menüleiste",
    "description": "See at a glance from your Linux panel or macOS menu bar when llama.cpp, Ollama, LM Studio, or vLLM is holding GPU/unified memory, how full its context window is (green-to-red bar), live tokens/sec, which agent is using it, and free memory with a single click.",
    "description_de": "Sieh auf einen Blick in deiner Linux-Leiste oder macOS-Menüleiste, wann llama.cpp, Ollama, LM Studio oder vLLM GPU- bzw. Unified-Memory belegen, wie voll das Kontextfenster ist (Grün-bis-Rot-Balken), wie schnell Tokens generiert werden, welcher Agent das Modell nutzt — plus 1-Klick-Speicherfreigabe.",
    "category": "monitors",
    "categoryLabel": "Panel Monitors",
    "categoryLabel_de": "Panel-Monitore",
    "featured": false,
    "tech": "Rust (libcosmic) · SwiftUI · Python",
    "desktops": [
      "COSMIC",
      "KDE Plasma",
      "Hyprland",
      "macOS"
    ],
    "icon": "assets/icons/llm.svg",
    "github": "https://github.com/maprisma/llm-monitor",
    "releases": null,
    "installCmd": "git clone https://github.com/maprisma/llm-monitor.git maprisma-llm-monitor\ncd maprisma-llm-monitor\n./install.sh",
    "highlights": [
      "Live VRAM / unified memory split: LLM vs. desktop vs. free memory",
      "Context & output buffer fill + live tok/s + one-click memory unload",
      "Available for Linux panels & native macOS (Apple Silicon) menu bar"
    ],
    "highlights_de": [
      "VRAM- & Unified-Memory-Aufteilung: Modelle vs. System vs. frei",
      "Kontext-Füllstand, Live-Tok/s & 1-Klick-Speicherfreigabe",
      "Für Linux-Panels & native macOS-Menüleiste (Apple Silicon)"
    ],
    "screenshots": [
      {
        "src": "assets/screenshots/llm-monitor.webp",
        "caption": "Detailed GPU VRAM, context buffer fill, tokens/sec, and active runtime breakdown",
        "caption_de": "Detailansicht zu GPU-Speicher, Kontextpuffer, Tok/s und aktiven LLM-Diensten"
      }
    ]
  },
  {
    "id": "bluetooth-monitor",
    "name": "Maprisma Bluetooth Monitor",
    "version": "v0.2.0",
    "repoSlug": "maprisma/bluetooth-monitor",
    "tagline": "Every wireless device, dongle & battery level mapped in your panel",
    "tagline_de": "Alle Funkgeräte, USB-Dongles & Akkustände übersichtlich im Panel",
    "description": "Tracks batteries and connections across Bluetooth adapters and Logitech Unifying, Bolt, Nano, and Lightspeed dongles. The panel icon shifts color or morphs into the device needing a charge, and the popup includes full Bluetooth scanning and pairing.",
    "description_de": "Überwacht Akkustände und Verbindungen über Bluetooth-Adapter sowie Logitech Unifying-, Bolt-, Nano- und Lightspeed-Empfänger hinweg. Das Leisten-Icon warnt farblich bei schwachem Akku, und das Popup bietet direktes Bluetooth-Koppeln.",
    "category": "monitors",
    "categoryLabel": "Panel Monitors",
    "categoryLabel_de": "Panel-Monitore",
    "featured": false,
    "tech": "Rust (libcosmic) · Python",
    "desktops": [
      "COSMIC",
      "KDE Plasma",
      "Hyprland"
    ],
    "icon": "assets/icons/bluetooth.svg",
    "github": "https://github.com/maprisma/bluetooth-monitor",
    "releases": null,
    "installCmd": "git clone https://github.com/maprisma/bluetooth-monitor.git maprisma-bluetooth-monitor\ncd maprisma-bluetooth-monitor\n./install.sh",
    "highlights": [
      "Visual map of PC, USB receivers & Bluetooth adapters",
      "Low/critical battery warnings right on the bar icon",
      "Built-in Bluetooth scan, pair, connect & audio switch"
    ],
    "highlights_de": [
      "Verbindungskarte für PC, USB-Dongles & Bluetooth-Adapter",
      "Akku-Warnfarben direkt am Leisten-Icon",
      "Integriertes Suchen, Koppeln & Verbinden von Geräten"
    ],
    "screenshots": [
      {
        "src": "assets/screenshots/bluetooth-map.webp",
        "caption": "Connection map of USB Bolt/Unifying dongles, adapters, and device batteries",
        "caption_de": "Verbindungskarte aller Bolt-/Unifying-Empfänger, Adapter und Akkustände"
      },
      {
        "src": "assets/screenshots/bluetooth-pair.webp",
        "caption": "Integrated Bluetooth pairing and connection management",
        "caption_de": "Direkte Bluetooth-Kopplung und Verbindungsverwaltung im Panel"
      }
    ]
  },
  {
    "id": "hue-lights",
    "name": "Maprisma Hue Lights",
    "version": "v0.2.0",
    "repoSlug": "maprisma/hue-lights",
    "tagline": "Local-only Philips Hue rooms, zones, dimmers & scenes in panel & menu bar",
    "tagline_de": "Philips Hue Räume, Zonen, Dimmer & Szenen lokal aus Leiste & Menüleiste",
    "description": "Control Philips Hue rooms, zones, individual bulbs, and scenes straight from a Linux panel applet/tray or native macOS (Apple Silicon) menu bar app. Communicates strictly over local HTTPS with pinned bridge certificates — zero cloud account required, translated into 8 languages.",
    "description_de": "Steuere Philips-Hue-Räume, Zonen, einzelne Lampen und Szenen direkt über dein Linux-Panel/Tray oder die native macOS-Menüleisten-App (Apple Silicon). Kommuniziert ausschließlich lokal per HTTPS mit deiner Hue Bridge — komplett ohne Cloud-Konto und in 8 Sprachen übersetzt.",
    "category": "monitors",
    "categoryLabel": "Panel Monitors",
    "categoryLabel_de": "Panel-Monitore",
    "featured": false,
    "tech": "Rust (libcosmic) · SwiftUI · Python",
    "desktops": [
      "COSMIC",
      "KDE Plasma",
      "Hyprland",
      "macOS"
    ],
    "icon": "assets/icons/hue.svg",
    "github": "https://github.com/maprisma/hue-lights",
    "releases": null,
    "installCmd": "git clone https://github.com/maprisma/hue-lights.git maprisma-hue-lights\ncd maprisma-hue-lights\n./install.sh",
    "highlights": [
      "Room & zone cards glowing in their live light color",
      "100% local HTTPS to bridge · 8 UI languages",
      "Available for Linux panels & native macOS (Apple Silicon) menu bar"
    ],
    "highlights_de": [
      "Raum- & Zonenkarten leuchten in ihrer aktuellen Lichtfarbe",
      "100 % lokal über deine Bridge · 8 Oberflächensprachen",
      "Für Linux-Panels & native macOS-Menüleiste (Apple Silicon)"
    ],
    "screenshots": [
      {
        "src": "assets/screenshots/hue-rooms.webp",
        "caption": "Room and zone brightness cards with live status count",
        "caption_de": "Raum- und Zonenkarten mit Helligkeitsreglern und Live-Status"
      },
      {
        "src": "assets/screenshots/hue-scenes.webp",
        "caption": "Expanded room card with individual light sliders and one-click scenes",
        "caption_de": "Aufgeklappter Raum mit Einzellampen und Szenenauswahl"
      }
    ]
  },
  {
    "id": "settings",
    "name": "Maprisma Settings",
    "version": "v0.18.0",
    "repoSlug": "maprisma/settings",
    "tagline": "Install, update, remove Maprisma & system apps and place bar icons",
    "tagline_de": "Maprisma- & System-Apps installieren, aktualisieren, entfernen & Leisten-Icons platzieren",
    "description": "The central control hub for the Maprisma family and your Linux desktop. Install, update, and cleanly remove any Maprisma app, manage your other installed apps, place panel and tray icons on COSMIC, KDE Plasma, and Maprisma Shell, check desktop compatibility automatically after COSMIC, KDE, Hyprland, or CachyOS upgrades, and see and change every keyboard shortcut of your desktop on one Shortcuts page. Shared Ask AI rules, Appearance, Voice, Notifications, Presets, and Optimize live here too.",
    "description_de": "Die zentrale Steuerung für alle Maprisma-Apps und deinen Linux-Desktop. Installiere, aktualisiere und entferne Maprisma-Apps per Klick, verwalte deine übrigen Programme, platziere Leisten- und Tray-Symbole unter COSMIC, KDE Plasma und Maprisma Shell, prüfe die Desktop-Kompatibilität automatisch nach COSMIC-, KDE-, Hyprland- oder CachyOS-Upgrades und ändere alle Tastenkürzel auf einer Seite. Gemeinsame Ask-AI-Regeln, Darstellung, Spracheingabe, Benachrichtigungen, Presets und Optimieren gibt es hier auch.",
    "category": "desktop",
    "categoryLabel": "Desktop Apps",
    "categoryLabel_de": "Desktop-Apps",
    "featured": true,
    "tech": "Flutter · Dart · Rust",
    "desktops": [
      "COSMIC",
      "KDE Plasma",
      "Hyprland",
      "Linux"
    ],
    "icon": "assets/icons/settings.svg",
    "github": "https://github.com/maprisma/settings",
    "releases": "https://github.com/maprisma/settings/releases",
    "installCmd": "# AppImage from GitHub Releases (github.com/maprisma/settings/releases):\nsha256sum -c Maprisma-Settings-*-x86_64.AppImage.sha256\nchmod +x Maprisma-Settings-*-x86_64.AppImage\n./Maprisma-Settings-*-x86_64.AppImage\n# Or from source, with bar icon and desktop integration:\ngit clone https://github.com/maprisma/settings.git maprisma-settings\ncd maprisma-settings\n./tools/install-local",
    "highlights": [
      "New in 0.18: a Plugins page lists KDE widgets and KWin scripts, COSMIC applets, Hyprland plugins, Maprisma add-ons, Claude Code plugins, AI skills, MCP servers and Omarchy plugins; switch them on or off, update them or uninstall your own",
      "New in 0.17: the sidebar is grouped by topic (Apps & Windows, Network, Appearance & Style, Input & Output, AI & Voice, System) with a symbol per group; drag groups and pages, make, rename, fold or delete groups; resize the sidebar, which scrolls sideways when names are long",
      "New in 0.16: Background Desktop Compatibility Monitor checks installed Maprisma apps after COSMIC, KDE, Hyprland, or CachyOS upgrades and distinguishes Update available from Update needed",
      "Shortcuts page lists every desktop shortcut with readable names across Hyprland, KDE Plasma (kglobalaccel), and COSMIC",
      "One-click install & atomic updates for all Maprisma apps",
      "Panel & system tray icon placement + shared Appearance, Ask AI safety rules, and Voice settings"
    ],
    "highlights_de": [
      "Neu in 0.18: Eine Seite Plugins zeigt KDE-Widgets und KWin-Skripte, COSMIC-Applets, Hyprland-Plugins, Maprisma-Erweiterungen, Claude-Code-Plugins, KI-Skills, MCP-Server und Omarchy-Plugins; ein- und ausschalten, aktualisieren oder eigene deinstallieren",
      "Neu in 0.17: Die Seitenleiste ist nach Themen gruppiert (Apps & Fenster, Netzwerk, Erscheinungsbild & Stil, Eingabe & Ausgabe, KI & Sprache, System), mit einem Symbol je Gruppe; Gruppen und Seiten per Drag & Drop verschieben, Gruppen anlegen, umbenennen, einklappen oder löschen; die Seitenleiste ist in der Breite verstellbar und scrollt seitlich bei langen Namen",
      "Neu in 0.16: Hintergrund-Kompatibilitätsprüfung für installierte Maprisma-Apps nach COSMIC-, KDE-, Hyprland- oder CachyOS-Upgrades mit klarer Unterscheidung zwischen Update verfügbar und Update nötig",
      "Die Seite Tastenkürzel zeigt alle Kürzel des Desktops mit lesbaren Namen unter Hyprland, KDE Plasma (kglobalaccel) und COSMIC",
      "1-Klick-Installation & atomare Updates für alle Maprisma-Apps",
      "Leisten- und System-Tray-Icons + gemeinsame Darstellungs-, Ask-AI- und Spracheingabe-Einstellungen"
    ],
    "screenshots": [
      {
        "src": "assets/screenshots/settings-shortcuts.webp",
        "caption": "Every keyboard shortcut of the desktop in one place, sorted into categories, with search and filters",
        "caption_de": "Alle Tastenkürzel des Desktops an einem Ort, nach Kategorien sortiert, mit Suche und Filtern"
      },
      {
        "src": "assets/screenshots/settings-apps.webp",
        "caption": "Manage installed Maprisma apps, updates, bar icons, and Ask AI rules",
        "caption_de": "Installierte Maprisma-Apps, Updates, Leisten-Icons und Ask-AI-Regeln verwalten"
      }
    ]
  },
  {
    "id": "launcher",
    "name": "Maprisma Launcher",
    "version": "v0.5.8",
    "repoSlug": "maprisma/launcher",
    "tagline": "Theme-aware app launcher, AI package advisor, live shortcut map & dock",
    "tagline_de": "Theme-passender App-Starter, KI-Paketberater, Live-Tastenkarte & Dock",
    "description": "Launch apps, switch windows, organize custom groups, and bind global shortcuts with an owner-colored live keyboard map. Includes an optional layer-shell dock, 3D workspace cube view, and Ask AI package recommendations powered by cloud agents or local LLMs.",
    "description_de": "Starte Apps, wechsle Fenster, organisiere eigene Gruppen und vergib globale Tastenkürzel auf einer farbcodierten Live-Tastaturkarte. Mit optionalem Wayland-Dock, 3D-Würfelansicht und Ask-AI-Paketempfehlungen über lokale LLMs oder Coding-Agenten.",
    "category": "desktop",
    "categoryLabel": "Desktop Apps",
    "categoryLabel_de": "Desktop-Apps",
    "featured": true,
    "tech": "Flutter · Rust",
    "desktops": [
      "COSMIC",
      "KDE Plasma",
      "Hyprland"
    ],
    "icon": "assets/icons/launcher.svg",
    "github": "https://github.com/maprisma/launcher",
    "releases": "https://github.com/maprisma/launcher/releases",
    "installCmd": "# AppImage from GitHub Releases (github.com/maprisma/launcher/releases):\nsha256sum -c Maprisma-Launcher-*-x86_64.AppImage.sha256\nchmod +x Maprisma-Launcher-*-x86_64.AppImage\n./Maprisma-Launcher-*-x86_64.AppImage\n# Or from source, with bar icon and desktop integration:\ngit clone https://github.com/maprisma/launcher.git maprisma-launcher\ncd maprisma-launcher\n./tools/install-local",
    "highlights": [
      "App groups, window switcher & optional dock",
      "Live owner-colored global shortcut keyboard map",
      "Ask AI package advisor in 8 languages"
    ],
    "highlights_de": [
      "App-Gruppen, Fensterwechsler & optionales Dock",
      "Farbcodierte Live-Tastaturkarte für globale Shortcuts",
      "Ask-AI-Softwareberater in 8 Sprachen"
    ],
    "screenshots": [
      {
        "src": "assets/screenshots/launcher-grid.webp",
        "caption": "Grouped app cards with rich window actions, floating launch, and shortcut menu",
        "caption_de": "Gruppierte App-Karten mit Fensteraktionen, Floating-Start und Shortcut-Menü"
      },
      {
        "src": "assets/screenshots/launcher-ask-ai.webp",
        "caption": "Ask AI software advisor running locally on Ollama / llama.cpp or cloud agents",
        "caption_de": "Ask-AI-Paketberater lokal mit Ollama / llama.cpp oder Cloud-Agenten"
      },
      {
        "src": "assets/screenshots/launcher-keys.webp",
        "caption": "Owner-colored live keyboard shortcut map with conflict-free rebinding",
        "caption_de": "Farbcodierte Live-Tastenkarte für konfliktfreies Umbelegen von Shortcuts"
      },
      {
        "src": "assets/screenshots/launcher-cube.webp",
        "caption": "3D cube view and optional Wayland layer-shell dock",
        "caption_de": "3D-Würfelansicht und optionales Wayland-Layer-Shell-Dock"
      },
      {
        "src": "assets/screenshots/launcher-dock.webp",
        "caption": "Minimal bottom dock with pinned apps and quick desktop actions",
        "caption_de": "Schlankes Dock mit angehefteten Apps und Desktop-Schnellaktionen"
      }
    ]
  },
  {
    "id": "playground",
    "name": "Maprisma Playground",
    "version": "v0.4.8",
    "repoSlug": "maprisma/playground",
    "tagline": "Benchmark, pit head-to-head, and play chess with your AI agents & LLMs",
    "tagline_de": "KI-Agenten & lokale LLMs testen, blind vergleichen und im Schach fordern",
    "description": "Test what the AI agents and local models on your PC can really do — one experiment per tab. Compare speed and token cost side-by-side, judge blind head-to-head answers, play chess against agents, test vision models, or generate images locally via Vulkan.",
    "description_de": "Probiere aus, was die KI-Agenten und lokalen Modelle auf deinem PC leisten — ein Experiment pro Tab. Vergleiche Geschwindigkeit und Kosten direkt nebeneinander, bewerte Antworten im Blindvergleich, spiele Schach gegen Agenten, teste Bilderkennung oder generiere Bilder lokal per Vulkan.",
    "category": "ai",
    "categoryLabel": "AI & Voice",
    "categoryLabel_de": "KI & Sprache",
    "featured": true,
    "tech": "Flutter · Rust",
    "desktops": [
      "COSMIC",
      "KDE Plasma",
      "Linux"
    ],
    "icon": "assets/icons/playground.svg",
    "github": "https://github.com/maprisma/playground",
    "releases": "https://github.com/maprisma/playground/releases",
    "installCmd": "# AppImage from GitHub Releases (github.com/maprisma/playground/releases):\nsha256sum -c Maprisma-Playground-*-x86_64.AppImage.sha256\nchmod +x Maprisma-Playground-*-x86_64.AppImage\n./Maprisma-Playground-*-x86_64.AppImage\n# Or from source, with bar icon and desktop integration:\ngit clone https://github.com/maprisma/playground.git maprisma-playground\ncd maprisma-playground\n./tools/install-local",
    "highlights": [
      "Speed, token & cost benchmarks across agents",
      "Blind head-to-head judging & agent Chess",
      "Local Vulkan image generation (stable-diffusion.cpp)"
    ],
    "highlights_de": [
      "Geschwindigkeits-, Token- & Kostenvergleich",
      "Blind-Duell-Bewertung & Agenten-Schach",
      "Lokale Vulkan-Bildgenerierung (stable-diffusion.cpp)"
    ],
    "screenshots": [
      {
        "src": "assets/screenshots/playground-chess.webp",
        "caption": "Play chess against local LLMs or coding agents, or watch two agents play",
        "caption_de": "Schach gegen lokale LLMs oder Coding-Agenten — oder Agent gegen Agent"
      },
      {
        "src": "assets/screenshots/playground-speed.webp",
        "caption": "Run identical prompts across multiple agents and local models to compare speed & cost",
        "caption_de": "Gleiche Aufgabe an mehrere Agenten & lokale Modelle senden: Tempo & Kosten im Vergleich"
      },
      {
        "src": "assets/screenshots/playground-automaton.webp",
        "caption": "Interactive cellular automaton playground tab",
        "caption_de": "Interaktiver Zellulärer-Automat-Tab"
      },
      {
        "src": "assets/screenshots/playground-generate.webp",
        "caption": "100% local text-to-image generation on your GPU with SHA-256 verified weights",
        "caption_de": "100 % lokale Bildgenerierung auf deiner Grafikkarte mit SHA-256-geprüften Modellen"
      }
    ]
  },
  {
    "id": "dictation",
    "name": "Maprisma Dictation",
    "version": "v0.1.0",
    "repoSlug": "maprisma/dictation",
    "tagline": "Local Whisper voice dictation & top-center AI voice overlay for Linux & macOS",
    "tagline_de": "Lokale Whisper-Spracheingabe & KI-Sprach-Overlay für Linux & macOS",
    "description": "Local GPU-accelerated voice dictation and a sleek top-center aura pill overlay. On Linux it provides one shared D-Bus voice service (`com.maprisma.Voice1`) via whisper.cpp + Vulkan; on macOS (Apple Silicon) it ships as a native SwiftUI menu bar app with whisper.cpp Metal, Option+Space hotkey, auto-paste, and safe desktop commands in 8 languages.",
    "description_de": "Lokale GPU-beschleunigte Spracheingabe mit schwebendem Aura-Overlay am oberen Bildschirmrand. Unter Linux als gemeinsamer D-Bus-Sprachdienst (`com.maprisma.Voice1`) mit whisper.cpp + Vulkan; unter macOS (Apple Silicon) als native SwiftUI-Menüleisten-App mit whisper.cpp Metal, Option+Leertaste-Kürzel, Auto-Einfügen und sicheren Sprachbefehlen in 8 Sprachen.",
    "category": "ai",
    "categoryLabel": "AI & Voice",
    "categoryLabel_de": "KI & Sprache",
    "featured": false,
    "tech": "Rust · SwiftUI · whisper.cpp",
    "desktops": [
      "COSMIC",
      "KDE Plasma",
      "Hyprland",
      "macOS"
    ],
    "icon": "assets/icons/dictation.svg",
    "github": "https://github.com/maprisma/dictation",
    "releases": null,
    "installCmd": "git clone https://github.com/maprisma/dictation.git maprisma-dictation\ncd maprisma-dictation\n./install.sh",
    "highlights": [
      "Offline GPU speech-to-text via whisper.cpp (Vulkan on Linux, Metal on macOS)",
      "Floating aura overlay with global shortcut, VAD auto-stop & AI helper answers",
      "Native macOS (Apple Silicon) menu bar app & 8 UI languages"
    ],
    "highlights_de": [
      "Offline-Spracherkennung auf der GPU via whisper.cpp (Vulkan unter Linux, Metal auf macOS)",
      "Schwebendes Aura-Overlay mit globalem Kürzel, VAD-Auto-Stopp & KI-Antworten",
      "Native macOS-Menüleisten-App (Apple Silicon) & 8 Oberflächensprachen"
    ],
    "screenshots": [
      {
        "src": "assets/screenshots/dictation-preview.svg",
        "caption": "Top-center aura voice pill and session D-Bus voice service",
        "caption_de": "Schwebendes Sprach-Overlay mit Aura-Ring und lokalem D-Bus-Sprachdienst"
      }
    ]
  },
  {
    "id": "notifier",
    "name": "Maprisma Notifier",
    "version": "v0.1.0",
    "repoSlug": "maprisma/notifier",
    "tagline": "Persistent notification history, unread badge & scheduled Do Not Disturb",
    "tagline_de": "Benachrichtigungsverlauf, Ungelesen-Zähler & zeitgesteuertes Nicht stören",
    "description": "A lightweight notification center for COSMIC, KDE Plasma, and Hyprland. Keeps your desktop's native popups intact while recording a searchable, per-app grouped notification history with unread counts and manual or scheduled Do Not Disturb.",
    "description_de": "Eine schlanke Benachrichtigungszentrale für COSMIC, KDE Plasma und Hyprland. Die nativen Desktop-Popups bleiben erhalten, während Maprisma Notifier alle Meldungen nach App gruppiert speichert — inklusive Ungelesen-Zähler und Nicht-stören-Zeitplan.",
    "category": "monitors",
    "categoryLabel": "Panel Monitors",
    "categoryLabel_de": "Panel-Monitore",
    "featured": false,
    "tech": "Rust (libcosmic)",
    "desktops": [
      "COSMIC",
      "KDE Plasma",
      "Hyprland"
    ],
    "icon": "assets/icons/notifier.svg",
    "github": "https://github.com/maprisma/notifier",
    "releases": null,
    "installCmd": "git clone https://github.com/maprisma/notifier.git maprisma-notifier\ncd maprisma-notifier\n./install.sh",
    "highlights": [
      "History grouped by app with critical/unread markers",
      "Works alongside native COSMIC, Plasma & Shell popups",
      "One-click or scheduled Do Not Disturb"
    ],
    "highlights_de": [
      "Verlauf übersichtlich nach Apps gruppiert",
      "Ergänzt native Popups von COSMIC, Plasma & Shell",
      "Nicht stören per Schalter oder festem Zeitplan"
    ],
    "screenshots": [
      {
        "src": "assets/screenshots/notifier-history.webp",
        "caption": "Notification history grouped by app, with unread markers",
        "caption_de": "Benachrichtigungsverlauf nach App gruppiert, mit Ungelesen-Markierung"
      }
    ]
  },
  {
    "id": "shell",
    "name": "Maprisma Shell",
    "version": "v1.0",
    "repoSlug": "maprisma/shell",
    "tagline": "Complete theme-synced Hyprland desktop shell in one Quickshell config",
    "tagline_de": "Komplette, farbsynchronisierte Hyprland-Desktop-Shell auf Quickshell-Basis",
    "description": "Turns a bare Hyprland session into a cohesive Maprisma desktop using Quickshell: multi-monitor top bar, notification server with actions and DND, wallpaper daemon, PAM lock screen, volume/brightness OSD, and screenshot/recording/clipboard helpers.",
    "description_de": "Verwandelt eine Hyprland-Sitzung mit einer einzigen Quickshell-Konfiguration in einen kompletten Maprisma-Desktop: Leiste auf allen Monitoren, Benachrichtigungsserver, Wallpaper, PAM-Sperrbildschirm, Lautstärke-/Helligkeits-OSD sowie Screenshot- und Clipboard-Helfer.",
    "category": "shell",
    "categoryLabel": "Shell & Windowing",
    "categoryLabel_de": "Shell & Fenster",
    "featured": false,
    "tech": "QML (Quickshell) · Shell",
    "desktops": [
      "Hyprland"
    ],
    "icon": "assets/icons/shell.svg",
    "github": "https://github.com/maprisma/shell",
    "releases": null,
    "installCmd": "git clone https://github.com/maprisma/shell.git maprisma-shell\ncd maprisma-shell\n./install.sh",
    "highlights": [
      "Live colors synced automatically by Maprisma Theme",
      "Built-in notification server, OSD & PAM lock screen",
      "Includes screenshot, screen-record, clipboard & emoji tools"
    ],
    "highlights_de": [
      "Farben folgen automatisch dem aktiven Maprisma Theme",
      "Integrierter Notification-Server, OSD & PAM-Lockscreen",
      "Inklusive Screenshot-, Aufnahme-, Clipboard- & Emoji-Tools"
    ],
    "screenshots": [
      {
        "src": "assets/screenshots/shell-desktop.webp",
        "caption": "Theme-synced Hyprland bar and wallpaper from one Quickshell config",
        "caption_de": "Farbsynchrone Hyprland-Leiste und Hintergrundbild aus einer Quickshell-Konfiguration"
      }
    ]
  },
  {
    "id": "icons",
    "name": "Maprisma Icons",
    "version": "v1.0",
    "repoSlug": "maprisma/icons",
    "tagline": "Drag-to-reorder KDE Plasma 6 panel widget for all Maprisma tray icons",
    "tagline_de": "KDE-Plasma-6-Leistenwidget zum freien Sortieren aller Maprisma-Icons",
    "description": "KDE Plasma's default system tray sorts icons on its own; Maprisma Icons puts all your Maprisma apps in a dedicated Plasma 6 panel row where you can click, hold, and drag them into your preferred permanent order — with attention dots and native menus.",
    "description_de": "Da KDE Plasmas Systemabschnitt Symbole selbst sortiert, bündelt Maprisma Icons alle Maprisma-Apps in einer eigenen Leistenreihe: einfach anklicken, halten und dauerhaft in deine Wunschreihenfolge ziehen.",
    "category": "shell",
    "categoryLabel": "Shell & Windowing",
    "categoryLabel_de": "Shell & Fenster",
    "featured": false,
    "tech": "KDE Plasma 6 QML · Python",
    "desktops": [
      "KDE Plasma"
    ],
    "icon": "assets/icons/icons.svg",
    "github": "https://github.com/maprisma/icons",
    "releases": null,
    "installCmd": "# KDE Plasma 6, no root needed:\ngit clone https://github.com/maprisma/icons.git maprisma-icons\ncd maprisma-icons && ./install.sh\nsystemctl --user restart plasma-plasmashell\n# Then: right-click the panel → Add Widgets… → \"Maprisma Icons\"\n# Optional: Maprisma Settings arranges zones & hidden icons; the built-in\n# Launcher button needs Maprisma Launcher.",
    "highlights": [
      "Click-and-drag custom icon ordering that sticks",
      "Preserves left, middle & right-click tray menus",
      "Includes maprisma-panel-color Plasma theme helper"
    ],
    "highlights_de": [
      "Eigene Reihenfolge einfach per Halten & Ziehen festlegen",
      "Volle Links-, Mittel- & Rechtsklick-Menüfunktionen",
      "Inklusive maprisma-panel-color für passende Leistenfarben"
    ],
    "screenshots": [
      {
        "src": "assets/screenshots/icons-kde-panel.webp",
        "caption": "Maprisma Icons in the KDE Plasma 6 panel: your Maprisma apps in one row, in your own order",
        "caption_de": "Maprisma Icons in der KDE-Plasma-6-Leiste: alle Maprisma-Apps in einer Reihe, in deiner Reihenfolge"
      }
    ]
  },
  {
    "id": "addons",
    "name": "Maprisma Add-ons",
    "version": "v2.2.8",
    "repoSlug": "maprisma/maprisma-addons",
    "tagline": "Cryptographically signed, data-only agent & LLM adapters for Maprisma",
    "tagline_de": "Kryptografisch signierte, reine Daten-Adapter für Agenten & lokale LLMs",
    "description": "The public catalog of agent adapters, local LLM definitions, and online provider specs fetched by Maprisma. Every catalog and zip is Ed25519 SSH-signed and verified against the built-in author key — pure declarative data with zero add-on code execution.",
    "description_de": "Der öffentliche Katalog der Agenten-Adapter, lokalen LLM-Definitionen und Online-Anbieter für Maprisma. Jedes Paket ist per Ed25519-SSH-Schlüssel signiert und wird von Maprisma geprüft — reine Daten ohne fremden Programmcode.",
    "category": "ai",
    "categoryLabel": "AI & Voice",
    "categoryLabel_de": "KI & Sprache",
    "featured": false,
    "tech": "JSON · Ed25519 SSH Signatures",
    "desktops": [
      "Linux"
    ],
    "icon": "assets/icons/addons.svg",
    "github": "https://github.com/maprisma/maprisma-addons",
    "releases": null,
    "installCmd": "# Verified & fetched automatically inside Maprisma (Setup → Add-ons).\n# Inspect or verify the signed catalog repository directly:\ngit clone https://github.com/maprisma/maprisma-addons.git",
    "highlights": [
      "Ed25519 signature verification built into Maprisma",
      "Pure data definitions — no arbitrary plugin code",
      "Adapters for Claude, Codex, Gemini, Ollama, llama.cpp & more"
    ],
    "highlights_de": [
      "Fest eingebaute Ed25519-Signaturprüfung in Maprisma",
      "Reine Datendefinitionen — kein ausführbarer Add-on-Code",
      "Adapter für Claude, Codex, Gemini, Ollama, llama.cpp u. v. m."
    ],
    "screenshots": [
      {
        "src": "assets/screenshots/addons-catalog.webp",
        "caption": "Install, update and switch off signed add-ons for agents and local LLM providers",
        "caption_de": "Signierte Add-ons für Agenten und lokale LLM-Anbieter installieren, aktualisieren und abschalten"
      }
    ]
  }
];
