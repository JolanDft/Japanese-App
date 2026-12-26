// node tests/juge.test.js : le correcteur ne refuse pas une bonne réponse, voit les fautes et les explique
const assert = require("node:assert");
for (const f of ["data/fiches", "data/phrases", "data/mots", "data/exos", "juge"]) require(`../${f}.js`);
const { BANK, ask, sentence, points, kana, kanji } = EXOS, { ja, fr, trou, parse, compare } = JUGE;
const Q = [...BANK, ...points.flatMap(p => Array.from({ length: 40 }, () => sentence(p, false)))].map(b => ask(b, b.tags[0], "prod", false));
const say = (s, q, r) => `${s} [${kanji(q.jp)}] ${r.v} ${JSON.stringify(r.notes)}`, count = { ok: 0, no: 0, "?": 0 };

/* Bonnes réponses : jamais « faux », presque jamais « je ne sais pas » */
let doubt = 0;
for (const q of Q) {
  for (const s of [kanji(q.jp), kana(q.jp)]) { const n = compare(s, q.jp, q.tags); assert(!n.some(x => x.hard && !/に(に|2)|にか/.test(s)), say(s, q, { v: "", notes: n })); doubt += !!n.length; }
  const { ref } = parse(q.jp); // les deux premiers blocs échangés
  if (ref.length > 3 && ref[0].t === "w" && ref[1].t === "w" && !/[のなと]/.test(ref[0].part + ref[1].part) && ref[1].part) { const s = ref[1].w + ref[0].w + ref.slice(2).map(b => b.w).join(""); assert.notEqual(ja(s, q).v, "no", say(s, q, ja(s, q))); }
  assert.equal(fr(q.fr, q).v, "ok", say(q.fr, q, fr(q.fr, q)));
}
assert(doubt < Q.length * .01, `${doubt} doutes`);
/* Fautes fabriquées : particule fausse, verbe pas conjugué */
let total = 0;
for (const q of Q) {
  const p = [...q.jp.matchAll(/\[(を|に|で)\]/g)][0], v = q.jp.match(/\{([^|]+)\|([^}]+)\}([。！？]|$)/);
  if (p) { const s = kanji(q.jp.slice(0, p.index) + { を: "に", に: "を", で: "に" }[p[1]] + q.jp.slice(p.index + 3)); if (!q.ok.some(o => kanji(o) === s)) { count[ja(s, q).v]++; total++; } }
  if (v && v[1] !== v[2]) { const s = kanji(q.jp.replace(v[0], v[2])); assert.equal(ja(s, q).v, "no", say(s, q, ja(s, q))); }
}
assert(count.no / total > .95 && count.ok / total < .005, JSON.stringify(count));

/* Ses vraies erreurs : vues, et rattachées au bon point */
const T = (typed, jp, tags, v, point) => { const q = ask({ jp, fr: "x", tags: tags.split(" ") }, tags.split(" ")[0], "prod", false), r = ja(typed, q); assert.equal(r.v, v, say(typed, q, r)); if (point) assert(r.notes.some(n => n.p === point), say(typed, q, r)); };
for (const [a, b, p] of [["人がたくさんあった", "人(ひと)[が]たくさんいた", "iruaru.ilya"], ["友達を会った", "友達(ともだち)[に]会(あ)った", "ni.qui"], ["先週の見た映画は面白かった", "先週(せんしゅう)見(み)た映画(えいが)は面白(おもしろ)かった", "relative.que"],
  ["四人は大阪に行った", "四人(よにん)[で]大阪(おおさか)[に/へ]行(い)った", "de.nb"], ["昨日は寒いでした", "昨日(きのう)は寒(さむ)かったです", "adj.conj"], ["日本にの生活", "日本(にほん)[での]生活(せいかつ)", "no.comb"], ["寒いなの？", "寒(さむ)いの？", "question.forme"],
  ["友達がきった", "友達(ともだち)[が]来(き)た", "verbe.irr"], ["部屋に寝た", "部屋(へや)[で]寝(ね)た", "de.lieu"], ["帽子をかぶって人は先生です", "帽子(ぼうし)[を]かぶっている人(ひと)は先生(せんせい)です", "relative.qui"], ["緑いシャツを買った", "緑(みどり)[の]シャツ[を]買(か)った", "adj.nom"],
  ["白いの帽子を買った", "白(しろ)い帽子(ぼうし)[を]買(か)った", "adj.nom"], ["コートをきます人は誰ですか", "コート[を]着(き)ている人(ひと)は誰(だれ)ですか？", "relative.qui"], ["よく食べての店", "よく食(た)べる店(みせ)", "relative.qui"], ["田中さんを知っていません", "田中(たなか)さん[を]知(し)りません", "te.iru"],
  ["道で渡った", "道(みち)[を]渡(わた)った", "wo.trajet"], ["昨日は行きません", "昨日(きのう)は行(い)きませんでした", "verbe.poli"], ["友達からのプレゼントです", "友達(ともだち)[への]プレゼントです", "no.comb"], ["図書館で学生がいた", "図書館(としょかん)[に]学生(がくせい)[が]いた", "iruaru.ilya"],
  ["窓をあかましょうか", "窓(まど)[を]開(あ)けましょうか", "volitif.offre"], ["この本は面白いだ", "この本(ほん)は面白(おもしろ)い", "adj.conj"], ["東京に行く", "東京(とうきょう)[に]行(い)きます", "verbe.poli"], ["東京に行きます", "明日(あした)、東京(とうきょう)[に]行(い)きます", null]]) T(a, b, p || "ni.aller", "no", p);
/* Juste, mais dit autrement */
for (const [a, b, p] of [["私は東京へ行きたいです", "東京(とうきょう)[に/へ]行(い)きたいです", "ni.aller"], ["すごく疲れたので、寝ます", "とても疲(つか)れたから、寝(ね)ます", "to.raison"], ["昨日、友だちと映画を見た", "昨日(きのう)は友達(ともだち)[と]映画(えいが)[を]見(み)た", "to.avec"], ["友達と昨日映画を見た", "昨日(きのう)、友達(ともだち)[と]映画(えいが)[を]見(み)た", "to.avec"],
  ["ちょっとつかれてるね。10分ぐらい休む？", "少(すこ)し疲(つか)れているね。十分(じゅっぷん)ぐらい休(やす)む？", "te.iru"], ["魚と肉を買った", "肉(にく)[と]魚(さかな)[を]買(か)った", "to.et"], ["行くよ", "行(い)く", "ni.aller"], ["学校に行くけど、明日は休む", "学校(がっこう)[に]行(い)くが、明日(あした)は休(やす)む", "waga.oppose"], ["寿司が食べたい", "寿司(すし)[を]食(た)べたい", "tai.tai"]]) T(a, b, p, "ok");
/* Mot inconnu : l'app ne tranche pas ; charabia : jamais juste */
T("犬をなでる", "犬(いぬ)[を]触(さわ)る", "wo.objet", "?"); for (const x of ["あ", "abc", "。", "犬"]) assert.notEqual(ja(x, Q[0]).v, "ok");
/* Trous */
for (const b of BANK) { const q = ask(b, b.tags[0], "prod", true); if (!q.parts) continue; const gaps = q.parts.map((p, i) => [i, p]).filter(x => x[1].ok); assert.equal(trou(gaps.map(([i, p]) => [i, kana(p.ok[0])]), q).v, "ok"); const bad = trou(gaps.map(([i, p]) => [i, p.dict ? kanji(p.dict) : "ぬ"]), q); assert(bad.v === "no" && bad.notes.length === gaps.length && bad.notes.every(n => n.why && !/undefined/.test(JSON.stringify(n))), b.jp); }
/* Français */
const Tf = (typed, start, v) => { const q = Q.find(q => q.fr.startsWith(start)), r = fr(typed, q); assert.equal(r.v, v, say(typed, q, r)); };
Tf("Mon grand frère bosse aussi le dimanche", "Mon grand frère travaille aussi", "ok"); Tf("Mon grand frère a travaillé aussi le dimanche", "Mon grand frère travaille aussi", "no"); Tf("Il y a 3 pommes sur la table", "Il y a trois pommes", "ok");
Tf("J'ai pas beaucoup dormi hier donc aujourd'hui j'ai très sommeil", "Je n'ai pas beaucoup dormi", "ok"); Tf("J'ai beaucoup dormi hier, alors j'ai très sommeil aujourd'hui", "Je n'ai pas beaucoup dormi", "no"); Tf("Il y a des pommes", "Il y a trois pommes", "no");
/* L'app tranche elle-même : autre sens connu = faux, quasi-synonyme ou ajout sans effet = juste, avec l'explication */
const S = (jp, fr, tags) => ask({ jp, fr, tags: tags.split(" ") }, tags.split(" ")[0], "prod", false), V = (r, v, why) => { assert.equal(r.v, v, JSON.stringify(r)); if (why) assert(r.notes.some(n => n.why.includes(why)), JSON.stringify(r)); };
const lib = S("昨日(きのう)、図書館(としょかん)[で]友達(ともだち)[に]会(あ)いました", "Hier, j'ai rencontré un ami à la bibliothèque.", "ni.qui de.lieu"), film = S("この映画(えいが)は面白(おもしろ)いです", "Ce film est intéressant.", "adj.conj"), bro = S("弟(おとうと)は三時間(さんじかん)英語(えいご)[を]勉強(べんきょう)した", "Mon petit frère a étudié l'anglais trois heures.", "wo.objet");
V(ja("昨日、本屋で友達に会いました", lib), "no", "librairie"); V(ja("昨日、ショッセで友達に会いました", lib), "?", "ne connais pas ショッセ"); V(ja("昨日、図書館で私の友達に会いました", lib), "ok"); V(ja("その映画はとても面白いです", film), "ok"); V(ja("この映画は面白いだ", film), "no"); V(ja("弟は三時間英語を習った", bro), "ok", "apprendre"); V(ja("この映画を楽しいです", film), "no");
V(fr("Hier j'ai vu un ami à la librairie", lib), "no", "本屋"); V(fr("J'ai rencontré un ami à la bibliothèque", lib), "no", "Oublié"); V(fr("Hier j'ai croisé une amie à la bibliothèque", lib), "ok"); V(fr("Ce film est drôle", film), "ok"); V(fr("Mon frère a bossé l'anglais 3 heures", bro), "ok"); V(fr("Mon petit frère a étudié l'anglais 4 heures", bro), "no", "pas 4"); V(fr("Mon grand frère a étudié l'anglais trois heures", bro), "no", "pas grand");
/* Mot à mot : chaque morceau du modèle a un sens */
const blank = Q.flatMap(q => JUGE.mots(q)).filter(m => !m.sens); assert(blank.length < Q.length * .02, blank.map(m => m.w).join(" ")); assert.equal(JUGE.mots(lib, "友達を会った")[0].role, "を : l'objet");
for (const g of JUGE.NEAR) assert(g.length > 1, "mot absent du lexique dans NEAR : " + g);
console.log(`OK : ${Q.length} phrases, ${doubt} doutes sur ${2 * Q.length} bonnes réponses ; particules fausses vues : ${count.no} sur ${total}`);
