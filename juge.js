/* Correcteur : compare une réponse libre à la phrase attendue et dit ce qui cloche. Aucun affichage ici : testé par tests/juge.test.js.
   JUGE.ja(texte, q) et JUGE.fr(texte, q) rendent { v: "ok" | "no" | "?", notes: [{ bad, good, why, p }] }
   "?" = l'app ne peut pas trancher (mot qu'elle ne connaît pas, autre tournure) : elle montre l'écart et laisse décider.
   hard : 1 = faute, 0 = doute, -1 = simple remarque sur une réponse juste. JUGE.mots(q, texte) explique la phrase mot à mot.
   Principe : découper les deux phrases en mots, particules et formes, puis comparer bloc par bloc, sans tenir compte de l'ordre dans une même proposition. */
(() => {
const { norm, plain, kana, verb, te, vol, adj, F } = EXOS;
const RUN = /([一-龯々0-9]+)\(([ぁ-んー]+)\)/;
/* Toutes les écritures d'un mot : chaque kanji en kanji ou en kana */
const spell = s => { const m = s.match(RUN); if (!m) return [s]; const a = s.slice(0, m.index); return spell(s.slice(m.index + m[0].length)).flatMap(r => [a + m[1] + r, a + m[2] + r]); };

/* ───── Dictionnaire : écriture → [{ t: type, lex: mot, f: forme }] ───── */
const DICT = new Map(), GLOSS = {}, SPELL = {}, DICO = {};
const put = (map, s, tok) => { for (const w of spell(s)) { const k = norm(w); if (k) map.set(k, [...(map.get(k) || []), tok]); } };
const FIN = [0, 1].flatMap(neg => [0, 1].flatMap(past => [0, 1].map(pol => ({ neg, past, pol }))));
const form = (kind, o = {}) => ({ kind, neg: 0, past: 0, pol: 0, ...o });
function addVerb(v, g, lex = v, gloss = "") {
  GLOSS[lex] ??= gloss; DICO[lex] = { v, g };
  const f = (s, k) => put(DICT, s, { t: "v", lex, f: k }), T = te(v, g), i = verb(v, g, { pol: true }).slice(0, -2);
  for (const o of FIN) { f(verb(v, g, o), form("fin", o)); if (v !== "ある") { f(verb(T + "いる", 2, o), form("teiru", o)); f(verb(T + "る", 2, o), form("teiru", o)); } if (!o.pol) f(adj({ k: "i", jp: i + "たい" }, o), form("tai", o)); }
  f(T, form("te")); f(T + "いて", form("teiruTe")); f(verb(v, g, { neg: true }) + "で", form("naide")); f(verb(v, g, { neg: true }).slice(0, -1) + "くて", form("nakute"));
  f(vol(v, g), form("vol")); f(vol(v, g, true), form("vol", { pol: 1 })); f(i, form("stem")); f(i + "たくて", form("taiTe"));
}
function addAdj(w, lex = w, gloss = "") {
  GLOSS[lex] ??= gloss; const b = w === "いい" ? "よ" : w.slice(0, -1), f = (s, k) => put(DICT, s, { t: "a", lex, f: k });
  for (const o of FIN) if (!o.pol) f(adj({ k: "i", jp: w }, o), form("fin", o));
  f(b + "くて", form("te")); f(b + "く", form("ku")); f(b + "くなくて", form("nakute"));
}
const addWord = (w, gloss = "", lex = w) => { GLOSS[lex] ??= gloss; put(DICT, w, { t: "w", lex }); };
const GODAN = /(入\(はい\)|帰\(かえ\)|走\(はし\)|切\(き\)|知\(し\)|要\(い\)|滑\(すべ\))る$/, NOT_VERB = /^(近\(ちか\)く|すごく|まっすぐ|遠\(とお\)く|向\(む\)こう)$/, NOT_ADJ = /^(お?見舞\(みま\)い|願\(ねが\)い|お祝\(いわ\)い|匂\(にお\)い|お手洗\(てあら\)い|たいてい|嫌\(きら\)い|きれい)$/;
for (const l of MOTS.trim().split("\n")) {
  const [forms, gloss] = l.split(" | "), w = forms.replace("!", "").split(",")[0];
  const g = /(する|来\(く\)る)$/.test(w) ? 3 : /る$/.test(w) && !GODAN.test(w) && /[いきぎしじちにびみりえけげせてでねべめれ]\)?る$/.test(w) ? 2 : 1;
  if (/^(つける|かける|できる|あげる|くれる|いじめる)$/.test(w)) addVerb(w, 2, w, gloss); else if (/^(もらう|やる)$/.test(w)) addVerb(w, 1, w, gloss);
  else if (w === "かぶ") addVerb("かぶる", 1, "かぶる", gloss); else if (w === "はいて") addVerb("はく", 1, "はく", gloss); else if (w === "かかる") addVerb(w, 1, w, gloss);
  else if (/[うくぐすつぬぶむる]$/.test(w) && /\)|する$/.test(w) && !NOT_VERB.test(w)) { addVerb(w, g, w, gloss); if (/[^を]する$/.test(w)) addWord(w.slice(0, -2), gloss); }
  else if (/い$/.test(w) && !NOT_ADJ.test(w)) addAdj(w, w, gloss);
  else { addWord(w, gloss); for (const x of forms.replace("!", "").split(",").slice(1)) addWord(x, gloss, w); }
}
addVerb("ある", 1, "ある", "il y a, avoir (chose)"); addVerb("いる", 2, "いる", "être là, avoir (être vivant)"); addVerb("する", 3, "する", "faire (する)"); addVerb("なる", 1, "なる", "devenir"); addVerb("持(も)つ", 1, "持(も)つ", "avoir, tenir");
addAdj("いい", "いい", "bien, bon"); addAdj("ほしい", "ほしい", "vouloir (une chose)"); addAdj("すごい", "すごく"); put(DICT, "欲しい", { t: "a", lex: "ほしい", f: form("fin") });
for (const l of `この=ce… (près de moi) その=ce… (près de toi) あの=ce… (là-bas) どの=quel… (parmi plusieurs) これ=ceci (près de moi) それ=ça (près de toi) あれ=ça (là-bas) どれ=lequel ここ=ici そこ=là (près de toi) あそこ=là-bas どこ=où どちら=lequel des deux どう=comment どんな=quel genre de そんな=ce genre de (dont tu parles) こんな=ce genre de (comme ici) どうして=pourquoi なぜ=pourquoi いくら=combien (prix) いくつ=combien (choses) いつ=quand
  もう=déjà まだ=encore (pas fini) よく=souvent, bien また=de nouveau ちょっと=un peu すみません=excusez-moi ほら=regarde こう=comme ceci そう=comme ça じゃあ=bon, alors でも=mais そして=et puis こと=le fait de, chose (idée) もの=chose (objet) ほう=le côté qu'on préfère とき=au moment où みたい=on dirait ください=s'il vous plaît (demande) いっぱい=plein ところ=l'endroit うち=chez moi
  僕(ぼく)=moi (garçon) 俺(おれ)=moi (familier) 友人(ゆうじん)=ami あなた=toi, vous ありがとう=merci はい=oui いいえ=non だけ=seulement しか=rien que (+ négatif) ぐらい=environ ごろ=vers (moment) くらい=environ (くらい) ひとつ=une chose ふたつ=deux choses
  さん=M., Mme (politesse) さま=politesse (さま) こちら=par ici, ce côté-ci そちら=par là, de ton côté ぶり=première fois depuis (durée) 自動車(じどうしゃ)=automobile 教師(きょうし)=enseignant バイク=moto カフェ=café (salon) 海外(かいがい)=l'étranger (hors du pays)`.split(/\s+(?=[^\s=]+=)/)) addWord(...l.split("="));
put(DICT, "うち", { t: "w", lex: "家(いえ)" }); put(DICT, "皿", { t: "w", lex: "お皿(さら)" }); addVerb("お願(ねが)いする", 3, "お願(ねが)いする", "demander poliment (s'il vous plaît)"); put(DICT, "下さい", { t: "w", lex: "ください" }); put(DICT, "事", { t: "w", lex: "こと" }); put(DICT, "なに", { t: "w", lex: "何(なに)" });
for (const [s, o] of [["だ", {}], ["です", { pol: 1 }], ["だった", { past: 1 }], ["でした", { past: 1, pol: 1 }], ["じゃない", { neg: 1 }], ["じゃなかった", { neg: 1, past: 1 }]]) put(DICT, s, { t: "c", lex: "だ", f: form("fin", o) });
put(DICT, "じゃなくて", { t: "c", lex: "だ", f: form("nakute") }); put(DICT, "だろう", { t: "c", lex: "だろう", f: form("fin") }); put(DICT, "でしょう", { t: "c", lex: "だろう", f: form("fin", { pol: 1 }) });
for (const p of "は が を に へ で と も の から まで より や か ね よ な ので けど けれど けれども ん って".split(" ")) put(DICT, p, { t: "p", k: p });
// Autres écritures courantes
for (const [s, lex] of [["友だち", "友達(ともだち)"], ["子ども", "子供(こども)"], ["綺麗", "きれい"], ["沢山", "たくさん"], ["鞄", "かばん"], ["一寸", "ちょっと"]]) put(DICT, s, { t: "w", lex });
for (const [k, [v, g]] of Object.entries({ 出来る: ["できる", 2], 有る: ["ある", 1], 居る: ["いる", 2] })) for (const o of FIN) { const w = verb(v, g, o); if (w[0] === v[0]) put(DICT, k.slice(0, v === "できる" ? 2 : 1) + w.slice(v === "できる" ? 2 : 1), { t: "v", lex: v, f: form("fin", o) }); }
for (const o of FIN) if (!o.pol) put(DICT, "美味し" + adj({ k: "i", jp: "おいしい" }, o).slice(3), { t: "a", lex: "おいしい", f: form("fin", o) });
const SYN = [["とても", "すごく"], ["少(すこ)し", "ちょっと"], ["私(わたし)", "僕(ぼく)", "俺(おれ)"], ["友達(ともだち)", "友人(ゆうじん)"], ["どうして", "なぜ"], ["ぐらい", "くらい"]];
const pieces = g => (g || "").replace(/^!/, "").split(/, (?![^(]*\))/).map(x => x.trim()).filter(x => x && !/négatif/.test(x));
/* Mots presque pareils : acceptés, avec la nuance. Écrits à la main : deux traductions françaises voisines ne suffisent pas. */
const NEAR = `習う 勉強する|準備する 支度する|帰る 戻る|出る 出かける|ご飯 食事|子供 子 お子さん|父 お父さん パパ|母 お母さん ママ|兄 お兄さん|姉 お姉さん|祖父 おじいさん|祖母 おばあさん|今晩 今夜|晩 夜|昼 昼間|所 場所|服 洋服|使う 利用する|答え 返事|最初 始め|両親 親|みんな 皆さん|会社 事務所|見る 見物する|きれい 美しい|おいしい うまい|上手 うまい|警官 おまわりさん|トイレ お手洗い|車 自動車|時々 たまに|外国 海外|面白い 楽しい|入り口 入口|たくさん いっぱい|先生 教師|バイク オートバイ|降りる 下りる|喫茶店 カフェ|もうすぐ すぐに|今度 次|辺 近く|話す 言う`.split("|").map(l => l.split(" ").flatMap(w => (DICT.get(w) || []).map(t => t.lex)));
const KOSO = ["この その あの", "これ それ あれ", "ここ そこ あそこ"].map(l => l.split(" "));
const syn = (a, b) => a === b || SYN.some(s => s.includes(a) && s.includes(b)) || pieces(GLOSS[a]).some(x => pieces(GLOSS[b]).includes(x));

const PAIRS = /^(に|で|と|から|まで|の|へ|より|ん|か|よ|な|が)$/; // particules qui peuvent en porter une autre
/* ───── Découpage : le chemin le moins cher à travers la phrase ───── */
function cut(text, extra, fav, source) {
  const s = text, n = s.length, best = [{ c: 0 }];
  for (let i = 0; i < n; i++) {
    const from = best[i]; if (!from) continue;
    const go = (len, tok, cost) => { const c = from.c + cost, b = best[i + len]; if (!b || c < b.c) best[i + len] = { c, i, tok }; };
    if (s[i] === "|") { go(1, null, 0); continue; }
    go(1, { t: "u", k: s[i] }, 9);
    if (/[0-9]/.test(s[i])) go(1, { t: "u", k: s[i], num: 1 }, 5);
    for (let len = 1; len <= 16 && i + len <= n; len++) {
      const w = s.slice(i, i + len); if (w.endsWith("|")) break;
      for (const tok of [...(DICT.get(w) || []), ...(extra.get(w) || [])]) {
        const prev = from.tok, known = fav?.has(tok.lex);
        let cost = tok.t === "p" ? 1.3 : tok.t === "c" ? 1.2 : tok.lit ? 2 : known ? 1 : fav ? 3 : 1.6;
        if (tok.t === "p" && (!prev || prev.t === "p" && !PAIRS.test(prev.k) || prev.t === "u")) cost += 1.5; // une particule suit un mot
        if (tok.t === "v" && tok.f.kind === "stem" && !/^(に|\|)/.test(s.slice(i + len))) cost += 3;
        if (tok.t === "v" && tok.f.kind === "stem" && len === 1 && !/[一-龯]/.test(w)) cost += 1.5; // いえでにんぎょう : で n'est pas 出(で)
        if (tok.t !== "p" && !known && !/[一-龯]/.test(w) && len === 1) cost += 1.5;
        if (source && /\(/.test(tok.lex) && !/来/.test(tok.lex) && !tok.lit && !source.includes(tok.lex.match(RUN)[0])) cost += 2; // phrase modèle : la lecture écrite départage (通う / 通る)
        if (tok.lex === "はく" && prev?.k !== "を") cost += 3; // 人はいた : は + いた
        go(len, { ...tok, w, same: DICT.get(w) }, cost);
      }
    }
  }
  const out = []; for (let i = n; i > 0; i = best[i].i) if (best[i].tok) out.unshift(best[i].tok);
  // Lettres inconnues à la suite : un seul morceau. です après い ou ない : même forme, en poli.
  return out.reduce((a, t) => {
    const l = a.at(-1);
    if (t.t === "u" && l?.t === "u") l.k += t.k;
    else if (t.t === "c" && t.w === "です" && l && (l.t === "a" || l.t === "v" && (l.f.kind === "tai" || l.f.neg) || l.t === "c" && l.f.neg) && !l.f.pol && /^(fin|tai|teiru)$/.test(l.f.kind)) { l.f = { ...l.f, pol: 1 }; l.w += "です"; }
    else a.push({ ...t }); return a;
  }, []);
}
const clean = s => norm(s.normalize("NFKC").replace(/[\s、。,.!！?？「」・]+/g, "|"));

/* Blocs : un mot, sa forme, et les particules collées derrière */
function blocks(toks) {
  const out = [];
  for (const t of toks) { const l = out.at(-1); if (t.t === "p" && l && (!l.last || PAIRS.test(l.last))) { l.part += t.k; l.w += t.k; l.last = t.k; } else if (t.t !== "p") out.push({ ...t, w: t.w || t.k, lex: t.lex || "?" + t.k, part: "", alt: [] }); else out.push({ t: "u", lex: "?" + t.k, w: t.k, k: t.k, part: "", alt: [] }); }
  return out.filter(b => b.lex !== "?お" && b.lex !== "?|");
}
const isPred = b => b.t === "v" && b.f.kind !== "stem" || b.t === "a" && b.f.kind !== "ku" || b.t === "c";
const TIME = /(maintenant|hier|aujourd|demain|matin|soir|nuit|semaine|mois|l'an |année|week-end|tous les|toujours|midi|jour$|prochaine fois)/;
const isTime = b => b.t === "w" && TIME.test(GLOSS[b.lex] || "");

/* La phrase attendue, avec les particules et leurs variantes ([に/へ]) */
const cache = new Map();
function parse(jp) {
  if (cache.has(jp)) return cache.get(jp);
  const p = plain(jp), extra = new Map();
  for (const m of p.matchAll(/([一-龯々0-9]+)\(([ぁ-んー]+)\)(つ?)/g)) put(extra, m[0], { t: "w", lex: "#" + m[0], lit: 1 });
  for (const m of p.matchAll(/[一二三四五六七八九十0-9]+\([ぁ-ん]+\)(か月\(げつ\)|つ目\(め\))/g)) put(extra, m[0], { t: "w", lex: "#" + m[0], lit: 1 });
  const text = clean(p.replace(new RegExp(RUN, "g"), "$1")), first = cut(text, extra, null, p), fav = new Set(first.map(t => t.lex).filter(Boolean));
  for (const t of first) if (t.t === "u") { put(extra, t.k, { t: "w", lex: "#" + t.k, lit: 1 }); fav.add("#" + t.k); }
  const ref = blocks(cut(text, extra, fav, p));
  // Variantes : à la énième particule に marquée [に/へ]
  for (const m of jp.matchAll(/([^\[\]]{1,12})\[([^\]/]+)\/([^\]]+)\]/g)) { const w = clean(plain(m[1]).replace(new RegExp(RUN, "g"), "$1")); const b = ref.find(b => b.part === m[2] && !b.alt.length && w.endsWith(b.w.slice(0, -m[2].length).slice(-3))); if (b) b.alt = m[3].split("/"); }
  const r = { ref, extra, fav, ask: /[か？?][。]?$|？/.test(p) }; if (cache.size > 300) cache.clear(); cache.set(jp, r); return r;
}

/* ───── Explications ───── */
const NAME = b => (b.w || "").replace(/\|/g, "");
const say = f => [{ fin: "", teiru: "en ている", tai: "en たい", te: "en て", teiruTe: "en ていて", naide: "en ないで", nakute: "en なくて", vol: f.pol ? "en ましょう" : "en よう", stem: "sans terminaison", ku: "en く", taiTe: "en たくて" }[f.kind], f.kind === "vol" ? "" : f.past ? "passé" : /fin|teiru|tai$/.test(f.kind) ? "présent" : "", f.neg && "négatif", /fin|teiru|tai$/.test(f.kind) && (f.pol ? "poli" : "neutre")].filter(Boolean).join(" ");
const PART = { は: ["waga.theme", "waga.oppose", "waga.sujet"], が: ["waga.sujet", "waga.gout", "waga.partie", "tai.hoshii", "iruaru.avoir", "relative.sujet", "iruaru.ilya"], を: ["wo.objet", "wo.trajet", "motte.objet", "motte.vivant"], に: ["ni.aller", "ni.heure", "ni.qui", "ni.etre", "iruaru.ilya", "naru.devenir", "naru.rendre", "niiku.but", "naru.adv", "duree.moment"],
  で: ["de.lieu", "de.moyen", "de.nb", "adj.et"], と: ["to.avec", "to.et", "citer.omou", "citer.iu", "citer.desho"], から: ["to.kara", "to.raison", "duree.depuis"], まで: ["to.kara"], も: ["mo.aussi", "mo.deux", "mo.rien"], の: ["no.de", "no.comb", "adj.no"], より: ["comparer.plus", "comparer.prefere"], な: ["adj.nom", "tai.nom"] };
const MOVE = /^(行\(い\)く|来\(く\)る|帰\(かえ\)る)$/, QUI = /^(会\(あ\)う|乗\(の\)る|入\(はい\)る|登\(のぼ\)る|電話\(でんわ\)する|聞\(き\)く|教\(おし\)える|触\(さわ\)る)$/;

/* Le point de grammaire qui explique le mieux l'écart, de préférence un de ceux de la phrase */
function pointFor(list, tags) { return list.find(p => tags.includes(p) && POINTS[p]) || list.find(p => POINTS[p]); }
function partPoint(b, next, k, tags) {
  const head = k.replace(/(は|も|の)$/, "") || k, one = PART[head] || PART[k[0]] || [];
  if (k.length > 1 && /の$/.test(k)) return "no.comb";
  if (head === "に") { if (isTime(b) || /時|じ$|曜|日|月|年/.test(b.lex)) return "ni.heure"; if (next && /^(ある|いる)$/.test(next.lex)) return "iruaru.ilya"; if (next && MOVE.test(next.lex)) return b.t === "v" ? "niiku.but" : "ni.aller"; if (next && QUI.test(next.lex)) return "ni.qui"; if (next?.lex === "なる") return "naru.devenir"; if (next?.lex === "する") return "naru.rendre"; }
  if (head === "で" && /人|ひとり|ふたり/.test(b.lex)) return "de.nb";
  return pointFor(one, tags);
}
const formPoint = (r, t, tags) => {
  const f = r.f, k = f.kind;
  if (r.t === "c") return "desu.conj"; if (t?.f?.kind === "teiru" || k === "teiru" || k === "teiruTe") return "te.iru"; if (k === "tai" || k === "taiTe") return "tai.tai"; if (k === "naide") return pointFor(["naide.demande", "naide.sans"], tags);
  if (k === "vol") return pointFor(["volitif.allons", "volitif.offre", "volitif.inviter"], tags); if (r.t === "a") return k === "te" ? "adj.et" : k === "ku" ? pointFor(["naru.devenir", "naru.rendre", "naru.adv"], tags) : "adj.conj";
  if (k === "te") return pointFor(["te.suite", "te.kudasai", "te.moii"], tags); if (k === "stem") return "niiku.but";
  return /する$|来\(く\)る$/.test(r.lex) ? "verbe.irr" : f.pol ? "verbe.poli" : "verbe.neutre";
};
const rule = p => POINTS[p]?.r || POINTS[p]?.f.sens || "";

/* ───── Mot à mot : sens, forme et rôle de chaque morceau ───── */
const UNIT = { つ: "chose", つ目: "e", 人: "personne", 回: "fois", 時: "heure", 時半: "heure et demie", 分: "minute", 時間: "heure de durée", 日: "jour", 日前: "jour plus tôt", 年: "an", か月: "mois", 週間: "semaine", 冊: "livre", 本: "objet long", 匹: "petit animal", 羽: "oiseau", 枚: "objet plat", 杯: "verre", 階: "étage", 歳: "an d'âge", 円: "yen", 台: "machine", 曜日: "jour de la semaine", 色: "couleur" };
const MONTH = "janvier février mars avril mai juin juillet août septembre octobre novembre décembre".split(" ");
const digits = s => /^[0-9]/.test(s) ? +s : [...s].reduce(([sum, d], c) => { const k = "一二三四五六七八九".indexOf(c) + 1, x = { 十: 10, 百: 100, 千: 1000 }[c]; return k ? [sum, k] : [sum + (d || 1) * x, 0]; }, [0, 0]).reduce((a, b) => a + b);
/* Nombre + compteur : 三人 → 3 personnes */
function count(lex) {
  const m = lex.replace("#", "").replace(/\([^)]*\)/g, "").match(/^([0-9]+|[一二三四五六七八九十百千]+|何)(.*)$/); if (!m) return "";
  const n = m[1] === "何" ? "combien (何)" : digits(m[1]), u = m[2]; if (u === "月") return MONTH[n - 1] || "quel mois";
  if (!u) return m[1] === "何" ? "quoi" : `${n}`;
  if (u === "つ目") return `le ${n}e`; if (n === "combien (何)") return { 時: "quelle heure", 曜日: "quel jour", 色: "quelle couleur", 日: "quel jour" }[u] || (UNIT[u] ? `combien (${UNIT[u]})` : "");
  return UNIT[u] ? `${n} ${n > 1 ? UNIT[u].replace(/^[^ ]+/, w => /s$/.test(w) ? w : w + "s") : UNIT[u]}` : "";
}
const sense = b => b.t === "c" ? { だ: "être", だろう: "sans doute" }[b.lex] : (GLOSS[b.lex] || "").replace(/^!/, "") || count(b.lex);
const TAIL = { ね: "hein ?", よ: "je te le dis", か: "question", が: "mais", けど: "mais", けれど: "mais", けれども: "mais", から: "parce que", ので: "parce que", と: "ce qui est pensé ou dit", の: "question", んです: "explication" };
function mots(q, typed) {
  const { ref, extra, fav } = parse(q.jp), l = typed === undefined ? ref : blocks(cut(clean(typed), extra, fav));
  return l.filter(b => b.lex !== "#お").map((b, i, l) => {
    const k = b.part, next = l.slice(i + 1).find(isPred), p = k && !isPred(b) && partPoint(b, next, k, q.tags), tail = isPred(b) && TAIL[k.replace(/(?<=.)[ねよか]$/, "")];
    return { w: NAME(b), lex: b.t === "u" ? "" : b.lex.replace("#", ""), sens: sense(b) || "", forme: b.f ? say(b.f) : "", role: !k ? "" : tail ? `${k} : ${tail}` : /[ねよか]$/.test(k) && TAIL[k.at(-1)] ? `${k.at(-1)} : ${TAIL[k.at(-1)]}` : p && POINTS[p] ? POINTS[p].t : "" };
  });
}

/* ───── Comparaison ───── */
const CONJ = { けど: "が", けれど: "が", けれども: "が", ので: "から" };
const tidy = (b, last) => { let p = b.part; if (isPred(b)) p = p.replace(/^(けれども|けれど|けど|ので)/, x => CONJ[x]).replace(/^(なの|んの)?(が|から)(ね|よ)*$/, "$2"); return last ? p.replace(isPred(b) ? /[ねよかのん]+$/ : /[ねよか]+$/, "") : p; };
function compare(typed, jp, tags, src = "") {
  const { ref, extra, fav, ask } = parse(jp), got = blocks(cut(clean(typed), extra, fav)), notes = [];
  const add = (hard, bad, good, why, p) => notes.push({ hard, bad, good, why: why || rule(p), p });
  const lastR = ref.length - 1, lastG = got.length - 1, free = new Set(got.map((_, i) => i)), pair = new Map();
  const cost = (r, i, t, j) => (r.lex === t.lex ? 0 : 5) + (r.f && t.f && r.f.kind + r.f.neg + r.f.past === t.f.kind + t.f.neg + t.f.past ? 0 : r.f ? 1 : 0) + (tidy(r, i === lastR) === tidy(t, j === lastG) ? 0 : 1) + Math.abs(i / ref.length - j / got.length);
  for (const exact of [true, false]) ref.forEach((r, i) => {
    if (pair.has(i)) return;
    const c = [...free].filter(j => got[j].t === r.t && (exact ? got[j].lex === r.lex : syn(got[j].lex, r.lex) || got[j].same?.some(x => x.lex === r.lex))).sort((a, b) => cost(r, i, got[a], a) - cost(r, i, got[b], b))[0];
    // Même son, autre mot (行った et 言った en kana) : c'est celui de la phrase qui compte
    if (c !== undefined) { const twin = got[c].lex !== r.lex && got[c].same?.find(x => x.lex === r.lex && x.t === r.t); if (twin) Object.assign(got[c], twin); pair.set(i, c); free.delete(c); }
  });
  // « A と B » : l'ordre de la liste est libre
  if (tags.includes("to.et")) for (const [i, j] of pair) { const r = ref[i], t = got[j], n = pair.get(i + 1); if (r.part === "と" && n !== undefined && got[n].part === "と" && n === j - 1) { [got[n].part, t.part] = [t.part, got[n].part]; pair.set(i, n); pair.set(i + 1, j); const w = got[n]; got[n] = { ...t, part: w.part }; got[j] = { ...w, part: t.part }; pair.set(i, j); pair.set(i + 1, n); break; } }

  // Fautes typiques, justes ou non par ailleurs
  const back = new Map([...pair].map(([i, j]) => [got[j], ref[i]]));
  got.forEach((t, j) => {
    const n = got[j + 1], good = back.has(t) ? NAME(back.get(t)) : "";
    if (t.t === "a" && t.f.kind === "fin" && !t.part && n?.t === "c" && n.lex === "だ") add(1, NAME(t) + NAME(n), good, "Un adjectif en い se conjugue lui-même : 寒い → 寒かった, 寒くない. Pour le poli, on ajoute です à la fin.", "adj.conj"), n.told = t.told = 1;
    if (/^(a|v)$/.test(t.t) && /^なの/.test(t.part)) add(1, NAME(t), NAME(t).replace("なの", "の"), "なの seulement après un nom ou un adjectif en な. Après い ou un verbe : の.", "question.forme"), t.told = 1;
    if (/^(にの|をの|がの|はの)/.test(t.part)) add(1, NAME(t), good, "にの, をの, がの n'existent pas. Un lieu où l'on agit → での, vers → への.", "no.comb"), t.told = 1;
  });
  for (const [i, j] of pair) {
    const r = ref[i], t = got[j], n = ref[i + 1], last = i === lastR;
    if (t.told) continue;
    if (t.t === "w" && got[j + 1]?.w === "い") { add(1, NAME(t) + NAME(got[j + 1]), NAME(r), `${NAME(t)} n'est pas un adjectif en い : devant un nom, il prend の ou な.`, "adj.nom"); got[j + 1].told = 1; continue; }
    if (r.f && t.f) {
      const a = r.f, b = t.f, same = a.kind === b.kind && a.neg === b.neg && a.past === b.past, before = n?.t === "w" && !r.part && !last && /fin|teiru/.test(a.kind);
      if (before && (b.pol && !a.pol || b.kind === "te")) add(1, NAME(t), NAME(r), "Devant un nom, le verbe ou l'adjectif reste à la forme neutre : る, た, ている, jamais ます ni て.", pointFor(["relative.que", "relative.qui", "relative.sujet", "relative.ou", "tai.nom", "adj.nom"], tags)), t.told = 1;
      else if (!same) add(1, NAME(t), NAME(r), `Il fallait ${say(a)}, tu as écrit ${say(b)}. ${rule(formPoint(r, t, tags))}`, formPoint(r, t, tags));
      else if (a.pol !== b.pol && ref.slice(i + 1).every(x => !isPred(x))) add(1, NAME(t), NAME(r), `Bonne forme, mais la phrase était demandée en ${a.pol ? "poli" : "neutre"}.`, r.t === "a" ? "adj.conj" : r.t === "c" ? "desu.conj" : a.pol ? "verbe.poli" : "verbe.neutre");
    }
    const a = tidy(r, last), b = tidy(t, j === lastG);
    if (t.told || a === b || r.alt.includes(b)) continue;
    const base = x => x.replace(/(?<=.)は$/, ""), nx = ref.slice(i + 1).find(isPred);
    if (base(a) === base(b) || isTime(r) && /^(は)?$/.test(a) && /^(は)?$/.test(b)) continue; // には = に ; 今日は = 今日
    if (!a && !isPred(r) && /^(を|が|は)$/.test(b) && !isTime(r) && !/^#[0-9一-十]/.test(r.lex)) continue; // particule sous-entendue dans la phrase modèle
    if (isPred(r) && b === "の" && !a) { add(1, NAME(t), NAME(r), r.t === "a" ? "Un adjectif en い se colle au nom, sans の." : "Un verbe se colle au nom, sans の.", r.t === "a" ? "adj.nom" : pointFor(["relative.que", "relative.qui", "relative.ou"], tags)); continue; }
    if (isPred(r) && b === "が" && !a) continue;
    if (!a && b === "の" && n && isPred(n)) { add(1, NAME(t), NAME(r), `Pas de の devant un verbe : ${NAME(r)}${NAME(n)}.`, pointFor(["relative.que", "relative.qui", "relative.ou"], tags)); continue; }
    if (a === "を" && b === "が") { if (nx?.f?.kind !== "tai" && nx?.lex !== "できる") add(1, NAME(t), NAME(r), "", "wo.objet"); continue; } // 寿司が食べたい se dit aussi
    if (a === "が" && b === "を" && nx?.f?.kind === "tai") continue;
    if (/^[はがをも]$/.test(a) && /^[はが]$/.test(b) && !/も/.test(a)) { const p = partPoint(r, nx, a, tags), sure = tags.includes(p) && p !== "waga.theme" && a !== "を" && b !== "は"; add(sure, NAME(t), NAME(r), sure ? "" : `${b} se dit parfois ici, mais la nuance change : は pose le thème, が désigne le sujet, を l'objet.`, p); continue; }
    const p = partPoint(r, nx, a || b, tags);
    if (!a) add(1, NAME(t), NAME(r), isTime(r) ? `Pas de ${b} après ${NAME(r)} : に sert pour une heure ou une date précise.` : `Pas de ${b} ici.`, p);
    else add(1, NAME(t), NAME(r), b ? "" : `Il manque ${a}.`, p);
  }
  let miss = ref.map((r, i) => pair.has(i) ? null : r).filter(Boolean), more = [...free].map(j => got[j]).filter(t => !t.told);
  // Sous-entendus acceptés : 私は, だ final, petits mots de politesse
  const me = b => syn(b.lex, "私(わたし)") && /^(は|が|も)?$/.test(b.part) || b.lex === "あなた", soft = b => /^(すみません|ほら|じゃあ|ね|はい|そう|#ね|#よ)$/.test(b.lex);
  miss = miss.filter(b => !(me(b) && b.part !== "も") && !soft(b) && !(b === ref[lastR] && b.t === "c" && b.lex === "だ" && !b.f.neg && !b.f.past && !b.f.pol)); more = more.filter(b => !me(b) && !soft(b) && !(b.t === "c" && b === got[lastG] && !b.f.neg && !b.f.past && !b.f.pol));
  const take = (l, b) => l.splice(l.indexOf(b), 1);
  for (const r of [...miss]) {
    const run = r.lex.match(RUN)?.[1], first = kana(r.lex)[0], other = { いる: "ある", ある: "いる" }[r.lex], swap = other && more.find(t => t.same?.some(x => x.lex === other));
    if (swap) { add(1, NAME(swap), NAME(r), "", "iruaru.ilya"); take(miss, r); take(more, swap); continue; }
    if (!r.f) continue;
    const kuru = /来\(く\)る$/.test(r.lex) && more.find(t => /^(きっ|来っ)/.test(t.w)), bad = kuru || run && more.find(t => t.t === "u" && t.k.includes(run[0])) || more.find(t => t.w[0] === first && (t.t === "u" && t.k.length > 1 || got[got.indexOf(t) + 1]?.t === "u"));
    if (bad) { const from = got.indexOf(bad), same = []; for (let j = from; more.includes(got[j]); j++) same.push(got[j]); add(1, same.map(NAME).join(""), NAME(r), kuru ? "来る est irrégulier : きた, きて. Jamais de っ." : `Cette forme n'existe pas. Il fallait ${say(r.f)}. ${rule(formPoint(r, bad, tags))}`, formPoint(r, bad, tags)); take(miss, r); same.forEach(t => take(more, t)); }
  }
  const kind = b => sense(b) ? ` (${pieces(sense(b))[0]})` : "", mean = b => `${b.lex.replace(/^[#?]/, "")}${sense(b) ? ` = ${sense(b)}` : ""}`;
  // Petit mot ajouté qui ne gêne pas : とても, 私の…
  const kin = (r, t) => KOSO.some(g => g.includes(r.lex) && g.includes(t.lex)) || NEAR.some(g => g.includes(r.lex) && g.includes(t.lex));
  for (const t of [...more]) if (more.length > miss.length && t.t === "w" && sense(t) && (!t.part && !isTime(t) || t.part === "の" && syn(t.lex, "私(わたし)")) && !miss.some(r => kin(r, t))) { add(-1, NAME(t), "", `${mean(t)} : ce n'était pas demandé, mais ça ne gêne pas.`, null); take(more, t); }
  // Un mot à la place d'un autre : presque pareil → accepté ; autre sens connu → faux ; mot inconnu → doute
  const swaps = miss.map(r => [r, more.find(t => t.t === r.t && sense(t) && sense(r) && tidy(t) === tidy(r))]).filter(x => x[1]);
  if (miss.length === more.length && swaps.length === miss.length && new Set(swaps.map(x => x[1])).size === swaps.length) {
    for (const [r, t] of swaps) {
      const close = kin(r, t) && !(/près de|là-bas/.test(src) && KOSO.some(g => g.includes(r.lex)));
      add(close ? -1 : 1, NAME(t), NAME(r), close ? `Accepté, le sens est très proche : ${mean(t)} ; ${mean(r)}.` : `Ce n'est pas le même sens : ${mean(t)} ; ${mean(r)}.`, null);
    }
    miss = []; more = [];
  }
  if (miss.length && more.length) add(0, more.map(NAME).join(" "), miss.map(NAME).join(" "), `${more.map(t => t.t === "u" ? `Je ne connais pas ${t.k}` : mean(t)).join(" ; ")}. Le modèle dit : ${miss.map(mean).join(" ; ")}. Si ça veut dire la même chose, ta phrase est bonne${notes.some(n => n.hard > 0) ? " sur ce point" : " : le reste est juste"}.`, null);
  else if (miss.length) for (const r of miss) add(1, "", NAME(r), `Il manque ${NAME(r)}${kind(r)}.`, r.f ? formPoint(r, r, tags) : null);
  else if (more.length) add(0, more.map(NAME).join(" "), "", more.some(t => t.t === "u") ? "Je ne reconnais pas ce morceau. Le reste de ta phrase correspond au modèle." : `${more.map(mean).join(" ; ")} : ce n'est pas dans la phrase de départ. Si ça ne change pas le sens, ta phrase est bonne.`, null);

  // Ordre : libre à l'intérieur d'une proposition, le verbe à la fin
  if (!notes.some(n => n.hard >= 0)) {
    const chain = [...pair].sort((a, b) => a[0] - b[0]).map(x => x[1]), clause = (l, pos) => { let c = 0; const m = {}; l.forEach((b, i) => { m[pos(i)] = c; if (isPred(b)) c++; }); return m; };
    if (chain.some((j, k) => k && j < chain[k - 1])) {
      const cr = clause(ref, i => i), cg = clause(got, j => j), glued = [...pair].some(([i, j]) => /の$|な$/.test(ref[i].part) && pair.has(i + 1) && pair.get(i + 1) !== j + 1);
      if (isPred(ref[lastR]) && got.length && !isPred(got[lastG])) add(1, NAME(got[lastG]), "", "Le verbe se met à la fin de la phrase.", null);
      else if (glued || [...pair].some(([i, j]) => cr[i] !== cg[j])) add(0, "", "", "Les bons mots, mais dans un autre ordre. Vérifie que rien n'est rattaché au mauvais mot.", null);
    }
    if (ask && /[?？か]/.test(jp.slice(-3)) && !/[?？]|[かの](ね|な)?[。]?$/.test(typed.trim())) { if (ref[lastR].f?.pol) add(1, NAME(got[lastG]), NAME(ref[lastR]), "C'est une question : il manque か à la fin.", "question.forme"); }
  }
  return notes;
}
const verdict = notes => notes.some(n => n.hard > 0) ? "no" : notes.some(n => !n.hard) ? "?" : "ok";
/* Réponse libre en japonais, comparée à toutes les versions connues de la phrase */
function ja(typed, q) {
  if (EXOS.same(typed, q.ok)) return { v: "ok", notes: [] };
  const all = q.ok.map(a => compare(typed, a, q.tags, q.fr)), rank = l => l.reduce((n, x) => n + [1, 9, 10][x.hard + 1], 0);
  const notes = all.sort((a, b) => rank(a) - rank(b))[0];
  return { v: verdict(notes), notes };
}
/* Phrase à trous : chaque case est juste ou fausse */
function trou(values, q) {
  const notes = [], { ref } = parse(q.jp);
  for (const [i, v] of values) {
    const h = q.parts[i], good = h.ok[0].replace(new RegExp(RUN, "g"), "$1"); if (EXOS.same(v, h.ok)) continue;
    if (!v.trim()) { notes.push({ hard: 1, bad: "", good, why: "Case vide.", p: null }); continue; }
    if (h.dict) { const r = parse(h.ok[0]).ref[0], t = blocks(cut(clean(v), parse(h.ok[0]).extra, parse(h.ok[0]).fav))[0]; const p = r?.f ? formPoint(r, t, q.tags) : null; notes.push({ hard: 1, bad: v.trim(), good, why: r?.f && t?.f && t.lex === r.lex ? `Il fallait ${say(r.f)}, tu as écrit ${say(t.f)}. ${rule(p)}` : `Il fallait ${r?.f ? say(r.f) : good}. ${rule(p)}`, p }); }
    else { const before = clean(plain(q.jp.slice(0, h.at)).replace(new RegExp(RUN, "g"), "$1")).replace(/\|/g, ""); let len = 0; const i = ref.findIndex(b => (len += NAME(b).length) > before.length || b.part === h.ok[0] && len >= before.length); const b = ref[i], p = partPoint(b || { lex: "", t: "w" }, ref.slice(i + 1).find(isPred), h.ok[0], q.tags); notes.push({ hard: 1, bad: v.trim(), good, why: rule(p), p }); }
  }
  return { v: verdict(notes), notes };
}

/* ───── Traduction française ───── */
const bare = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/œ/g, "oe");
const STOP = new Set(bare("le la les un une des du de d l à au aux en y ce cet cette ces ça c que qu qui quoi dont où je j tu il elle on nous vous ils elles me m te t se s moi toi lui leur soi mon ma mes ton ta tes son sa ses notre nos votre vos leurs et ou mais donc or ni car alors si ne n pas plus jamais rien personne aucun non oui est es suis sont sommes êtes était étais étaient ai as a avons avez ont avait avais avaient été eu être avoir être bien très trop si dans sur sous avec sans pour par chez vers hein euh ouais là ici est-ce puis comme parce excusez excuse svp plait peu tout toute tous toutes fait faire fais il y pendant presque chez alors est-ce quel quelle quels quelles votre serait sera assez vraiment plutot aussitot").split(/[\s-]+/));
const LEMMA = {}; for (const [inf, l] of Object.entries(F)) for (const x of [...l, inf.replace("se ", "")]) LEMMA[bare(x)] = bare(inf.replace("se ", ""));
for (const l of ["vouloir veux veut voulons voulez veulent voulu voulait voulais voudrais voudrait voudrions", "pouvoir peux peut pouvons pouvez peuvent pu pouvait pouvais pourrais", "savoir sais sait savons savez su savait savais", "devoir dois doit devons devez du devait", "dire dis dit disons dites disait", "mettre mets met mettons mettez mis", "vendre vends vend vendons vendez vendent vendu", "connaitre connais connait connaissons connu", "recevoir recois recoit recu", "partir pars part partons partez parti", "repondre reponds repond repondu", "pleuvoir pleut plu pleuvait", "neiger neige", "vivre vis vit vivons vecu", "devenir deviens devient devenu devenus devenue", "tenir tiens tient tenu", "naitre ne", "finir finis finit fini", "choisir choisis choisit choisi"]) for (const x of l.split(" ")) LEMMA[x] = l.split(" ")[0];
const PP = new Set(Object.values(F).map(l => bare(l[4])).concat("dit mis vendu connu recu parti repondu plu vecu devenu devenus devenue tenu fini choisi pu su voulu".split(" ")));
const FSYN = ["voir regarder mater", "restaurant resto", "tele television", "professeur prof enseignant enseignante maitre", "ami amie pote copain copine amis", "enfant gosse gamin fils", "livre bouquin", "voiture auto", "job boulot travail", "supermarche super", "acheter prendre", "medecin docteur", "bruyant bruit", "ordinateur ordi pc", "sympa gentil", "grand gros", "maison domicile", "bureau entreprise societe travail boite", "dernier passe derniere passee", "prochain prochaine", "an annee ans annees", "beaucoup nombreux plein", "vouloir aimer souhaiter envie voudrais aimerais", "joli beau belle jolie", "bus autobus", "velo bicyclette", "photo photographie", "film cinema", "vetement habit fringue", "repas diner manger dejeuner", "train metro", "musee expo", "fac universite", "etudier apprendre reviser travailler", "discuter parler", "rentrer revenir retourner", "partir aller", "habiter vivre loger", "utiliser servir", "penser croire", "dire raconter", "pouvoir savoir peux peut pouvez sais", "devoir falloir", "chambre piece", "gateau gateaux patisserie", "bon delicieux", "content heureux", "difficile dur complique", "facile simple", "rapide vite", "environ vers dizaine", "souvent frequemment", "travailler bosser", "ancien vieux vieil vieille antique", "voir visiter regarder", "endroit lieu coin place", "magasin shopping boutique commercial course", "froid frais fraiche", "jour quotidien journee", "matin matinee", "soir soiree", "dormir sommeil", "monter gravir", "seul solo", "tranquille calme", "parapluie pepin", "argent sous fric thune", "billet ticket", "enormement beaucoup", "expliquer explication", "cuisiner cuisine preparer", "visage tete", "proche pres", "cher chere", "rue route chemin", "dessert glace", "maison chez", "doue bien fort bon", "soir nuit", "gens personne monde", "mari epoux", "femme epouse", "ordinateur pc", "telephone portable", "medicament cachet", "pluie pleuvoir", "neige neiger", "rencontrer croiser retrouver", "etudier bosser", "interessant drole marrant amusant"].map(l => l.split(" "));
const stem = w => { const l = LEMMA[w] || w; return l.length <= 4 ? l.replace(/[sx]$/, "") : l.slice(0, Math.max(4, Math.min(l.length - 2, 6))).replace(/s$/, ""); };
const GROUPS = [...FSYN, ...MOTS.trim().split("\n").map(l => pieces(l.split(" | ")[1]).map(g => bare(g).replace(/\(.*?\)/g, "").trim()).filter(g => g && !/[\s']/.test(g))).filter(l => l.length > 1)].map(l => l.map(stem));
const NUMS = "zero un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize".split(" "), TENS = { vingt: 20, trente: 30, quarante: 40, cinquante: 50 };
const words = s => bare(s).replace(/\([^)]*\)/g, " ").replace(/aujourd.hui/g, "aujourdhui").replace(/\b(vingt|trente|quarante|cinquante)\b/g, w => TENS[w]).replace(/\b(deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze|treize|quatorze|quinze|seize)\b/g, w => NUMS.indexOf(w)).replace(/(\d+)h\b/g, "$1 heures").replace(/(\d)([a-z])/g, "$1 $2").split(/[^a-z0-9]+/).filter(Boolean);
const near = (a, b) => a === b || a.length > 3 && b.length > 3 && (a.startsWith(b) || b.startsWith(a)) || GROUPS.some(g => g.includes(a) && g.includes(b));
/* Nom français d'un seul mot → le mot japonais, pour reconnaître une confusion */
const NOUNS = new Map(); for (const l of MOTS.trim().split("\n")) { const [a, g] = l.split(" | "), w = a.replace("!", "").split(",")[0]; if (g && DICT.get(norm(plain(w)))?.[0].t !== "v" && !/する$|[いな]$/.test(w)) for (const p of pieces(g)) { const k = words(p); if (k.length === 1 && !STOP.has(k[0]) && k[0].length > 3 && !/[(]/.test(p) && !NOUNS.has(stem(k[0]))) NOUNS.set(stem(k[0]), w); } }
const NEG = /(^|[^a-z])(pas|jamais|rien|personne|aucun|aucune|sans|ni)([^a-z]|$)/;
// Sans accent, « drôle » ressemble à un participe : après être, on exige le é
const PAST = s => { const w = words(s), acc = new Set((s.normalize("NFC").toLowerCase().match(/\p{L}+é(e|s|es)?(?!\p{L})/gu) || []).map(bare)); return w.some((x, i) => /^(ai|as|a|avons|avez|ont|suis|es|est|sommes|etes|sont)$/.test(x) && w.slice(i + 1, i + 5).some(y => PP.has(y) || /^(ete|eu|mis|vu|pu|voulu|recu|tenu|connu|perdu|repondu)$/.test(y) || (acc.has(y) || /^(ai|as|a|avons|avez|ont)$/.test(x)) && /[^aeiou]e(e|s|es)?$/.test(y) && y.length > 4 && !STOP.has(y) && !LEMMA[y])) || w.some(x => /(ais|ait|aient|ions|iez)$/.test(x) && !/^(francais|anglais|japonais|jamais|mais|fais|fait|sais|lait|portrait|vais|plait)$|rai(s|t|ent)$/.test(x)); };
function fr(typed, q) {
  const notes = [], add = (hard, bad, good, why, p = null) => notes.push({ hard, bad, good, why, p });
  const mine = words(typed).map(stem), seen = new Set(), miss = [];
  for (const w of words(q.fr)) { if (STOP.has(w) || seen.has(stem(w))) continue; seen.add(stem(w)); if (!mine.some(m => near(m, stem(w)))) miss.push(w); }
  const orig = q.fr.replace(/\([^)]*\)/g, "").split(/[^\p{L}0-9]+/u), show = w => w === "aujourdhui" ? "aujourd'hui" : /^\d/.test(w) ? NUMS[w] || w : orig.find(x => bare(x) === w) || w;
  const { ref } = parse(q.jp), end = ref.filter(isPred).at(-1), ask = /\?/.test(q.fr);
  const nr = NEG.test(bare(q.fr)), nt = NEG.test(bare(typed));
  if (nr !== nt && !ask) add(1, "", "", nr ? "La phrase japonaise est négative, pas la tienne." : "Ta phrase est négative, pas la japonaise.", end?.f ? formPoint({ ...end, f: { ...end.f, kind: end.f.kind === "teiru" ? "fin" : end.f.kind } }, null, q.tags) : null);
  if (end?.f?.past && PAST(q.fr) && !PAST(typed)) add(1, "", "", `${NAME(end)} est au passé, ta traduction n'y est pas.`, formPoint({ ...end, f: { ...end.f, kind: end.f.kind === "teiru" ? "fin" : end.f.kind } }, null, q.tags));
  if (end?.f && !end.f.past && /^(fin|teiru|tai)$/.test(end.f.kind) && !PAST(q.fr) && PAST(typed)) add(1, "", "", `${NAME(end)} n'est pas au passé, ta traduction si.`, end.t === "a" ? "adj.conj" : end.t === "c" ? "desu.conj" : end.f.pol ? "verbe.poli" : "verbe.neutre");
  // Chaque mot manquant est rattaché à son mot japonais : on peut dire ce qui a été oublié ou confondu
  const gl = b => pieces(sense(b)).map(p => words(p).filter(w => !STOP.has(w)).map(stem)).filter(l => l.length), has = s => mine.some(m => near(m, s)), full = [...new Set(words(q.fr).filter(w => !STOP.has(w)).map(stem))];
  const link = w => ref.find(b => gl(b).some(l => l.includes(stem(w)))) || ref.find(b => gl(b).some(l => l.some(s => near(s, stem(w)))));
  const extra = words(typed).filter(w => !STOP.has(w) && !full.some(s => near(s, stem(w))) && !ref.some(b => gl(b).some(l => l.some(s => near(s, stem(w)))))), lost = new Map(), loose = [];
  for (const w of miss) { const b = link(w); if (!b) loose.push(w); else if (b.lex[0] === "#" ? !(sense(b).match(/\d+/) || []).every(n => mine.includes(n)) : !gl(b).some(l => l.every(has)) && !(!isTime(b) && !extra.some(x => /^(petit|grand)/.test(x)) && gl(b).some(l => l.some(has)))) lost.set(b, [...(lost.get(b) || []), w]); }
  for (const [b, l] of lost) {
    const noun = b.t === "w" && (b.part || isTime(b) || b.lex[0] === "#"), digit = b.lex[0] === "#" ? extra.find(w => /^\d+$/.test(w)) : /petit|grand/.test(l) && extra.find(w => /^(petit|grand)e?$/.test(w)), other = noun && !digit && extra.map(w => [w, NOUNS.get(stem(w))]).find(x => x[1] && x[1] !== b.lex), what = `${b.lex.replace("#", "")} = ${sense(b)}`;
    if (digit) add(1, digit, sense(b), `${what}, pas ${digit}.`);
    else if (other) add(1, other[0], l.map(show).join(" "), `${what}. « ${other[0]} », c'est ${other[1]}.`);
    else if (noun && !extra.length) add(1, "", l.map(show).join(" "), `Oublié dans ta traduction : ${what}.`);
    else add(0, "", l.map(show).join(" "), `${what}. ${extra.length ? `Tu as écrit « ${extra.join(" ")} » : si` : "Je ne le retrouve pas. Si"} ça veut dire la même chose, c'est juste.`);
  }
  if (loose.length) add(0, "", loose.map(show).join(", "), "Je ne retrouve pas ça dans ta traduction. Si tu l'as dit autrement, c'est bon.");
  return { v: verdict(notes), notes };
}

globalThis.JUGE = { NEAR, mots, ja, fr, trou, parse, cut, clean, blocks, compare };
})();
