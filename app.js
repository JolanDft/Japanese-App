(() => {
  const C = window.COURSE;
  const TAGS = {
    gram:  { label: "Grammaire",     color: "var(--t-gram)" },
    conj:  { label: "Conjugaison",   color: "var(--t-conj)" },
    vocab: { label: "Vocabulaire",   color: "var(--t-vocab)" },
    kanji: { label: "Kanji",         color: "var(--t-kanji)" },
    pron:  { label: "Prononciation", color: "var(--t-pron)" }
  };
  const STATUS = { validated: "Validée", current: "En cours", upcoming: "À venir" };

  const $ = (s) => document.querySelector(s);
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };

  const state = {
    tags: new Set(store.get("tags", [])),
    q: ""
  };

  // Index lessons
  const lessonIndex = {};
  C.sections.forEach(s => s.lessons.forEach(l => { lessonIndex[l.id] = { lesson: l, section: s }; }));

  /* ── Helpers ── */
  const strip = (h) => String(h).replace(/<[^>]+>/g, "");
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  function hl(html) {
    if (!state.q) return html;
    const re = new RegExp(`(${esc(state.q)})`, "gi");
    // highlight only text outside tags
    return html.replace(/(^|>)([^<]*)/g, (m, a, b) => a + b.replace(re, "<mark>$1</mark>"));
  }
  function cardText(card) {
    let t = card.title + " ";
    card.blocks.forEach(b => {
      if (b.text) t += b.text + " ";
      if (b.items) t += b.items.flat().join(" ") + " ";
      if (b.head) t += b.head.join(" ") + " ";
      if (b.rows) t += b.rows.flat().join(" ") + " ";
    });
    return strip(t).toLowerCase();
  }
  function cardMatches(card, lesson, section) {
    if (state.tags.size && !state.tags.has(card.tag)) return false;
    if (state.q) {
      const q = state.q.toLowerCase();
      const meta = (lesson.title + " " + lesson.num + " " + section.title).toLowerCase();
      if (!cardText(card).includes(q) && !meta.includes(q)) return false;
    }
    return true;
  }

  /* ── Render blocks ── */
  function renderBlock(b) {
    switch (b.type) {
      case "p": return `<p>${hl(b.text)}</p>`;
      case "rule": return `<div class="rule">${hl(b.text)}</div>`;
      case "trap": return `<div class="note trap">⚠️ ${hl(b.text)}</div>`;
      case "tip": return `<div class="note tip">💡 ${hl(b.text)}</div>`;
      case "list": return `<ul>${b.items.map(i => `<li>${hl(i)}</li>`).join("")}</ul>`;
      case "table":
        return `<div class="tbl-wrap"><table>
          ${b.head ? `<thead><tr>${b.head.map(h => `<th>${hl(h)}</th>`).join("")}</tr></thead>` : ""}
          <tbody>${b.rows.map(r => `<tr>${r.map(c => `<td>${hl(c)}</td>`).join("")}</tr>`).join("")}</tbody>
        </table></div>`;
      case "ex":
        return `<div class="ex">${b.items.map(([jp, fr]) =>
          `<div class="ex-row"><span class="ex-jp">${hl(jp)}</span><span class="ex-fr">${hl(fr)}</span></div>`).join("")}</div>`;
      default: return "";
    }
  }
  function renderCard(c) {
    const t = TAGS[c.tag];
    return `<article class="card t-${c.tag}">
      <div class="card-head"><h4>${hl(c.title)}</h4><span class="tag">${t.label}</span></div>
      ${c.blocks.map(renderBlock).join("")}
    </article>`;
  }
  function renderLesson(l, s, cards) {
    return `<section class="lesson" id="${l.id}">
      <div class="lesson-head"><span class="num">${l.num}</span><h3>${hl(l.title)}</h3></div>
      <div class="cards">${cards.map(renderCard).join("")}</div>
    </section>`;
  }
  function sectionHead(s) {
    return `<div class="section-head">
      <span class="sec-label">${C.level} · Section ${s.num}</span>
      <h2>${s.title}</h2>
      <span class="badge ${s.status}">${STATUS[s.status]}${s.validated ? " · " + s.validated : ""}</span>
    </div>`;
  }

  /* ── Views ── */
  function viewStream(sections) {
    let html = "", count = 0;
    sections.forEach(s => {
      let secHtml = "";
      s.lessons.forEach(l => {
        const cards = l.cards.filter(c => cardMatches(c, l, s));
        if (cards.length) { secHtml += renderLesson(l, s, cards); count += cards.length; }
      });
      if (secHtml) html += sectionHead(s) + secHtml;
    });
    return count ? html : `<div class="empty">Aucune fiche ne correspond. Essaie un autre filtre.</div>`;
  }

  function viewHome() {
    const done = C.sections.filter(s => s.status === "validated").length;
    const pct = Math.round(done / C.sections.length * 100);
    const filtering = state.tags.size || state.q;
    if (filtering) return viewStream(C.sections);
    return `<div class="hero">
        <h1>日本語 · Carnet de cours</h1>
        <p>${done} sections validées sur ${C.sections.length} · Bootcamp ${C.level} d'Obi Senpai</p>
      </div>
      <div class="progress"><span style="width:${pct}%"></span></div>
      <div class="grid">
        ${C.sections.map(s => `
          <a class="sec-card" href="#/s/${s.id}">
            <div class="top"><span class="sec-label">Section ${s.num}</span><span class="badge ${s.status}">${STATUS[s.status]}</span></div>
            <h3>${s.title}</h3>
            <ul>${s.lessons.map(l => `<li>${l.num} · ${l.title}</li>`).join("")}</ul>
          </a>`).join("")}
        <a class="sec-card" href="#/erreurs">
          <div class="top"><span class="sec-label">Révision</span><span class="badge current">${C.mistakes.length}</span></div>
          <h3>⚠️ Mes erreurs fréquentes</h3>
          <ul><li>Les réflexes à casser, tirés de tes tests</li></ul>
        </a>
      </div>`;
  }

  function viewMistakes() {
    const list = [...C.mistakes].sort((a, b) => b.count - a.count).filter(m => {
      if (!state.q) return true;
      return (m.wrong + m.right + m.rule).toLowerCase().includes(state.q.toLowerCase());
    });
    return `<div class="section-head"><h2>⚠️ Mes erreurs fréquentes</h2>
        <span class="badge current">triées par fréquence</span></div>
      <p style="color:var(--muted);margin-top:0">Lis la colonne rouge, corrige de tête, puis vérifie.</p>
      <div class="mistakes">${list.map(m => {
        const li = lessonIndex[m.lesson];
        return `<div class="mistake">
          <span class="w">${hl(m.wrong)}</span>
          <span class="r ex-fr">${hl(m.right)}</span>
          <span class="cnt">${m.count}×</span>
          <span class="rl">${hl(m.rule)}</span>
          ${li ? `<a class="go" href="#/s/${li.section.id}/${m.lesson}">→ ${li.lesson.num}</a>` : ""}
        </div>`;
      }).join("")}</div>`;
  }

  /* ── Sidebar + filters ── */
  function renderNav() {
    $("#navSections").innerHTML = C.sections.map(s => `
      <details class="nav-section status-${s.status}" data-sec="${s.id}">
        <summary><span class="nav-num">${s.num}</span>${s.title}</summary>
        ${s.lessons.map(l => `<a class="nav-lesson" href="#/s/${s.id}/${l.id}"><b>${l.num}</b>${l.title}</a>`).join("")}
      </details>`).join("");
  }
  function renderFilters() {
    const chips = Object.entries(TAGS).map(([k, t]) =>
      `<button class="chip ${state.tags.has(k) ? "on" : ""}" data-tag="${k}"><span class="dot" style="background:${t.color}"></span>${t.label}</button>`
    ).join("");
    const clear = (state.tags.size || state.q) ? `<button class="chip clear" data-clear>✕ Tout effacer</button>` : "";
    $("#filters").innerHTML = chips + clear;
  }

  /* ── Router ── */
  function route() {
    const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    let html;
    document.querySelectorAll(".nav-link").forEach(a => a.classList.remove("active"));
    if (parts[0] === "erreurs") {
      html = viewMistakes();
      $('[data-route="erreurs"]').classList.add("active");
    } else if (parts[0] === "s" && parts[1]) {
      const sec = C.sections.find(s => s.id === parts[1]);
      html = sec ? viewStream([sec]) : viewHome();
      document.querySelectorAll(".nav-section").forEach(d => { if (d.dataset.sec === parts[1]) d.open = true; });
    } else {
      html = viewHome();
      $('[data-route="home"]').classList.add("active");
    }
    $("#view").innerHTML = html;
    renderFilters();
    document.body.classList.remove("nav-open");
    if (parts[0] === "s" && parts[2]) {
      const el = document.getElementById(parts[2]);
      if (el) requestAnimationFrame(() => el.scrollIntoView());
    } else if (!state._keepScroll) {
      window.scrollTo(0, 0);
    }
    state._keepScroll = false;
  }

  /* ── Events ── */
  $("#filters").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    if (chip.dataset.clear !== undefined) { state.tags.clear(); state.q = ""; $("#search").value = ""; }
    else { const t = chip.dataset.tag; state.tags.has(t) ? state.tags.delete(t) : state.tags.add(t); }
    store.set("tags", [...state.tags]);
    route();
  });

  let timer;
  $("#search").addEventListener("input", (e) => {
    clearTimeout(timer);
    timer = setTimeout(() => { state.q = e.target.value.trim(); state._keepScroll = true; route(); }, 150);
  });

  // Theme
  const applyTheme = (t) => { document.documentElement.dataset.theme = t; store.set("theme", t); };
  applyTheme(store.get("theme", matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  $("#themeBtn").addEventListener("click", () =>
    applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));

  // Hide translations (revision mode)
  const applyHide = (on) => { document.body.classList.toggle("hide-fr", on); $("#hideBtn").classList.toggle("on", on); store.set("hide", on); };
  applyHide(store.get("hide", false));
  $("#hideBtn").addEventListener("click", () => applyHide(!document.body.classList.contains("hide-fr")));
  document.addEventListener("click", (e) => {
    const fr = e.target.closest(".ex-fr");
    if (fr && document.body.classList.contains("hide-fr")) fr.classList.toggle("shown");
  });

  // Mobile menu
  $("#menuBtn").addEventListener("click", () => document.body.classList.toggle("nav-open"));
  $("#backdrop").addEventListener("click", () => document.body.classList.remove("nav-open"));

  renderNav();
  window.addEventListener("hashchange", route);
  route();
})();
