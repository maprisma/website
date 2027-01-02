/**
 * Maprisma App Catalog & Layout Config (Managed by Netcup Control · sha256:df51c01ada5f)
 * -----------------------------------------------------------------------------------
 * Source of truth: /mnt/Data/Projects/netcup-control/state/site-control.json
 * Regenerate via: netcup-control-core apply
 */
window.MAPRISMA_SITE = {
  "defaultCols": 3,
  "pageSize": 6,
  "layoutStyle": "classic",
  "motion": "subtle",
  "heroAppId": "maprisma",
  "heroScreenshot": "assets/screenshots/maprisma-320-map.webp",
  "categories": [
    {
      "id": "all",
      "label": "All Apps",
      "label_de": "Alle Apps",
      "enabled": true
    },
    {
      "id": "ai",
      "label": "AI & Agents",
      "label_de": "KI & Agenten",
      "enabled": true
    },
    {
      "id": "home",
      "label": "Home & Network",
      "label_de": "Home & Netzwerk",
      "enabled": true
    },
    {
      "id": "media",
      "label": "Media & Mail",
      "label_de": "Medien & Mail",
      "enabled": true
    },
    {
      "id": "desktop",
      "label": "Desktop & System",
      "label_de": "Desktop & System",
      "enabled": true
    }
  ]
};

window.MAPRISMA_APPS = [
  {
    "id": "maprisma",
    "name": "Maprisma",
    "version": "v3.2.0",
    "repoSlug": "maprisma/maprisma",
    "tagline": "See what your agents can access before you connect them.",
    "tagline_de": "Prüfe vor dem Verbinden, worauf deine Agenten zugreifen können.",
    "description": "Maprisma 3.2 maps your AI tools on Windows and Linux. Try a connection in Quick start, find running agents and see how much context their tools use.",
    "description_de": "Maprisma 3.2 zeigt deine KI-Werkzeuge unter Windows und Linux. Teste im Schnellstart eine Verbindung, finde aktive Agenten und prüfe den Kontextverbrauch.",
    "category": "ai",
    "categoryLabel": "AI & Agents",
    "categoryLabel_de": "KI & Agenten",
    "featured": true,
    "tech": "Flutter · Dart",
    "desktops": [
      "COSMIC",
      "KDE Plasma",
      "Hyprland",
      "Linux",
      "Windows",
      "GNOME"
    ],
    "icon": "assets/icons/maprisma.svg",
    "github": "https://github.com/maprisma/maprisma",
    "releases": "https://github.com/maprisma/maprisma/releases",
    "installCmd": "# Linux x86_64 · Download the 3.2.0 archive and its .sha256 file first\nsha256sum -c maprisma-3.2.0-x86_64.tar.gz.sha256 &&\ntar -xzf maprisma-3.2.0-x86_64.tar.gz &&\ncd maprisma-3.2.0 &&\n./install.sh",
    "highlights": [
      "Choose “Organize my documents” in Discover. In Quick start, try Preview, Connect and Undo without changing your files.",
      "Press Ctrl+Shift+L for Live agents. See who is working, check a subscription or return to an open terminal.",
      "Open Context usage for an estimate of the space taken by tool and skill descriptions. Inspect a server or skill before changing access.",
      "Drag to pan and use Ctrl+wheel to zoom. Ctrl+0 fits the visible cards. Choose 3D effects and hover colors in Settings.",
      "On Linux, replay a task with two to six loaded local models. Compare answers and response times. Remove private details first because servers may log prompts.",
      "The interface and PDF Help are available in English, German, Spanish, French, Italian, Dutch, Polish and Portuguese.",
      "Windows x64 offers an installer and a portable ZIP. On Linux, use the AppImage for a portable copy or the archive for the background model service.",
      "Linux 3.2.0 was tested on CachyOS x86_64 with KWin on Wayland. It requires glibc 2.34+, GLib 2.68+, GTK 3, SQLite, zstd, EGL/GLES and a font. Without FUSE 3, run the AppImage with --appimage-extract-and-run."
    ],
    "highlights_de": [
      "Wähle unter „Entdecken“ die Aufgabe „Meine Dokumente sortieren“. Im Schnellstart kannst du Vorschau, Verbinden und Rückgängig ausprobieren, ohne deine Dateien zu ändern.",
      "Öffne „Aktive Agenten“ mit Strg+Umschalt+L. Sieh nach, wer gerade arbeitet, prüfe dein Abo oder kehre zu einem offenen Terminal zurück.",
      "Der Kontextverbrauch schätzt, wie viel Platz Werkzeug- und Skill-Beschreibungen beanspruchen. Prüfe einen Server oder Skill, bevor du den Zugriff änderst.",
      "Ziehe die Karte zum Verschieben und zoome mit Strg+Mausrad. Strg+0 passt alle sichtbaren Karten ins Fenster ein. In den Einstellungen wählst du 3D-Effekte und die Farbe beim Überfahren von Symbolen.",
      "Führe unter Linux dieselbe Aufgabe mit zwei bis sechs geladenen lokalen Modellen aus. Vergleiche Antworten und Laufzeiten. Entferne vorher private Angaben, da Server Eingaben protokollieren können.",
      "Oberfläche und PDF-Hilfe gibt es auf Englisch, Deutsch, Spanisch, Französisch, Italienisch, Niederländisch, Polnisch und Portugiesisch.",
      "Für Windows x64 gibt es ein Installationsprogramm und ein portables ZIP-Archiv. Unter Linux eignet sich das AppImage für den portablen Einsatz und das Archiv für den Hintergrunddienst für lokale Modelle.",
      "Linux 3.2.0 wurde auf CachyOS x86_64 mit KWin unter Wayland getestet. Erforderlich sind glibc ab 2.34, GLib ab 2.68, GTK 3, SQLite, zstd, EGL/GLES und eine Schriftart. Ohne FUSE 3 starte das AppImage mit --appimage-extract-and-run."
    ],
    "screenshots": [
      {
        "src": "assets/screenshots/maprisma-320-map.webp",
        "caption": "Follow the lines from four sample agents to their tools, providers and local models.",
        "caption_de": "Folge den Linien von vier Beispielagenten zu ihren Werkzeugen, Anbietern und lokalen Modellen."
      },
      {
        "src": "assets/screenshots/maprisma-320-guide.webp",
        "caption": "Quick start shows what a connection to Filesystem would allow. The example uses sample data.",
        "caption_de": "Der Schnellstart zeigt mit Beispieldaten, was eine Verbindung zu Filesystem erlauben würde."
      },
      {
        "src": "assets/screenshots/maprisma-320-live.webp",
        "caption": "Live agents shows who is working and who is idle. Expand an agent to see its plan.",
        "caption_de": "Unter „Aktive Agenten“ siehst du, wer gerade arbeitet. Klappe einen Agenten auf, um sein Abo zu sehen."
      },
      {
        "src": "assets/screenshots/maprisma-320-context.webp",
        "caption": "Context usage estimates the space that tool and skill descriptions take. This sample has partial data.",
        "caption_de": "Der Kontextverbrauch schätzt den Platzbedarf von Werkzeug- und Skill-Beschreibungen. Hier liegen nur Teildaten vor."
      },
      {
        "src": "assets/screenshots/maprisma-demo.gif",
        "caption": "Animated demo: wire an agent to a local LLM, model, MCP server, and skill folder",
        "caption_de": "Animierte Demo: Agent per Linie mit lokalem LLM, Modell, MCP-Server und Skills verbinden"
      },
      {
        "src": "assets/screenshots/maprisma-300-win-ollama.png",
        "caption": "Ollama on Windows. Compare current and recommended settings for the example PC.",
        "caption_de": "Ollama unter Windows. Vergleiche die aktuellen und empfohlenen Einstellungen für den Beispiel-PC."
      },
      {
        "src": "assets/screenshots/maprisma-300-win-ask.png",
        "caption": "Ask AI on Windows. Edit a sample question before sending it to the selected helper.",
        "caption_de": "Ask AI unter Windows. Bearbeite die Beispielfrage, bevor du sie an den ausgewählten Assistenten sendest."
      },
      {
        "src": "assets/screenshots/maprisma-300-compare.webp",
        "caption": "Compare setups on Linux. In this example, one agent failed the file test.",
        "caption_de": "Vergleich unter Linux. Ein Agent hat im Beispiel den Dateitest nicht bestanden."
      },
      {
        "src": "assets/screenshots/maprisma-300-tuning.webp",
        "caption": "Choose a goal and compare current and suggested llama.cpp settings on Linux.",
        "caption_de": "Wähle unter Linux ein Ziel und vergleiche deine llama.cpp-Einstellungen mit den Vorschlägen."
      },
      {
        "src": "assets/screenshots/maprisma-300-catalog.webp",
        "caption": "Check the publisher, folder and selected agents before connecting a file server.",
        "caption_de": "Prüfe Anbieter, Ordner und ausgewählte Agenten, bevor du den Dateiserver verbindest."
      },
      {
        "src": "assets/screenshots/maprisma-project-center-v3.webp",
        "caption": "AI Project Center: live ACP permission brokering (Allow once, Allow for run, Deny)",
        "caption_de": "AI Project Center: Live-ACP-Berechtigungssteuerung (Einmal erlauben, Für Lauf erlauben, Ablehnen)"
      },
      {
        "src": "assets/screenshots/maprisma-acp-details-v3.webp",
        "caption": "Agent Details: ACP readiness badge and detected editor clients (Zed, Neovim, VS Code)",
        "caption_de": "Agenten-Details: ACP-Status-Badge und erkannte Editor-Clients (Zed, Neovim, VS Code)"
      }
    ],
    "windowsScreenshots": [
      {
        "src": "assets/screenshots/maprisma-320-guide.webp",
        "caption": "Quick start shows what a connection to Filesystem would allow. The example uses sample data.",
        "caption_de": "Der Schnellstart zeigt mit Beispieldaten, was eine Verbindung zu Filesystem erlauben würde."
      },
      {
        "src": "assets/screenshots/maprisma-320-map.webp",
        "caption": "Follow the lines from four sample agents to their tools, providers and local models.",
        "caption_de": "Folge den Linien von vier Beispielagenten zu ihren Werkzeugen, Anbietern und lokalen Modellen."
      },
      {
        "src": "assets/screenshots/maprisma-300-win-ollama.png",
        "caption": "Ollama on Windows. Compare current and recommended settings for the example PC.",
        "caption_de": "Ollama unter Windows. Vergleiche die aktuellen und empfohlenen Einstellungen für den Beispiel-PC."
      },
      {
        "src": "assets/screenshots/maprisma-300-win-ask.png",
        "caption": "Ask AI on Windows. Edit a sample question before sending it to the selected helper.",
        "caption_de": "Ask AI unter Windows. Bearbeite die Beispielfrage, bevor du sie an den ausgewählten Assistenten sendest."
      },
      {
        "src": "assets/screenshots/maprisma-win-projects.webp",
        "caption": "Windows x64 Projects — filterable project board with Cards/Phases views, status pills, and + New project flow",
        "caption_de": "Windows-x64-Projekte — filterbare Projektübersicht mit Karten-/Phasenansicht, Status-Tags und + Neues Projekt"
      },
      {
        "src": "assets/screenshots/maprisma-win-agents.webp",
        "caption": "Windows x64 Agents & Add-ons — signed add-on discovery and local installation directly on Windows",
        "caption_de": "Windows-x64-Agenten & Add-ons — signierte Add-on-Erkennung und lokale Installation direkt unter Windows"
      }
    ]
  },
  {
    "id": "ai-monitor",
    "name": "Maprisma AI Journal",
    "version": "v0.3.8",
    "repoSlug": "maprisma/ai-monitor",
    "tagline": "Review what your AI assistants did, grouped by topic, and see how many tokens they used.",
    "tagline_de": "Sieh nach, woran deine KI-Assistenten gearbeitet haben und wie viele Tokens sie pro Thema verbraucht haben.",
    "description": "A standalone Linux and Windows desktop journal and MCP server for your AI assistants (Claude Code, Antigravity, Pi, Gemini CLI, OpenCode, Codex, Goose, Copilot CLI, and LM Studio). Connect agents by dragging them onto the live Map with green data-reception indicators, log browser AIs with Quick Note & backdating, edit or delete finished entries safely, drill into exact calendar days with multi-lane Task Spans, switch Stats between Time, Tokens, and Cost (with per-agent opt-out and Pi/Claude session log import), opt in to transparent Energy & Water scenario estimates with primary sources, and inspect startup Rules, Skills, and MCP tools in the read-only Analyze tab.",
    "description_de": "Ein eigenständiges Linux- und Windows-Tagebuch samt MCP-Server für deine KI-Assistenten (Claude Code, Antigravity, Pi, Gemini CLI, OpenCode, Codex, Goose, Copilot CLI und LM Studio). Verbinde Agenten per Drag-and-Drop auf der Live-Karte mit grünen Empfangsindikatoren, erfasse Browser-KIs per Quick Note samt Rückdatierung, bearbeite oder lösche abgeschlossene Einträge sicher, filtere genaue Kalendertage mit mehrspurigen Task-Spans, wechsle Statistiken zwischen Zeit, Tokens und Kosten (mit Opt-out pro Agent und Pi-/Claude-Sitzungsimport), aktiviere optional transparente Energie- und Wasserszenarioschätzungen mit Primärquellen und prüfe Regeln, Skills und MCP-Tools im schreibgeschützten Analyze-Tab.",
    "category": "ai",
    "categoryLabel": "AI & Agents",
    "categoryLabel_de": "KI & Agenten",
    "featured": true,
    "tech": "Flutter · Dart · SQLite · Rust · MCP",
    "desktops": [
      "COSMIC",
      "KDE Plasma",
      "Hyprland",
      "Linux",
      "Windows",
      "GNOME"
    ],
    "icon": "assets/icons/ai-monitor.svg",
    "github": "https://github.com/maprisma/ai-monitor",
    "releases": "https://github.com/maprisma/ai-monitor/releases",
    "installCmd": "# Linux AppImage:\nsha256sum -c Maprisma-AI-Journal-*-x86_64.AppImage.sha256\nchmod +x Maprisma-AI-Journal-*-x86_64.AppImage\n./Maprisma-AI-Journal-*-x86_64.AppImage\n\n# Windows installer (or portable .zip):\n# Download & run Maprisma-AI-Journal-Setup-Windows-x64.exe from GitHub Releases",
    "highlights": [
      "See which agents are sending updates, review work by day and edit or delete finished entries.",
      "Optional per-agent token collection (plus Pi & Claude session log import) and unified Time / Tokens / Cost Stats chart",
      "Opt-in Energy & Water scenario estimates in Developer mode with primary sources, cache-overlap caveats & JSON factor updates",
      "Linux & Windows support, Everyday / Developer modes, read-only Analyze tab, 8 languages, and zero network calls"
    ],
    "highlights_de": [
      "Sieh, welche Agenten Daten senden, prüfe einzelne Tage und bearbeite oder lösche abgeschlossene Einträge.",
      "Optionale Token-Erfassung pro Agent (inkl. Pi- & Claude-Sitzungsimport) und kombiniertes Zeit-/Tokens-/Kosten-Diagramm",
      "Optionale Energie- & Wasserszenarioschätzungen im Entwicklermodus mit Primärquellen, Cache-Hinweisen & JSON-Faktorupdates",
      "Linux & Windows, Alltags-/Entwicklermodus, schreibgeschützter Analyze-Tab, 8 Sprachen und ohne Netzwerkverbindungen"
    ],
    "screenshots": [
      {
        "src": "assets/screenshots/ai-monitor-history.webp",
        "caption": "History — exact-day drill-down, multi-lane Task Spans, search, and collapsible topic cards",
        "caption_de": "Verlauf — tagesgenauer Filter, mehrspurige Task-Spans, Suche und klappbare Themenkarten"
      },
      {
        "src": "assets/screenshots/ai-monitor-stats.webp",
        "caption": "Stats — unified Time / Tokens / Cost chart, coverage counts, and opt-in Energy & Water scenario estimates",
        "caption_de": "Statistik — Zeit-/Tokens-/Kosten-Diagramm, Abdeckung und optionale Energie- & Wasserszenarioschätzungen"
      },
      {
        "src": "assets/screenshots/ai-monitor-map.webp",
        "caption": "Agent Map — green receiving indicators show live data flow; drag any assistant onto AI Journal to connect",
        "caption_de": "Agenten-Karte — grüne Indikatoren zeigen Live-Datenempfang; Assistenten zum Verbinden in die Mitte ziehen"
      },
      {
        "src": "assets/screenshots/ai-monitor-today.webp",
        "caption": "Today — live running tasks, finished entries with Edit/Delete & Copy for another AI, and + Quick note",
        "caption_de": "Heute — laufende Aufgaben, erledigte Einträge mit Bearbeiten/Löschen & Für andere KI kopieren sowie + Kurznotiz"
      },
      {
        "src": "assets/screenshots/ai-monitor-analyze.webp",
        "caption": "Analyze — read-only overview of Rules, Skills, MCP tools, health tips, and startup context estimates",
        "caption_de": "Analyse — schreibgeschützte Übersicht über Regeln, Skills, MCP-Tools, Hinweise und Startkontext"
      }
    ],
    "windowsScreenshots": [
      {
        "src": "assets/screenshots/ai-monitor-win-map.webp",
        "caption": "Windows x64 Agent Map — detected coding assistants (Codex, Antigravity, Claude Code, Pi) ready to drag and connect",
        "caption_de": "Windows-x64-Agentenkarte — erkannte KI-Assistenten (Codex, Antigravity, Claude Code, Pi) zum Verbinden per Drag-and-Drop"
      },
      {
        "src": "assets/screenshots/ai-monitor-win-analyze.webp",
        "caption": "Windows x64 Analyze — read-only inspection of Rules, Skills, MCP tools, health tips & startup context estimates",
        "caption_de": "Windows-x64-Analyse — schreibgeschützte Übersicht über Regeln, Skills, MCP-Tools, Hinweise & Startkontext"
      },
      {
        "src": "assets/screenshots/ai-monitor-win-settings.webp",
        "caption": "Windows x64 Settings — language, Everyday/Developer mode, App skin, history retention & assistant access controls",
        "caption_de": "Windows-x64-Einstellungen — Sprache, Alltags-/Entwicklermodus, App-Skin, Verlaufsdauer & Assistenten-Freigaben"
      }
    ]
  },
  {
    "id": "playground",
    "name": "Maprisma Playground",
    "version": "v0.3.1",
    "repoSlug": "maprisma/playground",
    "tagline": "Compare AI assistants on the same task, run benchmarks or watch them play chess.",
    "tagline_de": "Vergleiche KI-Assistenten bei derselben Aufgabe, teste ihre Leistung oder sieh ihnen beim Schach zu.",
    "description": "Test what the AI agents and local models on your PC can really do — one experiment per tab. Compare speed and token cost side-by-side, judge blind head-to-head answers, play chess against agents, test vision models, or generate images locally via Vulkan.",
    "description_de": "Probiere aus, was die KI-Agenten und lokalen Modelle auf deinem PC leisten — ein Experiment pro Tab. Vergleiche Geschwindigkeit und Kosten direkt nebeneinander, bewerte Antworten im Blindvergleich, spiele Schach gegen Agenten, teste Bilderkennung oder generiere Bilder lokal per Vulkan.",
    "category": "ai",
    "categoryLabel": "AI & Agents",
    "categoryLabel_de": "KI & Agenten",
    "featured": true,
    "tech": "Flutter · Rust",
    "desktops": [
      "COSMIC",
      "KDE Plasma",
      "Linux",
      "GNOME"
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
    "id": "llm-monitor",
    "name": "Maprisma LLM Monitor",
    "version": "v0.2.0",
    "repoSlug": "maprisma/llm-monitor",
    "tagline": "Track memory use, remaining context and generation speed as your local model runs.",
    "tagline_de": "Behalte Speicherverbrauch, freien Kontext und Tempo deines lokalen Modells im Blick.",
    "description": "See at a glance from your Linux panel when llama.cpp, Ollama, LM Studio, or vLLM is holding GPU memory, how full its context window is (green-to-red bar), live tokens/sec, which agent is using it, and free VRAM with a single click.",
    "description_de": "Sieh auf einen Blick in deiner Linux-Leiste, wann llama.cpp, Ollama, LM Studio oder vLLM GPU-Speicher belegen, wie voll das Kontextfenster ist (Grün-bis-Rot-Balken), wie schnell Tokens generiert werden, welcher Agent das Modell nutzt — plus 1-Klick-VRAM-Freigabe.",
    "category": "ai",
    "categoryLabel": "AI & Agents",
    "categoryLabel_de": "KI & Agenten",
    "featured": false,
    "tech": "Rust (libcosmic) · Python",
    "desktops": [
      "COSMIC",
      "KDE Plasma",
      "Hyprland",
      "Windows",
      "GNOME"
    ],
    "icon": "assets/icons/llm.svg",
    "github": "https://github.com/maprisma/llm-monitor",
    "releases": null,
    "installCmd": "git clone https://github.com/maprisma/llm-monitor.git maprisma-llm-monitor\ncd maprisma-llm-monitor\n./install.sh",
    "highlights": [
      "Live VRAM / unified memory split: LLM vs. desktop vs. free memory",
      "Context & output buffer fill + live tok/s + one-click memory unload",
      "Available for COSMIC, KDE Plasma, Hyprland panels & Windows (x64)"
    ],
    "highlights_de": [
      "VRAM- & Unified-Memory-Aufteilung: Modelle vs. System vs. frei",
      "Kontext-Füllstand, Live-Tok/s & 1-Klick-Speicherfreigabe",
      "Für COSMIC, KDE Plasma, Hyprland Panels & Windows (x64)"
    ],
    "screenshots": [
      {
        "src": "assets/screenshots/llm-monitor-v4.webp",
        "caption": "Detailed GPU VRAM, context buffer fill, tokens/sec, and active runtime breakdown",
        "caption_de": "Detailansicht zu GPU-Speicher, Kontextpuffer, Tok/s und aktiven LLM-Diensten"
      }
    ],
    "windowsScreenshots": [
      {
        "src": "assets/screenshots/llm-monitor-win.webp",
        "caption": "Native Windows x64 egui desktop widget — live GPU VRAM, system CPU/RAM bars, local runtime status & Task Manager shortcut",
        "caption_de": "Natives Windows-x64-egui-Desktop-Widget — GPU-VRAM, CPU-/RAM-Auslastung, lokale Runtimes & Task-Manager-Schnellstart"
      }
    ]
  },
  {
    "id": "radio",
    "name": "Maprisma Audio Atlas",
    "version": "v0.12.0",
    "repoSlug": "maprisma/radio",
    "tagline": "Explore stations on a globe, listen to podcasts and translate broadcasts live.",
    "tagline_de": "Entdecke Sender auf dem Globus, höre Podcasts und übersetze Sendungen live.",
    "description": "Spin the planet with your mouse and tune into live broadcasts anywhere on Earth. Maprisma Audio Atlas (formerly Maprisma Radio) combines a GPU-accelerated 3D Earth globe and OpenStreetMap continent maps with podcast discovery & RSS subscriptions, Topic Knowledge Pools, optional audio-only YouTube channels, and opt-in Live & Podcast Translation using shared local Whisper models. New in v0.12.0: a compact day-to-day Widget Player with pulsing live beacon, equalizer, inline schedule drawer, per-station schedule badges, Continue listening resume, expandable RSS episodes, local-first search, and full Linux & Windows releases.",
    "description_de": "Drehe die Erdkugel mit der Maus und höre Live-Radiosender aus aller Welt. Maprisma Audio Atlas (ehemals Maprisma Radio) vereint einen GPU-beschleunigten 3D-Globus und OpenStreetMap-Kontinentkarten mit Podcast-Suche & RSS-Abos, Themen-Wissenspools, optionalen Audio-YouTube-Kanälen sowie optionaler Live- & Podcast-Übersetzung mit lokalen Whisper-Modellen. Neu in v0.12.0: ein kompakter Widget-Player für den Alltag mit pulsierendem Live-Signal, Equalizer, aufklappbarer Zeitplan-Steuerung, Zeitplan-Badges pro Sender, Weiterhören-Resume, ausklappbaren RSS-Folgen, lokaler Sofortsuche und vollen Linux- & Windows-Releases.",
    "category": "media",
    "categoryLabel": "Media & Mail",
    "categoryLabel_de": "Medien & Mail",
    "featured": true,
    "tech": "Flutter · Rust · GLSL · mpv",
    "desktops": [
      "COSMIC",
      "KDE Plasma",
      "Hyprland",
      "Linux",
      "Windows",
      "GNOME"
    ],
    "icon": "assets/icons/radio.svg",
    "github": "https://github.com/maprisma/radio",
    "releases": "https://github.com/maprisma/radio/releases",
    "installCmd": "# Clone & install locally (builds the Flutter desktop app, GLSL 3D globe, and Rust bar icon; requires mpv):\ngit clone https://github.com/maprisma/radio.git maprisma-radio\ncd maprisma-radio\n./tools/install-local",
    "highlights": [
      "Compact Widget Player (v0.12.0): single-column day-to-day view (340×420 min on Linux & Windows) with pulsing live beacon, 4-bar equalizer, reduced-motion-safe animations, scroll-wheel volume, drag-safe seek bar, sleep timer chip, and click-to-copy track",
      "Inline schedule controls & per-station badges: header alarm pill, next-schedule strip with countdown, collapsible drawer (enable switches, Pause all / Resume, Add, Manage), and systemd background wakeups on Linux",
      "Full podcast & RSS support: directory search, RSS subscriptions, Continue listening resume progress, inline expandable episode drawers with Up Next toggle, and violet podcast studio hubs on the 3D/2D maps",
      "Interactive 3D Earth globe (GLSL raycast shader + Natural Earth 50m coastlines) and 6 OpenStreetMap continent maps with non-interrupting station preview cards, Day/Night terminator, and 14 genre filters",
      "Topic Knowledge Pools & timed listening planner (30 / 60 / 90-minute sessions with safe Undo), reorderable Up Next queue, optional YouTube audio (yt-dlp), and opt-in Live & Podcast Translation via local Whisper models",
      "Local-first Widget search (typing filters locally; online queries only on Enter), hardened StreamRelay (mpv only connects to loopback 127.0.0.1 with OS-user binding on Linux), ffmpeg fallback, and symlink/number-hardened podcast storage",
      "Native Linux (AppImage, tar.gz) & Windows (x64 zip) releases with DPI scaling, dynamic window resizing, light/dark themes, glassy windows, bar icon/applet, and 8 languages (EN, DE, FR, ES, IT, PT, NL, PL)"
    ],
    "highlights_de": [
      "Kompakter Widget-Player (v0.12.0): einspaltige Alltagsansicht (min. 340×420 unter Linux & Windows) mit pulsierendem Live-Signal, 4-Balken-Equalizer, barrierefreien Animationen, Mausrad-Lautstärke, ziehbarer Fortschrittsleiste, Sleep-Timer-Chip und Klick-zum-Kopieren",
      "Direkte Zeitplan-Steuerung & Sender-Badges: Alarm-Chip in der Kopfzeile, Nächster-Start-Leiste mit Countdown, aufklappbare Liste (Schalter, Alle pausieren / Fortsetzen, Hinzufügen, Verwalten) und systemd-Hintergrundstarts unter Linux",
      "Volle Podcast- & RSS-Unterstützung: Verzeichnissuche, RSS-Abos, Weiterhören-Fortschritt, ausklappbare Episodenlisten mit Warteschlangen-Toggle und violette Podcast-Studio-Hubs auf den 3D-/2D-Karten",
      "Interaktiver 3D-Globus (GLSL-Raycast-Shader + Natural-Earth-50m-Küstenlinien) und 6 OpenStreetMap-Kontinentkarten mit nicht-unterbrechenden Sender-Vorschaukarten, Tag/Nacht-Grenze und 14 Genre-Filtern",
      "Themen-Wissenspools & zeitgesteuerter Hörplaner (30 / 60 / 90 Minuten mit Rückgängig), sortierbare Warteschlange, optionales YouTube-Audio (yt-dlp) sowie optionale Live- & Podcast-Übersetzung mit lokalen Whisper-Modellen",
      "Lokale Sofortsuche im Widget-Player (Online-Suche erst auf Enter), gehärtetes StreamRelay (mpv spricht nur lokal mit 127.0.0.1), ffmpeg-Fallback sowie gegen Symlinks und fehlerhafte Zahlen gehärteter Podcast-Speicher",
      "Native Linux- (AppImage, tar.gz) & Windows-Releases (x64 zip) mit DPI-Skalierung, dynamischer Fenstergröße, hellen/dunklen Designs, transparenten Fenstern, Bar-Icon/Applet und 8 Sprachen (DE, EN, FR, ES, IT, PT, NL, PL)"
    ],
    "screenshots": [
      {
        "src": "assets/screenshots/radio-atlas-globe.webp",
        "caption": "Explore 3D Earth globe with 5,200+ live radio beacons, violet podcast studio hubs, Navigation Rail, and Up Next queue badge",
        "caption_de": "3D-Globus mit über 5.200 Live-Radiosendern, violetten Podcast-Studio-Hubs, Navigationsleiste und Warteschlangen-Zähler"
      },
      {
        "src": "assets/screenshots/radio-atlas-widget.webp",
        "caption": "New v0.12.0 compact Widget Player: live radio with inline schedule drawer alongside podcast resume, seek slider, and expandable RSS episodes",
        "caption_de": "Neuer kompakter Widget-Player (v0.12.0): Live-Radio mit aufklappbarem Zeitplan neben Podcast-Resume, Fortschrittsregler und RSS-Folgen"
      },
      {
        "src": "assets/screenshots/radio-atlas-library.webp",
        "caption": "Unified Library combining Favorites (groups, drag-to-reorder, 1–9 quick-play), Continue Listening, Recent stations, and Heard Songs",
        "caption_de": "Einheitliche Bibliothek mit Favoriten (Gruppen, Drag-and-Drop, 1–9 Schnellstart), Weiterhören, Zuletzt gehört und Song-Verlauf"
      },
      {
        "src": "assets/screenshots/radio-atlas-podcasts.webp",
        "caption": "Podcast discovery across shows and episodes with free directory search and public HTTPS RSS subscriptions",
        "caption_de": "Podcast-Suche nach Shows und Episoden im freien Verzeichnis sowie öffentliche HTTPS-RSS-Abonnements"
      },
      {
        "src": "assets/screenshots/radio-atlas-pools.webp",
        "caption": "Topic Knowledge Pools with length filters and a 30/60/90-minute timed listening session planner",
        "caption_de": "Themen-Wissenspools mit Längenfiltern und zeitgesteuertem 30/60/90-Minuten-Hörplaner"
      }
    ],
    "windowsScreenshots": [
      {
        "src": "assets/screenshots/radio-win-globe.webp",
        "caption": "Windows x64 Explore — interactive 3D Earth globe with 5,200+ live radio beacons, genre chips, and bottom transport bar",
        "caption_de": "Windows-x64-Entdecken — interaktiver 3D-Globus mit über 5.200 Live-Sendern, Genre-Filtern und Player-Leiste"
      },
      {
        "src": "assets/screenshots/radio-win-topics.webp",
        "caption": "Windows x64 Topic Search — search on-demand radio reports and podcasts across ARD, Dlf, BBC, NPR, Radio France, ORF, SRF & CBC",
        "caption_de": "Windows-x64-Themensuche — On-Demand-Radiobeiträge & Podcasts von ARD, Dlf, BBC, NPR, Radio France, ORF, SRF & CBC durchsuchen"
      },
      {
        "src": "assets/screenshots/radio-win-pools.webp",
        "caption": "Windows x64 Topic Knowledge Pools — build themed keyword and podcast pools for timed listening sessions",
        "caption_de": "Windows-x64-Wissenspools — Themen- und Podcast-Pools für zeitgesteuerte Hörsitzungen zusammenstellen"
      }
    ]
  },
  {
    "id": "addons",
    "name": "Maprisma Add-ons",
    "version": "v2.1.5",
    "repoSlug": "maprisma/maprisma-addons",
    "tagline": "Connect more agents and local models to Maprisma with signed adapters.",
    "tagline_de": "Binde weitere KI-Agenten und lokale Modelle über signierte Adapter in Maprisma ein.",
    "description": "The public catalog of agent adapters, local LLM definitions, and online provider specs fetched by Maprisma. Every catalog and zip is Ed25519 SSH-signed and verified against the built-in author key — pure declarative data with zero add-on code execution.",
    "description_de": "Der öffentliche Katalog der Agenten-Adapter, lokalen LLM-Definitionen und Online-Anbieter für Maprisma. Jedes Paket ist per Ed25519-SSH-Schlüssel signiert und wird von Maprisma geprüft — reine Daten ohne fremden Programmcode.",
    "category": "ai",
    "categoryLabel": "AI & Agents",
    "categoryLabel_de": "KI & Agenten",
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
  },
  {
    "id": "hue-lights",
    "name": "Maprisma Lights",
    "version": "v0.6.1",
    "repoSlug": "maprisma/hue-lights",
    "tagline": "Local-only multi-brand lighting, Floorplan Studio & Audio Synth for Linux and Windows.",
    "tagline_de": "Lokale Multi-Brand-Lichtsteuerung, Grundriss-Studio & Audio-Synth für Linux und Windows.",
    "description": "Control Philips Hue bridges plus 8 local lighting integrations (Home Assistant, WLED, WiZ, LIFX, Govee, Nanoleaf, Shelly, IKEA DIRIGERA) straight from your Linux panel or native Windows x64 desktop & tray app in 8 UI languages. Features Floorplan Studio v2 with multi-floor rooms & furniture stamps, Bridge & Local schedules, linked automation rules, WASAPI/PipeWire Audio Synth, offline Ask AI, MCP stdio server, and zero cloud lock-in.",
    "description_de": "Steuere Philips Hue Bridges sowie 8 lokale Lichtsysteme (Home Assistant, WLED, WiZ, LIFX, Govee, Nanoleaf, Shelly, IKEA DIRIGERA) direkt über dein Linux-Panel oder die native Windows-x64-Desktop- & Tray-App mit 8 Oberflächensprachen. Mit Grundriss-Studio v2, Bridge- & PC-Zeitplänen, verknüpften Regeln, WASAPI-/PipeWire-Audio-Synth, lokalem Ask AI und MCP-Server — komplett ohne Cloud-Konto.",
    "category": "home",
    "categoryLabel": "Home & Network",
    "categoryLabel_de": "Home & Netzwerk",
    "featured": false,
    "tech": "Rust (libcosmic / egui) · Python",
    "desktops": [
      "COSMIC",
      "KDE Plasma",
      "Hyprland",
      "Windows",
      "GNOME"
    ],
    "icon": "assets/icons/hue.svg",
    "github": "https://github.com/maprisma/hue-lights",
    "releases": "https://github.com/maprisma/hue-lights/releases",
    "installCmd": "git clone https://github.com/maprisma/hue-lights.git maprisma-hue-lights\ncd maprisma-hue-lights\n./install.sh",
    "highlights": [
      "Philips Hue Bridge (local HTTPS) + 8 local multi-brand providers, MCP & Ask AI",
      "Interactive 2D Floorplan Studio v2 with multi-floor rooms, lamp icons & furniture stamps",
      "Native Windows x64 egui shell with WASAPI Audio Synth & permanent tray autostart",
      "Available for COSMIC, KDE Plasma, Hyprland, GNOME & Windows (8 languages)"
    ],
    "highlights_de": [
      "Philips Hue Bridge (lokales HTTPS) + 8 lokale Lichtanbieter, MCP & Ask AI",
      "Interaktives 2D-Grundriss-Studio v2 mit Etagen, Lampen-Icons & Möbel-Elementen",
      "Native Windows-x64-egui-App mit WASAPI-Audio-Synth & dauerhaftem Tray-Autostart",
      "Für COSMIC, KDE Plasma, Hyprland, GNOME & Windows (8 Sprachen)"
    ],
    "screenshots": [
      {
        "src": "assets/screenshots/hue-rooms-v3.webp",
        "caption": "Room and zone brightness cards with live status count",
        "caption_de": "Raum- und Zonenkarten mit Helligkeitsreglern und Live-Status"
      },
      {
        "src": "assets/screenshots/hue-scenes-v3.webp",
        "caption": "Expanded room card with individual light sliders and one-click scenes",
        "caption_de": "Aufgeklappter Raum mit Einzellampen und Szenenauswahl"
      }
    ],
    "windowsScreenshots": [
      {
        "src": "assets/screenshots/hue-lights-win-lights.webp",
        "caption": "Native Windows x64 egui app — room & zone cards with live status counts, brightness sliders & one-click scenes",
        "caption_de": "Native Windows-x64-egui-App — Raum- & Zonenkarten mit Live-Status, Helligkeitsreglern & Szenen-Kacheln"
      },
      {
        "src": "assets/screenshots/hue-lights-win-map.webp",
        "caption": "Floorplan Studio v2 on Windows — interactive 2D home map with multi-floor rooms, furniture stamps & live light glows",
        "caption_de": "Grundriss-Studio v2 unter Windows — interaktive 2D-Wohnungskarte mit Etagen, Möbeln & Live-Leuchteffekten"
      },
      {
        "src": "assets/screenshots/hue-lights-win-synth.webp",
        "caption": "Audio-Reactive Light Synthesizer on Windows — real-time WASAPI loopback Bass/Mids/Treble beat analyzer",
        "caption_de": "Audioreaktiver Licht-Synthesizer unter Windows — Echtzeit-WASAPI-Loopback für Bass/Mitten/Höhen & Beat"
      }
    ]
  },
  {
    "id": "wlan-monitor",
    "name": "Maprisma WLAN Monitor",
    "version": "v0.2.0",
    "repoSlug": "maprisma/wlan-monitor",
    "tagline": "Check which devices are connected to your Wi-Fi without opening your router settings.",
    "tagline_de": "Sieh direkt in der Leiste, welche Geräte mit deinem WLAN verbunden sind.",
    "description": "A radar icon in your panel that shows Wi-Fi signal quality in plain words, live throughput, VPN reachability warnings, and every device on your network grouped by Wi-Fi band or platform — with instant alerts when an unknown device joins.",
    "description_de": "Ein Radar-Icon in deiner Leiste zeigt Signalqualität in klaren Worten, Live-Durchsatz, VPN-Hinweise für dein Heimnetz und alle verbundenen Geräte gruppiert nach Frequenzband oder Hersteller — samt Warnpunkt bei neuen Geräten.",
    "category": "home",
    "categoryLabel": "Home & Network",
    "categoryLabel_de": "Home & Netzwerk",
    "featured": false,
    "tech": "Rust (libcosmic) · Python",
    "desktops": [
      "COSMIC",
      "KDE Plasma",
      "Hyprland",
      "Windows",
      "GNOME"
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
        "src": "assets/screenshots/wlan-devices-v3.webp",
        "caption": "Connected devices grouped by platform with signal quality and VPN check",
        "caption_de": "Verbundene Geräte nach Plattform gruppiert inklusive Signalstärke & VPN-Check"
      },
      {
        "src": "assets/screenshots/wlan-map-v3.webp",
        "caption": "Network topology map organized by 6 GHz, 5 GHz, 2.4 GHz, and LAN",
        "caption_de": "Netzwerkkarte aufgeteilt nach 6 GHz, 5 GHz, 2,4 GHz und LAN"
      }
    ],
    "windowsScreenshots": [
      {
        "src": "assets/screenshots/wlan-monitor-win-overview.webp",
        "caption": "Native Windows x64 egui app — signal strength, live RX/TX throughput graph, router link, and searchable LAN device list",
        "caption_de": "Native Windows-x64-egui-App — Signalstärke, Live-Durchsatzdiagramm, Router-Verbindung und durchsuchbare LAN-Geräteliste"
      }
    ]
  },
  {
    "id": "bluetooth-monitor",
    "name": "Maprisma Bluetooth Monitor",
    "version": "v0.2.0",
    "repoSlug": "maprisma/bluetooth-monitor",
    "tagline": "Check the connection and battery level of wireless devices from your desktop panel.",
    "tagline_de": "Prüfe Verbindung und Akkustand deiner Funkgeräte direkt in der Leiste.",
    "description": "Tracks batteries and connections across Bluetooth adapters and Logitech Unifying, Bolt, Nano, and Lightspeed dongles. The panel icon shifts color or morphs into the device needing a charge, and the popup includes full Bluetooth scanning and pairing.",
    "description_de": "Überwacht Akkustände und Verbindungen über Bluetooth-Adapter sowie Logitech Unifying-, Bolt-, Nano- und Lightspeed-Empfänger hinweg. Das Leisten-Icon warnt farblich bei schwachem Akku, und das Popup bietet direktes Bluetooth-Koppeln.",
    "category": "home",
    "categoryLabel": "Home & Network",
    "categoryLabel_de": "Home & Netzwerk",
    "featured": false,
    "tech": "Rust (libcosmic) · Python",
    "desktops": [
      "COSMIC",
      "KDE Plasma",
      "Hyprland",
      "Windows",
      "GNOME"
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
        "src": "assets/screenshots/bluetooth-map-v3.webp",
        "caption": "Connection map of USB Bolt/Unifying dongles, adapters, and device batteries",
        "caption_de": "Verbindungskarte aller Bolt-/Unifying-Empfänger, Adapter und Akkustände"
      },
      {
        "src": "assets/screenshots/bluetooth-pair-v3.webp",
        "caption": "Integrated Bluetooth pairing and connection management",
        "caption_de": "Direkte Bluetooth-Kopplung und Verbindungsverwaltung im Panel"
      }
    ],
    "windowsScreenshots": [
      {
        "src": "assets/screenshots/bluetooth-monitor-win.webp",
        "caption": "Native Windows x64 egui app — Bluetooth adapters, Logitech Bolt/Unifying USB receivers, battery state & quick Windows Settings",
        "caption_de": "Native Windows-x64-egui-App — Bluetooth-Adapter, Logitech-Bolt-/Unifying-Empfänger, Akkustatus & Windows-Einstellungen"
      }
    ]
  },
  {
    "id": "chords",
    "name": "Maprisma Chords",
    "version": "v1.7.24",
    "repoSlug": "maprisma/chords",
    "tagline": "Follow chords and tabs, practice rhythm and tune your guitar, violin or bass.",
    "tagline_de": "Lies Akkorde und Tabs, übe den Rhythmus und stimme Gitarre, Geige oder Bass.",
    "description": "Drop an audio file, paste a YouTube link, or record desktop audio directly — Maprisma Chords analyses harmony, tempo, time signature (2/4, 3/4, 4/4, 5/4, 6/8, 7/4, 7/8), key, solos, bass, and drums with its own pure-Rust engine and bundled neural instrument tagger (zero ffmpeg or yt-dlp required). Practise along on drag-and-drop scrollable multi-instrument lanes with a live Beat lane, hideable chord & controls sidebar, Guitar/Piano/Bass chord diagrams, per-instrument notation, dedicated Rhythm Practice with a sample-accurate Rust sequencer, animated Guitar/Violin/Bass Tuner, PDF/ChordPro export, and Ask AI coaching.",
    "description_de": "Ziehe eine Audiodatei hinein, füge einen YouTube-Link ein oder nimm den Desktop-Ton direkt auf — Maprisma Chords erkennt Akkorde, Tempo, Taktart (2/4, 3/4, 4/4, 5/4, 6/8, 7/4, 7/8), Tonart, Solos, Bass und Schlagzeug komplett lokal mit seiner eigenen Pure-Rust-Engine samt neuralem Instrumenten-Tagger (ohne ffmpeg oder yt-dlp). Übe auf sortierbaren Mehrspur-Zeitachsen mit Beat-Spur, ausblendbarer Seitenleiste, Gitarren-/Klavier-/Bass-Akkorddiagrammen, Notenschrift pro Instrument, eigener Rhythmus-Übung mit samplegenauem Rust-Sequenzer, animiertem Stimmgerät für Gitarre/Violine/Bass, PDF-/ChordPro-Export und Ask-AI-Coaching.",
    "category": "media",
    "categoryLabel": "Media & Mail",
    "categoryLabel_de": "Medien & Mail",
    "featured": true,
    "tech": "Flutter · Rust · ONNX",
    "desktops": [
      "COSMIC",
      "KDE Plasma",
      "Hyprland",
      "Linux",
      "Windows",
      "GNOME"
    ],
    "icon": "assets/icons/chords.svg",
    "github": "https://github.com/maprisma/chords",
    "releases": "https://github.com/maprisma/chords/releases",
    "installCmd": "# Clone & install locally (builds the pure-Rust audio/MIR engine, Flutter desktop app, and tray icon):\ngit clone https://github.com/maprisma/chords.git maprisma-chords\ncd maprisma-chords\n./tools/install-local",
    "highlights": [
      "New in 1.6: real time signature detection (2/4–7/8, e.g. Take Five in 5/4), a Rhythm Practice page with a sample-accurate Rust sequencer, 14 grooves and 10 percussion kits (Acoustic, Cajón, Latin, Jazz Brushes, 808, Woodblock, Tabla, Djembe, Darbuka, Taiko), song rhythm extraction, Ask AI presets and free Web Rhythm Packs, plus a hideable Practice sidebar",
      "Animated Guitar, Violin & Bass Tuner with live PipeWire microphone YIN pitch detection and Karplus–Strong / bowed reference tones",
      "Pure-Rust audio & MIR engine with bundled neural instrument tagger (no ffmpeg or yt-dlp)",
      "Live Beat timeline lane alongside multi-instrument lanes (Guitar, Keys, Saxophone, Trumpet, Flute, Violin, Bass, Drums) with per-channel mute",
      "Switchable Guitar, Piano & 4-string Bass chord diagrams and standard notation (treble 8vb, concert treble & bass F-clef)",
      "Library manages both Songs (artist, style & category groups) and Rhythm Presets, with PDF/ChordPro export, slow-down & A–B loops",
      "Available in 8 languages (EN, DE, ES, FR, IT, NL, PL, PT) with native desktop theming"
    ],
    "highlights_de": [
      "Neu in 1.6: echte Taktart-Erkennung (2/4–7/8, z. B. Take Five in 5/4), Rhythmus-Übung mit samplegenauem Rust-Sequenzer, 14 Grooves und 10 Percussion-Sets (Akustik, Cajón, Latin, Jazz-Besen, 808, Woodblock, Tabla, Djembe, Darbuka, Taiko), Rhythmus aus Songs übernehmen, KI-Presets und kostenlose Web-Rhythmuspakete sowie ausblendbare Übungs-Seitenleiste",
      "Animiertes Stimmgerät für Gitarre, Violine & Bass mit Live-PipeWire-Mikrofon-YIN-Erkennung und authentischen Referenztönen",
      "Pure-Rust-Audio- & MIR-Engine mit gebündeltem neuralem Instrumenten-Tagger (ohne ffmpeg oder yt-dlp)",
      "Live-Beat-Zeitachse neben Mehrspur-Spuren (Gitarre, Tasten, Saxophon, Trompete, Flöte, Violine, Bass, Schlagzeug) mit Kanal-Stummschaltung",
      "Umschaltbare Gitarren-, Klavier- & 4-Saiter-Bass-Diagramme und Notenschrift (Gitarren-, Konzert-Violinschlüssel & Bassschlüssel)",
      "Bibliothek verwaltet Songs (Interpret-, Stil- & Kategoriengruppen) und Rhythmus-Presets mit PDF-/ChordPro-Export, Slow-Down & A–B-Schleifen",
      "In 8 Sprachen verfügbar (DE, EN, ES, FR, IT, NL, PL, PT) mit nativem Desktop-Theme"
    ],
    "screenshots": [
      {
        "src": "assets/screenshots/chords-practice-beat-v3.webp",
        "caption": "Practice with the Beat lane right under Chords: detected time signature, bar starts, beats and off-beats, synced with tab and notation",
        "caption_de": "Üben mit Beat-Spur direkt unter den Akkorden: erkannte Taktart, Taktanfänge, Schläge und Off-Beats, synchron zu Tab und Noten"
      },
      {
        "src": "assets/screenshots/chords-tuner-v3.webp",
        "caption": "Animated Guitar, Violin & Bass Tuner: live microphone pitch, cents gauge, tighten/loosen hints and per-string Tuned ✓",
        "caption_de": "Animiertes Stimmgerät für Gitarre, Violine & Bass: Live-Tonhöhe vom Mikrofon, Cent-Anzeige, Spannen-/Lockern-Hinweise und Gestimmt ✓ pro Saite"
      },
      {
        "src": "assets/screenshots/chords-rhythm-v3.webp",
        "caption": "Rhythm Practice: Groove Wheel, strumming hand and 5-lane step sequencer, here a Balkan 7/8 groove with the Darbuka & Riq kit",
        "caption_de": "Rhythmus-Übung: Groove-Rad, Schlaghand und 5-spuriger Step-Sequenzer, hier ein Balkan-7/8-Groove mit dem Darbuka-&-Riq-Kit"
      },
      {
        "src": "assets/screenshots/chords-timeline-v3.webp",
        "caption": "Multi-instrument Practice Timeline with Piano chord diagrams, Saxophone & Keys lanes, Notation, and per-channel audio mute",
        "caption_de": "Mehrspur-Übungszeitachse mit Klavier-Akkorddiagrammen, Saxophon- & Tasten-Spuren, Noten und Kanal-Stummschaltung"
      },
      {
        "src": "assets/screenshots/chords-bass-mode-v3.webp",
        "caption": "4-string Bass chord preview, Guitar & Bass tab lanes, and Bass F-clef notation with inline instrument filter",
        "caption_de": "4-Saiter-Bass-Akkordvorschau, Gitarren- & Bass-Tabs sowie Notenschrift im Bassschlüssel mit Direktfilter"
      },
      {
        "src": "assets/screenshots/chords-sheet-v3.webp",
        "caption": "Interactive Chord Sheet with Guitar/Piano/Bass diagrams, Capo/Transpose/Easy controls, and finger-by-finger chord preview",
        "caption_de": "Interaktives Songblatt mit Gitarren-/Klavier-/Bass-Diagrammen, Kapo/Transponieren/Einfach und Griffvorschau"
      },
      {
        "src": "assets/screenshots/chords-library-v3.webp",
        "caption": "Private local song library with YouTube link paste, audio file drop, live desktop Listen capture, and Ask AI",
        "caption_de": "Private lokale Song-Bibliothek mit YouTube-Import, Audio-Drop, Desktop-Aufnahme und Ask AI"
      }
    ],
    "windowsScreenshots": [
      {
        "src": "assets/screenshots/chords-win-practice.webp",
        "caption": "Windows x64 Practice Timeline — synchronized Chords, Beat & Solo lanes with next-chord preview and speed/loop controls",
        "caption_de": "Windows-x64-Übungs-Timeline — synchronisierte Akkord-, Beat- & Solo-Spuren mit nächstem Akkord, Tempo- & Loop-Steuerung"
      },
      {
        "src": "assets/screenshots/chords-win-tuner.webp",
        "caption": "Windows x64 Tuner — animated Guitar, Violin, Bass & Ukulele headstock with live cents gauge and reference tones",
        "caption_de": "Windows-x64-Stimmgerät — animierte Gitarren-, Violin-, Bass- & Ukulele-Kopfplatte mit Cent-Anzeige und Referenztönen"
      },
      {
        "src": "assets/screenshots/chords-win-rhythm.webp",
        "caption": "Windows x64 Rhythm Practice — interactive Groove Wheel, strumming indicator, and 5-lane step sequencer",
        "caption_de": "Windows-x64-Rhythmus-Übung — interaktives Groove-Rad, Schlaghand-Anzeige und 5-Spur-Step-Sequencer"
      },
      {
        "src": "assets/screenshots/chords-win-sheet.webp",
        "caption": "Windows x64 Chord Sheet — Guitar, Piano & Bass chord diagrams with Easy, Capo, Transpose, and auto-scroll",
        "caption_de": "Windows-x64-Akkordblatt — Gitarren-, Klavier- & Bass-Diagramme mit Easy, Kapodaster, Transponieren & Auto-Scroll"
      },
      {
        "src": "assets/screenshots/chords-win-editor.webp",
        "caption": "Windows x64 ChordPro Editor — side-by-side ChordPro source editing with instant live chord and lyric preview",
        "caption_de": "Windows-x64-ChordPro-Editor — direktes Bearbeiten mit sofortiger Live-Vorschau für Akkorde und Text"
      }
    ]
  },
  {
    "id": "dictation",
    "name": "Maprisma Dictation",
    "version": "v0.1.0",
    "repoSlug": "maprisma/dictation",
    "tagline": "Dictate text into your apps with Whisper running locally on Linux.",
    "tagline_de": "Diktiere Texte direkt in deine Apps. Whisper läuft lokal unter Linux.",
    "description": "Local GPU-accelerated voice dictation and a sleek top-center aura pill overlay. Provides one shared D-Bus voice service (`com.maprisma.Voice1`) via whisper.cpp + Vulkan for hands-free dictation and safe desktop voice commands.",
    "description_de": "Lokale GPU-beschleunigte Spracheingabe mit schwebendem Aura-Overlay am oberen Bildschirmrand. Stellt einen gemeinsamen D-Bus-Sprachdienst (`com.maprisma.Voice1`) über whisper.cpp + Vulkan für freihändige Spracheingabe und sichere Desktop-Sprachbefehle bereit.",
    "category": "ai",
    "categoryLabel": "AI & Agents",
    "categoryLabel_de": "KI & Agenten",
    "featured": false,
    "tech": "Rust · whisper.cpp · Vulkan",
    "desktops": [
      "COSMIC",
      "KDE Plasma",
      "Hyprland"
    ],
    "icon": "assets/icons/dictation.svg",
    "github": "https://github.com/maprisma/dictation",
    "releases": null,
    "installCmd": "git clone https://github.com/maprisma/dictation.git maprisma-dictation\ncd maprisma-dictation\n./install.sh",
    "highlights": [
      "Offline GPU speech-to-text via whisper.cpp (Vulkan)",
      "Shared D-Bus service (com.maprisma.Voice1) for all Maprisma apps",
      "Top-center aura pill overlay & 8 UI languages"
    ],
    "highlights_de": [
      "Offline-Spracherkennung auf der GPU via whisper.cpp (Vulkan)",
      "Gemeinsamer D-Bus-Dienst (com.maprisma.Voice1) für alle Maprisma-Apps",
      "Aura-Overlay am oberen Bildschirmrand & 8 Oberflächensprachen"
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
    "id": "mail",
    "name": "Maprisma Mail",
    "version": "v0.11.7",
    "repoSlug": "maprisma/mail",
    "tagline": "A tiny, easy-to-use mail app.",
    "tagline_de": "Eine kleine, einfach zu bedienende Mail-App.",
    "description": "A tiny, easy-to-use mail app for Linux and Windows. Read, search and reply to messages across your accounts. Mail blocks remote images and trackers by default and gives you five seconds to undo a send.",
    "description_de": "Eine kleine, einfach zu bedienende Mail-App für Linux und Windows. Lies, durchsuche und beantworte Nachrichten aus all deinen Konten. Mail blockiert externe Bilder und Tracker standardmäßig. Nach dem Senden hast du fünf Sekunden Zeit, den Versand rückgängig zu machen.",
    "category": "media",
    "categoryLabel": "Media & Mail",
    "categoryLabel_de": "Medien & Mail",
    "featured": true,
    "tech": "Flutter · Rust (omamail)",
    "desktops": [
      "COSMIC",
      "KDE Plasma",
      "Hyprland",
      "Windows",
      "GNOME"
    ],
    "icon": "assets/icons/mail.svg",
    "github": "https://github.com/maprisma/mail",
    "releases": "https://github.com/maprisma/mail/releases",
    "installCmd": "git clone https://github.com/maprisma/mail.git maprisma-mail\ncd maprisma-mail\n./tools/install-local",
    "highlights": [
      "IMAP/SMTP & Fastmail JMAP via Rust omamail backend for Linux & Windows",
      "Remote tracker & image blocking by default with Reading, Original & Plain modes",
      "5-second Undo for send, archive, trash, spam & move, plus drag-to-folder and bulk bar",
      "Full keyboard navigation (j/k, e, r, c, ?), Ask AI, and 8 languages with light & dark themes"
    ],
    "highlights_de": [
      "IMAP/SMTP & Fastmail JMAP über Rust-Backend omamail für Linux & Windows",
      "Externe Bilder & Tracker standardmäßig blockiert, Lese-/Original-/Klartext-Ansicht",
      "5-Sekunden-Rückgängig für Senden, Archiv, Papierkorb, Spam & Verschieben sowie Drag-and-Drop",
      "Komplette Tastatursteuerung (j/k, e, r, c, ?), Ask AI und 8 Sprachen im Hell-/Dunkel-Design"
    ],
    "screenshots": [
      {
        "src": "assets/screenshots/mail-inbox-dark-v2.webp",
        "caption": "Three-pane dark inbox with keyboard shortcuts and multi-account rail",
        "caption_de": "Übersichtlicher Posteingang im dunklen Design mit Tastenkürzeln und Kontenleiste"
      },
      {
        "src": "assets/screenshots/mail-reader-v2.webp",
        "caption": "Clean conversation reader with blocked remote images banner",
        "caption_de": "Konversationsansicht mit Schutz vor extern nachgeladenen Bildern"
      },
      {
        "src": "assets/screenshots/mail-compose-v2.webp",
        "caption": "Distraction-free reply composer",
        "caption_de": "Aufgeräumtes Antwort- und Verfassen-Fenster"
      },
      {
        "src": "assets/screenshots/mail-inbox-light.webp",
        "caption": "Automatic light theme adaptation matching your desktop colors",
        "caption_de": "Automatische Anpassung an helle Desktop-Farbschemata"
      }
    ],
    "windowsScreenshots": [
      {
        "src": "assets/screenshots/mail-win-inbox.webp",
        "caption": "Windows x64 Three-Pane Inbox — keyboard-driven message list, multi-account sidebar, and reading shortcuts",
        "caption_de": "Windows-x64-Posteingang — dreispaltige Oberfläche mit Tastaturkürzeln und Konten-Seitenleiste"
      },
      {
        "src": "assets/screenshots/mail-win-reader.webp",
        "caption": "Windows x64 Conversation Reader — threaded reading view with Plain/Original modes and single-key actions",
        "caption_de": "Windows-x64-Konversationsansicht — übersichtliche Thread-Ansicht mit Text-/Original-Modus und Kurzbefehlen"
      },
      {
        "src": "assets/screenshots/mail-win-compose.webp",
        "caption": "Windows x64 Reply Composer — fast keyboard-first message composer with draft autosave and undo send",
        "caption_de": "Windows-x64-Antwort-Editor — schneller Editor mit Entwurfs-Speicherung und Senden-rückgängig"
      },
      {
        "src": "assets/screenshots/mail-win-setup.webp",
        "caption": "Windows x64 Account Setup — guided IMAP, JMAP, Gmail, Microsoft, iCloud, Fastmail & t-online onboarding",
        "caption_de": "Windows-x64-Kontoeinrichtung — geführte Einrichtung für IMAP, JMAP, Gmail, Microsoft, iCloud, Fastmail & t-online"
      },
      {
        "src": "assets/screenshots/mail-win-light.webp",
        "caption": "Windows x64 Light Theme — automatic light mode palette matching your Windows desktop",
        "caption_de": "Windows-x64-Hellmodus — automatisches helles Design passend zum Windows-Desktop"
      }
    ]
  },
  {
    "id": "settings",
    "name": "Maprisma Settings",
    "version": "v0.24.2",
    "repoSlug": "maprisma/settings",
    "tagline": "Manage Maprisma apps on Linux and Windows, and bring colors and wallpapers to your Windows desktop.",
    "tagline_de": "Verwalte Maprisma-Apps unter Linux und Windows und nutze Farben und Hintergrundbilder auf deinem Windows-Desktop.",
    "description": "In the Windows preview, create and edit workspace layouts in Settings and apply them to open windows without installing Maprisma Presets. The Apps page lists installed Windows software and lets you manage keyboard shortcuts for apps you can launch. On Windows, browse themes by name, preview their palettes and wallpapers, and download a theme to your library. Choose which parts to apply, including the wallpaper, light or dark mode and window accents. Settings also manages Maprisma app installs and updates with backups, tray icons, launch hotkeys and shortcuts. The Windows overview shows CPU, memory and storage, with controls for audio, displays, input and power plans. On Linux, manage apps and desktop shortcuts across COSMIC, KDE Plasma, Hyprland and GNOME, customize the sidebar and app skins, and arrange displays on Hyprland.",
    "description_de": "In der Windows-Vorschau lassen sich Fensterlayouts direkt in Settings erstellen, bearbeiten und auf offene Fenster anwenden. Eine separate Installation von Maprisma Presets ist dafür nicht erforderlich. Unter Apps findest du installierte Windows-Programme und kannst Tastenkombinationen für startbare Apps verwalten. Unter Windows kannst du Themes nach Namen suchen, Farbpaletten und Hintergrundbilder ansehen und Themes in deine Bibliothek laden. Wähle aus, was du anwenden möchtest, etwa Hintergrundbild, Hell- oder Dunkelmodus und Fensterakzente. In Settings verwaltest du außerdem Maprisma-Apps, Updates mit Sicherungskopien, Tray-Icons, Start-Tastenkürzel und Verknüpfungen. Die Windows-Übersicht zeigt CPU, Arbeitsspeicher und Laufwerke. Dazu kommen Einstellungen für Audio, Anzeige, Eingabe und Energiesparpläne. Unter Linux verwaltest du Apps und Desktop-Tastenkürzel für COSMIC, KDE Plasma, Hyprland und GNOME, passt Seitenleiste und App-Skins an und ordnest unter Hyprland Bildschirme an.",
    "category": "desktop",
    "categoryLabel": "Desktop & System",
    "categoryLabel_de": "Desktop & System",
    "featured": true,
    "tech": "Flutter · Dart · Rust",
    "desktops": [
      "COSMIC",
      "KDE Plasma",
      "Hyprland",
      "Linux",
      "Windows",
      "GNOME"
    ],
    "icon": "assets/icons/settings.svg",
    "github": "https://github.com/maprisma/settings",
    "releases": "https://github.com/maprisma/settings/releases",
    "installCmd": "# AppImage from GitHub Releases (github.com/maprisma/settings/releases):\nsha256sum -c Maprisma-Settings-*-x86_64.AppImage.sha256\nchmod +x Maprisma-Settings-*-x86_64.AppImage\n./Maprisma-Settings-*-x86_64.AppImage\n# Or from source, with bar icon and desktop integration:\ngit clone https://github.com/maprisma/settings.git maprisma-settings\ncd maprisma-settings\n./tools/install-local",
    "highlights": [
      "Browse palettes and wallpapers, import a local theme folder and choose which Windows appearance settings to apply",
      "Native Windows (x64) control hub: install, batch-update with backups, remove & launch portable Maprisma Windows apps",
      "Independent Windows system tray icons with themed menus, sign-in autostart, global launch hotkeys & Start menu/Desktop shortcuts",
      "Windows Overview dashboard, per-device audio & microphone sliders, display/input tuning, power plans & Windows Settings quick links",
      "Linux desktop hub (COSMIC, KDE Plasma, Hyprland, GNOME): Display arrangement canvas, Storage Overview, unified Shortcuts, App Skins & bar icons"
    ],
    "highlights_de": [
      "Farbpaletten und Hintergrundbilder durchsuchen, lokale Theme-Ordner importieren und die gewünschten Windows-Designoptionen auswählen",
      "Native Windows-x64-Steuerzentrale: portable Maprisma-Windows-Apps installieren, im Stapel samt Backups aktualisieren, entfernen & starten",
      "Eigenständige Windows-Tray-Icons mit passenden Menüs, Autostart beim Anmelden, globalen Start-Hotkeys sowie Startmenü-/Desktop-Verknüpfungen",
      "Windows-Übersicht, Audio-/Mikrofonregler pro Gerät, Anzeige-/Eingabe-Optionen, Energiepläne & Direktlinks zu Windows-Einstellungen",
      "Linux-Desktop-Zentrale (COSMIC, KDE Plasma, Hyprland, GNOME): Display-Anordnung, Speicherübersicht, Tastenkürzel, App-Skins & Leisten-Icons"
    ],
    "screenshots": [
      {
        "src": "assets/screenshots/settings-apps-v2.webp",
        "caption": "Maprisma Apps & customizable sidebar — one-click updates, bar icon placement, and Everyday / Power User presets",
        "caption_de": "Maprisma-Apps & anpassbare Seitenleiste — 1-Klick-Updates, Leisten-Icons und Alltags- / Power-User-Presets"
      },
      {
        "src": "assets/screenshots/settings-storage-v2.webp",
        "caption": "Storage & System Overview — hardware, memory, software stack, mounts, and block devices at a glance",
        "caption_de": "Speicher- & Systemübersicht — Hardware, Arbeitsspeicher, Software-Stack, Einhängepunkte und Laufwerke auf einen Blick"
      },
      {
        "src": "assets/screenshots/settings-shortcuts-v2.webp",
        "caption": "Every keyboard shortcut of the desktop in one place, sorted into categories, with search and filters",
        "caption_de": "Alle Tastenkürzel des Desktops an einem Ort, nach Kategorien sortiert, mit Suche und Filtern"
      }
    ],
    "windowsScreenshots": [
      {
        "src": "assets/screenshots/settings-win-preset-editor.webp",
        "caption": "Windows preview: name a layout and choose how many windows to arrange, directly in Settings.",
        "caption_de": "Windows-Vorschau: Ein Layout direkt in Settings benennen und die Anzahl der Fenster festlegen."
      },
      {
        "src": "assets/screenshots/settings-win-app-shortcuts.webp",
        "caption": "Windows preview: filter installed apps and open the keyboard shortcuts menu for an app.",
        "caption_de": "Windows-Vorschau: Installierte Apps filtern und die Tastenkombinationen einer App aufrufen."
      },
      {
        "src": "assets/screenshots/settings-win-theme-library.webp",
        "caption": "Windows preview · Browse built-in skins and downloaded themes. In this upcoming update, Set to Windows default keeps your theme library.",
        "caption_de": "Windows-Vorschau · Integrierte Skins und heruntergeladene Themes durchsuchen. Im kommenden Update bleibt deine Bibliothek beim Zurücksetzen auf den Windows-Standard erhalten."
      },
      {
        "src": "assets/screenshots/settings-win-omarchy-discovery.webp",
        "caption": "Theme browser on Windows · Compare palettes, filter light or dark themes, then download a theme or apply it immediately.",
        "caption_de": "Themes unter Windows · Farbpaletten vergleichen, nach hellen oder dunklen Themes filtern und Themes herunterladen oder sofort anwenden."
      },
      {
        "src": "assets/screenshots/settings-win-overview.webp",
        "caption": "Windows x64 Overview — PC hardware summary, managed Maprisma app updates, master volume & quick Windows Settings links",
        "caption_de": "Windows-x64-Übersicht — PC-Hardware-Status, verwaltete Maprisma-App-Updates, Lautstärkeregler & Schnellzugriffe auf Windows-Einstellungen"
      },
      {
        "src": "assets/screenshots/settings-win-apps.webp",
        "caption": "Windows x64 Maprisma Apps — one-click install, batch updates with backups, independent tray icons & global launch hotkeys",
        "caption_de": "Windows-x64-Maprisma-Apps — 1-Klick-Installation, Sammel-Updates mit Backups, eigenständige Tray-Icons & globale Start-Hotkeys"
      },
      {
        "src": "assets/screenshots/settings-win-devices.webp",
        "caption": "Windows x64 Devices — per-device output & microphone level sliders plus display resolution, pointer speed & keyboard repeat tuning",
        "caption_de": "Windows-x64-Geräte — Pegelregler pro Audio-Ausgabe/Mikrofon sowie Bildschirmauflösung, Zeiger- & Tastatureinstellungen"
      },
      {
        "src": "assets/screenshots/settings-win-system.webp",
        "caption": "Windows x64 System — live power status, Windows power plan switcher & direct system settings shortcuts",
        "caption_de": "Windows-x64-System — aktueller Energiestatus, Windows-Energiepläne & direkte System-Verknüpfungen"
      }
    ]
  },
  {
    "id": "presets",
    "name": "Maprisma Presets",
    "version": "v0.1.0",
    "repoSlug": "maprisma/presets",
    "tagline": "Save your Windows workspace and restore it at sign-in.",
    "tagline_de": "Speichere deine Fensteranordnung und stelle sie bei der Windows-Anmeldung wieder her.",
    "description": "Arrange windows on the current virtual desktop using one of eight preset cards. Pick a monitor and a layout, or save the positions of specific app windows. For a workspace you use every day, enable login restore and choose which apps Presets may launch.",
    "description_de": "Ordne die Fenster auf dem aktuellen virtuellen Desktop mit einer von acht Vorlagen an. Wähle einen Monitor und ein Layout oder speichere die Positionen bestimmter App-Fenster. Für deinen täglichen Arbeitsplatz kannst du die Wiederherstellung bei der Anmeldung aktivieren und festlegen, welche Apps Presets starten darf.",
    "category": "desktop",
    "categoryLabel": "Desktop & System",
    "categoryLabel_de": "Desktop & System",
    "featured": false,
    "tech": "Rust · egui",
    "desktops": [
      "Windows"
    ],
    "icon": "assets/icons/presets.png",
    "github": "https://github.com/maprisma/presets",
    "releases": "https://github.com/maprisma/presets/releases",
    "installCmd": ".\\Maprisma-Presets-Setup-Windows-x64.exe",
    "highlights": [
      "Side-by-side, stacked and grid layouts",
      "Saved app windows and per-monitor placement",
      "Optional sign-in restore and system tray controls"
    ],
    "highlights_de": [
      "Fenster nebeneinander, übereinander oder im Raster",
      "Gespeicherte App-Fenster und Platzierung pro Monitor",
      "Optionale Wiederherstellung bei der Anmeldung und Bedienung im Infobereich"
    ],
    "screenshots": [
      {
        "src": "assets/screenshots/presets-win-layouts-v1.webp",
        "caption": "The side-by-side preset divides the primary monitor evenly between two windows.",
        "caption_de": "Die Vorlage „Nebeneinander“ teilt den Hauptmonitor gleichmäßig zwischen zwei Fenstern auf."
      },
      {
        "src": "assets/screenshots/presets-win-preferences-v1.webp",
        "caption": "Choose the window gap, tray icon and startup behavior.",
        "caption_de": "Fensterabstand, Symbol im Infobereich und Start bei der Anmeldung lassen sich einzeln einstellen."
      }
    ],
    "windowsScreenshots": [
      {
        "src": "assets/screenshots/presets-win-layouts-v1.webp",
        "caption": "The side-by-side preset divides the primary monitor evenly between two windows.",
        "caption_de": "Die Vorlage „Nebeneinander“ teilt den Hauptmonitor gleichmäßig zwischen zwei Fenstern auf."
      },
      {
        "src": "assets/screenshots/presets-win-preferences-v1.webp",
        "caption": "Choose the window gap, tray icon and startup behavior.",
        "caption_de": "Fensterabstand, Symbol im Infobereich und Start bei der Anmeldung lassen sich einzeln einstellen."
      }
    ]
  },
  {
    "id": "theme",
    "name": "Maprisma Theme",
    "version": "v0.6.2",
    "repoSlug": "maprisma/theme",
    "tagline": "Build a color palette and switch your desktop theme and workspace presets together.",
    "tagline_de": "Erstelle Farbpaletten und wechsle Desktop-Design und Arbeitsbereich gemeinsam.",
    "description": "Every desktop theme in one keyboard-first gallery for COSMIC, KDE Plasma, Hyprland, and GNOME. Create themes from any wallpaper, assign day/night schedules or per-workspace themes, configure fonts and blur, or ask a coding agent / local model to design a new palette.",
    "description_de": "Alle Desktop-Themes an einem Ort für COSMIC, KDE Plasma, Hyprland und GNOME. Erstelle eigene Themes aus jedem Hintergrundbild, nutze Tag-/Nacht-Automatik oder Themes pro Arbeitsfläche, passe Schriften und Unschärfe an oder lass dir per Ask AI ein neues Theme entwerfen.",
    "category": "desktop",
    "categoryLabel": "Desktop & System",
    "categoryLabel_de": "Desktop & System",
    "featured": true,
    "tech": "Flutter · Rust",
    "desktops": [
      "COSMIC",
      "KDE Plasma",
      "Hyprland",
      "GNOME"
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
    "id": "launcher",
    "name": "Maprisma Launcher",
    "version": "v0.4.1",
    "repoSlug": "maprisma/launcher",
    "tagline": "Find and launch apps, look up shortcuts and keep favorites in a dock.",
    "tagline_de": "Starte Apps, schlage Tastenkürzel nach und lege Favoriten im Dock ab.",
    "description": "Launch apps, switch windows, organize custom groups, and bind global shortcuts with an owner-colored live keyboard map. Includes an optional layer-shell dock, 3D workspace cube view, and Ask AI package recommendations powered by cloud agents or local LLMs.",
    "description_de": "Starte Apps, wechsle Fenster, organisiere eigene Gruppen und vergib globale Tastenkürzel auf einer farbcodierten Live-Tastaturkarte. Mit optionalem Wayland-Dock, 3D-Würfelansicht und Ask-AI-Paketempfehlungen über lokale LLMs oder Coding-Agenten.",
    "category": "desktop",
    "categoryLabel": "Desktop & System",
    "categoryLabel_de": "Desktop & System",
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
    "id": "screenshot",
    "name": "Maprisma Screenshot",
    "version": "v0.1.0",
    "repoSlug": "maprisma/screenshot",
    "tagline": "Capture part of your Wayland desktop and copy text from the image with local OCR.",
    "tagline_de": "Nimm einen Bereich deines Wayland-Desktops auf und kopiere den Text per lokaler OCR.",
    "description": "Capture a screen region, active window, or full screen on Wayland (Hyprland, KDE Plasma, COSMIC, and GNOME via xdg-desktop-portal) and extract text straight into your clipboard with local Tesseract OCR. Includes a StatusNotifierItem bar icon and COSMIC panel applet, an Ask AI assistant panel backed by your shared Maprisma AI helper, 8 interface languages, and a built-in concurrent MCP JSON-RPC 2.0 server (`maprisma-screenshot --mcp`) for coding agents.",
    "description_de": "Nimm Bildschirmbereiche, aktive Fenster oder den ganzen Bildschirm unter Wayland (Hyprland, KDE Plasma, COSMIC sowie GNOME über xdg-desktop-portal) auf und extrahiere Text direkt per lokalem Tesseract-OCR in die Zwischenablage. Mit StatusNotifierItem-Leistensymbol und COSMIC-Panel-Applet, Ask-AI-Assistent über deinen gemeinsamen Maprisma-KI-Helfer, 8 Oberflächensprachen und integriertem MCP-Server (`maprisma-screenshot --mcp`) für KI-Agenten.",
    "category": "desktop",
    "categoryLabel": "Desktop & System",
    "categoryLabel_de": "Desktop & System",
    "featured": false,
    "tech": "Rust · libcosmic · Tesseract OCR",
    "desktops": [
      "COSMIC",
      "KDE Plasma",
      "Hyprland",
      "Linux",
      "GNOME"
    ],
    "icon": "assets/icons/maprisma-screenshot.svg",
    "github": "https://github.com/maprisma/screenshot",
    "releases": "https://github.com/maprisma/screenshot/releases",
    "installCmd": "# Download the latest AppImage from GitHub Releases, verify & run:\nsha256sum -c Maprisma-Screenshot-*-x86_64.AppImage.sha256\nchmod +x Maprisma-Screenshot-*-x86_64.AppImage\n./Maprisma-Screenshot-*-x86_64.AppImage",
    "highlights": [
      "One-click Region + OCR: select any area and copy extracted text directly to the Wayland clipboard",
      "Dual-mode COSMIC panel applet, resizable window & KDE/Hyprland bar icon with quick capture menu",
      "Ask AI panel (shared Maprisma AI helper) + native MCP stdio server with 7 screenshot & OCR tools"
    ],
    "highlights_de": [
      "Ein-Klick-Bereich + OCR: beliebigen Bereich auswählen und Text direkt in die Zwischenablage kopieren",
      "COSMIC-Panel-Applet, skalierbares Fenster & KDE/Hyprland-Leistensymbol mit Schnellmenü",
      "Ask-AI-Panel (gemeinsamer Maprisma-KI-Helfer) + nativer MCP-Server mit 7 Screenshot- & OCR-Tools"
    ],
    "screenshots": [
      {
        "src": "assets/screenshots/maprisma-screenshot-main.webp",
        "caption": "Quick Region + OCR capture, delay & language controls, and screenshot history",
        "caption_de": "Schnellaufnahme für Bereich + OCR, Verzögerung, OCR-Sprachen und Verlauf"
      }
    ]
  },
  {
    "id": "notifier",
    "name": "Maprisma Notifier",
    "version": "v0.1.0",
    "repoSlug": "maprisma/notifier",
    "tagline": "Catch up on missed notifications and schedule quiet hours.",
    "tagline_de": "Lies verpasste Benachrichtigungen nach und plane Ruhezeiten.",
    "description": "A lightweight notification center for COSMIC, KDE Plasma, and Hyprland. Keeps your desktop's native popups intact while recording a searchable, per-app grouped notification history with unread counts and manual or scheduled Do Not Disturb.",
    "description_de": "Eine schlanke Benachrichtigungszentrale für COSMIC, KDE Plasma und Hyprland. Die nativen Desktop-Popups bleiben erhalten, während Maprisma Notifier alle Meldungen nach App gruppiert speichert — inklusive Ungelesen-Zähler und Nicht-stören-Zeitplan.",
    "category": "desktop",
    "categoryLabel": "Desktop & System",
    "categoryLabel_de": "Desktop & System",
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
    "tagline": "Set up a coordinated Hyprland desktop with a single Quickshell configuration.",
    "tagline_de": "Richte mit einer Quickshell-Konfiguration einen einheitlichen Hyprland-Desktop ein.",
    "description": "Turns a bare Hyprland session into a cohesive Maprisma desktop using Quickshell: multi-monitor top bar, notification server with actions and DND, wallpaper daemon, PAM lock screen, volume/brightness OSD, and screenshot/recording/clipboard helpers.",
    "description_de": "Verwandelt eine Hyprland-Sitzung mit einer einzigen Quickshell-Konfiguration in einen kompletten Maprisma-Desktop: Leiste auf allen Monitoren, Benachrichtigungsserver, Wallpaper, PAM-Sperrbildschirm, Lautstärke-/Helligkeits-OSD sowie Screenshot- und Clipboard-Helfer.",
    "category": "desktop",
    "categoryLabel": "Desktop & System",
    "categoryLabel_de": "Desktop & System",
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
    "tagline": "Group Maprisma tray icons in your KDE Plasma panel and drag them into order.",
    "tagline_de": "Gruppiere Maprisma-Symbole in der KDE-Plasma-Leiste und sortiere sie per Drag-and-drop.",
    "description": "KDE Plasma's default system tray sorts icons on its own; Maprisma Icons puts all your Maprisma apps in a dedicated Plasma 6 panel row where you can click, hold, and drag them into your preferred permanent order — with attention dots and native menus.",
    "description_de": "Da KDE Plasmas Systemabschnitt Symbole selbst sortiert, bündelt Maprisma Icons alle Maprisma-Apps in einer eigenen Leistenreihe: einfach anklicken, halten und dauerhaft in deine Wunschreihenfolge ziehen.",
    "category": "desktop",
    "categoryLabel": "Desktop & System",
    "categoryLabel_de": "Desktop & System",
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
  }
];
