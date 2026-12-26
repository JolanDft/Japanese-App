// node tests/exos.test.js : conjugaison, comparaison des réponses, fiches, banque de phrases, recettes, vocabulaire
const assert = require("node:assert"), fs = require("node:fs");
for (const f of ["fiches", "phrases", "mots", "exos"]) require(`../data/${f}.js`);
const { points, series, sentence, ask, voc, BANK, same, ruby, kanji, kana, verb, te, vol, adj, ADJ, plain } = EXOS;

for (const [got, want] of [
  [verb("行(い)く", 1, { past: true }), "行(い)った"], [verb("会(あ)う", 1, { neg: true }), "会(あ)わない"], [verb("ある", 1, { neg: true }), "ない"],
  [verb("ある", 1, { neg: true, past: true, pol: true }), "ありませんでした"], [verb("泳(およ)ぐ", 1, { past: true }), "泳(およ)いだ"], [verb("待(ま)つ", 1, { pol: true }), "待(ま)ちます"],
  [verb("来(く)る", 3, { neg: true }), "来(こ)ない"], [verb("来(く)る", 3, { past: true }), "来(き)た"], [verb("帰(かえ)る", 1, { past: true }), "帰(かえ)った"],
  [verb("勉強(べんきょう)する", 3, { neg: true, past: true }), "勉強(べんきょう)しなかった"], [te("死(し)ぬ", 1), "死(し)んで"], [te("話(はな)す", 1), "話(はな)して"],
  [vol("開(あ)ける", 2, true), "開(あ)けましょう"], [vol("行(い)く", 1), "行(い)こう"], [vol("来(く)る", 3), "来(こ)よう"], [vol("する", 3), "しよう"],
  [adj(ADJ["いい"], { past: true, pol: true }), "よかったです"], [adj(ADJ["きれい"], { neg: true, past: true }), "きれいじゃなかった"]
]) assert.equal(got, want);

for (const [typed, ref, want] of [
  ["友達に会った。", "友達(ともだち)[に]{会(あ)った|会(あ)う}", true], ["ともだちに会った", "友達(ともだち)[に]会(あ)った", true], ["友達を会った", "友達(ともだち)[に]会(あ)った", false],
  ["東京へ行く", "東京(とうきょう)[に/へ]行(い)く", true], ["３人います", "三人(さんにん)います", true], ["12時に", "12時(じゅうにじ)に", true], ["二十分", "20分(にじゅっぷん)", true],
  ["学生ではありません", "学生(がくせい)じゃないです", true], ["高くありませんでした", "高(たか)くなかったです", true], ["一時間くらい", "一時間(いちじかん)ぐらい", true], ["高かった", "高(たか)い", false], ["せんげつくらい森に行った", "先月(せんげつ)暗(くら)い森(もり)[に/へ]行(い)った", true]
]) assert.equal(same(typed, [ref]), want, typed);

const words = s => voc(s).words.map(w => kanji(w[0]));
assert.deepEqual(words("パンを買(か)いました"), ["パン", "買う"]); assert.deepEqual(words("窓(まど)が開(あ)いている"), ["窓", "開く"]); assert.deepEqual(words("友達(ともだち)が来(こ)なかった"), ["友達", "来る"]);

const bare = s => plain(s).replace(/[一-龯々0-9]+\([ぁ-んー]+\)/g, "");
for (const f of FICHES) assert(!/[一-龯]\(|undefined/.test(ruby(JSON.stringify(f)).replace(/<ruby>.*?<\/ruby>/g, "")), f.id);
assert.deepEqual([...points].sort(), Object.keys(POINTS).sort());
for (const l of fs.readFileSync(__dirname + "/erreurs.md", "utf8").split("\n").filter(l => /^\| \d/.test(l))) assert(POINTS[l.split("|")[5].trim()], `point inconnu dans erreurs.md : ${l}`);

/* Une phrase est bonne si : lectures partout, vocabulaire trouvé, au moins deux notions, français propre */
function check(q) {
  const id = `${q.tags} : ${q.jp} | ${q.fr}`;
  assert(!/undefined|\bnull\b|NaN|\[object|\$\{/.test(q.jp + q.fr), id);
  assert(!/[一-龯]/.test(bare(q.jp)), `lecture manquante ${id}`);
  assert(q.tags.every(t => POINTS[t]), `point inconnu ${id}`);
  assert(new Set(q.tags.map(t => t.split(".")[0])).size > 1, `une seule notion ${id}`);
  assert.deepEqual(voc(q.jp).missing, [], `mot absent de data/mots.js ${id}`);
  assert(!/[぀-ヿ一-龯]/.test(q.fr.replace(/ている|たい/g, "")), `japonais dans le français ${id}`);
  assert(!/(^|[ '])(je|ne|me|te|se|de|que) [aeiouéêy](?!nze)|  | [.,]/i.test(q.fr), `élision ${id}`);
  for (const mode of ["prod", "comp"]) {
    const a = ask(q, q.tags[0], mode);
    assert(same(kanji(a.jp), a.ok) && same(kana(a.jp), a.ok), `réponse refusée ${id}`);
    if (a.parts) for (const h of a.parts.filter(p => p.ok)) assert(same(kanji(h.ok[0]), h.ok) && h.ok[0] !== h.dict, `trou ${id}`);
  }
}
BANK.forEach(check);
const used = new Set(BANK.flatMap(b => voc(b.jp).words.map(w => w[0])));
let total = 0;
for (const id of points) {
  const uniq = new Set();
  for (let i = 0; i < 600; i++) { const q = sentence(id, false); assert(q.tags.includes(id)); check(q); uniq.add(q.jp); for (const w of voc(q.jp).words) used.add(w[0]); }
  assert(uniq.size > 10, `trop peu de phrases ${id}`); total += uniq.size;
}
/* Tout mot du lexique sert dans au moins une phrase */
assert.deepEqual(MOTS.trim().split("\n").filter(l => l.includes(" | ") && l[0] !== "!").map(l => l.split(" | ")[0].split(",")[0]).filter(w => !used.has(w)), []);
/* Les mots les moins vus sortent en premier : le vocabulaire tourne au lieu de se répéter */
EXOS.vus = {}; series(points, 1000, 50); assert(Object.keys(EXOS.vus).length > 1050, `${Object.keys(EXOS.vus).length} mots vus en 1000 questions`);
for (const p of [0, 30, 100]) assert.equal(series(points, 20, p).filter(q => q.mode === "prod").length, p / 5);
/* Le poids fait bien revenir un point fragile */
assert(series(points, 400, 50, t => t === "wo.objet" ? 100 : 1).filter(q => q.id === "wo.objet").length > 40);
console.log(`OK : ${BANK.length} phrases dans la banque, ${total} phrases différentes sur ${points.length * 600} fabriquées`);
