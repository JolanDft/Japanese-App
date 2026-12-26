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
/* p : toutes réponses, m : par sens, g : les 60 dernières par sens, s : dernier jour vu, l : dernier jour travaillé hors test */
const ALL = Object.keys(POINTS), stats = { p: {}, n: 0, ok: 0, m: { prod: {}, comp: {} }, g: { prod: "", comp: "" }, s: {}, l: {}, ...load("suivi", {}) };
const errs = []; // tests/erreurs.md : ses erreurs en test font démarrer un point plus haut
const past = id => errs.reduce((n, e) => n + (e.p === id ? e.n : 0), 0);
const hist = id => stats.p[id] || "";
const fails = h => h.split("0").length - 1;
const score = id => { const h = hist(id), p = Math.min(past(id), 3); return (fails(h) + p) / (h.length + p + 3); };
const level = id => { const h = hist(id), s = score(id); return s >= .3 ? "weak" : h.length >= 8 && s < .15 ? "good" : h.length ? "mid" : "new"; };
const weight = id => level(id) === "good" ? .5 : 1 + 5 * score(id);
const weakest = n => ALL.filter(id => score(id) >= .2).sort((a, b) => score(b) - score(a) || past(b) - past(a)).slice(0, n);
function record(q, tags, missed) {
  const ok = !missed.length, d = today(), n = JEU.num(JEU.key()), bit = ok ? "1" : "0", frail = weakest(8);
  if (ok && (!frail.length || tags.some(t => frail.includes(t)))) d.w++;
  for (const t of ok ? tags : missed) { stats.p[t] = (hist(t) + bit).slice(-20); stats.m[q.mode][t] = ((stats.m[q.mode][t] || "") + bit).slice(-10); }
  for (const t of tags) stats.s[t] = n;
  stats.g[q.mode] = (stats.g[q.mode] + bit).slice(-60);
  stats.n++; d.n++; d[q.mode === "prod" ? "pn" : "cn"]++;
  if (ok) { stats.ok++; d.ok++; d[q.mode === "prod" ? "pok" : "cok"]++; }
  if (!run.test) { stats.l[q.id] = n; d.f++; }
  combo = ok ? combo + 1 : 0; d.b = Math.max(d.b, combo);
  save("suivi", stats); gain(JEU.gain(q.mode, ok)); settle(); navigator.storage?.persist?.();
}

/* ───── Journal : temps, XP, quêtes, série (règles dans jeu.js) ───── */
const J = { xp: 0, start: JEU.key(), q: {}, d: {}, ...load("journal", {}) };
let combo = 0;
const today = () => J.d[JEU.key()] ||= JEU.blank();
const serie = () => JEU.streak(J.d, JEU.key());
const toast = t => { const p = document.createElement("p"); p.innerHTML = t; $("#toasts").append(p); setTimeout(() => p.remove(), 3500); };
function gain(xp) {
  const before = JEU.level(J.xp).n; J.xp += xp; today().xp += xp; if (run) run.xp += xp;
  const { n } = JEU.level(J.xp); if (n > before) toast(`<b>Niveau ${n} !</b>`);
  save("journal", J);
}
function settle() { for (const q of JEU.quests(J, JEU.key())) if (q.done && !J.q[q.key]) { J.q[q.key] = 1; toast(`<b>Quête finie</b> ${q.text} <b>+${q.xp} XP</b>`); gain(q.xp); } }
/* Temps d'étude : une série en cours ou une fiche ouverte, et un geste depuis moins de 90 s. Une fiche compte comme relue après 10 s. */
let touched = Date.now(), reading = "", since = 0;
for (const t of ["pointerdown", "keydown", "input", "scroll"]) addEventListener(t, () => touched = Date.now(), { passive: true, capture: true });
setInterval(() => {
  const f = page === "fiches" && $(".fiche[open]")?.id.slice(2);
  if (document.hidden || Date.now() - touched > 9e4 || !f && !(run && page === "exos")) return;
  const d = today(); d.s += 5;
  since = f && f === reading ? since + 5 : 0; reading = f;
  if (since === 10) { if (!d.r.includes(f)) d.r.push(f); for (const c of FICHES.find(x => x.id === f).cas) stats.l[`${f}.${c.k}`] = JEU.num(JEU.key()); save("suivi", stats); }
  save("journal", J); settle();
}, 5000);
/* Deux onglets ouverts : reprendre ce que l'autre vient d'écrire */
addEventListener("storage", e => { if (e.key === "journal") Object.assign(J, load("journal", {})); if (e.key === "suivi") Object.assign(stats, load("suivi", {})); });

fetch("tests/erreurs.md").then(r => r.ok ? r.text() : "").then(t => {
  for (const l of t.split("\n")) { const c = l.split("|").map(x => x.trim()); if (+c[1] && POINTS[c[5]]) errs.push({ n: +c[1], bad: c[2], good: c[3], rule: c[4], p: c[5] }); }
  if (page === "bilan" || page === "jour" || page === "exos" && !run) show(); else if (page === "fiches") marks();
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
const draw = n => { const l = series(run.points, n, cfg.prod, weight); save("mots", EXOS.vus); return l; };
function start(list) {
  run = { points: run?.points || target(), endless: !list && !cfg.n, i: 0, log: [], xp: 0 };
  run.list = list || draw(cfg.n || 20); show();
}
function showQuestion() {
  if (run.i === run.list.length) { if (!run.endless) return showEnd(); run.list.push(...draw(20)); }
  const q = run.list[run.i], total = run.endless ? "" : ` / ${run.list.length}`;
  const inst = { trad: "Traduis en japonais", trou: "Complète la phrase", comp: "Traduis en français" }[q.kind];
  const gaps = q.parts && q.parts.map((p, i) => typeof p === "string" ? jp(p) : `<input class="gap ${p.dict ? "verb" : ""}" lang="ja" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="next" aria-label="${p.dict ? `Conjugue ${kanji(p.dict)}` : "Particule"}" placeholder="${p.dict ? kanji(p.dict) : "?"}" data-i="${i}">`).join("");
  view.innerHTML = `
    <div class="bar"><button type="button" id="stop">${run.test ? "Pause" : "Arrêter"}</button>${run.endless ? "<span></span>" : `<progress max="${run.list.length}" value="${run.i}" aria-label="Avancement"></progress>`}<span>${run.i + 1}${total}</span></div>
    <form id="q">
      <p class="inst" tabindex="-1"><b>${inst}</b>${q.kind === "trad" ? `<span>${q.reg}</span>` : ""}</p>
      ${q.kind === "comp" ? `<p class="ask sel">${jp(q.jp)}</p>` : q.kind === "trad" ? `<p class="ask sel">${esc(q.fr)}</p>` : `<p class="ask gaps sel">${gaps}</p><p class="tr sel">${esc(q.fr)}</p>`}
      ${q.voc.length ? `<details class="voc" ${q.mode === "prod" ? "open" : ""}><summary>Vocabulaire</summary><ul class="sel">${q.voc.map(([a, b]) => `<li>${jp(a)} <small>${b}</small></li>`).join("")}</ul></details>` : ""}
      ${q.kind === "trou" ? "" : `<textarea id="typed" rows="2" lang="${q.kind === "comp" ? "fr" : "ja"}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" aria-label="Ta réponse" placeholder="${q.kind === "comp" ? "Écris ta traduction, ou dis-la dans ta tête" : run.test ? "Écris ta réponse" : "Écris ta réponse, ou dis-la dans ta tête"}"></textarea>`}
      <div class="go"><button class="main"></button></div>
    </form><div id="out" aria-live="polite"></div>`;
  $("#stop").onclick = run.test ? () => { run = null; go("jour"); } : showEnd;
  const fields = $$("#typed, .gap"), form = $("#q");
  // Entrée valide aussi une conversion du clavier japonais : ne rien envoyer dans ce cas
  form.onkeydown = e => { if (e.key !== "Enter" || e.target.tagName === "BUTTON" || e.target.tagName === "SUMMARY") return; const c = e.isComposing || e.keyCode === 229; e.preventDefault(); if (c) return; const next = fields[fields.indexOf(e.target) + 1]; next ? next.focus() : form.requestSubmit(); };
  form.onsubmit = e => { e.preventDefault(); if (!run.done) showAnswer(q, fields); };
  // Le bouton dit ce qui va se passer : rien d'écrit au test = compté raté
  const label = () => $("#q .main").textContent = fields.some(f => f.value.trim()) ? "Vérifier" : run.test && q.mode === "prod" ? "Je ne sais pas" : "Voir la réponse";
  form.oninput = label; label();
  // Au doigt, le clavier ne s'ouvre pas tout seul : on lit la phrase d'abord
  run.done = false; scrollTo(0, 0); (matchMedia("(pointer: fine)").matches ? fields[0] : $("#q .inst")).focus({ preventScroll: true });
}
/* Clavier ouvert : la phrase reste visible, avec la case et le bouton si la place le permet. L'iPhone fait défiler la page tout seul, on la recale. */
const seen = visualViewport;
function frame() {
  const kb = Math.max(0, innerHeight - seen.height), f = document.activeElement, open = kb > 150 && !!f?.matches("#typed, .gap") && !f.readOnly;
  document.body.classList.toggle("kb", open); document.body.style.setProperty("--kb", open ? `${kb}px` : "0px"); if (!open) return;
  const y = (el, side) => el.getBoundingClientRect()[side] + scrollY, ask = y($("#q .ask"), "top") - 8, under = el => Math.max(0, y(el, "bottom") + 8 - seen.height), all = under($("#q .main"));
  scrollTo(0, all <= ask ? all : Math.max(ask, under(f)));
}
seen.addEventListener("resize", frame);
view.addEventListener("focusin", e => { if (e.target.matches("#typed, .gap")) setTimeout(frame, 350); });
view.addEventListener("focusout", () => setTimeout(frame, 50));

/* Mot à mot : ce que veut dire chaque morceau, sa forme et le rôle de la particule */
const literal = l => `<ul class="lit sel">${l.map(x => `<li><b lang="ja">${esc(x.w)}</b><small>${[x.lex ? `${jp(esc(x.lex))}${x.sens ? ` = ${esc(x.sens)}` : ""}` : "mot que l'app ne connaît pas", x.forme && esc(x.forme), x.role && jp(esc(x.role))].filter(Boolean).join("<br>")}</small></li>`).join("")}</ul>`;
function showAnswer(q, fields) {
  run.done = true; fields.forEach(f => { f.readOnly = true; f.blur(); });
  const typed = fields.some(f => f.value.trim()), skipped = run.test && q.mode === "prod" && !typed; // au test, une rédaction laissée vide est ratée
  const mine = q.kind === "trou" ? q.parts.map((p, i) => typeof p === "string" ? kanji(p) : fields.find(f => +f.dataset.i === i).value.trim() || "…").join("") : fields[0].value.trim();
  const verdict = !typed ? null : q.kind === "trad" ? JUGE.ja(mine, q) : q.kind === "comp" ? JUGE.fr(mine, q) : JUGE.trou(fields.map(f => [+f.dataset.i, f.value]), q), v = verdict?.v;
  if (q.kind === "trou" && typed) fields.forEach(f => f.classList.add(same(f.value, q.parts[f.dataset.i].ok) ? "yes" : "no"));
  const right = v === "ok", exact = q.kind !== "trad" || same(mine, q.ok);
  $("#q .go").remove(); $("#q .voc")?.removeAttribute("open");
  const notes = l => l.length ? `<ul class="notes sel">${l.map(n => `<li>${n.bad ? `<span class="${n.hard > 0 ? "no" : ""}" ${q.mode === "prod" ? `lang="ja"` : ""}>${esc(n.bad)}</span>` : ""}${n.good ? `<span class="${n.hard < 1 && n.bad ? "" : n.bad || q.mode === "prod" ? "yes" : "lack"}" ${q.mode === "prod" ? `lang="ja"` : ""}>${esc(n.good)}</span>` : ""}<small>${jp(esc(n.why))}</small></li>`).join("")}</ul>` : "";
  const points = q.tags.map(t => POINTS[t] && t).filter(Boolean);
  const list = points.map(t => { const p = POINTS[t]; return `<details class="point ${p.f.g}"><summary><span><b>${jp(p.t)}</b><small>${jp(p.r || p.f.sens)}</small></span></summary><div class="body">${useCase(p.f.cas.find(c => c.k === p.k))}</div></details>`; }).join("");
  $("#out").innerHTML = `<div class="answer ${{ ok: "ok", no: "ko" }[v] || ""}">
      <p class="inst"><b>${{ ok: "Juste !", no: "Pas tout à fait", "?": "À vérifier" }[v] || "Réponse"}</b></p>
      ${typed && !right ? `<p class="mine sel"><small>Ta réponse</small><span ${q.mode === "prod" ? `lang="ja"` : ""}>${esc(mine)}</span></p>
      ${notes(verdict.notes)}<small>Réponse modèle</small>` : ""}
      <p class="ask sel">${q.kind === "comp" ? esc(q.fr) : jp(q.jp)}</p>
      ${right && !exact ? `<p class="hint">Tu l'as dit autrement que le modèle, et c'est juste aussi.</p>${notes(verdict.notes)}` : ""}
      ${q.note ? `<p>${jp(q.note)}</p>` : ""}
      ${skipped ? `<p class="hint">Pas de réponse : comptée ratée.</p>` : ""}
      <details class="fold" ${v === "?" ? "open" : ""}><summary>Mot à mot</summary>${q.mode === "prod" && typed && !right ? `<h3>Ta phrase</h3>${literal(JUGE.mots(q, mine))}<h3>Le modèle</h3>` : ""}${literal(JUGE.mots(q))}</details>
      ${typed ? `<details class="fold"><summary>Les notions de la phrase</summary><div class="panel">${list}</div></details>` : `<h3>Dans cette phrase</h3><div class="panel">${list}</div>`}</div>
    <div class="go judge">${right ? `<button type="button" class="main" data-ok="1">Suivant</button>` : v === "no" ? `<button type="button" data-ok="1">C'était juste</button><button type="button" class="main" data-ok="">Suivant</button>` : `<button type="button" class="bad" data-ok="">Raté</button><button type="button" class="good" data-ok="1">Juste</button>`}</div>`;
  const next = missed => { record(q, points, missed); run.log.push(missed); run.i++; if (run.test) save("test", run); showQuestion(); };
  // Raté : on demande ce qui a coincé, pour que le bilan vise juste
  const blame = () => {
    $(".judge").outerHTML = `<form class="go blame"><fieldset><legend>Qu'est-ce qui a coincé ?</legend>${points.map(t => `<label class="tag ${POINTS[t].f.g}"><input type="checkbox" value="${t}"><span>${jp(POINTS[t].t)}</span></label>`).join("")}</fieldset><button class="main">Suivant</button></form>`;
    $(".blame").onsubmit = e => { e.preventDefault(); const c = $$(":checked", e.target).map(x => x.value); next(c.length ? c : [q.id]); };
    $(".blame .main").focus({ preventScroll: true });
  };
  const found = v === "no" ? [...new Set(verdict.notes.map(n => n.p).filter(p => POINTS[p]))] : []; // l'app sait déjà ce qui a coincé : rien à demander
  $(".judge").onclick = e => { const b = e.target.closest("[data-ok]"); if (b) b.dataset.ok ? next([]) : found.length ? next(found) : blame(); };
  if (skipped) blame(); else ($(".judge .main") || $(typed ? ".judge .bad" : ".judge .good")).focus({ preventScroll: true });
  $("#out").scrollIntoView({ block: right || !typed ? "nearest" : "start" });
}
function showEnd() {
  const { log, list, points, test } = run, done = list.slice(0, log.length), miss = done.filter((_, i) => log[i].length), ok = done.length - miss.length;
  if (!done.length) { run = null; return show(); }
  const extra = test ? finishTest(ok, done.length) : [], n = test && JEU.streak(J.d, test), xp = run.xp;
  const why = {}; log.flat().forEach(t => why[t] = (why[t] || 0) + 1); const top = Object.keys(why).sort((a, b) => why[b] - why[a]).slice(0, 5);
  view.innerHTML = `<section class="end">
      ${test ? `<p class="seal" lang="ja" aria-hidden="true">済</p><h2>Test du jour fini, ${plural(n, "jour")} d'affilée</h2>` : ""}
      <p class="big">${ok}<span> / ${done.length}</span></p>
      <p>${miss.length ? `${plural(miss.length, "phrase")} à reprendre.` : "Tout juste."} <b>+${xp} XP</b></p>
      ${extra.length ? `<p class="hint">Dont ${extra.map(([t, x]) => `${t.toLowerCase()} +${x}`).join(", ")}</p>` : ""}
      <div class="stack">${miss.length ? `<button type="button" class="main" id="redo">Refaire ${miss.length > 1 ? `mes ${miss.length} erreurs` : "mon erreur"}</button>` : ""}
        ${test ? "" : `<button type="button" class="${miss.length ? "" : "main"}" id="more">${cfg.n ? `${cfg.n} nouvelles questions` : "Nouvelles questions"}</button>`}
        <button type="button" id="other">${test ? "Continuer en révision libre" : "Changer les réglages"}</button>
        <button type="button" id="home" class="${test && !miss.length ? "main" : ""}">Retour à Aujourd'hui</button></div></section>
    ${top.length ? `<h2>Ce qui a coincé</h2><div class="panel">${top.map(t => pointRow(t, `<small>${plural(why[t], "fois").replace("foiss", "fois")}</small>`)).join("")}</div>` : ""}
    ${miss.length ? `<h2>Phrases ratées</h2><ul class="ex panel sel">${miss.map(q => `<li>${jp(q.jp)}<small>${esc(q.fr)}</small></li>`).join("")}</ul>` : ""}`;
  run = null; document.body.classList.remove("busy"); scrollTo(0, 0);
  const again = l => { run = { points }; start(l); };
  if (miss.length) $("#redo").onclick = () => again(miss);
  if (!test) $("#more").onclick = () => again();
  $("#other").onclick = show;
  $("#home").onclick = () => go("jour");
}

/* ───── Test du jour ───── */
const WHY = { faible: ["Tes points faibles", "point faible", "points faibles"], travail: ["Ce que tu travailles en ce moment", "en cours de travail", "en cours de travail"], entretien: ["À voir ou à entretenir", "à entretenir", "à entretenir"] };
const rate = h => (fails(h || "") + 1) / ((h || "").length + 2);
const testPlan = () => JEU.plan({ ids: ALL, type: id => POINTS[id].f.g, score, seen: id => stats.s[id] || 0, free: id => stats.l[id] || 0, gap: id => rate(stats.m.prod[id]) - rate(stats.m.comp[id]), share: JEU.share(stats.g.prod, stats.g.comp), today: JEU.num(JEU.key()) });
/* Test commencé aujourd'hui et mis en pause ; celui d'hier est abandonné */
const paused = () => { const t = load("test", null); return t?.test === JEU.key() && !J.d[t.test]?.t ? t : null; };
function startTest() {
  EXOS.vus = load("mots", {}); // les mots les moins vus sortent en premier
  EXOS.seen.push(...load("vues", [])); // pas deux fois la même phrase à quelques jours d'écart
  run = paused();
  if (!run) { const plan = testPlan(); run = { test: JEU.key(), points: plan.map(x => x.id), endless: false, i: 0, log: [], xp: 0, list: EXOS.exam(plan, weight) }; save("test", run); save("mots", EXOS.vus); save("vues", [...load("vues", []), ...run.list.map(q => q.jp)].slice(-200)); }
  go("exos");
}
/* Compté au jour où le test a commencé, même fini après minuit */
function finishTest(ok, n) {
  (J.d[run.test] ||= JEU.blank()).t = [ok, n];
  const extra = JEU.bonus(ok, n, JEU.streak(J.d, run.test)); gain(extra.reduce((a, x) => a + x[1], 0)); settle();
  return extra;
}

/* ───── Aujourd'hui ───── */
const fr = (k, o) => JEU.date(k).toLocaleDateString("fr-FR", o);
let month = "";
function calendar() {
  const now = JEU.key(), first = (month || now).slice(0, 8) + "01", d = JEU.date(first), len = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  const cells = Array.from({ length: len }, (_, i) => { const k = JEU.shift(first, i), j = J.d[k], t = j?.t; return `<li class="${t ? "done" : j?.n ? "some" : ""}" ${k === now ? `aria-current="date"` : ""} ${i ? "" : `style="grid-column:${(d.getDay() + 6) % 7 + 1}"`}><span aria-hidden="true">${i + 1}</span><span class="sr">${fr(k, { day: "numeric", month: "long" })} : ${t ? `test fait, ${t[0]} sur ${t[1]}` : j?.n ? "révision libre" : "rien"}</span></li>`; });
  $("#cal").innerHTML = `<div class="cal-head"><button type="button" data-month="-1" aria-label="Mois précédent">‹</button><h2>${fr(first, { month: "long", year: "numeric" })}</h2><button type="button" data-month="1" aria-label="Mois suivant" ${first.slice(0, 7) === now.slice(0, 7) ? "disabled" : ""}>›</button></div>
    <p class="week" aria-hidden="true">${[..."LMMJVSD"].map(x => `<span>${x}</span>`).join("")}</p><ol class="days">${cells.join("")}</ol>
    <p class="keys"><span><i class="done"></i>Test fait</span><span><i class="some"></i>Révision libre seule</span></p>`;
}
function showJour() {
  const now = JEU.key(), t = J.d[now]?.t, n = serie(), best = JEU.best(J.d), lv = JEU.level(J.xp), wait = !t && paused();
  const plan = !t && !wait ? testPlan() : [], prod = (wait ? wait.list : plan).filter(q => q.mode === "prod").length, total = wait ? wait.list.length : plan.length;
  const count = w => plan.filter(x => x.why === w).length, qs = JEU.quests(J, now);
  const hard = Math.round(100 * rate(stats.g.prod)) - Math.round(100 * rate(stats.g.comp));
  view.innerHTML = `<div class="home">
    <section class="test ${t ? "is-done" : ""}">
      ${t ? `<h2>Test du jour fait</h2><p class="score"><b>${t[0]}</b> / ${t[1]}</p><p>Le prochain arrive demain. Tu peux continuer en révision libre.</p><span class="seal" lang="ja" aria-hidden="true">済</span>`
        : `<h2>Test du jour</h2><div class="split"><p><b>${prod}</b>à rédiger</p><p><b>${total - prod}</b>à comprendre</p></div>
          ${wait ? `<p>En pause à la question ${wait.i + 1} sur ${total}.</p>` : `<p>${Object.keys(WHY).filter(count).map(w => `${count(w)} ${WHY[w][count(w) > 1 ? 2 : 1]}`).join(", ")}.${stats.n >= 20 && Math.abs(hard) >= 5 ? ` Tu rates plus souvent en ${hard > 0 ? "rédaction" : "compréhension"} : il y en a plus.` : ""}</p>`}
          <button type="button" id="test">${wait ? "Reprendre le test" : "Commencer le test"}</button>
          ${wait ? "" : `<details><summary>Voir les notions du test</summary>${Object.keys(WHY).filter(count).map(w => `<h3>${WHY[w][0]}</h3><ul>${plan.filter(x => x.why === w).map(x => `<li>${jp(POINTS[x.id].t)}</li>`).join("")}</ul>`).join("")}</details>`}`}
    </section>
    <section class="card rank">
      <div><p class="streak"><svg viewBox="0 0 24 24" aria-hidden="true" class="${n ? "on" : ""}"><path d="M12 2.500c.8 3.700 5.800 6 5.800 11.200A5.900 5.900 0 0 1 12 20.500a5.900 5.900 0 0 1-5.800-6.200c0-2.500 1.300-4 2.500-5.300.3 1.500 1 2.300 1.900 2.700C10.200 8.600 10.500 5 12 2.500z"/></svg><b>${n}</b></p><p>${n > 1 ? "jours" : "jour"} d'affilée</p><small>${t ? "Assuré pour aujourd'hui" : n ? "Fais le test avant minuit" : "Commence avec le test"}${best > n ? ` · record ${best}` : ""}</small></div>
      <div><div class="ring"><progress max="${lv.need}" value="${lv.have}" style="--v:${100 * lv.have / lv.need}" aria-label="Progression du niveau ${lv.n}"></progress><b aria-hidden="true">${lv.n}</b></div><p>Niveau ${lv.n}</p><small>encore ${lv.need - lv.have} XP</small></div>
    </section>
    <button type="button" class="free" id="free"><span><b>Révision libre</b><small>Notions, nombre et sens au choix</small></span></button>
    <section class="card" id="cal"></section>
    <section class="card quests">${[["j", "Quêtes du jour"], ["s", "Cette semaine"], ["m", "Ce mois-ci"]].map(([p, h]) => `<h2>${h}</h2><ul>${qs.filter(q => q.per === p).map(q => `<li class="${q.done ? "done" : ""}"><p><span>${q.text}</span><b>${q.done ? "Fait" : `+${q.xp} XP`}</b></p><progress max="${q.goal}" value="${q.have}" aria-label="${q.text}"></progress><small>${q.have} / ${q.goal}</small></li>`).join("")}</ul>`).join("")}</section>
  </div>`;
  calendar();
  $("#cal").onclick = e => { const b = e.target.closest("[data-month]"); if (!b) return; const d = JEU.date((month || now).slice(0, 8) + "01"); d.setMonth(d.getMonth() + +b.dataset.month); month = JEU.key(d); calendar(); ($(`[data-month="${b.dataset.month}"]:enabled`) || $("[data-month]")).focus(); };
  if (!t) $("#test").onclick = startTest;
  $("#free").onclick = () => { run = null; go("exos"); };
}

/* ───── Bilan ───── */
/* Progression : première moitié des réponses contre la seconde */
function trend(h) { if (h.length < 6) return ""; const m = h.length >> 1, r = s => 1 - fails(s) / s.length, d = r(h.slice(m)) - r(h.slice(0, m)); return d > .15 ? "en progrès" : d < -.15 ? "en baisse" : "stable"; }
const time = s => { const m = Math.round(s / 60); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")}`; };
/* Minutes par jour sur deux semaines : une barre par jour, la valeur se lit en touchant ou en survolant */
function chart() {
  const days = Array.from({ length: 14 }, (_, i) => JEU.shift(JEU.key(), i - 13)), v = days.map(k => J.d[k]?.s || 0), max = Math.max(600, ...v);
  const say = i => `<b>${time(v[i])}</b> ${i === 13 ? "aujourd'hui" : fr(days[i], { weekday: "long", day: "numeric", month: "long" })}${J.d[days[i]]?.n ? `, ${plural(J.d[days[i]].n, "phrase")}` : ""}`;
  $("#chart").innerHTML = `<h2>Temps d'étude</h2><p id="read">${say(13)}</p><div class="bars">${days.map((k, i) => `<button type="button" data-i="${i}" aria-label="${say(i).replace(/<.*?>/g, "")}"><i style="height:${v[i] ? Math.max(3, 100 * v[i] / max) : 0}%"></i><span aria-hidden="true">${fr(k, { weekday: "narrow" }).toUpperCase()}</span></button>`).join("")}</div>`;
  const pick = e => { const b = e.target.closest("[data-i]"); if (b) { $("#read").innerHTML = say(+b.dataset.i); $$("#chart .on").forEach(x => x.classList.remove("on")); b.classList.add("on"); } };
  $(".bars").onpointerover = $(".bars").onclick = pick; $(".bars").addEventListener("focusin", pick); $(".bars button:last-child").classList.add("on");
}
function showBilan() {
  const js = Object.values(J.d), all = k => js.reduce((n, d) => n + d[k], 0), tests = js.filter(d => d.t);
  const sense = (name, n, ok) => `<div class="sense"><p><span>${name}</span><b>${n ? `${Math.round(100 * ok / n)} %` : "–"}</b></p><progress max="${n || 1}" value="${ok}" aria-label="${name}, part de réponses justes"></progress><small>${n ? `${ok} justes sur ${n}` : "Pas encore de réponse"}</small></div>`;
  const top = weakest(5), good = ALL.filter(id => level(id) === "good");
  const detail = id => { const h = hist(id), n = past(id), t = trend(h); return `<small>${[h && `${fails(h)} ratée${fails(h) > 1 ? "s" : ""} sur ${h.length}`, n && `${n} fois aux anciens tests`, t].filter(Boolean).join(" · ")}</small>${dots(h)}`; };
  view.innerHTML = `
    <section class="card totals"><p><b>${time(all("s"))}</b>d'étude</p><p><b>${stats.n}</b>${stats.n > 1 ? "phrases" : "phrase"}</p><p><b>${stats.n ? `${Math.round(100 * stats.ok / stats.n)} %` : "–"}</b>justes</p><p><b>${tests.length}</b>${tests.length > 1 ? "tests finis" : "test fini"}</p><p><b>${JEU.best(J.d)}</b>${JEU.best(J.d) > 1 ? "jours, record" : "jour, record"}</p><p><b>${J.xp}</b>XP</p></section>
    <section class="card" id="chart"></section>
    <section class="card senses"><h2>Rédaction et compréhension</h2>${sense("Rédaction", all("pn"), all("pok"))}${sense("Compréhension", all("cn"), all("cok"))}</section>
    ${stats.n ? "" : `<p class="empty">Fais une première série : tes points faibles et tes progrès s'afficheront ici.</p>`}
    ${top.length ? `<h2>À travailler en premier</h2><div class="panel">${top.map(id => pointRow(id, detail(id))).join("")}</div><button type="button" class="main wide" id="weakgo">M'entraîner sur mes points faibles</button>` : ""}
    <h2>Par type, ${good.length} ${good.length > 1 ? "points acquis" : "point acquis"} sur ${ALL.length}</h2><div class="panel">${TYPES.map(t => {
      const ids = ALL.filter(id => POINTS[id].f.g === t.id), n = k => ids.filter(id => level(id) === k).length, [g, m, w] = [n("good"), n("mid"), n("weak")];
      return `<div class="type-row ${t.id}"><b>${jp(t.t)}</b><small>${[g && plural(g, "acquis").replace("acquiss", "acquis"), m && `${m} en cours`, w && `${w} à travailler`, ids.length - g - m - w && `${ids.length - g - m - w} pas vu${ids.length - g - m - w > 1 ? "s" : ""}`].filter(Boolean).join(" · ")}</small><span class="meter" aria-hidden="true"><i class="g" style="flex:${g}"></i><i class="m" style="flex:${m}"></i><i class="w" style="flex:${w}"></i><i style="flex:${ids.length - g - m - w}"></i></span></div>`;
    }).join("")}</div>
    ${good.length ? `<details class="fold"><summary>Voir les ${good.length > 1 ? `${good.length} points acquis` : "points acquis"}</summary><div class="panel">${good.map(id => pointRow(id)).join("")}</div></details>` : ""}
    ${errs.length ? `<h2>Mes erreurs aux anciens tests</h2><ul class="panel traps">${errs.slice().sort((a, b) => b.n - a.n).slice(0, 10).map(e => `<li><span class="no" lang="ja">${esc(e.bad)}</span><span class="yes" lang="ja">${esc(e.good)}</span><small>${esc(e.rule)} · ${e.n} fois</small></li>`).join("")}</ul>` : ""}
    <p class="src">Série, XP et bilan sont gardés dans ce navigateur, sur cet appareil.</p>`;
  chart();
  if (top.length) $("#weakgo").onclick = () => { run = null; cfg.mode = "faible"; go("exos"); };
}

/* ───── Navigation ───── */
const TITLES = { jour: "Aujourd'hui", fiches: "Fiches", exos: "Exercices", bilan: "Bilan" };
let page = "", shown = "";
function show(open) {
  page = TITLES[location.hash.slice(1)] ? location.hash.slice(1) : "jour";
  const busy = page === "exos" && !!run;
  document.body.classList.toggle("busy", busy); shown = JEU.key(); $("#title").textContent = busy && run.test ? "Test du jour" : TITLES[page];
  $$("[data-page]").forEach(b => b.dataset.page === page ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
  scrollTo(0, 0);
  if (page === "jour") showJour(); else if (page === "fiches") showFiches(typeof open === "string" ? open : ""); else if (page === "bilan") showBilan(); else if (busy) showQuestion(); else showSetup();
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
document.addEventListener("visibilitychange", () => { if (document.hidden) return; checkVersion(); if (page === "jour" && shown !== JEU.key()) show(); });
checkVersion();
