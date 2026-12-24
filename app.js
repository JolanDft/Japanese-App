const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)], view = $("#view");
const { series, same, ruby, kanji, kana } = EXOS;
const esc = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt()};`);
const jp = s => `<span lang="ja">${ruby(s)}</span>`;
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* navigation privée : rien n'est gardé */ } };
const plural = (n, w) => `${n} ${w}${n > 1 ? "s" : ""}`;
/* Recherche : sans accents, sans espaces ni tirets */
const flat = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[\s\-~〜'’・]/g, "");

const setFuri = on => { document.body.classList.toggle("no-furi", !on); $("#furi").setAttribute("aria-pressed", on); save("furi", on); };
$("#furi").onclick = () => setFuri(document.body.classList.contains("no-furi"));
setFuri(load("furi", true));

/* ───── Suivi : les 20 dernières réponses de chaque point ("1" juste, "0" raté) ───── */
const ALL = Object.keys(POINTS), stats = load("suivi", { p: {}, n: 0, ok: 0 });
const errs = []; // tests/erreurs.md : ses erreurs en test font démarrer un point plus haut
const past = id => errs.reduce((n, e) => n + (e.p === id ? e.n : 0), 0);
const hist = id => stats.p[id] || "";
const fails = h => h.split("0").length - 1;
const score = id => { const h = hist(id), p = Math.min(past(id), 3); return (fails(h) + p) / (h.length + p + 3); };
const level = id => { const h = hist(id), s = score(id); return s >= .3 ? "weak" : h.length >= 8 && s < .15 ? "good" : h.length ? "mid" : "new"; };
const weight = id => level(id) === "good" ? .5 : 1 + 5 * score(id);
const weakest = n => ALL.filter(id => score(id) >= .2).sort((a, b) => score(b) - score(a) || past(b) - past(a)).slice(0, n);
function record(tags, missed) {
  for (const t of missed.length ? missed : tags) stats.p[t] = (hist(t) + (missed.length ? "0" : "1")).slice(-20);
  stats.n++; if (!missed.length) stats.ok++;
  save("suivi", stats); navigator.storage?.persist?.();
}
fetch("tests/erreurs.md").then(r => r.ok ? r.text() : "").then(t => {
  for (const l of t.split("\n")) { const c = l.split("|").map(x => x.trim()); if (+c[1] && POINTS[c[5]]) errs.push({ n: +c[1], bad: c[2], good: c[3], rule: c[4], p: c[5] }); }
  if (page === "bilan" || page === "exos" && !run) show(); else if (page === "fiches") marks();
}).catch(() => { /* hors ligne : le suivi marche sans */ });

/* ───── Morceaux communs ───── */
const typeName = Object.fromEntries(TYPES.map(t => [t.id, t.t]));
const table = t => `<table>${t.c ? `<caption>${jp(t.c)}</caption>` : ""}${t.r.map((r, i) => `<tr>${r.map((c, j) => i && j ? `<td>${jp(c)}</td>` : `<th scope="${i ? "row" : "col"}">${jp(c)}</th>`).join("")}</tr>`).join("")}</table>`;
const examples = ex => `<ul class="ex">${ex.map(([j, t]) => `<li>${jp(j)}<small>${t}</small></li>`).join("")}</ul>`;
const useCase = c => `<p class="form">${jp(c.f)}</p>${c.r ? `<p>${jp(c.r)}</p>` : ""}${examples(c.ex)}`;
const fiche = f => `
  <p class="sens">${jp(f.sens)}</p>
  ${(f.tabs || []).map(table).join("")}
  ${f.cas.map(c => `<section><h3>${jp(c.t)}</h3>${useCase(c)}</section>`).join("")}
  ${f.pieges.length ? `<section class="traps"><h3>Pièges</h3><ul>${f.pieges.map(([a, b, w]) => `<li><span class="no">${jp(a)}</span><span class="yes">${jp(b)}</span><small>${jp(w)}</small></li>`).join("")}</ul></section>` : ""}
  <button type="button" class="main" data-train="${f.id}">S'entraîner sur cette notion</button>
  <p class="src">Cours d'Obi : ${f.src}</p>`;
const pointRow = (id, extra = "") => { const p = POINTS[id]; return `<button type="button" class="point ${p.f.g}" data-open="${p.f.id}"><span><b>${jp(p.t)}</b>${extra}</span></button>`; };
const dots = h => `<span class="dots" aria-hidden="true">${[...h.slice(-10)].map(c => `<i class="${c === "1" ? "y" : "n"}"></i>`).join("")}</span>`;

/* ───── Fiches ───── */
const index = Object.fromEntries(FICHES.map(f => [f.id, flat([f.t, f.s, f.mots, typeName[f.g], kana(f.t), ...f.cas.map(c => kanji(c.t) + kana(c.t))].join("|"))]));
const find = q => FICHES.filter(f => index[f.id].includes(flat(q)));
/* Le cas précis qui répond à la recherche, s'il y en a un */
const hit = (f, q) => f.cas.length > 1 && f.cas.find(c => flat(c.t + kana(c.t)).includes(flat(q)));
let filter = "", query = "";

function showFiches(open) {
  view.innerHTML = `
    <div class="finder">
      <input type="search" id="find" placeholder="Chercher : tai, vouloir, が…" aria-label="Chercher une fiche" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search">
      <div class="types" role="group" aria-label="Types de fiches">${TYPES.map(t => `<button type="button" class="type ${t.id}" data-type="${t.id}" aria-pressed="${filter === t.id}">${jp(t.t)}</button>`).join("")}</div>
    </div><div id="list"></div>`;
  const input = $("#find"); input.value = query;
  input.oninput = () => { query = input.value; list(); };
  $(".types").onclick = e => { const b = e.target.closest("[data-type]"); if (!b) return; filter = filter === b.dataset.type ? "" : b.dataset.type; $$("[data-type]").forEach(x => x.setAttribute("aria-pressed", x.dataset.type === filter)); list(); };
  list(); if (open) openFiche(open);
}
function list() {
  const q = query.trim(), found = q ? find(q) : FICHES, types = TYPES.filter(t => (!filter || t.id === filter) && found.some(f => f.g === t.id));
  $("#list").innerHTML = types.map(t => `<section><h2 class="${t.id}">${jp(t.t)}</h2><div class="panel">${found.filter(f => f.g === t.id).map(f => {
    const c = q && hit(f, q);
    return `<details name="fiche" class="fiche ${f.g}" id="f-${f.id}"><summary><span class="name"><b lang="ja">${f.t}</b><small>${c ? jp(c.t) : f.s}</small></span></summary><div class="body"></div></details>`;
  }).join("")}</div></section>`).join("") || `<p class="empty">Rien trouvé pour « ${esc(q)} ». Essaie un mot français, du japonais ou des rōmaji.</p>`;
  marks();
}
const marks = () => FICHES.forEach(f => $(`#f-${f.id}`)?.classList.toggle("weak", f.cas.some(c => level(`${f.id}.${c.k}`) === "weak")));
/* Une seule fiche ouverte : <details name> le fait déjà, la boucle sert aux navigateurs plus anciens */
view.addEventListener("toggle", e => {
  const d = e.target; if (!d.matches?.(".fiche") || !d.open) return;
  const b = $(".body", d); if (!b.innerHTML) b.innerHTML = fiche(FICHES.find(f => d.id === `f-${f.id}`));
  $$(".fiche[open]").forEach(x => { if (x !== d) x.open = false; });
  d.scrollIntoView({ block: "start" });
}, true);
function openFiche(id) { const d = $(`#f-${id}`); if (d) d.open = true; }

/* ───── Exercices : réglages ───── */
const cfg = { mode: "tout", on: [], n: 20, prod: 50, ...load("reglages", {}) };
cfg.on = cfg.on.filter(id => FICHES.some(f => f.id === id));
const target = () => cfg.mode === "tout" ? ALL : cfg.mode === "faible" ? weakest(8) : FICHES.filter(f => cfg.on.includes(f.id)).flatMap(f => f.cas.map(c => `${f.id}.${c.k}`));
let run = null;

function showSetup() {
  const weak = weakest(8), MODES = [["tout", "Tout mélanger", "Les points fragiles reviennent plus souvent"], ["faible", "Mes points faibles", weak.length ? `${plural(weak.length, "point")} à travailler` : "Rien à signaler pour l'instant"], ["choix", "Je choisis", "Une ou plusieurs notions"]];
  if (cfg.mode === "faible" && !weak.length) cfg.mode = "tout";
  view.innerHTML = `<form id="setup">
    <fieldset><legend>Sur quoi ?</legend>
      <div class="modes">${MODES.map(([v, t, s]) => `<label class="mode"><input type="radio" name="mode" value="${v}" ${cfg.mode === v ? "checked" : ""} ${v === "faible" && !weak.length ? "disabled" : ""}><span><b>${t}</b><small>${s}</small></span></label>`).join("")}</div>
      <div id="weak" class="panel">${weak.map(id => pointRow(id)).join("")}</div>
      <div id="choice">
        <div id="picked"></div>
        <input type="search" id="find" placeholder="Chercher une notion" aria-label="Chercher une notion" autocomplete="off" autocapitalize="off" spellcheck="false">
        ${TYPES.map(t => `<details class="pick ${t.id}" ${FICHES.some(f => f.g === t.id && cfg.on.includes(f.id)) ? "open" : ""}><summary><b>${jp(t.t)}</b><small data-count="${t.id}"></small></summary>
          <button type="button" class="link" data-all="${t.id}"></button>
          ${FICHES.filter(f => f.g === t.id).map(f => `<label class="check" data-f="${f.id}"><input type="checkbox" name="on" value="${f.id}" ${cfg.on.includes(f.id) ? "checked" : ""}><span><b lang="ja">${f.t}</b><small>${f.s}</small></span></label>`).join("")}</details>`).join("")}
      </div>
    </fieldset>
    <fieldset><legend>Combien de questions ?</legend>
      <div class="seg">${[10, 20, 50, 100, 0].map(n => `<label><input type="radio" name="n" value="${n}" ${cfg.n === n ? "checked" : ""}><span>${n || "Sans fin"}</span></label>`).join("")}</div>
    </fieldset>
    <fieldset><legend>Dans quel sens ?</legend>
      <input type="range" name="prod" min="0" max="100" step="10" value="${cfg.prod}" aria-label="Part de production" aria-describedby="mix">
      <p id="mix"></p>
    </fieldset>
    <div class="go"><button class="main" id="start">Commencer</button></div></form>`;
  const form = $("#setup"), sync = () => {
    const d = new FormData(form); cfg.mode = d.get("mode"); cfg.on = d.getAll("on"); cfg.n = +d.get("n"); cfg.prod = +d.get("prod");
    $("#weak").hidden = cfg.mode !== "faible"; $("#choice").hidden = cfg.mode !== "choix";
    for (const t of TYPES) { const all = FICHES.filter(f => f.g === t.id), n = all.filter(f => cfg.on.includes(f.id)).length; $(`[data-count=${t.id}]`).textContent = n ? `${n} sur ${all.length}` : all.length; $(`[data-all=${t.id}]`).textContent = n === all.length ? "Tout décocher" : "Tout cocher"; }
    $("#picked").innerHTML = cfg.on.map(id => FICHES.find(f => f.id === id)).map(f => `<button type="button" class="tag ${f.g}" data-off="${f.id}" aria-label="Retirer ${f.t}"><span lang="ja">${f.t}</span></button>`).join("");
    const n = cfg.n || 100, p = n * cfg.prod / 100, x = cfg.n ? "" : " %";
    $("#mix").innerHTML = `<span><b>${p}${x}</b> à produire<small>français → japonais</small></span><span><b>${n - p}${x}</b> à comprendre<small>japonais → français</small></span>`;
    form.elements.prod.setAttribute("aria-valuetext", `${cfg.prod} % de production`);
    $("#start").disabled = !target().length; $("#start").textContent = target().length ? "Commencer" : "Choisis au moins une notion";
    save("reglages", cfg);
  };
  form.oninput = e => {
    if (e.target.id !== "find") return sync();
    const q = e.target.value.trim(), ids = find(q).map(f => f.id);
    $$(".check", form).forEach(l => l.hidden = !!q && !ids.includes(l.dataset.f));
    $$(".pick", form).forEach(d => { const any = $$(".check", d).some(l => !l.hidden); d.hidden = !any; d.open = q ? any : $$(":checked", d).length > 0; });
  };
  form.onkeydown = e => { if (e.key === "Enter" && e.target.id === "find") e.preventDefault(); };
  form.onclick = e => {
    const a = e.target.closest("[data-all]"), o = e.target.closest("[data-off]");
    if (a) { const c = $$("input", a.closest(".pick")), all = c.every(x => x.checked); c.forEach(x => x.checked = !all); sync(); }
    if (o) { $(`[name=on][value=${o.dataset.off}]`).checked = false; sync(); }
  };
  form.onsubmit = e => { e.preventDefault(); if (target().length) start(); };
  sync();
}

/* ───── Exercices : série ───── */
const draw = n => series(run.points, n, cfg.prod, weight);
function start(list) {
  run = { points: run?.points || target(), endless: !list && !cfg.n, i: 0, log: [] };
  run.list = list || draw(cfg.n || 20); show();
}
function showQuestion() {
  if (run.i === run.list.length) { if (!run.endless) return showEnd(); run.list.push(...draw(20)); }
  const q = run.list[run.i], total = run.endless ? "" : ` / ${run.list.length}`;
  const inst = { trad: "Traduis en japonais", trou: "Complète la phrase", comp: "Traduis en français" }[q.kind];
  const gaps = q.parts && q.parts.map((p, i) => typeof p === "string" ? jp(p) : `<input class="gap ${p.dict ? "verb" : ""}" lang="ja" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="next" aria-label="${p.dict ? `Conjugue ${kanji(p.dict)}` : "Particule"}" placeholder="${p.dict ? kanji(p.dict) : "?"}" data-i="${i}">`).join("");
  view.innerHTML = `
    <div class="bar"><button type="button" id="stop">Arrêter</button>${run.endless ? "<span></span>" : `<progress max="${run.list.length}" value="${run.i}" aria-label="Avancement"></progress>`}<span>${run.i + 1}${total}</span></div>
    <form id="q">
      <p class="inst"><b>${inst}</b>${q.kind === "trad" ? `<span>${q.reg}</span>` : ""}</p>
      ${q.kind === "comp" ? `<p class="ask sel">${jp(q.jp)}</p>` : q.kind === "trad" ? `<p class="ask sel">${esc(q.fr)}</p>` : `<p class="ask gaps sel">${gaps}</p><p class="tr sel">${esc(q.fr)}</p>`}
      ${q.voc.length ? `<details class="voc" ${q.mode === "prod" ? "open" : ""}><summary>Vocabulaire</summary><ul class="sel">${q.voc.map(([a, b]) => `<li>${jp(a)} <small>${b}</small></li>`).join("")}</ul></details>` : ""}
      ${q.kind === "trad" ? `<textarea id="typed" rows="2" lang="ja" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" aria-label="Ta réponse" placeholder="Écris ta réponse, ou dis-la dans ta tête"></textarea>` : ""}
      <div class="go"><button class="main">${q.mode === "prod" ? "Vérifier" : "Voir la réponse"}</button></div>
    </form><div id="out" aria-live="polite"></div>`;
  $("#stop").onclick = showEnd;
  const fields = $$("#typed, .gap"), form = $("#q");
  // Entrée valide aussi une conversion du clavier japonais : ne rien envoyer dans ce cas
  form.onkeydown = e => { if (e.key !== "Enter" || e.target.tagName === "BUTTON" || e.target.tagName === "SUMMARY") return; const c = e.isComposing || e.keyCode === 229; e.preventDefault(); if (c) return; const next = fields[fields.indexOf(e.target) + 1]; next ? next.focus() : form.requestSubmit(); };
  form.onsubmit = e => { e.preventDefault(); if (!run.done) showAnswer(q, fields); };
  run.done = false; scrollTo(0, 0); (fields[0] || $(".go .main")).focus({ preventScroll: true });
}
function showAnswer(q, fields) {
  run.done = true; fields.forEach(f => { f.readOnly = true; f.blur(); });
  const typed = fields.some(f => f.value.trim());
  if (q.kind === "trou" && typed) fields.forEach(f => f.classList.add(same(f.value, q.parts[f.dataset.i].ok) ? "yes" : "no"));
  const right = q.kind === "trad" ? typed && same(fields[0].value, q.ok) : q.kind === "trou" && typed && fields.every(f => f.classList.contains("yes"));
  $("#q .go").remove(); $("#q .voc")?.removeAttribute("open");
  const points = q.tags.map(t => POINTS[t] && t).filter(Boolean);
  $("#out").innerHTML = `<div class="answer ${right ? "ok" : ""}">
      <p class="inst"><b>${right ? "Juste !" : "Réponse"}</b></p>
      <p class="ask sel">${q.kind === "comp" ? esc(q.fr) : jp(q.jp)}</p>
      ${q.note ? `<p>${jp(q.note)}</p>` : ""}
      ${typed && !right ? `<p class="hint">Pas mot pour mot la réponse attendue. Autre ordre ou mot sous-entendu ? Compte juste.</p>` : ""}
      <h3>Dans cette phrase</h3>
      <div class="panel">${points.map(t => { const p = POINTS[t]; return `<details class="point ${p.f.g}"><summary><span><b>${jp(p.t)}</b><small>${jp(p.r || p.f.sens)}</small></span></summary><div class="body">${useCase(p.f.cas.find(c => c.k === p.k))}</div></details>`; }).join("")}</div></div>
    <div class="go judge">${right ? `<button type="button" class="main" data-ok="1">Suivant</button>` : `<button type="button" class="bad" data-ok="">Raté</button><button type="button" class="good" data-ok="1">Juste</button>`}</div>`;
  const next = missed => { record(points, missed); run.log.push(missed); run.i++; showQuestion(); };
  $(".judge").onclick = e => {
    const b = e.target.closest("[data-ok]"); if (!b) return;
    if (b.dataset.ok) return next([]);
    // Raté : on demande ce qui a coincé, pour que le bilan vise juste
    $(".judge").outerHTML = `<form class="go blame"><fieldset><legend>Qu'est-ce qui a coincé ?</legend>${points.map(t => `<label class="tag ${POINTS[t].f.g}"><input type="checkbox" value="${t}"><span>${jp(POINTS[t].t)}</span></label>`).join("")}</fieldset><button class="main">Suivant</button></form>`;
    $(".blame").onsubmit = e => { e.preventDefault(); const c = $$(":checked", e.target).map(x => x.value); next(c.length ? c : [q.id]); };
    $(".blame .main").focus({ preventScroll: true });
  };
  $(right ? ".judge .main" : typed ? ".judge .bad" : ".judge .good").focus({ preventScroll: true });
  $("#out").scrollIntoView({ block: "nearest" });
}
function showEnd() {
  const { log, list, points } = run, done = list.slice(0, log.length), miss = done.filter((_, i) => log[i].length), ok = done.length - miss.length;
  if (!done.length) { run = null; return show(); }
  const why = {}; log.flat().forEach(t => why[t] = (why[t] || 0) + 1); const top = Object.keys(why).sort((a, b) => why[b] - why[a]).slice(0, 5);
  view.innerHTML = `<section class="end">
      <p class="big">${ok}<span> / ${done.length}</span></p>
      <p>${miss.length ? `${plural(miss.length, "phrase")} à reprendre.` : "Tout juste."}</p>
      <div class="stack">${miss.length ? `<button type="button" class="main" id="redo">Refaire ${miss.length > 1 ? `mes ${miss.length} erreurs` : "mon erreur"}</button>` : ""}
        <button type="button" class="${miss.length ? "" : "main"}" id="more">${cfg.n ? `${cfg.n} nouvelles questions` : "Nouvelles questions"}</button>
        <button type="button" id="other">Changer les réglages</button></div></section>
    ${top.length ? `<h2>Ce qui a coincé</h2><div class="panel">${top.map(t => pointRow(t, `<small>${plural(why[t], "fois").replace("foiss", "fois")}</small>`)).join("")}</div>` : ""}
    ${miss.length ? `<h2>Phrases ratées</h2><ul class="ex panel sel">${miss.map(q => `<li>${jp(q.jp)}<small>${esc(q.fr)}</small></li>`).join("")}</ul>` : ""}`;
  run = null; document.body.classList.remove("busy"); scrollTo(0, 0);
  const again = l => { run = { points }; start(l); };
  if (miss.length) $("#redo").onclick = () => again(miss);
  $("#more").onclick = () => again();
  $("#other").onclick = show;
}

/* ───── Bilan ───── */
/* Progression : première moitié des réponses contre la seconde */
function trend(h) { if (h.length < 6) return ""; const m = h.length >> 1, r = s => 1 - fails(s) / s.length, d = r(h.slice(m)) - r(h.slice(0, m)); return d > .15 ? "en progrès" : d < -.15 ? "en baisse" : "stable"; }
function showBilan() {
  const top = weakest(5), good = ALL.filter(id => level(id) === "good");
  const detail = id => { const h = hist(id), n = past(id), t = trend(h); return `<small>${[h && `${fails(h)} ratée${fails(h) > 1 ? "s" : ""} sur ${h.length}`, n && `${n} fois en test`, t].filter(Boolean).join(" · ")}</small>${dots(h)}`; };
  view.innerHTML = `
    ${stats.n ? `<section class="totals"><p><b>${stats.n}</b>phrases travaillées</p><p><b>${Math.round(100 * stats.ok / stats.n)} %</b>justes</p><p><b>${good.length}</b>${good.length > 1 ? "points acquis" : "point acquis"} sur ${ALL.length}</p></section>`
      : `<p class="empty">Fais une première série : tes points faibles et tes progrès s'afficheront ici.</p>`}
    ${top.length ? `<h2>À travailler en premier</h2><div class="panel">${top.map(id => pointRow(id, detail(id))).join("")}</div><button type="button" class="main wide" id="weakgo">M'entraîner sur mes points faibles</button>` : ""}
    <h2>Par type</h2><div class="panel">${TYPES.map(t => {
      const ids = ALL.filter(id => POINTS[id].f.g === t.id), n = k => ids.filter(id => level(id) === k).length, [g, m, w] = [n("good"), n("mid"), n("weak")];
      return `<div class="type-row ${t.id}"><b>${jp(t.t)}</b><small>${[g && plural(g, "acquis").replace("acquiss", "acquis"), m && `${m} en cours`, w && `${w} à travailler`, ids.length - g - m - w && `${ids.length - g - m - w} pas vu${ids.length - g - m - w > 1 ? "s" : ""}`].filter(Boolean).join(" · ")}</small><span class="meter" aria-hidden="true"><i class="g" style="flex:${g}"></i><i class="m" style="flex:${m}"></i><i class="w" style="flex:${w}"></i><i style="flex:${ids.length - g - m - w}"></i></span></div>`;
    }).join("")}</div>
    ${good.length ? `<details class="fold"><summary>Voir les ${good.length > 1 ? `${good.length} points acquis` : "points acquis"}</summary><div class="panel">${good.map(id => pointRow(id)).join("")}</div></details>` : ""}
    ${errs.length ? `<h2>Mes erreurs dans les tests</h2><ul class="panel traps">${errs.slice().sort((a, b) => b.n - a.n).slice(0, 10).map(e => `<li><span class="no" lang="ja">${esc(e.bad)}</span><span class="yes" lang="ja">${esc(e.good)}</span><small>${esc(e.rule)} · ${e.n} fois</small></li>`).join("")}</ul>` : ""}
    <p class="src">Le bilan est gardé dans ce navigateur, sur cet appareil.</p>`;
  if (top.length) $("#weakgo").onclick = () => { run = null; cfg.mode = "faible"; go("exos"); };
}

/* ───── Navigation ───── */
const TITLES = { fiches: "Fiches", exos: "Exercices", bilan: "Bilan" };
let page = "";
function show(open) {
  page = TITLES[location.hash.slice(1)] ? location.hash.slice(1) : "fiches";
  const busy = page === "exos" && !!run;
  document.body.classList.toggle("busy", busy); $("#title").textContent = TITLES[page];
  $$("[data-page]").forEach(b => b.dataset.page === page ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
  scrollTo(0, 0);
  if (page === "fiches") showFiches(typeof open === "string" ? open : ""); else if (page === "bilan") showBilan(); else if (busy) showQuestion(); else showSetup();
}
let opening = "";
function go(p, open = "") { opening = open; if (location.hash === "#" + p) show(open); else location.hash = p; }
$("nav").onclick = e => { const b = e.target.closest("[data-page]"); if (b) go(b.dataset.page); };
view.addEventListener("click", e => {
  const t = e.target.closest("[data-train]"), o = e.target.closest("[data-open]");
  if (t) { run = null; cfg.mode = "choix"; cfg.on = [t.dataset.train]; go("exos"); }
  if (o) { query = filter = ""; go("fiches", o.dataset.open); }
});
addEventListener("hashchange", () => { show(opening); opening = ""; });
show();

/* ───── Version : la date de mise en ligne (UTC), lue dans le ?v= de ce fichier ───── */
const VERSION = document.currentScript.src.split("v=")[1], update = $("#update");
$("#version").textContent = "Version du " + new Date(VERSION.replace(/(....)(..)(..)(..)(..)/, "$1-$2-$3T$4:$5Z")).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" });
/* Le navigateur garde la page 10 minutes : "reload" va chercher la vraie et remplace celle qu'il avait gardée */
async function checkVersion(asked) {
  let last;
  try { last = (await (await fetch(location.pathname + location.search, { cache: "reload" })).text()).match(/app\.js\?v=(\d+)/)[1]; }
  catch { if (asked) update.textContent = "Pas de connexion, réessayer"; return; }
  if (last <= VERSION) { update.textContent = "À jour ✓"; return; }
  update.textContent = "Mettre à jour";
  // Jamais pendant une série, et une seule fois tout seul par version, pour ne pas recharger en boucle
  let tried = true; try { tried = sessionStorage.getItem("maj") === last; sessionStorage.setItem("maj", last); } catch { /* stockage bloqué : le bouton suffit */ }
  if (asked || !run && !tried) location.reload();
}
update.onclick = () => { update.textContent = "Vérification…"; checkVersion(true); };
document.addEventListener("visibilitychange", () => { if (!document.hidden) checkVersion(); });
checkVersion();
