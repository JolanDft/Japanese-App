/* Série, XP, quêtes et composition du test du jour. Aucun affichage ici : testé par tests/jeu.test.js.
   Journal : { xp, start, q: { quête finie: 1 }, d: { "2026-12-26": jour } }
   Un jour : s secondes, n phrases, ok justes, pn/pok à produire, cn/cok à comprendre, f en révision libre, w points faibles réussis,
             b plus longue suite de justes, r fiches relues, xp, t [justes, total] quand le test du jour est fini */
(() => {
const pad = n => String(n).padStart(2, "0");
const key = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; // date locale, pas UTC
const date = k => { const [y, m, d] = k.split("-"); return new Date(y, m - 1, d); };
const shift = (k, n) => { const d = date(k); d.setDate(d.getDate() + n); return key(d); };
const num = k => Math.round(Date.UTC(...k.split("-").map((x, i) => i === 1 ? x - 1 : +x)) / 864e5);
const blank = () => ({ s: 0, n: 0, ok: 0, pn: 0, pok: 0, cn: 0, cok: 0, f: 0, w: 0, b: 0, r: [], xp: 0 });

/* Série : jours d'affilée avec le test fait. Aujourd'hui pas encore fait ne la casse pas. */
function streak(d, today) { let k = d[today]?.t ? today : shift(today, -1), n = 0; while (d[k]?.t) { n++; k = shift(k, -1); } return n; }
const best = d => Math.max(0, ...Object.keys(d).filter(k => d[k].t).map(k => streak(d, k)));

/* Niveau : passer du niveau n au suivant coûte 100 × (n + 1) XP */
function level(xp) { let n = 1; while (xp >= 100 * (n + 1)) { xp -= 100 * (n + 1); n++; } return { n, have: xp, need: 100 * (n + 1) }; }
const gain = (mode, ok) => ok ? mode === "prod" ? 10 : 6 : 2;
const bonus = (ok, n, serie) => [["Test terminé", 100], ok / n >= .85 && ["85 % ou plus", 50], ["Série", 5 * Math.min(serie, 10)]].filter(Boolean);

/* ───── Quêtes : tout se calcule à partir du journal, seule la récompense est notée ───── */
const V = {
  test: a => a.filter(d => d.t).length, libre: a => sum(a, "f"), phrases: a => sum(a, "n"), prod: a => sum(a, "pok"), comp: a => sum(a, "cok"),
  faible: a => sum(a, "w"), suite: a => Math.max(0, ...a.map(d => d.b)), min: a => Math.floor(sum(a, "s") / 60), fiches: a => new Set(a.flatMap(d => d.r)).size
};
const sum = (a, k) => a.reduce((n, d) => n + d[k], 0);
const TEXT = {
  test: n => `Finir ${n > 1 ? `${n} tests du jour` : "un test du jour"}`, libre: n => `Faire ${n} phrases en révision libre`, phrases: n => `Travailler ${n} phrases`,
  prod: n => `Rédiger ${n} phrases justes`, comp: n => `Comprendre ${n} phrases`, faible: n => `Réussir ${n} phrases avec un point faible`,
  suite: n => `Enchaîner ${n} bonnes réponses`, min: n => `Étudier ${n} minutes`, fiches: n => n > 1 ? `Relire ${n} fiches` : "Relire une fiche"
};
const DAILY = [[["libre", 20], ["min", 15]], [["prod", 10], ["comp", 10]], [["faible", 5], ["suite", 8], ["fiches", 2]]];
const WEEKLY = [[["test", 5]], [["phrases", 150]], [["min", 90], ["prod", 60], ["fiches", 8]]];
const MONTHLY = [[["test", 20]], [["phrases", 600]]];
function quests(j, today) {
  const t = date(today), monday = shift(today, -((t.getDay() + 6) % 7)), first = today.slice(0, 8) + "01", last = key(new Date(t.getFullYear(), t.getMonth() + 1, 0));
  const make = (per, from, to, groups, turn, xp) => {
    const days = Object.keys(j.d).filter(k => k >= from && k <= to).map(k => j.d[k]);
    // Première semaine ou premier mois entamé : objectif réduit aux jours qui restaient
    const size = num(to) - num(from) + 1, part = (num(to) - num(j.start > from ? j.start : from) + 1) / size;
    return groups.map(g => { const [id, n] = g[turn % g.length], goal = Math.max(1, Math.round(n * part)), have = Math.min(goal, V[id](days)); return { key: `${per}${from}:${id}`, per, text: TEXT[id](goal), goal, have, xp, done: have >= goal }; });
  };
  return [...make("j", today, today, DAILY, num(today), 30), ...make("s", monday, shift(monday, 6), WEEKLY, Math.floor(num(monday) / 7), 150), ...make("m", first, last, MONTHLY, 0, 500)];
}

/* ───── Test du jour ───── */
const fails = h => h.split("0").length - 1;
/* Part de rédaction : suit les deux taux d'erreur récents, entre 40 et 70 % */
const share = (prod, comp) => { const r = h => (fails(h) + 2) / (h.length + 4), p = r(prod), c = r(comp); return Math.min(.7, Math.max(.4, p / (p + c))); };
/* Quels points, pourquoi, et dans quel sens. Rien n'est tiré au sort.
   ids: points ; type(id) ; score(id) 0 à 1, haut = fragile ; seen(id) dernier jour vu (0 = jamais) ; free(id) dernier jour travaillé hors test ; gap(id) > 0 = plus fragile en rédaction */
function plan({ ids, type, score, seen, free, gap, share, today, n = 20 }) {
  const out = [], fiche = id => id.split(".")[0];
  const add = (list, max, why) => { for (const id of list) { if (!max || out.length === n) return; if (out.some(x => x.id === id) || out.filter(x => fiche(x.id) === fiche(id)).length > 1) continue; out.push({ id, why }); max--; } };
  const old = ids.slice().sort((a, b) => seen(a) - seen(b) || score(b) - score(a));
  add(ids.filter(id => score(id) >= .2).sort((a, b) => score(b) - score(a) || seen(a) - seen(b)), 8, "faible");
  add(ids.filter(id => free(id) > today - 3).sort((a, b) => free(b) - free(a) || score(b) - score(a)), 5, "travail");
  for (const t of new Set(ids.map(type))) if (!out.some(x => type(x.id) === t)) add(old.filter(id => type(id) === t), 1, "entretien");
  add(old, n, "entretien");
  // Rédaction pour les points les plus fragiles dans ce sens ; à égalité, une fois sur deux
  const np = Math.round(out.length * share);
  out.map((x, i) => [x, i]).sort(([a, i], [b, j]) => gap(b.id) - gap(a.id) || i % 2 - j % 2 || i - j).forEach(([x], i) => x.mode = i < np ? "prod" : "comp");
  // Du plus sûr au plus fragile, les deux sens répartis tout du long
  return ["prod", "comp"].flatMap(m => { const l = out.filter(x => x.mode === m).sort((a, b) => score(a.id) - score(b.id)); return l.map((x, i) => [(i + .5) / l.length, x]); }).sort((a, b) => a[0] - b[0]).map(x => x[1]);
}

globalThis.JEU = { key, date, shift, num, blank, streak, best, level, gain, bonus, quests, share, plan };
})();
