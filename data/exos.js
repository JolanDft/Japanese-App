/* Générateur d'exercices. Chaque notion fabrique des paires { jp, fr } au hasard :
   production = fr → jp, compréhension = jp → fr.
   Notation japonaise : 漢字(かな) = lecture ; [は] = particule qu'on peut cacher. */
(() => {
const rnd = n => Math.floor(Math.random() * n);
const pick = a => a[rnd(a.length)];
const coin = (p = .5) => Math.random() < p;
const cap = s => s[0].toUpperCase() + s.slice(1);

/* ───────── Lecture, furigana, comparaison ───────── */
const RUN = /([一-龯々0-9]+)\(([ぁ-んー]+)\)/g;
const plain = s => s.replace(/[\[\]]/g, "");
const ruby = s => plain(s).replace(RUN, "<ruby>$1<rt>$2</rt></ruby>");
const kanji = s => plain(s).replace(RUN, "$1");
const kana = s => plain(s).replace(RUN, "$2");

const NUM = "一二三四五六七八九";
const norm = s => s.normalize("NFKC")
  .replace(new RegExp(`([${NUM}]?)十([${NUM}]?)`, "g"), (_, a, b) => (a ? NUM.indexOf(a) + 1 : 1) * 10 + (b ? NUM.indexOf(b) + 1 : 0))
  .replace(new RegExp(`[${NUM}]`, "g"), c => NUM.indexOf(c) + 1)
  .replace(/[\s、。,.?!「」・~〜]/g, "")
  .replace(/では(?=ない|なかった|ありません)/g, "じゃ")
  .replace(/(じゃ|く)ありませんでした/g, "$1なかったです")
  .replace(/(じゃ|く)ありません/g, "$1ないです");
/* Accepte chaque mot en kanji ou en kana. */
const matcher = s => new RegExp("^" + plain(s).split(/([一-龯々0-9]+\([ぁ-んー]+\))/).map(x => {
  const m = x.match(/^(.+)\((.+)\)$/);
  return m ? `(?:${norm(m[1])}|${m[2]})` : norm(x);
}).join("") + "$");
const same = (typed, answers) => answers.some(a => matcher(a).test(norm(typed)));

/* ───────── Conjugaison japonaise ───────── */
const END = "うくぐすつぬぶむる";
const ROW = { a: "わかがさたなばまら", i: "いきぎしちにびみり", o: "おこごそとのぼもろ" };
const TA = ["った", "いた", "いだ", "した", "った", "んだ", "んだ", "んだ", "った"];
const isKuru = v => v.endsWith("来(く)る");
const isSuru = v => v.endsWith("する");
const base = (v, g, row) => {
  if (isKuru(v)) return v.slice(0, -5) + (row === "i" ? "来(き)" : "来(こ)");
  if (isSuru(v)) return v.slice(0, -2) + "し";
  if (g === 2) return v.slice(0, -1);
  if (v === "ある" && row === "a") return "";
  return v.slice(0, -1) + ROW[row][END.indexOf(v.at(-1))];
};
const ta = (v, g) => {
  if (isKuru(v) || isSuru(v) || g === 2) return base(v, g, "i") + "た";
  if (v.endsWith("行(い)く")) return v.slice(0, -1) + "った";
  return v.slice(0, -1) + TA[END.indexOf(v.at(-1))];
};
const te = (v, g) => ta(v, g).replace(/た$/, "て").replace(/だ$/, "で");
const vol = (v, g, pol) => pol ? base(v, g, "i") + "ましょう"
  : isKuru(v) ? base(v, g, "o") + "よう" : isSuru(v) || g === 2 ? base(v, g, "i") + "よう" : base(v, g, "o") + "う";
/* o = { past, neg, pol } */
const verb = (v, g, o = {}) => o.pol
  ? base(v, g, "i") + (o.neg ? (o.past ? "ませんでした" : "ません") : (o.past ? "ました" : "ます"))
  : o.neg ? base(v, g, "a") + (o.past ? "なかった" : "ない") : o.past ? ta(v, g) : v;
const adjI = (w, o = {}) => {
  const b = w === "いい" ? "よ" : w.slice(0, -1);
  return (o.neg ? b + (o.past ? "くなかった" : "くない") : o.past ? b + "かった" : w) + (o.pol ? "です" : "");
};
const da = (w, o = {}) => w + (o.neg ? (o.past ? "じゃなかった" : "じゃない") + (o.pol ? "です" : "")
  : o.pol ? (o.past ? "でした" : "です") : o.past ? "だった" : "だ");
const adj = (a, o) => a.k === "i" ? adjI(a.jp, o) : da(a.jp, o);
const teiru = (v, g, o) => verb(te(v, g) + "いる", 2, o);

const NAMES = o => `${o.past ? "passé" : "présent"}${o.neg ? " négatif" : ""}, ${o.pol ? "poli" : "neutre"}`;
const forms = pol => ({ past: coin(), neg: coin(), pol: pol ?? coin() });
const notBase = pol => { let o; do o = forms(pol); while (!o.past && !o.neg && !o.pol); return o; };

const whyVerb = (v, g, o) => {
  const e = v.at(-1), i = END.indexOf(e);
  if (isKuru(v)) return "来る est irrégulier : こない, きた, きます. Jamais de っ.";
  if (isSuru(v)) return "する est irrégulier : しない, した, します.";
  if (g === 2) return "Ichidan : on enlève る et on colle la terminaison.";
  if (o.pol) return `Godan : ${e} → ${ROW.i[i]}, puis ${o.neg ? (o.past ? "ませんでした" : "ません") : (o.past ? "ました" : "ます")}.`;
  if (o.neg) return `Godan : ${e} → ${ROW.a[i]}, puis ${o.past ? "なかった" : "ない"}.`;
  return v.endsWith("行(い)く") ? "行く est une exception : 行った." : `Godan : ${e} → ${TA[i]}.`;
};
const whyAdj = (a, o) => a.k === "i"
  ? (a.jp === "いい" ? "いい se conjugue sur よい : よくない, よかった." : "Adj. い : on enlève い → くない, かった, くなかった. Poli = + です (jamais いでした).")
  : "Adj. な : comme un nom avec だ・です → じゃない, だった, じゃなかった.";

/* ───────── Français ───────── */
const er = (r, e = "") => [r + "e", r + "e", r + e + "ons", r + "ez", r + "é"];
const F = { // je, il, nous, vous, participe
  lire: ["lis", "lit", "lisons", "lisez", "lu"], écrire: ["écris", "écrit", "écrivons", "écrivez", "écrit"],
  boire: ["bois", "boit", "buvons", "buvez", "bu"], prendre: ["prends", "prend", "prenons", "prenez", "pris"],
  comprendre: ["comprends", "comprend", "comprenons", "comprenez", "compris"],
  acheter: ["achète", "achète", "achetons", "achetez", "acheté"], faire: ["fais", "fait", "faisons", "faites", "fait"],
  aller: ["vais", "va", "allons", "allez", "allé"], venir: ["viens", "vient", "venons", "venez", "venu"],
  attendre: ["attends", "attend", "attendons", "attendez", "attendu"], descendre: ["descends", "descend", "descendons", "descendez", "descendu"],
  dormir: ["dors", "dort", "dormons", "dormez", "dormi"], sortir: ["sors", "sort", "sortons", "sortez", "sorti"],
  ouvrir: ["ouvre", "ouvre", "ouvrons", "ouvrez", "ouvert"], courir: ["cours", "court", "courons", "courez", "couru"],
  conduire: ["conduis", "conduit", "conduisons", "conduisez", "conduit"],
  voir: ["vois", "voit", "voyons", "voyez", "vu"], "se lever": ["lève", "lève", "levons", "levez", "levé"],
  manger: er("mang", "e"), nager: er("nag", "e"), ranger: er("rang", "e"), écouter: er("écout"), regarder: er("regard"),
  étudier: er("étudi"), jouer: er("jou"), travailler: er("travaill"), rentrer: er("rentr"), parler: er("parl"),
  traverser: er("travers"), marcher: er("march"), préparer: er("prépar"), fermer: er("ferm"), porter: er("port"),
  arriver: er("arriv"), monter: er("mont"), emporter: er("emport"), apporter: er("apport"),
  emmener: ["emmène", "emmène", "emmenons", "emmenez", "emmené"], amener: ["amène", "amène", "amenons", "amenez", "amené"],
  "se promener": ["promène", "promène", "promenons", "promenez", "promené"], perdre: ["perds", "perd", "perdons", "perdez", "perdu"],
  gagner: er("gagn"), chanter: er("chant"), habiter: er("habit")
};
const ETRE = new Set(["aller", "venir", "rentrer", "sortir", "descendre", "arriver", "monter", "se lever"]);
const WHO = {
  je: ["suis", "ai", "vais", "me"], tu: ["es", "as", "vas", "te"], il: ["est", "a", "va", "se"],
  on: ["est", "a", "va", "se"], vous: ["êtes", "avez", "allez", "vous"]
};
const elide = s => s.replace(/(?<!\p{L})(je|ne|me|te|se|de|que) (?=[aeiouyéèêhà](?!uit))/giu, (_, w) => w.slice(0, -1) + "'")
  .replace(/ +/g, " ").replace(/ (?=[.,])/g, "").trim();
const negObj = o => o.replace(/^(une|un|du|des|de la|de l') ?/, "de ");
const comp = (a, neg) => [a.o && (neg ? negObj(a.o) : a.o), a.c].filter(Boolean).join(" ");
const inf = (a, s = "je") => a.inf.replace(/^se /, WHO[s][3] + " ") + " " + comp(a);
/* t : pres, past, fut, saidPast, saidFut ; x = { name, agr (accord avec « que »), noObj } */
function fr(a, s, t, neg, x = {}) {
  const [je, il, , vous, pp] = F[a.inf], refl = a.inf.startsWith("se "), etre = ETRE.has(a.inf), w = WHO[s];
  const conj = s === "je" ? je : s === "vous" ? vous : s === "tu" ? (je === "vais" ? "vas" : je.endsWith("e") ? je + "s" : je) : il;
  const part = pp + (etre ? (s === "on" ? "s" : "") : ({ f: "e", mp: pp.endsWith("s") ? "" : "s", fp: "es" })[x.agr] || "");
  const core = {
    pres: [conj, ""], past: [w[etre ? 0 : 1], part], fut: [w[2], inf({ inf: a.inf }, s)],
    saidPast: [etre ? "était" : "avait", part], saidFut: ["allait", inf({ inf: a.inf }, s)]
  }[t];
  const pron = refl && !/fut/i.test(t) ? w[3] : "";
  return elide([x.name || s, neg && "ne", pron, core[0], neg && "pas", core[1], x.noObj ? a.c : comp(a, neg)].filter(Boolean).join(" "));
}

/* ───────── Actions ───────── */
const P = { // lieux : japonais, « à la… », nom seul
  bib: ["図書館(としょかん)", "à la bibliothèque", "la bibliothèque"], ch: ["部屋(へや)", "dans ma chambre", "la chambre"],
  cafe: ["カフェ", "au café", "le café (lieu)"], resto: ["レストラン", "au restaurant", "le restaurant"],
  parc: ["公園(こうえん)", "au parc", "le parc"], gare: ["駅(えき)", "à la gare", "la gare"],
  fac: ["大学(だいがく)", "à la fac", "la fac"], mais: ["家(いえ)", "à la maison", "la maison"],
  mer: ["海(うみ)", "à la mer", "la mer"], pisc: ["プール", "à la piscine", "la piscine"],
  grand: ["デパート", "au grand magasin", "le grand magasin"], kyo: ["京都(きょうと)", "à Kyoto", "Kyoto"],
  tok: ["東京(とうきょう)", "à Tokyo", "Tokyo"], osa: ["大阪(おおさか)", "à Osaka", "Osaka"]
};
const A = {};
/* jp, particule, verbe, groupe, infinitif, objet (o) ou complément (c), genre, lieux, étiquettes
   go = « aller faire » · inv = inviter · prog = en cours · like = aimer · rel = devient un nom · gen = phrase libre */
const act = (id, n, p, v, g, i, o, gd, pl, tags, why) =>
  A[id] = { id, n, p, v, g, inf: i, [gd ? "o" : "c"]: o, gd, pl: (pl || "").split(" ").filter(Boolean), tags: tags.split(" "), why };
act("livre", "本(ほん)", "を", "読(よ)む", 1, "lire", "un livre", "m", "bib ch cafe", "gen prog like rel que");
act("manga", "漫画(まんが)", "を", "読(よ)む", 1, "lire", "des mangas", "mp", "ch cafe", "gen prog like rel que hob");
act("journal", "新聞(しんぶん)", "を", "読(よ)む", 1, "lire", "le journal", "m", "cafe mais", "gen prog rel");
act("mus", "音楽(おんがく)", "を", "聞(き)く", 1, "écouter", "de la musique", "f", "ch mais", "gen prog like rel que hob");
act("film", "映画(えいが)", "を", "見(み)る", 2, "voir", "un film", "m", "kyo", "gen go inv like rel que hob");
act("tele", "テレビ", "を", "見(み)る", 2, "regarder", "la télé", "f", "ch mais", "gen prog like");
act("cafe", "コーヒー", "を", "飲(の)む", 1, "boire", "du café", "m", "cafe mais", "gen go inv prog rel que");
act("the", "お茶(ちゃ)", "を", "飲(の)む", 1, "boire", "du thé", "m", "cafe mais", "gen go inv prog rel que");
act("sushi", "寿司(すし)", "を", "食(た)べる", 2, "manger", "des sushis", "mp", "resto tok osa", "gen go inv prog like rel que");
act("ramen", "ラーメン", "を", "食(た)べる", 2, "manger", "des ramens", "mp", "resto tok", "gen go inv prog like rel que");
act("lettre", "手紙(てがみ)", "を", "書(か)く", 1, "écrire", "une lettre", "f", "ch cafe", "gen prog rel que");
act("souv", "お土産(みやげ)", "を", "買(か)う", 1, "acheter", "des souvenirs", "mp", "gare kyo", "gen go rel que");
act("vet", "服(ふく)", "を", "買(か)う", 1, "acheter", "des vêtements", "mp", "grand tok", "gen go like rel que");
act("photo", "写真(しゃしん)", "を", "撮(と)る", 1, "prendre", "des photos", "fp", "parc kyo mer", "gen go inv prog like rel que hob");
act("devoirs", "宿題(しゅくだい)", "を", "する", 3, "faire", "les devoirs", "mp", "bib ch", "gen prog");
act("jap", "日本語(にほんご)", "を", "勉強(べんきょう)する", 3, "étudier", "le japonais", "m", "bib fac", "gen prog like dur");
act("sport", "スポーツ", "を", "する", 3, "faire", "du sport", "m", "parc fac", "gen inv like hob freq");
act("tennis", "テニス", "を", "する", 3, "jouer", "au tennis", "", "parc fac", "gen go inv prog like hob freq dur");
act("jouer", "", "", "遊(あそ)ぶ", 1, "jouer", "", "", "parc mer", "gen go inv prog like");
act("trav", "", "", "働(はたら)く", 1, "travailler", "", "", "resto fac tok", "gen prog dur");
act("nager", "", "", "泳(およ)ぐ", 1, "nager", "", "", "mer pisc", "gen go inv prog like hob can freq");
act("courir", "", "", "走(はし)る", 1, "courir", "", "", "parc", "gen inv prog like hob freq", "走る : godan déguisé (走った, 走らない).");
act("dormir", "", "", "寝(ね)る", 2, "dormir", "", "", "ch mais", "gen prog like");
act("gateau", "ケーキ", "を", "作(つく)る", 1, "préparer", "un gâteau", "m", "mais", "gen inv prog like rel que hob");
act("diner", "晩(ばん)ご飯(はん)", "を", "作(つく)る", 1, "préparer", "le dîner", "m", "mais", "gen prog");
act("chant", "歌(うた)", "を", "歌(うた)う", 1, "chanter", "une chanson", "f", "parc", "gen inv prog like can");
act("ranger", "部屋(へや)", "を", "掃除(そうじ)する", 3, "ranger", "la chambre", "f", "", "gen prog");
const wParc = "On parcourt ce lieu → を.", wQuit = "Lieu qu'on quitte → を.";
act("pont", "橋(はし)", "を", "渡(わた)る", 1, "traverser", "le pont", "m", "", "gen line", wParc);
act("rue", "道(みち)", "を", "歩(ある)く", 1, "marcher", "dans la rue", "", "", "gen line", wParc);
act("prom", "公園(こうえん)", "を", "散歩(さんぽ)する", 3, "se promener", "dans le parc", "", "", "gen line", wParc);
act("sortir", "家(いえ)", "を", "出(で)る", 2, "sortir", "de la maison", "", "", "gen line", wQuit);
act("desc", "電車(でんしゃ)", "を", "降(お)りる", 2, "descendre", "du train", "", "", "gen line", wQuit);
act("voirami", "友達(ともだち)", "に", "会(あ)う", 1, "voir", "un ami", "m", "gare cafe fac", "gen go solo ni", "会う demande に (jamais を).");
act("voirprof", "先生(せんせい)", "に", "会(あ)う", 1, "voir", "le prof", "m", "fac bib", "gen go solo ni", "会う demande に (jamais を).");
act("parprof", "先生(せんせい)", "に", "話(はな)す", 1, "parler", "au prof", "", "fac", "gen solo ni", "La personne visée → に.");
act("bus", "バス", "を", "待(ま)つ", 1, "attendre", "le bus", "m", "gare", "gen solo prog");
act("ami", "友達(ともだち)", "を", "待(ま)つ", 1, "attendre", "un ami", "m", "gare parc cafe", "gen solo prog");
act("train", "電車(でんしゃ)", "に", "乗(の)る", 1, "prendre", "le train", "m", "", "gen ni", "乗る (monter dans) demande に.");
act("bain", "お風呂(ふろ)", "に", "入(はい)る", 1, "prendre", "un bain", "m", "", "gen solo ni", "入る (entrer dans) demande に. Godan déguisé : 入った.");
act("arriver", "駅(えき)", "に", "着(つ)く", 1, "arriver", "à la gare", "", "", "gen ni", "Point d'arrivée → に.");
for (const k of ["kyo", "tok", "osa", "mer", "fac"]) act("a" + k, P[k][0], "に", "行(い)く", 1, "aller", P[k][1], "", "", "gen inv move ni", "Destination → に (ou へ).");
act("rentrer", "家(いえ)", "に", "帰(かえ)る", 1, "rentrer", "à la maison", "", "", "gen move ni", "Destination → に. 帰る : godan déguisé (帰った, 帰らない).");
act("rentfr", "フランス", "に", "帰(かえ)る", 1, "rentrer", "en France", "", "", "gen move ni", "Destination → に. 帰る : godan déguisé (帰った, 帰らない).");
act("lever", "", "", "起(お)きる", 2, "se lever", "", "", "", "x");
act("douche", "シャワー", "を", "浴(あ)びる", 2, "prendre", "une douche", "f", "", "x");
act("petitdej", "朝(あさ)ご飯(はん)", "を", "食(た)べる", 2, "prendre", "le petit-déjeuner", "m", "", "x");
act("fuji", "富士山(ふじさん)", "に", "登(のぼ)る", 1, "monter", "sur le mont Fuji", "", "", "x ni exp", "Point d'arrivée → に.");
act("perdre", "田中(たなか)さん", "に", "負(ま)ける", 2, "perdre", "contre Tanaka", "", "", "x ni", "Perdre / gagner contre quelqu'un → に.");
act("fen", "窓(まど)", "を", "開(あ)ける", 2, "ouvrir", "la fenêtre", "f", "", "offer ask");
act("porte", "ドア", "を", "閉(し)める", 2, "fermer", "la porte", "f", "", "offer ask");
act("bag", "荷物(にもつ)", "を", "持(も)つ", 1, "porter", "les bagages", "mp", "", "offer ask");
act("venirfac", "大学(だいがく)", "に", "来(く)る", 3, "venir", "à la fac", "", "", "come");
act("venirjp", "日本(にほん)", "に", "来(く)る", 3, "venir", "au Japon", "", "", "come");
act("auto", "車(くるま)", "を", "運転(うんてん)する", 3, "conduire", "la voiture", "f", "", "can like");
act("kanji", "漢字(かんじ)", "を", "読(よ)む", 1, "lire", "les kanjis", "mp", "", "can ask");
act("parjp", "日本語(にほんご)", "を", "話(はな)す", 1, "parler", "japonais", "", "", "can like");
const tag = t => Object.values(A).filter(a => a.tags.includes(t));

/* Sens propre du verbe, quand le français de la phrase dit autrement (« prendre un bain » = entrer dans le bain) */
const GLOSS = { "入(はい)る": "entrer", "乗(の)る": "monter (dans un transport)", "浴(あ)びる": "prendre (une douche)", "食(た)べる": "manger", "会(あ)う": "rencontrer, voir",
  "見(み)る": "voir, regarder", "撮(と)る": "prendre (en photo)", "作(つく)る": "faire, préparer", "遊(あそ)ぶ": "jouer, s'amuser", "する": "faire", "出(で)る": "sortir, quitter", "歩(ある)く": "marcher" };
const gloss = a => GLOSS[a.v] || a.inf;

/* Verbes seuls, pour les exercices de conjugaison */
const VERBS = [...new Map(Object.values(A).map(a => [a.v, [a.v, a.g, gloss(a)]])).values(),
  ["急(いそ)ぐ", 1, "se dépêcher"], ["座(すわ)る", 1, "s'asseoir"], ["切(き)る", 1, "couper"], ["知(し)る", 1, "connaître"],
  ["分(わ)かる", 1, "comprendre"], ["呼(よ)ぶ", 1, "appeler"], ["着(き)る", 2, "porter (un haut)"], ["教(おし)える", 2, "enseigner"],
  ["ある", 1, "exister (objet)"], ["いる", 2, "exister (être vivant)"], ["死(し)ぬ", 1, "mourir"], ["貸(か)す", 1, "prêter"], ["住(す)む", 1, "habiter"]
];

const TIME = {
  past: [["昨日(きのう)", "hier"], ["先週(せんしゅう)", "la semaine dernière"], ["昨日(きのう)の夜(よる)", "hier soir"]],
  fut: [["明日(あした)", "demain"], ["来週(らいしゅう)", "la semaine prochaine"], ["今晩(こんばん)", "ce soir"]],
  pres: [["毎日(まいにち)", "tous les jours"], ["毎週(まいしゅう)", "toutes les semaines"]],
  neg: [["今日(きょう)", "aujourd'hui"]]
};
const WITH = [["友達(ともだち)[と]", "avec un ami"], ["家族(かぞく)[と]", "avec ma famille"], ["兄(あに)[と]", "avec mon grand frère"], ["一人(ひとり)[で]", "seul"]];
const PEOPLE = [["田中(たなか)さん", "Tanaka"], ["兄(あに)", "mon grand frère"], ["父(ちち)", "mon père"], ["先生(せんせい)", "le prof"]];

const obj = a => a.n + (a.p ? `[${a.p}]` : "");
const vocOf = a => [a.n && [a.n, a.o || nounOf(a)], [a.v, gloss(a)]].filter(Boolean);
const nounOf = a => (a.c || "").replace(/^(à|dans|en) /, "").replace(/^au /, "le ").replace(/^du /, "le ").replace(/^de /, "");
const perms = a => a.length < 2 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p]));

/* Phrase complète à partir d'une action. o = { past, neg, pol, who, time, place, with, extra:[[jp,fr]], end(jp) } */
function sent(a, o = {}) {
  const t = o.past ? "past" : o.time === "fut" ? "fut" : "pres";
  const time = o.time ? pick(TIME[o.neg && t === "pres" ? "neg" : o.time]) : null;
  const pl = o.place ? P[o.place] : null, wi = o.with ? pick(WITH) : null;
  const mid = [time && time[0], wi && wi[0], pl && pl[0] + "[で]", ...(o.extra || []).map(e => e[0])].filter(Boolean);
  const head = o.who ? o.who[0] + (o.who[2] || "[は]") : "";
  const tail = obj(a) + verb(a.v, a.g, o);
  const f = fr(a, o.who ? "il" : o.s || "je", t, o.neg, o.who ? { name: o.who[1] } : {});
  let place = pl ? pl[1] : "";
  if (o.who) place = place.replace("ma chambre", "sa chambre");
  const s = [f, place, wi && wi[1], ...(o.extra || []).map(e => e[1])].filter(Boolean).join(" ");
  const alt = perms(mid).slice(1).map(m => head + m.join("") + tail);
  const all = [head + mid.join("") + tail, ...alt];
  if (a.tags.includes("move")) all.push(...all.map(x => x.replace("[に]" + verb(a.v, a.g, o), "[へ]" + verb(a.v, a.g, o))));
  return {
    jp: all[0], alts: all.slice(1), fr: cap(time ? `${time[1]}, ${s}` : s) + ".", pol: !!o.pol,
    voc: [...vocOf(a), ...(pl ? [[pl[0], pl[2]]] : []), ...(time ? [time] : [])]
  };
}
/* Phrase libre : tire temps, lieu, compagnie au hasard */
function free(a, o = {}) {
  const f = { ...forms(o.pol), ...o }, rare = a.id === "rentfr" || a.id === "venirjp"; // pas « tous les jours »
  return Object.assign(f, {
    time: "time" in o ? o.time : coin(.6) ? (f.past ? "past" : coin() || rare ? "fut" : "pres") : null,
    place: "place" in o ? o.place : a.pl.length && coin() ? pick(a.pl) : null,
    with: o.with ?? (!a.tags.includes("solo") && coin(.25))
  }), sent(a, f);
}
const cloze = (it, p, why) => ({ ...it, why, ask: {
  inst: "Complète avec la bonne particule", q: it.jp.replace(`[${p}]`, "（　）"), hint: it.fr, a: p,
  alts: p === "に" && /\[に\](行|来|帰|着)/.test(it.jp) ? ["へ"] : [] // へ est juste aussi avec un déplacement
} });
const maybeCloze = (it, p, why, prob = .5) => coin(prob) ? cloze(it, p, why) : { ...it, why };
/* Exercice de conjugaison : mot → forme demandée */
const drill = (word, gloss, target, a, why, alts = []) =>
  ({ jp: a, fr: `${gloss} → ${target}`, why, voc: [[word, gloss]], alts, raw: true, ask: { inst: "Conjugue", q: word, hint: `${gloss} → ${target}`, a } });

/* ───────── Adjectifs et noms ───────── */
const ADJ = {};
for (const [jp, k, m, f] of [
  ["高(たか)い", "i", "cher", "chère"], ["安(やす)い", "i", "bon marché", "bon marché"], ["新(あたら)しい", "i", "neuf", "neuve"], ["古(ふる)い", "i", "vieux", "vieille"],
  ["大(おお)きい", "i", "grand", "grande"], ["小(ちい)さい", "i", "petit", "petite"], ["広(ひろ)い", "i", "spacieux", "spacieuse"], ["狭(せま)い", "i", "étroit", "étroite"],
  ["面白(おもしろ)い", "i", "intéressant", "intéressante"], ["おいしい", "i", "bon (au goût)", "bonne (au goût)"], ["難(むずか)しい", "i", "difficile", "difficile"],
  ["楽(たの)しい", "i", "amusant", "amusante"], ["忙(いそが)しい", "i", "occupé", "occupée"], ["いい", "i", "bien", "bien"],
  ["静(しず)か", "na", "calme", "calme"], ["きれい", "na", "joli", "jolie"], ["有名(ゆうめい)", "na", "célèbre", "célèbre"], ["便利(べんり)", "na", "pratique", "pratique"],
  ["大変(たいへん)", "na", "dur (éprouvant)", "dure (éprouvante)"], ["暇(ひま)", "na", "libre", "libre"], ["元気(げんき)", "na", "en forme", "en forme"], ["親切(しんせつ)", "na", "gentil", "gentille"]
]) ADJ[kanji(jp)] = { jp, k, m, f };
const THINGS = [ // japonais, démonstratif possible, nom français, genre, adjectifs
  ["本(ほん)", "livre", "m", "高い 安い 新しい 古い 面白い 難しい 有名"], ["部屋(へや)", "chambre", "f", "広い 狭い 静か きれい 新しい"],
  ["店(みせ)", "magasin", "m", "高い 安い 有名 便利 大きい 小さい いい"], ["車(くるま)", "voiture", "f", "高い 安い 新しい 古い 大きい 小さい きれい 便利"],
  ["映画(えいが)", "film", "m", "面白い 難しい 有名 いい"], ["ラーメン", "ramen", "m", "おいしい 高い 安い 有名"],
  ["町(まち)", "ville", "f", "静か きれい 便利 古い 有名 大きい 小さい"], ["大学(だいがく)", "fac", "f", "大きい 新しい 有名 きれい"],
  ["かばん", "sac", "m", "高い 安い 新しい 古い 大きい 小さい 便利"], ["時計(とけい)", "montre", "f", "高い 安い 新しい 古い きれい"]
].map(([jp, f, g, a]) => ({ jp, f, g, a: a.split(" ").map(k => ADJ[k]) }));
const ME = ["忙しい", "暇", "元気"].map(k => ADJ[k]);
const OPP = [["高い", "安い"], ["新しい", "古い"], ["広い", "狭い"], ["大きい", "小さい"]];
const cet = (n, x = "") => `${n.g === "f" ? "cette" : "ce"} ${n.f}${x}`;
const def = n => `${n.g === "f" ? "la" : "le"} ${n.f}`;
const etre = (s, o) => `${s} ${o.neg ? "n'" : ""}${o.past ? "était" : "est"}${o.neg ? " pas" : ""}`;
const jeSuis = o => `${o.neg ? "je n'étais pas|je ne suis pas" : "j'étais|je suis"}`.split("|")[o.past ? 0 : 1];

/* ───────── Nombres ───────── */
const NB = [null, "一人(ひとり)", "二人(ふたり)", "三人(さんにん)", "四人(よにん)", "五人(ごにん)", "六人(ろくにん)", "七人(しちにん)", "八人(はちにん)", "九人(きゅうにん)", "十人(じゅうにん)"];
const FOIS = [null, "一回(いっかい)", "二回(にかい)", "三回(さんかい)", "四回(よんかい)"];
const HEURE = [null, "いち", "に", "さん", "よ", "ご", "ろく", "しち", "はち", "く", "じゅう", "じゅういち", "じゅうに"];
const heure = n => `${n}時(${HEURE[n]}じ)`;
const DUREE = [...[1, 2, 3, 4, 5].map(n => [`${n}時間(${HEURE[n]}じかん)`, `${n} heure${n > 1 ? "s" : ""}`]),
  ["10分(じゅっぷん)", "10 minutes"], ["20分(にじゅっぷん)", "20 minutes"], ["30分(さんじゅっぷん)", "30 minutes"]];
const LONG = [["一年(いちねん)", "1 an"], ["二年(にねん)", "2 ans"], ["三年(さんねん)", "3 ans"], ["二(に)か月(げつ)", "2 mois"], ["三(さん)か月(げつ)", "3 mois"], ["六(ろっ)か月(げつ)", "6 mois"]];

/* ═════════ Une fonction par notion (id = celui de la fiche) ═════════ */
const G = {
  desu() {
    const o = forms(), n = pick([["学生(がくせい)", "étudiant"], ["先生(せんせい)", "professeur"], ["医者(いしゃ)", "médecin"], ["会社員(かいしゃいん)", "employé de bureau"], ["日本人(にほんじん)", "japonais"], ["フランス人(じん)", "français"], ["友達(ともだち)", "un ami"]]);
    const why = "Nom + だ・です. Négatif : じゃない. Passé : だった・でした. Passé négatif : じゃなかった.";
    if (coin(.3)) return drill(n[0], n[1], NAMES(o), da(n[0], o), why);
    if (coin(.4) && n[1] !== "un ami") return { jp: da(n[0], o), alts: [da("私(わたし)は" + n[0], o)], fr: cap(`${jeSuis(o)} ${n[1]}.`), pol: o.pol, voc: [n], why };
    const p = pick(PEOPLE.slice(0, 3)); if (n[1] === "un ami") return G.desu();
    return { jp: da(`${p[0]}は${n[0]}`, o), fr: cap(`${etre(p[1], o)} ${n[1]}.`), pol: o.pol, voc: [n, p], why };
  },

  question() {
    const kind = pick(["poli", "neutre", "no"]), voc = [], r = kind === "poli" ? "vous" : "tu";
    const label = { poli: "poli", neutre: "neutre, sans particule", no: "neutre avec の : « ah bon ? »" }[kind];
    let jp, f;
    if (coin(.55)) {
      const q = pick([["学生(がくせい)", "n", "Tu es étudiant ?", "Vous êtes étudiant ?", "étudiant"], ["日本人(にほんじん)", "n", "Tu es japonais ?", "Vous êtes japonais ?", "japonais"],
        ["暇(ひま)", "n", "Tu es libre ?", "Vous êtes libre ?", "libre"], ["本当(ほんとう)", "n", "C'est vrai ?", "C'est vrai ?", "vrai"], ["静(しず)か", "n", "C'est calme ?", "C'est calme ?", "calme"], ["有名(ゆうめい)", "n", "C'est célèbre ?", "C'est célèbre ?", "célèbre"],
        ["寒(さむ)い", "i", "Tu as froid ?", "Vous avez froid ?", "froid"], ["忙(いそが)しい", "i", "Tu es occupé ?", "Vous êtes occupé ?", "occupé"], ["高(たか)い", "i", "C'est cher ?", "C'est cher ?", "cher"],
        ["おいしい", "i", "C'est bon ?", "C'est bon ?", "bon"], ["眠(ねむ)い", "i", "Tu as sommeil ?", "Vous avez sommeil ?", "qui a sommeil"], ["難(むずか)しい", "i", "C'est difficile ?", "C'est difficile ?", "difficile"]]);
      voc.push([q[0], q[4]]);
      jp = q[0] + (kind === "poli" ? "ですか" : kind === "no" ? (q[1] === "n" ? "なの" : "の") : "") + "？";
      f = kind === "poli" ? q[3] : q[2];
    } else {
      const a = pick(tag("gen")), o = { past: coin(), neg: coin(.3), pol: kind === "poli" };
      voc.push(...vocOf(a));
      jp = obj(a) + verb(a.v, a.g, o) + { poli: "か", no: "の", neutre: "" }[kind] + "？";
      f = cap(fr(a, r, o.past ? "past" : "pres", o.neg)) + " ?";
    }
    return { jp, fr: f, reg: label, voc, why: "Poli : です・ます + か. Neutre : intonation, ou + の (surprise, curiosité). なの seulement après un nom ou un adj. な." };
  },

  waga() {
    const k = rnd(6), pol = coin();
    if (k === 0) { const a = pick(tag("gen")), it = sent(a, { who: ["誰(だれ)", "qui", "[が]"], past: coin(), pol });
      it.jp += pol ? "か？" : "？"; it.alts = []; it.fr = it.fr.replace(".", " ?"); return maybeCloze(it, "が", "Mot interrogatif sujet → toujours が."); }
    if (k === 1) { const p = pick(PEOPLE); return maybeCloze(sent(pick(tag("gen")), { who: [p[0], `c'est ${p[1]} qui`, "[が]"], past: coin(), pol }), "が", "On met en valeur QUI l'a fait → が. は parlerait juste de cette personne."); }
    if (k === 2) {
      const p = pick([...PEOPLE.slice(0, 3), ["姉(あね)", "ma grande sœur"]]), fem = p[1].startsWith("ma "), b = pick([["背(せ)", "高(たか)い", fem ? "est grande" : "est grand", "taille / haut"], ["背(せ)", "低(ひく)い", fem ? "est petite" : "est petit", "taille / bas"], ["髪(かみ)", "長(なが)い", "a les cheveux longs", "cheveux / long"], ["髪(かみ)", "短(みじか)い", "a les cheveux courts", "cheveux / court"], ["目(め)", "大(おお)きい", "a de grands yeux", "yeux / grand"], ["足(あし)", "長(なが)い", "a de longues jambes", "jambes / long"]]);
      const [x, y] = b[3].split(" / ");
      return maybeCloze({ jp: `${p[0]}[は]${b[0]}[が]${adjI(b[1], { pol })}`, fr: cap(`${p[1]} ${b[2]}.`), pol, voc: [p, [b[0], x], [b[1], y]] }, pick(["は", "が"]), "Thème は + partie が + adjectif : « quant à A, B est… ».");
    }
    if (k === 3) {
      const n = pick([["猫(ねこ)", "les chats"], ["日本(にほん)", "le Japon"], ["寿司(すし)", "les sushis"], ["音楽(おんがく)", "la musique"], ["漫画(まんが)", "les mangas"], ["海(うみ)", "la mer"], ["コーヒー", "le café"]]), neg = coin(.35), past = coin(.3);
      return maybeCloze({ jp: `${n[0]}[が]${da("好(す)き", { neg, past, pol })}`, alts: [`${n[0]}は${da("好(す)き", { neg, past, pol })}`], fr: (neg ? (past ? "Je n'aimais pas " : "Je n'aime pas ") : past ? "J'aimais " : "J'aime ") + n[1] + ".", pol, voc: [n, ["好(す)き", "aimé, qui plaît"]] }, "が", "好き, ほしい, 分かる, できる → が (pas を).");
    }
    if (k === 4) {
      const [x, y, v, g, f] = pick([[["肉(にく)", "la viande", "de viande"], ["魚(さかな)", "le poisson", "de poisson"], "食(た)べる", 2, "manger"], [["コーヒー", "le café", "de café"], ["お茶(ちゃ)", "le thé", "de thé"], "飲(の)む", 1, "boire"], [["漫画(まんが)", "les mangas", "de mangas"], ["新聞(しんぶん)", "le journal", "le journal"], "読(よ)む", 1, "lire"]]), [p, q] = coin() ? [x, y] : [y, x];
      const de = s => s.replace(/^la /, "de la ").replace(/^le journal/, "le  journal").replace(/^le (?! )/, "du ").replace(/^les /, "des ").replace("  ", " ");
      return maybeCloze({ jp: `${p[0]}[は]${verb(v, g, { pol })}が、${q[0]}[は]${verb(v, g, { neg: true, pol })}`, fr: cap(`je ${F[f][0]} ${de(p[1])}, mais je ne ${F[f][0]} pas ${q[2]}.`), pol, voc: [p, q, [v, f]] }, "は", "On oppose deux choses → は et は.");
    }
    const q = pick([["飲(の)む", 1, "Qu'est-ce que tu bois ?", "Qu'est-ce que vous buvez ?", "を", "boire"], ["食(た)べる", 2, "Qu'est-ce que tu manges ?", "Qu'est-ce que vous mangez ?", "を", "manger"], ["買(か)う", 1, "Qu'est-ce que tu achètes ?", "Qu'est-ce que vous achetez ?", "を", "acheter"], ["好(す)き", 0, "Qu'est-ce que tu aimes ?", "Qu'est-ce que vous aimez ?", "が", "aimé, qui plaît"], ["ほしい", 0, "Qu'est-ce que tu veux ?", "Qu'est-ce que vous voulez ?", "が", "voulu (un objet)"]]);
    return maybeCloze({ jp: `何(なに)[${q[4]}]${q[1] ? verb(q[0], q[1], { pol }) : q[0] + (pol ? "です" : "")}${pol ? "か" : ""}？`, fr: pol ? q[3] : q[2], pol, voc: [[q[0], q[5]]] }, q[4], "何 prend la particule qu'aurait la réponse : コーヒーを飲む → 何を, 寿司が好き → 何が.", .6);
  },

  kosoado() {
    const D = pick([["こ", "près de moi"], ["そ", "près de toi"], ["あ", "loin de nous"]]), pol = coin(), k = rnd(4);
    const why = "こ près de moi · そ près de toi · あ loin · ど question. Avec un nom : この本. Tout seul : これ.";
    if (k === 0) { const n = pick(THINGS.filter(n => !/町|大学/.test(n.jp))), a = pick(n.a), o = { neg: coin(.3), pol }; return { jp: `${D[0]}の${n.jp}は${adj(a, o)}`, fr: cap(`${etre(cet(n, ` (${D[1]})`), o)} ${a[n.g]}.`), pol, voc: [[n.jp, n.f], [a.jp, a.m]], why }; }
    if (k === 1) { const n = pick(THINGS.filter(n => /本|車|かばん|時計|部屋/.test(n.jp))), w = pick([["私(わたし)", "MOI"], ...PEOPLE.slice(0, 3)]), o = { neg: coin(.3), pol };
      const f = w[1] === "MOI" ? `${n.g === "f" ? "ma" : "mon"} ${n.f}` : `${def(n)} de ${w[1]}`;
      return { jp: da(`${D[0]}れは${w[0]}の${n.jp}`, o), fr: `Ça (${D[1]}), ${o.neg ? "ce n'est pas" : "c'est"} ${f}.`, pol, voc: [[n.jp, n.f]], why }; }
    if (k === 2) { const p = pick([["駅(えき)", "la gare"], ["図書館(としょかん)", "la bibliothèque"], ["トイレ", "les toilettes"], ["レストラン", "le restaurant"]]), pl = p[1].startsWith("les"), l = pick([["ここ", "ici"], ["そこ", "là (près de toi)"], ["あそこ", "là-bas"], ["どこ", ""]]), q = !l[1];
      return { jp: `${p[0]}は${l[0]}${pol ? "です" : q ? "" : "だ"}${q ? (pol ? "か？" : "？") : ""}`, fr: q ? `Où ${pl ? "sont" : "est"} ${p[1]} ?` : cap(`${p[1]} ${pl ? "sont" : "est"} ${l[1]}.`), pol, voc: [p], why }; }
    const a = pick(tag("que").filter(a => !["mus", "cafe", "the"].includes(a.id)));
    return { jp: `どの${a.n}[を]${verb(a.v, a.g, { past: true, pol })}${pol ? "か" : ""}？`, fr: `${{ m: "Quel", f: "Quelle", mp: "Quels", fp: "Quelles" }[a.gd]} ${a.o.replace(/^\S+ /, "")} ${pol ? "avez-vous" : "as-tu"} ${fr(a, "tu", "past", false, { agr: a.gd, noObj: true }).replace(/^tu as /, "")} ?`, pol, voc: vocOf(a), why: "« Quel + nom » = どの + nom (どれ s'emploie tout seul)." };
  },

  nom() {
    const k = rnd(4), pol = coin();
    if (k === 0) { const n = pick([["本(ほん)", "livre", "m"], ["車(くるま)", "voiture", "f"], ["部屋(へや)", "chambre", "f"], ["かばん", "sac", "m"], ["写真(しゃしん)", "photo", "f"], ["時計(とけい)", "montre", "f"]]), w = pick([["友達(ともだち)", "un ami"], ["先生(せんせい)", "prof"], ["田中(たなか)さん", "Tanaka"], ["兄(あに)", "mon grand frère"], ["母(はは)", "ma mère"]]);
      const o = pick([null, forms(pol)]), f = `${n[2] === "f" ? "la" : "le"} ${n[1]} ${w[1] === "prof" ? "du prof" : elide("de " + w[1])}`, jp = `${w[0]}の${n[0]}`;
      return { jp: o ? da(jp, o) : jp, fr: o ? cap(`${o.neg ? (o.past ? "ce n'était pas" : "ce n'est pas") : o.past ? "c'était" : "c'est"} ${f}.`) : cap(f), pol: o ? pol : undefined, voc: [[n[0], n[1]], w[1] === "prof" ? [w[0], "le prof"] : w], why: "Nom + nom → の entre les deux. Le nom principal est à la fin." }; }
    if (k === 1) { const l = pick([["日本語(にほんご)", "japonais"], ["英語(えいご)", "anglais"], ["フランス語(ご)", "français"]]), n = pick([["先生(せんせい)", "un prof"], ["本(ほん)", "un livre"], ["宿題(しゅくだい)", "des devoirs"], ["試験(しけん)", "un examen"]]);
      return { jp: `${l[0]}の${n[0]}`, fr: cap(elide(`${n[1]} de ${l[1]}`)), voc: [l, n], why: "Nom + nom → の entre les deux." }; }
    if (k === 2) { const c = pick([["赤(あか)い", "rouge", "rouge"], ["青(あお)い", "bleu", "bleue"], ["白(しろ)い", "blanc", "blanche"], ["黒(くろ)い", "noir", "noire"], ["黄色(きいろ)い", "jaune", "jaune"], ["緑(みどり)", "vert", "verte"], ["ピンク", "rose", "rose"], ["紫(むらさき)", "violet", "violette"]]), n = pick([["シャツ", "chemise", 2], ["帽子(ぼうし)", "chapeau", 1], ["かばん", "sac", 1], ["車(くるま)", "voiture", 2], ["スカート", "jupe", 2]]), i = c[0].endsWith("い");
      const buy = coin(); return { jp: c[0] + (i ? "" : "の") + n[0] + (buy ? "[を]" + verb("買(か)う", 1, { past: true, pol }) : ""), fr: `${buy ? "J'ai acheté u" : "U"}n${n[2] === 2 ? "e" : ""} ${n[1]} ${c[n[2]]}${buy ? "." : ""}`, pol: buy ? pol : undefined, voc: [[c[0], c[1]], [n[0], n[1]]], why: "Couleur en い → rien (白い帽子). Les autres (緑, ピンク, 紫…) sont des noms → の." }; }
    const n = pick(THINGS.filter(n => n.g)), a = pick(n.a.filter(a => a.jp !== "いい")), s = coin();
    const before = { "大(おお)きい": 1, "小(ちい)さい": 1, "古(ふる)い": 1, "きれい": 1 }[a.jp], w = a[n.g].replace(/ \(.*/, ""), un = n.g === "f" ? "une" : "un";
    const f = `${un} ${a.jp === "おいしい" ? "bon " + n.f : before ? `${w} ${n.f}` : `${n.f} ${w}`}`, jp = a.jp + (a.k === "na" ? "な" : "") + n.jp;
    return { jp: s ? `ここは${da(jp, { pol })}` : jp, ...(s && !/部屋|店|町|大学/.test(n.jp) ? { jp: `これは${da(jp, { pol })}` } : {}), fr: s ? `${/部屋|店|町|大学/.test(n.jp) ? "Ici, c'est" : "Ça (près de moi), c'est"} ${f}.` : cap(f), pol: s ? pol : undefined, voc: [[a.jp, a.m], [n.jp, n.f]], why: a.k === "na" ? "Adj. な devant un nom → な." : "Adj. い devant un nom → rien, jamais の." };
  },

  relative() {
    const why = "Verbe à la forme NEUTRE juste devant le nom. Jamais ます, jamais て seul, jamais の.";
    if (coin(.35)) {
      const c = pick([["帽子(ぼうし)", "かぶる", 1, "porte un chapeau", "un chapeau"], ["コート", "着(き)る", 2, "porte un manteau", "un manteau"], ["眼鏡(めがね)", "かける", 2, "porte des lunettes", "des lunettes"], ["靴(くつ)", "はく", 1, "porte des chaussures", "des chaussures"], ...tag("prog").filter(a => a.p === "を").map(a => [a.n, a.v, a.g, fr(a, "il", "pres", false, { name: "" }).replace(/^il /, ""), a.o || nounOf(a), a.inf])]);
      const t = pick([["人(ひと)", "la personne", "une personne"], ["学生(がくせい)", "l'étudiant", "un étudiant"]]);
      return { jp: `${c[0]}[を]${te(c[1], c[2])}いる${t[0]}`, alts: [`${c[0]}を${te(c[1], c[2])}る${t[0]}`], fr: cap(`${t[1]} qui ${c[3]}`) + (c[5] ? " (en ce moment)" : ""), voc: [[c[0], c[4]], [c[1], c[5] || "porter (sur soi)"], [t[0], t[2]]], why: why + " En ce moment → ている." };
    }
    const a = pick(tag("que")), past = coin(.75), neg = coin(.2), w = coin(.3) ? pick([["母(はは)", "ma mère"], ["友達(ともだち)", "mon ami"], ["田中(たなか)さん", "Tanaka"]]) : null;
    const t = coin(.6) ? pick(TIME[past ? "past" : "fut"]) : null, p = !t && a.pl.length && coin(.7) ? P[pick(a.pl)] : null;
    const d = a.o.replace(/^(un|du) /, "le ").replace(/^(une|de la) /, "la ").replace(/^des /, "les ");
    const f = `${d} ${elide("que " + fr(a, w ? "il" : "je", past ? "past" : t ? "fut" : "pres", neg, { name: w && w[1], agr: a.gd, noObj: true }))}`;
    let jp = (t ? t[0] : "") + (w ? w[0] + "[が]" : "") + (p ? p[0] + "[で]" : "") + verb(a.v, a.g, { past, neg }) + a.n;
    const alts = w ? [(t ? t[0] : "") + w[0] + "の" + (p ? p[0] + "で" : "") + verb(a.v, a.g, { past, neg }) + a.n, ...(t ? [w[0] + "が" + t[0] + verb(a.v, a.g, { past, neg }) + a.n] : [])] : [];
    const tail = `${p ? " " + (w ? p[1].replace("ma ", "sa ") : p[1]) : ""}${t ? " " + t[1] : ""}`, voc = [...vocOf(a), ...(w ? [w] : []), ...(t ? [t] : []), ...(p ? [[p[0], p[2]]] : [])];
    if (coin(.35)) { const pol = coin(); return { jp: `これは${da(jp, { pol })}`, alts: alts.map(x => `これは${da(x, { pol })}`), fr: `Ça (près de moi), ${/mp|fp/.test(a.gd) ? "ce sont" : "c'est"} ${f}${tail}.`, pol, voc, why }; }
    return { jp, alts, fr: cap(f + tail), voc, why };
  },

  partno() {
    const W = [["友達(ともだち)", "mon ami"], ["母(はは)", "ma mère"], ["先生(せんせい)", "le prof"], ["田中(たなか)さん", "Tanaka"]], w = pick(W), k = rnd(6), deW = w[1] === "le prof" ? "du prof" : "de " + w[1];
    const G = [["手紙(てがみ)", "une lettre"], ["プレゼント", "un cadeau"], ["メール", "un mail"]], g = pick(G);
    const V = [["日本(にほん)", "au Japon"], ["京都(きょうと)", "à Kyoto"], ["東京(とうきょう)", "à Tokyo"], ["フランス", "en France"]], v = pick(V);
    const c = [
      () => [`${w[0]}[への]${g[0]}`, `${g[1]} pour ${w[1]}`, "への", "Pour quelqu'un → への (にの n'existe pas).", [w, g]],
      () => [`${w[0]}[からの]${g[0]}`, `${g[1]} de la part ${deW}`, "からの", "De la part de → からの.", [w, g]],
      () => { const x = pick([["生活(せいかつ)", "la vie"], ["仕事(しごと)", "le travail"], ["勉強(べんきょう)", "les études"]]); return [`${v[0]}[での]${x[0]}`, `${x[1]} ${v[1]}`, "での", "On y fait quelque chose (で) + の → での. にの n'existe pas.", [[v[0], v[1].replace(/^\S+ /, "")], x]]; },
      () => { const p = pick([["駅(えき)", "la gare"], ["大学(だいがく)", "la fac"], ["図書館(としょかん)", "la bibliothèque"]]); return [`${p[0]}[までの]道(みち)`, `le chemin jusqu'à ${p[1]}`, "までの", "Jusqu'à → までの.", [p, ["道(みち)", "le chemin"]]]; },
      () => { const x = pick([["約束(やくそく)", "le rendez-vous"], ["話(はなし)", "la conversation"], ["旅行(りょこう)", "le voyage"]]); return [`${w[0]}[との]${x[0]}`, `${x[1]} avec ${w[1]}`, "との", "Avec quelqu'un → との.", [w, x]]; },
      () => { const x = pick([["バス", "le bus"], ["電車(でんしゃ)", "le train"]]); if (coin()) { const n = 1 + rnd(12); return [`${heure(n)}[の]${x[0]}`, `${x[1]} de ${n} h`, "の", "Moment + nom → の seul. (時間 serait une durée.)", [x]]; } const p = pick(V.slice(1, 3)); return [`${p[0]}[からの]${x[0]}`, `${x[1]} qui vient de ${p[1].slice(2)}`, "からの", "En provenance de → からの.", [x]]; }
    ][k]();
    return maybeCloze({ jp: c[0], fr: cap(c[1]), voc: c[4] }, c[2], c[3], .4);
  },

  nombre() {
    const n = 2 + rnd(9), pol = coin(), why = "Nom が + nombre + verbe. Le nombre se met après le nom, sans particule. 一人, 二人, puis 〜人(にん).";
    if (coin(.15)) return { jp: NB[n], fr: `${n} personnes`, voc: [], why };
    if (coin(.4)) { const x = pick([["友達(ともだち)", "amis"], ["日本人(にほんじん)の友達(ともだち)", "amis japonais"], ["子供(こども)", "enfants"], ["兄弟(きょうだい)", "frères et sœurs"]]), m = 2 + rnd(5), past = false; return { jp: `${x[0]}[が]${NB[m]}${verb("いる", 2, { pol, past })}`, alts: [`${NB[m]}の${x[0]}が${verb("いる", 2, { pol, past })}`], fr: `J'ai ${m} ${x[1]}.`, pol, voc: [x], why }; }
    const x = pick([["学生(がくせい)", "étudiants"], ["子供(こども)", "enfants"], ["観光客(かんこうきゃく)", "touristes"]]), p = pick(x[1] === "touristes" ? [P.parc, P.gare] : [["教室(きょうしつ)", "dans la salle de classe", "la salle de classe"], P.parc, P.bib]), past = coin(), e = verb("いる", 2, { pol, past });
    if (coin(.25)) return { jp: `${p[0]}[に]${x[0]}[が]何人(なんにん)${e}${pol ? "か" : ""}？`, fr: elide(`Combien de ${x[1]} y ${past ? "avait" : "a"}-t-il`) .replace("avait-t-il", "avait-il") + ` ${p[1]} ?`, pol, voc: [x, [p[0], p[2]]], why };
    return { jp: `${p[0]}[に]${x[0]}[が]${NB[n]}${e}`, alts: [`${p[0]}に${NB[n]}の${x[0]}が${e}`, `${x[0]}が${NB[n]}${p[0]}に${e}`], fr: `Il y ${past ? "avait" : "a"} ${n} ${x[1]} ${p[1]}.`, pol, voc: [x, [p[0], p[2]]], why };
  },

  duree() {
    const pol = coin(), k = rnd(5), past = coin();
    if (k === 0) { const a = pick([A.lever, A.dormir, A.rentrer, A.sortir, A.arriver]), n = 5 + rnd(8), h = heure(n), it = { jp: h + "ごろ" + obj(a) + verb(a.v, a.g, { past, pol }), pol, voc: vocOf(a) };
      const v = a === A.dormir ? (past ? "je me suis couché" : "je me couche") : fr(a, "je", past ? "past" : "pres");
      it.alts = [h + "ごろに" + obj(a) + verb(a.v, a.g, { past, pol })]; it.fr = cap(`${v} vers ${n} h.`); it.why = "Un moment (« vers ») → ごろ."; if (a === A.dormir) it.voc = [[a.v, "se coucher, dormir"]];
      return coin(.4) ? { ...it, ask: { inst: "Complète avec ごろ ou ぐらい", q: it.jp.replace("ごろ", "（　）"), hint: it.fr, a: "ごろ" } } : it; }
    if (k === 1) { const a = pick(["livre", "jap", "trav", "nager", "courir", "dormir", "tele", "mus", "bus", "tennis"].map(x => A[x])), d = pick(DUREE), v = verb(a.v, a.g, { past: true, pol });
      const it = { jp: obj(a) + d[0] + "ぐらい" + v, alts: [d[0] + "ぐらい" + obj(a) + v, obj(a) + d[0] + "くらい" + v, d[0] + "くらい" + obj(a) + v], fr: cap(fr(a, "je", "past")) + ` environ ${d[1]}.`, pol, voc: vocOf(a), why: "Une durée (« environ ») → ぐらい, sans に. Le mot contient 間, 分 ou か月 → ぐらい." };
      return coin(.4) ? { ...it, ask: { inst: "Complète avec ごろ ou ぐらい", q: it.jp.replace("ぐらい", "（　）"), hint: it.fr, a: "ぐらい", alts: ["くらい"] } } : it; }
    if (k === 2) { const a = pick(tag("dur")), d = pick(LONG), v = teiru(a.v, a.g, { pol }), p = a === A.trav ? P[pick(a.pl)] : null, pp = p ? p[0] + "[で]" : "";
      return { jp: pp + obj(a) + d[0] + v, alts: [d[0] + pp + obj(a) + v, pp + d[0] + obj(a) + v, pp + obj(a) + d[0] + "間(かん)" + v], fr: cap(fr(a, "je", "pres")) + `${p ? " " + p[1] : ""} depuis ${d[1]}.`, pol, voc: [...vocOf(a), ...(p ? [[p[0], p[2]]] : [])], why: "« Depuis » + durée = la durée sans particule + ている." }; }
    if (k === 3) { const a = pick(tag("freq")), n = 1 + rnd(4), f = `一週間(いっしゅうかん)に${FOIS[n]}`, v = verb(a.v, a.g, { pol }); return { jp: f + obj(a) + v, alts: [`週(しゅう)に${FOIS[n]}${obj(a)}${v}`, obj(a) + f + v, `一週間(いっしゅうかん)に${FOIS[n]}ぐらい${obj(a)}${v}`], fr: cap(fr(a, "je", "pres")) + ` ${n} fois par semaine.`, pol, voc: [...vocOf(a), ["一週間(いっしゅうかん)", "une semaine"], ["〜回(かい)", "… fois"]], why: "Fréquence : période + に + nombre de fois." }; }
    const a = pick(["jap", "trav", "dormir"].map(x => A[x])), n = 1 + rnd(5), h = 1 + rnd(12), mom = coin(), v = verb(a.v, a.g, { past: true, pol });
    return mom ? { jp: `${heure(h)}[に]${obj(A.lever)}${verb(A.lever.v, 2, { past: true, pol })}`, fr: `Je me suis levé à ${h} h.`, pol, voc: vocOf(A.lever), why: "Heure précise → 時 + に. 時間 = durée." }
      : { jp: obj(a) + DUREE[n - 1][0] + v, alts: [DUREE[n - 1][0] + obj(a) + v], fr: cap(fr(a, "je", "past")) + ` ${DUREE[n - 1][1]}.`, pol, voc: vocOf(a), why: "Durée → 時間, sans particule." };
  },

  wo() {
    const a = coin(.5) ? pick(tag("line")) : pick(tag("gen").filter(a => a.p === "を" && !a.tags.includes("line")));
    return maybeCloze(free(a), "を", a.why || "Objet direct du verbe → を.");
  },

  ni() {
    if (coin(.2)) { const p = P[pick(["kyo", "tok", "osa"])], o = forms(), w = coin() ? pick(PEOPLE) : null, b = o.neg ? (o.past ? "n'habitait pas" : "n'habite pas") : o.past ? "habitait" : "habite";
      return maybeCloze({ jp: `${w ? w[0] + "は" : ""}${p[0]}[に]${teiru("住(す)む", 1, o)}`, fr: cap(w ? `${w[1]} ${b} ${p[1]}.` : `${b[0] === "n" ? "je " + b.replace("ait", "ais") : "j'" + b.replace("ait", "ais")} ${p[1]}.`), pol: o.pol, voc: [["住(す)む", "habiter"], [p[0], p[2]]] }, "に", "住む (habiter) → に : on y est."); }
    if (coin(.2)) { const h = 5 + rnd(7), a = pick([A.lever, A.sortir, A.rentrer]), o = { past: coin(), pol: coin() }; return maybeCloze({ jp: `${heure(h)}[に]${obj(a)}${verb(a.v, a.g, o)}`, fr: cap(fr(a, "je", o.past ? "past" : "pres")) + ` à ${h} h.`, pol: o.pol, voc: vocOf(a) }, "に", "Moment précis (heure, date) → に. Pas avec 今日, 明日, 毎日…"); }
    const a = pick([...tag("ni"), ...tag("come")]), who = a.tags.includes("come") ? pick(PEOPLE) : null;
    return maybeCloze(free(a, who ? { who, with: false } : {}), "に", a.why || "Destination → に (ou へ).");
  },

  de() {
    const k = rnd(4), o = forms();
    if (k < 2) { const a = pick(tag("gen").filter(a => a.pl.length)); return maybeCloze(free(a, { place: pick(a.pl), with: false }), "で", "On y FAIT quelque chose → で. (On y EST → に.)", .6); }
    if (k === 2) { const m = pick([["バス", "en bus"], ["電車(でんしゃ)", "en train"], ["自転車(じてんしゃ)", "à vélo"], ["車(くるま)", "en voiture"]]), a = pick(["afac", "amer", "rentrer", "aosa"].map(x => A[x])), it = sent(a, { ...o, extra: [[m[0] + "[で]", m[1]]], time: coin() ? (o.past ? "past" : "fut") : null });
      it.voc.push([m[0], m[1].replace(/^\S+ /, "")]); return maybeCloze(it, "で", "Le moyen (transport, outil, langue) → で."); }
    if (coin(.35)) { const x = pick([["箸(はし)", "食(た)べる", 2, "manger", "avec des baguettes", "des baguettes"], ["日本語(にほんご)", "話(はな)す", 1, "parler", "en japonais", "le japonais"], ["日本語(にほんご)", "書(か)く", 1, "écrire", "en japonais", "le japonais"], ["ペン", "書(か)く", 1, "écrire", "au stylo", "un stylo"]]); return maybeCloze({ jp: `${x[0]}[で]${verb(x[1], x[2], o)}`, fr: cap(fr({ inf: x[3], c: x[4] }, "je", o.past ? "past" : "pres", o.neg)) + ".", pol: o.pol, voc: [[x[0], x[5]], [x[1], x[3]]] }, "で", "Le moyen (transport, outil, langue) → で."); }
    const n = 2 + rnd(4), a = pick(["akyo", "aosa", "sushi", "film", "tennis", "amer"].map(x => A[x])), it = sent(a, { past: o.past, pol: o.pol, s: "on", extra: [[NB[n] + "[で]", `à ${n}`]], time: coin() ? (o.past ? "past" : "fut") : null });
    return maybeCloze(it, "で", "« À N personnes » → N人で. (N人は = « les N dont on parle ».)");
  },

  autres() {
    const k = rnd(5), pol = coin(), past = coin();
    if (k === 0) { const a = pick(["trav", "jap", "dormir"].map(x => A[x])), n = 1 + rnd(8), m = n + 1 + rnd(4), e = obj(a) + verb(a.v, a.g, { past, pol }); return maybeCloze({ jp: `${heure(n)}[から]${heure(m)}[まで]${e}`, alts: [`${obj(a)}${heure(n)}から${heure(m)}まで${verb(a.v, a.g, { past, pol })}`], fr: cap(fr(a, "je", past ? "past" : "pres")) + ` de ${n} h à ${m} h.`, pol, voc: vocOf(a) }, pick(["から", "まで"]), "から = à partir de · まで = jusqu'à."); }
    if (k === 1) { const x = [P.gare, P.fac, P.mais, P.parc], i = rnd(4), a = x[i], b = x[(i + 1 + rnd(3)) % 4], d = pick(DUREE.slice(5)), m = pick([["バス", "en bus"], ["自転車(じてんしゃ)", "à vélo"], ["車(くるま)", "en voiture"]]), da_ = b[1];
      return maybeCloze({ jp: `${a[0]}[から]${b[0]}[まで]${m[0]}[で]${d[0]}${verb("かかる", 1, { pol })}`, fr: `${("De " + a[2]).replace("De le", "Du")} ${da_}, il faut ${d[1]} ${m[1]}.`, pol, voc: [[a[0], a[2]], [b[0], b[2]], [m[0], m[1].replace(/^\S+ /, "")], ["かかる", "prendre (du temps)"]] }, pick(["から", "まで"]), "から = depuis · まで = jusqu'à · durée sans particule + かかる."); }
    if (k === 2) { const c = pick([["フランス", "de France"], ["日本(にほん)", "du Japon"], ["アメリカ", "des États-Unis"], ["中国(ちゅうごく)", "de Chine"]]), w = pick(PEOPLE.slice(0, 1).concat([["友達(ともだち)", "mon ami"]])), o = { pol, past: true }; return maybeCloze({ jp: `${w[0]}は${c[0]}[から]${verb("来(く)る", 3, o)}`, fr: cap(`${w[1]} est venu ${c[1]}.`), pol, voc: [["来(く)る", "venir"]] }, "から", "Origine → から."); }
    if (k === 3) { const w = pick([["友達(ともだち)", "avec un ami"], ["兄(あに)", "avec mon grand frère"], ["家族(かぞく)", "avec ma famille"], ["田中(たなか)さん", "avec Tanaka"]]), a = pick(["film", "sushi", "tennis", "akyo", "the"].map(x => A[x]).concat([{ n: "", p: "", v: "話(はな)す", g: 1, inf: "parler", c: "", tags: [] }])), neg = coin(.3);
      return maybeCloze(sent(a, { past, neg, pol, extra: [[w[0] + "[と]", w[1]]], time: coin() ? (past ? "past" : "fut") : null }), "と", "Avec quelqu'un → と."); }
    const a = pick(["akyo", "atok", "amer", "rentfr"].map(x => A[x])), it = sent(a, { past, pol, time: past ? "past" : "fut" }), jp = it.jp.replace("[に]", "[へ]");
    return { ...it, jp, alts: [it.jp, ...it.alts], why: "Direction → へ (prononcé « e ») ou に, au choix." };
  },

  neutre() {
    const o = notBase(false);
    if (coin(.55)) { const [v, g, f] = pick(VERBS); return drill(v, f, NAMES(o), verb(v, g, o), whyVerb(v, g, o)); }
    const a = pick([...tag("gen"), ...tag("come")]); return { ...free(a, { ...o, ...(a.tags.includes("come") ? { who: pick(PEOPLE), with: false } : {}) }), why: whyVerb(a.v, a.g, o) };
  },
  poli() {
    const o = forms(true);
    if (coin(.55)) { const [v, g, f] = pick(VERBS); return drill(v, f, NAMES(o), verb(v, g, o), whyVerb(v, g, o)); }
    const a = pick([...tag("gen"), ...tag("come")]); return { ...free(a, { ...o, ...(a.tags.includes("come") ? { who: pick(PEOPLE), with: false } : {}) }), why: whyVerb(a.v, a.g, o) };
  },

  iruaru() {
    const o = forms(), live = coin(), v = live ? ["いる", 2] : ["ある", 1], e = verb(v[0], v[1], o), k = rnd(4);
    const why = live ? "Ça bouge tout seul → いる. Le lieu prend に." : "Ça ne bouge pas tout seul → ある (négatif : ない). Le lieu prend に.";
    const ya = o.neg ? (o.past ? "il n'y avait pas" : "il n'y a pas") : o.past ? "il y avait" : "il y a";
    const X = live ? [["子供(こども)", "des enfants"], ["猫(ねこ)", "un chat", "chats"], ["犬(いぬ)", "un chien", "chiens"], ["学生(がくせい)", "des étudiants"], ["観光客(かんこうきゃく)", "des touristes"], ["鳥(とり)", "des oiseaux"], ["人(ひと)", "des gens"]]
      : [["椅子(いす)", "une chaise", "chaises"], ["木(き)", "des arbres"], ["ベンチ", "un banc", "bancs"], ["店(みせ)", "des magasins"], ["レストラン", "un restaurant", "restaurants"], ["花(はな)", "des fleurs"]];
    if (k === 0) { const w = coin() ? ["誰(だれ)", "personne", "いる", 2] : ["何(なに)", "rien", "ある", 1], p = pick([P.ch, P.mais, P.parc, P.fac]), past = o.past; return { jp: `${p[0]}に${w[0]}も${verb(w[2], w[3], { ...o, neg: true })}`, fr: `Il n'y ${past ? "avait" : "a"} ${w[1]} ${p[1]}.`, pol: o.pol, voc: [[p[0], p[2]]], why: "Mot interrogatif + も + négatif = personne / rien. も remplace が." }; }
    if (k === 1) { const h = live ? pick([["兄(あに)", "un grand frère"], ["姉(あね)", "une grande sœur"], ["妹(いもうと)", "une petite sœur"], ["子供(こども)", "un enfant"], ["猫(ねこ)", "un chat"]]) : pick([["車(くるま)", "une voiture"], ["時間(じかん)", "du temps"], ["お金(かね)", "de l'argent"], ["質問(しつもん)", "une question"], ["約束(やくそく)", "un rendez-vous"]]);
      return { jp: h[0] + "[が]" + e, alts: [h[0] + "は" + e], fr: cap(elide(`${o.neg ? (o.past ? "je n'avais pas" : "je n'ai pas") : o.past ? "j'avais" : "j'ai"} ${o.neg ? negObj(h[1]) : h[1]}.`)), pol: o.pol, voc: [h], why: "« Avoir » = X が いる / ある : いる pour les personnes et animaux, ある pour le reste." }; }
    const x = pick(X), p = pick([P.parc, P.gare, P.fac, P.mer].filter(p => !/海/.test(p[0]) || live)), many = !o.neg && coin();
    if (k === 2 && x[1].startsWith("un")) return { jp: `${x[0]}は${p[0]}[に]${e}`, fr: cap(`${etre(x[1].replace("une ", "la ").replace("un ", "le "), o)} ${p[1]}.`), pol: o.pol, voc: [[x[0], x[1]], [p[0], p[2]]], why: "« X est à tel endroit » : X は lieu に いる / ある." };
    return maybeCloze({ jp: `${p[0]}[に]${x[0]}[が]${many ? "たくさん" : ""}${e}`, alts: many ? [`${p[0]}にたくさん${x[0]}が${e}`, `${p[0]}にたくさんの${x[0]}が${e}`] : [`${p[0]}に${x[0]}は${e}`], fr: cap(elide(`${ya} ${many ? "beaucoup de " + (x[2] || x[1].replace("des ", "")) : o.neg ? negObj(x[1]) : x[1]} ${p[1]}.`)), pol: o.pol, voc: [[x[0], x[1]], [p[0], p[2]]] }, "に", why, .25);
  },

  te() {
    if (coin(.4)) { const [v, g, f] = pick(VERBS.filter(v => v[0] !== "ある")); return drill(v, f, "forme て", te(v, g), "Même règle que le passé : た → て, だ → で."); }
    if (coin(.4)) { const a = pick([...tag("ask"), { n: "ここ", p: "に", v: "書(か)く", g: 1, inf: "écrire", c: "ici", tags: [] }, { n: "ちょっと", p: "", v: "待(ま)つ", g: 1, inf: "attendre", c: "un peu", tags: [] }, { n: "日本語(にほんご)", p: "で", v: "話(はな)す", g: 1, inf: "parler", c: "en japonais", tags: [] }]);
      return { jp: obj(a) + te(a.v, a.g) + "ください", fr: cap(F[a.inf][3]) + " " + comp(a) + ", s'il vous plaît.", pol: true, voc: [[a.v, a.inf], ...(a.o ? [[a.n, a.o]] : [])], why: "Demander : forme て + ください." }; }
    const r = pick([["lever", "douche", "petitdej", "sortir"], ["rentrer", "bain", "diner", "tele", "dormir"], ["voirami", "film", "sushi", "rentrer"], ["akyo", "photo", "souv", "rentrer"], ["livre", "devoirs", "dormir"], ["afac", "jap", "rentrer"]]).map(x => A[x]);
    const n = Math.min(r.length, 2 + rnd(2)), i = rnd(r.length - n + 1), l = r.slice(i, i + n), past = coin(.75), pol = coin(), t = past ? "past" : "fut", tm = pick([["昨日(きのう)", "hier"], ["明日(あした)", "demain"]].slice(past ? 0 : 1, past ? 1 : 2));
    const parts = l.map(a => fr(a, "je", t)), last = parts.pop();
    return { jp: tm[0] + "、" + l.map((a, j) => obj(a) + (j < n - 1 ? te(a.v, a.g) + "、" : verb(a.v, a.g, { past, pol }))).join(""), fr: cap(`${tm[1]}, ${parts.join(", ")} et ${last}.`), pol, voc: l.flatMap(vocOf), why: "Enchaîner : て, て, puis seul le dernier verbe porte le temps et la politesse." };
  },

  teiru() {
    const o = forms(), k = rnd(4), why = "て + いる, qui se conjugue comme un ichidan : ている, ていない, ていた, ていなかった.";
    const short = jp => [jp.replace(/(て|で)い(?=(る|ます|た|ない|なか|ませ|まし)[^い]*$)/, "$1")];
    const mk = (jp, f, voc, w) => ({ jp, alts: short(jp), fr: f, pol: o.pol, voc, why: w || why });
    if (k === 0) { const c = pick([["結婚(けっこん)する", 3, "marié", "se marier"], ["眼鏡(めがね)をかける", 2, "L", "porter des lunettes"], ["帽子(ぼうし)をかぶる", 1, "C", "porter un chapeau"], ["コートを着(き)る", 2, "M", "porter un manteau"]]), w = pick(PEOPLE);
      const p = o.neg ? (o.past ? "ne portait pas" : "ne porte pas") : o.past ? "portait" : "porte", x = { L: ["des lunettes", "de lunettes"], C: ["un chapeau", "de chapeau"], M: ["un manteau", "de manteau"] }[c[2]];
      return mk(`${w[0]}は${teiru(c[0], c[1], o)}`, cap(x ? `${w[1]} ${p} ${x[+o.neg]}.` : `${etre(w[1], o)} marié.`), [[c[0], c[3]]], "Un état qui dure (marié, porter un vêtement, habiter) → ている."); }
    if (k === 1) { const a = pick(tag("prog").filter(a => !/dormir/.test(a.id))), t = coin() ? ["毎日(まいにち)", "tous les jours"] : ["毎週(まいしゅう)", "toutes les semaines"]; o.past = o.neg = false; const pl = a.pl.length ? P[pick(a.pl)] : null; return mk(t[0] + (pl ? pl[0] + "[で]" : "") + obj(a) + teiru(a.v, a.g, o), cap(`${t[1]}, ${fr(a, "je", "pres")}${pl ? " " + pl[1] : ""}. (habitude, avec ている)`), [...vocOf(a), t, ...(pl ? [[pl[0], pl[2]]] : [])], "Une habitude → ている aussi."); }
    const a = pick(tag("prog")), w = coin() ? pick(PEOPLE) : null, now = !o.past && coin(), pl = a.pl.length && coin(.4) ? P[pick(a.pl)] : null, s = w ? w[1] : "je";
    const v = w ? (o.neg ? (o.past ? "n'était pas" : "n'est pas") : o.past ? "était" : "est") : o.neg ? (o.past ? "n'étais pas" : "ne suis pas") : o.past ? "étais" : "suis";
    return mk((now ? "今(いま)、" : "") + (w ? w[0] + "は" : "") + (pl ? pl[0] + "[で]" : "") + obj(a) + teiru(a.v, a.g, o), cap(elide(`${now ? "en ce moment, " : ""}${s} ${v} en train de ${inf(a)}${pl ? " " + (w ? pl[1].replace("ma ", "sa ") : pl[1]) : ""}.`)), vocOf(a), "Action en cours → ている. " + why);
  },

  adj() {
    const o = forms(), me = coin(.2), n = me ? null : pick(THINGS), a = pick(me ? ME : n.a);
    if (coin(.35)) { const q = notBase(); return drill(a.jp, a.m, NAMES(q), adj(a, q), whyAdj(a, q)); }
    if (!me && coin(.4)) {
      const b = pick(n.a.filter(b => b !== a && !OPP.some(p => p.includes(kanji(a.jp)) && p.includes(kanji(b.jp))))), l = a.k === "na" ? a.jp + "で" : (a.jp === "いい" ? "よ" : a.jp.slice(0, -1)) + "くて", q = { past: o.past, pol: o.pol };
      return { jp: `この${n.jp}は${l}、${adj(b, q)}`, fr: cap(`${etre(cet(n), q)} ${a[n.g]} et ${b[n.g]}.`), pol: o.pol, voc: [[n.jp, n.f], [a.jp, a.m], [b.jp, b.m]], why: "Relier deux adjectifs : い → くて, な → で (jamais と). Le dernier porte le temps." };
    }
    if (me) return { jp: adj(a, o), alts: ["私(わたし)は" + adj(a, o)], fr: cap(`${jeSuis(o)} ${a.m}.`), pol: o.pol, voc: [[a.jp, a.m]], why: whyAdj(a, o) };
    return { jp: `この${n.jp}は${adj(a, o)}`, fr: cap(`${etre(cet(n), o)} ${a[n.g]}.`), pol: o.pol, voc: [[n.jp, n.f], [a.jp, a.m]], why: whyAdj(a, o) };
  },

  naru() {
    const k = rnd(3), pol = coin(), stem = a => a.k === "na" ? a.jp + "に" : (a.jp === "いい" ? "よ" : a.jp.slice(0, -1)) + "く", why = "Devant un verbe : い → く, な → に (いい → よく). Devenir = + なる.";
    if (coin(.35)) {
      const past = coin(.7), v = verb("なる", 1, { past, pol }), nw = "Nom + に + なる (comme un adj. な). Adj. い → く + なる.";
      if (coin(.35)) { const n = pick([["春(はる)", "le printemps"], ["夏(なつ)", "l'été"], ["秋(あき)", "l'automne"], ["冬(ふゆ)", "l'hiver"]]); return { jp: n[0] + "に" + v, fr: `${past ? "C'est devenu" : "Ça va devenir"} ${n[1]}.`, pol, voc: [n, ["なる", "devenir"]], why: nw }; }
      if (coin(.4)) { const n = pick([["寒(さむ)い", "froid"], ["暑(あつ)い", "chaud"], ["涼(すず)しい", "frais"], ["暖(あたた)かい", "doux"]]); return { jp: n[0].slice(0, -1) + "く" + v, fr: `Il ${past ? "a commencé" : "va commencer"} à faire ${n[1]}.`, pol, voc: [n, ["なる", "devenir"]], why: nw }; }
      const n = pick([["先生(せんせい)", "professeur"], ["医者(いしゃ)", "médecin"], ["会社員(かいしゃいん)", "employé de bureau"], ["学生(がくせい)", "étudiant"]]);
      if (coin()) return { jp: n[0] + "に" + adjI("なりたい", { pol }), fr: `Je veux devenir ${n[1]}.`, pol, voc: [n, ["なる", "devenir"]], why: nw + " Vouloir : なりたい." };
      const w = pick([PEOPLE[0], PEOPLE[1], ["友達(ともだち)", "mon ami"]]); return { jp: `${w[0]}は${n[0]}に${v}`, fr: cap(`${w[1]} ${past ? "est devenu" : "va devenir"} ${n[1]}.`), pol, voc: [n, ["なる", "devenir"]], why: nw };
    }
    if (k === 0) { const a = pick(Object.values(ADJ)), past = coin(); return drill(a.jp, a.m, `« devenir », ${past ? "passé" : "présent"}, ${pol ? "poli" : "neutre"}`, stem(a) + verb("なる", 1, { past, pol }), why); }
    if (k === 1) { const x = pick([[THINGS[1], "きれい"], [THINGS[1], "広い"], [THINGS[2], "有名"], [THINGS[2], "高い"], [THINGS[6], "静か"], [THINGS[6], "便利"], [THINGS[6], "大きい"], [THINGS[7], "有名"], [THINGS[7], "大きい"], [THINGS[5], "高い"]]), n = x[0], a = ADJ[x[1]], t = pick(["past", "past", "fut"]), neg = coin(.25), e = n.g === "f" ? "e" : "";
      return { jp: `この${n.jp}は${stem(a)}${verb("なる", 1, { past: t === "past", neg, pol })}`, fr: cap(cet(n)) + (t === "past" ? (neg ? " n'est pas" : " est") + ` devenu${e}` : neg ? " ne va pas devenir" : " va devenir") + ` ${a[n.g]}.`, pol, voc: [[n.jp, n.f], [a.jp, a.m], ["なる", "devenir"]], why }; }
    const x = pick([["早(はや)い", "i", A.lever, "tôt", "tôt"], ["速(はや)い", "i", A.courir, "vite", "rapide"], ["静(しず)か", "na", { n: "", p: "", v: "話(はな)す", g: 1, inf: "parler", c: "", tags: [] }, "doucement", "calme"], ["きれい", "na", { n: "", p: "", v: "書(か)く", g: 1, inf: "écrire", c: "", tags: [] }, "proprement", "joli, propre"], ["遅(おそ)い", "i", A.rentrer, "tard", "tard, lent"]]), past = coin(), neg = coin(.3), o = { past, neg, pol }, ad = x[1] === "na" ? x[0] + "に" : x[0].slice(0, -1) + "く";
    return { jp: ad + obj(x[2]) + verb(x[2].v, x[2].g, o), alts: x[2].n ? [obj(x[2]) + ad + verb(x[2].v, x[2].g, o)] : [], fr: cap(fr(x[2], "je", past ? "past" : "pres", neg)) + ` ${x[3]}.`, pol, voc: [[x[0], x[4]], ...vocOf(x[2])], why };
  },

  tai() {
    const o = forms(), veux = o.neg ? (o.past ? "je ne voulais pas" : "je ne veux pas") : o.past ? "je voulais" : "je veux";
    if (coin(.25)) { const n = pick([["車(くるま)", "une voiture"], ["時間(じかん)", "du temps"], ["猫(ねこ)", "un chat"], ["新(あたら)しいパソコン", "un nouvel ordinateur"], ["お金(かね)", "de l'argent"]].filter(n => !o.neg || !/temps|argent/.test(n[1]))); return maybeCloze({ jp: n[0] + "[が]" + adjI("ほしい", o), alts: [n[0] + "は" + adjI("ほしい", o)], fr: cap(elide(`${veux} ${o.neg ? negObj(n[1]) : n[1]}.`)), pol: o.pol, voc: [n] }, "が", "Vouloir une CHOSE → nom が ほしい. Se conjugue comme un adj. い.", .3); }
    const a = pick([...tag("inv"), A.dormir, A.jap, A.rentrer, A.trav, A.souv]), t = base(a.v, a.g, "i") + "たい";
    const why = "Vouloir FAIRE : radical de ます + たい. Se conjugue comme un adj. い : たくない, たかった.";
    if (coin(.2)) return drill(a.v, gloss(a), `« vouloir », ${NAMES(o)}`, adjI(t, o), why);
    if (coin(.2)) return { jp: obj(a) + adjI(t, { pol: o.pol }) + (o.pol ? "か？" : "？"), alts: [a.n + "が" + adjI(t, { pol: o.pol }) + (o.pol ? "か" : "")], fr: elide(`${o.pol ? "Vous voulez" : "Tu veux"} ${inf(a, o.pol ? "vous" : "tu")}`) + " ?", pol: o.pol, voc: vocOf(a), why };
    const jp = obj(a) + adjI(t, o); return { jp, alts: a.p === "を" ? [jp.replace("[を]", "が"), jp.replace("[を]", "は")] : [jp.replace("[に]", "へ")], fr: cap(elide(`${veux} ${inf(a)}`)) + ".", pol: o.pol, voc: vocOf(a), why: why + (a.p === "を" ? " を et が marchent tous les deux." : "") };
  },

  volitif() {
    const pol = coin(), k = rnd(4), why = "Volitif : godan -u → -ou (行こう), ichidan る → よう, しよう, こよう. Poli : radical + ましょう.";
    if (k === 0) { const [v, g, f] = pick(VERBS.filter(v => !/知|分|死|ある|住/.test(v[0]))); return drill(v, f, `volitif (« faisons-le ! »), ${pol ? "poli" : "neutre"}`, vol(v, g, pol), why); }
    if (k === 1) { const a = pick(tag("offer").concat(A.diner, A.gateau)); return { jp: obj(a) + vol(a.v, a.g, pol) + "か？", fr: cap(elide(`je ${pol ? "vous" : "te"} ${F[a.inf][0]} ${comp(a)}`)) + " ?", pol, voc: vocOf(a), why: "Proposer de faire pour l'autre : ましょうか / ようか. Ichidan : on enlève seulement る (開けましょうか)." }; }
    const a = pick(tag("inv")), to = coin(.4) ? "一緒(いっしょ)に" : "";
    if (k === 2) return { jp: to + obj(a) + (pol ? verb(a.v, a.g, { neg: true, pol }) + "か？" : verb(a.v, a.g, { neg: true }) + "？"), fr: elide(`Ça ${pol ? "vous dirait" : "te dit"} de ${inf(a, pol ? "vous" : "tu")}`) + (to ? " ensemble ?" : " ?"), reg: `${pol ? "poli" : "neutre"}, invitation`, voc: [...vocOf(a), ...(to ? [["一緒(いっしょ)に", "ensemble"]] : [])], why: "Inviter : 〜ませんか (poli), 〜ない？ (neutre). Pas 〜たいですか." };
    return { jp: to + obj(a) + vol(a.v, a.g, pol), fr: cap(`${F[a.inf][2]} ${comp(a)}`).trim() + (to ? " ensemble !" : " !"), pol, voc: [...vocOf(a), ...(to ? [["一緒(いっしょ)に", "ensemble"]] : [])], why };
  },

  niiku() {
    const o = { ...forms(), neg: coin(.2) }, t = coin(.4) ? (o.past ? "past" : "fut") : null, tm = t ? pick(TIME[t]) : null, d = pick([["行(い)く", 1, "aller"], ["行(い)く", 1, "aller"], ["帰(かえ)る", 1, "rentrer"], ["来(く)る", 3, "venir"]]);
    const why = "Radical de ます + に + 行く / 来る / 帰る. Avec un nom en する, juste le nom : 買い物に行く.";
    const suru = coin(.25) && d[2] !== "rentrer" ? pick([["買(か)い物(もの)", "faire les courses", "les courses"], ["旅行(りょこう)", "R", "le voyage"], ["勉強(べんきょう)", "étudier", "les études"]]) : null;
    const a = d[2] === "rentrer" ? pick([{ n: "昼(ひる)ご飯(はん)", p: "を", v: "食(た)べる", g: 2, inf: "manger", o: "à midi", tags: [] }, A.dormir]) : pick(tag("go"));
    const w = d[2] === "venir" ? pick([["友達(ともだち)", "mon ami"], ["田中(たなか)さん", "Tanaka"]]) : null;
    const go = { inf: d[2], c: "" }, tense = o.past ? "past" : tm ? "fut" : "pres", pl = d[2] === "aller" && !suru && a.pl.some(p => /kyo|tok|osa|mer|grand|parc/.test(p)) && coin(.5) ? P[pick(a.pl.filter(p => /kyo|tok|osa|mer|grand|parc/.test(p)))] : null;
    const what = suru ? (suru[1] === "R" ? "en voyage" : suru[1]) : a.n.startsWith("昼") ? "déjeuner" : inf(a);
    const g = verb(d[0], d[1], o), S = suru ? suru[0] : obj(a) + base(a.v, a.g, "i"), jp = (tm ? tm[0] : "") + (w ? w[0] + "[が]" : "") + (pl ? pl[0] + "[に]" : "") + S + "[に]" + g;
    return { jp, alts: [jp.replace("[が]", "は"), ...(w && tm ? [w[0] + "が" + tm[0] + S + "に" + g, w[0] + "は" + tm[0] + S + "に" + g] : []), ...(pl ? [jp.replace("[に]", "へ"), jp.replace("[に]", "で")] : [])], fr: cap((tm ? tm[1] + ", " : "") + fr(go, w ? "il" : "je", tense, o.neg, { name: w && w[1] }) + (pl ? " " + pl[1] : "") + " " + what).trim() + ".", pol: o.pol, voc: [...(suru ? [[suru[0], suru[2]]] : a.n.startsWith("昼") ? [[a.n, "le déjeuner"], [a.v, "manger"]] : vocOf(a)), [d[0], d[2]], ...(pl ? [[pl[0], pl[2]]] : []), ...(tm ? [tm] : [])], why };
  },

  wakaru() {
    const o = forms();
    if (coin()) { const n = pick([["日本語(にほんご)", "le japonais"], ["英語(えいご)", "l'anglais"], ["フランス語(ご)", "le français"], ["漢字(かんじ)", "les kanjis"], ["質問(しつもん)", "la question"], ["意味(いみ)", "le sens"]]), a = { inf: "comprendre", c: n[1] }; return maybeCloze({ jp: `${n[0]}[が]${verb("分(わ)かる", 1, o)}`, alts: [`${n[0]}は${verb("分(わ)かる", 1, o)}`], fr: cap(fr(a, "je", o.past ? "past" : "pres", o.neg)) + ".", pol: o.pol, voc: [n, ["分(わ)かる", "comprendre"]] }, "が", "分かる → が (jamais を)."); }
    const n = pick([["田中(たなか)さん", "Tanaka"], ["この店(みせ)", "ce magasin"], ["この歌(うた)", "cette chanson"], ["あの人(ひと)", "cette personne là-bas"], ["この町(まち)", "cette ville"], ["この漢字(かんじ)", "ce kanji"]]), v = o.neg ? verb("知(し)る", 1, o) : teiru("知(し)る", 1, o);
    return maybeCloze({ jp: `${n[0]}[を]${v}`, alts: [`${n[0]}は${v}`, `${n[0]}を${v.replace("ている", "てる").replace("ています", "てます").replace("ていた", "てた").replace("ていまし", "てまし")}`], fr: `Je ${o.neg ? "ne " : ""}${o.past ? "connaissais" : "connais"}${o.neg ? " pas" : ""} ${n[1]}.`, pol: o.pol, voc: [["知(し)る", "connaître, savoir"], ...(n[1] === "Tanaka" ? [] : [n])] }, "を", "知る → を. Oui : 知っている. Non : 知らない / 知りません (jamais 知っていない).", .3);
  },

  toiu() {
    const pol = coin(), w = pick([["田中(たなか)さん", "Tanaka"], ["友達(ともだち)", "mon ami"], ["兄(あに)", "mon grand frère"]]), why = "Paroles rapportées : phrase au NEUTRE + と言う.";
    if (coin(.2)) { const x = pick([["これ", "ça"], ["「merci」", "« merci »"], ["「livre」", "« livre »"], ["「bonjour」", "« bonjour »"]]); return { jp: `${x[0]}は日本語(にほんご)で何(なん)と${verb("言(い)う", 1, { pol })}${pol ? "か" : ""}？`, fr: `Comment dit-on ${x[1]} en japonais ?`, pol, voc: [["言(い)う", "dire"]], why: "« Comment dit-on… ? » = 〜は日本語で何と言いますか." }; }
    const said = verb("言(い)う", 1, { past: true, pol });
    if (coin(.35)) { const a = pick(ME.concat([ADJ["大変"]])), o = { neg: coin(.4) }, dur = a === ADJ["大変"]; return { jp: `${w[0]}[は]${adj(a, o)}[と]${said}`, fr: cap(`${w[1]} a dit ${dur ? "que c'" : "qu'il "}${o.neg ? (dur ? "" : "n'") : ""}était${o.neg ? " pas" : ""} ${a.m}.`).replace("que c'était pas", "que ce n'était pas"), pol, voc: [[a.jp, a.m], ["言(い)う", "dire"]], why: why + (a.k === "na" && !o.neg ? " Avec un adj. な : だ + と." : "") }; }
    const a = pick(tag("gen")), past = coin(), neg = coin(.25), tm = pick(TIME[past ? "past" : "fut"]);
    return { jp: `${w[0]}[は]${tm[0]}${obj(a)}${verb(a.v, a.g, { past, neg })}[と]${said}`, fr: cap(`${w[1]} a dit ${elide("que " + fr(a, "il", past ? "saidPast" : "saidFut", neg))} ${tm[1]}.`), pol, voc: [...vocOf(a), tm, ["言(い)う", "dire"]], why };
  },

  nokoto() {
    const pol = coin(), k = rnd(3), o = forms(pol);
    if (k === 0) { const a = pick(tag("like")), h = coin(.25); if (h) o.neg = false; return { jp: `${obj(a)}${a.v}の[が]${da(h ? "嫌(きら)い" : "好(す)き", o)}`, alts: [`${obj(a)}${a.v}のは${da(h ? "嫌(きら)い" : "好(す)き", o)}`, `${obj(a)}${a.v}ことが${da(h ? "嫌(きら)い" : "好(す)き", o)}`], fr: cap(elide(`je ${h ? (o.past ? "détestais" : "déteste") : o.neg ? (o.past ? "n'aimais pas" : "n'aime pas") : o.past ? "aimais" : "aime"} ${inf(a)}`)) + ".", pol, voc: [...vocOf(a), h ? ["嫌(きら)い", "détesté"] : ["好(す)き", "aimé, qui plaît"]], why: "Aimer FAIRE : verbe neutre + の が 好き." }; }
    if (k === 1) { const a = pick(tag("hob")), w = coin() ? pick(PEOPLE) : null; return { jp: `${w ? w[0] + "の" : ""}趣味(しゅみ)は${obj(a)}${a.v}こと${pol ? "です" : "だ"}`, alts: w ? [] : [`私(わたし)の趣味(しゅみ)は${obj(a)}${a.v}こと${pol ? "です" : "だ"}`], fr: cap(elide(`${w ? (w[1] === "le prof" ? "le passe-temps du prof" : "le passe-temps de " + w[1]) : "mon passe-temps"}, c'est de ${inf(a)}`)) + ".", pol, voc: [...vocOf(a), ["趣味(しゅみ)", "passe-temps"]], why: "« C'est de faire… » → verbe neutre + こと + です. Ici こと obligatoire, pas の." }; }
    const a = pick(tag("can")), w = coin() ? pick(PEOPLE) : null, s = w ? 1 : 0, v = o.past ? ["savais", "savait"][s] : ["sais", "sait"][s];
    return { jp: `${w ? w[0] + "は" : ""}${obj(a)}${a.v}こと[が]${verb("できる", 2, o)}`, alts: [`${w ? w[0] + "は" : ""}${obj(a)}${a.v}ことは${verb("できる", 2, o)}`], fr: cap(elide(`${w ? w[1] : "je"} ${o.neg ? "ne " + v + " pas" : v} ${inf(a, w ? "il" : "je")}`)) + ".", pol, voc: [...vocOf(a), ["できる", "pouvoir, savoir faire"]], why: "Pouvoir / savoir faire : verbe neutre + ことができる." };
  },
  /* ───── Sections 11 et 12 ───── */
  comparer() {
    const pol = coin(), k = rnd(4), D = pol ? "です" : "";
    if (k === 3) {
      if (coin(.4)) { const [a, b] = pick([[PEOPLE[0], PEOPLE[1]], [PEOPLE[1], PEOPLE[2]], [PEOPLE[2], PEOPLE[0]], [PEOPLE[1], PEOPLE[0]]]), x = pick([["背(せ)", "高(たか)い", "est plus grand", "taille", "haut"], ["背(せ)", "低(ひく)い", "est plus petit", "taille", "bas"], ["髪(かみ)", "長(なが)い", "a les cheveux plus longs", "cheveux", "long"]]);
        return maybeCloze({ jp: `${a[0]}は${b[0]}[より]${x[0]}が${adjI(x[1], { pol })}`, fr: cap(`${a[1]} ${x[2]} que ${b[1]}.`), pol, voc: [[x[0], x[3]], [x[1], x[4]]] }, "より", "X は Y より + adjectif : X est plus … que Y. より se colle à celui qui sert de repère.", .3); }
      const n = pick(THINGS), a = pick(n.a.filter(a => a.jp !== "いい")), f = n.g === "f", c = a.jp === "安(やす)い" ? `moins ch${f ? "ère" : "er"}` : a.jp === "おいしい" ? `meilleur${f ? "e" : ""}` : "plus " + a[n.g];
      return maybeCloze({ jp: `この${n.jp}はあの${n.jp}[より]${adj(a, { pol })}`, alts: [`この${n.jp}はあれより${adj(a, { pol })}`, `この${n.jp}の方(ほう)があの${n.jp}より${adj(a, { pol })}`], fr: cap(`${cet(n)}-ci est ${c} que ${f ? "celle" : "celui"}-là (loin).`), pol, voc: [[n.jp, n.f], [a.jp, a.m]] }, "より", "X は Y より + adjectif : X est plus … que Y. L'adjectif ne change pas.", .3);
    }
    const P2 = pick([[["コーヒー", "le café"], ["紅茶(こうちゃ)", "le thé noir"]], [["サッカー", "le foot"], ["野球(やきゅう)", "le base-ball"]], [["肉(にく)", "la viande"], ["魚(さかな)", "le poisson"]], [["犬(いぬ)", "les chiens"], ["猫(ねこ)", "les chats"]], [["夏(なつ)", "l'été"], ["冬(ふゆ)", "l'hiver"]], [["海(うみ)", "la mer"], ["山(やま)", "la montagne"]], [["電車(でんしゃ)", "le train"], ["バス", "le bus"]], [["寿司(すし)", "les sushis"], ["ラーメン", "les ramens"]], [["春(はる)", "le printemps"], ["秋(あき)", "l'automne"]]]);
    const [a, b] = coin() ? P2 : [P2[1], P2[0]], at = s => ("à " + s).replace("à les ", "aux ").replace("à le ", "au ");
    if (k === 0) return { jp: `${a[0]}と${b[0]}、どちらが好(す)き${D}${pol ? "か" : ""}？`, alts: ["どちら", "どっち"].flatMap(q => ["", "と"].flatMap(t => ["好(す)き", "いい"].map(g => `${a[0]}と${b[0]}${t}${q}が${g}${D}${pol ? "か" : ""}？`))), fr: `${pol ? "Vous préférez" : "Tu préfères"} ${a[1]} ou ${b[1]} ?`, pol, voc: [a, b], why: "A と B、どちらが好き / いい ? Deux choix → どちら (oral : どっち). Trois ou plus → どれ." };
    if (k === 1) return { jp: `${a[0]}の方(ほう)が${da("好(す)き", { pol })}`, alts: [`${a[0]}の方(ほう)が好(す)き${D}`, `${a[0]}の方(ほう)がいい${D}`], fr: `Je préfère ${a[1]}.`, pol, voc: [a], why: "Préférer X = X の方(ほう)が好き." };
    return maybeCloze({ jp: `${b[0]}[より]${a[0]}の方(ほう)が${da("好(す)き", { pol })}`, alts: [`${a[0]}の方(ほう)が${b[0]}より${da("好(す)き", { pol })}`, `${b[0]}より${a[0]}の方(ほう)が好(す)き${D}`], fr: `Je préfère ${a[1]} ${at(b[1])}.`, pol, voc: [a, b] }, "より", "Y より X の方が好き : より marque le perdant, の方が le préféré.", .3);
  },

  mo() {
    const o = forms(), k = rnd(5), why = "も remplace は ou が (jamais はも, がも). « Aussi », ou « non plus » avec un négatif.";
    if (k === 0) { const n = pick([["学生(がくせい)", "étudiant"], ["フランス人(じん)", "français"], ["会社員(かいしゃいん)", "employé de bureau"], ["日本人(にほんじん)", "japonais"]]), w = coin() ? null : pick(PEOPLE.slice(0, 3)); return maybeCloze({ jp: `${w ? w[0] : "私(わたし)"}[も]${da(n[0], o)}`, fr: cap(w ? `${w[1]} ${o.neg ? "non plus " : "aussi "}${etre("", o).trim()} ${n[1]}.` : `moi ${o.neg ? "non plus" : "aussi"}, ${jeSuis(o)} ${n[1]}.`), pol: o.pol, voc: [n, ...(w ? [] : [["私(わたし)", "moi"]])] }, "も", why, .3); }
    if (k === 1) { const a = pick(tag("gen")), w = coin() ? pick(PEOPLE) : null, x = o.neg ? "non plus" : "aussi", t = o.past ? "past" : "pres"; return maybeCloze({ jp: `${w ? w[0] : "私(わたし)"}[も]${obj(a)}${verb(a.v, a.g, o)}`, fr: cap(w ? fr(a, "il", t, o.neg, { name: `${w[1]} ${x}` }) : `moi ${x}, ${fr(a, "je", t, o.neg)}`) + ".", pol: o.pol, voc: vocOf(a) }, "も", why, .3); }
    if (k === 2) { const n = pick([["猫(ねこ)", "les chats"], ["寿司(すし)", "les sushis"], ["野球(やきゅう)", "le base-ball"], ["海(うみ)", "la mer"], ["冬(ふゆ)", "l'hiver"], ["漫画(まんが)", "les mangas"], ["魚(さかな)", "le poisson"]]); o.past = o.neg = false; return maybeCloze({ jp: `${n[0]}[も]${da("好(す)き", o)}`, alts: [`${n[0]}も好(す)き${o.pol ? "です" : ""}`], fr: `J'aime aussi ${n[1]}.`, pol: o.pol, voc: [n] }, "も", why, .3); }
    if (k === 3 && coin(.4)) return { jp: `どちらも${da("好(す)き", { neg: o.neg, pol: o.pol })}`, alts: [`どっちも${da("好(す)き", { neg: o.neg, pol: o.pol })}`, ...(o.neg ? [] : [`どちらも好(す)き${o.pol ? "です" : ""}`])], fr: o.neg ? "Je n'aime aucun des deux." : "J'aime les deux.", pol: o.pol, voc: [["どちら", "lequel (des deux)"]], why: "どちらも = les deux. Avec un négatif : aucun des deux." };
    if (coin(.3)) { const v = pick([["来(く)る", 3, "venir", ""], ["帰(かえ)る", 1, "rentrer", ""], ["起(お)きる", 2, "se lever", ""]]), f = fr({ inf: v[2], c: "" }, "il", o.past ? "past" : "pres", true, { name: "personne" }).replace(" pas", ""); return { jp: `誰(だれ)も${verb(v[0], v[1], { ...o, neg: true })}`, fr: cap(f) + ".", pol: o.pol, voc: [["誰(だれ)", "qui"], [v[0], v[2]]], why: "誰も + négatif = personne. Le négatif est sur le verbe." }; }
    const v = pick([["食(た)べる", 2, "manger"], ["飲(の)む", 1, "boire"], ["買(か)う", 1, "acheter"], ["する", 3, "faire"], ["読(よ)む", 1, "lire"], ["書(か)く", 1, "écrire"], ["見(み)る", 2, "voir"], ["作(つく)る", 1, "préparer"]]);
    return { jp: `何(なに)も${verb(v[0], v[1], { ...o, neg: true })}`, fr: cap(fr({ inf: v[2], c: "" }, "je", o.past ? "past" : "pres", true).replace(" pas", " rien")) + ".", pol: o.pol, voc: [["何(なに)", "quoi"], [v[0], v[2]]], why: "何も + négatif = rien. も prend la place de を. Le négatif est sur le verbe." };
  },

  temoii() {
    const pol = coin(), why = "Forme て + も + いい = « c'est bien même si je… » → permission.";
    if (coin(.2)) { const [v, g, f] = pick(VERBS.filter(v => !/知|分|死|ある|住/.test(v[0]))); return drill(v, f, `« pouvoir, avoir le droit », ${pol ? "poli" : "neutre"}`, te(v, g) + "もいい" + (pol ? "です" : ""), why); }
    const a = pick(["photo", "fen", "porte", "tele", "manga", "cafe", "the", "rentrer", "nager", "dormir", "jouer", "chant", "auto", "courir", "sport", "mus", "sushi", "gateau", "tennis", "amer"].map(x => A[x])), here = /photo|manga|cafe|the|nager|dormir|jouer|chant|courir|sport|mus|sushi|tennis/.test(a.id) && coin();
    const b = (here ? "ここで" : "") + obj(a) + te(a.v, a.g) + "もいい", q = coin(.6);
    return { jp: b + (pol ? "です" : "") + (q ? (pol ? "か？" : "？") : "よ"), alts: q ? [] : [b + (pol ? "です" : "")], fr: elide(`${q ? "Je peux" : pol ? "Vous pouvez" : "Tu peux"} ${inf(a)}`) + (here ? " ici" : "") + (q ? " ?" : "."), pol, voc: vocOf(a), why };
  },

  naide() {
    const why = "Verbe au négatif neutre (ない) + で. + ください → « ne faites pas ».";
    if (coin(.2)) { const [v, g, f] = pick(VERBS.filter(v => !/知|分|ある|いる/.test(v[0]))); return drill(v, f, "« ne faites pas… », poli", verb(v, g, { neg: true }) + "でください", why); }
    if (coin(.35)) {
      const [x, y] = pick([["petitdej", "afac"], ["petitdej", "sortir"], ["douche", "dormir"], ["devoirs", "dormir"], ["bain", "dormir"], ["dormir", "trav"], ["dormir", "afac"], ["devoirs", "jouer"], ["diner", "dormir"], ["sushi", "rentrer"], ["souv", "rentrer"]].map(l => l.map(i => A[i]))), o = { past: coin(.7), pol: coin() };
      return { jp: obj(x) + verb(x.v, x.g, { neg: true }) + "で" + obj(y) + verb(y.v, y.g, o), fr: cap(elide(`${fr(y, "je", o.past ? "past" : "pres")} sans ${inf({ ...x, o: x.o && negObj(x.o) })}`)) + ".", pol: o.pol, voc: [...vocOf(x), ...vocOf(y)], why: "« Sans faire » = négatif neutre + で. Le dernier verbe porte le temps." };
    }
    const a = pick(["photo", "fen", "porte", "tele", "manga", "cafe", "nager", "dormir", "jouer", "chant", "courir", "mus", "amer", "train", "sortir", "gateau", "vet", "kanji", "bus", "auto"].map(x => A[x])), here = /photo|manga|cafe|nager|dormir|jouer|chant|courir|mus/.test(a.id) && coin();
    return { jp: (here ? "ここで" : "") + obj(a) + verb(a.v, a.g, { neg: true }) + "でください", fr: elide(`Ne ${F[a.inf][3]} pas ${comp(a, true)}`) + (here ? " ici" : "") + ", s'il vous plaît.", pol: true, voc: vocOf(a), why };
  },

  kotoga() {
    const neg = coin(.4), pol = coin(), q = !neg && coin(.4), why = "Verbe au PASSÉ neutre + ことがある. « Jamais » → ことがない / ことがありません.";
    const X = (n, p, v, g, i, o, c) => ({ n, p, v, g, inf: i, o, c, tags: [] });
    const a = pick([X("日本(にほん)", "に", "行(い)く", 1, "aller", "", "au Japon"), A.akyo, A.atok, A.aosa, A.fuji, A.sushi, A.ramen, A.manga, A.gateau, A.film, A.tennis, A.auto, A.jap, A.lettre,
      X("スキー", "を", "する", 3, "faire", "du ski", ""), X("着物(きもの)", "を", "着(き)る", 2, "porter", "un kimono", ""), X("日本(にほん)の映画(えいが)", "を", "見(み)る", 2, "voir", "un film japonais", ""), X("刺身(さしみ)", "を", "食(た)べる", 2, "manger", "des sashimis", ""), X("日本(にほん)", "で", "働(はたら)く", 1, "travailler", "", "au Japon"), X("海(うみ)", "で", "泳(およ)ぐ", 1, "nager", "", "à la mer")]);
    const b = obj(a) + ta(a.v, a.g) + "こと", e = verb("ある", 1, { neg, pol }), s = q ? (pol ? "vous" : "tu") : "je";
    let f = fr(a, s, "past", neg); f = neg ? f.replace(" pas", " jamais") : f.replace(/^(j'ai|je suis|tu as|tu es|vous avez|vous êtes)/, "$1 déjà");
    return { jp: `${b}が${e}${q ? (pol ? "か？" : "？") : ""}`, alts: [`${b}は${e}${q && pol ? "か" : ""}`, `${b}${e}${q && pol ? "か" : ""}`], fr: cap(f) + (q ? " ?" : "."), pol, voc: vocOf(a), why };
  },

  motte() {
    const o = forms(), go = coin(), live = coin(.45), d = go ? ["行(い)く", 1] : ["来(く)る", 3];
    const n = live ? pick([["友達(ともだち)", "un ami"], ["弟(おとうと)", "mon petit frère"], ["妹(いもうと)", "ma petite sœur"], ["犬(いぬ)", "le chien"], ["子供(こども)", "les enfants"]]) : pick([["傘(かさ)", "un parapluie"], ["お弁当(べんとう)", "un bento"], ["お土産(みやげ)", "des souvenirs"], ["本(ほん)", "un livre"], ["カメラ", "un appareil photo"], ["飲(の)み物(もの)", "des boissons"], ["荷物(にもつ)", "les bagages"]]);
    const i = live ? (go ? "emmener" : "amener") : go ? "emporter" : "apporter", v = (live ? "連(つ)れて" : "持(も)って"), voc = [n, live ? ["連(つ)れる", "prendre avec soi (être vivant)"] : ["持(も)つ", "porter (objet)"]];
    const why = `${live ? "Être vivant → 連れて" : "Objet → 持って"} + ${go ? "いく (on s'éloigne)" : "くる (on vient ici)"}.`;
    if (!go && coin(.3)) return { jp: `${n[0]}[を]${v}来(き)てください`, fr: `A${live ? "menez" : "pportez"} ${n[1]}, s'il vous plaît.`, pol: true, voc, why };
    const p = go && coin(.6) ? pick([P.mer, P.fac, P.parc, P.kyo]) : null, t = coin(.5) ? (o.past ? "past" : "fut") : null, tm = t ? pick(TIME[t]) : null, w = go ? null : pick([["田中(たなか)さん", "Tanaka"], ["友達(ともだち)", "mon ami"], ["兄(あに)", "mon grand frère"]].filter(w => w[0] !== n[0]));
    const e = `${n[0]}[を]${v}${verb(d[0], d[1], o)}`, T = tm ? tm[0] : "", L = p ? p[0] + "[に]" : "";
    return { jp: (w ? w[0] + "は" : "") + T + L + e, alts: [(w ? w[0] + "が" : "") + T + L + e, T + (w ? w[0] + "が" : "") + L + e, T + (w ? w[0] + "は" : "") + L + e, ...(p ? [T + n[0] + "を" + L + v + verb(d[0], d[1], o)] : [])], fr: cap((tm ? tm[1] + ", " : "") + fr({ inf: i, o: n[1] }, w ? "il" : "je", o.past ? "past" : tm ? "fut" : "pres", o.neg, { name: w && w[1] })) + (p ? " " + p[1] : "") + ".", pol: o.pol, voc: [...voc, ...(p ? [[p[0], p[2]]] : []), ...(tm ? [tm] : [])], why };
  },

  omou() {
    const pol = coin(), k = rnd(3), si = s => s.replace(/\bsi il\b/g, "s'il"), think = verb("思(おも)う", 1, { pol });
    if (k === 0) {
      const why = "Phrase au NEUTRE + と思う. Nom ou adj. な : garde だ (学生だと思う).", voc = [["思(おも)う", "penser"]], o = { past: coin(.3), neg: coin(.25) };
      if (coin(.5)) { const n = pick(THINGS), a = pick(n.a); return { jp: `この${n.jp}は${adj(a, o)}[と]${think}`, fr: `Je pense que ${etre(cet(n), o)} ${a[n.g]}.`, pol, voc: [[n.jp, n.f], [a.jp, a.m], ...voc], why }; }
      if (coin(.3)) { const w = pick(PEOPLE.slice(0, 1).concat([["あの人(ひと)", "cette personne là-bas"]])), n = pick([["学生(がくせい)", "étudiant"], ["先生(せんせい)", "professeur"], ["日本人(にほんじん)", "japonais"], ["医者(いしゃ)", "médecin"]]), fem = w[1] !== "Tanaka" ? { "étudiant": "étudiante", "japonais": "japonaise" }[n[1]] || n[1] : n[1]; return { jp: `${w[0]}は${da(n[0], o)}[と]${think}`, fr: `Je pense que ${etre(w[1], o)} ${fem}.`, pol, voc: [n, ...voc], why }; }
      const w = pick(PEOPLE), a = pick([...tag("gen"), ...tag("come")]), tm = pick(TIME[o.past ? "past" : "fut"]), e = obj(a) + verb(a.v, a.g, o);
      return { jp: `${w[0]}は${tm[0]}${e}[と]${think}`, alts: [`${tm[0]}${w[0]}は${e}と${think}`], fr: `Je pense que ${fr(a, "il", o.past ? "past" : "fut", o.neg, { name: w[1] })} ${tm[1]}.`, pol, voc: [...vocOf(a), tm, ...voc], why };
    }
    const m = pick([["雨(あめ)が降(ふ)る", "pleuvoir", "pluie / tomber"], ["雪(ゆき)が降(ふ)る", "neiger", "neige / tomber"], ["寒(さむ)い", "faire froid", "froid"], ["暑(あつ)い", "faire chaud", "chaud"], ["涼(すず)しい", "faire frais", "frais"], ["暖(あたた)かい", "faire doux", "doux"], ["晴(は)れ", "faire beau", "beau temps"]]);
    const t = pick([...TIME.fut.slice(0, 2), ["今晩(こんばん)", "ce soir"]]), neg = m[2].includes("/") && coin(.2), c = neg ? m[0].replace("降(ふ)る", "降(ふ)らない") : m[0], f = neg ? `il ne va pas ${m[1]}` : `il va ${m[1]}`, voc = [[m[0], m[1]], t];
    const why = "Phrase neutre + でしょう (poli) / だろう (neutre) = « sans doute ». だ disparaît : 晴れでしょう, jamais 晴れだでしょう. + か = « je me demande ».";
    if (k === 1) return { jp: `${t[0]}は${c}${pol ? "でしょう" : "だろう"}`, alts: [`${t[0]}${c}${pol ? "でしょう" : "だろう"}`], fr: cap(`${t[1]}, ${f} sans doute.`), pol, voc, why };
    if (coin(.3)) { const w = pick([["どちら", "lequel des deux"], ["誰(だれ)", "qui"]]), v = pick([["勝(か)つ", 1, "gagner"], ["来(く)る", 3, "venir"]]); return { jp: `${w[0]}が${v[0]}${pol ? "でしょうか" : "だろうか"}？`, alts: [`${w[0]}が${v[0]}${pol ? "でしょう" : "だろう"}`], fr: `Je me demande ${w[1]} va ${v[2]}.`, pol, voc: [w, [v[0], v[2]]], why }; }
    return { jp: `${t[0]}は${c}${pol ? "でしょうか" : "だろうか"}？`, alts: [`${t[0]}${c}${pol ? "でしょうか" : "だろうか"}`, `${t[0]}は${c}だろう`].slice(0, pol ? 1 : 2), fr: si(`Je me demande si ${f} ${t[1]}.`), pol, voc, why };
  },

  commander() {
    const pol = coin(), k = rnd(5);
    const I = [["水(みず)", "de l'eau"], ["コーヒー", "un café"], ["お茶(ちゃ)", "un thé"], ["ビール", "une bière"], ["サンドイッチ", "un sandwich"], ["ラーメン", "un ramen"], ["定食(ていしょく)", "un menu du jour"], ["お握(にぎ)り", "un onigiri"], ["アイスクリーム", "une glace"], ["牛乳(ぎゅうにゅう)", "du lait"], ["お箸(はし)", "des baguettes"], ["スプーン", "une cuillère"], ["パン", "du pain"], ["ワイン", "du vin"]];
    if (k < 3) { const a = pick(I), b = coin(.45) ? pick(I.filter(x => x !== a)) : null, n = a[0] + (b ? "と" + b[0] : ""), K = "ください", O = "お願(ねが)いします", x = coin() ? [K, O] : [O, K];
      return { jp: `${n}[を]${x[0]}`, alts: [`${n}を${x[1]}`, `${n}${O}`, ...(b ? [`${b[0]}と${a[0]}を${K}`, `${b[0]}と${a[0]}を${O}`] : [])], fr: cap(`${a[1]}${b ? ` et ${b[1]}` : ""}, s'il vous plaît.`), pol: true, voc: [a, ...(b ? [b] : [])], why: "Commander : nom を + ください ou お願いします, au choix." }; }
    if (k === 3 && coin(.3)) return { jp: "大丈夫(だいじょうぶ)です", alts: ["いいえ、大丈夫(だいじょうぶ)です", "結構(けっこう)です", "いいえ、結構(けっこう)です"], fr: "Non merci, ça va. (refuser poliment)", pol: true, voc: [], why: "On refuse sans dire « non » : 大丈夫です ou 結構です." };
    if (k === 3) { const v = coin() ? ["食(た)べる", 2, "manger"] : ["飲(の)む", 1, "boire"]; return { jp: `何(なに)か${verb(v[0], v[1], { neg: true, pol })}${pol ? "か" : ""}？`, fr: `Ça ${pol ? "vous dirait" : "te dit"} de ${v[2]} quelque chose ?`, reg: `${pol ? "poli" : "neutre"}, invitation`, voc: [["何(なに)か", "quelque chose"], [v[0], v[2]]], why: "Proposer = question au négatif. 何か = quelque chose (何も + négatif = rien)." }; }
    const x = pick([["お腹(なか)", "空(す)", "faim", "ventre", "se vider"], ["喉(のど)", "渇(かわ)", "soif", "gorge", "s'assécher"]]), neg = coin(.35), e = neg ? "いて" + verb("いる", 2, { neg, pol }) : pol ? "きました" : "いた", v = [x[1] + "く", x[4]];
    return maybeCloze({ jp: `${x[0]}[が]${x[1]}${e}`, alts: [`${x[0]}${x[1]}${e}`, `${x[0]}は${x[1]}${e}`, ...(neg ? [] : [`${x[0]}が${x[1]}${pol ? "いています" : "いている"}`])], fr: `Je ${neg ? "n'ai pas" : "ai"} ${x[2]}.`.replace("Je ai", "J'ai"), pol, voc: [[x[0], x[3]], v] }, "が", "On dit « le ventre s'est vidé », « la gorge s'est asséchée » : が + PASSÉ pour un état présent. Négatif : 〜いていない.", .3);
  }
};

/* Transforme une paire en question. mode : "prod" | "comp" */
const LEX = [...PEOPLE.slice(1), ["母(はは)", "ma mère"], ["姉(あね)", "ma grande sœur"], ["友達(ともだち)", "un ami"], ["家族(かぞく)", "la famille"], ["一人(ひとり)で", "seul"]];
function make(id, mode) {
  const it = G[id](), text = plain(it.jp);
  if (!it.raw) it.voc = [...new Map([...LEX.filter(w => text.includes(w[0])), ...it.voc].map(w => [w[0], w])).values()];
  const reg = it.reg || (it.pol === undefined ? "" : it.pol ? "poli" : "neutre");
  if (mode === "comp") return { id, mode, inst: it.raw ? "Quelle forme, quel sens ?" : "Traduis en français", q: it.jp, jpQ: true, voc: it.voc, a: it.fr, jp: it.jp, reg: it.raw ? "" : reg, why: it.why };
  if (it.ask) return { id, mode, inst: it.ask.inst, q: it.ask.q, jpQ: true, hint: it.ask.hint, voc: it.raw ? [] : it.voc, a: it.ask.a, ok: [it.ask.a, ...(it.ask.alts || []), ...(it.raw ? it.alts : [])], jpA: true, jp: it.jp, reg: "", why: it.why };
  return { id, mode, inst: "Traduis en japonais", q: it.fr, voc: it.voc, a: it.jp, ok: [it.jp, ...(it.alts || [])], jpA: true, jp: it.jp, reg, why: it.why };
}

/* n questions, dont exactement prod % de production, notions tirées au hasard dans ids, sans répétition récente */
const seen = [];
function series(ids, n, prod) {
  const np = Math.round(n * prod / 100), modes = Array.from({ length: n }, (_, i) => i < np ? "prod" : "comp");
  for (let i = n - 1; i > 0; i--) { const j = rnd(i + 1); [modes[i], modes[j]] = [modes[j], modes[i]]; }
  return modes.map(m => {
    let q, tries = 0;
    do q = make(pick(ids), m); while (seen.includes(q.q + q.a) && ++tries < 30);
    seen.push(q.q + q.a); if (seen.length > 300) seen.shift();
    return q;
  });
}

globalThis.EXOS = { ids: Object.keys(G), series, make, same, ruby, kanji, kana, verb, te, vol, adj, ADJ, plain };
})();
