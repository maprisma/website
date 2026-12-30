// Shared by the catalog, installation dialog and generated product pages.
(() => {
  const box = document.querySelector("[data-downloads]");
  function pick(live, platform) {
    const assets = live && Array.isArray(live.assets) ? live.assets : [];
    if (!assets.length) return null;
    const usable = assets.filter((a) => a && a.name && a.url && !/\.(sha256|sig|asc|zsync)$/i.test(a.name));
    if (platform === "windows") {
      return (
        usable.find((a) => /setup-windows-x64\.exe$/i.test(a.name)) ||
        usable.find((a) => /win/i.test(a.name) && /\.(exe|msi)$/i.test(a.name)) ||
        usable.find((a) => /win/i.test(a.name) && /\.zip$/i.test(a.name)) ||
        null
      );
    }
    const linuxAssets = usable.filter((a) => !/win|macos|darwin/i.test(a.name));
    return (
      linuxAssets.find((a) => /\.appimage$/i.test(a.name)) ||
      linuxAssets.find((a) => /\.tar\.gz$/i.test(a.name)) ||
      null
    );
  }

  function render(repos) {
    if (!box?.dataset.repo || !box.querySelector("a")) return;
    const repo = box.dataset.repo;
    const live = repos[repo.replace("https://github.com/", "")];
    const de = document.documentElement.lang === "de";
    box.querySelectorAll(".download").forEach(link => link.remove());
    const fallback = box.querySelector("a");
    for (const os of ["windows", "linux"]) {
      const asset = pick(live, os);
      if (!asset || !asset.url.startsWith(repo + "/releases/download/")) continue;
      const link = document.createElement("a");
      link.className = "download app-detail-btn primary";
      link.href = asset.url;
      const platform = os === "windows" ? "Windows x64" : "Linux";
      const tag = asset.tag || live.version || "";
      link.textContent = (de ? "Download für " : "Download for ") + platform + (tag ? " · " + tag : "");
      link.title = asset.name + (asset.size ? " (" + (asset.size / 1048576).toFixed(1) + " MB)" : "");
      link.addEventListener("click", () => count("install"));
      box.insertBefore(link, fallback);
    }
    fallback.classList.toggle("primary", !box.querySelector(".download"));
  }

  function count(e) {
    if (!/^(www\.)?maprisma\.(com|de)$/.test(location.hostname)) return;
    fetch("/api/track.php", {
      method: "POST", keepalive: true, headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ e, app: box.dataset.downloads, lang: document.documentElement.lang })
    }).catch(() => {});
  }

  window.maprismaDownloads = { pick, render };
  if (box?.classList.contains("app-detail-actions")) {
    count("product");
    fetch("/api/releases.php").then(response => response.json())
      .then(data => { if (data.ok && data.repos) render(data.repos); })
      .catch(() => {}); // The static releases link always remains available.
  }
})();
