const $ = s => document.querySelector(s), view = $("#view");
const { series, same, ruby } = EXOS;
const esc = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt()};`);
const jp = s => `<span lang="ja">${ruby(s)}</span>`;
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* navigation privée : réglages non gardés */ } };

/* ───── Réglages ───── */
const ALL = FICHES.map(f => f.id), GROUPS = [...new Set(FICHES.map(f => f.g))];
const cfg = { off: [], n: 20, prod: 50, ...load("exos", {}) }; // off = notions décochées : une nouvelle notion est cochée d'office
const chosen = () => ALL.filter(id => !cfg.off.includes(id));
let run = null;

const setFuri = on => { document.body.classList.toggle("no-furi", !on); $("#furi").setAttribute("aria-pressed", on); save("furi", on); };
$("#furi").onclick = () => setFuri(document.body.classList.contains("no-furi"));
setFuri(load("furi", true));

/* ───── Fiches ───── */
const table = t => t ? `<table>${t.map((r, i) => `<tr>${r.map((c, j) => i && j ? `<td>${jp(c)}</td>` : `<th>${jp(c)}</th>`).join("")}</tr>`).join("")}</table>` : "";
const fiche = f => `
  <p class="sens">${jp(f.sens)}</p>
  <p class="form"><b>Comment</b> ${jp(f.form)}</p>
  ${table(f.tab)}${table(f.tab2)}
  <ul class="ex">${f.ex.map(([j, t]) => `<li>${jp(j)}<small>${t}</small></li>`).join("")}</ul>
  <p class="trap"><b>Piège</b> ${jp(f.trap)}</p>`;

function showFiches() {
  view.innerHTML = GROUPS.map(g => `<h2>${g}</h2>` + FICHES.filter(f => f.g === g).map(f => `
    <details class="card"><summary><span lang="ja">${f.t}</span><small>${f.src}</small></summary>
      ${fiche(f)}<button type="button" data-train="${f.id}">S'entraîner dessus</button></details>`).join("")).join("");
}

/* ───── Exercices : réglages ───── */
function showSetup() {
  view.innerHTML = `<form id="setup">
    <fieldset><legend>Sur quoi ?</legend>
      <div class="row"><button type="button" data-all="1">Tout</button><button type="button" data-all="">Rien</button><span id="count"></span></div>
      ${GROUPS.map(g => `<h3>${g}</h3><div class="chips">${FICHES.filter(f => f.g === g).map(f =>
        `<label class="chip"><input type="checkbox" name="id" value="${f.id}" ${cfg.off.includes(f.id) ? "" : "checked"}><span lang="ja">${f.t}</span></label>`).join("")}</div>`).join("")}
    </fieldset>
    <fieldset><legend>Combien de questions ?</legend>
      <div class="chips">${[10, 20, 50, 100, 0].map(n => `<label class="chip"><input type="radio" name="n" value="${n}" ${cfg.n === n ? "checked" : ""}><span>${n || "Sans fin"}</span></label>`).join("")}</div>
    </fieldset>
    <fieldset><legend>Production ou compréhension ?</legend>
      <input type="range" name="prod" min="0" max="100" step="10" value="${cfg.prod}" aria-label="Part de production" aria-describedby="mix">
      <p id="mix"></p>
    </fieldset>
    <button class="main">Commencer</button></form>`;
  const form = $("#setup"), sync = () => {
    const d = new FormData(form);
    const ids = d.getAll("id"); cfg.off = ALL.filter(id => !ids.includes(id)); cfg.n = +d.get("n"); cfg.prod = +d.get("prod");
    const n = cfg.n || 100, p = n * cfg.prod / 100, x = cfg.n ? "" : " %";
    $("#count").textContent = `${ids.length} sur ${ALL.length}`;
    $("#mix").innerHTML = `<span><b>${p}${x}</b> production<small>français → japonais</small></span><span><b>${n - p}${x}</b> compréhension<small>japonais → français</small></span>`;
    form.elements.prod.setAttribute("aria-valuetext", `${cfg.prod} % de production`);
    $(".main").disabled = !ids.length;
    save("exos", cfg);
  };
  form.oninput = sync;
  form.onclick = e => { const b = e.target.closest("[data-all]"); if (b) { form.querySelectorAll("[name=id]").forEach(c => c.checked = !!b.dataset.all); sync(); } };
  form.onsubmit = e => { e.preventDefault(); start(chosen()); };
  sync();
}

/* ───── Exercices : série ───── */
function start(ids, list) {
  run = { ids, endless: !list && !cfg.n, list: list || series(ids, cfg.n || 20, cfg.prod), i: 0, log: [] };
  location.hash = "exos"; showQuestion();
}
function showQuestion() {
  if (run.i === run.list.length) { if (!run.endless) return showEnd(); run.list.push(...series(run.ids, 20, cfg.prod)); }
  const q = run.list[run.i], ok = run.log.filter(x => x).length;
  view.innerHTML = `
    <div class="row bar"><span>${run.i + 1}${run.endless ? "" : ` / ${run.list.length}`}</span><span class="good">✓ ${ok}</span><span class="bad">✗ ${run.i - ok}</span><button type="button" id="stop">Terminer</button></div>
    ${run.endless ? "" : `<progress max="${run.list.length}" value="${run.i}" aria-label="Avancement"></progress>`}
    <form class="card q" id="q">
      <p class="inst ${q.mode}">${q.inst}${q.reg ? ` · <b>${q.reg}</b>` : ""}</p>
      <p class="ask">${q.jpQ ? jp(q.q) : esc(q.q)}</p>
      ${q.hint ? `<p class="hint">${q.hint}</p>` : ""}
      ${q.voc.length ? `<details ${q.mode === "prod" ? "open" : ""}><summary>Vocabulaire</summary><ul class="voc">${q.voc.map(([a, b]) => `<li>${jp(a)} ${b}</li>`).join("")}</ul></details>` : ""}
      ${q.jpA ? `<input id="typed" lang="ja" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Ta réponse" placeholder="Ta réponse (ou réponds dans ta tête)">` : ""}
      <button class="main">${q.jpA ? "Vérifier" : "Voir la réponse"}</button>
    </form><div id="out" aria-live="polite"></div>`;
  $("#stop").onclick = showEnd;
  $("#q").onsubmit = e => { e.preventDefault(); showAnswer(q, $("#typed")?.value.trim() || ""); };
  // Entrée qui valide une conversion du clavier japonais ne doit pas envoyer la réponse
  if ($("#typed")) { $("#typed").onkeydown = e => { if (e.key === "Enter" && (e.isComposing || e.keyCode === 229)) e.preventDefault(); }; $("#typed").focus(); }
  else $("#q .main").focus();
}
function showAnswer(q, typed) {
  const right = typed && same(typed, q.ok), f = FICHES.find(f => f.id === q.id);
  $("#q .main").remove(); if ($("#typed")) $("#typed").disabled = true;
  $("#out").innerHTML = `<div class="card ans ${right ? "ok" : ""}">
    <p class="ask">${right ? "✅ " : ""}${q.jpA ? jp(q.a) : esc(q.a)}</p>
    ${q.jp !== q.a && q.jpA ? `<p>${jp(q.jp)}</p>` : ""}
    <p>${jp(q.why)}</p>
    ${typed && !right ? `<p class="hint">Pas identique à la réponse attendue. Si ta version se vaut (autre ordre, mot sous-entendu), compte juste.</p>` : ""}
    <details><summary>Fiche : <span lang="ja">${f.t}</span></summary>${fiche(f)}</details>
    <div class="row judge">${right ? `<button type="button" class="main" data-ok="1">Suivant</button>`
      : `<button type="button" class="bad" data-ok="">✗ Raté</button><button type="button" class="good" data-ok="1">✓ Juste</button>`}</div></div>`;
  $(".judge").onclick = e => { const b = e.target.closest("[data-ok]"); if (b) { run.log.push(!!b.dataset.ok); run.i++; showQuestion(); } };
  const b = $(right ? ".judge .main" : typed ? ".judge .bad" : ".judge .good");
  b.focus({ preventScroll: true }); $(".judge").scrollIntoView({ block: "nearest" });
}
function showEnd() {
  const done = run.list.slice(0, run.log.length), miss = done.filter((_, i) => !run.log[i]), ids = run.ids;
  const score = m => { const x = run.log.filter((_, i) => done[i].mode === m); return x.length ? `<li>${m === "prod" ? "Production" : "Compréhension"} : <b>${x.filter(Boolean).length} / ${x.length}</b></li>` : ""; };
  view.innerHTML = `<div class="card"><h2>${done.length ? `${done.length - miss.length} / ${done.length}` : "Série arrêtée"}</h2>
    <ul>${score("prod")}${score("comp")}</ul>
    <div class="row">${miss.length ? `<button type="button" class="main" id="redo">Refaire les ratées (${miss.length})</button>` : ""}<button type="button" id="again">Nouvelle série</button><button type="button" id="set">Réglages</button></div></div>
    ${miss.length ? `<h2>À revoir</h2><ul class="ex card">${miss.map(q => `<li>${jp(q.jp)}<small>${q.hint || (q.jpA ? q.q : q.a)}</small><small>${jp(q.why)}</small></li>`).join("")}</ul>` : ""}`;
  run = null;
  if (miss.length) $("#redo").onclick = () => start(ids, miss);
  $("#again").onclick = () => start(ids);
  $("#set").onclick = showSetup;
}

/* ───── Navigation ───── */
view.addEventListener("click", e => { const b = e.target.closest("[data-train]"); if (b) start([b.dataset.train]); });
function route() {
  const exos = location.hash === "#exos";
  document.querySelectorAll("nav a").forEach(a => (a.hash === "#exos") === exos ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  if (!exos) showFiches(); else if (!run) showSetup(); else if (!$("#q")) showQuestion();
  scrollTo(0, 0);
}
addEventListener("hashchange", route);
route();
