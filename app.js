(() => {
  const C = window.COURSE;
  const LEVELS = { 1: "Bases", 2: "Intermédiaire", 3: "Avancé" };
  const $ = (s) => document.querySelector(s);
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };
  const state = { q: "", level: 0 };

  // Ordre : niveau, puis chapitres déjà vus avant ceux à venir (tri stable)
  C.categories.forEach(cat => cat.chapters.sort((a, b) => (a.level - b.level) || ((a.upcoming ? 1 : 0) - (b.upcoming ? 1 : 0))));

  // Index des chapitres
  const chIndex = {};
  C.categories.forEach(cat => cat.chapters.forEach((ch, i) => { chIndex[ch.id] = { ch, cat, n: i + 1 }; }));

  /* ── Helpers ── */
  const strip = (h) => String(h).replace(/<[^>]+>/g, "");
  const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  function hl(html) {
    if (!state.q) return html;
    const re = new RegExp(`(${escRe(state.q)})`, "gi");
    return String(html).replace(/(^|>)([^<]*)/g, (m, a, b) => a + b.replace(re, "<mark>$1</mark>"));
  }
  const dots = (l) => `<span class="lvl lvl-${l}" title="${LEVELS[l]}">${"●".repeat(l)}${"○".repeat(3 - l)}</span>`;
  function textOf(obj) {
    let t = "";
    (function walk(o) {
      if (typeof o === "string") t += " " + o;
      else if (Array.isArray(o)) o.forEach(walk);
      else if (o && typeof o === "object") Object.values(o).forEach(walk);
    })(obj);
    return strip(t).toLowerCase();
  }

  /* ── Blocs ── */
  function renderBlock(b) {
    switch (b.type) {
      case "p": return `<p>${hl(b.text)}</p>`;
      case "rule": return `<div class="rule">${hl(b.text)}</div>`;
      case "trap": return `<div class="note trap"><span>⚠️</span><div>${hl(b.text)}</div></div>`;
      case "tip": return `<div class="note tip"><span>💡</span><div>${hl(b.text)}</div></div>`;
      case "list": return `<ul>${b.items.map(i => `<li>${hl(i)}</li>`).join("")}</ul>`;
      case "table": return renderTable(b);
      case "ex":
        return `<div class="ex">${b.items.map(([jp, fr]) =>
          `<div class="ex-row"><span class="ex-jp">${hl(jp)}</span><span class="ex-fr">${hl(fr)}</span></div>`).join("")}</div>`;
      default: return "";
    }
  }
  /* Tableaux : jamais de défilement horizontal.
     - beaucoup de colonnes (≥ 7) → tuiles qui passent à la ligne
     - 4 colonnes ou plus → carte pleine largeur, et sur mobile chaque ligne devient un bloc */
  function renderTable(b) {
    const cols = b.head ? b.head.length : b.rows[0].length;
    if (b.head && cols >= 7) {
      const labelled = b.rows.length > 1;
      const start = labelled ? 1 : 0;
      let tiles = "";
      for (let j = start; j < cols; j++) {
        const vals = b.rows.map(r => labelled
          ? `<div class="tile-line"><span class="tile-lab">${hl(r[0])}</span><span>${hl(r[j])}</span></div>`
          : `<div class="tile-val">${hl(r[j])}</div>`).join("");
        tiles += `<div class="tile ${labelled ? "multi" : ""}"><div class="tile-head">${hl(b.head[j])}</div>${vals}</div>`;
      }
      return `<div class="tiles">${tiles}</div>`;
    }
    const stack = cols >= 4 ? "stack" : "";
    return `<div class="tbl-wrap"><table class="${stack}">
      ${b.head ? `<thead><tr>${b.head.map(h => `<th>${hl(h)}</th>`).join("")}</tr></thead>` : ""}
      <tbody>${b.rows.map(r => `<tr>${r.map((c, j) =>
        `<td data-label="${b.head ? strip(b.head[j]) : ""}" class="${c === "" ? "blank" : ""}">${hl(c)}</td>`).join("")}</tr>`).join("")}</tbody>
    </table></div>`;
  }
  const isWide = (c) => c.blocks.some(b => b.type === "table" && (b.head ? b.head.length : b.rows[0].length) >= 4);
  const renderCard = (c) => `<article class="card ${isWide(c) ? "wide" : ""}"><h4>${hl(c.title)}</h4>${c.blocks.map(renderBlock).join("")}</article>`;

  function renderChapter(ch, n, cards, showCat) {
    const info = chIndex[ch.id];
    return `<section class="chapter" id="${ch.id}">
      <header class="ch-head">
        <span class="ch-num" style="--cc:${info.cat.color}">${n}</span>
        <div class="ch-titles">
          <h2><a href="#/c/${info.cat.id}/${ch.id}">${hl(ch.title)}</a> ${ch.upcoming ? `<span class="badge soon">Pas encore vu</span>` : ""}</h2>
          <p class="ch-sum">${hl(ch.summary)}</p>
        </div>
        <div class="ch-meta">${dots(ch.level)}${showCat ? `<span class="ch-cat">${info.cat.title}</span>` : ""}<span class="ch-src">Obi ${ch.src}</span></div>
      </header>
      <div class="cards">${(cards || ch.cards).map(renderCard).join("")}</div>
    </section>`;
  }

  /* ── Vues ── */
  function viewHome() {
    const total = C.categories.reduce((a, c) => a + c.chapters.length, 0);
    return `<div class="home">
      <div class="hero">
        <h1>日本語 · Carnet de cours</h1>
        <p>${total} chapitres classés par thème, du plus simple au plus difficile.</p>
      </div>
      <div class="cat-grid">
        ${C.categories.map(cat => `
          <a class="cat-card" href="#/c/${cat.id}" style="--cc:${cat.color}">
            <span class="cat-icon">${cat.icon}</span>
            <div><h3>${cat.title}</h3><p>${cat.desc}</p>
            <span class="cat-count">${cat.chapters.length} chapitres</span></div>
          </a>`).join("")}
        <a class="cat-card" href="#/erreurs" style="--cc:var(--accent)">
          <span class="cat-icon">⚠</span>
          <div><h3>Mes erreurs fréquentes</h3><p>Les réflexes à casser, tirés de tes tests.</p>
          <span class="cat-count">${C.mistakes.length} erreurs</span></div>
        </a>
      </div>
    </div>`;
  }

  function viewIndex(cat) {
    const levelChips = [0, 1, 2, 3].map(l =>
      `<button class="chip ${state.level === l ? "on" : ""}" data-level="${l}">${l ? dots(l) + " " + LEVELS[l] : "Tous"}</button>`).join("");
    const last = store.get("last-" + cat.id, null);
    const lastInfo = last && chIndex[last];
    let html = "", lvl = 0;
    cat.chapters.forEach((ch, i) => {
      if (state.level && ch.level !== state.level) return;
      if (ch.level !== lvl) { if (lvl) html += `</div>`; html += `<h3 class="idx-level">${dots(ch.level)} ${LEVELS[ch.level]}</h3><div class="idx-grid">`; lvl = ch.level; }
      html += `<a class="idx-tile ${ch.upcoming ? "soon" : ""}" href="#/c/${cat.id}/${ch.id}" style="--cc:${cat.color}">
        <span class="idx-n">${i + 1}</span>
        <span class="idx-body"><b>${ch.title}</b><small>${ch.summary}</small>${ch.upcoming ? `<span class="badge soon">Pas encore vu</span>` : ""}</span>
      </a>`;
    });
    if (lvl) html += `</div>`;
    return `<div class="cat-head" style="--cc:${cat.color}">
        <span class="cat-icon">${cat.icon}</span>
        <div><h1>${cat.title}</h1><p>${cat.chapters.length} chapitres · ${cat.desc}</p></div>
      </div>
      ${lastInfo && lastInfo.cat.id === cat.id ? `<a class="resume" href="#/c/${cat.id}/${last}" style="--cc:${cat.color}">↻ Reprendre : <b>${lastInfo.ch.title}</b></a>` : ""}
      <div class="filters">${levelChips}</div>
      ${html || `<div class="empty">Aucun chapitre à ce niveau.</div>`}`;
  }

  function viewChapter(cat, ch) {
    const i = cat.chapters.indexOf(ch);
    const prev = cat.chapters[i - 1], next = cat.chapters[i + 1];
    store.set("last-" + cat.id, ch.id);
    const navBtn = (c, dir) => c
      ? `<a class="pn ${dir}" href="#/c/${cat.id}/${c.id}"><small>${dir === "prev" ? "← Précédent" : "Suivant →"}</small><b>${c.title}</b></a>`
      : `<span class="pn empty-pn"></span>`;
    return `<div class="crumb"><a href="#/c/${cat.id}">${cat.icon} ${cat.title}</a><span>›</span>Chapitre ${i + 1} / ${cat.chapters.length}</div>
      ${renderChapter(ch, i + 1)}
      <nav class="prevnext">${navBtn(prev, "prev")}${navBtn(next, "next")}</nav>`;
  }

  function viewSearch() {
    const q = state.q.toLowerCase();
    let html = "", count = 0;
    C.categories.forEach(cat => {
      cat.chapters.forEach((ch, i) => {
        const head = (ch.title + " " + ch.summary).toLowerCase().includes(q);
        const cards = head ? ch.cards : ch.cards.filter(c => textOf(c).includes(q));
        if (cards.length) { html += renderChapter(ch, i + 1, cards, true); count += cards.length; }
      });
    });
    return `<div class="cat-head"><div><h1>Recherche : « ${state.q.replace(/</g, "&lt;")} »</h1>
      <p>${count} fiche${count > 1 ? "s" : ""} trouvée${count > 1 ? "s" : ""}</p></div></div>
      ${html || `<div class="empty">Rien trouvé. Essaie un autre mot (en japonais ou en français).</div>`}`;
  }

  function viewMistakes() {
    const list = [...C.mistakes].sort((a, b) => b.count - a.count);
    return `<div class="cat-head" style="--cc:var(--accent)"><span class="cat-icon">⚠</span>
        <div><h1>Mes erreurs fréquentes</h1><p>Lis la phrase barrée, corrige de tête, puis vérifie.</p></div></div>
      <div class="mistakes">${list.map(m => {
        const info = chIndex[m.ch];
        return `<div class="mistake">
          <div class="m-pair"><span class="w">${m.wrong}</span><span class="arrow">→</span><span class="r ex-fr">${m.right}</span></div>
          <div class="m-rule">${m.rule}</div>
          <div class="m-meta"><span>${m.count}×</span>${info ? `<a href="#/c/${info.cat.id}/${m.ch}">Revoir : ${info.ch.title} →</a>` : ""}</div>
        </div>`;
      }).join("")}</div>`;
  }

  /* ── Navigation ── */
  function renderTabs(active) {
    $("#tabs").innerHTML = C.categories.map(cat =>
      `<a href="#/c/${cat.id}" class="tab ${active === cat.id ? "on" : ""}" style="--cc:${cat.color}"><span>${cat.icon}</span>${cat.title}</a>`
    ).join("") + `<a href="#/erreurs" class="tab ${active === "erreurs" ? "on" : ""}" style="--cc:var(--accent)"><span>⚠</span>Erreurs</a>`;
  }
  function renderSidebar(cat) {
    $("#menuBtn").style.visibility = cat ? "" : "hidden";
    if (!cat) { $("#sidebar").innerHTML = ""; $("#layout").classList.add("no-side"); return; }
    $("#layout").classList.remove("no-side");
    let html = `<a class="side-title" href="#/c/${cat.id}">${cat.icon} ${cat.title} <small>sommaire</small></a>`, last = 0;
    cat.chapters.forEach((ch, i) => {
      if (ch.level !== last) { html += `<div class="side-level">${dots(ch.level)} ${LEVELS[ch.level]}</div>`; last = ch.level; }
      html += `<a class="side-link ${ch.upcoming ? "soon" : ""}" href="#/c/${cat.id}/${ch.id}" data-ch="${ch.id}"><span class="side-n">${i + 1}</span>${ch.title}</a>`;
    });
    $("#sidebar").innerHTML = html;
  }

  /* ── Router ── */
  let current = null; // { cat, ch }
  function route() {
    const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    let html, cat = null, ch = null, active = null;
    current = null;
    if (state.q) {
      html = viewSearch();
    } else if (parts[0] === "erreurs") {
      html = viewMistakes(); active = "erreurs";
    } else if (parts[0] === "c" && (cat = C.categories.find(c => c.id === parts[1]))) {
      active = cat.id;
      ch = parts[2] && cat.chapters.find(c => c.id === parts[2]);
      if (ch) { html = viewChapter(cat, ch); current = { cat, ch }; }
      else html = viewIndex(cat);
    } else {
      html = viewHome();
    }
    renderTabs(active);
    renderSidebar(state.q ? null : cat);
    document.querySelectorAll(".side-link").forEach(a => a.classList.toggle("on", !!ch && a.dataset.ch === ch.id));
    const on = document.querySelector(".side-link.on");
    if (on) on.scrollIntoView({ block: "nearest" });
    $("#view").innerHTML = html;
    document.body.classList.remove("nav-open");
    if (!state.keepScroll) window.scrollTo({ top: 0, behavior: "instant" });
    state.keepScroll = false;
  }

  /* ── Événements ── */
  $("#view").addEventListener("click", (e) => {
    const chip = e.target.closest("[data-level]");
    if (chip) { state.level = +chip.dataset.level; state.keepScroll = true; route(); }
  });

  let timer;
  $("#search").addEventListener("input", (e) => {
    clearTimeout(timer);
    timer = setTimeout(() => { state.q = e.target.value.trim(); route(); }, 150);
  });
  window.addEventListener("hashchange", () => {
    if (state.q) { state.q = ""; $("#search").value = ""; }
    route();
  });

  const applyTheme = (t) => { document.documentElement.dataset.theme = t; store.set("theme", t); };
  applyTheme(store.get("theme", matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  $("#themeBtn").addEventListener("click", () =>
    applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));

  const applyHide = (on) => { document.body.classList.toggle("hide-fr", on); $("#hideBtn").classList.toggle("on", on); store.set("hide", on); };
  applyHide(store.get("hide", false));
  $("#hideBtn").addEventListener("click", () => applyHide(!document.body.classList.contains("hide-fr")));
  document.addEventListener("click", (e) => {
    const fr = e.target.closest(".ex-fr");
    if (fr && document.body.classList.contains("hide-fr")) fr.classList.toggle("shown");
  });

  document.addEventListener("keydown", (e) => {
    if (e.target.matches("input, textarea")) {
      if (e.key === "Escape") { e.target.value = ""; state.q = ""; e.target.blur(); route(); }
      return;
    }
    if (e.key === "/") { e.preventDefault(); $("#search").focus(); return; }
    if (!current) return;
    const list = current.cat.chapters, i = list.indexOf(current.ch);
    if (e.key === "ArrowLeft" && list[i - 1]) location.hash = `#/c/${current.cat.id}/${list[i - 1].id}`;
    if (e.key === "ArrowRight" && list[i + 1]) location.hash = `#/c/${current.cat.id}/${list[i + 1].id}`;
  });

  $("#menuBtn").addEventListener("click", () => document.body.classList.toggle("nav-open"));
  $("#backdrop").addEventListener("click", () => document.body.classList.remove("nav-open"));

  route();
})();
