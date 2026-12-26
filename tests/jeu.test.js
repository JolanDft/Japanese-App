// node tests/jeu.test.js : série, niveaux, quêtes, composition du test du jour
const assert = require("node:assert");
for (const f of ["data/fiches", "data/phrases", "data/mots", "data/exos", "jeu"]) require(`../${f}.js`);
const { shift, num, blank, streak, best, level, quests, share, plan, bonus } = JEU;
const T = "2026-12-26", day = o => ({ ...blank(), ...o }), done = (...ks) => Object.fromEntries(ks.map(k => [k, day({ t: [18, 20] })]));

assert.equal(shift("2026-12-31", 1), "2027-01-01"); assert.equal(shift("2026-03-30", -1), "2026-03-29"); assert.equal(num("2027-01-01") - num("2026-12-31"), 1);
assert.equal(streak({}, T), 0); assert.equal(streak(done("2026-12-24", "2026-12-25"), T), 2); assert.equal(streak(done("2026-12-25", T), T), 2);
assert.equal(streak(done("2026-12-23", "2026-12-24"), T), 0); assert.equal(streak({ ...done("2026-12-25"), [T]: day({ n: 50 }) }, T), 1, "la révision libre seule ne compte pas dans la série");
assert.equal(best(done("2026-12-01", "2026-12-02", "2026-12-03", T)), 3); assert.equal(best({}), 0);
assert.deepEqual([0, 199, 200, 500].map(x => level(x).n), [1, 1, 2, 3]); assert.deepEqual(level(250), { n: 2, have: 50, need: 300 });
assert.equal(bonus(20, 20, 30).reduce((n, x) => n + x[1], 0), 200); assert.equal(bonus(5, 20, 1).length, 2);

/* Quêtes : 3 par jour, 3 par semaine, 2 par mois ; objectifs réduits si on commence en cours de route */
const Q = (d, today = T, start = "2026-01-01") => quests({ start, d }, today), of = (qs, k) => qs.find(q => q.key.endsWith(k));
assert.deepEqual(["j", "s", "m"].map(p => Q({}).filter(q => q.per === p).length), [3, 3, 2]);
assert.equal(new Set(Q({}).map(q => q.key)).size, 8);
assert.equal(of(Q(done("2026-12-20", "2026-12-21", T)), "21:test").have, 2, "la semaine commence le lundi");
assert.equal(of(Q({}, T, T), "21:test").goal, 1); assert.equal(of(Q({}), "21:test").goal, 5);
assert.equal(new Set(Array.from({ length: 6 }, (_, i) => Q({}, shift(T, i)).filter(q => q.per === "j").map(q => q.text)).flat()).size, 7, "toutes les quêtes du jour tournent");

/* Test du jour */
assert.equal(share("", ""), .5); assert(share("0000011111", "1111111111") > .6); assert.equal(share("1".repeat(60), "0".repeat(60)), .4);
const ids = EXOS.points, base = { ids, type: id => POINTS[id].f.g, score: () => 0, seen: () => 0, free: () => 0, gap: () => 0, share: .5, today: num(T) };
const weak = ["te.iru", "ni.qui", "relative.que"], P = plan({ ...base, score: id => weak.includes(id) ? .6 : 0, free: id => id === "tai.tai" ? num(T) - 1 : id === "exp.deja" ? num(T) - 9 : 0, gap: id => id === "te.iru" ? .3 : id === "ni.qui" ? -.3 : 0, share: .6 });
assert.equal(P.length, 20); assert.equal(new Set(P.map(x => x.id)).size, 20); assert.equal(P.filter(x => x.mode === "prod").length, 12);
assert.deepEqual(P.filter(x => x.why === "faible").map(x => x.id).sort(), weak.slice().sort()); assert.deepEqual(P.filter(x => x.why === "travail").map(x => x.id), ["tai.tai"]);
assert.equal(P.find(x => x.id === "te.iru").mode, "prod"); assert.equal(P.find(x => x.id === "ni.qui").mode, "comp");
assert.equal(new Set(P.map(x => POINTS[x.id].f.g)).size, TYPES.length, "tous les types sont couverts");
assert.deepEqual(P, plan({ ...base, score: id => weak.includes(id) ? .6 : 0, free: id => id === "tai.tai" ? num(T) - 1 : 0, gap: id => id === "te.iru" ? .3 : id === "ni.qui" ? -.3 : 0, share: .6 }), "mêmes données, même test");
/* Sans rien rater, tous les points passent en quelques jours */
const seen = {}; let days = 0; while (Object.keys(seen).length < ids.length && days < 20) { days++; for (const x of plan({ ...base, seen: id => seen[id] || 0, today: days })) seen[x.id] = days; }
assert(days <= 6, `${days} jours pour tout revoir`);
for (let i = 0; i < 30; i++) {
  const l = EXOS.exam(P, id => weak.includes(id) ? 5 : 1), prod = l.filter(q => q.mode === "prod");
  assert.equal(new Set(l.map(q => q.jp)).size, 20, "phrase en double"); l.forEach((q, i) => assert(q.tags.includes(P[i].id) && q.mode === P[i].mode));
  assert(prod.filter(q => q.kind === "trou").length <= 4 && prod.filter(q => q.kind === "trad").length >= 8);
  assert.deepEqual(JSON.parse(JSON.stringify(l)), l, "le test se garde d'une visite à l'autre");
}
console.log(`OK : test de 20 questions, ${new Set(EXOS.exam(P, () => 1).flatMap(q => q.tags)).size} points touchés, tout revu en ${days} jours`);
