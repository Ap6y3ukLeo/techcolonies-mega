(() => {
  const { mods, chapters, keybinds } = window.PACK_DATA;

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

  function renderMods() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = mods.filter((m) => {
      const catOk = activeCat === "all" || m.category === activeCat;
      if (!catOk) return false;
      if (!q) return true;
      const hay = `${m.name} ${m.tag} ${m.short} ${m.details} ${(m.tips || []).join(" ")}`.toLowerCase();
      return hay.includes(q);
    });

    modsGrid.innerHTML = "";
    emptyState.classList.toggle("hidden", filtered.length > 0);

    filtered.forEach((m) => {
      const card = document.createElement("article");
      card.className = "mod-card" + (expandedSlugs.has(m.slug) ? " expanded" : "");
      card.dataset.slug = m.slug;

      const iconHtml = m.icon
        ? `<img class="mod-icon" src="${m.icon}" alt="${m.name}" loading="lazy" onerror="this.outerHTML='<span class=mod-icon-fallback>🍉</span>'" />`
        : `<span class="mod-icon-fallback">🍉</span>`;

      const tipsHtml = (m.tips || []).length
        ? `<ul class="mod-tips">${m.tips.map((t) => `<li>${t}</li>`).join("")}</ul>`
        : "";

      const galleryHtml = (m.gallery || []).length
        ? `<div class="mod-gallery">${m.gallery.map((g) => `<img src="${g}" alt="${m.name} скриншот" loading="lazy" data-full="${g}" />`).join("")}</div>`
        : "";

      const linkHtml = m.url
        ? `<a class="mod-link" href="${m.url}" target="_blank" rel="noopener">Страница мода ↗</a>`
        : `<span></span>`;

      card.innerHTML = `
        <div class="mod-head">
          <div class="mod-icon-wrap">${iconHtml}</div>
          <div class="mod-meta">
            <h3 class="mod-title">${m.name}</h3>
            <span class="mod-tag">${m.tag}</span>
          </div>
          <div class="mod-chevron" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m6 9 6 6 6-6"/></svg>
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
                <span class="mod-collapse-hint">Нажми, чтобы свернуть</span>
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
          openLightbox(img.dataset.full);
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

  function renderChapters() {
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
  }

  function renderKeys() {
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
  }

  function openLightbox(src) {
    lightboxImg.src = src;
    lightbox.classList.remove("hidden");
  }
  function closeLightbox() {
    lightbox.classList.add("hidden");
    lightboxImg.src = "";
  }
  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  filtersEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    filtersEl.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCat = btn.dataset.cat;
    renderMods();
  });

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderMods();
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      document.getElementById(`panel-${btn.dataset.tab}`).classList.add("active");
    });
  });

  renderMods();
  renderChapters();
  renderKeys();
})();
