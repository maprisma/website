// Apply the catalog language before downloads.js requests the release links.
(() => {
  const page = document.documentElement;
  const query = new URLSearchParams(location.search);
  let saved;
  try { saved = localStorage.getItem("maprisma-site-lang"); } catch {}
  const lang = query.get("lang") || saved || navigator.language;
  const de = /^de(?:-|$)/i.test(lang);
  const box = document.querySelector(".app-detail-actions");
  const switcher = document.createElement("a");
  switcher.className = "app-detail-btn";
  switcher.lang = switcher.hreflang = de ? "en" : "de";
  switcher.href = "?lang=" + switcher.lang;
  switcher.textContent = de ? "English" : "Deutsch";
  switcher.addEventListener("click", () => {
    try { localStorage.setItem("maprisma-site-lang", switcher.lang); } catch {}
  });
  box.append(switcher);

  for (const img of document.querySelectorAll(".app-detail-shot img")) {
    const link = document.createElement("a");
    link.href = img.src;
    img.replaceWith(link);
    link.append(img);
  }
  if (!de) return;

  const copy = JSON.parse(document.getElementById("product-de").textContent);
  page.lang = "de";
  document.title = "Maprisma — " + copy.tagline;
  const set = (selector, text) => {
    const el = document.querySelector(selector);
    if (el && text) el.textContent = text;
  };
  set(".brand-badge", "Open Source · Windows und Linux");
  set(".nav-links a[href$='#apps']", "← Alle Maprisma-Apps");
  set(".nav-links a[href$='#install']", "Installation");
  set(".app-detail-tagline", copy.tagline);
  set(".app-detail-actions a:first-child", "Alle Versionen ↗");
  set(".app-detail-actions a:nth-child(2)", "Quellcode auf GitHub ↗");
  set(".app-detail-actions a[href$='#apps']", "Alle Apps ansehen");
  set(".app-detail-card h2", "Überblick");
  set(".app-detail-card p", copy.description);
  const list = document.querySelector(".app-detail-card ul");
  if (list && copy.highlights.length) {
    list.replaceChildren(...copy.highlights.map(text => {
      const item = document.createElement("li");
      item.textContent = text;
      return item;
    }));
  }
  set(".app-detail-card + .app-detail-card h2", "Installation unter Linux");
  const code = document.querySelector(".app-detail-code code");
  if (code) code.textContent = code.textContent.replace(/^# Linux x86_64 .*/, "# Linux x86_64 · Lade zuerst das Archiv und die zugehörige .sha256-Datei herunter");
  document.querySelectorAll(".app-detail-shot").forEach((shot, i) => {
    const caption = copy.captions[i];
    if (!caption) return;
    shot.querySelector("img").alt = caption;
    shot.querySelector("figcaption").textContent = caption;
  });
  set(".app-detail-related strong", "Weitere Maprisma-Apps ·");
  set(".footer-inner > div:first-child", "Maprisma — Open-Source-Apps für Windows und Linux (MIT)");
  set(".footer-links a:first-child", "Startseite");
  set(".footer-links a[href$='#impressum']", "Impressum");
  set(".footer-links a[href$='#privacy']", "Datenschutz");
})();
