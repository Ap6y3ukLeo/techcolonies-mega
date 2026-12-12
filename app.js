(() => {
  const { mods: baseMods, chapters, keybinds, downloadUrl } = window.PACK_DATA;

  const STORAGE_KEY = "tc_mega_editor_v1";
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

  // Editor elements
  const mrSearchInput = document.getElementById("mrSearchInput");
  const mrSearchBtn = document.getElementById("mrSearchBtn");
  const mrResults = document.getElementById("mrResults");
  const editorModList = document.getElementById("editorModList");
  const editorActiveCount = document.getElementById("editorActiveCount");
  const editorCustomSummary = document.getElementById("editorCustomSummary");
  const editorStatus = document.getElementById("editorStatus");
  const exportMrpackBtn = document.getElementById("exportMrpackBtn");
  const shareConfigBtn = document.getElementById("shareConfigBtn");
  const resetEditorBtn = document.getElementById("resetEditorBtn");

  let activeCat = "all";
  let searchQuery = "";
  const expandedSlugs = new Set();

  // State: disabled built-in slugs + custom Modrinth mods added by user
  let state = { disabled: [], custom: [] };

  function loadState() {
    // 1. Check URL hash (#cfg=...)
    if (window.location.hash.startsWith("#cfg=")) {
      try {
        const raw = decodeURIComponent(escape(atob(window.location.hash.slice(5))));
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.disabled) && Array.isArray(parsed.custom)) {
          state = parsed;
          saveState();
          return;
        }
      } catch (_) {}
    }
    // 2. Fallback to localStorage
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.disabled) && Array.isArray(parsed.custom)) {
          state = parsed;
        }
      }
    } catch (_) {}
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function getAllMods() {
    return [...baseMods, ...state.custom];
  }

  function isDisabled(slug) {
    return state.disabled.includes(slug);
  }

  function showStatus(msg) {
    editorStatus.textContent = msg;
    editorStatus.classList.remove("hidden");
  }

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
    const all = getAllMods();
    const activeTotal = all.filter((m) => !isDisabled(m.slug)).length;
    modsCount.textContent = activeTotal;

    const q = searchQuery.trim().toLowerCase();
    const filtered = all.filter((m) => {
      if (activeCat !== "all" && m.category !== activeCat) return false;
      if (!q) return true;
      const hay = `${m.name} ${m.tag} ${m.short} ${m.details || ""} ${(m.tips || []).join(" ")}`.toLowerCase();
      return hay.includes(q);
    });

    modsGrid.innerHTML = "";
    emptyState.classList.toggle("hidden", filtered.length > 0);

    filtered.forEach((m) => {
      const disabled = isDisabled(m.slug);
      const card = document.createElement("article");
      card.className = "mod-card" + (expandedSlugs.has(m.slug) ? " expanded" : "") + (disabled ? " is-disabled" : "");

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
            <h3 class="mod-title">${m.name}${disabled ? " (выкл)" : ""}</h3>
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
              <p class="mod-full-desc">${m.details || m.short}</p>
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

  function renderEditorList() {
    const all = getAllMods();
    const activeCount = all.filter((m) => !isDisabled(m.slug)).length;
    editorActiveCount.textContent = activeCount;

    const parts = [];
    if (state.custom.length) parts.push(`+${state.custom.length} добавлено`);
    if (state.disabled.length) parts.push(`-${state.disabled.length} выкл`);
    editorCustomSummary.textContent = parts.length ? parts.join(" · ") : "Стандартная v1.1.0";

    editorModList.innerHTML = "";
    all.forEach((m) => {
      const dis = isDisabled(m.slug);
      const isCustom = state.custom.some((c) => c.slug === m.slug);
      const row = document.createElement("div");
      row.className = "ed-row" + (dis ? " disabled" : "");
      row.innerHTML = `
        <img src="${m.icon || ""}" alt="" onerror="this.style.visibility='hidden'" />
        <div class="ed-info">
          <strong>${m.name}</strong>
          <span>${m.tag}${isCustom ? " · добавлен вручную" : ""}</span>
        </div>
        <button class="ed-toggle" type="button">${dis ? "Вкл" : "Выкл"}</button>
        ${isCustom ? `<button class="ed-del" type="button" title="Удалить">×</button>` : ""}
      `;

      row.querySelector(".ed-toggle").addEventListener("click", () => {
        if (dis) {
          state.disabled = state.disabled.filter((s) => s !== m.slug);
        } else {
          state.disabled.push(m.slug);
        }
        saveState();
        renderEditorList();
        renderMods();
      });

      const delBtn = row.querySelector(".ed-del");
      if (delBtn) {
        delBtn.addEventListener("click", () => {
          state.custom = state.custom.filter((c) => c.slug !== m.slug);
          state.disabled = state.disabled.filter((s) => s !== m.slug);
          saveState();
          renderEditorList();
          renderMods();
        });
      }

      editorModList.appendChild(row);
    });
  }

  async function searchModrinth() {
    const q = mrSearchInput.value.trim();
    if (!q) return;
    mrResults.innerHTML = `<p class="muted small">Ищу на Modrinth (1.21.1 NeoForge)...</p>`;
    try {
      const facets = encodeURIComponent(JSON.stringify([["versions:1.21.1"], ["categories:neoforge"], ["project_type:mod"]]));
      const resp = await fetch(`https://api.modrinth.com/v2/search?query=${encodeURIComponent(q)}&facets=${facets}&limit=10`);
      const data = await resp.json();
      if (!data.hits || !data.hits.length) {
        mrResults.innerHTML = `<p class="muted small">Ничего не найдено под 1.21.1 NeoForge.</p>`;
        return;
      }
      mrResults.innerHTML = "";
      const existing = new Set(getAllMods().map((m) => m.slug));
      data.hits.forEach((h) => {
        const added = existing.has(h.slug);
        const item = document.createElement("div");
        item.className = "mr-item";
        item.innerHTML = `
          <img src="${h.icon_url || ""}" alt="" onerror="this.style.visibility='hidden'" />
          <div class="mr-item-info">
            <strong>${h.title}</strong>
            <span>${h.description || ""}</span>
          </div>
          <button class="ed-toggle" type="button" ${added ? "disabled" : ""}>${added ? "Уже есть" : "+ Добавить"}</button>
        `;
        const btn = item.querySelector("button");
        btn.addEventListener("click", () => {
          if (getAllMods().some((m) => m.slug === h.slug)) return;
          state.custom.push({
            slug: h.slug,
            name: h.title,
            category: "addons",
            tag: "Добавлен с Modrinth",
            short: h.description || "Пользовательский мод с Modrinth (1.21.1 NeoForge).",
            details: h.description || "",
            tips: ["Добавлен через встроенный редактор сборки."],
            icon: h.icon_url || "",
            url: `https://modrinth.com/mod/${h.slug}`,
            gallery: [],
            source: "modrinth",
          });
          saveState();
          btn.textContent = "Добавлен";
          btn.disabled = true;
          renderEditorList();
          renderMods();
          showStatus(`Мод «${h.title}» добавлен в сборку.`);
        });
        mrResults.appendChild(item);
      });
    } catch (err) {
      mrResults.innerHTML = `<p class="muted small">Ошибка поиска Modrinth: ${err.message}</p>`;
    }
  }

  async function exportCustomMrpack() {
    if (typeof JSZip === "undefined") {
      showStatus("Библиотека JSZip ещё не загрузилась, попробуй через пару секунд.");
      return;
    }
    const activeMods = getAllMods().filter((m) => !isDisabled(m.slug));
    const mrMods = activeMods.filter((m) => m.source !== "curseforge");
    const cfMods = activeMods.filter((m) => m.source === "curseforge");

    exportMrpackBtn.disabled = true;
    showStatus(`Собираю .mrpack: запрашиваю актуальные версии ${mrMods.length} модов с Modrinth...`);

    const files = [];
    const seenFiles = new Set();
    let okCount = 0;

    // Fetch in small parallel batches
    const batchSize = 8;
    for (let i = 0; i < mrMods.length; i += batchSize) {
      const batch = mrMods.slice(i, i + batchSize);
      await Promise.all(
        batch.map(async (m) => {
          try {
            const url = `https://api.modrinth.com/v2/project/${encodeURIComponent(m.slug)}/version?loaders=%5B%22neoforge%22%5D&game_versions=%5B%221.21.1%22%5D`;
            const res = await fetch(url);
            if (!res.ok) return;
            const vers = await res.json();
            if (!vers.length) return;
            const v = vers.find((x) => x.version_type === "release") || vers[0];
            const f = v.files.find((x) => x.primary) || v.files[0];
            if (!f || seenFiles.has(f.filename)) return;
            seenFiles.add(f.filename);
            files.push({
              path: `mods/${f.filename}`,
              hashes: { sha1: f.hashes.sha1, sha512: f.hashes.sha512 },
              env: { client: "required", server: "required" },
              downloads: [f.url],
              fileSize: f.size,
            });
            okCount++;
          } catch (_) {}
        })
      );
      showStatus(`Обработано ${Math.min(i + batchSize, mrMods.length)} / ${mrMods.length} модов...`);
    }

    const indexJson = {
      formatVersion: 1,
      game: "minecraft",
      versionId: "1.1.0-custom",
      name: "TechColonies Mega (Custom)",
      summary: "Кастомная версия TechColonies Mega (1.21.1 NeoForge), собранная в браузерном редакторе.",
      files,
      dependencies: {
        minecraft: "1.21.1",
        neoforge: "21.1.268",
      },
    };

    const zip = new JSZip();
    zip.file("modrinth.index.json", JSON.stringify(indexJson, null, 2));
    if (cfMods.length) {
      const note = [
        "Внимание: часть модов (MineColonies и FTB) распространяется только на CurseForge и не может быть встроена прямой ссылкой в .mrpack.",
        "Если хочешь полную готовую сборку сразу со всеми 110 модами и 82 квестами — скачай полный Prism .zip с главной страницы:",
        downloadUrl,
        "",
        "CurseForge-моды из твоего списка:",
        ...cfMods.map((c) => `- ${c.name}: ${c.url}`),
      ].join("\n");
      zip.file("overrides/README_CURSEFORGE.txt", note);
    }

    const blob = await zip.generateAsync({ type: "blob" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "TechColonies-Custom-1.21.1.mrpack";
    a.click();
    URL.revokeObjectURL(a.href);

    exportMrpackBtn.disabled = false;
    showStatus(`Готово! Скачан TechColonies-Custom-1.21.1.mrpack (${okCount} модов Modrinth). Перетащи его в Prism Launcher.`);
  }

  // Static tabs rendering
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

  // Events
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

  mrSearchBtn.addEventListener("click", searchModrinth);
  mrSearchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") searchModrinth();
  });
  exportMrpackBtn.addEventListener("click", exportCustomMrpack);

  shareConfigBtn.addEventListener("click", () => {
    const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(state))));
    const url = `${window.location.origin}${window.location.pathname}#cfg=${encoded}`;
    navigator.clipboard.writeText(url).then(() => {
      showStatus("Ссылка на твою кастомную версию сборки скопирована в буфер обмена.");
    });
  });

  resetEditorBtn.addEventListener("click", () => {
    state = { disabled: [], custom: [] };
    saveState();
    window.history.replaceState(null, "", window.location.pathname);
    renderEditorList();
    renderMods();
    showStatus("Сборка сброшена к стандартной версии v1.1.0.");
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
      "TechColonies Mega v1.1.0 (Minecraft 1.21.1 NeoForge — 110 модов, 82 квеста на русском)",
      `Сайт с описанием и редактором: ${window.location.href}`,
      `Прямая ссылка на архив: ${downloadUrl}`,
      "",
      "Как поставить в Prism Launcher:",
      "1. Скачай .zip по ссылке (распаковывать не нужно).",
      "2. Открой Prism Launcher и перетащи .zip в окно лаунчера -> ОК.",
      "3. При 16 ГБ ОЗУ поставь 8192 МБ в настройках Java. Квесты открываются на J."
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

  loadState();
  renderMods();
  renderEditorList();
})();
