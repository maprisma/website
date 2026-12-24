/**
 * Maprisma Showcase — Interactive UI, Bilingual (EN/DE) & Live GitHub Sync
 */
(function () {
  "use strict";

  const apps = window.MAPRISMA_APPS || [];
  const i18n = window.MAPRISMA_I18N || { en: {}, de: {} };
  const isWindowsVisitor = /\bWin(dows|32|64|CE)?\b/i.test(navigator.userAgent || navigator.platform || "");

  const WINDOWS_RELEASES = {
    "ai-monitor": {
      releases: "https://github.com/maprisma/ai-monitor/releases",
      github: "https://github.com/maprisma/ai-monitor",
      installCmd:
        "# Download Maprisma-AI-Journal-Windows-x64.zip from GitHub Releases:\n" +
        "# https://github.com/maprisma/ai-monitor/releases\n" +
        "Expand-Archive Maprisma-AI-Journal-Windows-x64.zip -DestinationPath \"$env:LOCALAPPDATA\\MaprismaAIJournal\"\n" +
        "& \"$env:LOCALAPPDATA\\MaprismaAIJournal\\maprisma_ai_monitor.exe\""
    },
    maprisma: {
      releases: "https://github.com/maprisma/maprisma/releases",
      github: "https://github.com/maprisma/maprisma",
      installCmd:
        "# Download Maprisma-Windows-x64.zip from GitHub Releases:\n" +
        "# https://github.com/maprisma/maprisma/releases\n" +
        "Expand-Archive Maprisma-Windows-x64.zip -DestinationPath \"$env:LOCALAPPDATA\\Maprisma\"\n" +
        "& \"$env:LOCALAPPDATA\\Maprisma\\maprisma.exe\""
    },
    mail: {
      releases: "https://github.com/maprisma/mail/releases",
      github: "https://github.com/maprisma/mail",
      installCmd:
        "# Download Maprisma-Mail-Windows-x64.zip from GitHub Releases:\n" +
        "# https://github.com/maprisma/mail/releases\n" +
        "Expand-Archive Maprisma-Mail-Windows-x64.zip -DestinationPath \"$env:LOCALAPPDATA\\MaprismaMail\"\n" +
        "& \"$env:LOCALAPPDATA\\MaprismaMail\\maprisma_mail.exe\""
    },
    radio: {
      releases: "https://github.com/maprisma/radio/releases",
      github: "https://github.com/maprisma/radio",
      installCmd:
        "# Download Maprisma-Audio-Atlas-Windows-x64.zip from GitHub Releases:\n" +
        "# https://github.com/maprisma/radio/releases\n" +
        "# (Requires mpv on PATH, e.g. winget install mpv.net or scoop install mpv)\n" +
        "Expand-Archive Maprisma-Audio-Atlas-Windows-x64.zip -DestinationPath \"$env:LOCALAPPDATA\\MaprismaAudioAtlas\"\n" +
        "& \"$env:LOCALAPPDATA\\MaprismaAudioAtlas\\maprisma_radio.exe\""
    },
    chords: {
      releases: "https://github.com/maprisma/chords/releases",
      github: "https://github.com/maprisma/chords",
      installCmd:
        "# Download Maprisma-Chords-Windows-x64.zip from GitHub Releases:\n" +
        "# https://github.com/maprisma/chords/releases\n" +
        "Expand-Archive Maprisma-Chords-Windows-x64.zip -DestinationPath \"$env:LOCALAPPDATA\\MaprismaChords\"\n" +
        "& \"$env:LOCALAPPDATA\\MaprismaChords\\maprisma_chords.exe\""
    },
    "llm-monitor": {
      releases: "https://github.com/maprisma/llm-monitor/releases",
      github: "https://github.com/maprisma/llm-monitor",
      installCmd:
        "# Download Maprisma-LLM-Monitor-Windows-x64.zip from GitHub Releases:\n" +
        "# https://github.com/maprisma/llm-monitor/releases\n" +
        "Expand-Archive Maprisma-LLM-Monitor-Windows-x64.zip -DestinationPath \"$env:LOCALAPPDATA\\MaprismaLlmMonitor\"\n" +
        "& \"$env:LOCALAPPDATA\\MaprismaLlmMonitor\\Maprisma-LLM-Monitor.exe\""
    },
    "bluetooth-monitor": {
      releases: "https://github.com/maprisma/bluetooth-monitor/releases",
      github: "https://github.com/maprisma/bluetooth-monitor",
      installCmd:
        "# Download Maprisma-Bluetooth-Monitor-Windows-x64.zip from GitHub Releases:\n" +
        "# https://github.com/maprisma/bluetooth-monitor/releases\n" +
        "Expand-Archive Maprisma-Bluetooth-Monitor-Windows-x64.zip -DestinationPath \"$env:LOCALAPPDATA\\MaprismaBluetoothMonitor\"\n" +
        "& \"$env:LOCALAPPDATA\\MaprismaBluetoothMonitor\\Maprisma-Bluetooth-Monitor.exe\""
    },
    "wlan-monitor": {
      releases: "https://github.com/maprisma/wlan-monitor/releases",
      github: "https://github.com/maprisma/wlan-monitor",
      installCmd:
        "# Download Maprisma-WLAN-Monitor-Windows-x64.zip from GitHub Releases:\n" +
        "# https://github.com/maprisma/wlan-monitor/releases\n" +
        "Expand-Archive Maprisma-WLAN-Monitor-Windows-x64.zip -DestinationPath \"$env:LOCALAPPDATA\\MaprismaWlanMonitor\"\n" +
        "& \"$env:LOCALAPPDATA\\MaprismaWlanMonitor\\Maprisma-WLAN-Monitor.exe\""
    }
  };

  function detectInitialLang() {
    const saved = localStorage.getItem("maprisma-site-lang");
    if (saved === "de" || saved === "en") return saved;
    const nav = (navigator.language || "").toLowerCase();
    return nav.startsWith("de") ? "de" : "en";
  }

  // Load cached GitHub live metadata from sessionStorage if previously requested
  let cachedGithubMeta = {};
  try {
    cachedGithubMeta = JSON.parse(sessionStorage.getItem("maprisma-gh-meta") || "{}");
  } catch (_) {
    cachedGithubMeta = {};
  }

  const state = {
    lang: detectInitialLang(),
    os: "all", // "all" | "linux" | "windows"
    category: "all",
    desktop: "all",
    query: "",
    cols: (window.MAPRISMA_SITE && window.MAPRISMA_SITE.defaultCols) || 2,
    cardSlide: {}, // appId -> current screenshot index
    cardPlatform: {}, // appId -> "linux" | "windows" (per-card override in "all" mode)
    lightbox: { appId: null, index: 0, platform: "linux" },
    ghMeta: cachedGithubMeta, // repoSlug -> { version, stars, releaseUrl }
    syncState: Object.keys(cachedGithubMeta).length > 0 ? "done" : "idle"
  };

  const gridEl = document.getElementById("apps-grid");
  const countEl = document.getElementById("results-count");
  const toolbarResetBtn = document.getElementById("toolbar-reset-btn");
  const searchInput = document.getElementById("search-input");
  const desktopSelect = document.getElementById("desktop-filter");
  const osButtons = document.querySelectorAll("#os-switch [data-os]");
  const filterChips = document.querySelectorAll(".filter-chip");
  const navCatLinks = document.querySelectorAll("[data-nav-cat]");
  const viewButtons = document.querySelectorAll("[data-cols]");
  const langButtons = document.querySelectorAll("[data-lang]");
  const themeSelect = document.getElementById("theme-select");
  const cornerButtons = document.querySelectorAll("button[data-corners]");
  const syncBtn = document.getElementById("sync-github-btn");

  // Lightbox elements
  const lightboxEl = document.getElementById("lightbox-modal");
  const lbTitle = document.getElementById("lb-title");
  const lbImg = document.getElementById("lb-image");
  const lbCaption = document.getElementById("lb-caption");
  const lbCounter = document.getElementById("lb-counter");
  const lbPrev = document.getElementById("lb-prev");
  const lbNext = document.getElementById("lb-next");
  const lbPlatformTabs = document.getElementById("lb-platform-tabs");
  const lbPlatformButtons = lbPlatformTabs ? lbPlatformTabs.querySelectorAll("[data-lb-platform]") : [];

  // Install modal elements
  const installModalEl = document.getElementById("install-modal");
  const imTitle = document.getElementById("im-title");
  const imDesc = document.getElementById("im-desc");
  const imCode = document.getElementById("im-code");
  const imGithubBtn = document.getElementById("im-github");
  const imReleaseBtn = document.getElementById("im-releases");
  const imCopyBtn = document.getElementById("im-copy");
  const imPlatformTabs = document.getElementById("im-platform-tabs");
  const imPlatformButtons = imPlatformTabs ? imPlatformTabs.querySelectorAll("[data-platform]") : [];
  const imDirectBox = document.getElementById("im-direct-box");
  const imDirectName = document.getElementById("im-direct-name");
  const imDirectSub = document.getElementById("im-direct-sub");
  const imDirectBtn = document.getElementById("im-direct-btn");
  const imDirectLabel = document.getElementById("im-direct-label");
  const installModalState = { appId: null, platform: "linux" };

  function t(key) {
    const dict = i18n[state.lang] || i18n.en || {};
    return dict[key] !== undefined ? dict[key] : (i18n.en && i18n.en[key]) || key;
  }

  function appText(app, field) {
    if (state.lang === "de" && app[`${field}_de`]) {
      return app[`${field}_de`];
    }
    return app[field];
  }

  function shotCaption(shot, app) {
    if (!shot) return app.name;
    if (state.lang === "de" && shot.caption_de) return shot.caption_de;
    return shot.caption || app.name;
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str == null ? "" : String(str);
    return div.innerHTML;
  }

  function applyStaticTranslations() {
    document.documentElement.lang = state.lang;
    document.title = t("pageTitle");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      el.innerHTML = t(el.dataset.i18nHtml);
    });

    if (searchInput) {
      searchInput.placeholder = t("searchPlaceholder");
    }

    if (themeSelect) {
      const themeLabel = t("themeLabel");
      themeSelect.setAttribute("aria-label", themeLabel);
      themeSelect.setAttribute("title", themeLabel);
    }

    const cornerGroup = document.querySelector(".corner-switch");
    if (cornerGroup) cornerGroup.setAttribute("aria-label", t("cornersLabel"));
    cornerButtons.forEach((btn) => {
      const label = t(btn.dataset.corners === "square" ? "cornersSquare" : "cornersRound");
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
    });

    langButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });

    updateSyncButtonLabel();
  }

  function updateSyncButtonLabel() {
    if (!syncBtn) return;
    if (state.syncState === "loading") {
      syncBtn.textContent = t("syncVersionsLoading");
      syncBtn.disabled = true;
    } else if (state.syncState === "done") {
      syncBtn.textContent = t("syncVersionsDone");
      syncBtn.disabled = false;
      syncBtn.classList.add("synced");
    } else if (state.syncState === "ratelimit") {
      syncBtn.textContent = t("syncVersionsRateLimit");
      syncBtn.disabled = false;
    } else {
      syncBtn.textContent = t("syncVersionsBtn");
      syncBtn.disabled = false;
      syncBtn.classList.remove("synced");
    }
  }

  function getEffectiveVersion(app) {
    const live = app.repoSlug && state.ghMeta[app.repoSlug];
    return (live && live.version) || app.version || "";
  }

  function getEffectiveStars(app) {
    const live = app.repoSlug && state.ghMeta[app.repoSlug];
    return live && typeof live.stars === "number" ? live.stars : null;
  }

  function getEffectiveReleasesUrl(app) {
    const live = app.repoSlug && state.ghMeta[app.repoSlug];
    return (live && live.releaseUrl) || app.releases || null;
  }

  function getWindowsInfo(appId) {
    return Object.prototype.hasOwnProperty.call(WINDOWS_RELEASES, appId) ? WINDOWS_RELEASES[appId] : null;
  }

  function formatBytes(bytes) {
    if (!bytes || typeof bytes !== "number" || bytes <= 0) return "";
    const mb = bytes / (1024 * 1024);
    return mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`;
  }

  function pickBestAsset(app, platform) {
    const live = app.repoSlug && state.ghMeta[app.repoSlug];
    const assets = live && Array.isArray(live.assets) ? live.assets : [];
    if (!assets.length) return null;
    const usable = assets.filter((a) => a && a.name && a.url && !/\.(sha256|sig|asc|zsync)$/i.test(a.name));
    if (platform === "windows") {
      return usable.find((a) => /win/i.test(a.name) && /\.(zip|exe|msi)$/i.test(a.name)) || null;
    }
    const linuxAssets = usable.filter((a) => !/win|macos|darwin/i.test(a.name));
    if (app.id === "maprisma") {
      return (
        linuxAssets.find((a) => /\.tar\.gz$/i.test(a.name)) ||
        linuxAssets.find((a) => /\.appimage$/i.test(a.name)) ||
        null
      );
    }
    return (
      linuxAssets.find((a) => /\.appimage$/i.test(a.name)) ||
      linuxAssets.find((a) => /\.tar\.gz$/i.test(a.name)) ||
      null
    );
  }

  function hasWindowsShots(app) {
    return Boolean(app && Array.isArray(app.windowsScreenshots) && app.windowsScreenshots.length > 0);
  }

  function getCardShotPlatform(app) {
    if (!hasWindowsShots(app)) return "linux";
    if (state.cardPlatform[app.id] === "windows" || state.cardPlatform[app.id] === "linux") {
      return state.cardPlatform[app.id];
    }
    return state.os === "windows" ? "windows" : "linux";
  }

  function getCardShots(app, platformOverride) {
    const plat = platformOverride || getCardShotPlatform(app);
    if (plat === "windows" && hasWindowsShots(app)) {
      return app.windowsScreenshots;
    }
    return (app && app.screenshots) || [];
  }

  function updateHeroShowcase() {
    const heroBtn = document.getElementById("hero-showcase");
    if (!heroBtn) return;
    const siteCfg = window.MAPRISMA_SITE || {};
    const img = heroBtn.querySelector("img");
    const cap = heroBtn.querySelector("[data-i18n='heroCaptionText']");
    const useWin = state.os === "windows" && Boolean(siteCfg.heroScreenshotWindows);
    if (img) {
      img.src = useWin
        ? siteCfg.heroScreenshotWindows
        : siteCfg.heroScreenshot || "assets/screenshots/ai-monitor-history.webp";
    }
    if (cap) {
      if (useWin) {
        cap.textContent =
          state.lang === "de" && siteCfg.heroCaptionTextWindows_de
            ? siteCfg.heroCaptionTextWindows_de
            : siteCfg.heroCaptionTextWindows || t("heroCaptionTextWindows");
      } else {
        cap.textContent = t("heroCaptionText");
      }
    }
  }

  function matchesOsFilter(app, osMode) {
    const desktops = app.desktops || [];
    if (osMode === "windows") return desktops.includes("Windows");
    if (osMode === "linux") return desktops.some((d) => d !== "Windows");
    return true;
  }

  function updateCategoryCounts() {
    const osApps = apps.filter((app) => matchesOsFilter(app, state.os));
    const counts = { all: osApps.length };
    osApps.forEach((app) => {
      if (app.category) counts[app.category] = (counts[app.category] || 0) + 1;
    });
    document.querySelectorAll("[data-count-for]").forEach((el) => {
      const cat = el.dataset.countFor;
      el.textContent = String(counts[cat] || 0);
    });
  }

  function setGlobalOs(nextOs, options) {
    const opts = options || {};
    const normalized = nextOs === "windows" || nextOs === "linux" ? nextOs : "all";
    state.os = normalized;
    state.cardPlatform = {};
    state.cardSlide = {};

    osButtons.forEach((btn) => {
      const on = btn.dataset.os === normalized;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });

    if (!opts.keepDesktop) {
      if (normalized === "windows") {
        state.desktop = "Windows";
      } else if (normalized === "linux") {
        if (state.desktop === "Windows") state.desktop = "all";
      } else {
        state.desktop = "all";
      }
      if (desktopSelect) desktopSelect.value = state.desktop;
    }

    updateHeroShowcase();
    updateCategoryCounts();
    renderCards();
    if (lightboxEl && lightboxEl.classList.contains("open")) {
      const lbApp = apps.find((a) => a.id === state.lightbox.appId);
      if (lbApp) {
        state.lightbox.platform = getCardShotPlatform(lbApp);
        state.lightbox.index = 0;
        syncLightbox();
      }
    }
  }

  function resetAllFilters() {
    state.os = "all";
    state.category = "all";
    state.desktop = "all";
    state.query = "";
    state.cardPlatform = {};
    state.cardSlide = {};
    if (searchInput) searchInput.value = "";
    if (desktopSelect) desktopSelect.value = "all";
    osButtons.forEach((btn) => {
      const on = btn.dataset.os === "all";
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    setCategoryActive("all");
    updateHeroShowcase();
    updateCategoryCounts();
    renderCards();
  }

  function setCategoryActive(cat) {
    state.category = cat;
    filterChips.forEach((c) => {
      const on = c.dataset.category === cat;
      c.classList.toggle("active", on);
      c.setAttribute("aria-selected", on ? "true" : "false");
    });
  }

  function getFilteredApps() {
    const q = state.query.trim().toLowerCase();
    return apps.filter((app) => {
      if (!matchesOsFilter(app, state.os)) {
        return false;
      }
      if (state.category !== "all" && app.category !== state.category) {
        return false;
      }
      if (state.desktop !== "all" && !app.desktops.includes(state.desktop)) {
        return false;
      }
      if (q) {
        const hay = [
          app.name,
          app.tagline,
          app.tagline_de,
          app.description,
          app.description_de,
          app.tech,
          app.categoryLabel,
          app.categoryLabel_de,
          ...(app.desktops || []),
          ...(app.highlights || []),
          ...(app.highlights_de || [])
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }

  let revealObserver = null;
  const reducedMotionQuery =
    typeof window.matchMedia === "function" ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;

  function observeCardReveals() {
    if (!gridEl) return;
    const motion = document.documentElement.getAttribute("data-motion") || "subtle";
    const reduced = Boolean(reducedMotionQuery && reducedMotionQuery.matches);
    const cards = gridEl.querySelectorAll(".app-card");
    if (revealObserver) {
      revealObserver.disconnect();
      revealObserver = null;
    }
    if (motion === "off" || reduced || typeof IntersectionObserver !== "function") {
      document.documentElement.classList.remove("motion-ready");
      cards.forEach((c) => c.classList.add("is-revealed"));
      return;
    }
    document.documentElement.classList.add("motion-ready");
    const viewH = window.innerHeight || document.documentElement.clientHeight || 900;
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            if (revealObserver) revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
    );
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      if (rect.top < viewH * 0.96) {
        card.classList.add("is-revealed");
      } else {
        revealObserver.observe(card);
      }
    });
  }

  if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === "function") {
    reducedMotionQuery.addEventListener("change", observeCardReveals);
  }

  function resolvePreferredPlatform(app) {
    const win = app && getWindowsInfo(app.id);
    if (!win || state.os === "linux") return "linux";
    if (state.os === "windows") return "windows";
    const cardPlat = state.cardPlatform[app.id];
    if (cardPlat === "windows" || cardPlat === "linux") return cardPlat;
    return state.desktop === "Windows" || isWindowsVisitor ? "windows" : "linux";
  }

  function renderCards() {
    if (!gridEl) return;
    const filtered = getFilteredApps();
    const hasActiveFilter =
      state.os !== "all" || state.category !== "all" || state.desktop !== "all" || state.query.trim() !== "";
    if (toolbarResetBtn) {
      toolbarResetBtn.hidden = !hasActiveFilter;
    }
    if (countEl) {
      countEl.textContent =
        filtered.length === apps.length && state.os === "all"
          ? t("showingAll").replace("{total}", apps.length)
          : t("showingFiltered")
              .replace("{count}", filtered.length)
              .replace("{total}", apps.length);
    }

    if (filtered.length === 0) {
      gridEl.innerHTML = `
        <div class="empty-state">
          <p>${escapeHtml(t("emptyState"))}</p>
          <button class="btn btn-secondary" id="reset-filters-btn" type="button">${escapeHtml(t("resetFilters"))}</button>
        </div>
      `;
      const resetBtn = document.getElementById("reset-filters-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", resetAllFilters);
      }
      return;
    }

    gridEl.innerHTML = filtered
      .map((app, cardIdx) => {
        const dualShots = hasWindowsShots(app);
        const shotPlat = getCardShotPlatform(app);
        const shots = getCardShots(app, shotPlat);
        const idx = Math.min(state.cardSlide[app.id] || 0, Math.max(0, shots.length - 1));
        const activeShot = shots[idx] || { src: "", caption: app.name };
        const multi = shots.length > 1;
        const ver = getEffectiveVersion(app);
        const stars = getEffectiveStars(app);
        const relUrl = getEffectiveReleasesUrl(app);
        const winInfo = getWindowsInfo(app.id);
        const winRelUrl = winInfo ? relUrl || winInfo.releases : null;
        const preferWin = resolvePreferredPlatform(app) === "windows";
        const directLinux = pickBestAsset(app, "linux");
        const directWin = winInfo ? pickBestAsset(app, "windows") : null;
        const primaryAsset = preferWin ? directWin : directLinux;
        const primarySize = primaryAsset ? formatBytes(primaryAsset.size) : "";
        const primaryLabel =
          preferWin && directWin
            ? `${t("directDownloadWinBtn")}${primarySize ? ` (${primarySize})` : ""}`
            : primaryAsset
              ? `${t("directDownloadBtn")} ${/\.appimage$/i.test(primaryAsset.name) ? "AppImage" : "Archive"}${primarySize ? ` (${primarySize})` : ""}`
              : "";
        const highlights = appText(app, "highlights") || [];

        return `
        <article class="app-card" data-app-id="${escapeHtml(app.id)}"${app.featured ? ' data-featured="true"' : ""} data-category="${escapeHtml(app.category || "")}" style="--card-idx: ${cardIdx}">
          <div class="card-media">
            <img
              src="${escapeHtml(activeShot.src)}"
              alt="${escapeHtml(shotCaption(activeShot, app))}"
              loading="lazy"
              data-action="open-lightbox"
              data-app-id="${escapeHtml(app.id)}"
            />
            <div class="media-badge-top">
              ${
                multi
                  ? `<span class="shot-counter">${idx + 1} / ${shots.length}</span>`
                  : `<span></span>`
              }
              <div class="media-badge-actions">
                ${
                  dualShots
                    ? `<div class="media-platform-switch" role="group" aria-label="Screenshot platform">
                        <button type="button" class="media-plat-btn${shotPlat === "linux" ? " active" : ""}" data-action="card-platform" data-app-id="${escapeHtml(app.id)}" data-platform="linux" aria-pressed="${shotPlat === "linux" ? "true" : "false"}">${escapeHtml(t("shotSwitchLinux"))}</button>
                        <button type="button" class="media-plat-btn${shotPlat === "windows" ? " active" : ""}" data-action="card-platform" data-app-id="${escapeHtml(app.id)}" data-platform="windows" aria-pressed="${shotPlat === "windows" ? "true" : "false"}">${escapeHtml(t("shotSwitchWindows"))}</button>
                      </div>`
                    : ""
                }
                <button
                  type="button"
                  class="zoom-pill"
                  data-action="open-lightbox"
                  data-app-id="${escapeHtml(app.id)}"
                >${escapeHtml(t("enlargeBtn"))}</button>
              </div>
            </div>
            ${
              multi
                ? `
              <button type="button" class="media-nav prev" data-action="slide-prev" data-app-id="${escapeHtml(app.id)}" aria-label="Previous screenshot">‹</button>
              <button type="button" class="media-nav next" data-action="slide-next" data-app-id="${escapeHtml(app.id)}" aria-label="Next screenshot">›</button>
              <div class="media-dots">
                ${shots
                  .map(
                    (_, i) =>
                      `<button type="button" class="media-dot ${
                        i === idx ? "active" : ""
                      }" data-action="slide-goto" data-app-id="${escapeHtml(
                        app.id
                      )}" data-index="${i}" aria-label="Screenshot ${i + 1}"></button>`
                  )
                  .join("")}
              </div>
            `
                : ""
            }
          </div>

          <div class="card-body">
            <div class="card-header">
              <img class="card-icon" src="${escapeHtml(app.icon)}" alt="${escapeHtml(app.name)} icon" loading="lazy" />
              <div class="card-title-wrap">
                <div class="card-title-row">
                  <h3 class="card-title">${escapeHtml(app.name)}</h3>
                  <div class="card-badges">
                    ${app.featured ? `<span class="featured-pill">${escapeHtml(t("featuredBadge"))}</span>` : ""}
                    ${ver ? `<span class="version-pill">${escapeHtml(ver)}</span>` : ""}
                    ${stars !== null && stars > 0 ? `<span class="star-pill">★ ${stars}</span>` : ""}
                    <span class="category-tag">${escapeHtml(appText(app, "categoryLabel"))}</span>
                  </div>
                </div>
                <p class="card-tagline">${escapeHtml(appText(app, "tagline"))}</p>
              </div>
            </div>

            <p class="card-desc">${escapeHtml(appText(app, "description"))}</p>

            <ul class="card-highlights">
              ${highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>

            <div class="card-meta-pills">
              ${(app.desktops || [])
                .map((d) => `<span class="desktop-pill${d === "Windows" ? " windows-pill" : ""}">${escapeHtml(d)}</span>`)
                .join("")}
              <span class="tech-pill">${escapeHtml(app.tech)}</span>
            </div>

            <div class="card-actions">
              ${
                primaryAsset
                  ? `<a
                      class="btn btn-primary"
                      href="${escapeHtml(primaryAsset.url)}"
                      download
                      data-action="track-download"
                      data-app-id="${escapeHtml(app.id)}"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                      ${escapeHtml(primaryLabel)}
                    </a>
                    <button
                      type="button"
                      class="btn btn-secondary"
                      data-action="open-install"
                      data-app-id="${escapeHtml(app.id)}"
                    >${escapeHtml(t("installGuideBtn"))}</button>`
                  : `<button
                      type="button"
                      class="btn btn-primary"
                      data-action="open-install"
                      data-app-id="${escapeHtml(app.id)}"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                      ${escapeHtml(t("downloadInstallBtn"))}
                    </button>`
              }
              ${
                relUrl && !primaryAsset
                  ? `<a class="btn btn-secondary" href="${escapeHtml(relUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("releasesBtn"))} ↗</a>`
                  : ""
              }
              ${
                winRelUrl && !(preferWin && directWin)
                  ? `<a class="btn btn-secondary btn-windows" href="${escapeHtml(directWin ? directWin.url : winRelUrl)}" ${directWin ? "download" : 'target="_blank" rel="noopener noreferrer"'}>${escapeHtml(t("windowsBtn"))}${directWin ? " ↓" : " ↗"}</a>`
                  : ""
              }
              <a
                class="btn btn-secondary"
                href="${escapeHtml(app.github)}"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.38-3.88-1.38-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.26 5.68.42.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>
                ${escapeHtml(t("githubBtn"))}
              </a>
            </div>
          </div>
        </article>
      `;
      })
      .join("");
    observeCardReveals();
  }

  function updateCardSlide(appId, nextIdx) {
    const app = apps.find((a) => a.id === appId);
    const shots = getCardShots(app);
    if (!app || shots.length < 2) return;
    const total = shots.length;
    const normalized = ((nextIdx % total) + total) % total;
    state.cardSlide[appId] = normalized;

    const card = gridEl.querySelector(`.app-card[data-app-id="${CSS.escape(appId)}"]`);
    if (!card) return;
    const img = card.querySelector(".card-media img");
    const counter = card.querySelector(".shot-counter");
    const dots = card.querySelectorAll(".media-dot");
    const shot = shots[normalized];

    if (img && shot) {
      img.src = shot.src;
      img.alt = shotCaption(shot, app);
    }
    if (counter) {
      counter.textContent = `${normalized + 1} / ${total}`;
    }
    dots.forEach((d, i) => d.classList.toggle("active", i === normalized));
  }

  // Apply repository metadata map from server-side cache or fallback sync
  function applyRepoMetaMap(reposMap) {
    if (!reposMap || typeof reposMap !== "object") return;
    Object.keys(reposMap).forEach((slug) => {
      const entry = reposMap[slug];
      if (entry && typeof entry === "object") {
        state.ghMeta[slug] = Object.assign({}, state.ghMeta[slug], entry);
      }
    });
    try {
      sessionStorage.setItem("maprisma-gh-meta", JSON.stringify(state.ghMeta));
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  // Automatic GDPR-clean server-side sync (via Netcup PHP endpoint `api/releases.php`)
  async function autoSyncServerReleases() {
    try {
      const res = await fetch("api/releases.php", {
        headers: { Accept: "application/json" }
      });
      const contentType = (res.headers.get("content-type") || "").toLowerCase();
      if (!contentType.includes("application/json")) {
        return; // Local static preview (e.g., python3 -m http.server) — keep bundled versions silently
      }
      const payload = await res.json();
      if (res.ok && payload && payload.ok && payload.repos) {
        applyRepoMetaMap(payload.repos);
        state.syncState = "done";
        updateSyncButtonLabel();
        renderCards();
        if (lightboxEl && lightboxEl.classList.contains("open")) {
          syncLightbox();
        }
      }
    } catch (_) {
      // Keep bundled versions silently on offline / local preview
    }
  }

  // Manual refresh button: uses Netcup server-side proxy first (zero browser calls to GitHub),
  // falling back to direct GitHub API only in local static dev mode without PHP.
  async function syncGithubReleases() {
    if (state.syncState === "loading") return;
    state.syncState = "loading";
    updateSyncButtonLabel();

    try {
      // 1. Try same-origin Netcup PHP cache endpoint first
      try {
        const srvResp = await fetch("api/releases.php?refresh=1", {
          headers: { Accept: "application/json" }
        });
        const srvType = (srvResp.headers.get("content-type") || "").toLowerCase();
        if (srvType.includes("application/json")) {
          const payload = await srvResp.json();
          if (srvResp.ok && payload && payload.ok && payload.repos) {
            applyRepoMetaMap(payload.repos);
            state.syncState = "done";
            updateSyncButtonLabel();
            renderCards();
            return;
          }
          if (payload && payload.rateLimited) {
            state.syncState = "ratelimit";
            updateSyncButtonLabel();
            return;
          }
        }
      } catch (_) {
        // Fall through to direct GitHub API fallback for local static dev preview
      }

      // 2. Fallback strictly for local non-PHP preview (`python3 -m http.server`), never on live domains (GDPR)
      const isLocalPreviewHost = location.protocol === "file:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
      if (!isLocalPreviewHost) {
        state.syncState = "idle";
        updateSyncButtonLabel();
        return;
      }
      const orgResp = await fetch("https://api.github.com/orgs/maprisma/repos?per_page=100", {
        headers: { Accept: "application/vnd.github+json" }
      });

      if (orgResp.status === 403 || orgResp.status === 429) {
        state.syncState = "ratelimit";
        updateSyncButtonLabel();
        return;
      }

      if (orgResp.ok) {
        const repos = await orgResp.json();
        if (Array.isArray(repos)) {
          repos.forEach((r) => {
            const slug = r.full_name;
            state.ghMeta[slug] = Object.assign({}, state.ghMeta[slug], {
              stars: r.stargazers_count || 0
            });
          });
        }
      }

      const releaseTargets = apps.filter((a) => a.repoSlug && a.releases);
      await Promise.all(
        releaseTargets.map(async (app) => {
          try {
            const res = await fetch(`https://api.github.com/repos/${app.repoSlug}/releases/latest`, {
              headers: { Accept: "application/vnd.github+json" }
            });
            if (res.ok) {
              const rel = await res.json();
              if (rel && rel.tag_name) {
                state.ghMeta[app.repoSlug] = Object.assign({}, state.ghMeta[app.repoSlug], {
                  version: rel.tag_name.startsWith("v") ? rel.tag_name : `v${rel.tag_name}`,
                  releaseUrl: rel.html_url || app.releases
                });
              }
            }
          } catch (_) {
            // Keep bundled version on individual network failure
          }
        })
      );

      sessionStorage.setItem("maprisma-gh-meta", JSON.stringify(state.ghMeta));
      state.syncState = "done";
      updateSyncButtonLabel();
      renderCards();
    } catch (_) {
      state.syncState = "ratelimit";
      updateSyncButtonLabel();
    }
  }

  // Lightbox logic
  function openLightbox(appId, index, platformOverride) {
    const app = apps.find((a) => a.id === appId);
    if (!app) return;
    const plat =
      platformOverride === "windows" || platformOverride === "linux"
        ? platformOverride
        : getCardShotPlatform(app);
    const shots = getCardShots(app, plat);
    if (!shots.length) return;
    state.lightbox.appId = appId;
    state.lightbox.platform = plat;
    state.lightbox.index = typeof index === "number" ? index : state.cardSlide[appId] || 0;
    syncLightbox();
    lightboxEl.classList.add("open");
    lightboxEl.setAttribute("aria-hidden", "false");
  }

  function openHeroLightbox() {
    const siteCfg = window.MAPRISMA_SITE || {};
    const heroId = siteCfg.heroAppId || "maprisma";
    const heroApp = apps.find((a) => a.id === heroId);
    if (!heroApp) return;
    const useWin = state.os === "windows" && Boolean(siteCfg.heroScreenshotWindows) && hasWindowsShots(heroApp);
    const plat = useWin ? "windows" : "linux";
    const targetSrc = useWin ? siteCfg.heroScreenshotWindows : siteCfg.heroScreenshot;
    const shots = getCardShots(heroApp, plat);
    const idx = targetSrc ? Math.max(0, shots.findIndex((s) => s && s.src === targetSrc)) : 0;
    openLightbox(heroId, idx, plat);
  }

  function syncLightbox() {
    const app = apps.find((a) => a.id === state.lightbox.appId);
    if (!app) return;
    const dual = hasWindowsShots(app);
    const plat = dual && state.lightbox.platform === "windows" ? "windows" : "linux";
    state.lightbox.platform = plat;
    if (lbPlatformTabs) {
      lbPlatformTabs.style.display = dual ? "inline-flex" : "none";
      lbPlatformButtons.forEach((btn) => {
        const active = btn.dataset.lbPlatform === plat;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });
    }
    const shots = getCardShots(app, plat);
    const idx = ((state.lightbox.index % shots.length) + shots.length) % shots.length;
    state.lightbox.index = idx;
    const shot = shots[idx];

    const platSuffix = dual && plat === "windows" ? " · Windows" : "";
    lbTitle.textContent = `${app.name}${platSuffix} ${getEffectiveVersion(app)}`.trim();
    lbImg.src = shot.src;
    lbImg.alt = shotCaption(shot, app);
    lbCaption.textContent = shotCaption(shot, app);
    lbCounter.textContent = shots.length > 1 ? `${idx + 1} / ${shots.length}` : "";
    lbPrev.style.display = shots.length > 1 ? "flex" : "none";
    lbNext.style.display = shots.length > 1 ? "flex" : "none";
  }

  function closeModals() {
    if (lightboxEl) {
      lightboxEl.classList.remove("open");
      lightboxEl.setAttribute("aria-hidden", "true");
    }
    if (installModalEl) {
      installModalEl.classList.remove("open");
      installModalEl.setAttribute("aria-hidden", "true");
    }
  }

  // Privacy-friendly counter on our own server (no cookies, no storage, no third parties)
  function track(payload) {
    if (!/^(www\.)?maprisma\.(com|de)$/.test(location.hostname)) return;
    try {
      fetch("api/track.php", {
        method: "POST",
        keepalive: true,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }).catch(() => {});
    } catch (_) {
      // Counting must never break the page
    }
  }

  function renderInstallModalContent() {
    const app = apps.find((a) => a.id === installModalState.appId);
    if (!app) return;
    const win = getWindowsInfo(app.id);
    const useWindows = Boolean(win && installModalState.platform === "windows");
    const activePlatform = useWindows ? "windows" : "linux";

    if (imPlatformTabs) {
      imPlatformTabs.style.display = win ? "inline-flex" : "none";
      imPlatformButtons.forEach((btn) => {
        const p = btn.dataset.platform;
        if (p === "windows") btn.style.display = win ? "inline-flex" : "none";
        const active = p === activePlatform;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });
    }

    const ver = getEffectiveVersion(app);
    const relUrl = getEffectiveReleasesUrl(app) || (useWindows ? win.releases : null);
    const githubUrl = useWindows ? win.github : app.github;
    const installCmd = useWindows ? win.installCmd : app.installCmd;
    const platformSuffix = useWindows ? " · Windows" : "";
    const directAsset = pickBestAsset(app, activePlatform);

    imTitle.textContent = `${t("modalInstallPrefix")} ${app.name}${platformSuffix} ${ver ? `(${ver})` : ""}`.trim();
    imDesc.textContent = appText(app, "tagline");
    imCode.textContent = installCmd;
    imCopyBtn.textContent = t("copyBtn");
    imGithubBtn.href = githubUrl;
    imGithubBtn.textContent = t("modalOpenRepo");

    if (imDirectBox && imDirectName && imDirectSub && imDirectBtn && imDirectLabel) {
      if (directAsset) {
        const sz = formatBytes(directAsset.size);
        imDirectName.textContent = directAsset.name;
        imDirectSub.textContent = `${sz ? `${sz} · ` : ""}${t("sha256Verified")}`;
        imDirectBtn.href = directAsset.url;
        imDirectLabel.textContent = useWindows ? t("directDownloadWinBtn") : t("directDownloadBtn");
        imDirectBox.hidden = false;
      } else {
        imDirectBox.hidden = true;
      }
    }

    if (relUrl) {
      imReleaseBtn.href = relUrl;
      imReleaseBtn.textContent = useWindows ? t("modalDownloadWindowsRelease") : t("modalDownloadRelease");
      imReleaseBtn.style.display = "inline-flex";
    } else {
      imReleaseBtn.style.display = "none";
    }
  }

  function openInstallModal(appId) {
    const app = apps.find((a) => a.id === appId);
    if (!app) return;
    installModalState.appId = appId;
    installModalState.platform = resolvePreferredPlatform(app);
    renderInstallModalContent();
    installModalEl.classList.add("open");
    installModalEl.setAttribute("aria-hidden", "false");
  }

  async function copyText(text, btn) {
    try {
      await navigator.clipboard.writeText(text);
      const orig = btn.textContent;
      btn.textContent = t("copiedBtn");
      setTimeout(() => {
        btn.textContent = orig;
      }, 1700);
    } catch (_) {
      // Clipboard fallback
    }
  }

  // Event listeners
  if (gridEl) {
    gridEl.addEventListener("click", (e) => {
      const target = e.target.closest("[data-action]");
      if (!target) return;
      const action = target.dataset.action;
      const appId = target.dataset.appId;

      if (action === "slide-prev") {
        updateCardSlide(appId, (state.cardSlide[appId] || 0) - 1);
      } else if (action === "slide-next") {
        updateCardSlide(appId, (state.cardSlide[appId] || 0) + 1);
      } else if (action === "slide-goto") {
        updateCardSlide(appId, Number(target.dataset.index || 0));
      } else if (action === "card-platform") {
        const nextPlat = target.dataset.platform === "windows" ? "windows" : "linux";
        state.cardPlatform[appId] = nextPlat;
        state.cardSlide[appId] = 0;
        renderCards();
        const focused = gridEl.querySelector(
          `.app-card[data-app-id="${CSS.escape(appId)}"] [data-action="card-platform"][data-platform="${nextPlat}"]`
        );
        if (focused) focused.focus();
      } else if (action === "open-lightbox") {
        openLightbox(appId);
      } else if (action === "open-install") {
        openInstallModal(appId);
        track({ e: "install", app: appId, lang: state.lang });
      } else if (action === "track-download") {
        track({ e: "install", app: appId, lang: state.lang });
      }
    });
  }

  const heroShowcase = document.getElementById("hero-showcase");
  if (heroShowcase) {
    heroShowcase.addEventListener("click", openHeroLightbox);
  }

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      setCategoryActive(chip.dataset.category);
      renderCards();
    });
  });

  navCatLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const cat = link.dataset.navCat;
      if (cat) {
        setCategoryActive(cat);
        renderCards();
      }
    });
  });

  if (toolbarResetBtn) {
    toolbarResetBtn.addEventListener("click", resetAllFilters);
  }

  if (desktopSelect) {
    desktopSelect.addEventListener("change", () => {
      const val = desktopSelect.value;
      state.desktop = val;
      if (val === "Windows") {
        setGlobalOs("windows", { keepDesktop: true });
      } else if (val === "all") {
        setGlobalOs("all", { keepDesktop: true });
      } else {
        setGlobalOs("linux", { keepDesktop: true });
      }
    });
  }

  osButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setGlobalOs(btn.dataset.os);
    });
  });

  lbPlatformButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lightbox.platform = btn.dataset.lbPlatform === "windows" ? "windows" : "linux";
      state.lightbox.index = 0;
      syncLightbox();
    });
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        e.stopPropagation();
        const next = state.lightbox.platform === "windows" ? "linux" : "windows";
        state.lightbox.platform = next;
        state.lightbox.index = 0;
        syncLightbox();
        const nextBtn = lbPlatformTabs && lbPlatformTabs.querySelector(`[data-lb-platform="${next}"]`);
        if (nextBtn) nextBtn.focus();
      }
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      state.query = searchInput.value;
      renderCards();
    });
  }

  viewButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cols = Number(btn.dataset.cols);
      state.cols = cols;
      gridEl.classList.toggle("cols-3", cols === 3);
      viewButtons.forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.lang;
      localStorage.setItem("maprisma-site-lang", state.lang);
      applyStaticTranslations();
      updateHeroShowcase();
      renderCards();
      if (lightboxEl && lightboxEl.classList.contains("open")) {
        syncLightbox();
      }
      if (installModalEl && installModalEl.classList.contains("open")) {
        renderInstallModalContent();
      }
    });
  });

  if (syncBtn) {
    syncBtn.addEventListener("click", syncGithubReleases);
  }

  if (lbPrev && lbNext) {
    lbPrev.addEventListener("click", () => {
      state.lightbox.index -= 1;
      syncLightbox();
    });
    lbNext.addEventListener("click", () => {
      state.lightbox.index += 1;
      syncLightbox();
    });
  }

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeModals);
  });

  [lightboxEl, installModalEl].filter(Boolean).forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModals();
    });
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      if (searchInput) {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
      }
      return;
    }
    if (e.key === "Escape") {
      closeModals();
    } else if (lightboxEl && lightboxEl.classList.contains("open")) {
      if (e.key === "ArrowLeft") {
        state.lightbox.index -= 1;
        syncLightbox();
      } else if (e.key === "ArrowRight") {
        state.lightbox.index += 1;
        syncLightbox();
      }
    }
  });

  if (imCopyBtn) {
    imCopyBtn.addEventListener("click", () => {
      copyText(imCode.textContent, imCopyBtn);
    });
  }

  imPlatformButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      installModalState.platform = btn.dataset.platform === "windows" ? "windows" : "linux";
      renderInstallModalContent();
    });
  });

  document.querySelectorAll("[data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pre = document.getElementById(btn.dataset.copyTarget);
      if (pre) copyText(pre.textContent, btn);
    });
  });

  // Theme switcher
  const THEMES = {
    dark: { mode: "dark", color: "#0a0e17" },
    light: { mode: "light", color: "#f4f7fb" },
    "tokyo-night": { mode: "dark", color: "#13141c" },
    catppuccin: { mode: "dark", color: "#161622" },
    nord: { mode: "dark", color: "#222730" },
    gruvbox: { mode: "dark", color: "#1e1e1e" },
    "flexoki-light": { mode: "light", color: "#f2efe4" }
  };

  function getSavedTheme() {
    try {
      const raw = localStorage.getItem("maprisma-site-theme");
      if (raw && Object.prototype.hasOwnProperty.call(THEMES, raw)) {
        return raw;
      }
    } catch (_) {
      // Ignore storage access errors
    }
    return "dark";
  }

  function applyTheme(slug, persist) {
    const valid = Object.prototype.hasOwnProperty.call(THEMES, slug) ? slug : "dark";
    const info = THEMES[valid];
    if (valid === "dark") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", valid);
    }
    document.documentElement.setAttribute("data-mode", info.mode);

    const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
    if (colorSchemeMeta) colorSchemeMeta.setAttribute("content", info.mode);
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) themeColorMeta.setAttribute("content", info.color);

    if (themeSelect && themeSelect.value !== valid) {
      themeSelect.value = valid;
    }
    if (persist) {
      try {
        localStorage.setItem("maprisma-site-theme", valid);
      } catch (_) {
        // Ignore storage quota or privacy mode errors
      }
    }
  }

  applyTheme(getSavedTheme(), false);

  // Corners: rounded (default) or square, remembered like the theme
  function applyCorners(value, persist) {
    const corners = value === "square" ? "square" : "round";
    if (corners === "square") {
      document.documentElement.setAttribute("data-corners", "square");
    } else {
      document.documentElement.removeAttribute("data-corners");
    }
    cornerButtons.forEach((btn) => {
      const on = btn.dataset.corners === corners;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (persist) {
      try {
        localStorage.setItem("maprisma-site-corners", corners);
      } catch (_) {
        // Ignore storage quota or privacy mode errors
      }
    }
  }

  let savedCorners = "round";
  try {
    savedCorners = localStorage.getItem("maprisma-site-corners") || "round";
  } catch (_) {
    // Ignore storage access errors
  }
  applyCorners(savedCorners, false);
  cornerButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyCorners(btn.dataset.corners, true));
  });
  if (themeSelect) {
    themeSelect.addEventListener("change", () => {
      applyTheme(themeSelect.value, true);
    });
  }

  updateCategoryCounts();
  if (gridEl) gridEl.classList.toggle("cols-3", state.cols === 3); viewButtons.forEach((b) => b.classList.toggle("active", Number(b.dataset.cols) === state.cols)); // init-cols
  applyStaticTranslations();
  renderCards();
  autoSyncServerReleases();
  track({ e: "visit" });
})();
