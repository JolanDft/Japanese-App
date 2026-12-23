// node tests/exos.test.js : vérifie la conjugaison, la comparaison des réponses et toutes les phrases générées
const assert = require("node:assert");
require("../data/fiches.js"); require("../data/exos.js");
const { ids, series, make, same, ruby, kanji, kana, verb, te, vol, adj, ADJ, plain } = EXOS;

for (const [got, want] of [
  [verb("行(い)く", 1, { past: true }), "行(い)った"], [verb("会(あ)う", 1, { neg: true }), "会(あ)わない"], [verb("ある", 1, { neg: true }), "ない"],
  [verb("ある", 1, { neg: true, past: true, pol: true }), "ありませんでした"], [verb("泳(およ)ぐ", 1, { past: true }), "泳(およ)いだ"], [verb("待(ま)つ", 1, { pol: true }), "待(ま)ちます"],
  [verb("来(く)る", 3, { neg: true }), "来(こ)ない"], [verb("来(く)る", 3, { past: true }), "来(き)た"], [verb("帰(かえ)る", 1, { past: true }), "帰(かえ)った"],
  [verb("勉強(べんきょう)する", 3, { neg: true, past: true }), "勉強(べんきょう)しなかった"], [te("死(し)ぬ", 1), "死(し)んで"], [te("話(はな)す", 1), "話(はな)して"],
  [vol("開(あ)ける", 2, true), "開(あ)けましょう"], [vol("行(い)く", 1), "行(い)こう"], [vol("来(く)る", 3), "来(こ)よう"], [vol("する", 3), "しよう"],
  [adj(ADJ["いい"], { past: true, pol: true }), "よかったです"], [adj(ADJ["きれい"], { neg: true, past: true }), "きれいじゃなかった"]
]) assert.equal(got, want);

for (const [typed, ref, want] of [
  ["友達に会った。", "友達(ともだち)[に]会(あ)った", true], ["ともだちに会った", "友達(ともだち)[に]会(あ)った", true], ["友達を会った", "友達(ともだち)[に]会(あ)った", false],
  ["３人います", "三人(さんにん)います", true], ["12時に", "12時(じゅうにじ)に", true], ["二十分", "20分(にじゅっぷん)", true],
  ["学生ではありません", "学生(がくせい)じゃないです", true], ["高くありませんでした", "高(たか)くなかったです", true], ["高かった", "高(たか)い", false]
]) assert.equal(same(typed, [ref]), want, typed);

assert.deepEqual([...ids].sort(), FICHES.map(f => f.id).sort());
for (const f of FICHES) assert(!/[一-龯]\(|undefined/.test(ruby(JSON.stringify(f)).replace(/<ruby>.*?<\/ruby>/g, "")), f.id);

for (const id of ids) {
  const uniq = new Set();
  for (let i = 0; i < 4000; i++) {
    const q = make(id, i % 2 ? "prod" : "comp"), all = [q.q, q.a, q.hint || "", q.reg, q.why, q.jp, ...q.voc.flat()].join(" ");
    assert(!/undefined|null|NaN|\[object/.test(all), id + all);
    assert(!/[一-龯]/.test(plain(q.jp).replace(/[一-龯々0-9]+\([ぁ-んー]+\)/g, "")), `lecture manquante ${id} ${q.jp}`);
    assert(!/[぀-ヿ一-龯]/.test((q.mode === "comp" ? q.a : q.hint || (q.jpQ ? "" : q.q)).replace(/「|」|ている|forme て|volitif/g, "")), `japonais dans le français ${id} ${q.q} ${q.a}`);
    assert(!/(^|[ '])(je|ne|me|te|se|de|que) [aeiouéêy]|  | [.,]/i.test(q.mode === "comp" ? q.a : q.jpQ ? "" : q.q), `élision ${id} ${q.q} ${q.a}`);
    if (q.ok) assert(same(kanji(q.a), q.ok) && same(kana(q.a), q.ok), `réponse refusée ${id} ${q.a}`);
    uniq.add(q.q);
  }
  console.log(id.padEnd(10), uniq.size, "questions différentes sur 4000 tirées");
}
for (const p of [0, 30, 100]) assert.equal(series(ids, 20, p).filter(q => q.mode === "prod").length, p / 5);
console.log("OK");
