(() => {
  const { mods, chapters, keybinds, downloadUrl } = window.PACK_DATA;

  const modsGrid = document.getElementById("modsGrid");
  const modsCount = document.getElementById("modsCount");
  const emptyState = document.getElementById("emptyState");
  const searchInput = document.getElementById("searchInput");
  const filtersEl = document.getElementById("categoryFilters");
  const chaptersGrid = document.getElementById("chaptersGrid");
  const keysList = document.getElementById("keysList");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");

  let activeCat = "all";
  let searchQuery = "";
  const expandedSlugs = new Set();

  modsCount.textContent = mods.length;

  function switchTab(tabName) {
    document.querySelectorAll(".tab").forEach((b) => {
      const on = b.dataset.tab === tabName;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    document.querySelectorAll(".panel").forEach((p) => {
      p.classList.toggle("active", p.id === `panel-${tabName}`);
    });
  }

  function renderMods() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = mods.filter((m) => {
      if (activeCat !== "all" && m.category !== activeCat) return false;
      if (!q) return true;
      const hay = `${m.name} ${m.tag} ${m.short} ${m.details} ${(m.tips || []).join(" ")}`.toLowerCase();
      return hay.includes(q);
    });

    modsGrid.innerHTML = "";
    emptyState.classList.toggle("hidden", filtered.length > 0);

    filtered.forEach((m) => {
      const card = document.createElement("article");
      card.className = "mod-card" + (expandedSlugs.has(m.slug) ? " expanded" : "");

      const initials = m.name.slice(0, 2).toUpperCase();
      const iconHtml = m.icon
        ? `<img class="mod-icon" src="${m.icon}" alt="${m.name}" loading="lazy" onerror="this.outerHTML='<span class=mod-icon-fallback>${initials}</span>'" />`
        : `<span class="mod-icon-fallback">${initials}</span>`;

      const tipsHtml = (m.tips || []).length
        ? `<ul class="mod-tips">${m.tips.map((t) => `<li>${t}</li>`).join("")}</ul>`
        : "";

      const galleryHtml = (m.gallery || []).length
        ? `<div class="mod-gallery">${m.gallery.map((g) => `<img src="${g}" alt="${m.name}" loading="lazy" data-full="${g}" />`).join("")}</div>`
        : "";

      const linkHtml = m.url
        ? `<a class="mod-link" href="${m.url}" target="_blank" rel="noopener">Страница мода -></a>`
        : `<span></span>`;

      card.innerHTML = `
        <div class="mod-head">
          <div class="mod-icon-wrap">${iconHtml}</div>
          <div class="mod-meta">
            <h3 class="mod-title">${m.name}</h3>
            <span class="mod-tag">${m.tag}</span>
          </div>
          <div class="mod-chevron" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m6 9 6 6 6-6"/></svg>
          </div>
        </div>
        <p class="mod-short">${m.short}</p>
        <div class="mod-details">
          <div class="mod-details-inner">
            <div class="mod-details-content">
              <p class="mod-full-desc">${m.details}</p>
              ${tipsHtml}
              ${galleryHtml}
              <div class="mod-footer">
                ${linkHtml}
                <span class="mod-collapse-hint">свернуть</span>
              </div>
            </div>
          </div>
        </div>
      `;

      card.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        const img = e.target.closest(".mod-gallery img");
        if (img) {
          e.stopPropagation();
          lightboxImg.src = img.dataset.full;
          lightbox.classList.remove("hidden");
          return;
        }
        if (expandedSlugs.has(m.slug)) {
          expandedSlugs.delete(m.slug);
          card.classList.remove("expanded");
        } else {
          expandedSlugs.add(m.slug);
          card.classList.add("expanded");
        }
      });

      modsGrid.appendChild(card);
    });
  }

  chaptersGrid.innerHTML = chapters
    .map(
      (c) => `
      <div class="chapter-card">
        <div class="chapter-top">
          <span class="chapter-num">ГЛАВА ${c.num}</span>
          <span class="chapter-qcount">${c.quests} квестов</span>
        </div>
        <h3>${c.title}</h3>
        <p>${c.desc}</p>
      </div>`
    )
    .join("");

  keysList.innerHTML = keybinds
    .map(
      (k) => `
      <div class="key-card">
        <span class="kbd">${k.key}</span>
        <div class="key-info">
          <h3>${k.name}</h3>
          <p>${k.note}</p>
        </div>
      </div>`
    )
    .join("");

  filtersEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    filtersEl.querySelectorAll(".filter").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCat = btn.dataset.cat;
    renderMods();
  });

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderMods();
  });

  document.querySelectorAll(".tab").forEach((b) => {
    b.addEventListener("click", () => switchTab(b.dataset.tab));
  });
  document.querySelectorAll("[data-jump]").forEach((b) => {
    b.addEventListener("click", () => {
      switchTab(b.dataset.jump);
      document.getElementById("main").scrollIntoView({ behavior: "smooth" });
    });
  });

  function copyWithFeedback(btn, text, doneLabel) {
    const orig = btn.textContent;
    navigator.clipboard.writeText(text).then(() => {
      btn.textContent = doneLabel;
      setTimeout(() => { btn.textContent = orig; }, 2200);
    });
  }

  document.getElementById("copyShareBtn").addEventListener("click", function () {
    copyWithFeedback(this, window.location.href, "Ссылка скопирована");
  });

  document.getElementById("copyGuideBtn").addEventListener("click", function () {
    const msg = [
      "TechColonies Mega (Minecraft 1.21.1 NeoForge — 92 мода, 82 квеста на русском)",
      `Сайт с описанием модов: ${window.location.href}`,
      `Прямая ссылка на архив: ${downloadUrl}`,
      "",
      "Как поставить в Prism Launcher:",
      "1. Скачай .zip по ссылке (распаковывать не нужно).",
      "2. Открой Prism Launcher и просто перетащи .zip в окно лаунчера -> ОК.",
      "3. Если на ПК 16 ГБ ОЗУ, поставь 8192 МБ в настройках Java. Квесты открываются на J."
    ].join("\n");
    copyWithFeedback(this, msg, "Инструкция скопирована");
  });

  function closeLightbox() {
    lightbox.classList.add("hidden");
    lightboxImg.src = "";
  }
  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });

  renderMods();
})();
