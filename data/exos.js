/* Fabrique d'exercices. Deux sources, mélangées :
   1. des recettes (R), une par point de grammaire : elles assemblent des phrases au hasard, donc presque sans limite ;
   2. la banque écrite à la main (data/phrases.js).
   Chaque phrase mélange au moins deux notions et porte la liste de ses points (tags = clés de POINTS, data/fiches.js).
   Notation : 漢字(かな) = lecture ; [は] = particule à trouver ; [に/へ] = へ accepté ; {飲(の)みました|飲(の)む} = verbe à conjuguer. */
(() => {
const rnd = n => Math.floor(Math.random() * n);
const pick = a => a[rnd(a.length)];
const coin = (p = .5) => Math.random() < p;
const cap = s => s[0].toUpperCase() + s.slice(1);

/* ───────── Lecture, furigana, comparaison ───────── */
const RUN = /([一-龯々0-9]+)\(([ぁ-んー]+)\)/g;
/* {飲(の)みました|飲(の)む} → la forme conjuguée ; [に/へ] → に */
const plain = s => s.replace(/\{([^|}]*)\|[^}]*\}/g, "$1").replace(/\[([^\]/]+)[^\]]*\]/g, "$1");
const ruby = s => plain(s).replace(RUN, "<ruby>$1<rt>$2</rt></ruby>");
const kanji = s => plain(s).replace(RUN, "$1");
const kana = s => plain(s).replace(RUN, "$2");

const NUM = "一二三四五六七八九";
const norm = s => s.normalize("NFKC")
  .replace(new RegExp(`([${NUM}]?)十([${NUM}]?)`, "g"), (_, a, b) => (a ? NUM.indexOf(a) + 1 : 1) * 10 + (b ? NUM.indexOf(b) + 1 : 0))
  .replace(new RegExp(`[${NUM}]`, "g"), c => NUM.indexOf(c) + 1)
  .replace(/[\s、。,.?!「」・~〜]/g, "")
  .replace(/(?<=[間分年月回日人んつ])くらい/g, "ぐらい").replace(/どっち/g, "どちら")
  .replace(/では(?=ない|なかった|ありません)/g, "じゃ")
  .replace(/(じゃ|く)ありませんでした/g, "$1なかったです")
  .replace(/(じゃ|く)ありません/g, "$1ないです");
/* Accepte chaque mot en kanji ou en kana. */
const matcher = s => new RegExp("^" + s.replace(/\{([^|}]*)\|[^}]*\}/g, "$1").split(/([一-龯々0-9]+\([ぁ-んー]+\)|\[[^\]]+\])/).map(x => {
  if (x[0] === "[") return `(?:${x.slice(1, -1).replaceAll("/", "|")})`;
  const m = x.match(/^(.+)\((.+)\)$/);
  return m ? `(?:${norm(m[1])}|${m[2]})` : norm(x);
}).join("") + "$");
/* norm change くらい en ぐらい après une durée : 先月くらい森 (暗い) doit rester accepté */
const same = (typed, answers) => { const t = norm(typed), u = t.replace(/ぐらい/g, "くらい"); return answers.some(a => matcher(a).test(t) || matcher(a).test(u)); };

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
  gagner: er("gagn"), chanter: er("chant"), habiter: er("habit"), passer: er("pass"), emprunter: er("emprunt"), rendre: ["rends", "rend", "rendons", "rendez", "rendu"],
  envoyer: ["envoie", "envoie", "envoyons", "envoyez", "envoyé"], retirer: er("retir"), réserver: er("réserv"), apprendre: ["apprends", "apprend", "apprenons", "apprenez", "appris"],
  chercher: er("cherch"), voyager: er("voyag", "e"), "se amuser": er("amus"), "se reposer": er("repos"), danser: er("dans"), laver: er("lav"), aider: er("aid"), téléphoner: er("téléphon"),
  demander: er("demand"), gravir: ["gravis", "gravit", "gravissons", "gravissez", "gravi"], éteindre: ["éteins", "éteint", "éteignons", "éteignez", "éteint"], allumer: er("allum"), montrer: er("montr"),
  brosser: er("bross"), fumer: er("fum"), toucher: er("touch"), entrer: er("entr"), "se asseoir": ["assieds", "assied", "asseyons", "asseyez", "assis"], garer: er("gar"), cuisiner: er("cuisin"),
  "se coucher": er("couch"), dessiner: er("dessin"), loger: er("log", "e"), utiliser: er("utilis"), payer: ["paie", "paie", "payons", "payez", "payé"], couper: er("coup"), expliquer: er("expliqu"), pêcher: er("pêch"), collectionner: er("collectionn"), planter: er("plant"), peindre: ["peins", "peint", "peignons", "peignez", "peint"], décorer: er("décor"),
  réviser: er("révis"), traduire: ["traduis", "traduit", "traduisons", "traduisez", "traduit"], transporter: er("transport"), tourner: er("tourn"), assister: er("assist"), "se occuper": er("occup"),
  photocopier: er("photocopi"), visiter: er("visit"), réveiller: er("réveill"), lancer: ["lance", "lance", "lançons", "lancez", "lancé"], griller: er("grill"), fabriquer: er("fabriqu")
};
const ETRE = new Set(["aller", "venir", "rentrer", "sortir", "descendre", "arriver", "monter", "entrer", "se coucher", "se lever", "se amuser", "se reposer", "se asseoir", "se promener", "se occuper"]);
const WHO = {
  je: ["suis", "ai", "vais", "me"], tu: ["es", "as", "vas", "te"], il: ["est", "a", "va", "se"],
  on: ["est", "a", "va", "se"], vous: ["êtes", "avez", "allez", "vous"]
};
const elide = s => s.replace(/(?<!\p{L})(je|ne|me|te|se|de|que) (?=[aeiouyéèêhàî](?!uit))/giu, (_, w) => w.slice(0, -1) + "'")
  .replace(/ +/g, " ").replace(/ (?=[.,])/g, "").trim();
const negObj = o => o.replace(/^(une|un|du|des|de la|de l') ?/, "de ");
const comp = (a, neg) => [a.o && (neg ? negObj(a.o) : a.o), a.c].filter(Boolean).join(" ");
const inf = (a, s = "je") => a.inf.replace(/^se /, WHO[s][3] + " ") + " " + comp(a);
/* t : pres, past, fut, saidPast, saidFut ; x = { name, agr (accord avec « que »), noObj } */
function fr(a, s, t, neg, x = {}) {
  const [je, il, , vous, pp] = F[a.inf], refl = a.inf.startsWith("se "), etre = ETRE.has(a.inf), w = WHO[s];
  const conj = s === "je" ? je : s === "vous" ? vous : s === "tu" ? (je === "vais" ? "vas" : je.endsWith("e") ? je + "s" : je) : il;
  const part = pp + (etre ? (s === "on" ? "s" : x.fem ? "e" : "") : ({ f: "e", mp: pp.endsWith("s") ? "" : "s", fp: "es" })[x.agr] || "");
  const core = {
    pres: [conj, ""], past: [w[etre ? 0 : 1], part], fut: [w[2], inf({ inf: a.inf }, s)],
    saidPast: [etre ? "était" : "avait", part], saidFut: ["allait", inf({ inf: a.inf }, s)]
  }[t];
  const pron = refl && !/fut/i.test(t) ? w[3] : "";
  return elide([x.name || s, neg && "ne", pron, core[0], neg && "pas", core[1], x.noObj ? a.c : comp(a, neg)].filter(Boolean).join(" "));
}

/* ───────── Actions ─────────
   nom[particule]verbe | groupe | infinitif | objet ou complément | genre (vide = complément) | lieux | étiquettes
   prog = en cours · like = aimer · que = devient un nom décrit · hob = passe-temps · inv = inviter · go = aller faire · can = savoir faire
   freq = tant de fois · dur = pendant des années · long = pendant des heures · solo = pas « avec un ami » · move = déplacement · line = trajet
   ask = demander · offer = offrir son aide · may = demander la permission · exp = expérience · soir = pas le matin */
const P = { // lieux : japonais, « à la… »
  bib: ["図書館(としょかん)", "à la bibliothèque"], ch: ["部屋(へや)", "dans ma chambre"], cafe: ["喫茶店(きっさてん)", "au café"], resto: ["レストラン", "au restaurant"],
  parc: ["公園(こうえん)", "au parc"], gare: ["駅(えき)", "à la gare"], fac: ["大学(だいがく)", "à la fac"], mais: ["家(いえ)", "à la maison"], mer: ["海(うみ)", "à la mer"],
  pisc: ["プール", "à la piscine"], grand: ["デパート", "au grand magasin"], kyo: ["京都(きょうと)", "à Kyoto"], tok: ["東京(とうきょう)", "à Tokyo"], osa: ["大阪(おおさか)", "à Osaka"],
  boul: ["会社(かいしゃ)", "au bureau"], sup: ["スーパー", "au supermarché"], kon: ["コンビニ", "au konbini"], cl: ["教室(きょうしつ)", "en classe"], poste: ["郵便局(ゆうびんきょく)", "à la poste"],
  aero: ["空港(くうこう)", "à l'aéroport"], hot: ["ホテル", "à l'hôtel"], cine: ["映画館(えいがかん)", "au cinéma"], jap: ["日本(にほん)", "au Japon"], lib: ["本屋(ほんや)", "à la librairie"], mont: ["山(やま)", "à la montagne"]
};
Object.assign(P, { // lieux du vocabulaire N4
  musee: ["美術館(びじゅつかん)", "au musée"], cant: ["食堂(しょくどう)", "à la cantine"], lac: ["湖(みずうみ)", "au lac"], plage: ["海岸(かいがん)", "au bord de la mer"], camp: ["田舎(いなか)", "à la campagne"],
  labo: ["研究室(けんきゅうしつ)", "au laboratoire"], buro: ["事務所(じむしょ)", "dans les bureaux"], jard: ["庭(にわ)", "dans le jardin"], ile: ["島(しま)", "sur l'île"]
});
const A = {};
for (const l of `
livre|本(ほん)[を]読(よ)む|1|lire|un livre|m|bib ch cafe|prog like que inv
roman|小説(しょうせつ)[を]読(よ)む|1|lire|un roman|m|bib cafe|prog like que hob
manga|漫画(まんが)[を]読(よ)む|1|lire|des mangas|mp|ch cafe lib|prog like que hob may
journal|新聞(しんぶん)[を]読(よ)む|1|lire|le journal|m|cafe mais|prog solo
mus|音楽(おんがく)[を]聞(き)く|1|écouter|de la musique|f|ch mais|prog like que hob may long
film|映画(えいが)[を]見(み)る|2|voir|un film|m|kyo cine|go inv like que
drama|ドラマ[を]見(み)る|2|regarder|une série|f|ch mais|prog like que inv long
tele|テレビ[を]見(み)る|2|regarder|la télé|f|ch mais|prog like may long
cafe|コーヒー[を]飲(の)む|1|boire|du café|m|cafe mais|go inv prog que may
the|お茶(ちゃ)[を]飲(の)む|1|boire|du thé|m|cafe mais|go inv prog may
biere|ビール[を]飲(の)む|1|boire|de la bière|f|resto mais|go inv prog like exp
sushi|寿司(すし)[を]食(た)べる|2|manger|des sushis|mp|resto tok osa|go inv prog like que exp
ramen|ラーメン[を]食(た)べる|2|manger|des ramens|mp|resto tok|go inv prog like que exp
gat2|お菓子(かし)[を]食(た)べる|2|manger|des gâteaux|mp|ch cafe|prog like que may
sashimi|刺身(さしみ)[を]食(た)べる|2|manger|des sashimis|mp|resto|inv like exp
lettre|手紙(てがみ)[を]書(か)く|1|écrire|une lettre|f|ch cafe|prog que exp
mail|メール[を]書(か)く|1|écrire|un mail|m|boul cafe|prog que
rapport|レポート[を]書(か)く|1|écrire|un rapport|m|bib boul|prog que solo long
souv|お土産(みやげ)[を]買(か)う|1|acheter|des souvenirs|mp|gare kyo aero|go que
vet|服(ふく)[を]買(か)う|1|acheter|des vêtements|mp|grand tok|go like que
pain|パン[を]買(か)う|1|acheter|du pain|m|sup kon|que solo
legume|野菜(やさい)[を]買(か)う|1|acheter|des légumes|mp|sup|que go solo
chauss|靴(くつ)[を]買(か)う|1|acheter|des chaussures|fp|grand osa|go que
billet|切符(きっぷ)[を]買(か)う|1|acheter|un billet|m|gare|que solo offer
photo|写真(しゃしん)[を]撮(と)る|1|prendre|des photos|fp|parc kyo mer|go inv prog like que hob may ban
devoirs|宿題(しゅくだい)[を]する|3|faire|les devoirs|mp|bib ch|prog solo
jap|日本語(にほんご)[を]勉強(べんきょう)する|3|étudier|le japonais|m|bib fac|prog like dur inv long
exam|試験(しけん)[を]受(う)ける|2|passer|un examen|m|fac|exp solo
sport|スポーツ[を]する|3|faire|du sport|m|parc fac|inv like hob freq
foot|サッカー[を]する|3|jouer|au foot||parc fac|go inv prog like hob freq dur may
tennis|テニス[を]する|3|jouer|au tennis||parc fac|go inv prog like hob freq dur exp
jeux|ゲーム[を]する|3|jouer|aux jeux vidéo||ch mais|inv prog like hob may long
ski|スキー[を]する|3|faire|du ski|m|mont|go inv like exp
jouer|遊(あそ)ぶ|1|s'amuser|||parc mer osa|go inv like may
trav|働(はたら)く|1|travailler|||resto kon tok|prog dur long solo
repos|休(やす)む|1|se reposer|||mais ch hot|inv may solo
nager|泳(およ)ぐ|1|nager|||mer pisc|go inv prog like hob can freq may ban
courir|走(はし)る|1|courir|||parc|inv prog like hob freq
danser|踊(おど)る|1|danser|||osa parc|inv prog like can hob
dormir|寝(ね)る|2|dormir|||ch mais hot|prog like may long solo
coucher|寝(ね)る|2|se coucher||||x
gateau|ケーキ[を]作(つく)る|1|préparer|un gâteau|m|mais|inv prog like que can exp
cuisine|料理(りょうり)する|3|cuisiner|||mais|inv prog like hob can
diner|晩(ばん)ご飯(はん)[を]作(つく)る|1|préparer|le dîner|m|mais|prog offer soir inv
bento|お弁当(べんとう)[を]作(つく)る|1|préparer|un bento|m|mais|prog que can exp
chant|歌(うた)[を]歌(うた)う|1|chanter|une chanson|f|parc|inv prog like can que
piano|ピアノ[を]弾(ひ)く|1|jouer|du piano||mais|prog like hob can dur may
guitare|ギター[を]弾(ひ)く|1|jouer|de la guitare||ch parc|prog like hob can dur
dessin|絵(え)[を]描(か)く|1|dessiner||||parc ch|prog like que hob
menage|部屋(へや)[を]掃除(そうじ)する|3|ranger|la chambre|f||prog offer solo
lessive|洗濯(せんたく)する|3|faire|la lessive|f|mais|prog solo
vaiss|お皿(さら)[を]洗(あら)う|1|laver|les assiettes|fp|mais|prog offer
voitlav|車(くるま)[を]洗(あら)う|1|laver|la voiture|f|mais|prog offer
clé|鍵(かぎ)[を]探(さが)す|1|chercher|les clés|fp|ch mais|prog solo offer
appart|アパート[を]探(さが)す|1|chercher|un appartement|m|tok osa|prog solo
cherboul|仕事(しごと)[を]探(さが)す|1|chercher|un travail|m|tok jap|prog solo
livemp|本(ほん)[を]借(か)りる|2|emprunter|un livre|m|bib|que go may
livrend|本(ほん)[を]返(かえ)す|1|rendre|un livre|m|bib|go que solo
colis|荷物(にもつ)[を]送(おく)る|1|envoyer|un colis|m|poste kon|go que solo can
argent|お金(かね)[を]下(お)ろす|1|retirer|de l'argent|m|kon|solo can
resa|ホテル[を]予約(よやく)する|3|réserver|un hôtel|m||offer que solo
mots|言葉(ことば)[を]覚(おぼ)える|2|apprendre|des mots|mp|cl mais|prog que solo
sens|意味(いみ)[を]調(しら)べる|2|chercher|le sens|m|bib|prog solo offer
voyager|旅行(りょこう)する|3|voyager|||jap|like inv hob
exer|運動(うんどう)する|3|faire|de l'exercice|m|parc|like freq inv
pratiq|会話(かいわ)[を]練習(れんしゅう)する|3|travailler|la conversation|f|cl fac|prog inv freq
fleur|花(はな)[を]見(み)る|2|regarder|les fleurs|fp|parc kyo|go inv like
feu|花火(はなび)[を]見(み)る|2|regarder|le feu d'artifice|m|mer|go inv like exp
match|試合(しあい)[を]見(み)る|2|regarder|un match|m|mais tok|go inv prog like que exp
pont|橋(はし)[を]渡(わた)る|1|traverser|le pont|m||line
rue|道(みち)[を]渡(わた)る|1|traverser|la rue|f||line ban
marche|道(みち)[を]歩(ある)く|1|marcher|dans la rue|||line
prom|公園(こうえん)[を]散歩(さんぽ)する|3|se promener|dans le parc|||line inv
ville|町(まち)[を]散歩(さんぽ)する|3|se promener|en ville|||line inv like
sortir|家(いえ)[を]出(で)る|2|sortir|de la maison|||line solo
sortboul|会社(かいしゃ)[を]出(で)る|2|sortir|du bureau|||line solo
desc|電車(でんしゃ)[を]降(お)りる|2|descendre|du train|||line
descbus|バス[を]降(お)りる|2|descendre|du bus|||line
voirami|友達(ともだち)[に]会(あ)う|1|voir|un ami|m|gare cafe fac|go solo like
voirprof|先生(せんせい)[に]会(あ)う|1|voir|le prof|m|fac bib|go solo
parent|両親(りょうしん)[に]会(あ)う|1|voir|mes parents|mp||go solo x
telami|友達(ともだち)[に]電話(でんわ)する|3|téléphoner|à un ami||gare mais|solo prog like
telprof|先生(せんせい)[に]相談(そうだん)する|3|demander|conseil au prof||fac|solo
demchem|店員(てんいん)さん[に]道(みち)を聞(き)く|1|demander|le chemin à un vendeur|m|kon|solo
bus|バス[を]待(ま)つ|1|attendre|le bus|m|gare|solo prog long
ami|友達(ともだち)[を]待(ま)つ|1|attendre|un ami|m|gare parc cafe|solo prog long
aider|母(はは)[を]手伝(てつだ)う|1|aider|ma mère|f|mais|solo prog x
train|電車(でんしゃ)[に]乗(の)る|1|prendre|le train|m||solo
taxi|タクシー[に]乗(の)る|1|prendre|un taxi|m||inv
avion|飛行機(ひこうき)[に]乗(の)る|1|prendre|l'avion|m||exp like
bain|お風呂(ふろ)[に]入(はい)る|1|prendre|un bain|m||solo may
fuji|富士山(ふじさん)[に]登(のぼ)る|1|gravir|le mont Fuji|m||exp inv soir
yama|山(やま)[に]登(のぼ)る|1|faire|de l'escalade en montagne|f||exp inv like hob soir
perdre|田中(たなか)さん[に]負(ま)ける|2|perdre|contre Tanaka|||solo x
gagner|田中(たなか)さん[に]勝(か)つ|1|gagner|contre Tanaka|||solo x
akyo|京都(きょうと)[に/へ]行(い)く|1|aller|à Kyoto|||inv move exp
atok|東京(とうきょう)[に/へ]行(い)く|1|aller|à Tokyo|||inv move exp
aosa|大阪(おおさか)[に/へ]行(い)く|1|aller|à Osaka|||inv move exp
aoki|沖縄(おきなわ)[に/へ]行(い)く|1|aller|à Okinawa|||inv move exp
amer|海(うみ)[に/へ]行(い)く|1|aller|à la mer|||inv move
afac|大学(だいがく)[に/へ]行(い)く|1|aller|à la fac|||move solo
aboul|会社(かいしゃ)[に/へ]行(い)く|1|aller|au bureau|||move solo
ahop|病院(びょういん)[に/へ]行(い)く|1|aller|à l'hôpital|||move solo
abank|銀行(ぎんこう)[に/へ]行(い)く|1|aller|à la banque|||move solo
acine|映画館(えいがかん)[に/へ]行(い)く|1|aller|au cinéma|||inv move
afest|お祭(まつ)り[に/へ]行(い)く|1|aller|à un festival|||inv exp
arriver|駅(えき)[に]着(つ)く|1|arriver|à la gare|||arr solo
arrboul|会社(かいしゃ)[に]着(つ)く|1|arriver|au bureau|||arr solo
rentrer|家(いえ)[に/へ]帰(かえ)る|1|rentrer|à la maison|||move may solo
rentfr|フランス[に/へ]帰(かえ)る|1|rentrer|en France|||move solo rare
venirfac|大学(だいがく)[に/へ]来(く)る|3|venir|à la fac|||come
venirjp|日本(にほん)[に/へ]来(く)る|3|venir|au Japon|||come rare
venirfete|パーティー[に]来(く)る|3|venir|à la fête|||come
dehors|出(で)かける|2|sortir||||
fen|窓(まど)[を]開(あ)ける|2|ouvrir|la fenêtre|f||offer ask may ban
porte|ドア[を]閉(し)める|2|fermer|la porte|f||offer ask may ban
lum|電気(でんき)[を]消(け)す|1|éteindre|la lumière|f||offer ask may ban
clim|エアコン[を]つける|2|allumer|la clim|f||offer ask may
bag|荷物(にもつ)[を]持(も)つ|1|porter|les bagages|mp||offer ask
plan|地図(ちず)[を]見(み)せる|2|montrer|le plan|m||offer ask
auto|車(くるま)[を]運転(うんてん)する|3|conduire|la voiture|f||can like exp
kanji|漢字(かんじ)[を]読(よ)む|1|lire|les kanjis|mp||can ask
kanaecr|漢字(かんじ)[を]書(か)く|1|écrire|les kanjis|mp||can ask
parjp|日本語(にほんご)[を]話(はな)す|1|parler|japonais|||can like
paren|英語(えいご)[を]話(はな)す|1|parler|anglais|||can
kimono|着物(きもの)[を]着(き)る|2|porter|un kimono|m|kyo|exp inv
nihon|日本(にほん)[で]働(はたら)く|1|travailler|au Japon|||exp solo x
lever|起(お)きる|2|se lever||||x
douche|シャワー[を]浴(あ)びる|2|prendre|une douche|f||x
petitdej|朝(あさ)ご飯(はん)[を]食(た)べる|2|prendre|le petit-déjeuner|m||x
visage|顔(かお)[を]洗(あら)う|1|laver|mon visage|m||x
dents|歯(は)[を]磨(みが)く|1|brosser|mes dents|fp||x
fumer|たばこ[を]吸(す)う|1|fumer|||hot resto|ban may
toucher|写真(しゃしん)[に]触(さわ)る|1|toucher|aux photos||| ban
entrer|部屋(へや)[に]入(はい)る|1|entrer|dans la chambre|||ban may ask
asseoir|ここ[に]座(すわ)る|1|s'asseoir|ici|||may ask ban
garer|ここ[に]車(くるま)を止(と)める|2|garer|la voiture ici|f||may ban
zasshi|雑誌(ざっし)[を]読(よ)む|1|lire|un magazine|m|cafe ch cant|prog like que may
expo|展覧会(てんらんかい)[を]見(み)る|2|voir|une exposition|f|musee|go inv like que exp
concert|コンサート[に/へ]行(い)く|1|aller|à un concert|||inv exp
sanct|神社(じんじゃ)[に/へ]行(い)く|1|aller|au sanctuaire|||inv move
musee|美術館(びじゅつかん)[に/へ]行(い)く|1|aller|au musée|||inv move exp
lac|湖(みずうみ)[に/へ]行(い)く|1|aller|au lac|||inv move exp
camp|田舎(いなか)[に/へ]行(い)く|1|aller|à la campagne|||inv move
ambass|大使館(たいしかん)[に/へ]行(い)く|1|aller|à l'ambassade|||move solo
dentiste|歯医者(はいしゃ)[に/へ]行(い)く|1|aller|chez le dentiste|||move solo
coiffeur|床屋(とこや)[に/へ]行(い)く|1|aller|chez le coiffeur|||move solo
judo|柔道(じゅうどう)[を]習(なら)う|1|apprendre|le judo|m|fac tok|prog like exp dur
peche|魚(さかな)[を]釣(つ)る|1|pêcher|du poisson|m|lac mer plage ile|go inv prog like hob exp
timbres|切手(きって)[を]集(あつ)める|2|collectionner|des timbres|mp||prog like hob solo
poupee|人形(にんぎょう)[を]作(つく)る|1|fabriquer|des poupées|fp|mais|prog like hob exp
planter|花(はな)[を]植(う)える|2|planter|des fleurs|fp|jard camp|prog like hob
peindre|壁(かべ)[を]塗(ぬ)る|1|peindre|le mur|m||prog offer solo
decor|玄関(げんかん)[を]飾(かざ)る|1|décorer|l'entrée|f||prog like offer
gram|文法(ぶんぽう)[を]復習(ふくしゅう)する|3|réviser|la grammaire|f|bib cant|prog solo long
prepa|授業(じゅぎょう)[を]予習(よしゅう)する|3|préparer|le cours|m|bib ch|prog solo
trad|小説(しょうせつ)[を]翻訳(ほんやく)する|3|traduire|un roman|m|bib labo|prog que exp long solo
redac|作文(さくぶん)[を]書(か)く|1|écrire|une rédaction|f|cl bib|prog que solo
infos|ニュース[を]見(み)る|2|regarder|les infos|fp|mais cant|prog solo
radio|ラジオ[を]聞(き)く|1|écouter|la radio|f|ch mais|prog like may long
steak|ステーキ[を]食(た)べる|2|manger|un steak|m|resto tok|go inv prog like que exp
raisin|ぶどう[を]食(た)べる|2|manger|du raisin|m|mais jard|prog like may
sandw|サンドイッチ[を]作(つく)る|1|préparer|des sandwichs|mp|mais|prog que offer
conf|ジャム[を]作(つく)る|1|préparer|de la confiture|f|mais camp|prog que like hob exp
griller|肉(にく)[を]焼(や)く|1|griller|de la viande|f|jard plage|prog offer inv like
bouillir|お湯(ゆ)[を]沸(わ)かす|1|faire|bouillir de l'eau|||prog offer solo
porter2|荷物(にもつ)[を]運(はこ)ぶ|1|transporter|les bagages|mp||prog offer solo
mori|森(もり)[を]散歩(さんぽ)する|3|se promener|dans la forêt|||line inv like
kaigan|海岸(かいがん)[を]歩(ある)く|1|marcher|au bord de la mer|||line inv like
coin|角(かど)[を]曲(ま)がる|1|tourner|au coin|||line
carref|交差点(こうさてん)[を]渡(わた)る|1|traverser|le carrefour|m||line
couloir|廊下(ろうか)[を]走(はし)る|1|courir|dans le couloir|||line ban
express|特急(とっきゅう)[に]乗(の)る|1|prendre|le train rapide|m||solo exp
bateau|船(ふね)[に]乗(の)る|1|prendre|le bateau|m||exp like inv
vapeur|汽車(きしゃ)[に]乗(の)る|1|prendre|le train à vapeur|m||exp like inv
moto|オートバイ[に]乗(の)る|1|monter|à moto|||exp like
chef|課長(かちょう)[に]相談(そうだん)する|3|demander|conseil au chef||buro|solo
police|警察(けいさつ)[に]電話(でんわ)する|3|téléphoner|à la police|||solo offer
client|客(きゃく)[を]待(ま)つ|1|attendre|un client|m|buro gare|solo prog
reunion|会議(かいぎ)[に]出席(しゅっせき)する|3|assister|à la réunion|||solo
science|科学(かがく)[を]勉強(べんきょう)する|3|étudier|les sciences|fp|fac labo|prog like dur long
medec|医学(いがく)[を]勉強(べんきょう)する|3|étudier|la médecine|f|fac bib|prog dur long
droit|法律(ほうりつ)[を]勉強(べんきょう)する|3|étudier|le droit|m|fac bib|prog dur long
pull|セーター[を]買(か)う|1|acheter|un pull|m|grand|go que
gants|手袋(てぶくろ)[を]買(か)う|1|acheter|des gants|mp|grand|go que
jouets|おもちゃ[を]買(か)う|1|acheter|des jouets|mp|grand tok|go que
chien|犬(いぬ)の世話(せわ)[を]する|3|s'occuper|du chien|||prog offer
rideaux|カーテン[を]閉(し)める|2|fermer|les rideaux|mp||offer ask may ban
chauff|暖房(だんぼう)[を]つける|2|allumer|le chauffage|m||offer ask may
froid|冷房(れいぼう)[を]消(け)す|1|éteindre|la clim|f||offer ask may ban
copie|書類(しょるい)[を]コピーする|3|photocopier|le document|m|buro|prog offer ask solo
visiter|町(まち)[を]見物(けんぶつ)する|3|visiter|la ville|f||inv like
reveil|子供(こども)[を]起(お)こす|1|réveiller|les enfants|mp||offer solo ban
ballon|ボール[を]投(な)げる|2|lancer|le ballon|m|parc plage|prog ban
bruit|騒(さわ)ぐ|1|faire|du bruit|m|bib cant|prog ban solo
`.trim().split("\n")) {
  const [id, j, g, i, o, gd, pl, tags] = l.split("|"), [, n = "", p = "", v] = j.match(/^(?:(.*?)\[(.+?)\])?(.*)$/);
  A[id] = { id, n, p, v, g: +g, inf: i.replace(/^s'/, "se "), [gd ? "o" : "c"]: o, gd, pl: pl.split(" ").filter(Boolean), tags: tags.trim().split(" ") };
}
const list = Object.values(A), has = (a, t) => a.tags.includes(t), tag = (...t) => list.filter(a => t.some(x => has(a, x)));
const common = list.filter(a => !["x", "come", "ask", "offer", "may", "ban"].some(t => has(a, t)) || has(a, "prog") || has(a, "like"));
/* Point de grammaire porté par la particule et par le verbe */
const pt = a => a.p === "を" ? (has(a, "line") ? "wo.trajet" : "wo.objet") : a.p === "に/へ" ? "ni.aller" : a.p === "で" ? "de.lieu"
  : a.p === "に" ? (has(a, "arr") || has(a, "come") ? "ni.aller" : /座|住|止/.test(a.v) ? "ni.etre" : "ni.qui") : null;
const vt = (a, pol) => a.g === 3 || a.v.endsWith("行(い)く") && !pol ? "verbe.irr" : pol ? "verbe.poli" : "verbe.neutre";

const TIME = {
  past: [["昨日(きのう)", "hier"], ["先週(せんしゅう)", "la semaine dernière"], ["昨日(きのう)の夜(よる)", "hier soir"], ["一昨日(おととい)", "avant-hier"], ["先月(せんげつ)", "le mois dernier"], ["土曜日(どようび)[に]", "samedi"], ["日曜日(にちようび)[に]", "dimanche"], ["この間(あいだ)", "l'autre jour"]],
  fut: [["明日(あした)", "demain"], ["来週(らいしゅう)", "la semaine prochaine"], ["今晩(こんばん)", "ce soir"], ["明後日(あさって)", "après-demain"], ["来月(らいげつ)", "le mois prochain"], ["金曜日(きんようび)[に]", "vendredi"], ["土曜日(どようび)[に]", "samedi"], ["再来週(さらいしゅう)", "dans deux semaines"]],
  pres: [["毎日(まいにち)", "tous les jours"], ["毎週(まいしゅう)", "toutes les semaines"], ["時々(ときどき)", "parfois"]], neg: [["今日(きょう)", "aujourd'hui"]]
};
const PEOPLE = [["田中(たなか)さん", "Tanaka"], ["兄(あに)", "mon grand frère"], ["父(ちち)", "mon père"], ["先生(せんせい)", "le prof"], ["友達(ともだち)", "mon ami"], ["弟(おとうと)", "mon petit frère"], ["姉(あね)", "ma grande sœur", 1], ["母(はは)", "ma mère", 1], ["妹(いもうと)", "ma petite sœur", 1],
  ["鈴木(すずき)さん", "Suzuki"], ["佐藤(さとう)さん", "Satō", 1], ["同僚(どうりょう)", "mon collègue"], ["クラスメート", "mon camarade de classe"], ["隣(となり)の人(ひと)", "mon voisin"], ["あの男性(だんせい)", "cet homme"], ["あの女性(じょせい)", "cette femme", 1], ["女(おんな)の子(こ)", "la petite fille", 1], ["男(おとこ)の子(こ)", "le petit garçon"], ["彼女(かのじょ)", "ma copine", 1],
  ...[["課長(かちょう)", "le chef"], ["店長(てんちょう)", "le gérant"], ["校長(こうちょう)", "le directeur de l'école"], ["社長(しゃちょう)", "le patron"], ["運転手(うんてんしゅ)", "le chauffeur"], ["留学生(りゅうがくせい)", "l'étudiant étranger"], ["高校生(こうこうせい)", "le lycéen"], ["お客(きゃく)さん", "le client"]].map(p => [...p, 0, "métier"])];
/* Ceux à qui on peut donner un métier */
const PLAIN = PEOPLE.filter(p => !p[2] && !p[3] && !/先生|の子|の人/.test(p[0]));
const WITH = [["友達(ともだち)[と]", "avec un ami", "to.avec"], ["クラスメート[と]", "avec un camarade de classe", "to.avec"], ["同僚(どうりょう)[と]", "avec un collègue", "to.avec"], ["家族(かぞく)[と]", "avec ma famille", "to.avec"], ["兄(あに)[と]", "avec mon grand frère", "to.avec"], ["会社(かいしゃ)の人(ひと)[と]", "avec des collègues", "to.avec"], ["一人(ひとり)[で]", "tout seul", "de.nb"]];
const MEANS = [["電車(でんしゃ)[で]", "en train"], ["バス[で]", "en bus"], ["車(くるま)[で]", "en voiture"], ["友達(ともだち)の車(くるま)[で]", "avec la voiture d'un ami"], ["タクシー[で]", "en taxi"], ["オートバイ[で]", "à moto"], ["特急(とっきゅう)[で]", "en train rapide"]];

const obj = a => a.n + (a.p ? `[${a.p}]` : "");
const V = (a, o) => `{${verb(a.v, a.g, o)}|${a.v}}`;
const rad = a => base(a.v, a.g, "i"), TE = a => te(a.v, a.g);
const perms = a => a.length < 2 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p]));
const uniq = a => [...new Set(a.filter(Boolean))];
const its = (s, w) => w ? s.replace(/\bma (?=chambre)/, "sa ").replace(/\bma (?=famille)/, "sa ").replace(/\bmon (?=grand)/, "son ").replace(/\bmes (?=parents|dents)/, "ses ") : s;

/* « le mois prochain » ne va qu'avec ce qui se prévoit ; pas de « ce soir » pour ce qui dit déjà le moment */
const times = (a, t) => TIME[t].filter(e => (!has(a, "soir") || !/夜|晩/.test(e[0])) && (!/^[先来]月/.test(e[0]) || ["exp", "rare"].some(x => has(a, x)) || /appart|cherboul|voyager|exam/.test(a.id)));
const means = (a, w) => /aoki|rentfr/.test(a.id) ? ["飛行機(ひこうき)[で]", "en avion"] : pick(MEANS.filter(m => !w || !/友達/.test(m[0])));
/* Décor d'une action : lieu, compagnie, moyen. o = { time, place, with, means, min (nombre de compléments voulu), who } */
function ctx(a, o = {}) {
  const x = [], t = o.time && (has(a, "rare") && o.time === "pres" ? "fut" : o.time), T = t && pick(times(a, t));
  const canW = !has(a, "solo") && !has(a, "come"), n = o.min ?? 1;
  const opts = [a.pl.length && o.place !== false && "p", canW && o.with !== false && "w", has(a, "move") && o.means !== false && "m"].filter(Boolean).sort(() => Math.random() - .5);
  const take = opts.filter((k, i) => i < n || coin(.25)), tags = [];
  if (take.includes("w")) { const w = pick(WITH.filter(w => !o.who || !w[0].startsWith(o.who[0]))); x.push([w[0], its(w[1], o.who).replace("tout seul", o.who?.[2] ? "toute seule" : o.s === "on" ? "tout seuls" : "tout seul")]); tags.push(w[2]); }
  if (take.includes("p")) { const p = P[pick(a.pl)]; x.push([p[0] + "[で]", its(p[1], o.who)]); tags.push("de.lieu"); }
  if (take.includes("m")) { x.push(means(a, take.includes("w"))); tags.push("de.moyen"); }
  if (T && T[0].includes("[に]")) tags.push("ni.heure");
  const mid = x.map(e => e[0]), J = mid.join(""), tm = T ? T[0] : "";
  return { T, tm, tf: T ? T[1] + ", " : "", J: J + obj(a), all: perms(mid).slice(1).map(m => m.join("") + obj(a)), F: x.length ? " " + x.slice().reverse().map(e => e[1]).join(" ") : "", tags: uniq([...tags, pt(a)]) };
}
/* Proposition complète : qui fait quoi, quand, où. s = je / tu / vous / on ; who = quelqu'un d'autre */
function cl(a, o = {}) {
  const t = o.past ? "past" : o.time === "fut" ? "fut" : "pres", c = o.c || ctx(a, o), w = o.who;
  const pre = (w ? w[0] + (o.ga ? "[が]" : "は") : ""), end = V(a, o);
  return { jp: (w && c.tm && coin(.3) ? c.tm + "、" + pre : pre + c.tm) + c.J + end, alts: [pre + c.tm + c.J + end, c.tm + pre + c.J + end, ...c.all.map(m => pre + c.tm + m + end)],
    fr: c.tf + fr(a, w ? "il" : o.s || "je", t, o.neg, w ? { name: w[1], fem: w[2] } : {}) + c.F, tags: uniq([...c.tags, vt(a, o.pol), w && !o.ga && "waga.theme"]), a };
}
const when = past => past ? "past" : "fut";
/* Question finie. x = { alts, note, reg } */
const Q = (jp, f, tags, pol, x = {}) => ({ jp, fr: cap(elide(f)), tags: uniq(tags), pol, ...x });

/* ───────── Adjectifs et choses ───────── */
const ADJ = {};
for (const l of `高(たか)い|cher|chère;安(やす)い|bon marché|bon marché;新(あたら)しい|neuf|neuve;古(ふる)い|vieux|vieille;大(おお)きい|grand|grande;小(ちい)さい|petit|petite
広(ひろ)い|spacieux|spacieuse;狭(せま)い|étroit|étroite;面白(おもしろ)い|intéressant|intéressante;おいしい|bon (au goût)|bonne (au goût);難(むずか)しい|difficile|difficile;楽(たの)しい|amusant|amusante
忙(いそが)しい|occupé|occupée;いい|bien|bien;明(あか)るい|lumineux|lumineuse;暗(くら)い|sombre|sombre;遠(とお)い|loin|loin;近(ちか)い|tout près|tout près;重(おも)い|lourd|lourde;軽(かる)い|léger|légère
長(なが)い|long|longue;短(みじか)い|court|courte;辛(から)い|épicé|épicée;甘(あま)い|sucré|sucrée;つまらない|ennuyeux|ennuyeuse;危(あぶ)ない|dangereux|dangereuse;汚(きたな)い|sale|sale;優(やさ)しい|gentil|gentille;厳(きび)しい|sévère|sévère;若(わか)い|jeune|jeune
静(しず)か|calme|calme;きれい|joli|jolie;有名(ゆうめい)|célèbre|célèbre;便利(べんり)|pratique|pratique;不便(ふべん)|peu pratique|peu pratique;大変(たいへん)|dur|dure;暇(ひま)|libre|libre;元気(げんき)|en forme|en forme;親切(しんせつ)|serviable|serviable
簡単(かんたん)|simple|simple;大切(たいせつ)|important|importante;丈夫(じょうぶ)|solide|solide;にぎやか|animé|animée;真面目(まじめ)|sérieux|sérieuse;安全(あんぜん)|sûr|sûre;特別(とくべつ)|spécial|spéciale
美(うつく)しい|magnifique|magnifique;素晴(すば)らしい|formidable|formidable;珍(めずら)しい|rare|rare;怖(こわ)い|effrayant|effrayante;深(ふか)い|profond|profonde;厚(あつ)い|épais|épaisse;薄(うす)い|fin|fine;細(ほそ)い|mince|mince;丸(まる)い|rond|ronde
固(かた)い|dur (matière)|dure (matière);柔(やわ)らかい|tendre|tendre;苦(にが)い|amer|amère;可愛(かわい)い|mignon|mignonne;まずい|mauvais (au goût)|mauvaise (au goût);大事(だいじ)|précieux|précieuse;必要(ひつよう)|nécessaire|nécessaire;変(へん)|bizarre|bizarre`.split(/[;\n]/)) {
  const [jp, m, f] = l.split("|"); ADJ[kanji(jp)] = { jp, m, f, k: /い$/.test(kanji(jp)) && kanji(jp) !== "きれい" ? "i" : "na" };
}
const OPP = [["高い", "安い"], ["新しい", "古い"], ["広い", "狭い"], ["大きい", "小さい"], ["明るい", "暗い"], ["遠い", "近い"], ["重い", "軽い"], ["長い", "短い"], ["面白い", "つまらない"], ["静か", "にぎやか"], ["便利", "不便"], ["難しい", "簡単"], ["きれい", "汚い"], ["楽しい", "大変"], ["楽しい", "つまらない"], ["優しい", "厳しい"], ["危ない", "安全"], ["暇", "忙しい"], ["辛い", "甘い"], ["便利", "遠い"], ["便利", "危ない"], ["近い", "不便"], ["厚い", "薄い"], ["固い", "柔らかい"], ["甘い", "苦い"], ["おいしい", "まずい"], ["おいしい", "固い"], ["怖い", "可愛い"], ["厚い", "軽い"], ["珍しい", "安い"], ["つまらない", "素晴らしい"], ["つまらない", "有名"], ["暗い", "美しい"], ["変", "高い"]];
const clash = (a, b) => a === b || OPP.some(p => p.includes(kanji(a.jp)) && p.includes(kanji(b.jp)));
/* japonais | français | genre | adjectifs | verbes qui vont avec (pour « le livre que j'ai lu ») | L = lieu */
const RV = { lu: ["読(よ)む", 1, "lire"], ach: ["買(か)う", 1, "acheter"], emp: ["借(か)りる", 2, "emprunter"], vu: ["見(み)る", 2, "voir"], mang: ["食(た)べる", 2, "manger"], ecou: ["聞(き)く", 1, "écouter"], prep: ["作(つく)る", 1, "préparer"], pass: ["受(う)ける", 2, "passer"],
  all: ["行(い)く", 1, "aller", "où"], dorm: ["泊(と)まる", 1, "loger", "où"], uti: ["使(つか)う", 1, "utiliser"], ecr: ["書(か)く", 1, "écrire"] };
const THINGS = `本(ほん)|livre|m|安い 新しい 古い 面白い 難しい 有名 つまらない 長い|lu ach emp
小説(しょうせつ)|roman|m|面白い 難しい 有名 つまらない 長い 短い|lu emp
部屋(へや)|chambre|f|広い 狭い 静か きれい 新しい 明るい 暗い 汚い|vu|L
店(みせ)|magasin|m|高い 安い 有名 便利 大きい 小さい 静か にぎやか 新しい|all|L
車(くるま)|voiture|f|高い 安い 新しい 古い 大きい 小さい 便利 丈夫|ach vu
映画(えいが)|film|m|面白い 難しい 有名 長い 短い つまらない|vu
番組(ばんぐみ)|émission|f|面白い 有名 つまらない 長い 短い|vu
ラーメン|ramen|m|おいしい 高い 安い 有名 辛い|mang
料理(りょうり)|plat|m|おいしい 高い 辛い 甘い 簡単 有名|mang prep
ケーキ|gâteau|m|おいしい 高い 安い 甘い 大きい 小さい|mang ach prep
町(まち)|ville|f|静か きれい 便利 不便 古い 有名 大きい 小さい にぎやか 安全|all|L
大学(だいがく)|fac|f|大きい 新しい 有名 遠い 近い 古い|vu|L
会社(かいしゃ)|entreprise|f|大きい 小さい 有名 新しい 古い|all|L
アパート|appartement|m|広い 狭い 静か 便利 高い 安い 明るい 暗い 古い 新しい|vu|L
ホテル|hôtel|m|高い 安い きれい 有名 便利 静か 広い 古い|dorm|L
旅館(りょかん)|auberge|f|高い 安い きれい 有名 静か 古い 小さい|dorm|L
公園(こうえん)|parc|m|広い 静か きれい 有名 にぎやか 安全|all|L
お寺(てら)|temple|m|古い 静か きれい 有名 大きい 小さい|vu|L
病院(びょういん)|hôpital|m|大きい 遠い 近い 新しい きれい|all|L
かばん|sac|m|高い 安い 新しい 古い 大きい 小さい 便利 重い 軽い 丈夫|ach
時計(とけい)|montre|f|高い 安い 新しい 古い きれい 軽い|ach
パソコン|ordinateur|m|高い 安い 新しい 古い 便利 重い 軽い|ach uti
自転車(じてんしゃ)|vélo|m|高い 安い 新しい 古い 便利 丈夫 軽い|ach uti
辞書(じしょ)|dictionnaire|m|高い 安い 便利 重い 古い|ach uti
傘(かさ)|parapluie|m|高い 安い 丈夫 軽い 小さい|ach
帽子(ぼうし)|chapeau|m|高い 安い きれい 古い 新しい|ach
試験(しけん)|examen|m|難しい 簡単 長い 大変 大切|pass
歌(うた)|chanson|f|有名 楽しい 古い きれい 長い 短い|ecou
手紙(てがみ)|lettre|f|長い 短い 大切|ecr
美術館(びじゅつかん)|musée|m|大きい 有名 静か 素晴らしい 新しい 古い|all|L
神社(じんじゃ)|sanctuaire|m|古い 静か 有名 美しい 小さい|all|L
湖(みずうみ)|lac|m|深い 美しい 静か 大きい 有名|all|L
島(しま)|île|f|美しい 小さい 遠い 静か 有名|all|L
村(むら)|village|m|静か 小さい 遠い 古い 不便|all|L
森(もり)|forêt|f|静か 深い 美しい 暗い 怖い|all|L
食堂(しょくどう)|cantine|f|広い 安い 便利 にぎやか 新しい|all|L
雑誌(ざっし)|magazine|m|面白い 高い 安い 厚い 薄い 古い つまらない|lu ach
作文(さくぶん)|rédaction|f|長い 短い 難しい 素晴らしい|lu ecr
セーター|pull|m|高い 安い 丈夫 厚い 薄い 軽い 新しい|ach
指輪(ゆびわ)|bague|f|高い 美しい 珍しい 大事 小さい|ach
ネクタイ|cravate|f|高い 安い 細い 変 新しい|ach
人形(にんぎょう)|poupée|f|可愛い 古い 怖い 珍しい 高い|ach
スーツケース|valise|f|重い 丈夫 大きい 高い 軽い 便利|ach uti
花瓶(かびん)|vase|m|美しい 古い 高い 珍しい 丸い|ach
ステーキ|steak|m|おいしい 固い 柔らかい 高い 厚い|mang
サンドイッチ|sandwich|m|おいしい まずい 安い 大きい|mang ach prep
道具(どうぐ)|outil|m|便利 古い 丈夫 必要 珍しい|uti ach
オートバイ|moto|f|高い 古い 便利 危ない 新しい|ach
展覧会(てんらんかい)|exposition|f|有名 素晴らしい 面白い つまらない|vu
講義(こうぎ)|cours|m|難しい 面白い 長い つまらない 大切|ecou
ソフト|logiciel|m|便利 高い 新しい 簡単 難しい|uti ach
おもちゃ|jouet|m|可愛い 古い 丈夫 安い 小さい 危ない|ach`.split("\n").map(l => { const [jp, f, g, a, v, L] = l.split("|"); return { jp, f, g, a: a.split(" ").map(k => ADJ[k]), v: v.split(" ").map(k => RV[k]), L }; });
const voy = w => /^[aeiouéèêîhy]/i.test(w);
const cet = n => `${n.g === "f" ? "cette" : voy(n.f) ? "cet" : "ce"} ${n.f}`;
const def = n => voy(n.f) ? "l'" + n.f : `${n.g === "f" ? "la" : "le"} ${n.f}`;
const pls = n => n.f.replace(/al$/, "aux") + (/eau$/.test(n.f) ? "x" : /al$/.test(n.f) ? "" : "s");
const un = n => n.g === "f" ? "une" : "un";
const BEFORE = { "大きい": 1, "小さい": 1, "古い": 1, "きれい": 1, "おいしい": 1 };
const w1 = (a, n) => a[n.g].replace(/ \(.*/, "").replace("tout près", "tout proche").replace("loin", n.g === "f" ? "éloignée" : "éloigné");
const adjN = (a, n, noArt) => { const k = kanji(a.jp), w = w1(a, n), b = n.g === "m" && voy(n.f) && k === "古い" ? "vieil" : w; return (noArt ? "" : un(n) + " ") + (BEFORE[k] ? `${b} ${n.f}` : `${n.f} ${w}`); };
const adjJ = (a, n) => a.jp + (a.k === "na" ? "な" : "") + n.jp;
const etre = (s, o) => `${s} ${o.neg ? "n'" : ""}${o.past ? "était" : "est"}${o.neg ? " pas" : ""}`;
const jeSuis = o => o.neg ? (o.past ? "je n'étais pas" : "je ne suis pas") : o.past ? "j'étais" : "je suis";
const kute = a => a.k === "na" ? a.jp + "で" : (a.jp === "いい" ? "よ" : a.jp.slice(0, -1)) + "くて";
const ku = a => a.k === "na" ? a.jp + "に" : (a.jp === "いい" ? "よ" : a.jp.slice(0, -1)) + "く";
const pickN = f => pick(THINGS.filter(f || (() => true)));
/* « le livre que j'ai lu hier » : proposition collée devant le nom */
function rel(n, o = {}) {
  const [v, g, i, ou] = pick(n.v.filter(v => !o.kind || !!v[3] === (o.kind === "ou"))), w = o.who, past = o.past ?? true, T = pick(TIME[past ? "past" : "fut"].filter(t => !t[0].includes("[に]"))), wt = w && coin(.4);
  const c = fr({ inf: i, c: "" }, w ? "il" : "je", past ? "past" : "fut", o.neg, { name: w && w[1], fem: w && w[2], agr: ou ? "" : n.g }), vb = verb(v, g, { past, neg: o.neg });
  const J = x => (wt ? x + T[0] : T[0] + x) + `{${vb}|${v}}` + n.jp;
  return { jp: J(w ? w[0] + "[が]" : ""), alt: w && J(w[0] + "の"), fr: `${def(n)} ${ou ? "où" : "que"} ${c} ${T[1]}`, tags: uniq([ou ? "relative.ou" : "relative.que", w && "relative.sujet"]) };
}

/* ───────── Nombres ───────── */
const NB = [null, "一人(ひとり)", "二人(ふたり)", "三人(さんにん)", "四人(よにん)", "五人(ごにん)", "六人(ろくにん)", "七人(しちにん)", "八人(はちにん)", "九人(きゅうにん)", "十人(じゅうにん)"];
const TSU = [null, "一(ひと)つ", "二(ふた)つ", "三(みっ)つ", "四(よっ)つ", "五(いつ)つ"], NF = [null, "un", "deux", "trois", "quatre", "cinq"];
const FOIS = [null, "一回(いっかい)", "二回(にかい)", "三回(さんかい)", "四回(よんかい)"];
const HEURE = [null, "いち", "に", "さん", "よ", "ご", "ろく", "しち", "はち", "く", "じゅう", "じゅういち", "じゅうに"];
const heure = n => `${n}時(${HEURE[n]}じ)`;
const DUREE = [...[1, 2, 3, 4, 5].map(n => [`${n}時間(${HEURE[n]}じかん)`, `${n} heure${n > 1 ? "s" : ""}`]), ["20分(にじゅっぷん)", "20 minutes"], ["30分(さんじゅっぷん)", "30 minutes"], ["40分(よんじゅっぷん)", "40 minutes"]];
const LONG = [["一年(いちねん)", "un an"], ["二年(にねん)", "deux ans"], ["三年(さんねん)", "trois ans"], ["五年(ごねん)", "cinq ans"], ["二(に)か月(げつ)", "deux mois"], ["三(さん)か月(げつ)", "trois mois"], ["六(ろっ)か月(げつ)", "six mois"]];
const LIKE = [[["猫(ねこ)", "les chats"], ["犬(いぬ)", "les chiens"], ["鳥(とり)", "les oiseaux"], ["虫(むし)", "les insectes"]], [["日本料理(にほんりょうり)", "la cuisine japonaise"], ["寿司(すし)", "les sushis"], ["魚(さかな)", "le poisson"], ["肉(にく)", "la viande"], ["甘(あま)い物(もの)", "les choses sucrées"], ["辛(から)い物(もの)", "les plats épicés"], ["果物(くだもの)", "les fruits"], ["牛肉(ぎゅうにく)", "le bœuf"], ["鶏肉(とりにく)", "le poulet"]],
  [["コーヒー", "le café"], ["お茶(ちゃ)", "le thé"], ["ビール", "la bière"], ["牛乳(ぎゅうにゅう)", "le lait"]], [["音楽(おんがく)", "la musique"], ["漫画(まんが)", "les mangas"], ["映画(えいが)", "les films"], ["小説(しょうせつ)", "les romans"], ["ゲーム", "les jeux vidéo"]],
  [["海(うみ)", "la mer"], ["山(やま)", "la montagne"], ["町(まち)", "la ville"], ["田舎(いなか)", "la campagne"], ["森(もり)", "la forêt"]], [["野球(やきゅう)", "le base-ball"], ["サッカー", "le foot"], ["テニス", "le tennis"], ["水泳(すいえい)", "la natation"], ["柔道(じゅうどう)", "le judo"]], [["数学(すうがく)", "les maths"], ["歴史(れきし)", "l'histoire"], ["英語(えいご)", "l'anglais"], ["日本語(にほんご)", "le japonais"], ["科学(かがく)", "les sciences"], ["地理(ちり)", "la géographie"], ["文学(ぶんがく)", "la littérature"], ["法律(ほうりつ)", "le droit"]]];
const two = () => pick(LIKE).slice().sort(() => Math.random() - .5);
const JOBS = [["先生(せんせい)", "professeur"], ["医者(いしゃ)", "médecin"], ["会社員(かいしゃいん)", "employé de bureau"], ["学生(がくせい)", "étudiant"], ["看護師(かんごし)", "infirmier"], ["歌手(かしゅ)", "chanteur"], ["店員(てんいん)", "vendeur"], ["警官(けいかん)", "policier"], ["公務員(こうむいん)", "fonctionnaire"], ["作家(さっか)", "écrivain"], ["歯医者(はいしゃ)", "dentiste"], ["アナウンサー", "présentateur"]];
const MEN = PEOPLE.filter(p => !p[2]), KIN = PEOPLE.filter(p => p[1] !== "le prof");
const FOODS = [["ラーメン", "un ramen"], ["カレー", "un curry"], ["定食(ていしょく)", "un menu"], ["紅茶(こうちゃ)", "un thé noir"], ["コーヒー", "un café"], ["ビール", "une bière"], ["ケーキ", "un gâteau"], ["おにぎり", "un onigiri"], ["サラダ", "une salade"], ["パン", "un pain"], ["アイスクリーム", "une glace"], ["ステーキ", "un steak"], ["サンドイッチ", "un sandwich"]];
/* « Je pense que… » autour d'une phrase finie par un nom ou un adjectif, une fois sur trois */
const think = (jp, neu, f, tags, pol, x) => coin(.35)
  ? Q(`${neu}[と]{${verb("思(おも)う", 1, { pol })}|思(おも)う}`, `je pense que ${f}.`, [...tags, "citer.omou"], pol, x)
  : Q(jp, `${f}.`, tags, pol, x);
/* Deux actions opposées : « je n'ai pas fait A, mais j'ai fait B » */
function mais(a, o) {
  const b = pick(common.filter(b => b.v !== a.v && b.n !== a.n)), c1 = cl(a, { ...o, neg: true, time: o.past ? "past" : "fut", min: 1, with: false }), c2 = cl(b, { ...o, neg: false, time: null, min: 1, c: ctx(b, { min: 1 }) });
  const f2 = o.past ? c2.fr : fr(b, "je", "fut") + ctx0(c2.fr, fr(b, "je", "pres"));
  return Q(`${c1.jp}が、${c2.jp}`, `${c1.fr}, mais ${f2}.`, [...c1.tags, ...c2.tags], o.pol);
}
const ctx0 = (full, start) => full.slice(start.length);

/* ═════════ Une recette par point ═════════ */
const R = {
  /* ── Particules ── */
  "waga.theme"() {
    const w = pick(PEOPLE), past = coin(.6), o = { past, neg: coin(.3), pol: coin(), who: w, time: when(past), min: 1 }, c = cl(pick(common.filter(a => a.id !== "perdre")), o);
    return Q(c.jp, c.fr + ".", c.tags, o.pol, { alts: c.alts });
  },
  "waga.sujet"() {
    const past = coin(.7), pol = coin(), q = coin(), a = pick(common), w = q ? ["誰(だれ)", "qui"] : pick(PEOPLE), c = cl(a, { past, pol, who: q ? w : [w[0], `c'est ${w[1]} qui`, w[2]], ga: 1, time: when(past), min: 1 });
    return Q(c.jp + (q ? (pol ? "か？" : "？") : ""), c.fr.replace(/^(.*?), (qui .*)$/, "$2 $1") + (q ? " ?" : "."), ["waga.sujet", ...c.tags, q && "question.mots"], pol);
  },
  "waga.gout"() {
    const k = rnd(4), pol = coin(), w = coin(.5) ? pick(KIN) : null, neg = coin(.35);
    if (k === 0) { const [n, m] = two(), P2 = w ? w[0] + "は" : ""; return Q(`${P2}${n[0]}[が]${da("好(す)き", { pol })}が、${m[0]}[は]${da("好(す)き", { neg: true, pol })}`, `${w ? w[1] : "je"} aime ${n[1]}, mais ${w ? (w[2] ? "elle" : "il") : "je"} n'aime pas ${m[1]}.`.replace("je aime", "j'aime"), ["waga.gout", "waga.oppose", "desu.conj"], pol); }
    if (k === 1) { const s = pick([["日本語(にほんご)", "le japonais"], ["英語(えいご)", "l'anglais"], ["中国語(ちゅうごくご)", "le chinois"]]), past = coin(.4), how = neg ? pick([["あまり", "très bien"], ["全然(ぜんぜん)", "X"]]) : pick([["少(すこ)し", "un peu"], ["よく", "bien"]]), a = { inf: "comprendre", c: "" };
      let f = fr(a, w ? "il" : "je", past ? "past" : "pres", neg, { name: w && w[1] }); f = how[1] === "X" ? f.replace("pas", "pas du tout") + " " + s[1] : `${f} ${past && !neg ? "" : ""}${how[1]} ${s[1]}`;
      return Q(`${w ? w[0] + "は" : ""}${s[0]}[が]${how[0]}{${verb("分(わ)かる", 1, { past, neg, pol })}|分(わ)かる}`, f + ".", ["waga.gout", pol ? "verbe.poli" : "verbe.neutre", w && "waga.theme"], pol); }
    if (k === 2) { const s = pick([["料理(りょうり)", "en cuisine"], ["歌(うた)", "en chant"], ["テニス", "au tennis"], ["日本語(にほんご)", "en japonais"], ["運転(うんてん)", "en conduite"], ["絵(え)", "en dessin"]]), p = w || PEOPLE[0], b = coin(.3), past = coin(.3), ad = b ? "下手(へた)" : "上手(じょうず)", o = { past, neg: !b && neg, pol };
      return coin() ? Q(`${p[0]}は${s[0]}[が]${ku({ jp: ad, k: "na" })}{${verb("なる", 1, { past: true, pol })}|なる}`, `${p[1]} est devenu${p[2] ? "e" : ""} ${b ? "mauvais" + (p[2] ? "e" : "") : "bon" + (p[2] ? "ne" : "")} ${s[1]}.`, ["waga.gout", "naru.devenir", "waga.theme"], pol)
        : Q(`${p[0]}は${s[0]}[が]${da(ad, o)}`, `${etre(p[1], o)} ${b ? "mauvais" + (p[2] ? "e" : "") : "bon" + (p[2] ? "ne" : "")} ${s[1]}.`, ["waga.gout", "desu.conj", "waga.theme"], pol); }
    const t = pickN(n => n.v[0][2] !== "voir" || !n.L), r = rel(t, { past: true, who: coin(.4) ? pick(MEN) : null }), o = { pol, neg };
    return Q(`${r.jp}[が]${da("好(す)き", o)}`, `${neg ? "je n'aime pas" : "j'aime"} ${r.fr}.`, ["waga.gout", ...r.tags], pol);
  },
  "waga.partie"() {
    const p = pick(KIN), pol = coin(), f = p[2], e = f ? "e" : "", B = [["背(せ)", "高(たか)い", "est grand" + e], ["背(せ)", "低(ひく)い", "est petit" + e], ["髪(かみ)", "長(なが)い", "a les cheveux longs"], ["髪(かみ)", "短(みじか)い", "a les cheveux courts"], ["目(め)", "大(おお)きい", "a de grands yeux"], ["足(あし)", "長(なが)い", "a de longues jambes"], ["頭(あたま)", "いい", `est intelligent${e}`], ["声(こえ)", "大(おお)きい", "a une voix forte"], ["歌(うた)", "上手(じょうず)", "chante bien"], ["足(あし)", "速(はや)い", "court vite"]];
    const x = pick(B), y = pick(B.filter(y => y[0] !== x[0])), A2 = z => ({ jp: z[1], k: z[1] === "上手(じょうず)" ? "na" : "i" });
    if (coin(.35)) { const q = pick(PEOPLE.slice(0, 3).filter(q => q !== p)), z = pick([["背(せ)", "高(たか)い", "est plus grand" + e], ["背(せ)", "低(ひく)い", "est plus petit" + e], ["髪(かみ)", "長(なが)い", "a les cheveux plus longs"], ["足(あし)", "速(はや)い", "court plus vite"]]); return Q(`${p[0]}は${q[0]}[より]${z[0]}[が]${adjI(z[1], { pol })}`, `${p[1]} ${z[2]} que ${q[1]}.`, ["waga.partie", "comparer.plus", "waga.theme"], pol); }
    return Q(`${p[0]}は${x[0]}[が]${kute(A2(x))}、${y[0]}[が]${adj(A2(y), { pol })}`, `${p[1]} ${x[2]} et ${y[2]}.`, ["waga.partie", "adj.et", "waga.theme"], pol);
  },
  "waga.oppose"() {
    const pol = coin();
    if (coin(.4)) { const n = pickN(n => n.L), a = pick(n.a), b = OPP.find(p => p.includes(kanji(a.jp)) && p.every(k => n.a.includes(ADJ[k]))); if (b) { const c = ADJ[b.find(k => k !== kanji(a.jp))], fut = n.g === "f"; return Q(`この${n.jp}[は]${adj(a, { pol })}が、あの${n.jp}[は]${adj(c, { pol })}`, `${cet(n)} (ici) est ${a[n.g]}, mais ${fut ? "celle" : "celui"}-là (là-bas) est ${c[n.g]}.`, ["waga.oppose", "kosoado.distance", "adj.conj"], pol); } }
    const [x, y, v, g, f] = pick([[["肉(にく)", "de la viande", "de viande"], ["魚(さかな)", "du poisson", "de poisson"], "食(た)べる", 2, "manger"], [["コーヒー", "du café", "de café"], ["お茶(ちゃ)", "du thé", "de thé"], "飲(の)む", 1, "boire"], [["漫画(まんが)", "des mangas", "de mangas"], ["新聞(しんぶん)", "le journal", "le journal"], "読(よ)む", 1, "lire"], [["映画(えいが)", "des films", "de films"], ["テレビ", "la télé", "la télé"], "見(み)る", 2, "regarder"], [["テニス", "du tennis", "de tennis"], ["サッカー", "du foot", "de foot"], "する", 3, "faire"]]), [p, q] = coin() ? [x, y] : [y, x];
    const w = coin() ? pick(KIN) : null, s = w ? 1 : 0, T = pick([["", ""], ["毎日(まいにち)", " tous les jours"], ["よく", " souvent"]]), mk = (o, t) => `{${verb(v, g, o)}|${v}}`;
    return Q(`${w ? w[0] + "は" : ""}${p[0]}[は]${T[0]}${mk({ pol })}が、${q[0]}[は]${mk({ neg: true, pol })}`, `${w ? w[1] : "je"} ${F[f][s]}${/souvent/.test(T[1]) ? `${T[1]} ${p[1]}` : ` ${p[1]}${T[1]}`}, mais ${w ? (w[2] ? "elle" : "il") : "je"} ne ${F[f][s]} pas ${q[2]}.`, ["waga.oppose", g === 3 ? "verbe.irr" : pol ? "verbe.poli" : "verbe.neutre", w && "waga.theme"], pol);
  },
  "wo.objet"() {
    const past = coin(.6), o = { past, pol: coin(), neg: false, time: when(past), min: 2 }, a = pick(common.filter(a => pt(a) === "wo.objet"));
    if (coin(.3)) return mais(a, o);
    const c = cl(a, { ...o, neg: coin(.3) }); return Q(c.jp, c.fr + ".", c.tags, o.pol, { alts: c.alts });
  },
  "wo.trajet"() {
    const a = pick(tag("line")), past = coin(.6), pol = coin(), k = rnd(3);
    if (k === 0) { const h = 5 + rnd(8), o = { past, pol }, s = pick([A.sortir, A.sortboul, A.desc]); return Q(`${pick(TIME[when(past)].slice(0, 1))[0]}、${heure(h)}[に]${obj(s)}${V(s, o)}`, `${TIME[when(past)][0][1]}, ${fr(s, "je", when(past))} à ${h} h.`, ["wo.trajet", "ni.heure", vt(s, pol)], pol); }
    if (k === 1) { const s = pick([A.sortir, A.sortboul, A.desc, A.descbus, A.pont]), b = pick([A.akyo, A.amer, A.afac, A.abank, A.voirami, A.ahop].filter(b => s !== A.sortboul || b !== A.aboul)), t = when(past); return Q(`${TIME[t][0][0]}、${obj(s)}${TE(s)}、${obj(b)}${V(b, { past, pol })}`, `${TIME[t][0][1]}, ${fr(s, "je", t)} et ${fr(b, "je", t)}.`, ["wo.trajet", "te.suite", pt(b), vt(b, pol)], pol); }
    const c = cl(a, { past, pol, neg: coin(.25), time: when(past), min: 1 }); return Q(c.jp, c.fr + ".", c.tags, pol, { alts: c.alts });
  },
  "ni.etre"() {
    const pol = coin(), p = pick([P.kyo, P.tok, P.osa, ["沖縄(おきなわ)", "à Okinawa"], ["大(おお)きい町(まち)", "dans une grande ville"], ["駅(えき)の近(ちか)く", "près de la gare"], ["海(うみ)の近(ちか)く", "près de la mer"]]);
    if (coin(.55)) { const w = coin(.6) ? pick(PEOPLE) : null, d = coin(.5) ? pick(LONG) : null, neg = !d && coin(.3), past = !d && coin(.3), b = neg ? (past ? "n'habitait pas" : "n'habite pas") : past ? "habitait" : "habite", X = past ? ["前(まえ)は", "avant, "] : ["今(いま)", "en ce moment, "];
      return Q(`${w ? w[0] + "は" : ""}${d ? "" : X[0]}${p[0]}[に]${d ? d[0] : ""}{${teiru("住(す)む", 1, { neg, past, pol })}|住(す)む}`, `${d ? "" : X[1]}${w ? w[1] + " " + b : (neg ? "je " : "j'") + b.replace("ait", "ais")} ${p[1]}${d ? " depuis " + d[1] : ""}.`, ["ni.etre", "te.iru", d && "duree.depuis", w && "waga.theme"], pol); }
    const n = pick(THINGS.filter(n => /ホテル|旅館/.test(n.jp))), a = pick(n.a), past = coin(.6), t = pick(TIME[when(past)].filter(t => !/に/.test(t[0].at(-2)))), c = pick([P.kyo, P.osa, P.tok]);
    return Q(`${t[0]}、${c[0]}の${adjJ(a, n)}[に]{${verb("泊(と)まる", 1, { past, pol })}|泊(と)まる}`, `${t[1]}, ${fr({ inf: "loger", c: "" }, "je", when(past))} dans ${adjN(a, n)} ${c[1]}.`, ["ni.etre", "adj.nom", "no.de", pol ? "verbe.poli" : "verbe.neutre"], pol);
  },
  "ni.aller"() {
    const past = coin(.6), pol = coin(), a = pick(tag("move", "move", "come", "arr")), w = has(a, "come") ? pick(PEOPLE) : coin(.3) ? pick(PEOPLE) : null;
    if (!w && coin(.3)) return mais(a, { past, pol });
    const c = cl(a, { past, pol, neg: coin(.3), who: w, time: when(past), min: 2 }); return Q(c.jp, c.fr + ".", c.tags, pol, { alts: c.alts });
  },
  "ni.heure"() {
    const h = 5 + rnd(8), past = coin(.6), pol = coin(), t = when(past), D = pick([["月曜日(げつようび)", "lundi"], ["火曜日(かようび)", "mardi"], ["水曜日(すいようび)", "mercredi"], ["木曜日(もくようび)", "jeudi"], ["金曜日(きんようび)", "vendredi"], ["日曜日(にちようび)", "dimanche"], ["3月(さんがつ)", "en mars"], ["9月(くがつ)", "en septembre"]]);
    if (coin(.45)) { const a = pick([A.lever, A.sortir, A.rentrer, A.arriver, A.aboul]), w = coin() ? pick(KIN) : null, T = pick(TIME[t].slice(0, 1).concat(past ? [] : TIME.pres.slice(0, 1))), pres = T[0].startsWith("毎"); return Q(`${w ? w[0] + "は" : ""}${T[0]}${heure(h)}[に]${obj(a)}${V(a, { past, pol })}`, `${T[1]}, ${fr(a, w ? "il" : "je", pres ? "pres" : t, false, { name: w && w[1], fem: w && w[2] })} à ${h} h.`, ["ni.heure", pt(a), vt(a, pol), w && "waga.theme"], pol); }
    const a = pick(D[1].startsWith("en ") ? [A.akyo, A.atok, A.aosa, A.aoki, A.exam, A.rentfr] : common.filter(a => !has(a, "rare"))), c = ctx(a, { min: 1 });
    return Q(`${D[0]}[に]${c.J}${V(a, { past, pol })}`, `${D[1]}, ${fr(a, "je", t)}${c.F}.`, ["ni.heure", ...c.tags, vt(a, pol)], pol);
  },
  "ni.qui"() {
    const a = pick(list.filter(a => pt(a) === "ni.qui" && !has(a, "ban"))), past = coin(.65), pol = coin(), c = cl(a, { past, pol, neg: coin(.3), time: when(past), min: 1 });
    if (coin(.3) && a.inf === "voir") { const b = pick([A.film, A.cafe, A.sushi, A.foot]), t = when(past); return Q(`${TIME[t][0][0]}、${obj(a)}${TE(a)}、${obj(b)}${V(b, { past, pol })}`, `${TIME[t][0][1]}, ${fr(a, "je", t)} et ${fr(b, "je", t)}.`, ["ni.qui", "te.suite", pt(b), vt(b, pol)], pol); }
    return Q(c.jp, c.fr + ".", c.tags, pol, { alts: c.alts });
  },
  "de.lieu"() {
    const a = pick(common.filter(a => a.pl.length)), past = coin(.6), pol = coin(), p = P[pick(a.pl)], w = coin(.3) ? pick(PEOPLE) : null, t = when(past), T = pick(times(a, t)), neg = coin(.25), W = !w && !has(a, "solo") && coin(.5) ? pick(WITH) : null;
    return Q(`${w ? w[0] + "は" : ""}${T[0]}${W ? W[0] : ""}${p[0]}[で]${obj(a)}${V(a, { past, pol, neg })}`, `${T[1]}, ${fr(a, w ? "il" : "je", t, neg, { name: w && w[1], fem: w && w[2] })} ${its(p[1], w)}${W ? " " + W[1] : ""}.`, ["de.lieu", W && W[2], pt(a), vt(a, pol), T[0].includes("[") && "ni.heure", w && "waga.theme"], pol);
  },
  "de.moyen"() {
    const past = coin(.6), pol = coin(), t = when(past);
    if (coin(.65)) { const a = pick(tag("move").filter(a => !/fr|aoki/.test(a.id))), m = pick(MEANS), T = pick(TIME[t]), W = !has(a, "solo") && coin(.6) ? pick(WITH.slice(0, 4)) : null, neg = coin(.2); return Q(`${T[0]}${W ? W[0] : ""}${m[0]}${obj(a)}${V(a, { past, pol, neg })}`, `${T[1]}, ${fr(a, "je", t, neg)} ${m[1]}${W ? " " + W[1] : ""}.`, ["de.moyen", pt(a), W && W[2], vt(a, pol), T[0].includes("[") && "ni.heure"], pol); }
    const x = pick([["箸(はし)", "寿司(すし)[を]食(た)べる", 2, "manger", "des sushis", "avec des baguettes"], ["日本語(にほんご)", "メール[を]書(か)く", 1, "écrire", "un mail", "en japonais"], ["日本語(にほんご)", "友達(ともだち)[と]話(はな)す", 1, "parler", "avec un ami", "en japonais"], ["カード", "ホテル代(だい)[を]払(はら)う", 1, "payer", "l'hôtel", "par carte"], ["英語(えいご)", "レポート[を]書(か)く", 1, "écrire", "un rapport", "en anglais"], ["ナイフ", "肉(にく)[を]切(き)る", 1, "couper", "la viande", "au couteau"], ["携帯(けいたい)", "写真(しゃしん)[を]撮(と)る", 1, "prendre", "des photos", "avec mon portable"]]);
    const [n, v] = x[1].split(/(?<=\])/), T = TIME[t][0], neg = coin(.25), prt = n.includes("[と]") ? "to.avec" : "wo.objet";
    return Q(`${T[0]}、${x[0]}[で]${n}{${verb(v, x[2], { past, neg, pol })}|${v}}`, `${T[1]}, ${fr({ inf: x[3], [prt === "wo.objet" ? "o" : "c"]: x[4] }, "je", t, neg)} ${x[5]}.`, ["de.moyen", prt, pol ? "verbe.poli" : "verbe.neutre"], pol);
  },
  "de.nb"() {
    const n = 2 + rnd(5), past = coin(.65), pol = coin(), t = when(past), a = pick(tag("inv").filter(a => !has(a, "solo") && !has(a, "line"))), T = pick(times(a, t)), p = a.pl.length && coin(.6) ? P[pick(a.pl)] : null;
    if (coin(.25)) { const w = pick(PEOPLE), b = pick(tag("prog", "like").filter(b => !has(b, "solo") && b.id !== "auto")), c = ctx(b, { with: false, min: 1 }); return Q(`${w[0]}はいつも一人(ひとり)[で]${c.J}${V(b, { pol })}`, `${fr(b, "il", "pres", false, { name: w[1] })}${its(c.F, w)}, toujours ${w[2] ? "toute seule" : "tout seul"}.`, ["de.nb", ...c.tags, vt(b, pol), "waga.theme"], pol); }
    return Q(`${T[0]}${NB[n]}[で]${p ? p[0] + "[で]" : ""}${obj(a)}${V(a, { past, pol })}`, `${T[1]}, ${fr(a, "on", t)}${p ? " " + p[1] : ""} à ${NF[n] || n}.`, ["de.nb", p && "de.lieu", pt(a), vt(a, pol), T[0].includes("[") && "ni.heure"], pol);
  },
  "to.avec"() {
    const past = coin(.6), pol = coin(), t = when(past), w = pick([["友達(ともだち)", "un ami"], ["兄(あに)", "mon grand frère"], ["家族(かぞく)", "ma famille"], ["田中(たなか)さん", "Tanaka"], ["彼女(かのじょ)", "ma copine"], ["会社(かいしゃ)の人(ひと)", "des collègues"], ["先生(せんせい)", "le prof"]]), a = pick(tag("inv").filter(a => !has(a, "solo"))), T = pick(times(a, t)), neg = coin(.2), p = a.pl.length && coin(.6) ? P[pick(a.pl)] : null;
    return Q(`${T[0]}${w[0]}[と]${coin(.4) ? "一緒(いっしょ)に" : ""}${p ? p[0] + "[で]" : ""}${obj(a)}${V(a, { past, neg, pol })}`, `${T[1]}, ${fr(a, "je", t, neg)}${p ? " " + p[1] : ""} avec ${w[1]}.`, ["to.avec", p && "de.lieu", pt(a), vt(a, pol), T[0].includes("[") && "ni.heure"], pol);
  },
  "to.et"() {
    const pol = coin(), past = coin(.7), t = when(past), S = pick([["買(か)う", 1, "acheter", [["パン", "du pain"], ["牛乳(ぎゅうにゅう)", "du lait"], ["野菜(やさい)", "des légumes"], ["果物(くだもの)", "des fruits"], ["卵(たまご)", "des œufs"], ["お菓子(かし)", "des gâteaux"], ["肉(にく)", "de la viande"]], [P.sup, P.kon]], ["食(た)べる", 2, "manger", [["寿司(すし)", "des sushis"], ["ケーキ", "du gâteau"], ["ラーメン", "des ramens"], ["サラダ", "de la salade"], ["魚(さかな)", "du poisson"]], [P.resto, P.mais]], ["撮(と)る", 1, "prendre en photo", 0], ["勉強(べんきょう)する", 3, "étudier", [["日本語(にほんご)", "le japonais"], ["英語(えいご)", "l'anglais"], ["歴史(れきし)", "l'histoire"], ["数学(すうがく)", "les maths"]], [P.bib, P.fac]]].filter(s => s[3]));
    const [x, y] = S[3].slice().sort(() => Math.random() - .5), p = pick(S[4]), T = pick(TIME[t]), a = { inf: S[2], c: `${x[1]} et ${y[1]}` };
    return Q(`${T[0]}${p[0]}[で]${x[0]}[と]${y[0]}[を]{${verb(S[0], S[1], { past, pol })}|${S[0]}}`, `${T[1]}, ${fr(a, "je", t)} ${p[1]}.`, ["to.et", "de.lieu", "wo.objet", S[1] === 3 ? "verbe.irr" : pol ? "verbe.poli" : "verbe.neutre", T[0].includes("[") && "ni.heure"], pol, { alts: [`${T[0]}${p[0]}で${y[0]}と${x[0]}を${verb(S[0], S[1], { past, pol })}`] });
  },
  "to.kara"() {
    const pol = coin(), past = coin(.6), t = when(past);
    if (coin(.5)) { const a = pick(tag("long").filter(a => a.pl.length)), h = 1 + rnd(7), m = h + 1 + rnd(4), T = TIME[t][0], p = P[pick(a.pl)]; return Q(`${T[0]}、${heure(h)}[から]${heure(m)}[まで]${p[0]}[で]${obj(a)}${V(a, { past, pol })}`, `${T[1]}, ${fr(a, "je", t)} ${p[1]} de ${h} h à ${m} h.`, ["to.kara", "de.lieu", pt(a), vt(a, pol)], pol); }
    if (coin(.6)) { const X = [["家(いえ)", "chez moi"], ["駅(えき)", "la gare"], ["大学(だいがく)", "la fac"], ["会社(かいしゃ)", "le bureau"], ["空港(くうこう)", "l'aéroport"], ["ホテル", "l'hôtel"], ["病院(びょういん)", "l'hôpital"]].sort(() => Math.random() - .5), m = pick([["バス", "en bus"], ["自転車(じてんしゃ)", "à vélo"], ["車(くるま)", "en voiture"], ["タクシー", "en taxi"]]), d = pick(DUREE.slice(5)), [a, b] = X;
      return Q(`${a[0]}[から]${b[0]}[まで]${m[0]}[で]${d[0]}ぐらい{${verb("かかる", 1, { pol })}|かかる}`, `${("de " + a[1]).replace("de le ", "du ")} ${("à " + b[1]).replace("à le ", "au ").replace("à chez", "jusque chez")}, il faut environ ${d[1]} ${m[1]}.`, ["to.kara", "de.moyen", "duree.duree", pol ? "verbe.poli" : "verbe.neutre"], pol); }
    const c = pick([["フランス", "de France"], ["アメリカ", "des États-Unis"], ["中国(ちゅうごく)", "de Chine"], ["韓国(かんこく)", "de Corée"]]), w = pick([["友達(ともだち)", "un ami"], ["先生(せんせい)", "un prof"], ["学生(がくせい)", "un étudiant"]]), T = TIME.past[rnd(3)];
    return Q(`${T[0]}、${c[0]}[から]${w[0]}[が]{${verb("来(く)る", 3, { past: true, pol })}|来(く)る}`, `${T[1]}, ${w[1]} est venu ${c[1]}.`, ["to.kara", "waga.sujet", "verbe.irr"], pol);
  },
  "to.raison"() {
    const pol = coin(), good = coin();
    if (good) { const r = pick([["天気(てんき)がいい", "il fait beau"], ["明日(あした)は休(やす)みだ", "demain c'est congé"], ["今日(きょう)は暇(ひま)だ", "je suis libre aujourd'hui"], ["時間(じかん)がある", "on a le temps"], ["春(はる)になった", "c'est le printemps"]]), a = pick(tag("inv").filter(a => !has(a, "solo") && !has(a, "soir"))), c = ctx(a, { with: false, min: 1 }), k = rnd(3), to = "一緒(いっしょ)に";
      if (k === 0) return Q(`${r[0]}から、${to}${c.J}${pol ? verb(a.v, a.g, { neg: true, pol }) + "か？" : verb(a.v, a.g, { neg: true }) + "？"}`, `${r[1]}, alors ça ${pol ? "vous dirait" : "te dirait"} de ${inf(a, pol ? "vous" : "tu")}${c.F} ensemble ?`, ["to.raison", "volitif.inviter", ...c.tags], pol);
      if (k === 1) return Q(`${r[0]}から、${c.J}{${vol(a.v, a.g, pol)}|${a.v}}`, `${r[1]}, alors ${nous(a)}${c.F} !`, ["to.raison", "volitif.allons", ...c.tags], pol);
      return Q(`${r[0]}から、${c.J}${adjI(rad(a) + "たい", { pol })}`, `${r[1]}, alors je veux ${inf(a)}${c.F}.`, ["to.raison", "tai.tai", ...c.tags], pol); }
    const r = pick([["忙(いそが)しい", "je suis occupé"], ["疲(つか)れている", "je suis fatigué"], ["時間(じかん)がない", "je n'ai pas le temps"], ["お金(かね)がない", "je n'ai pas d'argent"], ["雨(あめ)が降(ふ)っている", "il pleut"], ["頭(あたま)が痛(いた)い", "j'ai mal à la tête"], ["明日(あした)試験(しけん)がある", "j'ai un examen demain"]]), a = pick(tag("inv").filter(a => !has(a, "soir") && !/jap|repos|taxi|cuisine/.test(a.id) && (r[1] !== "il pleut" || has(a, "move") || /parc|mer/.test(a.pl.join())))), W = coin(), c = ctx(a, { with: false, min: r[1] === "il pleut" ? 1 : 0 }), T = r[0].startsWith("明日") ? ["今日(きょう)は", "aujourd'hui, "] : pick([["今日(きょう)は", "aujourd'hui, "], ["今晩(こんばん)は", "ce soir, "]]);
    return W ? Q(`${r[0]}から、${T[0]}${c.J}${adjI(rad(a) + "たい", { neg: true, pol })}`, `${r[1]}, alors ${T[1]}je n'ai pas envie de ${inf(a)}${c.F}.`, ["to.raison", "tai.tai", ...c.tags], pol)
      : Q(`${r[0]}から、${T[0]}${c.J}${V(a, { neg: true, pol })}`, `${r[1]}, alors ${T[1]}${fr(a, "je", "pres", true)}${c.F}.`, ["to.raison", ...c.tags, vt(a, pol)], pol);
  },
  "mo.aussi"() {
    const o = { past: coin(.6), neg: coin(.4), pol: coin() }, w = coin(.6) ? pick(PEOPLE) : null, x = o.neg ? "non plus" : "aussi", t = when(o.past), k = rnd(3);
    if (k === 0) { const [n, m] = two(); return Q(`${n[0]}[も]${da("好(す)き", { pol: o.pol })}が、${m[0]}の方(ほう)[が]${da("好(す)き", { pol: o.pol })}`, `j'aime aussi ${n[1]}, mais je préfère ${m[1]}.`, ["mo.aussi", "comparer.prefere", "waga.gout"], o.pol); }
    const a = pick(common), c = ctx(a, { time: t, min: 1, who: w });
    return Q(`${w ? w[0] : "私(わたし)"}[も]${c.tm}${c.J}${V(a, o)}`, `${c.tf}${w ? fr(a, "il", t, o.neg, { name: `${w[1]} ${x}`, fem: w[2] }) : `moi ${x}, ${fr(a, "je", t, o.neg)}`}${c.F}.`, ["mo.aussi", ...c.tags, vt(a, o.pol)], o.pol);
  },
  "mo.rien"() {
    const past = coin(.7), pol = coin(), k = rnd(3), T = past ? pick(TIME.past.slice(0, 4)) : ["今日(きょう)は", "aujourd'hui"];
    if (k === 0) { const p = pick([P.cl, P.parc, P.bib, P.mais, P.boul, P.gare]), v = coin() ? ["誰(だれ)", "personne", "いる", 2] : ["何(なに)", "rien", "ある", 1]; return Q(`${T[0].replace("は", "")}、${p[0]}[に]${v[0]}[も]{${verb(v[2], v[3], { neg: true, past, pol })}|${v[2]}}`, `${T[1]}, il n'y ${past ? "avait" : "a"} ${v[1]} ${p[1]}.`, ["mo.rien", "iruaru.ilya", "ni.etre"], pol); }
    if (k === 1) { const w = pick([["パーティー", "à la fête"], ["大学(だいがく)", "à la fac"], ["会議(かいぎ)", "à la réunion"], ["授業(じゅぎょう)", "au cours"]]); return Q(`${T[0].replace("は", "")}、誰(だれ)[も]${w[0]}[に]{${verb("来(く)る", 3, { neg: true, past, pol })}|来(く)る}`, `${T[1]}, personne ${past ? "n'est venu" : "ne vient"} ${w[1]}.`, ["mo.rien", "ni.aller", "verbe.irr"], pol, { alts: [`${T[0].replace("は", "")}${w[0]}に誰(だれ)も${verb("来(く)る", 3, { neg: true, past, pol })}`] }); }
    const v = pick([["食(た)べる", 2, "manger", [P.mais, P.resto]], ["飲(の)む", 1, "boire", [P.cafe, P.mais]], ["買(か)う", 1, "acheter", [P.grand, P.sup, P.kyo]], ["する", 3, "faire", [P.mais, P.boul]], ["読(よ)む", 1, "lire", [P.bib]], ["見(み)る", 2, "voir", [P.kyo]]]), p = pick(v[3]);
    return Q(`${T[0]}${p[0]}[で]何(なに)[も]{${verb(v[0], v[1], { neg: true, past, pol })}|${v[0]}}`, `${T[1]}, ${fr({ inf: v[2], c: "" }, "je", past ? "past" : "pres", true).replace(" pas", " rien")} ${p[1]}.`, ["mo.rien", "de.lieu", v[1] === 3 ? "verbe.irr" : pol ? "verbe.poli" : "verbe.neutre"], pol);
  },
  "mo.deux"() {
    const pol = coin(), neg = coin(), k = rnd(3), [x, y] = two();
    if (k === 0) return Q(`${x[0]}[も]${y[0]}[も]${da("好(す)き", { neg, pol })}`, neg ? `je n'aime ni ${x[1]} ni ${y[1]}.` : `j'aime ${x[1]} et ${y[1]}, les deux.`, ["mo.deux", "waga.gout", "desu.conj"], pol, { alts: [`${y[0]}も${x[0]}も${da("好(す)き", { neg, pol })}`] });
    if (k === 1) { const n = pickN(n => !n.L), a = pick(n.a), o = { neg, pol }; return think(`どちら[も]${adj(a, o)}`, `どちらも${adj(a, { neg })}`, neg ? `aucun${n.g === "f" ? "e" : ""} des deux (${pls(n)}) n'est ${a[n.g]}` : `les deux (${pls(n)}) : ${n.g === "f" ? "l'une comme l'autre est" : "l'un comme l'autre est"} ${a[n.g]}`, ["mo.deux", "adj.conj"], pol); }
    const v = pick([["買(か)う", 1, "acheter"], ["食(た)べる", 2, "manger"], ["読(よ)む", 1, "lire"], ["見(み)る", 2, "voir"]]), w = coin() ? pick(MEN) : null;
    return Q(`${w ? w[0] + "は" : ""}昨日(きのう)、どちら[も]{${verb(v[0], v[1], { past: true, neg, pol })}|${v[0]}}`, `hier, ${fr({ inf: v[2], c: "" }, w ? "il" : "je", "past", neg, { name: w && w[1] }).replace(" pas", "")} ${neg ? "aucun des deux" : "les deux"}.`, ["mo.deux", pol ? "verbe.poli" : "verbe.neutre", w && "waga.theme"], pol);
  },
  "no.de"() {
    const pol = coin(), n = pickN(n => !n.L), w = pick(PEOPLE.concat([["私(わたし)", "MOI"]])), o = { past: coin(.3), neg: coin(.35), pol }, a = pick(n.a.filter(a => !/いい/.test(a.jp))), f = w[1] === "MOI" ? `${n.g === "f" && !voy(n.f) ? "ma" : "mon"} ${n.f}` : `${def(n)} ${("de " + w[1]).replace("de le ", "du ")}`;
    if (coin(.35)) { const D = pick([["こ", "ici"], ["そ", "près de toi"], ["あ", "là-bas"]]); return Q(da(`${D[0]}れは${w[0]}の${n.jp}`, { neg: o.neg, pol }), `ça (${D[1]}), ${o.neg ? "ce n'est pas" : "c'est"} ${f}.`, ["no.de", "kosoado.distance", "desu.conj"], pol); }
    if (coin(.3)) { const c = pick([["緑(みどり)", "vert", "verte"], ["ピンク", "rose", "rose"], ["紫(むらさき)", "violet", "violette"]]), m = pick([["シャツ", "chemise", 2], ["かばん", "sac", 1], ["帽子(ぼうし)", "chapeau", 1], ["スカート", "jupe", 2]]), T = pick(TIME.past.slice(0, 4)); return Q(`${T[0]}デパート[で]${c[0]}[の]${m[0]}[を]{${verb("買(か)う", 1, { past: true, pol })}|買(か)う}`, `${T[1]}, j'ai acheté un${m[2] === 2 ? "e" : ""} ${m[1]} ${c[m[2]]} au grand magasin.`, ["no.de", "de.lieu", "wo.objet", pol ? "verbe.poli" : "verbe.neutre"], pol); }
    return think(`${w[0]}[の]${n.jp}は${adj(a, o)}`, `${w[0]}の${n.jp}は${adj(a, { ...o, pol: false })}`, `${etre(f, o)} ${a[n.g]}`, ["no.de", "adj.conj"], pol);
  },
  "no.comb"() {
    const pol = coin(), past = coin(.65), w = pick([["友達(ともだち)", "mon ami"], ["母(はは)", "ma mère"], ["先生(せんせい)", "le prof"], ["田中(たなか)さん", "Tanaka"], ["両親(りょうしん)", "mes parents"]]), deW = ("de " + w[1]).replace("de le ", "du "), k = rnd(4), T = pick(TIME[when(past)]), tt = T[0].includes("[") && "ni.heure", t = when(past);
    if (k === 0) { const [g, v] = pick([[["手紙(てがみ)", "une lettre"], ["書(か)く", 1, "écrire"]], [["プレゼント", "un cadeau"], ["買(か)う", 1, "acheter"]], [["メール", "un mail"], ["書(か)く", 1, "écrire"]], [["お土産(みやげ)", "un souvenir"], ["買(か)う", 1, "acheter"]]]); return Q(`${T[0]}${w[0]}[への]${g[0]}[を]{${verb(v[0], v[1], { past, pol })}|${v[0]}}`, `${T[1]}, ${fr({ inf: v[2], c: g[1] }, "je", t)} pour ${w[1]}.`, ["no.comb", "wo.objet", pol ? "verbe.poli" : "verbe.neutre", tt], pol); }
    if (k === 1) { const g = pick([["手紙(てがみ)", "la lettre"], ["メール", "le mail"]]); return Q(`${T[0]}${w[0]}[からの]${g[0]}[を]{${verb("読(よ)む", 1, { past, pol })}|読(よ)む}`, `${T[1]}, ${fr({ inf: "lire", c: g[1] }, "je", t)} ${deW} (reçu${g[0] === "メール" ? "" : "e"} de sa part).`.replace("mes parents (reçue de sa", "mes parents (reçue de leur").replace("mes parents (reçu de sa", "mes parents (reçu de leur"), ["no.comb", "wo.objet", pol ? "verbe.poli" : "verbe.neutre", tt], pol); }
    if (k === 2) { const v = pick([["日本(にほん)", "au Japon"], ["京都(きょうと)", "à Kyoto"], ["東京(とうきょう)", "à Tokyo"], ["外国(がいこく)", "à l'étranger"]]), x = pick([["生活(せいかつ)", "la vie", "楽しい 大変 便利 忙しい"], ["仕事(しごと)", "le travail", "大変 面白い 難しい 楽しい"], ["旅行(りょこう)", "le voyage", "楽しい 大変 長い 短い"]]), a = ADJ[pick(x[2].split(" "))], o = { past: coin(), neg: coin(.3), pol }; return think(`${v[0]}[での]${x[0]}は${adj(a, o)}`, `${v[0]}での${x[0]}は${adj(a, { ...o, pol: false })}`, `${etre(`${x[1]} ${v[1]}`, o)} ${a[x[1].startsWith("la") ? "f" : "m"].replace("occupée", "bien remplie")}`, ["no.comb", "adj.conj"], pol); }
    const D = pick([["土曜日(どようび)", "samedi"], ["明日(あした)", "demain"], ["金曜日(きんようび)", "vendredi"]]), d = D[0].startsWith("明") ? "" : "[に]", neg = coin(.2);
    return Q(`${D[0]}${d}${w[0]}[との]約束(やくそく)[が]{${verb("ある", 1, { neg, pol })}|ある}`, `${D[1]}, ${neg ? "je n'ai pas de" : "j'ai"} rendez-vous avec ${w[1]}.`, ["no.comb", "iruaru.avoir", d && "ni.heure"], pol);
  },
  /* ── Conjugaison ── */
  "desu.conj"() {
    const o = { past: coin(), neg: coin(.4), pol: coin() }, k = rnd(4), w = pick(PLAIN), n = pick(JOBS);
    if (k === 0) { const p = pick([P.fac, ["高校(こうこう)", "de lycée"], ["病院(びょういん)", "à l'hôpital"]]), j = p[1] === "à l'hôpital" ? pick([JOBS[1], JOBS[4]]) : JOBS[0], X = o.past ? ["去年(きょねん)、", "l'an dernier, "] : ["", ""]; return think(`${X[0]}${w[0]}は${p[0]}[の]${da(j[0], o)}`, `${X[0]}${w[0]}は${p[0]}の${da(j[0], { ...o, pol: false })}`, `${X[1]}${etre(w[1], o)} ${j[1]} ${p[1]}`, ["desu.conj", "no.de", "waga.theme"], o.pol); }
    if (k === 1) { const x = pick([["休(やす)み", "congé"], ["雨(あめ)", "un jour de pluie"], ["祝日(しゅくじつ)", "un jour férié"], ["誕生日(たんじょうび)", "mon anniversaire"]]), T = o.past ? pick([["昨日(きのう)", "hier"], ["一昨日(おととい)", "avant-hier"]]) : ["今日(きょう)", "aujourd'hui"], a = pick(tag("inv").filter(a => !has(a, "solo") && !has(a, "soir"))), c = ctx(a, { min: 1 }), v = V(a, { past: o.past, pol: o.pol, neg: o.neg }), t = o.past ? "past" : "pres"; return Q(`${T[0]}は${da(x[0], { past: o.past, neg: o.neg })}から、${c.J}${v}`, `${T[1]}, ${o.neg ? (o.past ? "ce n'était pas" : "ce n'est pas") : o.past ? "c'était" : "c'est"} ${x[1]}, alors ${fr(a, "je", t, o.neg)}${c.F}.`, ["desu.conj", "to.raison", ...c.tags, vt(a, o.pol)], o.pol); }
    if (k === 2) { const m = pick(JOBS.filter(m => m !== n)); return Q(`${w[0]}は${n[0]}じゃなくて、${da(m[0], { past: o.past, pol: o.pol })}`, `${w[1]} ${o.past ? "n'était" : "n'est"} pas ${n[1]}, mais ${m[1]}.`, ["desu.conj", "adj.et", "waga.theme"], o.pol, { note: "じゃない à la forme て : じゃなくて = « ce n'est pas…, mais… »." }); }
    const [x, y] = pick([["大(おお)きい学校(がっこう)", "une grande école"], ["古(ふる)い病院(びょういん)", "un vieil hôpital"], ["小(ちい)さい図書館(としょかん)", "une petite bibliothèque"], ["静(しず)かな町(まち)", "une ville calme"], ["有名(ゆうめい)なお寺(てら)", "un temple célèbre"], ["広(ひろ)い公園(こうえん)", "un grand parc"], ["きれいなホテル", "un bel hôtel"]]);
    return Q(`前(まえ)は、ここ[は]${da(x, { past: true, neg: o.neg, pol: o.pol })}`, `avant, ici, ${o.neg ? "ce n'était pas" : "c'était"} ${y}.`, ["desu.conj", "adj.nom", "kosoado.distance"], o.pol);
  },
  "verbe.neutre": () => verbal(false),
  "verbe.poli": () => verbal(true),
  "verbe.irr"() {
    const past = coin(.7), pol = coin(), a = pick(list.filter(a => a.g === 3 && !has(a, "x"))), w = has(a, "come") || coin(.35) ? pick(PEOPLE) : null, o = { past, pol, neg: coin(.45), who: w, time: when(past), min: 2 };
    const c = cl(a, o); return Q(c.jp, c.fr + ".", ["verbe.irr", ...c.tags], pol, { alts: c.alts, note: whyVerb(a.v, a.g, o) });
  },
  "adj.conj"() {
    const o = { past: coin(.65), neg: coin(.45), pol: coin() }, n = pickN(), a = pick(n.a);
    if (coin(.55)) { const r = rel(n, { past: true, who: coin(.3) ? pick(PEOPLE) : null }), q = { ...o, past: n.v[0][2] !== "acheter" && !n.L ? o.past : coin(.3) }; return think(`${r.jp}は${adj(a, q)}`, `${r.jp}は${adj(a, { ...q, pol: false })}`, `${etre(r.fr, q)} ${a[n.g]}`, ["adj.conj", ...r.tags], o.pol, { note: whyAdj(a, q), alts: r.alt ? [`${r.alt}は${adj(a, q)}`] : [] }); }
    const [x, y] = [a, pick(n.a.filter(b => !clash(a, b)))], q = { past: o.past, pol: o.pol }; if (!y) return R["adj.conj"]();
    return Q(`あの${n.jp}は${adj(x, q)}が、${adj(y, { ...q, neg: true })}`, `${etre(cet(n) + " (là-bas)", q)} ${x[n.g]}, mais ${etre(n.g === "f" ? "elle" : "il", { ...q, neg: true })} ${y[n.g]}.`, ["adj.conj", "kosoado.distance", "waga.oppose"], o.pol, { note: whyAdj(y, { ...q, neg: true }) });
  },
  "adj.nom"() {
    const n = pickN(), a = pick(n.a.filter(a => !/いい|忙|遠|近/.test(a.jp))), pol = coin(), k = rnd(4), past = coin(.7), t = when(past), T = pick(TIME[t]), tt = T[0].includes("[") && "ni.heure", v = pick(n.v);
    if (k === 0 && !["voir"].includes(v[2])) { const ou = v[3], P2 = v[2] === "aller" || v[2] === "loger" || v[2] === "habiter"; const p = P2 ? (v[2] === "aller" ? "[に/へ]" : "[に]") : "[を]", c = P2 ? (v[2] === "aller" ? "à " : "dans ") + adjN(a, n) : adjN(a, n); return Q(`${T[0]}${adjJ(a, n)}${p}{${verb(v[0], v[1], { past, pol })}|${v[0]}}`, `${T[1]}, ${fr({ inf: v[2], c }, "je", t).replace("à un ", "dans un ").replace("à une ", "dans une ")}.`, ["adj.nom", P2 ? (v[2] === "aller" ? "ni.aller" : "ni.etre") : "wo.objet", pol ? "verbe.poli" : "verbe.neutre", tt], pol); }
    const buy = n.v.some(v => v[2] === "acheter"), sleep = /アパート|ホテル|旅館/.test(n.jp);
    if (k === 1 && (buy || sleep)) { const b = pick(n.a.filter(b => !clash(a, b) && !/いい|忙|遠|近/.test(b.jp))); if (b) { const A1 = BEFORE[kanji(a.jp)], f = BEFORE[kanji(b.jp)] ? (A1 ? `${un(n)} ${w1(a, n)} et ${adjN(b, n, true)}` : `${adjN(b, n)} ${w1(a, n)}`) : A1 ? `${adjN(a, n)} ${w1(b, n)}` : `${adjN(a, n)} et ${w1(b, n)}`;
      return buy ? Q(`${kute(a)}${adjJ(b, n)}[が]${adjI("ほしい", { pol })}`, `je veux ${f}.`, ["adj.nom", "adj.et", "tai.hoshii"], pol) : Q(`${kute(a)}${adjJ(b, n)}[を]{${teiru("探(さが)す", 1, { pol })}|探(さが)す}`, `je cherche ${f}.`, ["adj.nom", "adj.et", "te.iru", "wo.objet"], pol); } }
    if (n.L) { const p = pick([["駅(えき)の近(ちか)く", "près de la gare"], ["この町(まち)", "dans cette ville"], ["家(いえ)の近(ちか)く", "près de chez moi"]].filter(p => n.jp !== "町(まち)" || !/町/.test(p[0]))), neg = coin(.3); return Q(`${p[0]}[に]${adjJ(a, n)}[が]{${verb("ある", 1, { neg, pol })}|ある}`, `il ${neg ? "n'y a pas de" : "y a"} ${neg ? adjN(a, n, true) : adjN(a, n)} ${p[1]}.`, ["adj.nom", "iruaru.ilya", "ni.etre"], pol); }
    const w = pick(PEOPLE), neg = coin(.3); return Q(`それは${w[0]}[の]${da(adjJ(a, n), { neg, pol })}`, `ça (près de toi), ${neg ? "ce n'est pas" : "c'est"} ${def({ ...n, f: adjN(a, n, true) })} ${("de " + w[1]).replace("de le ", "du ")}.`, ["adj.nom", "no.de", "kosoado.distance", "desu.conj"], pol, { alts: [`それは${a.jp}${w[0]}の${n.jp}`] });
  },
  "adj.et"() {
    const n = pickN(), a = pick(n.a), b = pick(n.a.filter(b => !clash(a, b))), o = { past: coin(.4), pol: coin() }; if (!b) return R["adj.et"]();
    if (coin(.5)) { const r = rel(n, { past: true, who: coin(.3) ? pick(PEOPLE) : null }); return think(`${r.jp}は${kute(a)}、${adj(b, o)}`, `${r.jp}は${kute(a)}、${adj(b, { past: o.past })}`, `${etre(r.fr, o)} ${a[n.g]} et ${b[n.g]}`, ["adj.et", ...r.tags], o.pol); }
    const D = pick([["この", "ici"], ["あの", "là-bas"]]); return think(`${D[0]}${n.jp}は${kute(a)}、${adj(b, o)}`, `${D[0]}${n.jp}は${kute(a)}、${adj(b, { past: o.past })}`, `${etre(`${cet(n)} (${D[1]})`, o)} ${a[n.g]} et ${b[n.g]}`, ["adj.et", "kosoado.distance"], o.pol);
  },
  "naru.devenir"() {
    const pol = coin(), k = rnd(7), past = coin(.75), nar = o => `{${verb("なる", 1, { pol, ...o })}|なる}`;
    if (k === 0) { const m = pick([["春(はる)", "le printemps", "暖(あたた)かい", "doux"], ["夏(なつ)", "l'été", "暑(あつ)い", "chaud"], ["秋(あき)", "l'automne", "涼(すず)しい", "frais"], ["冬(ふゆ)", "l'hiver", "寒(さむ)い", "froid"]]), d = pick([["とても", "très "], ["少(すこ)し", "un peu "], ["", ""]]); return Q(`${m[0]}[に]なって、${d[0]}${m[2].slice(0, -1)}く${nar({ past: true })}`, `c'est ${m[1]} maintenant et il fait ${d[1]}${m[3]}. (c'est devenu…)`, ["naru.devenir", "te.suite"], pol); }
    if (k === 1) { const h = pick([["暖(あたた)かい", "doux"], ["暑(あつ)い", "chaud"], ["涼(すず)しい", "frais"], ["寒(さむ)い", "froid"]]), [d, e] = pick([["昨日(きのう)", "hier"], ["先週(せんしゅう)", "la semaine dernière"], ["先月(せんげつ)", "le mois dernier"]]); return Q(`${d}[より]${h[0].slice(0, -1)}く${nar({ past: true })}`, `il fait maintenant plus ${h[1]} que${e === "hier" ? " hier" : " " + e}. (c'est devenu…)`, ["naru.devenir", "comparer.plus"], pol); }
    if (k === 2) { const j = pick(JOBS.filter(j => j[1] !== "étudiant")), w = coin() ? pick(PLAIN) : null, y = pick([["去年(きょねん)", "l'an dernier"], ["今年(ことし)", "cette année"]]); return w ? Q(`${w[0]}は${y[0]}、${j[0]}[に]${nar({ past: true })}`, `${y[1]}, ${w[1]} est devenu ${j[1]}.`, ["naru.devenir", "waga.theme", pol ? "verbe.poli" : "verbe.neutre"], pol, { w, j }) : Q(`いつか日本(にほん)[で]${j[0]}[に]${adjI("なりたい", { pol })}`, `un jour, je veux devenir ${j[1]} au Japon.`, ["naru.devenir", "tai.tai", "de.lieu"], pol); }
    if (k === 3) { const n = pickN(n => n.L), a = pick(n.a.filter(a => /きれい|便利|にぎやか|静か|有名|大きい|新しい|明るい|安い|高い|不便|安全/.test(kanji(a.jp)) || a.jp === "きれい")); if (!a) return R["naru.devenir"](); const neg = !past && coin(.2), e = n.g === "f" ? "e" : ""; return think(`この${n.jp}は前(まえ)[より]${ku(a)}${nar({ past, neg })}`, `この${n.jp}は前(まえ)より${ku(a)}${verb("なる", 1, { past, neg })}`, `${cet(n)} ${past ? "est devenu" + e : neg ? "ne va pas devenir" : "va devenir"} ${/安/.test(a.jp) ? `moins ${n.g === "f" ? "chère" : "cher"}` : "plus " + a[n.g]} qu'avant`, ["naru.devenir", "comparer.plus", "kosoado.distance"], pol); }
    if (k === 4) { const s = pick([["日本語(にほんご)", "en japonais"], ["料理(りょうり)", "en cuisine"], ["テニス", "au tennis"], ["運転(うんてん)", "en conduite"]]), w = coin() ? pick(PEOPLE) : null; return w ? Q(`${w[0]}は${s[0]}[が]上手(じょうず)[に]${nar({ past: true })}`, `${w[1]} est devenu${w[2] ? "e bonne" : " bon"} ${s[1]}.`, ["naru.devenir", "waga.gout", "waga.theme"], pol) : Q(`もっと${s[0]}[が]上手(じょうず)[に]${adjI("なりたい", { pol })}から、毎日(まいにち)練習(れんしゅう)${pol ? "しています" : "している"}`, `je veux devenir meilleur ${s[1]}, alors je m'entraîne tous les jours.`, ["naru.devenir", "tai.tai", "to.raison", "te.iru"], pol); }
    if (k === 5) { const [x, y] = pick([["薬(くすり)[を]飲(の)んで、早(はや)く元気(げんき)", "prenez votre médicament et remettez-vous vite"], ["ゆっくり休(やす)んで、早(はや)く元気(げんき)", "reposez-vous bien et remettez-vous vite"], ["たくさん練習(れんしゅう)して、もっと上手(じょうず)", "entraînez-vous beaucoup et devenez encore meilleur"], ["たくさん勉強(べんきょう)して、いい医者(いしゃ)", "étudiez beaucoup et devenez un bon médecin"], ["もう夜(よる)だから、静(しず)か", "il fait nuit maintenant, alors calmez-vous"]]); return Q(`${x}[に]なってください`, `${y}, s'il vous plaît.`, ["naru.devenir", "te.kudasai", x.includes("から") ? "to.raison" : "te.suite"], true); }
    const h = 5 + rnd(6), a = pick([A.dehors, A.sortir, A.rentrer, A.coucher]); return Q(`${heure(h)}[に]なったから、${obj(a)}{${vol(a.v, a.g, pol)}|${a.v}}`, `il est ${h} h, alors ${nous(a)} !`, ["naru.devenir", "to.raison", "volitif.allons", pt(a)], pol);
  },
  "naru.rendre"() {
    const pol = coin(), k = rnd(4), past = coin(.65), su = `{${verb("する", 3, { past, pol })}|する}`, t = when(past), T = TIME[t][0];
    if (k === 0) { const x = pick([["もう少(すこ)し", "安(やす)い", "baissez encore un peu le prix"], ["ちょっと", "静(しず)か", "faites un peu moins de bruit"], ["髪(かみ)[を]", "短(みじか)い", "coupez-moi les cheveux court"], ["部屋(へや)[を]", "明(あか)るい", "mettez plus de lumière dans la pièce"], ["部屋(へや)[を]", "暖(あたた)かい", "réchauffez la pièce"], ["音(おと)[を]", "小(ちい)さい", "baissez le son"], ["字(じ)[を]もう少(すこ)し", "大(おお)きい", "écrivez un peu plus gros"], ["スープ[を]", "辛(から)い", "faites la soupe bien épicée"]]), a = { jp: x[1], k: /い$/.test(x[1]) ? "i" : "na" }; return Q(`すみません、${x[0]}${ku(a)}してください`, `excusez-moi, ${x[2]}, s'il vous plaît.`, ["naru.rendre", "te.kudasai", x[0].includes("[を]") && "wo.objet"], true); }
    if (k === 1) { const w = pick(MEN), [f, g] = FOODS.slice().sort(() => Math.random() - .5); return Q(`私(わたし)[は]${f[0]}[に]{${verb("する", 3, { pol })}|する}が、${w[0]}[は]何(なに)[に]${pol ? "しますか" : "する"}？`, `moi, je prends ${f[1]}, et ${w[1]}, il prend quoi ?`, ["naru.rendre", "waga.oppose", "question.mots"], pol); }
    if (k === 2) { const x = pick([["部屋(へや)", "la chambre", "きれい", "j'ai fait le ménage et la chambre est propre"], ["部屋(へや)", "la chambre", "暖(あたた)かい"], ["スープ", "la soupe", "辛(から)い"], ["部屋(へや)", "la pièce", "明(あか)るい"]]), a = { jp: x[2], k: x[2] === "きれい" ? "na" : "i" }, R2 = pick([["友達(ともだち)が来(く)る", past ? "un ami venait" : "un ami vient"], ["母(はは)が来(く)る", past ? "ma mère venait" : "ma mère vient"]]), fx = { "きれい": "propre", "暖(あたた)かい": "bien chaude", "辛(から)い": "bien épicée", "明(あか)るい": "plus lumineuse" }[x[2]]; return Q(`${R2[0]}から、${x[0]}[を]${ku(a)}${su}`, `comme ${R2[1]}, ${past ? "j'ai rendu" : "je vais rendre"} ${x[1]} ${fx}.`, ["naru.rendre", "to.raison", "wo.objet"], pol); }
    const h = pick([["お腹(なか)[が]空(す)いた", "j'ai faim"], ["喉(のど)[が]渇(かわ)いた", "j'ai soif"]]), D = h[1] === "j'ai soif" ? pick(FOODS.filter(f => /茶|コーヒー|ビール/.test(f[0]))) : pick(FOODS.filter(f => !/茶|コーヒー|ビール/.test(f[0]))); return Q(`${h[0]}から、${D[0]}[に]${pol ? "します" : "する"}`, `${h[1]}, alors je vais prendre ${D[1]}.`, ["naru.rendre", "commander.faim", "to.raison"], pol);
  },
  "naru.adv"() {
    let neg = coin(.25); const past = coin(.6), pol = coin(), t = when(past), w = coin(.4) ? pick(PEOPLE) : null, M = (v, g, i, n = "", p = "", c = "") => ({ n, p, v, g, inf: i, c, tags: [] });
    const x = pick([["早(はや)い", A.lever, "tôt"], ["速(はや)い", A.courir, "vite"], ["静(しず)か", M("話(はな)す", 1, "parler"), "doucement"], ["きれい", A.kanaecr, "proprement"], ["遅(おそ)い", A.rentrer, "tard"], ["早(はや)い", A.arrboul, "tôt"], ["簡単(かんたん)", M("説明(せつめい)する", 3, "expliquer"), "simplement"], ["楽(たの)しい", A.jouer, "dans la bonne humeur"], ["いい", M("寝(ね)る", 2, "dormir"), "bien"], ["小(ちい)さい", M("切(き)る", 1, "couper", "野菜(やさい)", "を", "les légumes"), "en petits morceaux"], ["短(みじか)い", M("切(き)る", 1, "couper", "紙(かみ)", "を", "le papier"), "court"]]); if (x[1] === A.jouer) neg = false; const a = x[1], ad = ku({ jp: x[0], k: /静|きれい|簡単/.test(x[0]) ? "na" : "i" }), T = pick(TIME[t].slice(0, 2));
    return Q(`${w ? w[0] + "は" : ""}${T[0]}、${obj(a)}${ad}${V(a, { past, neg, pol })}`, `${T[1]}, ${fr(a, w ? "il" : "je", t, neg, { name: w && w[1], fem: w && w[2] })} ${x[2]}.`.replace(/(dormir?) bien/, "bien $1"), ["naru.adv", pt(a), vt(a, pol), w && "waga.theme"], pol, { alts: [`${w ? w[0] + "は" : ""}${T[0]}${ad}${obj(a)}${verb(a.v, a.g, { past, neg, pol })}`] });
  },
  /* ── Forme て ── */
  "te.suite"() {
    const r = pick(["lever douche petitdej sortir", "lever visage petitdej dents sortir", "rentrer bain diner tele coucher", "rentrer cuisine vaiss coucher", "voirami film sushi rentrer", "akyo photo souv rentrer", "livre devoirs coucher", "afac jap rentrer", "sortboul biere rentrer", "abank argent vet rentrer", "aosa ramen jouer", "menage lessive repos", "amer nager photo", "desc marche aboul"]).split(" ").map(x => A[x]);
    const n = Math.min(r.length, 2 + rnd(2)), i = rnd(r.length - n + 1), l = r.slice(i, i + n), past = coin(.7), pol = coin(), t = when(past), T = pick(TIME[t].slice(0, 1).concat(past ? [["一昨日(おととい)", "avant-hier"]] : [["明後日(あさって)", "après-demain"]])), last = l.at(-1);
    const parts = l.map((a, j) => fr(a, "je", t)), z = parts.pop();
    return Q(T[0] + "、" + l.map((a, j) => obj(a) + (j < n - 1 ? `{${TE(a)}|${a.v}}、` : V(a, { past, pol }))).join(""), `${T[1]}, ${parts.join(", ")} et ${z}.`, ["te.suite", ...l.map(pt), vt(last, pol)], pol);
  },
  "te.kudasai"() {
    const k = rnd(3), S = "s'il vous plaît";
    if (k === 0) { const x = pick([["次(つぎ)の駅(えき)", "à la prochaine gare", A.desc], ["新宿(しんじゅく)", "à Shinjuku", A.desc], ["次(つぎ)", "au prochain arrêt", A.descbus]]), y = pick([A.taxi, A.train]), b = x[2] === A.desc ? ["バス[に]乗(の)ってください", "prenez le bus"] : ["電車(でんしゃ)[に]乗(の)ってください", "prenez le train"]; return Q(`${x[0]}[で]${obj(x[2])}{${TE(x[2])}|${x[2].v}}、${b[0]}`, `descendez ${x[2].c} ${x[1]} et ${b[1]}, ${S}.`, ["te.kudasai", "te.suite", "wo.trajet", "ni.qui"], true); }
    if (k === 1) { const a = pick([...tag("ask").filter(a => a.id !== "asseoir"), A.vaiss, A.billet]), r = { fen: ["暑(あつ)いです", "il fait chaud"], porte: ["寒(さむ)いです", "il fait froid"], clim: ["暑(あつ)いです", "il fait chaud"], lum: ["もう寝(ね)ます", "je me couche"], bag: ["重(おも)いです", "c'est lourd"], plan: ["道(みち)が分(わ)かりません", "je ne connais pas le chemin"], rideaux: ["もう暗(くら)いです", "il fait déjà nuit"], chauff: ["寒(さむ)いです", "il fait froid"], froid: ["寒(さむ)いです", "il fait froid"], copie: ["会議(かいぎ)が始(はじ)まります", "la réunion commence"] }[a.id]; if (r) return Q(`${r[0]}から、${obj(a)}{${TE(a)}|${a.v}}ください`, `${r[1]}, alors ${F[a.inf][3]} ${comp(a)}, ${S}.`, ["te.kudasai", "to.raison", pt(a)], true); return Q(`すみません、私(わたし)[と]一緒(いっしょ)に${obj(a)}{${TE(a)}|${a.v}}ください`, `excusez-moi, ${F[a.inf][3]} ${comp(a)} avec moi, ${S}.`, ["te.kudasai", "to.avec", pt(a)], true); }
    const x = pick([["もう一度(いちど)ゆっくり", "言(い)う", 1, "redites-le lentement encore une fois", "naru.adv"], ["ここ[に]名前(なまえ)[を]カタカナ[で]", "書(か)く", 1, "écrivez votre nom ici en katakanas", "de.moyen"], ["日本語(にほんご)[で]ゆっくり", "話(はな)す", 1, "parlez lentement en japonais", "de.moyen"], ["駅(えき)の前(まえ)[で]10分(じゅっぷん)ぐらい", "待(ま)つ", 1, "attendez environ 10 minutes devant la gare", "duree.duree"], ["この漢字(かんじ)[の]読(よ)み方(かた)[を]", "教(おし)える", 2, "apprenez-moi la lecture de ce kanji", "no.de"], ["9時(くじ)[に]ここ[に/へ]", "来(く)る", 3, "venez ici à 9 h", "ni.heure"], ["京都(きょうと)[で]撮(と)った写真(しゃしん)[を]", "見(み)せる", 2, "montrez-moi les photos que vous avez prises à Kyoto", "relative.que"], ["この道(みち)[を]まっすぐ", "行(い)く", 1, "allez tout droit dans cette rue", "wo.trajet"], ["あの橋(はし)[を]", "渡(わた)る", 1, "traversez ce pont là-bas", "wo.trajet"], ["分(わ)からない言葉(ことば)[を]", "調(しら)べる", 2, "cherchez les mots que vous ne comprenez pas", "relative.que"], ["明日(あした)8時(はちじ)[まで]に", "電話(でんわ)する", 3, "appelez avant 8 h demain", "to.kara"]]);
    return Q(`${x[0]}{${te(x[1], x[2])}|${x[1]}}ください`, `${x[3]}, ${S}.`, ["te.kudasai", x[4], x[0].includes("[を]") && x[4] !== "wo.trajet" && "wo.objet", /ここ|この|あの/.test(x[0]) && "kosoado.distance"], true);
  },
  "te.iru"() {
    const k = rnd(4), o = { past: coin(.35), neg: coin(.2), pol: coin() }, ti = (v, g, q = o) => `{${teiru(v, g, q)}|${v}}`;
    if (k === 0) { const W = pick([["眼鏡(めがね)[を]", "かける", 2, "porte des lunettes"], ["赤(あか)い帽子(ぼうし)[を]", "かぶる", 1, "porte un chapeau rouge"], ["黒(くろ)いコート[を]", "着(き)る", 2, "porte un manteau noir"], ["白(しろ)い靴(くつ)[を]", "はく", 1, "porte des chaussures blanches"]]), w = pick(PEOPLE), v = pick([W]); return coin() ? Q(`${W[0]}${te(W[1], W[2])}いる人(ひと)は、${w[0]}${pol2(o.pol)}`, `la personne qui ${W[3]}, c'est ${w[1]}.`, ["te.iru", "relative.qui", "desu.conj", /い/.test(W[0]) && "adj.nom"], o.pol) : Q(`${w[0]}は今日(きょう)、${W[0]}${ti(W[1], W[2], { pol: o.pol })}`, `aujourd'hui, ${w[1]} ${W[3]}.`, ["te.iru", "waga.theme", "wo.objet", /い/.test(W[0]) && "adj.nom"], o.pol); }
    if (k === 1) { const a = pick(tag("dur")), d = pick(LONG), w = coin() ? pick(PEOPLE) : null, p = a.id === "trav" ? P[pick(a.pl)] : null; return Q(`${w ? w[0] + "は" : ""}${p ? p[0] + "[で]" : ""}${obj(a)}${d[0]}${ti(a.v, a.g, { pol: o.pol })}`, `${fr(a, w ? "il" : "je", "pres", false, { name: w && w[1] })}${p ? " " + p[1] : ""} depuis ${d[1]}.`, ["te.iru", "duree.depuis", pt(a), p && "de.lieu", w && "waga.theme"], o.pol); }
    if (k === 2) { const a = pick(tag("prog").filter(a => has(a, "que") || !a.gd)), w = coin() ? pick(PEOPLE) : null, v = pick([["まだ", "pas encore"]]), T = pick([["今日(きょう)は", "aujourd'hui"]]); if (a.o && F[a.inf]) return Q(`${w ? w[0] + "は" : ""}まだ${ctx(a, { min: 0, with: false, place: false }).J}{${teiru(a.v, a.g, { neg: true, pol: o.pol })}|${a.v}}`, `${fr(a, w ? "il" : "je", "past", true, { name: w && w[1] }).replace(" pas", " pas encore")}.`, ["te.iru", pt(a), w && "waga.theme"].concat(w ? [] : ["verbe.neutre"]), o.pol, { note: "« Pas encore fait » = まだ + ていない (jamais まだ + passé)." }); }
    const a = pick(tag("prog")), w = coin() ? pick(PEOPLE) : null, c = ctx(a, { min: 1, who: w }), T = o.past ? pick([["昨日(きのう)の夜(よる)", "hier soir, "], ["8時(はちじ)ごろ", "vers 8 h, "]].filter(T => !has(a, "soir") || T[1] !== "x")) : ["今(いま)", "en ce moment, "], s = w ? w[1] : "je", b = w ? (o.neg ? (o.past ? "n'était pas" : "n'est pas") : o.past ? "était" : "est") : o.neg ? (o.past ? "n'étais pas" : "ne suis pas") : o.past ? "étais" : "suis";
    return Q(`${w ? w[0] + "は" : ""}${T[0]}、${c.J}${ti(a.v, a.g)}`, `${T[1]}${s} ${b} en train de ${inf(a, w ? "il" : "je")}${c.F}.`, ["te.iru", ...c.tags, T[0].includes("ごろ") && "duree.moment", w && "waga.theme"], o.pol);
  },
  "te.moii"() {
    const pol = coin(), q = coin(.65), a = pick(tag("may")), r = { fen: ["暑(あつ)い", "il fait chaud"], porte: ["寒(さむ)い", "il fait froid"], clim: ["暑(あつ)い", "il fait chaud"], lum: ["もう寝(ね)る", "je vais dormir"], rentrer: ["頭(あたま)が痛(いた)い", "j'ai mal à la tête"], repos: ["疲(つか)れた", "je suis fatigué"], cafe: ["喉(のど)が渇(かわ)いた", "j'ai soif"], the: ["喉(のど)が渇(かわ)いた", "j'ai soif"], gat2: ["お腹(なか)が空(す)いた", "j'ai faim"], dormir: ["疲(つか)れた", "je suis fatigué"], raisin: ["お腹(なか)が空(す)いた", "j'ai faim"], rideaux: ["もう暗(くら)い", "il fait déjà nuit"], chauff: ["寒(さむ)い", "il fait froid"], froid: ["寒(さむ)い", "il fait froid"] }[a.id], end = (pol ? "です" : "") + (q ? (pol ? "か？" : "？") : "よ"), v = `{${TE(a)}|${a.v}}もいい`;
    if (r && q) return Q(`${r[0]}から、${obj(a)}${v}${end}`, `${r[1]}, je peux ${inf(a)} ?`, ["te.moii", "to.raison", "question.forme", pt(a)], pol);
    const here = !/ここ|部屋/.test(a.n) && a.pl.length, w = !has(a, "solo") && !/ここ|部屋|窓|ドア|電気|エアコン|カーテン|暖房|冷房/.test(a.n) && coin() ? pick([["友達(ともだち)[と]", "avec un ami", "to.avec"], ["一人(ひとり)[で]", "tout seul", "de.nb"]]) : null;
    return Q(`${here ? "ここ[で]" : ""}${w ? w[0] : ""}${obj(a)}${v}${end}`, `${q ? "je peux" : pol ? "vous pouvez" : "tu peux"} ${inf(a, q ? "je" : pol ? "vous" : "tu")}${here ? " ici" : ""}${w ? " " + w[1] : ""}${q ? " ?" : "."}`, ["te.moii", here && "de.lieu", here && "kosoado.distance", w && w[2], pt(a), q && "question.forme"], pol, { alts: q ? [] : [`${here ? "ここで" : ""}${w ? w[0] : ""}${obj(a)}${TE(a)}もいい${pol ? "です" : ""}`] });
  },
  "naide.demande"() {
    const a = pick(tag("ban")), r = { photo: ["ここはお寺(てら)です", "c'est un temple ici"], nager: ["この川(かわ)は危(あぶ)ないです", "cette rivière est dangereuse"], fen: ["寒(さむ)いです", "il fait froid"], porte: ["暑(あつ)いです", "il fait chaud"], lum: ["本(ほん)を読(よ)んでいます", "je suis en train de lire"], fumer: ["子供(こども)がいます", "il y a des enfants"], toucher: ["とても古(ふる)いです", "elles sont très anciennes"], entrer: ["今(いま)着替(きが)えています", "je suis en train de me changer"], asseoir: ["友達(ともだち)が来(き)ます", "un ami arrive"], garer: ["ここは駅(えき)の入(い)り口(ぐち)です", "c'est l'entrée de la gare ici"], rue: ["車(くるま)が多(おお)いです", "il y a beaucoup de voitures"],
      couloir: ["廊下(ろうか)は滑(すべ)ります", "le couloir glisse"], rideaux: ["外(そと)を見(み)ています", "je regarde dehors"], froid: ["暑(あつ)いです", "il fait chaud"], reveil: ["まだ早(はや)いです", "il est encore tôt"], ballon: ["ここは危(あぶ)ないです", "c'est dangereux ici"], bruit: ["赤(あか)ちゃんが寝(ね)ています", "le bébé dort"] }[a.id];
    const nv = `{${verb(a.v, a.g, { neg: true })}|${a.v}}で`, f = `ne ${(F[a.inf][3] === undefined ? "" : (a.inf.startsWith("se ") ? "vous " : "") + F[a.inf][3])} pas ${a.o ? comp(a, !/^(la|le|les) /.test(a.o)) : a.c}`.trim();
    return Q(`${r[0]}から、${obj(a)}${nv}ください`, `${r[1]}, alors ${f}, s'il vous plaît.`, ["naide.demande", "to.raison", pt(a)], true, { alts: [`${r[0].replace(/です$/, "")}から、${obj(a)}${verb(a.v, a.g, { neg: true })}でください`] });
  },
  "naide.sans"() {
    const [x, y] = pick(["petitdej afac", "petitdej sortir", "douche coucher", "devoirs coucher", "bain coucher", "dormir trav", "dormir afac", "devoirs jouer", "diner coucher", "sushi rentrer", "souv rentrer", "dents coucher", "visage sortir", "menage dehors", "lum sortir", "porte sortir", "petitdej aboul", "repos trav", "exer coucher", "jap exam"].map(l => l.split(" ").map(i => A[i]))), past = coin(.75), pol = coin(), T = TIME[when(past)][0], w = coin(.35) ? pick(PEOPLE) : null, t = when(past);
    return Q(`${w ? w[0] + "は" : ""}${T[0]}、${obj(x)}{${verb(x.v, x.g, { neg: true })}|${x.v}}で${obj(y)}${V(y, { past, pol })}`, `${T[1]}, ${fr(y, w ? "il" : "je", t, false, { name: w && w[1], fem: w && w[2] })} sans ${its(inf({ ...x, o: x.o && negObj(x.o) }, w ? "il" : "je").replace(/ mes? /, " "), w)}.`.replace("laver visage", w ? "se laver le visage" : "me laver le visage").replace("brosser dents", w ? "se brosser les dents" : "me brosser les dents"), ["naide.sans", pt(x), pt(y), vt(y, pol), w && "waga.theme"], pol);
  },
  "motte.objet": () => motte(false), "motte.vivant": () => motte(true),
  /* ── Tournures ── */
  "tai.tai"() {
    const o = { past: coin(.35), neg: coin(.3), pol: coin() }, a = pick(tag("inv", "like").filter(a => !has(a, "x"))), k = rnd(5), veux = o.neg ? (o.past ? "je ne voulais pas" : "je ne veux pas") : o.past ? "je voulais" : "je veux", c = ctx(a, { time: o.past ? "past" : "fut", min: 1 }), t = rad(a) + "たい", ga = s => [s, s.replace("[を]", "[が]")];
    if (k === 0) { const q = pick([["何(なに)[が]", "食(た)べる", 2, "qu'est-ce que X manger", "tai.tai"], ["何(なに)[が]", "飲(の)む", 1, "qu'est-ce que X boire"], ["どこ[に/へ]", "行(い)く", 1, "où est-ce que X aller"], ["誰(だれ)[に]", "会(あ)う", 1, "qui est-ce que X voir"], ["日本(にほん)[で]何(なに)[を]", "する", 3, "qu'est-ce que X faire au Japon"], ["どんな仕事(しごと)[を]", "する", 3, "quel genre de travail X faire"], ["どんな所(ところ)[に]", "住(す)む", 1, "dans quel genre d'endroit X habiter"]]), T = pick([["", ""], ["今度(こんど)の休(やす)みに", " aux prochaines vacances"]].slice(0, /所|仕事|日本/.test(q[0]) ? 1 : 2)), inv = /仕事|所/.test(q[0]); return Q(`${T[0]}${q[0]}${base(q[1], q[2], "i")}たい${o.pol ? "ですか" : ""}？`, `${q[3].replace("X", inv ? (o.pol ? "voulez-vous" : "veux-tu") : o.pol ? "vous voulez" : "tu veux")}${T[1]} ?`, ["tai.tai", "question.mots"], o.pol, { alts: [`${T[0]}${q[0].replace("[が]", "を")}${base(q[1], q[2], "i")}たい${o.pol ? "ですか" : ""}`] }); }
    if (k === 1) { const w = pick(PEOPLE); return Q(`${w[0]}は${c.tm.replace(/^(昨日|先|一昨日)/, "$1")}${c.J}{${t}|${a.v}}[と]言(い)って${o.pol ? "いました" : "いた"}`, `${w[1]} a dit qu'${w[2] ? "elle" : "il"} voulait ${its(inf(a, "il") + c.F, w)}${c.T ? " " + c.T[1] : ""}.`, ["tai.tai", "citer.iu", ...c.tags], o.pol, { note: "L'envie de quelqu'un d'autre : on la rapporte (と言っていた)." }); }
    if (k === 2) { const n = pick(["今(いま)", "いつか", "来年(らいねん)"].map((j, i) => [j, ["maintenant", "un jour", "l'an prochain"][i]])); return Q(`${n[0]}、${c.J}${t}[と]思(おも)って${o.pol ? "います" : "いる"}`, `${n[1]}, j'aimerais ${inf(a)}${c.F}. (je pense que je voudrais…)`, ["tai.tai", "citer.omou", "te.iru", ...c.tags.filter(t => t !== "ni.heure")], o.pol); }
    const [x, y] = ga(c.J); return Q(`${c.tm}${x}${adjI(t, o)}`, `${c.tf}${veux} ${inf(a)}${c.F}.`, ["tai.tai", ...c.tags], o.pol, { alts: [`${c.tm}${y}${adjI(t, o)}`, `${c.tm}${x.replace("[を]", "は")}${adjI(t, o)}`] });
  },
  "tai.nom"() {
    const pol = coin(), k = rnd(3), [v, g, i, n, f] = pick([["食(た)べる", 2, "manger", "物(もの)", "chose"], ["行(い)く", 1, "aller", "所(ところ)", "endroit"], ["買(か)う", 1, "acheter", "物(もの)", "chose"], ["見(み)る", 2, "voir", "映画(えいが)", "film"], ["読(よ)む", 1, "lire", "本(ほん)", "livre"], ["会(あ)う", 1, "voir", "人(ひと)", "personne"], ["する", 3, "faire", "こと", "chose"], ["習(なら)う", 1, "apprendre", "こと", "chose"]]), N = `{${base(v, g, "i")}たい|${v}}${n}`, ou = f === "endroit" ? "où" : "que";
    if (k === 0) { const p = pick([["日本(にほん)", "au Japon"], ["この町(まち)", "dans cette ville"], ["東京(とうきょう)", "à Tokyo"]]), neg = coin(.25), e = verb(f === "personne" ? "いる" : "ある", f === "personne" ? 2 : 1, { pol, neg }); return Q(`${p[0]}[に]${N}[が]${neg ? "" : "たくさん"}${e}`, `il ${neg ? "n'y a pas de" : "y a beaucoup de"} ${f}s ${ou} je veux ${i} ${p[1]}.`, ["tai.nom", "iruaru.ilya", "ni.etre", /この/.test(p[0]) && "kosoado.distance"], pol); }
    if (k === 1 && !/ho|per/.test(f)) { const T = pick(["前(まえ)から", "子供(こども)の時(とき)から"].map((j, i) => [j, ["depuis longtemps", "depuis l'enfance"][i]])); return Q(`ここは${T[0]}ずっと${N}${pol2(pol)}`.replace(/^ここは/, f === "endroit" ? "ここは" : "これは"), `${f === "endroit" ? "ici, c'est l'endroit" : `ça, c'est ${f === "film" ? "le film" : "le livre"}`} ${ou} je veux ${i} ${T[1]}.`, ["tai.nom", "kosoado.distance", "desu.conj", "to.kara"], pol); }
    return Q(`今(いま)一番(いちばん){${base(v, g, "i")}たい|${v}}${n}は何(なん)${pol ? "ですか" : ""}？`.replace(/人\(ひと\)は何\(なん\)/, "人(ひと)は誰(だれ)").replace(/所\(ところ\)は何\(なん\)/, "所(ところ)はどこ"), f === "endroit" ? `quel est l'endroit où ${pol ? "vous voulez" : "tu veux"} le plus aller maintenant ?` : f === "personne" ? `qui est la personne que ${pol ? "vous voulez" : "tu veux"} le plus voir maintenant ?` : `qu${f === "chose" ? "elle est la chose" : f === "film" ? "el est le film" : "el est le livre"} que ${pol ? "vous voulez" : "tu veux"} le plus ${i} maintenant ?`, ["tai.nom", "comparer.ichiban", "question.mots"], pol);
  },
  "tai.hoshii"() {
    const o = { past: coin(.3), neg: coin(.25), pol: coin() }, veux = o.neg ? (o.past ? "je ne voulais pas" : "je ne veux pas") : o.past ? "je voulais" : "je veux", n = pickN(n => /車|かばん|時計|パソコン|自転車|辞書|傘|帽子|アパート/.test(n.jp)), a = pick(n.a.filter(a => !/古|遠|近|暗|狭|高/.test(a.jp))), k = rnd(3);
    if (k === 0) return Q(`お金(かね)[が]ないから、${adjJ(a, n)}[は]${adjI("ほしい", { neg: true, pol: o.pol })}`.replace("ないから、", "ないが、").replace(/\[は\].*$/, `[が]${adjI("ほしい", { pol: o.pol })}`), `je n'ai pas d'argent, mais je veux ${adjN(a, n)}.`, ["tai.hoshii", "adj.nom", "iruaru.avoir"], o.pol);
    if (k === 1) { const x = pick([["時間(じかん)", "de temps"], ["お金(かね)", "d'argent"], ["休(やす)み", "de vacances"], ["友達(ともだち)", "d'amis"]]), r = pick([["日本語(にほんご)[を]勉強(べんきょう)したい", "je veux étudier le japonais"], ["日本(にほん)[を]旅行(りょこう)したい", "je veux voyager au Japon"], ["もっと遊(あそ)びたい", "je veux m'amuser davantage"]]); return Q(`${r[0]}から、もっと${x[0]}[が]${adjI("ほしい", { pol: o.pol })}`, `${r[1]}, alors je veux plus ${x[1]}.`, ["tai.hoshii", "to.raison", "tai.tai"], o.pol); }
    const T = o.past ? pick([["去年(きょねん)", "l'an dernier, "], ["子供(こども)の時(とき)", "enfant, "]]) : pick([["今(いま)", "en ce moment, "], ["誕生日(たんじょうび)[に]", "pour mon anniversaire, "]]);
    return Q(`${T[0]}、${adjJ(a, n)}[が]${adjI("ほしい", o)}`.replace("]、", "]"), `${T[1]}${veux} ${o.neg ? negObj(adjN(a, n)) : adjN(a, n)}.`, ["tai.hoshii", "adj.nom", T[0].includes("[") && "ni.heure"], o.pol);
  },
  "volitif.allons"() {
    const pol = coin(), a = pick(tag("inv").filter(a => !has(a, "solo"))), c = ctx(a, { time: coin(.7) ? "fut" : null, with: false, min: 1 }), to = coin(.5), k = rnd(3), v = `{${vol(a.v, a.g, pol)}|${a.v}}`;
    if (k === 0) { const b = pick([A.voirami, A.dehors, A.amer, A.acine].filter(b => b !== a && b.v !== a.v)), s = pick([["仕事(しごと)が終(お)わって", "le travail fini"], ["早(はや)く起(お)きて", "levons-nous tôt et"], ["お弁当(べんとう)[を]作(つく)って", "préparons un bento et"]]); return Q(`${c.tm ? c.tm + "、" : ""}${s[0]}、${c.J}${v}`.replace("]、", "]"), `${c.tf}${s[1]}${s[1].endsWith("fini") ? "," : ""} ${nous(a)}${c.F} !`, ["volitif.allons", "te.suite", ...c.tags, s[0].startsWith("早") && "naru.adv", s[0].startsWith("お弁") && "wo.objet"], pol); }
    return Q(`${c.tm}${to ? "一緒(いっしょ)に" : ""}${c.J}${v}`, `${c.tf}${nous(a)}${c.F}${to ? " ensemble" : ""} !`, ["volitif.allons", ...c.tags], pol, { note: whyVol(a, pol) });
  },
  "volitif.inviter"() {
    const pol = coin(), a = pick(tag("inv").filter(a => !has(a, "solo"))), c = ctx(a, { time: "fut", with: false, min: 1 }), to = coin(.6), go = has(a, "go") && coin(.4), W = pol ? "vous" : "tu", v = go ? `${rad(a)}[に]${verb("行(い)く", 1, { neg: true, pol })}` : `{${verb(a.v, a.g, { neg: true, pol })}|${a.v}}`, what = go ? "aller " + inf(a, W) : inf(a, W);
    return Q(`${c.tm}${to ? "一緒(いっしょ)に" : ""}${c.J}${v}${pol ? "か？" : "？"}`.replace("[で]" + obj(a) + rad(a), "[に/へ]" + obj(a) + rad(a)), `${c.tf}ça ${pol ? "vous dirait" : "te dirait"} de ${what}${c.F}${to ? " ensemble" : ""} ?`, ["volitif.inviter", ...c.tags.map(t => go && t === "de.lieu" ? "ni.aller" : t), go && "niiku.but"], pol, { reg: `${pol ? "poli" : "neutre"}, invitation` });
  },
  "volitif.offre"() {
    const pol = coin(), a = pick(tag("offer")), r = { fen: ["暑(あつ)い", "il fait chaud"], porte: ["寒(さむ)い", "il fait froid"], clim: ["暑(あつ)い", "il fait chaud"], lum: ["もう遅(おそ)い", "il est tard"], bag: ["重(おも)い", "c'est lourd"], plan: ["駅(えき)は遠(とお)い", "la gare est loin"], diner: ["お腹(なか)が空(す)いた", "on a faim"], sens: ["難(むずか)しい", "c'est difficile"], resa: ["旅行(りょこう)に行(い)く", "on part en voyage"], rideaux: ["もう暗(くら)い", "il fait déjà nuit"], chauff: ["寒(さむ)い", "il fait froid"], froid: ["寒(さむ)い", "il fait froid"], porter2: ["重(おも)い", "c'est lourd"], police: ["危(あぶ)ない", "c'est dangereux"], griller: ["お腹(なか)が空(す)いた", "on a faim"], sandw: ["お腹(なか)が空(す)いた", "on a faim"], decor: ["もうすぐ正月(しょうがつ)だ", "c'est bientôt le Nouvel An"] }[a.id] || pick([["忙(いそが)しい", "tu es occupé"], ["時間(じかん)がある", "j'ai du temps"]]), v = `{${vol(a.v, a.g, pol)}|${a.v}}か？`;
    if (pol && r[1] === "tu es occupé") r[1] = "vous êtes occupé";
    return Q(`${r[0]}から、私(わたし)[が]${obj(a)}${v}`, `${r[1]}, alors ${fr(a, "je", "pres")} ? (je propose de le faire)`, ["volitif.offre", "to.raison", "waga.sujet", pt(a)], pol, { note: whyVol(a, pol) });
  },
  "niiku.but"() {
    const o = { past: coin(.6), neg: coin(.2), pol: coin() }, t = when(o.past), T = pick(TIME[t]), d = pick([["行(い)く", 1, "aller"], ["行(い)く", 1, "aller"], ["帰(かえ)る", 1, "rentrer"], ["来(く)る", 3, "venir"]]), G = `{${verb(d[0], d[1], o)}|${d[0]}}`, tt = T[0].includes("[") && "ni.heure";
    if (d[2] === "aller" && coin(.3)) { const s = pick([["買(か)い物(もの)", "faire du shopping", [["新宿(しんじゅく)", "à Shinjuku"], ["デパート", "au grand magasin"]]], ["旅行(りょこう)", "en voyage", [["京都(きょうと)", "à Kyoto"], ["北海道(ほっかいどう)", "à Hokkaido"]]], ["散歩(さんぽ)", "faire une promenade", [["海(うみ)", "à la mer"], ["公園(こうえん)", "au parc"]]], ["花見(はなみ)", "voir les cerisiers en fleurs", [["公園(こうえん)", "au parc"]]], ["食事(しょくじ)", "manger", [["新(あたら)しいレストラン", "au nouveau restaurant"]]]]), p = pick(s[2]), W = pick(WITH.slice(0, 4)); return Q(`${T[0]}${W[0]}${p[0]}[に/へ]${s[0]}[に]${G}`, `${T[1]}, ${fr({ inf: "aller", c: "" }, "je", t, o.neg)} ${s[1]} ${p[1]} ${W[1]}.`, ["niiku.but", W[2], "ni.aller", tt], o.pol); }
    if (d[2] === "rentrer") { const w = coin() ? pick(KIN) : null, x = pick([["昼(ひる)ご飯(はん)[を]食(た)べ", "déjeuner"], ["荷物(にもつ)[を]取(と)り", "prendre " + (w ? "ses" : "mes") + " affaires"], ["傘(かさ)[を]取(と)り", "prendre un parapluie"]]), T2 = pick(TIME[t].filter(t => /昨日\(|明日|一昨/.test(t[0]) && !/夜/.test(t[0]))); return Q(`${w ? w[0] + "は" : ""}${T2[0]}、${x[0]}[に]家(いえ)[に/へ]${G}`, `${T2[1]}, ${fr(A.rentrer, w ? "il" : "je", t, o.neg, { name: w && w[1], fem: w && w[2] })} pour ${x[1]}.`, ["niiku.but", "ni.aller", "wo.objet", o.pol ? "verbe.poli" : "verbe.neutre", w && "waga.theme"], o.pol); }
    const a = pick(tag("go")), w = d[2] === "venir" ? pick(MEN) : null, ok = ["kyo", "tok", "osa", "mer", "lac", "plage", "musee", "ile", "grand", "parc", "resto", "cine", "bib", "cafe"], pl = d[2] === "aller" && a.pl.some(p => ok.includes(p)) ? P[pick(a.pl.filter(p => ok.includes(p)))] : null, W = !pl && !w && !has(a, "solo") ? pick(WITH.slice(0, 4)) : null, L = d[2] === "venir" ? ["家(いえ)", "chez moi"] : pl, home = d[2] === "venir" && !/jouer|jeux|drama|film|the|cafe|biere|match|sushi|ramen/.test(a.id); if (home) return R["niiku.but"]();
    return Q(`${w ? w[0] + "は" : ""}${T[0]}${W ? W[0] : ""}${L ? L[0] + "[に/へ]" : ""}${obj(a)}{${rad(a)}|${a.v}}[に]${G}`, `${T[1]}, ${fr({ inf: d[2], c: "" }, w ? "il" : "je", t, o.neg, { name: w && w[1] })} ${inf(a, w ? "il" : "je")}${L ? " " + L[1] : ""}${W ? " " + W[1] : ""}.`, ["niiku.but", W && W[2], L && "ni.aller", pt(a), tt, d[1] === 3 && "verbe.irr", w && "waga.theme"], o.pol, { alts: L ? [`${w ? w[0] + "は" : ""}${T[0]}${L[0]}で${obj(a)}${rad(a)}に${verb(d[0], d[1], o)}`] : [] });
  },
  "commander.demander"() {
    const k = rnd(4), [f, g] = FOODS.slice().sort(() => Math.random() - .5), n = 1 + rnd(4), m = 1 + rnd(3), end = pick(["ください", "お願(ねが)いします"]);
    if (k === 0) return Q(`すみません、${f[0]}[を]${TSU[n]}と、${g[0]}[を]${TSU[m]}${end}`, `excusez-moi, ${pluriel(f, n)} et ${pluriel(g, m)}, s'il vous plaît.`, ["commander.demander", "nombre.choses", "to.et"], true, { alts: ["ください", "お願(ねが)いします"].map(e => `すみません、${f[0]}を${TSU[n]}と${g[0]}を${TSU[m]}${e}`) });
    if (k === 1) { const D = pick([["この", "ici"], ["その", "près de vous"], ["あの", "là-bas"]]), a = pick([["赤(あか)い", "rouge"], ["黒(くろ)い", "noir"], ["小(ちい)さい", "petit"], ["安(やす)い", "bon marché"]]), t = pick([["かばん", "sac"], ["傘(かさ)", "parapluie"], ["ケーキ", "gâteau"]].filter(t => t[1] !== "gâteau" || a[1] === "petit")); return Q(`${D[0]}${a[0]}${t[0]}[を]${end}`, `${a[1] === "petit" ? `ce petit ${t[1]}` : `ce ${t[1]} ${a[1]}`} (${D[1]}), s'il vous plaît.`, ["commander.demander", "kosoado.distance", "adj.nom"], true, { alts: ["ください", "お願(ねが)いします"].map(e => `${D[0]}${a[0]}${t[0]}を${e}`) }); }
    if (k === 2) { const h = pick([["お腹(なか)[が]いっぱいです", "j'ai le ventre plein"], ["時間(じかん)[が]ありません", "je n'ai pas le temps"], ["もうたくさん食(た)べました", "j'ai déjà beaucoup mangé"], ["甘(あま)い物(もの)[が]好(す)きじゃないです", "je n'aime pas les choses sucrées"]]), x = pick([["デザート", "le dessert"], ["ケーキ", "le gâteau"]]); return Q(`${h[0]}から、${x[0]}は大丈夫(だいじょうぶ)です`, `${h[1]}, alors ${x[1]}, non merci.`, ["commander.demander", "to.raison", h[0].includes("好") ? "waga.gout" : h[0].includes("あり") ? "iruaru.avoir" : "waga.theme"], true); }
    const a = pick([["辛(から)い", "épicé", "épicée"], ["温(あたた)かい", "chaud", "chaude"], ["冷(つめ)たい", "frais", "fraîche"]]), x = pick([["スープ", "soupe", 2], ["飲(の)み物(もの)", "boisson", 2], ["お茶(ちゃ)", "thé", 1]].filter(x => a[1] !== "épicé" || x[1] === "soupe")); return Q(`${a[0]}${x[0]}[を]${TSU[n]}${end}`, `${n === 1 ? "un" + (x[2] === 2 ? "e" : "") : NF[n]} ${x[1]}${n > 1 ? "s" : ""} ${a[x[2]]}${n > 1 && !a[x[2]].endsWith("s") ? "s" : ""}, s'il vous plaît.`, ["commander.demander", "adj.nom", "nombre.choses"], true, { alts: ["ください", "お願(ねが)いします"].map(e => `${a[0]}${x[0]}を${TSU[n]}${e}`) });
  },
  "commander.faim"() {
    const pol = coin(), h = coin(), H = h ? ["お腹(なか)[が]", "空(す)く", "j'ai faim", "on a faim"] : ["喉(のど)[が]", "渇(かわ)く", "j'ai soif", "on a soif"], a = pick(h ? [A.sushi, A.ramen, A.gat2] : [A.cafe, A.the, A.biere]), k = rnd(4), s = `${H[0]}${ta(H[1], 1)}`;
    if (k === 0) return Q(`${s}から、${coin() ? "一緒(いっしょ)に" : ""}${obj(a)}${rad(a)}[に]${verb("行(い)く", 1, { neg: true, pol })}${pol ? "か" : ""}？`, `${H[3]}, alors ça ${pol ? "vous dirait" : "te dirait"} d'aller ${inf(a)} ?`, ["commander.faim", "to.raison", "volitif.inviter", "niiku.but"], pol, { alts: [`${s}から${obj(a)}${rad(a)}に${verb("行(い)く", 1, { neg: true, pol })}${pol ? "か" : ""}`, `${s}から一緒(いっしょ)に${obj(a)}${rad(a)}に${verb("行(い)く", 1, { neg: true, pol })}${pol ? "か" : ""}`] });
    if (k === 1) return Q(`${s}から、${obj(a)}${adjI(rad(a) + "たい", { pol })}`, `${H[2]}, alors je veux ${inf(a)}.`, ["commander.faim", "to.raison", "tai.tai", pt(a)], pol, { alts: [`${s}から${a.n}が${adjI(rad(a) + "たい", { pol })}`] });
    if (k === 2) { const x = pick(h ? [["たくさん走(はし)って", "j'ai beaucoup couru et"], ["朝(あさ)ご飯(はん)[を]食(た)べないで来(き)て", "je suis venu sans petit-déjeuner et"]] : [["たくさん話(はな)して", "j'ai beaucoup parlé et"], ["外(そと)[で]運動(うんどう)して", "j'ai fait de l'exercice dehors et"], ["辛(から)い物(もの)[を]食(た)べて", "j'ai mangé épicé et"]]); return Q(`${x[0]}、${H[0]}{${verb(H[1], 1, { past: true, pol })}|${H[1]}}`, `${x[1]} ${H[2]}.`, ["commander.faim", "te.suite", x[0].includes("[を]") && "wo.objet"], pol); }
    return Q(`${H[0]}${verb(H[1], 1, { past: true, pol })}。何(なに)か${h ? "食(た)べ" : "飲(の)み"}${pol ? "ませんか" : h ? "ない" : "ない"}？`.replace("飲(の)みない", "飲(の)まない"), `${H[2]}. ${pol ? "On ne " : "On "}${pol ? (h ? "mangerait" : "boirait") + " pas" : h ? "mange" : "boit"} quelque chose ?`, ["commander.faim", "volitif.inviter"], pol);
  },
  "citer.omou"() {
    const pol = coin(), o = { past: coin(.4), neg: coin(.3) }, th = `{${verb("思(おも)う", 1, { pol })}|思(おも)う}`, k = rnd(4), w = pick(PEOPLE);
    if (k === 0) { const n = pickN(), a = pick(n.a), r = rel(n, { past: true, who: coin(.3) ? pick(PEOPLE) : null }); return Q(`${r.jp}は${adj(a, o)}[と]${th}`, `je pense que ${etre(r.fr, o)} ${a[n.g]}.`, ["citer.omou", "adj.conj", ...r.tags], pol); }
    if (k === 1) { const m = pick(PLAIN), j = pick(JOBS); return Q(`あそこ[に]いる人(ひと)は${da(j[0], { neg: o.neg })}[と]${th}`, `je pense que la personne qui est là-bas ${o.neg ? "n'est pas" : "est"} ${({ "étudiant": "étudiante", "infirmier": "infirmière", "chanteur": "chanteuse", "vendeur": "vendeuse", "policier": "policière", "employé de bureau": "employée de bureau" })[j[1]] || j[1]}.`, ["citer.omou", "relative.qui", "desu.conj", "kosoado.distance"], pol); }
    const a = pick([...common, ...tag("come")]), c = cl(a, { ...o, who: w, time: when(o.past), min: 1 });
    return Q(`${c.jp}[と]${th}`, `je pense que ${fr(a, "il", when(o.past), o.neg, { name: w[1], fem: w[2] })}${c.fr.slice(c.fr.indexOf(", ") + 2 + fr(a, "il", when(o.past), o.neg, { name: w[1], fem: w[2] }).length)} ${c.fr.slice(0, c.fr.indexOf(", "))}.`, ["citer.omou", ...c.tags.map(t => t === "verbe.poli" ? "verbe.neutre" : t)], pol, { alts: c.alts.map(x => `${x}[と]${verb("思(おも)う", 1, { pol })}`) });
  },
  "citer.iu"() {
    const pol = coin(), w = pick(PEOPLE), il = w[2] ? "elle" : "il", said = coin() ? `{${verb("言(い)う", 1, { past: true, pol })}|言(い)う}` : `言(い)って${pol ? "いました" : "いた"}`, k = rnd(4), alt = s => [verb("言(い)う", 1, { past: true, pol }), `言(い)って${pol ? "いました" : "いた"}`].map(v => s + "と" + v);
    if (k === 0) { const x = pick([["この花(はな)", "cette fleur"], ["この食(た)べ物(もの)", "cette nourriture"], ["あの動物(どうぶつ)", "cet animal là-bas"], ["この料理(りょうり)", "ce plat"], ["それ", "ça (près de toi)"]]); return Q(`${x[0]}は日本語(にほんご)[で]何(なん)[と]${pol ? "言(い)いますか" : "言(い)う"}？`, `comment dit-on ${x[1]} en japonais ?`, ["citer.iu", "question.mots", "de.moyen", "kosoado.distance"], pol); }
    if (k === 1) { const n = pickN(), a = pick(n.a), r = rel(n, { past: true }), neg = coin(.3), b = `${w[0]}は、${r.jp}は${adj(a, { neg })}`; return Q(`${b}[と]${said}`, `${w[1]} a dit que ${r.fr.replace(/que j'ai |que je suis |où je suis |où j'ai /, m => ({ "que j'ai ": `qu'${il} avait `, "où je suis ": `où ${il} était `, "où j'ai ": `où ${il} avait ` })[m] || m).replace(/ allé(?= )/, w[2] ? " allée" : " allé")} ${neg ? "n'était pas" : "était"} ${a[n.g]}.`, ["citer.iu", "adj.conj", ...r.tags], pol, { alts: alt(b) }); }
    const a = pick([...common, ...tag("come")]), past = coin(.5), neg = coin(.3), c = ctx(a, { time: when(past), min: 1, who: w }), b = `${w[0]}は${c.tm}${c.J}${verb(a.v, a.g, { past, neg })}`;
    return Q(`${w[0]}は${c.tm}${c.J}${V(a, { past, neg })}[と]${said}`, `${w[1]} a dit que ${fr(a, "il", past ? "saidPast" : "saidFut", neg, { name: il, fem: w[2] })}${c.F} ${c.T[1]}.`, ["citer.iu", ...c.tags, vt(a, false), "waga.theme"], pol, { alts: alt(b) });
  },
  "citer.desho"() {
    const pol = coin(), D = pol ? "でしょう" : "だろう", k = rnd(5), T = pick([["明日(あした)", "demain"], ["来週(らいしゅう)", "la semaine prochaine"], ["今晩(こんばん)", "ce soir"], ["明後日(あさって)", "après-demain"]]);
    if (k === 0) { const m = pick([["寒(さむ)い", "froid"], ["暑(あつ)い", "chaud"], ["涼(すず)しい", "frais"], ["暖(あたた)かい", "doux"]]), T = ["明日(あした)", "demain"]; return Q(`${T[0]}は今日(きょう)[より]${coin() ? m[0] : m[0].slice(0, -1) + "くなる"}${D}`, `${T[1]}, il fera sans doute plus ${m[1]} qu'aujourd'hui.`, ["citer.desho", "comparer.plus"], pol, { alts: [`${T[0]}は今日(きょう)より${m[0]}${D}`, `${T[0]}は今日(きょう)より${m[0].slice(0, -1)}くなる${D}`] }); }
    if (k === 1) { const m = pick([["雨(あめ)[が]降(ふ)る", "il va sans doute pleuvoir"], ["雪(ゆき)[が]降(ふ)る", "il va sans doute neiger"]]); return Q(`${T[0]}は${m[0]}${D}から、${pick([["傘(かさ)[を]持(も)っていきます", "傘(かさ)[を]持(も)っていく", "j'emporte un parapluie", "motte.objet"]])[pol ? 0 : 1]}`, `${T[1]}, ${m[1]}, alors j'emporte un parapluie.`, ["citer.desho", "to.raison", "motte.objet"], pol); }
    if (k === 2) { const x = pick([["どちら", "lequel des deux"], ["誰(だれ)", "qui"]]), v = pick([["勝(か)つ", 1, "gagner"], ["来(く)る", 3, "venir"], ["負(ま)ける", 2, "perdre"]]), m = v[2] === "venir" ? ["パーティー[に]", " à la fête"] : ["の試合(しあい)は", " le match"]; return Q(`${T[0]}${m[0]}${x[0]}[が]${v[0]}${D}か？`, `je me demande ${x[1]} va ${v[2]}${m[1]} ${v[2] === "venir" ? T[1] : ("de " + T[1]).replace("de demain", "de demain").replace("de après", "d'après")}.`, ["citer.desho", "question.mots", "waga.sujet"], pol, { alts: [`${T[0]}${m[0]}${x[0]}が${v[0]}${D}`] }); }
    if (k === 3) { const p = pick([P.parc, P.gare, P.mer, P.grand]), d = pick([["日曜日(にちようび)", "dimanche"], ["祝日(しゅくじつ)", "férié"], ["夏休(なつやす)み", "les vacances d'été"]]); return Q(`${d[0]}だから、${p[0]}[に]人(ひと)[が]たくさんいる${D}`, `c'est ${d[1]}, alors il y a sans doute beaucoup de monde ${p[1]}.`, ["citer.desho", "to.raison", "iruaru.ilya", "ni.etre"], pol); }
    const w = pick(PEOPLE), a = pick([A.venirfete, A.afac, A.aboul, A.rentrer, A.acine]), neg = coin(.4), r = pick([["忙(いそが)しい", "occupé"], ["疲(つか)れている", "fatigué"]]); return Q(`${w[0]}は${r[0]}から、${T[0]}${obj(a)}${V(a, { neg: true })}${D}`, `${w[1]} est ${r[1]}${w[2] ? "e" : ""}, alors ${fr(a, "il", "fut", true, { name: w[2] ? "elle" : "il", fem: w[2] }).replace("pas ", "sans doute pas ")} ${T[1]}.`, ["citer.desho", "to.raison", pt(a), "waga.theme"], pol);
  },
  "koto.aimer"() {
    const pol = coin(), o = { past: coin(.25), neg: coin(.3), pol }, a = pick(tag("like")), k = rnd(3), c = ctx(a, { min: 1 }), w = coin(.4) ? pick(PEOPLE) : null, c2 = w ? ctx(a, { min: 1, who: w }) : c;
    if (k === 0) { const b = pick(tag("like").filter(b => b.v !== a.v)), d = ctx(b, { min: 0 }); return Q(`${c.J}${a.v}[より]${d.J}${b.v}方(ほう)[が]${da("好(す)き", { pol })}`, `je préfère ${inf(b)}${d.F} plutôt que ${inf(a)}${c.F}.`.replace("que écouter", "qu'écouter"), ["koto.aimer", "comparer.prefere", ...c.tags, ...d.tags], pol, { note: "Entre deux verbes : 〜より 〜方が好き (sans の devant 方)." }); }
    if (k === 1) { const g = coin(), p = w || pick(PEOPLE), b = pick([A.cuisine, A.chant, A.dessin, A.piano, A.danser, A.nager, A.auto]); return Q(`${p[0]}は${obj(b)}${b.v}の[が]${da(g ? "上手(じょうず)" : "下手(へた)", { neg: g && o.neg, pol })}`, `${p[1]} ${g ? (o.neg ? "n'est pas doué" : "est doué") : "est mauvais"}${p[2] ? "e" : ""} pour ${inf(b)}.`, ["koto.aimer", "waga.gout", pt(b), "waga.theme"], pol); }
    const h = coin(.25), s = w ? w[1] : "je"; if (h) o.neg = false; const A1 = h ? (o.past ? ["détestais", "détestait"] : ["déteste", "déteste"]) : o.past ? ["aimais", "aimait"] : ["aime", "aime"], vb = A1[w ? 1 : 0];
    return Q(`${w ? w[0] + "は" : ""}${c2.J}${a.v}の[が]${da(h ? "嫌(きら)い" : "好(す)き", o)}`, `${s} ${o.neg ? `n'${vb} pas` : vb} ${inf(a, w ? "il" : "je")}${c2.F}.`, ["koto.aimer", "waga.gout", ...c2.tags, w && "waga.theme"], pol, { alts: [`${w ? w[0] + "は" : ""}${c2.J}${a.v}ことが${da(h ? "嫌(きら)い" : "好(す)き", o)}`] });
  },
  "koto.savoir"() {
    const o = { past: coin(.2), neg: coin(.4), pol: coin() }, a = pick(tag("can")), w = coin(.6) ? pick(PEOPLE) : null, k = rnd(3), dk = q => `{${verb("できる", 2, q)}|できる}`;
    if (k === 0) { const b = pick(tag("can").filter(b => b.v !== a.v && !/colis|argent/.test(b.id))), P3 = w ? w[0] + "は" : ""; const a1 = a.pl.includes("poste") || a.id === "argent" ? A.nager : a; if (a1.v === b.v) return R["koto.savoir"](); return Q(`${P3}${obj(a1)}${a1.v}こと[が]${dk({ pol: o.pol })}が、${obj(b)}${b.v}こと[は]${dk({ neg: true, pol: o.pol })}`, `${w ? w[1] : "je"} ${w ? "sait" : "sais"} ${inf(a1)}, mais ${w ? (w[2] ? "elle" : "il") : "je"} ne ${w ? "sait" : "sais"} pas ${inf(b)}.`, ["koto.savoir", "waga.oppose", pt(a1), w && "waga.theme"], o.pol); }
    if (k === 1) { const p = pick([["この駅(えき)", "dans cette gare"], ["あのコンビニ", "dans ce konbini là-bas"], ["この図書館(としょかん)", "dans cette bibliothèque"]]), b = pick({ "この駅": [A.argent, A.souv, A.billet], "あのコンビニ": [A.argent, A.colis, A.cafe], "この図書館": [A.livemp, A.jap, A.film] }[kanji(p[0])]), q = coin(.3); return Q(`${p[0]}[で]${obj(b)}${b.v}こと[が]${dk({ neg: !q && o.neg, pol: o.pol })}${q ? (o.pol ? "か？" : "？") : ""}`, `${q ? "est-ce qu'on peut" : o.neg ? "on ne peut pas" : "on peut"} ${inf({ ...b, o: b.o && !q && o.neg ? negObj(b.o) : b.o })} ${p[1]}${q ? " ?" : "."}`, ["koto.savoir", "de.lieu", "kosoado.distance", pt(b), q && "question.forme"], o.pol); }
    const v = o.past ? ["savais", "savait"][w ? 1 : 0] : ["sais", "sait"][w ? 1 : 0], T = o.past ? ["前(まえ)は", "avant, "] : pick([["まだ", "enc"], ["", ""]]).map(x => o.neg ? x : ""), a2 = /colis|argent/.test(a.id) ? A.kanji : a;
    return Q(`${w ? w[0] + "は" : ""}${T[0]}${obj(a2)}${a2.v}こと[が]${dk(o)}`, `${T[1] === "enc" ? "" : T[1]}${w ? w[1] : "je"} ${o.neg ? `ne ${v} pas${T[1] === "enc" ? " encore" : ""}` : v} ${inf(a2)}.`, ["koto.savoir", pt(a2), "verbe." + (o.pol ? "poli" : "neutre"), w && "waga.theme"], o.pol);
  },
  "koto.hobby"() {
    const pol = coin(), a = pick(tag("hob")), w = coin(.6) ? pick(PEOPLE) : null, c = ctx(a, { min: 1, who: w }), k = rnd(3), S = w ? w[0] + "[の]" : "";
    if (k === 0) { const T = pick([["土曜日(どようび)[に]", " le samedi"], ["日曜日(にちようび)[に]", " le dimanche"]]); return Q(`${S}趣味(しゅみ)は、${T[0]}${c.J}${a.v}こと${pol2(pol)}`, `${w ? ("le passe-temps de " + w[1]).replace("de le ", "du ") : "mon passe-temps"}, c'est de ${inf(a, w ? "il" : "je")}${c.F}${T[1]}.`, ["koto.hobby", "ni.heure", ...c.tags, w && "no.de"], pol); }
    if (k === 1) { const b = pick(tag("hob").filter(b => b.v !== a.v)); return Q(`${S}趣味(しゅみ)は${obj(a)}${a.v}こと[と]${obj(b)}${b.v}こと${pol2(pol)}`, `${w ? ("les passe-temps de " + w[1]).replace("de le ", "du ") : "mes passe-temps"}, c'est de ${inf(a, w ? "il" : "je")} et de ${inf(b, w ? "il" : "je")}.`, ["koto.hobby", "to.et", pt(a), w && "no.de"], pol); }
    return Q(`${S}趣味(しゅみ)は${c.J}${a.v}こと${pol2(pol)}`, `${w ? ("le passe-temps de " + w[1]).replace("de le ", "du ") : "mon passe-temps"}, c'est de ${inf(a, w ? "il" : "je")}${c.F}.`, ["koto.hobby", ...c.tags, w && "no.de"], pol);
  },
  "exp.deja": () => koto(false), "exp.jamais": () => koto(true),
  /* ── Construire la phrase ── */
  "question.forme"() {
    const kind = pick(["poli", "neutre", "no"]), pol = kind === "poli", s = pol ? "vous" : "tu", reg = { poli: "poli", neutre: "neutre, sans particule", no: "neutre avec の : « ah bon ? »" }[kind], end = { poli: "か？", neutre: "？", no: "の？" }[kind], k = rnd(3);
    if (k === 0) { const n = pickN(), a = pick(n.a), D = pick([["この", "ici"], ["その", "près de toi"], ["あの", "là-bas"]]), past = coin(.3), neg = coin(.2), body = a.k === "i" ? adjI(a.jp, { past, neg, pol }) : kind === "no" && !past && !neg ? a.jp + "な" : pol || past || neg ? da(a.jp, { past, neg, pol }) : a.jp; return Q(`${D[0]}${n.jp}は${body}${end}`, `${kind === "no" ? "ah bon, " : ""}${etre(`${cet(n)} (${D[1]})`, { past, neg })} ${a[n.g]} ?`, ["question.forme", "kosoado.distance", "adj.conj"], pol, { reg }); }
    const past = coin(.6), neg = coin(.25), a = pick(common.filter(a => !/ma |mes |mon /.test(a.o || ""))), c = ctx(a, { time: when(past), min: 1 });
    return Q(`${c.tm}${c.J}${V(a, { past, neg, pol })}${end}`, `${kind === "no" ? "ah bon, " : ""}${c.tf}${fr(a, s, when(past), neg)}${c.F.replace("ma chambre", pol ? "votre chambre" : "ta chambre").replace("ma famille", pol ? "votre famille" : "ta famille").replace("mon grand", pol ? "votre grand" : "ton grand")} ?`, ["question.forme", ...c.tags, vt(a, pol)], pol, { reg });
  },
  "question.mots"() {
    const pol = coin(), past = coin(.65), e = (v, g, q = {}) => `{${verb(v, g, { past, pol, ...q })}|${v}}${pol ? "か？" : "？"}`, T = pick(TIME[when(past)].filter(t => !t[0].includes("["))), t = when(past), S = pol ? "vous" : "tu", k = rnd(6);
    if (k === 0) { const a = pick(common.filter(a => a.pl.length && a.o && !/ma |mes /.test(a.o))); return Q(`${T[0]}、どこ[で]${obj(a)}${e(a.v, a.g)}`, `${T[1]}, où est-ce que ${fr(a, S, t)} ?`, ["question.mots", "de.lieu", pt(a), vt(a, pol)], pol); }
    if (k === 1) { const a = pick(tag("inv").filter(a => !has(a, "solo"))); return Q(`${T[0]}、誰(だれ)[と]${obj(a)}${e(a.v, a.g)}`, `${T[1]}, avec qui est-ce que ${fr(a, S, t)} ?`, ["question.mots", "to.avec", pt(a), vt(a, pol)], pol); }
    if (k === 2) { const v = pick([["食(た)べる", 2, "manger", P.resto], ["買(か)う", 1, "acheter", P.grand], ["する", 3, "faire", P.kyo], ["飲(の)む", 1, "boire", P.cafe], ["読(よ)む", 1, "lire", P.bib]]); return Q(`${T[0]}、${v[3][0]}[で]何(なに)[を]${e(v[0], v[1])}`, `${T[1]}, qu'est-ce que ${fr({ inf: v[2], c: "" }, S, t)} ${v[3][1]} ?`, ["question.mots", "de.lieu", "wo.objet", v[1] === 3 ? "verbe.irr" : pol ? "verbe.poli" : "verbe.neutre"], pol); }
    if (k === 3) { const a = pick([A.sortir, A.rentrer, A.aboul, A.arriver, A.coucher, A.lever]); return Q(`${T[0].replace("の夜(よる)", "")}、何時(なんじ)[に]${obj(a)}${e(a.v, a.g)}`, `${T[1].replace("hier soir", "hier")}, à quelle heure est-ce que ${fr(a, S, t)} ?`, ["question.mots", "ni.heure", pt(a), vt(a, pol)], pol); }
    if (k === 4) { const x = pick([["音楽(おんがく)", "genre de musique"], ["映画(えいが)", "genre de films"], ["食(た)べ物(もの)", "genre de nourriture"], ["スポーツ", "genre de sport"], ["本(ほん)", "genre de livres"]]), i = coin(); return i ? Q(`どんな${x[0]}[が]一番(いちばん)好(す)き${pol ? "ですか" : ""}？`, `quel ${x[1]} ${pol ? "préférez-vous" : "préfères-tu"} ? (le plus)`, ["question.mots", "comparer.ichiban", "waga.gout"], pol) : Q(`どんな${x[0]}[が]好(す)き${pol ? "ですか" : ""}？`, `quel ${x[1]} ${pol ? "aimez-vous" : "aimes-tu"} ?`, ["question.mots", "waga.gout"], pol); }
    const a = pick(common.filter(a => !/ma |mes /.test(a.o || ""))); const D = pick([["昨日(きのう)", "hier"], ["先週(せんしゅう)", "la semaine dernière"]]); return Q(`どうして${D[0]}${obj(a)}{${verb(a.v, a.g, { past: true, neg: true, pol })}|${a.v}}${pol ? "か？" : "の？"}`, `pourquoi est-ce que ${fr(a, S, "past", true)} ${D[1]} ?`, ["question.mots", "question.forme", pt(a), vt(a, pol)], pol);
  },
  "kosoado.distance"() {
    const D = pick([["こ", "ici"], ["そ", "près de toi"], ["あ", "là-bas"]]), pol = coin(), k = rnd(5), n = pickN(n => !n.L && n.jp !== "手紙(てがみ)"), w = pick(PEOPLE);
    if (k === 0) return Q(`${D[0]}の${n.jp}は誰(だれ)[の]${pol ? "ですか" : ""}？`, `à qui est ${cet(n)} (${D[1]}) ?`, ["kosoado.distance", "no.de", "question.mots"], pol);
    if (k === 1) { const r = rel(n, { past: true, who: coin() ? w : null }), neg = coin(.3); return Q(`${D[0]}れは${da(r.jp, { neg, pol })}`, `ça (${D[1]}), ${neg ? "ce n'est pas" : "c'est"} ${r.fr}.`, ["kosoado.distance", ...r.tags, "desu.conj"], pol); }
    if (k === 2) { const p = pick([["駅(えき)", "la gare"], ["図書館(としょかん)", "la bibliothèque"], ["トイレ", "les toilettes"], ["交番(こうばん)", "le poste de police"], ["銀行(ぎんこう)", "la banque"], ["バス停(てい)", "l'arrêt de bus"]]), l = pick([["ここ", "ici"], ["そこ", "là (près de vous)"], ["あそこ", "là-bas"]]), m = pick([["前(まえ)", "devant"], ["隣(となり)", "à côté"], ["後(うし)ろ", "derrière"]]), q = pick([["あのビル", "cet immeuble là-bas"], ["この本屋(ほんや)", "cette librairie-ci"]]), v = p[1].startsWith("les") ? "sont" : "est"; return Q(`${p[0]}は${q[0]}[の]${m[0]}[に]{${verb("ある", 1, { pol })}|ある}`, `${p[1]} ${v} ${m[1]}${m[1] === "à côté" ? " de" : ""} ${q[1]}.`, ["kosoado.distance", "iruaru.ilya", "no.de", "ni.etre"], pol); }
    if (k === 3) { const v = pick(n.v.filter(v => v[2] !== "écrire")), T = pick(TIME.past.slice(0, 3)); return Q(`どの${n.jp}[を]${v[0] && `{${verb(v[0], v[1], { past: true, pol })}|${v[0]}}`}${pol ? "か" : ""}？`, `quel${n.g === "f" ? "le" : ""} ${n.f} est-ce que ${fr({ inf: v[2], c: "" }, pol ? "vous" : "tu", "past", false, { agr: n.g })} ?`, ["kosoado.distance", "question.mots", "wo.objet", pol ? "verbe.poli" : "verbe.neutre"], pol); }
    const a = pick(n.a), b = pick(n.a.filter(b => !clash(a, b))), o = { pol, neg: coin(.3) }; return b ? think(`${D[0]}の${adjJ(a, n)}は${adj(b, o)}`, `${D[0]}の${adjJ(a, n)}は${adj(b, { neg: o.neg })}`, `${etre(`${cet({ ...n, f: adjN(a, n, true) })} (${D[1]})`, o)} ${b[n.g]}`, ["kosoado.distance", "adj.nom", "adj.conj"], pol) : R["kosoado.distance"]();
  },
  "relative.que": () => relat("que"), "relative.sujet": () => relat("sujet"), "relative.ou": () => relat("ou"),
  "relative.qui"() {
    const pol = coin(), k = rnd(4), t = pick([["人(ひと)", "la personne", "elle"], ["学生(がくせい)", "l'étudiant"], ["子供(こども)", "l'enfant"], ["女(おんな)の人(ひと)", "la femme"], ["男(おとこ)の人(ひと)", "l'homme"]]), W = pick([["帽子(ぼうし)[を]かぶって", "porte un chapeau"], ["コート[を]着(き)て", "porte un manteau"], ["眼鏡(めがね)[を]かけて", "porte des lunettes"], ["赤(あか)い靴(くつ)[を]はいて", "porte des chaussures rouges"]]), a = pick(tag("prog").filter(a => a.pl.length && !/ma |mes /.test(a.o || ""))), act = coin(), p = pick([["あそこ[で]", "là-bas"], [P[pick(a.pl)][0] + "[で]", P[pick(a.pl)][1]]]);
    const pl = P[pick(a.pl)], x = act ? [`${pl[0]}[で]${obj(a)}${TE(a)}いる`, `${fr(a, "il", "pres", false, { name: " " }).trim()} ${pl[1].replace("ma ", "sa ")}`, [pt(a), "de.lieu"]] : [`${W[0]}いる`, W[1], ["wo.objet"]];
    if (k === 0) return Q(`${x[0]}${t[0]}は誰(だれ)${pol ? "ですか" : ""}？`, `qui est ${t[1]} qui ${x[1]} ?`, ["relative.qui", "te.iru", "question.mots", ...x[2]], pol);
    if (k === 1) { const w = pick(PEOPLE); return Q(`${x[0]}${t[0]}は${w[0]}[の]友達(ともだち)${pol2(pol)}`, `${t[1]} qui ${x[1]} est un${/personne|femme/.test(t[1]) ? "e amie" : " ami"} ${("de " + w[1]).replace("de le ", "du ")}.`, ["relative.qui", "te.iru", "no.de", "desu.conj", ...x[2]], pol); }
    if (k === 2) { const l = pick([["日本語(にほんご)[が]分(わ)かる", "comprennent le japonais"], ["英語(えいご)[を]話(はな)す", "parlent anglais"], ["東京(とうきょう)[に]住(す)んでいる", "habitent à Tokyo"], ["漢字(かんじ)[を]読(よ)むことができる", "savent lire les kanjis"], ["日本(にほん)[に]行(い)ったことがある", "sont déjà allées au Japon"]]), p2 = pick([["この会社(かいしゃ)", "dans cette entreprise"], ["このクラス", "dans cette classe"], ["私(わたし)の家族(かぞく)", "dans ma famille"]]), neg = coin(.25), n = 2 + rnd(4); return neg ? Q(`${p2[0]}[に]${l[0]}人(ひと)は${verb("いる", 2, { neg: true, pol })}`, `il n'y a pas de personnes qui ${l[1]} ${p2[1]}.`, ["relative.qui", "iruaru.ilya", "ni.etre"], pol, { alts: [`${p2[0]}に${l[0]}人(ひと)が${verb("いる", 2, { neg: true, pol })}`] }) : Q(`${p2[0]}[に]${l[0]}人(ひと)[が]${NB[n]}{${verb("いる", 2, { pol })}|いる}`, `il y a ${n} personnes qui ${l[1]} ${p2[1]}.`, ["relative.qui", "nombre.gens", "iruaru.ilya", "ni.etre"], pol); }
    const T = pick(TIME.past.slice(0, 3)), b = pick([["駅(えき)[で]会(あ)った", "que j'ai vue à la gare"], ["話(はな)した", "à qui j'ai parlé"], ["写真(しゃしん)[を]撮(と)った", "qui a pris les photos"], ["電話(でんわ)[を]した", "qui a téléphoné"]]), y = pick([ADJ["親切"], ADJ["若い"], ADJ["優しい"], ADJ["元気"]]); return think(`${T[0]}${b[0]}人(ひと)は、とても${adj(y, { pol })}`, `${T[0]}${b[0]}人(ひと)は、とても${adj(y, {})}`, `la personne ${b[1]} ${T[1]} est très ${y.f}`, ["relative.qui", "adj.conj", b[0].includes("で") && "de.lieu", b[0].includes("を") && "wo.objet"], pol);
  },
  "iruaru.ilya"() {
    const o = { past: coin(.4), neg: coin(.3), pol: coin() }, live = coin(), v = live ? ["いる", 2] : ["ある", 1], e = `{${verb(v[0], v[1], o)}|${v[0]}}`, p = pick([P.parc, P.gare, P.fac, ["駅(えき)の前(まえ)", "devant la gare"], ["家(いえ)の近(ちか)く", "près de chez moi"], ["ホテルの隣(となり)", "à côté de l'hôtel"], ["学校(がっこう)の後(うし)ろ", "derrière l'école"]]), ya = o.neg ? (o.past ? "il n'y avait pas" : "il n'y a pas") : o.past ? "il y avait" : "il y a";
    const X = live ? [["子供(こども)", "enfants"], ["猫(ねこ)", "chats"], ["犬(いぬ)", "chiens"], ["学生(がくせい)", "étudiants"], ["外国人(がいこくじん)", "étrangers"], ["鳥(とり)", "oiseaux"], ["観光客(かんこうきゃく)", "touristes"]] : [["木(き)", "arbres"], ["ベンチ", "bancs"], ["店(みせ)", "magasins"], ["レストラン", "restaurants"], ["花(はな)", "fleurs"], ["自転車(じてんしゃ)", "vélos"], ["自動販売機(じどうはんばいき)", "distributeurs"]], x = pick(X), T = pick(o.past ? TIME.past.slice(0, 3) : live ? [["今(いま)", "en ce moment"]] : [["ほら", "regarde"]]), k = rnd(3);
    if (k === 0 && !o.neg) { const n = 2 + rnd(4); return live ? Q(`${T[0]}、${p[0]}[に]${x[0]}[が]たくさん${e}`, `${T[1]}, ${ya} beaucoup de ${x[1]} ${p[1]}.`, ["iruaru.ilya", "ni.etre", p[0].includes("の") && "no.de"], o.pol) : Q(`${p[0]}[に]${x[0]}[が]${TSU[n]}${e}`, `${ya} ${NF[n]} ${x[1]} ${p[1]}.`, ["iruaru.ilya", "ni.etre", "nombre.choses", p[0].includes("の") && "no.de"], o.pol); }
    if (k === 1) { const n = pickN(n => n.L && !/部屋|町/.test(n.jp)), a = pick(n.a.filter(a => !/遠|近/.test(a.jp))), q = coin(), p2 = pick([["この近(ちか)く", "près d'ici"], ["ホテルの近(ちか)く", "près de l'hôtel"], ["駅(えき)の近(ちか)く", "près de la gare"]]); return Q(`${p2[0]}[に]${adjJ(a, n)}[が]{${verb("ある", 1, { neg: !q && o.neg, pol: o.pol })}|ある}${q ? (o.pol ? "か？" : "？") : ""}`, `${q ? "est-ce qu'il y a" : o.neg ? "il n'y a pas" : "il y a"} ${!q && o.neg ? "de " + adjN(a, n, true) : adjN(a, n)} ${p2[1]}${q ? " ?" : "."}`, ["iruaru.ilya", "adj.nom", "ni.etre", q && "question.forme"], o.pol); }
    return Q(`${T[0]}、${p[0]}[に]${x[0]}[が]${e}`, `${T[1]}, ${ya} ${o.neg ? "d" + (voy(x[1]) ? "'" : "e ") : "des "}${x[1]} ${p[1]}.`, ["iruaru.ilya", "ni.etre", p[0].includes("の") && "no.de"].concat(p[0].includes("の") ? [] : ["waga.sujet"]), o.pol, { alts: [`${T[0]}${p[0]}に${x[0]}は${verb(v[0], v[1], o)}`] });
  },
  "iruaru.avoir"() {
    const o = { past: coin(.3), neg: coin(.35), pol: coin() }, live = coin(), k = rnd(3), w = coin(.4) ? pick(PEOPLE) : null, ai = o.neg ? (o.past ? ["je n'avais pas", "n'avait pas"] : ["je n'ai pas", "n'a pas"]) : o.past ? ["j'avais", "avait"] : ["j'ai", "a"], S = w ? `${w[1]} ${ai[1]}` : ai[0];
    if (live && !o.neg) { const n = 1 + rnd(4), x = pick([["兄(あに)", "grand frère", "grands frères", "m"], ["妹(いもうと)", "petite sœur", "petites sœurs", "f"], ["子供(こども)", "enfant", "enfants", "m"], ["日本人(にほんじん)の友達(ともだち)", "ami japonais", "amis japonais", "m"]]); return Q(`${w ? w[0] + "は" : ""}${x[0]}[が]${NB[n]}{${verb("いる", 2, { pol: o.pol })}|いる}`, `${w ? w[1] + " a" : "j'ai"} ${n === 1 ? (x[3] === "f" ? "une" : "un") : NF[n]} ${n === 1 ? x[1] : x[2]}.`, ["iruaru.avoir", "nombre.gens", w && "waga.theme"], o.pol); }
    const x = pick([["時間(じかん)", "de temps", "du temps"], ["お金(かね)", "d'argent", "de l'argent"], ["約束(やくそく)", "de rendez-vous", "un rendez-vous"], ["授業(じゅぎょう)", "de cours", "un cours"], ["会議(かいぎ)", "de réunion", "une réunion"], ["仕事(しごと)", "de travail", "du travail"]]), E = `{${verb("ある", 1, o)}|ある}`, T = o.past ? pick([["昨日(きのう)", "hier, "], ["先週(せんしゅう)", "la semaine dernière, "]]) : pick([["今日(きょう)", "aujourd'hui, "], ["明日(あした)", "demain, "], ["金曜日(きんようび)[に]", "vendredi, "]]);
    if (k === 0) { const neg = !o.neg, ev = /会議|授業|約束|仕事/.test(x[0]) ? pick([A.amer, A.jouer, A.film, A.voyager]) : pick([A.film, A.voyager, A.vet, A.akyo]), busy = /会議|授業|約束|仕事/.test(x[0]); return Q(`${T[0].replace("[に]", "")}は${x[0]}[が]${busy ? (o.past ? "あった" : "ある") : o.past ? "なかった" : "ない"}から、${obj(ev)}${V(ev, { past: o.past, neg: true, pol: o.pol })}`, `${T[1]}${busy ? (o.past ? "j'avais " : "j'ai ") + x[2] : (o.past ? "je n'avais pas " : "je n'ai pas ") + x[1]}, alors ${fr(ev, "je", o.past ? "past" : "pres", true)}.`, ["iruaru.avoir", "to.raison", pt(ev), vt(ev, o.pol)], o.pol); }
    return Q(`${w ? w[0] + "は" : ""}${T[0]}${x[0]}[が]${E}`, `${T[1]}${S} ${o.neg ? x[1] : x[2]}.`, ["iruaru.avoir", T[0].includes("[") && "ni.heure", w && "waga.theme"].concat(w || T[0].includes("[") ? [] : [o.pol ? "verbe.poli" : "verbe.neutre"]), o.pol);
  },
  "comparer.plus"() {
    const pol = coin(), k = rnd(3), n = pickN(), a = pick(n.a.filter(a => !/いい/.test(a.jp))), f = n.g === "f", c = a.jp === "安(やす)い" ? `moins ch${f ? "ère" : "er"}` : a.jp === "おいしい" ? `meilleur${f ? "e" : ""}` : a.jp === "近(ちか)い" ? "plus près" : "plus " + a[n.g];
    if (k === 0) return think(`この${n.jp}はあの${n.jp}[より]${adj(a, { pol })}`, `この${n.jp}はあの${n.jp}より${adj(a, {})}`, `${cet(n)} (ici) est ${c} que ${f ? "celle" : "celui"} de là-bas`, ["comparer.plus", "kosoado.distance", "adj.conj"], pol, { alts: [`この${n.jp}の方(ほう)があの${n.jp}より${adj(a, { pol })}`] });
    if (k === 1) { const r = rel(n, { past: true }), past = coin(.3); return think(`${r.jp}はこの${n.jp}[より]${adj(a, { pol, past })}`, `${r.jp}はこの${n.jp}より${adj(a, { past })}`, `${etre(r.fr, { past })} ${c} que ${f ? "celle" : "celui"}-ci`, ["comparer.plus", ...r.tags, "adj.conj"], pol); }
    const X = pick([["電車(でんしゃ)", "le train", "バス", "le bus", "速(はや)い", "plus rapide"], ["飛行機(ひこうき)", "l'avion", "新幹線(しんかんせん)", "le Shinkansen", "速(はや)い", "plus rapide"], ["東京(とうきょう)", "Tokyo", "大阪(おおさか)", "Osaka", "大(おお)きい", "plus grand"], ["漢字(かんじ)", "les kanjis", "ひらがな", "les hiraganas", "難(むずか)しい", "plus difficiles"], ["沖縄(おきなわ)", "Okinawa", "北海道(ほっかいどう)", "Hokkaido", "暖(あたた)かい", "plus chaud"], ["日本(にほん)の夏(なつ)", "l'été japonais", "フランスの夏(なつ)", "l'été français", "暑(あつ)い", "plus chaud"]]), v = X[1].startsWith("les") ? "sont" : "est"; return Q(`${X[0]}は${X[2]}[より]${X[4]}[と]{${verb("思(おも)う", 1, { pol })}|思(おも)う}`, `je pense que ${X[1]} ${v} ${X[5]} que ${X[3]}.`, ["comparer.plus", "citer.omou", X[0].includes("の") && "no.de"], pol, { alts: [`${X[0]}の方(ほう)が${X[2]}より${X[4]}と${verb("思(おも)う", 1, { pol })}`] });
  },
  "comparer.prefere"() {
    const pol = coin(), D = pol ? "です" : "", k = rnd(4), [a, b] = two(), at = s => ("à " + s).replace("à les ", "aux ").replace("à le ", "au "), w = coin(.3) ? pick(PEOPLE) : null;
    if (k === 0) return Q(`${a[0]}[と]${b[0]}、どちら[が]好(す)き${D}${pol ? "か" : ""}？`, `${pol ? "vous préférez" : "tu préfères"} ${a[1]} ou ${b[1]} ?`, ["comparer.prefere", "to.et", "question.mots"], pol, { alts: ["どちら", "どっち"].flatMap(q => ["", "と"].flatMap(t => ["が", "の方(ほう)が"].map(g => `${a[0]}と${b[0]}${t}${q}${g}好(す)き${D}${pol ? "か" : ""}`))) });
    if (k === 1) { const x = pick(tag("like")), y = pick(tag("like").filter(y => y.v !== x.v)); return Q(`${obj(y)}${y.v}[より]、${obj(x)}${x.v}方(ほう)[が]${da("好(す)き", { pol })}`, `je préfère ${inf(x)} plutôt que ${inf(y)}.`, ["comparer.prefere", "koto.aimer", pt(x)], pol, { note: "Entre deux verbes : 〜より 〜方が好き." }); }
    if (k === 2) { const n = pickN(n => !/試験|手紙/.test(n.jp)), [p, q] = [pick(n.a), null], o = OPP.find(z => z.includes(kanji(p.jp)) && z.every(m => n.a.includes(ADJ[m]))); if (o) { const q2 = ADJ[o.find(m => m !== kanji(p.jp))]; return Q(`${adjJ(q2, n)}[より]${adjJ(p, n)}[の]方(ほう)[が]${da("好(す)き", { pol })}`, `je préfère ${adjN(p, n)} plutôt qu'${adjN(q2, n)}.`, ["comparer.prefere", "adj.nom", "waga.gout"], pol); } }
    return Q(`${w ? w[0] + "は" : ""}${b[0]}[より]${a[0]}[の]方(ほう)[が]${da("好(す)き", { pol })}`, `${w ? w[1] : "je"} préfère ${a[1]} ${at(b[1])}.`, ["comparer.prefere", "waga.gout", w && "waga.theme"], pol, { alts: [`${w ? w[0] + "は" : ""}${a[0]}の方(ほう)が${b[0]}より${da("好(す)き", { pol })}`] });
  },
  "comparer.ichiban"() {
    const pol = coin(), k = rnd(4), G = pick([[["食(た)べ物(もの)", "de tous les aliments"], ["寿司(すし)", "les sushis"], ["ラーメン", "les ramens"], ["カレー", "le curry"]], [["スポーツ", "de tous les sports"], ["サッカー", "le foot"], ["テニス", "le tennis"], ["野球(やきゅう)", "le base-ball"]], [["季節(きせつ)", "de toutes les saisons"], ["春(はる)", "le printemps"], ["夏(なつ)", "l'été"], ["秋(あき)", "l'automne"], ["冬(ふゆ)", "l'hiver"]], [["動物(どうぶつ)", "de tous les animaux"], ["猫(ねこ)", "les chats"], ["犬(いぬ)", "les chiens"], ["馬(うま)", "les chevaux"]]]), x = pick(G.slice(1));
    if (k === 0) return Q(`${G[0][0]}[の]中(なか)[で]、${x[0]}[が]一番(いちばん)${da("好(す)き", { pol })}`, `${G[0][1]}, c'est ${x[1]} que je préfère.`.replace(/c'est (les \S+)/, "ce sont $1"), ["comparer.ichiban", "waga.gout", "no.de"], pol);
    if (k === 1) { const n = pickN(n => !/試験|手紙|番組/.test(n.jp)), a = pick(n.a.filter(a => /高|安|古|大きい|小さい|面白|有名|新|難|おいしい/.test(kanji(a.jp)))); if (!a) return R["comparer.ichiban"](); const p = pick([["この町(まち)", "de cette ville"], ["東京(とうきょう)", "de Tokyo"]]); return n.L && n.jp !== "町(まち)" && n.jp !== "部屋(へや)" ? Q(`${p[0]}[で]一番(いちばん)${adjJ(a, n)}はどこ${pol ? "ですか" : ""}？`, `où est ${def(n)} ${sup(a, n)} ${p[1]} ?`, ["comparer.ichiban", "adj.nom", "question.mots"], pol) : Q(`この中(なか)[で]、どの${n.jp}[が]一番(いちばん)${a.k === "i" ? adjI(a.jp, { pol }) : a.jp + (pol ? "です" : "")}${pol ? "か" : ""}？`, `parmi ceux-là, quel${n.g === "f" ? "le" : ""} ${n.f} est ${sup(a, n)} ?`.replace("ceux-là, quelle", "celles-là, quelle"), ["comparer.ichiban", "question.mots", "kosoado.distance"], pol); }
    if (k === 2) { const n = pickN(n => n.v[0][2] !== "voir" || !n.L), a = pick(n.a.filter(a => /高|安|古|面白|有名|難|おいしい|きれい|長|楽/.test(kanji(a.jp)))); if (!a) return R["comparer.ichiban"](); const r = rel(n, { past: true }), T = r.jp.replace(new RegExp(TIME.past.map(t => t[0].replace(/[()[\]]/g, "\\$&")).join("|")), "今(いま)まで"), f = r.fr.replace(new RegExp(" (" + TIME.past.map(t => t[1]).join("|") + ")$"), ""); return Q(`これは、${T.replace(n.jp, "")}${n.jp}[の]中(なか)[で]一番(いちばん)${adj(a, { pol })}`.replace("これは", n.L ? "ここは" : "これは"), `${n.L ? "ici" : "ça"}, c'est ${def(n)} ${sup(a, n)} de ${n.g === "f" ? "toutes celles" : "tous ceux"} ${f.slice(def(n).length + 1)} jusqu'ici.`.replace(/(où|que) (j[e'].*?)(e?) jusqu/, (m, q, v) => `${q} ${v}${q === "que" ? (n.g === "f" ? "es" : /s$/.test(v) ? "" : "s") : ""} jusqu`), ["comparer.ichiban", ...r.tags, "adj.conj", "kosoado.distance"], pol); }
    const w = pick(PEOPLE.filter(p => /兄|父|弟|姉|母|妹/.test(p[0]))), y = pick([["背(せ)[が]高(たか)い", "est l" + (w[2] ? "a" : "e") + " plus grand" + (w[2] ? "e" : "")], ["料理(りょうり)[が]上手(じょうず)", "cuisine le mieux"], ["早(はや)く起(お)きる", "se lève le plus tôt"], ["歌(うた)[が]上手(じょうず)", "chante le mieux"]]); return Q(`家族(かぞく)[の]中(なか)[で]、${w[0]}[が]一番(いちばん)${y[0].startsWith("早") ? `早(はや)く{${verb("起(お)きる", 2, { pol })}|起(お)きる}` : y[0].endsWith("い") ? y[0] + (pol ? "です" : "") : y[0] + pol2(pol)}`, `dans ma famille, c'est ${w[1]} qui ${y[1]}.`, ["comparer.ichiban", "waga.sujet", y[0].startsWith("早") ? "naru.adv" : y[0].startsWith("背") ? "waga.partie" : "waga.gout"], pol);
  },
  /* ── Nombres et temps ── */
  "nombre.gens"() {
    const n = 1 + rnd(8), pol = coin(), k = rnd(4), past = coin(.4), e = `{${verb("いる", 2, { pol, past })}|いる}`, x = pick([["学生(がくせい)", "étudiant"], ["子供(こども)", "enfant"], ["外国人(がいこくじん)", "étranger"], ["観光客(かんこうきゃく)", "touriste"]]), p = pick(/客|外国/.test(x[0]) ? [P.parc, P.gare, P.kyo] : [P.cl, P.parc, P.bib]), pl = (n > 1 ? "s" : ""), T = past ? pick(TIME.past.slice(0, 3)) : ["今(いま)", "en ce moment"];
    if (k === 0) return Q(`${T[0]}、${p[0]}[に]${x[0]}[が]何人(なんにん)${e}${pol ? "か" : ""}？`, `${T[1]}, combien ${voy(x[1]) ? "d'" : "de "}${x[1]}s y ${past ? "avait-il" : "a-t-il"} ${p[1]} ?`, ["nombre.gens", "question.mots", "iruaru.ilya", "ni.etre"], pol);
    if (k === 1) { const m = 2 + rnd(3), w = pick([["友達(ともだち)", "amis"], ["日本人(にほんじん)の友達(ともだち)", "amis japonais"], ["兄弟(きょうだい)", "frères et sœurs"]]), v = pick([["東京(とうきょう)[に]住(す)んで", "habitent à Tokyo"], ["大学(だいがく)[で]勉強(べんきょう)して", "étudient à la fac"], ["日本(にほん)[で]働(はたら)いて", "travaillent au Japon"]]); return Q(`${w[0]}[が]${NB[m]}、${v[0]}${pol ? "います" : "いる"}`, `${NF[m]} de mes ${w[1]} ${v[1]}.`, ["nombre.gens", "te.iru", v[0].includes("[に]") ? "ni.etre" : "de.lieu"], pol); }
    if (k === 2) { const a = pick(tag("inv").filter(a => has(a, "move") || /film|sushi|ramen|foot/.test(a.id))), pp = coin(.7), t = when(pp), m = 2 + rnd(4), T2 = pick(TIME[t]); return Q(`${T2[0]}、友達(ともだち)${NB[m]}[と]${obj(a)}${V(a, { past: pp, pol })}`.replace("]、", "]"), `${T2[1]}, ${fr(a, "je", t)} avec ${NF[m]} amis.`, ["nombre.gens", "to.avec", pt(a), vt(a, pol), T2[0].includes("[") && "ni.heure"], pol); }
    return Q(`${T[0]}、${p[0]}[に]${x[0]}[が]${NB[n]}${e}`, `${T[1]}, il y ${past ? "avait" : "a"} ${n === 1 ? "un" : NF[n] || n} ${x[1]}${pl} ${p[1]}.`, ["nombre.gens", "iruaru.ilya", "ni.etre"], pol, { alts: [`${T[0]}${p[0]}に${NB[n]}の${x[0]}が${verb("いる", 2, { pol, past })}`] });
  },
  "nombre.choses"() {
    const n = 2 + rnd(4), pol = coin(), past = coin(.7), t = when(past), T = pick(TIME[t]), x = pick([["りんご", "pommes", P.sup], ["ケーキ", "gâteaux", P.grand], ["おにぎり", "onigiris", P.kon], ["卵(たまご)", "œufs", P.sup], ["パン", "pains", P.kon], ["かばん", "sacs", P.osa], ["お弁当(べんとう)", "bentos", P.gare]]), k = rnd(3);
    if (k === 0) { const p = pick([["机(つくえ)の上(うえ)", "sur la table"], ["冷蔵庫(れいぞうこ)の中(なか)", "dans le frigo"], ["かばんの中(なか)", "dans le sac"]]), y = x[0] === "かばん" ? ["りんご", "pommes"] : x; return Q(`${p[0]}[に]${y[0]}[が]${TSU[n]}{${verb("ある", 1, { past, pol })}|ある}`, `il y ${past ? "avait" : "a"} ${NF[n]} ${y[1]} ${p[1]}.`, ["nombre.choses", "iruaru.ilya", "ni.etre", "no.de"], pol, { alts: [`${y[0]}が${TSU[n]}${p[0]}に${verb("ある", 1, { past, pol })}`] }); }
    if (k === 1) { const q = pick([["質問(しつもん)", "questions"], ["かばん", "sacs"], ["お願(ねが)い", "demandes à vous faire"]]), [q0, q1] = q; return Q(`すみません、${q0}[が]${TSU[n]}ありますが、${q0 === "質問(しつもん)" ? "今(いま)聞(き)いてもいいですか" : q0 === "かばん" ? "ここ[に]置(お)いてもいいですか" : "今(いま)話(はな)してもいいですか"}？`, `excusez-moi, j'ai ${NF[n]} ${q1}, je peux ${q0 === "質問(しつもん)" ? "les poser maintenant" : q0 === "かばん" ? "les poser ici" : "en parler maintenant"} ?`, ["nombre.choses", "te.moii", "iruaru.avoir"], true); }
    return Q(`${T[0]}${x[2][0]}[で]${x[0]}[を]${TSU[n]}{${verb("買(か)う", 1, { past, pol })}|買(か)う}`, `${T[1]}, ${fr({ inf: "acheter", c: `${NF[n]} ${x[1]}` }, "je", t)} ${x[2][1]}.`, ["nombre.choses", "de.lieu", "wo.objet", pol ? "verbe.poli" : "verbe.neutre", T[0].includes("[") && "ni.heure"], pol);
  },
  "nombre.fois"() {
    const pol = coin(), a = pick(tag("freq")), n = 1 + rnd(4), U = pick([["一週間(いっしゅうかん)", "semaine"], ["一(いっ)か月(げつ)", "mois"]]), w = coin(.4) ? pick(PEOPLE) : null, c = ctx(a, { min: 1, who: w }), f = `${U[0]}[に]${FOIS[n]}`, k = rnd(3);
    if (k === 0) { const b = pick(tag("exp").filter(b => has(b, "move") || has(b, "exp") && !/exam|nihon|kimono|tennis/.test(b.id))), m = 1 + rnd(4), q = c; return Q(`${obj(b)}${FOIS[m]}${ta(b.v, b.g)}こと[が]${verb("ある", 1, { pol })}`, `${fr(b, "je", "past").replace(/^(j'ai|je suis)/, "$1 déjà")} ${NF[m].replace(/^un$/, "une")} fois.`, ["nombre.fois", "exp.deja", pt(b)], pol, { alts: [`${FOIS[m]}${obj(b)}${ta(b.v, b.g)}ことが${verb("ある", 1, { pol })}`] }); }
    return Q(`${w ? w[0] + "は" : ""}${f}${c.J}{${k === 1 ? teiru(a.v, a.g, { pol }) : verb(a.v, a.g, { pol })}|${a.v}}`, `${fr(a, w ? "il" : "je", "pres", false, { name: w && w[1] })}${c.F} ${NF[n].replace(/^un$/, "une")} fois par ${U[1]}.${k === 1 ? " (habitude, avec ている)" : ""}`, ["nombre.fois", ...c.tags, k === 1 && "te.iru", w && "waga.theme"], pol, { alts: c.all.map(m => `${w ? w[0] + "は" : ""}${f}${m}${k === 1 ? teiru(a.v, a.g, { pol }) : verb(a.v, a.g, { pol })}`) });
  },
  "duree.moment"() {
    const pol = coin(), past = coin(.6), a = pick([A.lever, A.coucher, A.rentrer, A.sortir, A.arriver, A.sortboul]), n = a === A.coucher ? 9 + rnd(3) : 5 + rnd(8), t = when(past), T = TIME[t][0], w = coin(.5) ? pick(PEOPLE) : null, f = fr(a, w ? "il" : "je", t, false, { name: w && w[1], fem: w && w[2] });
    const jp = `${w ? w[0] + "は" : ""}${T[0]}${n}時(${HEURE[n]}じ)ごろ${obj(a)}${V(a, { past, pol })}`;
    return Q(jp, `${T[1]}, ${f} vers ${n} h.`, ["duree.moment", pt(a), vt(a, pol), w && "waga.theme"], pol, { alts: [jp.replace("ごろ", "ごろに")] });
  },
  "duree.duree"() {
    const pol = coin(), past = coin(.7), a = pick(tag("long").filter(a => a.pl.length)), d = pick(DUREE), t = when(past), T = pick(TIME[t].slice(0, 3)), p = P[pick(a.pl)], env = coin(.6), neg = false, W = !has(a, "solo") && coin(.4) ? pick(WITH.slice(0, 3)) : null;
    const v = V(a, { past, pol }), G = env ? "ぐらい" : ""; return Q(`${T[0]}${W ? W[0] : ""}${p[0]}[で]${d[0]}${G}${obj(a)}${v}`, `${T[1]}, ${fr(a, "je", t)} ${p[1]}${W ? " " + W[1] : ""} pendant ${env ? "environ " : ""}${d[1]}.`, ["duree.duree", "de.lieu", W && W[2], pt(a), vt(a, pol)], pol, { alts: [`${T[0]}${W ? W[0] : ""}${p[0]}[で]${obj(a)}${d[0]}${G}${v}`, `${T[0]}${W ? W[0] : ""}${p[0]}[で]${obj(a)}${d[0]}${env ? "くらい" : ""}${v}`] });
  },
  "duree.depuis"() {
    const pol = coin(), k = rnd(3), d = pick(LONG), w = coin(.5) ? pick(PEOPLE) : null;
    if (k === 0) { const a = pick(tag("long").filter(a => has(a, "prog") && !/dormir/.test(a.id))), h = pick(DUREE.slice(0, 4)), p = P[pick(a.pl)]; return Q(`${w ? w[0] + "は" : ""}もう${h[0]}[も]${p[0]}[で]${obj(a)}{${teiru(a.v, a.g, { pol })}|${a.v}}`, `ça fait déjà ${h[1]} que ${fr(a, w ? "il" : "je", "pres", false, { name: w && w[1] })} ${its(p[1], w)}.`, ["duree.depuis", "te.iru", "de.lieu", pt(a), w && "waga.theme"], pol, { note: "も après une durée insiste : « déjà tout ça »." }); }
    if (k === 1) { const c = pick([["4月(しがつ)", "avril"], ["9月(くがつ)", "septembre"], ["去年(きょねん)", "l'an dernier"], ["先月(せんげつ)", "le mois dernier"]]), x = pick([["東京(とうきょう)[に]", "住(す)む", 1, "habiter", "à Tokyo", "ni.etre"], ["日本(にほん)の会社(かいしゃ)[で]", "働(はたら)く", 1, "travailler", "dans une entreprise japonaise", "de.lieu"], ["日本語(にほんご)[を]", "勉強(べんきょう)する", 3, "étudier", "le japonais", "wo.objet"], ["ピアノ[を]", "習(なら)う", 1, "apprendre", "le piano", "wo.objet"]]); return Q(`${w ? w[0] + "は" : ""}${c[0]}[から]${x[0]}{${teiru(x[1], x[2], { pol })}|${x[1]}}`, `${fr({ inf: x[3], c: x[4] }, w ? "il" : "je", "pres", false, { name: w && w[1] })} depuis ${c[1]}.`, ["duree.depuis", "te.iru", "to.kara", x[5], w && "waga.theme"], pol); }
    const a = pick(tag("dur")), p = a.id === "trav" ? P[pick(a.pl)] : null; return Q(`${w ? w[0] + "は" : ""}${p ? p[0] + "[で]" : ""}${obj(a)}${d[0]}{${teiru(a.v, a.g, { pol })}|${a.v}}`, `${fr(a, w ? "il" : "je", "pres", false, { name: w && w[1] })}${p ? " " + p[1] : ""} depuis ${d[1]}.`, ["duree.depuis", "te.iru", pt(a), p && "de.lieu", w && "waga.theme"], pol, { alts: [`${w ? w[0] + "は" : ""}${d[0]}${p ? p[0] + "[で]" : ""}${obj(a)}${teiru(a.v, a.g, { pol })}`] });
  }
};

/* ───────── Morceaux partagés par plusieurs recettes ───────── */
const pol2 = pol => pol ? "です" : "だ";
const nous = a => a.inf.startsWith("se ") ? `${F[a.inf][2]}-nous ${comp(a)}`.trim() : `${F[a.inf][2]} ${comp(a)}`.trim();
const sup = (a, n) => { const l = n.g === "f" ? "la" : "le", f = n.g === "f" ? "e" : ""; return a.jp === "おいしい" ? `${l} meilleur${f}` : a.jp === "安(やす)い" ? `${l} moins ch${f ? "ère" : "er"}` : `${l} plus ${w1(a, n)}`; };
const pluriel = (f, n) => n === 1 ? f[1] : `${NF[n]} ${f[1].replace(/^une? /, "").replace("thé noir", "thés noir")}${f[1].endsWith("eau") ? "x" : "s"}`;
const whyVol = (a, pol) => pol ? "Forme en ます : ます → ましょう." : a.g === 1 ? "Godan : le son -u devient -ō (飲む → 飲もう)." : a.g === 2 ? "Ichidan : る → よう." : "Irréguliers : する → しよう, 来る → 来(こ)よう.";

function verbal(pol) {
  const past = coin(.65), a = pick(common.filter(a => vt(a, pol) !== "verbe.irr")), o = { past, pol, neg: coin(.45), who: coin(.4) ? pick(PEOPLE) : null, time: when(past), min: 2 };
  if (!o.who && coin(.35)) return mais(a, { past, pol });
  const c = cl(a, o); return Q(c.jp, c.fr + ".", c.tags, pol, { alts: c.alts, note: whyVerb(a.v, a.g, o) });
}
function motte(live) {
  const pol = coin(), past = coin(.65), t = when(past), k = rnd(4), come = !(live && k === 1) && coin(), D = come ? ["来(く)る", 3] : ["行(い)く", 1], id = live ? "motte.vivant" : "motte.objet";
  const te1 = live ? "連(つ)れて" : "持(も)って", i = live ? (come ? "amener" : "emmener") : come ? "apporter" : "emporter", v = o => `{${te1}${verb(...D, o)}|${te1}${D[0]}}`;
  const X = pick(live ? [["弟(おとうと)", "mon petit frère"], ["妹(いもうと)", "ma petite sœur"], ["子供(こども)", "les enfants"], ["犬(いぬ)", "le chien"], ["友達(ともだち)", "un ami"], ["お客(きゃく)さん", "un client"]]
    : [["傘(かさ)", "un parapluie"], ["お弁当(べんとう)", "un bento"], ["カメラ", "l'appareil photo"], ["飲(の)み物(もの)", "des boissons"], ["お菓子(かし)", "des gâteaux"], ["地図(ちず)", "un plan"], ["パソコン", "l'ordinateur"], ["上着(うわぎ)", "une veste"]]);
  const L = pick(come ? [["パーティー", "à la fête"], ["ここ", "ici"], ["家(いえ)", "chez moi"]] : [["海(うみ)", "à la mer"], ["公園(こうえん)", "au parc"], ["山(やま)", "à la montagne"], ["友達(ともだち)の家(いえ)", "chez un ami"], ...(live ? [["病院(びょういん)", "à l'hôpital"], ["京都(きょうと)", "à Kyoto"]] : [["学校(がっこう)", "à l'école"], ["会社(かいしゃ)", "au bureau"]])].filter(l => X[1] !== "un ami" || l[1] !== "chez un ami"));
  const a = { inf: i, o: X[1] };
  if (k === 0) { const T = pick(TIME.fut.slice(0, 2)); return come ? Q(`${T[0]}、${L[0]}[に/へ]${X[0]}[を]${te1}来(き)てください`, `${T[1]}, ${i === "apporter" ? "apportez" : "amenez"} ${X[1].replace("mon petit", "votre petit").replace(/\bma /, "votre ")} ${L[1]}, s'il vous plaît.`, [id, "te.kudasai", "ni.aller"], true)
    : Q(`${L[0]}[に/へ]${X[0]}[を]${te1}行(い)ってもいい${pol ? "ですか" : ""}？`, `je peux ${i} ${X[1]} ${L[1]} ?`, [id, "te.moii", "ni.aller"], pol); }
  if (k === 1 && !live) { const r = pick([["雨(あめ)が降(ふ)っている", "il pleut", "傘(かさ)", "un parapluie"], ["外(そと)は寒(さむ)い", "il fait froid dehors", "上着(うわぎ)", "une veste"], ["道(みち)が分(わ)からない", "je ne connais pas le chemin", "地図(ちず)", "un plan"]]); return Q(`${r[0]}から、${r[2]}[を]{${te1}${verb("行(い)く", 1, { pol })}|${te1}行(い)く}`, `${r[1]}, alors j'emporte ${r[3]}.`, [id, "to.raison", "wo.objet"], pol); }
  if (k === 1) { const p = pick([["動物園(どうぶつえん)", "au zoo"], ["新(あたら)しいレストラン", "au nouveau restaurant"], ["有名(ゆうめい)なお寺(てら)", "dans un temple célèbre"]]); return Q(`${X[0]}[を]${p[0]}[に/へ]${te1}{行(い)きたい${pol ? "です" : ""}|行(い)く}`, `je veux ${i} ${X[1]} ${p[1]}.`, [id, "tai.tai", "ni.aller", p[0].includes("新") || p[0].includes("有") ? "adj.nom" : null], pol); }
  const w = come ? pick(MEN) : coin(.4) ? pick(PEOPLE) : null, T = pick(TIME[t]), neg = coin(.25), M = w ? { ...a, o: X[1].replace(/^mon /, "son ").replace(/^ma /, "sa ") } : a;
  return Q(`${w ? w[0] + "は" : ""}${T[0]}${L[0]}[に/へ]${X[0]}[を]${v({ past, neg, pol })}`, `${T[1]}, ${fr(M, w ? "il" : "je", t, neg, { name: w && w[1] })} ${L[1]}.`, [id, "ni.aller", "wo.objet", T[0].includes("[") && "ni.heure", w && "waga.theme"], pol,
    { alts: [`${w ? w[0] + "は" : ""}${T[0]}${X[0]}を${L[0]}[に/へ]${te1}${verb(...D, { past, neg, pol })}`] });
}
function koto(no) {
  const pol = coin(), a = pick(tag("exp")), w = coin(.4) ? pick(PEOPLE) : null, k = rnd(4), id = no ? "exp.jamais" : "exp.deja", S = w ? w[0] + "は" : "", T = a => `{${ta(a.v, a.g)}|${a.v}}`, x = w ? { name: w[1], fem: w[2] } : {}, s = w ? "il" : "je";
  const deja = (a, s, x) => fr(a, s, "past", false, x).replace(/(^|[ '])(ai|as|a|avez|suis|es|est|êtes) /, "$1$2 déjà "), jamais = (a, s, x) => fr(a, s, "past", true, x).replace(" pas", " jamais"), aru = o => `{${verb("ある", 1, o)}|ある}`;
  if (k === 0) { const b = pick(tag("exp").filter(b => b.v !== a.v || b.n !== a.n)); return Q(`${S}${obj(a)}${T(a)}こと[は]${aru({ pol })}が、${obj(b)}${T(b)}こと[は]${aru({ neg: true, pol })}`, `${deja(a, s, x)}, mais ${jamais(b, s, w ? { name: w[2] ? "elle" : "il", fem: w[2] } : {})}.`, ["exp.deja", "exp.jamais", "waga.oppose", pt(a), w && "waga.theme"], pol, { alts: [`${S}${obj(a)}${ta(a.v, a.g)}ことが${verb("ある", 1, { pol })}が、${obj(b)}${ta(b.v, b.g)}ことが${verb("ある", 1, { neg: true, pol })}`] }); }
  if (k === 1 && !no) return Q(`${obj(a)}${T(a)}こと[が]${aru({ pol })}${pol ? "か？" : "？"}`, `${deja(a, pol ? "vous" : "tu")} ?`, [id, "question.forme", pt(a)], pol, { alts: [`${obj(a)}${ta(a.v, a.g)}こと${verb("ある", 1, { pol })}${pol ? "か" : ""}`] });
  if (k === 1) return Q(`${obj(a)}${T(a)}こと[が]${pol ? "ありません" : "ない"}から、${adjI(rad(a) + "たい", { pol })}`, `${jamais(a, "je")}, alors j'aimerais bien ! (même verbe + たい)`, [id, "to.raison", "tai.tai", pt(a)], pol);
  if (no) return Q(`${S}${coin() ? "一度(いちど)[も]" : "まだ"}${obj(a)}${T(a)}こと[が]${aru({ neg: true, pol })}`, `${jamais(a, s, x)}.`, [id, pt(a), w && "waga.theme"], pol, { alts: ["", "まだ", "一度(いちど)も"].map(m => `${S}${m}${obj(a)}${ta(a.v, a.g)}ことが${verb("ある", 1, { neg: true, pol })}`) });
  const y = pick([["子供(こども)の時(とき)", "quand j'étais enfant", "quand il était enfant", "quand elle était enfant"], ["前(まえ)[に]", "avant", "avant", "avant"]]), c = has(a, "solo") ? null : pick([...WITH.slice(0, 2), null]);
  return Q(`${S}${y[0]}${c ? c[0] : ""}${obj(a)}${T(a)}こと[が]${aru({ pol })}`, `${deja(a, s, x)}${c ? " " + its(c[1], w) : ""} ${y[w ? (w[2] ? 3 : 2) : 1]}.`, [id, pt(a), c && c[2], w && "waga.theme"], pol, { alts: [`${S}${y[0]}、${c ? c[0] : ""}${obj(a)}${ta(a.v, a.g)}ことが${verb("ある", 1, { pol })}`] });
}
function relat(kind) {
  const pol = coin(), ou = kind === "ou", w = kind === "sujet" ? pick(PEOPLE) : coin(.25) ? pick(PEOPLE) : null, n = pickN(n => kind === "sujet" || n.v.some(v => !!v[3] === ou)), r = rel(n, { who: w, neg: coin(.12), past: coin(.88), kind: kind === "sujet" ? null : kind }), k = /v(ai|a)s? /.test(r.fr) ? rnd(3) : rnd(6), x = { alts: [] };
  const both = f => [r.jp, r.alt].filter(Boolean).map(f);
  if (k === 0) { const a = pick(n.a), o = { past: coin(.4) && !/va|vais/.test(r.fr), neg: coin(.25), pol }; return Q(`${r.jp}は${adj(a, o)}`, `${etre(r.fr, o)} ${a[n.g]}.`, [...r.tags, "adj.conj"], pol, { alts: both(j => `${j}は${adj(a, o)}`) }); }
  if (k === 1) { const D = n.L ? ["ここ", "ici"] : pick([["これ", "ça (ici)"], ["それ", "ça (près de toi)"], ["あれ", "ça (là-bas)"]]), neg = coin(.25); return Q(`${D[0]}は${da(r.jp, { neg, pol })}`, `${D[1]}, ${neg ? "ce n'est pas" : "c'est"} ${r.fr}.`, [...r.tags, "kosoado.distance", "desu.conj"], pol, { alts: both(j => `${D[0]}は${da(j, { neg, pol })}`) }); }
  if (k === 2) { const e = n.L ? `どこ${pol ? "ですか" : ""}？` : /試験|歌|映画|番組|料理/.test(n.jp) ? `どれ${pol ? "ですか" : ""}？` : `どこ[に]${pol ? "ありますか" : "ある"}？`, q = /どれ/.test(e) ? `lequel est`.replace("lequel", n.g === "f" ? "laquelle" : "lequel") : "où est"; return Q(`${r.jp}は${e}`, q === "où est" ? `où est ${r.fr} ?` : `${r.fr}, c'est ${q.slice(0, -4)} ?`, [...r.tags, "question.mots", !n.L && q === "où est" && "iruaru.ilya"], pol, { alts: both(j => `${j}は${e}`) }); }
  if (k === 3) { const p = pick(PEOPLE), a = pick(n.a); return Q(`${p[0]}は、${r.jp}は${adj(a, {})}[と]言(い)って${pol ? "いました" : "いた"}`, `selon ${p[1]}, ${etre(r.fr, {})} ${a[n.g]}. (${p[2] ? "elle" : "il"} l'a dit)`, [...r.tags, "citer.iu"], pol, { alts: both(j => `${p[0]}は${j}は${adj(a, {})}と言(い)って${pol ? "いました" : "いた"}`) }); }
  if (k === 4 && n.L) { const ph = pick([["この写真(しゃしん)は", "cette photo, c'est "]]); return Q(`${ph[0]}${r.jp}[の]${da("写真(しゃしん)", { pol })}`.replace("この写真(しゃしん)は", "これは"), `ça, c'est une photo ${("de " + r.fr).replace("de le ", "du ").replace("de les ", "des ")}.`, [...r.tags, "no.de", "kosoado.distance"], pol, { alts: both(j => `これは${j}の${da("写真(しゃしん)", { pol })}`) }); }
  const neg = coin(.3); return Q(`${r.jp}[が]${da("好(す)き", { neg, pol })}`, `${neg ? "je n'aime pas" : "j'aime"} ${r.fr}.`, [...r.tags, "waga.gout"], pol, { alts: both(j => `${j}が${da("好(す)き", { neg, pol })}`) });
}

/* ───────── Vocabulaire : retrouvé tout seul dans la phrase grâce à data/mots.js ───────── */
const LEX = new Map(), KANA = [];
for (const [i, l] of MOTS.trim().split("\n").entries()) {
  const [forms, f] = l.split(" | "), [hide, w] = forms[0] === "!" ? [1, forms.slice(1)] : [0, forms], v = w.split(","), e = { jp: v[0], fr: f, hide, i };
  for (const x of v) { const m = x.match(/^[おご]?(([一-龯々0-9]+)\([ぁ-んー]+\).*)$/); if (m) LEX.set(m[2], [...(LEX.get(m[2]) || []), { x: m[1], e }]); else KANA.push({ x, e }); }
}
KANA.sort((a, b) => b.x.length - a.x.length);
/* Longueur du morceau de texte qui correspond au mot x, même conjugué (0 = ce n'est pas lui) */
const NEXT = END.split("").map((e, i) => [e, ROW.a[i] + ROW.i[i] + ROW.o[i] + e + TA[i][0] + "えけげせてねべめれ"[i]]);
function fits(x, text) {
  if (text.startsWith(x)) return x.length;
  const suru = x.endsWith("する"), stem = x.slice(0, suru ? -2 : -1), next = text[stem.length] || "";
  if (!text.startsWith(stem) || !/[ぁ-ん]/.test(x.at(-1))) return 0;
  const ok = suru ? "しす" : x.at(-1) === "い" ? "くかけ" : (x.at(-1) === "る" ? "ないてたまよばにれ" : /(行\(い\)|てい)く$/.test(x) ? "っ" : "") + (NEXT.find(n => n[0] === x.at(-1)) || ["", ""])[1];
  return next && ok.includes(next) ? stem.length + .5 : 0;
}
function voc(jp) {
  const s = plain(jp), found = [], missing = [];
  let rest = "", i = 0;
  for (; i < s.length;) {
    const m = s.slice(i).match(/^([一-龯々0-9]+)\([ぁ-んー]+\)/);
    if (!m) { rest += s[i++]; continue; }
    const c = (LEX.get(m[1]) || []).map(c => ({ ...c, n: fits(c.x, s.slice(i)) })).filter(c => c.n).sort((a, b) => b.n - a.n)[0];
    if (c) found.push([i, c.e]); else if (!/^[一二三四五六七八九十0-9]|^何/.test(m[1])) missing.push(m[0]);
    i += Math.max(m[0].length, c ? Math.floor(c.n) : 0); rest += "＿";
  }
  for (const k of KANA) { let j; while ((j = rest.indexOf(k.x)) >= 0) { found.push([s.indexOf(k.x), k.e]); rest = rest.slice(0, j) + "＿" + rest.slice(j + k.x.length); } }
  const words = [...new Map(found.sort((a, b) => a[0] - b[0]).map(([, e]) => [e.i, e])).values()].filter(e => !e.hide).map(e => [e.jp, e.fr]);
  return { words, missing, rest };
}

/* ───────── Questions ───────── */
const BANK = PHRASES.trim().split("\n").filter(l => l && l[0] !== "#").map(l => { const [t, jp, f] = l.split(" | "); return { tags: t.trim().split(" "), jp, fr: f, pol: /(です|ます|ません|ました|でした|ください|ましょう|でしょう)(か|ね|よ)*[。！？]*$/.test(plain(jp)), bank: true }; });
const byPoint = {}; for (const b of BANK) for (const t of b.tags) (byPoint[t] ||= []).push(b);
const HOLE = /\[([^\]]+)\]|\{([^|}]+)\|([^}]+)\}/g;

/* Phrase à trous : 2 à 4 morceaux cachés (particules, verbes) */
function holes(jp) {
  const all = [...jp.matchAll(HOLE)].map(m => ({ at: m.index, len: m[0].length, ok: m[1] ? m[1].split("/") : [m[2]], dict: m[3] || "" })).filter(h => h.ok[0] !== h.dict); // forme du dictionnaire : la réponse serait écrite dans le trou
  if (all.length < 2) return null;
  const keep = all.map(h => [h, Math.random()]).sort((a, b) => a[1] - b[1]).slice(0, 4).map(x => x[0]).sort((a, b) => a.at - b.at), out = []; let p = 0;
  for (const h of keep) { out.push(jp.slice(p, h.at), h); p = h.at + h.len; }
  return [...out, jp.slice(p)];
}
function ask(it, id, mode, trou = coin(kana(it.jp).length > 32 ? .55 : .3)) {
  const parts = mode === "prod" && trou ? holes(it.jp) : null;
  return { id, tags: it.tags, mode, kind: parts ? "trou" : mode === "prod" ? "trad" : "comp", jp: it.jp, fr: it.fr, parts, ok: [it.jp, ...(it.alts || [])], reg: it.reg || (it.pol ? "poli" : "neutre"), note: it.note || "", voc: voc(it.jp).words };
}
/* Une phrase pour un point donné : dans la banque ou fabriquée */
const TWICE = /(先生|田中|母|兄|姉|弟|妹|家族|鈴木|佐藤|同僚|課長|隣|彼女|客|留学生)\(.*\1\(/; // la même personne deux fois : on retire au sort
const seen = [];
/* Vocabulaire : combien de fois chaque mot est déjà sorti. Entre plusieurs phrases, on garde celle dont les mots sont les moins vus. */
let vus = {};
const fresh = it => { const w = voc(it.jp).words; return w.reduce((n, [x]) => n + 1 / (1 + (vus[x] || 0)), 0) / (w.length + 2); };
const freshest = l => l.map(it => [it, fresh(it)]).sort((a, b) => b[1] - a[1])[0][0];
const note = it => { for (const [x] of voc(it.jp).words) vus[x] = (vus[x] || 0) + 1; seen.push(it.jp); if (seen.length > 400) seen.shift(); };
const sentence = (id, bank = coin(.6)) => {
  const b = bank && (byPoint[id] || []).filter(b => !seen.includes(b.jp));
  return b && b.length ? freshest(Array.from({ length: 5 }, () => pick(b))) : freshest([make(id), make(id), make(id)]);
};
function make(id) {
  let it; for (let i = 0; i < 20; i++) { it = R[id](); it.tags = uniq([id, ...it.tags]); if (!seen.includes(it.jp) && !TWICE.test(it.jp)) break; }
  return it;
}
/* n questions, dont exactement prod % de production. points = points choisis ; weight(point) = plus il est grand, plus le point revient. */
function series(points, n, prod, weight = () => 1) {
  const np = Math.round(n * prod / 100), modes = Array.from({ length: n }, (_, i) => i < np ? "prod" : "comp");
  for (let i = n - 1; i > 0; i--) { const j = rnd(i + 1); [modes[i], modes[j]] = [modes[j], modes[i]]; }
  const w = points.map(weight), sum = w.reduce((a, b) => a + b, 0), all = points.length === Object.keys(R).length, last = [];
  const draw = () => { let r = Math.random() * sum, i = 0; while (i < w.length - 1 && (r -= w[i]) > 0) i++; return points[i]; };
  return modes.map(m => {
    let id = draw(); for (let i = 0; i < 5 && last.includes(id); i++) id = draw();
    last.push(id); if (last.length > Math.min(6, points.length / 2)) last.shift();
    // Notions choisies : parmi trois phrases, on garde celle qui sort le moins de la sélection
    const c = Array.from({ length: all ? 1 : 3 }, () => sentence(id)), off = q => q.tags.filter(t => !points.includes(t)).length, it = c.sort((a, b) => off(a) - off(b))[0];
    note(it); return ask(it, id, m);
  });
}
/* Test du jour : pour chaque point prévu, la phrase (sur 12) qui couvre le plus de points fragiles encore peu vus dans ce test. Une rédaction sur trois est à trous. */
function exam(plan, weight) {
  const done = {}; let prod = 0;
  return plan.map(({ id, mode }) => {
    const worth = q => q.tags.reduce((n, t) => n + weight(t) / (1 + 2 * (done[t] || 0)), 0);
    const it = Array.from({ length: 12 }, () => sentence(id)).sort((a, b) => worth(b) - worth(a))[0];
    for (const t of it.tags) done[t] = (done[t] || 0) + 1;
    note(it); return ask(it, id, mode, mode === "prod" && ++prod % 3 === 0);
  });
}

globalThis.EXOS = { points: Object.keys(R), series, exam, sentence, ask, voc, holes, seen, get vus() { return vus; }, set vus(v) { vus = v; }, BANK, same, norm, F, ruby, kanji, kana, plain, verb, te, vol, adj, ADJ };
})();
