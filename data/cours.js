/* ═══════════════════════════════════════════════════════════════
   Contenu du carnet — organisé par thème, du plus simple au plus dur.
   Basé sur le Bootcamp N5 d'Obi Senpai, étoffé.

   Chapitre : { id, title, summary, level (1 Bases · 2 Intermédiaire · 3 Avancé),
                src (leçons Obi), upcoming (true = pas encore vu), cards }
   Carte    : { title, blocks }
   Blocs    : p · list · rule · table {head, rows} · ex [[jp, fr]] · trap · tip
   ═══════════════════════════════════════════════════════════════ */
window.COURSE = {
  categories: [
    /* ═════════════════════════ GRAMMAIRE ═════════════════════════ */
    {
      id: "grammaire", title: "Grammaire", icon: "文", color: "var(--c-gram)",
      desc: "Construire des phrases : particules, structures, nuances.",
      chapters: [
        {
          id: "g-phrase", level: 1, src: "L1 · L6", title: "La phrase japonaise",
          summary: "Verbe à la fin, sujet souvent omis, « A est B » avec だ / です.",
          cards: [
            { title: "L'ordre des mots", blocks: [
              { type: "rule", text: "Sujet → (compléments) → Objet → Verbe" },
              { type: "list", items: [
                "Le verbe est <b>toujours en dernier</b>, le reste est assez libre.",
                "Le verbe est identique pour toutes les personnes (je, tu, il…).",
                "Le sujet évident est omis : 学生です = « je suis étudiant »."
              ]},
              { type: "ex", items: [
                ["私は毎日コーヒーを飲みます。", "Je bois du café tous les jours."],
                ["昨日、友達と大学に行きました。", "Hier, je suis allé à la fac avec un ami."]
              ]},
              { type: "tip", text: "Ordre naturel avant le verbe : quand → avec qui → moyen → où → verbe." }
            ]},
            { title: "« A est B » : だ / です", blocks: [
              { type: "p", text: "Nom (ou adjectif en な) + <b>だ</b> (neutre) ou <b>です</b> (poli)." },
              { type: "ex", items: [
                ["田中さんは先生だ。", "Tanaka est professeur."],
                ["これは本です。", "Ceci est un livre."],
                ["学生です。", "Je suis étudiant."]
              ]},
              { type: "p", text: "Les formes (négatif, passé…) : voir <b>Conjugaison → だ・です</b>." }
            ]}
          ]
        },
        {
          id: "g-wa-ga", level: 1, src: "L2 · L4", title: "は et が",
          summary: "は = le thème (« quant à… »), が = le sujet mis en valeur.",
          cards: [
            { title: "は : le thème", blocks: [
              { type: "p", text: "Prononcé <b>wa</b>. Met en valeur <b>ce qui vient après</b>." },
              { type: "table", head: ["Usage", "Exemple"], rows: [
                ["Thème", "これは本です。"],
                ["Contraste", "肉は食べますが、魚は食べません。"],
                ["Thème + sujet", "象は鼻が長い。"]
              ]},
              { type: "p", text: "Le thème n'est pas forcément le sujet : 今日は暑い." }
            ]},
            { title: "が : le sujet", blocks: [
              { type: "p", text: "Met en valeur <b>ce qui est devant lui</b> : l'info nouvelle." },
              { type: "table", head: ["Cas", "Exemple"], rows: [
                ["Interrogatif sujet + réponse", "誰が来ましたか。— 田中さんが来ました。"],
                ["Existence", "犬がいる。"],
                ["Scène nouvelle", "あ、バスが来た！"],
                ["好き・分かる・欲しい・できる", "日本語が分かる。寿司が好き。"]
              ]}
            ]},
            { title: "は ou が ?", blocks: [
              { type: "table", head: ["", "私は田中です", "私が田中です"], rows: [
                ["Sens", "Moi, je suis Tanaka", "C'est moi, Tanaka"],
                ["Situation", "On se présente", "On cherche Tanaka, je lève la main"]
              ]},
              { type: "list", items: [
                "Interrogatif sujet et sa réponse → <b>が</b>",
                "Situation nouvelle, « il y a… » → <b>が</b>",
                "Sujet connu, présentation, contraste → <b>は</b>"
              ]}
            ]},
            { title: "何を ou 何が ?", blocks: [
              { type: "rule", text: "何 prend la particule qu'aurait la réponse." },
              { type: "ex", items: [
                ["コーヒーを飲んだ → 何を飲んだ？", "Qu'as-tu bu ?"],
                ["寿司が好き → 何が好き？", "Qu'est-ce que tu aimes ?"],
                ["事故が起きた → 何が起きた？", "Que s'est-il passé ?"]
              ]},
              { type: "trap", text: "Jamais 誰は / 何は." }
            ]}
          ]
        },
        {
          id: "g-question", level: 1, src: "L3", title: "Poser une question",
          summary: "か en fin de phrase (poli), の / なの (neutre).",
          cards: [
            { title: "か", blocks: [
              { type: "p", text: "On ajoute か, sans changer l'ordre. L'interrogatif prend la place de la réponse." },
              { type: "ex", items: [
                ["これはペンですか。", "Est-ce un stylo ?"],
                ["トイレはどこですか。", "Où sont les toilettes ?"],
                ["飲みましたか。", "Tu as bu ?"]
              ]}
            ]},
            { title: "Les registres", blocks: [
              { type: "table", head: ["Registre", "Nom", "Verbe", "Nuance"], rows: [
                ["Poli", "学生ですか", "行きますか", "Normal"],
                ["Neutre", "学生？", "行く？", "Intonation montante"],
                ["Neutre + の", "学生なの？", "行くの？", "« Ah bon, tu… ? »"],
                ["Neutre + か", "学生か？", "行くか？", "Brusque"]
              ]}
            ]},
            { title: "の ou なの ?", blocks: [
              { type: "rule", text: "J'entends だ dans la phrase neutre → なの. Sinon → の." },
              { type: "table", head: ["Neutre", "だ ?", "Question"], rows: [
                ["暇だ", "oui", "暇なの？"],
                ["寒い", "non", "寒いの？"],
                ["行く", "non", "行くの？"],
                ["学生だった", "だった reste", "学生だったの？"]
              ]},
              { type: "trap", text: "寒いなの ❌ → 寒いの ✅" }
            ]}
          ]
        },
        {
          id: "g-kosoado", level: 1, src: "L27", title: "Ce, ça, là-bas : こそあど",
          summary: "こ près de moi, そ près de toi, あ loin, ど question.",
          cards: [
            { title: "Le tableau", blocks: [
              { type: "table", head: ["", "こ moi", "そ toi", "あ loin", "ど ?"], rows: [
                ["Chose", "これ", "それ", "あれ", "どれ"],
                ["+ nom", "この", "その", "あの", "どの"],
                ["Lieu", "ここ", "そこ", "あそこ", "どこ"],
                ["Poli", "こちら", "そちら", "あちら", "どちら"],
                ["Genre", "こんな", "そんな", "あんな", "どんな"]
              ]},
              { type: "trap", text: "これ本 ❌ → この本 ✅ · それの車 ❌ → その車 ✅" },
              { type: "ex", items: [
                ["こちらは田中さんです。", "Voici M. Tanaka."],
                ["あの人は誰ですか。", "Qui est cette personne là-bas ?"]
              ]}
            ]}
          ]
        },
        {
          id: "g-no", level: 1, src: "L14", title: "の : relier deux noms",
          summary: "Possession, précision, apposition, « le mien ».",
          cards: [
            { title: "Les usages", blocks: [
              { type: "table", head: ["Usage", "Exemple", "Sens"], rows: [
                ["Possession", "私の本", "mon livre"],
                ["Précision", "日本語の先生", "prof de japonais"],
                ["Apposition", "友達の田中さん", "mon ami Tanaka"],
                ["« le mien »", "これは私のです", "c'est le mien"]
              ]},
              { type: "tip", text: "Du plus large au plus précis : 友達の日本語の先生. Entre deux noms, toujours の." }
            ]}
          ]
        },
        {
          id: "g-wo", level: 1, src: "L17", title: "を : l'objet, le parcours, le lieu quitté",
          summary: "Ce qu'on mange, la rue qu'on traverse, la maison qu'on quitte.",
          cards: [
            { title: "Les 3 usages", blocks: [
              { type: "table", head: ["Usage", "Exemples"], rows: [
                ["Objet direct", "本を読む · 音楽を聞く"],
                ["Espace parcouru", "道を歩く · 橋を渡る · 公園を散歩する"],
                ["Lieu quitté", "家を出る · 電車を降りる · 大学を卒業する"]
              ]},
              { type: "ex", items: [
                ["8時に家を出る。", "Je sors de la maison à 8 h."],
                ["京都で電車を降りました。", "Je suis descendu du train à Kyoto."]
              ]},
              { type: "trap", text: "Pas de を avec 会う (に), 分かる・好き・できる (が), いる・ある (が)." }
            ]}
          ]
        },
        {
          id: "g-ni", level: 1, src: "L10", title: "に : un point précis",
          summary: "Où l'on est, où l'on va, quand, à qui.",
          cards: [
            { title: "Les usages", blocks: [
              { type: "table", head: ["Usage", "Exemples"], rows: [
                ["Lieu d'existence", "部屋に猫がいる · 京都に住んでいる"],
                ["Destination", "東京に行く · 駅に着く"],
                ["Moment précis", "7時に起きる · 月曜日に"],
                ["Personne visée", "友達に会う · 先生に話す"],
                ["Surface où l'on écrit / pose", "ここに名前を書く"]
              ]},
              { type: "trap", text: "友達を会った ❌ → 友達に会った ✅" }
            ]},
            { title: "に avec le temps ?", blocks: [
              { type: "table", head: ["Avec に (absolu)", "Sans に (relatif)"], rows: [
                ["7時に, 10月に", "今日, 明日, 昨日, 今"],
                ["3月15日に, 金曜日に", "毎日, 毎週, 来週"],
                ["2027年に", "先月, 去年, 来年"]
              ]}
            ]}
          ]
        },
        {
          id: "g-de", level: 1, src: "L18", title: "で : le cadre de l'action",
          summary: "Où l'action se passe, avec quoi, à combien.",
          cards: [
            { title: "Les rôles", blocks: [
              { type: "table", head: ["Rôle", "Exemples"], rows: [
                ["Lieu de l'action", "図書館で読む · 駅で待つ"],
                ["Transport", "バスで行く · 電車で来た"],
                ["Langue, outil", "日本語で書く · 箸で食べる"],
                ["Nombre de personnes", "三人で行った · 一人で住んでいる"]
              ]}
            ]},
            { title: "N人で = « à N »", blocks: [
              { type: "rule", text: "« à N », « seul », « en famille » → で" },
              { type: "ex", items: [
                ["四人でカラオケに行きました。", "On est allés au karaoké à quatre."],
                ["家族で旅行した。", "On a voyagé en famille."],
                ["みんなで食べよう。", "Mangeons tous ensemble."]
              ]},
              { type: "trap", text: "四人は = « les quatre dont on parle », pas « à quatre »." }
            ]}
          ]
        },
        {
          id: "g-kara-made", level: 1, src: "L15", title: "から et まで",
          summary: "De… à… : lieu, temps, personne.",
          cards: [
            { title: "Origine et limite", blocks: [
              { type: "table", head: ["Usage", "Exemple"], rows: [
                ["Lieu d'origine", "フランスから来ました。"],
                ["Personne", "母から手紙をもらいました。"],
                ["Départ dans le temps", "授業は9時からです。"],
                ["De… à…", "9時から5時まで働きます。"]
              ]},
              { type: "ex", items: [
                ["研究室から寮まで自転車で10分かかります。", "Du labo à la résidence : 10 min à vélo."],
                ["京都から東京までどのくらいかかりますか。", "Kyoto–Tokyo, ça prend combien de temps ?"]
              ]}
            ]}
          ]
        },
        {
          id: "g-iru-aru", level: 1, src: "L9", title: "Il y a, avoir : いる・ある",
          summary: "いる pour ce qui bouge tout seul, ある pour le reste.",
          cards: [
            { title: "いる ou ある ?", blocks: [
              { type: "rule", text: "Ça peut partir tout seul ? → いる. Sinon → ある." },
              { type: "table", head: ["いる", "ある"], rows: [
                ["Humains, animaux, insectes", "Objets, plantes, bâtiments"],
                ["Robot autonome, taxi qui attend", "Événements, idées"]
              ]},
              { type: "ex", items: [
                ["人がたくさんいる。", "Il y a beaucoup de monde."],
                ["兄がいます。", "J'ai un grand frère."],
                ["車がありません。", "Je n'ai pas de voiture."],
                ["誰もいない。", "Il n'y a personne."]
              ]},
              { type: "trap", text: "人があった ❌ → 人がいた ✅ · 誰もがいない ❌ → 誰もいない ✅" }
            ]},
            { title: "Les 2 structures", blocks: [
              { type: "table", head: ["Structure", "Répond à", "Exemple"], rows: [
                ["Lieu に X が いる", "Qu'y a-t-il ici ?", "机の上に本があります。"],
                ["X は Lieu に いる", "Où est X ?", "本は机の上にあります。"]
              ]}
            ]}
          ]
        },
        {
          id: "g-lieu", level: 2, src: "L10 · L18 · L19", title: "Choisir la particule de lieu",
          summary: "に ou で ? を ou で ? へ ou に ? Les tests rapides.",
          cards: [
            { title: "に ou で ?", blocks: [
              { type: "rule", text: "に = où l'on EST (ou arrive). で = où l'on FAIT quelque chose." },
              { type: "table", head: ["に", "で"], rows: [
                ["部屋にいる", "部屋で寝る"],
                ["京都に住む", "京都で働く"],
                ["駅に着く", "駅で待つ"]
              ]},
              { type: "tip", text: "Remplace le verbe par « être » : si le sens tient → に. Exception : 住む prend に." }
            ]},
            { title: "を ou で ?", blocks: [
              { type: "rule", text: "を = une ligne (je parcours). で = une zone (j'y fais quelque chose)." },
              { type: "table", head: ["を", "で"], rows: [
                ["道を歩く", "道で遊ぶ"],
                ["川を泳いで渡る", "プールで泳ぐ"],
                ["空を飛ぶ", "空港で待つ"]
              ]},
              { type: "tip", text: "« parcourir », « traverser », « longer » → を." }
            ]},
            { title: "へ ou に ?", blocks: [
              { type: "p", text: "へ (prononcé <b>e</b>) = vers. Seulement avec les verbes de mouvement. 東京へ行く ≈ 東京に行く." },
              { type: "trap", text: "友達へ会う ❌ : une personne visée reste に." }
            ]}
          ]
        },
        {
          id: "g-nombre", level: 2, src: "L13", title: "Placer un nombre",
          summary: "Le nombre se met juste avant le verbe, pas devant le nom.",
          cards: [
            { title: "La structure", blocks: [
              { type: "rule", text: "Nom が + nombre-compteur + verbe" },
              { type: "ex", items: [
                ["日本人の友達が三人います。", "J'ai trois amis japonais."],
                ["教室に学生が12人います。", "Il y a 12 étudiants en classe."],
                ["猫が二匹いる。", "Il y a deux chats."],
                ["本を三冊買った。", "J'ai acheté trois livres."]
              ]},
              { type: "trap", text: "二人友達 ❌ → 友達二人 / 友達が二人 ✅" }
            ]}
          ]
        },
        {
          id: "g-temps", level: 2, src: "L20 · L21", title: "Le temps : moment ou durée",
          summary: "Quand (に, ごろ) ou combien de temps (rien, ぐらい).",
          cards: [
            { title: "Moment ≠ durée", blocks: [
              { type: "table", head: ["", "Moment (quand ?)", "Durée (combien ?)"], rows: [
                ["Exemple", "3時に起きた", "3時間勉強した"],
                ["Particule", "に", "aucune"],
                ["Environ", "3時ごろ", "3時間ぐらい"],
                ["Question", "何時に？", "何時間？ どのくらい？"]
              ]},
              { type: "tip", text: "Le mot contient 間 ou か月 → durée → ぐらい. Sinon → moment → ごろ." },
              { type: "trap", text: "4月 = avril · 4か月 = 4 mois. 8時のバス ≠ 8時間." }
            ]},
            { title: "Les suffixes de durée", blocks: [
              { type: "table", head: ["Min.", "Heures", "Jours", "Semaines", "Mois", "Années"], rows: [
                ["10分", "3時間", "5日間", "2週間", "3か月", "2年"]
              ]}
            ]},
            { title: "Depuis, fréquence", blocks: [
              { type: "ex", items: [
                ["日本語を1年勉強しています。", "J'étudie le japonais depuis 1 an."],
                ["3か月ぐらい京都に住んでいます。", "J'habite à Kyoto depuis environ 3 mois."],
                ["一週間に3回ジムに行きます。", "Je vais à la salle 3 fois par semaine."],
                ["一日に2回コーヒーを飲みます。", "Je bois du café 2 fois par jour."]
              ]}
            ]}
          ]
        },
        {
          id: "g-devant-nom", level: 2, src: "L14", title: "Devant un nom : les relatives",
          summary: "Ce qui peut décrire un nom, et la phrase entière devant un nom.",
          cards: [
            { title: "Qu'est-ce qui se colle au nom ?", blocks: [
              { type: "table", head: ["Avant le nom", "Liaison", "Exemple"], rows: [
                ["Nom", "の", "日本語の本"],
                ["Adjectif en い", "rien", "高い車"],
                ["Adjectif en な", "な", "静かな部屋"],
                ["Verbe", "rien", "昨日買った本"]
              ]}
            ]},
            { title: "Construire une relative", blocks: [
              { type: "list", items: [
                "Phrase complète : 図書館で本を読んだ。",
                "Retire le nom et sa particule : 図書館で読んだ",
                "Place le nom à la fin : <b>図書館で読んだ本</b>"
              ]},
              { type: "ex", items: [
                ["母が作ったケーキ", "le gâteau que ma mère a fait"],
                ["京都に住んでいる人", "les gens qui habitent à Kyoto"],
                ["先生と話している方", "la personne qui parle avec le prof"]
              ]},
              { type: "trap", text: "Verbe juste avant le nom → jamais の : 先週の見た映画 ❌ → 先週見た映画 ✅" }
            ]}
          ]
        },
        {
          id: "g-part-no", level: 2, src: "L19", title: "Particule + の",
          summary: "への, からの, までの, での, との : accrocher un complément à un nom.",
          cards: [
            { title: "Le principe", blocks: [
              { type: "table", head: ["Avec un verbe", "Devant un nom"], rows: [
                ["母へ手紙を書く", "母への手紙"],
                ["東京から来た電車", "東京からの電車"],
                ["駅まで行く道", "駅までの道"],
                ["日本で生活する", "日本での生活"],
                ["友達と約束した", "友達との約束"]
              ]},
              { type: "trap", text: "にの n'existe pas. Destination → への · moment → の seul (9時の電車) · lieu d'action → での." }
            ]},
            { title: "の seul ≠ particule + の", blocks: [
              { type: "table", head: ["の seul", "Particule + の"], rows: [
                ["東京のバス — bus de Tokyo", "東京からのバス — venant de Tokyo"],
                ["日本の生活 — mode de vie japonais", "日本での生活 — ma vie au Japon"],
                ["母の手紙 — écrite par ma mère", "母への手紙 — pour ma mère"]
              ]},
              { type: "ex", items: [
                ["駅までの道を教えてください。", "Indiquez-moi le chemin jusqu'à la gare."],
                ["あ、母からの電話だ。", "Ah, un appel de ma mère."]
              ]}
            ]}
          ]
        },
        {
          id: "g-te", level: 2, src: "S7", title: "Enchaîner avec la forme て",
          summary: "Suite d'actions, demandes polies (てください).",
          cards: [
            { title: "Enchaîner des actions", blocks: [
              { type: "p", text: "Le dernier verbe donne le temps et la politesse." },
              { type: "ex", items: [
                ["今朝7時に起きて、シャワーを浴びて、研究室に行きました。", "Ce matin, levé à 7 h, douche, puis labo."],
                ["コンビニに行って、水を買って帰った。", "Je suis allé au konbini, j'ai acheté de l'eau et je suis rentré."]
              ]}
            ]},
            { title: "Demander : 〜てください", blocks: [
              { type: "ex", items: [
                ["ちょっと待ってください。", "Attendez un instant, s'il vous plaît."],
                ["ここに名前を書いてください。", "Écrivez votre nom ici."],
                ["橋を渡ってください。", "Traversez le pont."]
              ]},
              { type: "p", text: "Formation de la forme て : voir <b>Conjugaison</b>." }
            ]}
          ]
        },
        {
          id: "g-teiru", level: 2, src: "L25", title: "ている : en cours, état, habitude",
          summary: "« être en train de », un état qui dure, une habitude.",
          cards: [
            { title: "Les 3 sens", blocks: [
              { type: "table", head: ["Sens", "Verbes typiques", "Exemple"], rows: [
                ["Action en cours", "読む, 食べる, 降る", "本を読んでいる"],
                ["État résultant", "結婚する, 住む, 知る, 着る", "結婚している"],
                ["Habitude, métier", "毎日, いつも", "銀行で働いている"]
              ]},
              { type: "ex", items: [
                ["雨が降っています。", "Il pleut."],
                ["兄は結婚していて、大阪に住んでいます。", "Mon frère est marié et habite à Osaka."],
                ["まだ食べていない。", "Je n'ai pas encore mangé."]
              ]}
            ]}
          ]
        },
        {
          id: "g-wakaru-shiru", level: 2, src: "L22", title: "Comprendre, savoir : 分かる・知る",
          summary: "分かる が = comprendre. 知る を = connaître, avec ses pièges.",
          cards: [
            { title: "分かる ou 知る ?", blocks: [
              { type: "table", head: ["", "分かる", "知る"], rows: [
                ["Sens", "comprendre", "connaître, savoir"],
                ["Particule", "が", "を"],
                ["Oui", "分かります", "知っています"],
                ["Non", "分かりません", "知りません"]
              ]},
              { type: "ex", items: [
                ["この漢字の意味が分かりますか。", "Tu comprends le sens de ce kanji ?"],
                ["山田さんを知っていますか。— いいえ、知りません。", "Tu connais Yamada ? — Non."],
                ["明日9時に来てください。— はい、分かりました。", "Venez à 9 h demain. — D'accord."]
              ]},
              { type: "trap", text: "知っていません ❌ → 知りません ✅" }
            ]}
          ]
        },
        {
          id: "g-dire", level: 2, src: "L23", title: "Parler et citer : 話す・言う",
          summary: "話す = converser. 言う + と = rapporter des paroles.",
          cards: [
            { title: "話す", blocks: [
              { type: "table", head: ["Phrase", "Sens"], rows: [
                ["友達と話す", "parler avec"],
                ["先生に話す", "parler à"],
                ["日本語で話す", "parler en japonais"],
                ["日本語を話す", "parler la langue"],
                ["プロジェクトについて話す", "parler de mon projet"]
              ]}
            ]},
            { title: "言う + と", blocks: [
              { type: "rule", text: "Phrase rapportée au NEUTRE + と + 言う" },
              { type: "ex", items: [
                ["「ありがとう」と言った。", "Il a dit « merci »."],
                ["友達は明日来ると言いました。", "Mon ami a dit qu'il viendrait demain."],
                ["先生は試験が難しいと言いました。", "Le prof a dit que l'examen était difficile."],
                ["これは日本語で何と言いますか。", "Comment dit-on ça en japonais ?"],
                ["明日来るって言ってた。", "(oral) Il a dit qu'il venait demain."]
              ]},
              { type: "trap", text: "あります / 難しいでした devant と ❌ → ある / 難しい ✅" }
            ]}
          ]
        },
        {
          id: "g-volitif", level: 2, src: "L31", title: "Proposer : « faisons… »",
          summary: "Volitif, ましょう, ましょうか, ませんか.",
          cards: [
            { title: "Les usages", blocks: [
              { type: "table", head: ["But", "Exemple"], rows: [
                ["« Faisons… »", "一緒に食べよう · 一緒に行きましょう"],
                ["Proposer son aide", "手伝いましょうか · 窓を開けようか"],
                ["Inviter (doux)", "一緒に映画館に行きませんか"],
                ["Intention", "日本で働こうと思う"]
              ]},
              { type: "tip", text: "〜ませんか est plus doux que 〜ましょう pour inviter." },
              { type: "p", text: "Formation : voir <b>Conjugaison → Le volitif</b>." }
            ]}
          ]
        },
        {
          id: "g-koto", level: 3, src: "L26", title: "Transformer un verbe en nom : の・こと",
          summary: "« J'aime nager », « mon hobby, c'est… », « je sais faire… ».",
          cards: [
            { title: "Les structures", blocks: [
              { type: "rule", text: "Verbe neutre + の / こと = un nom" },
              { type: "table", head: ["Structure", "Exemple", "Sens"], rows: [
                ["〜のが好き", "泳ぐのが好きです", "J'aime nager."],
                ["〜のは〜", "日本語を話すのは難しい", "Parler japonais, c'est dur."],
                ["趣味は〜こと", "趣味は漫画を読むことです", "Mon hobby, c'est lire des mangas."],
                ["〜ことができる", "英語を話すことができます", "Je sais parler anglais."]
              ]}
            ]},
            { title: "の ou こと ?", blocks: [
              { type: "list", items: [
                "Souvent les deux.",
                "<b>こと</b> obligatoire : 〜ことです, ことができる.",
                "<b>の</b> obligatoire : verbes de perception (走るのを見た)."
              ]},
              { type: "trap", text: "勉強するの学生 ❌ : devant un nom, pas de の." }
            ]}
          ]
        },
        {
          id: "g-adj-formes", level: 3, src: "S7", title: "Adjectifs : adverbe, devenir, qualité",
          summary: "早く (adverbe), 寒くなる (devenir), 高さ (la hauteur).",
          cards: [
            { title: "Les formes dérivées", blocks: [
              { type: "table", head: ["Forme", "Adj. い", "Adj. な"], rows: [
                ["Adverbe", "早く起きる", "静かに話す"],
                ["Devenir", "寒くなる", "静かになる"],
                ["Rendre", "可愛くする", "静かにする"],
                ["Nom (qualité)", "高さ · 可愛さ", "便利さ"]
              ]},
              { type: "p", text: "いい → よく, よさ." },
              { type: "ex", items: [
                ["この橋の長さはどのくらいですか。", "Quelle est la longueur de ce pont ?"],
                ["静かにしてください。", "Silence, s'il vous plaît."]
              ]}
            ]}
          ]
        },
        {
          id: "g-decrire", level: 2, src: "L33", upcoming: true, title: "Décrire : A は B が adjectif",
          summary: "« Tanaka est grand », « ma sœur a les cheveux longs ».",
          cards: [
            { title: "La structure", blocks: [
              { type: "rule", text: "Personne は partie du corps が adjectif" },
              { type: "ex", items: [
                ["田中さんは背が高い。", "Tanaka est grand."],
                ["姉は髪が長い。", "Ma sœur a les cheveux longs."],
                ["兄は背が高くて、髪が短いです。", "Mon frère est grand, cheveux courts."]
              ]}
            ]}
          ]
        },
        {
          id: "g-tai", level: 2, src: "L36", upcoming: true, title: "Vouloir : たい・ほしい",
          summary: "Vouloir faire (たい) ou vouloir une chose (ほしい).",
          cards: [
            { title: "たい ou ほしい ?", blocks: [
              { type: "table", head: ["", "Vouloir faire", "Vouloir une chose"], rows: [
                ["Forme", "radical ます + たい", "nom が ほしい"],
                ["Exemple", "寿司を食べたい", "新しいパソコンがほしい"]
              ]},
              { type: "trap", text: "Pour inviter, pas de 〜たいですか → 行きませんか." }
            ]}
          ]
        },
        {
          id: "g-ni-iku", level: 2, src: "L38", upcoming: true, title: "Aller faire : 〜に行く",
          summary: "Le but d'un déplacement.",
          cards: [
            { title: "La structure", blocks: [
              { type: "rule", text: "radical ます + に + 行く / 来る / 帰る" },
              { type: "ex", items: [
                ["京都にお寺を見に行きました。", "Je suis allé à Kyoto voir des temples."],
                ["友達が遊びに来た。", "Un ami est venu s'amuser."],
                ["買い物に行く。", "Aller faire les courses."]
              ]}
            ]}
          ]
        }
      ]
    },

    /* ═════════════════════════ CONJUGAISON ═════════════════════════ */
    {
      id: "conjugaison", title: "Conjugaison", icon: "活", color: "var(--c-conj)",
      desc: "Toutes les formes : verbes, adjectifs, だ / です.",
      chapters: [
        {
          id: "c-da", level: 1, src: "L1", title: "だ・です",
          summary: "Les 4 formes de « être », neutre et poli.",
          cards: [
            { title: "Les 4 formes", blocks: [
              { type: "table", head: ["", "Neutre", "Poli"], rows: [
                ["Présent", "学生だ", "学生です"],
                ["Négatif", "学生じゃない", "学生じゃないです / ではありません"],
                ["Passé", "学生だった", "学生でした"],
                ["Passé nég.", "学生じゃなかった", "学生じゃなかったです / ではありませんでした"]
              ]},
              { type: "tip", text: "Couche par couche : 学生だ → じゃない → じゃなかった → じゃなかったです." },
              { type: "p", text: "じゃ = forme orale de では." }
            ]}
          ]
        },
        {
          id: "c-groupes", level: 1, src: "L6", title: "Les 3 groupes de verbes",
          summary: "Godan, ichidan, irréguliers : comment les reconnaître.",
          cards: [
            { title: "Reconnaître le groupe", blocks: [
              { type: "table", head: ["Groupe", "Reconnaître", "Exemples"], rows: [
                ["Godan 五段", "Pas de る final, ou -aru / -uru / -oru", "書く, 飲む, 話す, 分かる"],
                ["Ichidan 一段", "る précédé de -i ou -e", "食べる, 見る, 起きる, 出る"],
                ["Irréguliers", "2 verbes", "する, 来る"]
              ]},
              { type: "trap", text: "Godan déguisés : 帰る, 入る, 知る, 走る, 切る, 要る → 帰らない, 帰った." }
            ]}
          ]
        },
        {
          id: "c-verbes", level: 1, src: "L6", title: "Les 8 formes du verbe",
          summary: "Présent, négatif, passé, passé négatif — en neutre et en poli.",
          cards: [
            { title: "Le tableau", blocks: [
              { type: "table", head: ["", "飲む", "帰る", "食べる", "する", "来る"], rows: [
                ["Présent", "飲む", "帰る", "食べる", "する", "くる"],
                ["Négatif", "飲まない", "帰らない", "食べない", "しない", "こない"],
                ["Passé", "飲んだ", "帰った", "食べた", "した", "きた"],
                ["Passé nég.", "飲まなかった", "帰らなかった", "食べなかった", "しなかった", "こなかった"],
                ["Poli", "飲みます", "帰ります", "食べます", "します", "きます"],
                ["Poli nég.", "飲みません", "帰りません", "食べません", "しません", "きません"],
                ["Poli passé", "飲みました", "帰りました", "食べました", "しました", "きました"],
                ["Poli passé nég.", "飲みませんでした", "帰りませんでした", "食べませんでした", "しませんでした", "きませんでした"]
              ]},
              { type: "tip", text: "Ichidan : on enlève る, c'est tout (起きない, 起きた)." },
              { type: "trap", text: "Passé négatif poli : ません → ませんでした. Ne pas oublier でした." }
            ]}
          ]
        },
        {
          id: "c-godan", level: 2, src: "L6", title: "Terminaisons godan et pièges",
          summary: "Le tableau des 9 terminaisons, et les exceptions.",
          cards: [
            { title: "Les terminaisons", blocks: [
              { type: "table", head: ["Fin", "う", "く", "ぐ", "す", "つ", "ぬ", "ぶ", "む", "る"], rows: [
                ["ない", "わ", "か", "が", "さ", "た", "な", "ば", "ま", "ら"],
                ["ます", "い", "き", "ぎ", "し", "ち", "に", "び", "み", "り"],
                ["た", "った", "いた", "いだ", "した", "った", "んだ", "んだ", "んだ", "った"]
              ]}
            ]},
            { title: "Les pièges", blocks: [
              { type: "list", items: [
                "行く → <b>行った</b> (jamais 行いた)",
                "う → <b>わ</b> au négatif : 買わない",
                "ある → négatif <b>ない</b>",
                "来る : くる · きます · こない · <b>きた</b> (jamais きった)",
                "Ichidan : 出る → 出た, 出ない (jamais 出った, 出らない)"
              ]}
            ]}
          ]
        },
        {
          id: "c-iru-aru", level: 1, src: "L9", title: "いる・ある",
          summary: "いる est ichidan, ある est godan (négatif ない).",
          cards: [
            { title: "Conjugaison", blocks: [
              { type: "table", head: ["", "Nég.", "Passé", "Passé nég.", "Poli", "Poli passé nég."], rows: [
                ["いる", "いない", "いた", "いなかった", "います", "いませんでした"],
                ["ある", "ない", "あった", "なかった", "あります", "ありませんでした"]
              ]}
            ]},
            { title: "Les 3 « iru »", blocks: [
              { type: "table", head: ["Verbe", "Sens", "Groupe", "Passé"], rows: [
                ["いる", "être, se trouver", "ichidan", "いた"],
                ["要る", "avoir besoin", "godan", "要った"],
                ["入る (hairu)", "entrer", "godan", "入った"]
              ]}
            ]}
          ]
        },
        {
          id: "c-adj-i", level: 2, src: "S7", title: "Les adjectifs en い",
          summary: "Ils se conjuguent tout seuls : 高い → 高かった.",
          cards: [
            { title: "Le tableau", blocks: [
              { type: "table", head: ["", "Neutre", "Poli", "いい"], rows: [
                ["Présent", "高い", "高いです", "いい"],
                ["Négatif", "高くない", "高くないです / 高くありません", "よくない"],
                ["Passé", "高かった", "高かったです", "よかった"],
                ["Passé nég.", "高くなかった", "高くなかったです / 高くありませんでした", "よくなかった"],
                ["Liaison", "高くて", "—", "よくて"]
              ]},
              { type: "rule", text: "Forme neutre d'abord, puis + です" },
              { type: "trap", text: "寒いでした ❌ → 寒かったです ✅ · 高いではありません ❌ → 高くありません ✅" }
            ]}
          ]
        },
        {
          id: "c-adj-na", level: 2, src: "L32", title: "Les adjectifs en な",
          summary: "Ils se conjuguent comme un nom, avec だ / です.",
          cards: [
            { title: "Le tableau", blocks: [
              { type: "table", head: ["", "Neutre", "Poli"], rows: [
                ["Présent", "静かだ", "静かです"],
                ["Négatif", "静かじゃない", "静かではありません"],
                ["Passé", "静かだった", "静かでした"],
                ["Passé nég.", "静かじゃなかった", "静かではありませんでした"],
                ["+ nom", "静かな部屋", ""],
                ["Liaison", "静かで", ""]
              ]},
              { type: "trap", text: "Finissent par い mais sont en な : きれい, 嫌い, 有名 → きれいな花." }
            ]},
            { title: "い ou な : comparaison", blocks: [
              { type: "table", head: ["", "い (高い)", "な (静か)"], rows: [
                ["Négatif", "高くない", "静かじゃない"],
                ["Passé", "高かった", "静かだった"],
                ["+ nom", "高い車", "静かな部屋"],
                ["Liaison", "高くて", "静かで"],
                ["Question", "高いの？", "静かなの？"]
              ]}
            ]}
          ]
        },
        {
          id: "c-te", level: 2, src: "S7", title: "La forme て",
          summary: "Mêmes règles que le passé (た → て, だ → で).",
          cards: [
            { title: "Formation", blocks: [
              { type: "table", head: ["Fin", "Forme て", "Exemples"], rows: [
                ["う・つ・る", "って", "買って · 待って · 帰って"],
                ["む・ぶ・ぬ", "んで", "飲んで · 遊んで"],
                ["く / ぐ", "いて / いで", "書いて / 泳いで"],
                ["す", "して", "話して"],
                ["Ichidan", "る → て", "食べて · 起きて · 出て"],
                ["Irréguliers", "して · きて", "勉強して · 来て"]
              ]},
              { type: "trap", text: "行く → 行って · 来る → 来て (jamais 来って)." }
            ]}
          ]
        },
        {
          id: "c-teiru", level: 2, src: "L25", title: "ている",
          summary: "Se conjugue comme いる.",
          cards: [
            { title: "Les formes", blocks: [
              { type: "table", head: ["", "Neutre", "Poli", "Oral"], rows: [
                ["Présent", "読んでいる", "読んでいます", "読んでる"],
                ["Négatif", "読んでいない", "読んでいません", "読んでない"],
                ["Passé", "読んでいた", "読んでいました", "読んでた"]
              ]},
              { type: "trap", text: "知る : négatif = 知らない / 知りません." }
            ]}
          ]
        },
        {
          id: "c-volitif", level: 2, src: "L31", title: "Le volitif",
          summary: "行こう / 行きましょう.",
          cards: [
            { title: "Formation", blocks: [
              { type: "table", head: ["Groupe", "Règle", "Neutre", "Poli"], rows: [
                ["Godan", "-u → -ou", "行こう · 飲もう · 帰ろう", "行きましょう"],
                ["Ichidan", "る → よう", "食べよう · 見よう", "食べましょう"],
                ["する", "", "しよう", "しましょう"],
                ["来る", "", "こよう", "きましょう"]
              ]}
            ]}
          ]
        },
        {
          id: "c-tai", level: 2, src: "L36", upcoming: true, title: "たい",
          summary: "Se conjugue comme un adjectif en い.",
          cards: [
            { title: "Les formes", blocks: [
              { type: "table", head: ["Présent", "Négatif", "Passé", "Passé nég."], rows: [
                ["行きたい", "行きたくない", "行きたかった", "行きたくなかった"]
              ]},
              { type: "p", text: "来る → 来たい (きたい) · する → したい." }
            ]}
          ]
        },
        {
          id: "c-reference", level: 1, src: "L24", title: "Tableau des verbes indispensables",
          summary: "Les 19 verbes les plus courants, à connaître par cœur.",
          cards: [
            { title: "Référence", blocks: [
              { type: "table", head: ["Verbe", "Sens", "Gr.", "ない", "た / て"], rows: [
                ["食べる", "manger", "2", "食べない", "食べた / て"],
                ["見る", "voir", "2", "見ない", "見た / て"],
                ["起きる", "se lever", "2", "起きない", "起きた / て"],
                ["寝る", "dormir", "2", "寝ない", "寝た / て"],
                ["出る", "sortir", "2", "出ない", "出た / て"],
                ["飲む", "boire", "1", "飲まない", "飲んだ / で"],
                ["読む", "lire", "1", "読まない", "読んだ / で"],
                ["書く", "écrire", "1", "書かない", "書いた / て"],
                ["聞く", "écouter", "1", "聞かない", "聞いた / て"],
                ["行く", "aller", "1", "行かない", "行った / て"],
                ["買う", "acheter", "1", "買わない", "買った / て"],
                ["会う", "rencontrer (に)", "1", "会わない", "会った / て"],
                ["待つ", "attendre", "1", "待たない", "待った / て"],
                ["帰る", "rentrer", "1*", "帰らない", "帰った / て"],
                ["渡る", "traverser", "1", "渡らない", "渡った / て"],
                ["分かる", "comprendre (が)", "1", "分からない", "分かった / て"],
                ["話す", "parler", "1", "話さない", "話した / して"],
                ["する", "faire", "3", "しない", "した / して"],
                ["来る", "venir", "3", "こない", "きた / きて"]
              ]},
              { type: "p", text: "1 = godan · 2 = ichidan · 3 = irrégulier · * godan déguisé." }
            ]}
          ]
        }
      ]
    },

    /* ═════════════════════════ VOCABULAIRE ═════════════════════════ */
    {
      id: "vocabulaire", title: "Vocabulaire", icon: "語", color: "var(--c-vocab)",
      desc: "Les mots par thème : nombres, famille, temps, école…",
      chapters: [
        {
          id: "v-salut", level: 1, src: "L7", title: "Salutations et politesse",
          summary: "Les expressions de tous les jours, et au travail.",
          cards: [
            { title: "Au quotidien", blocks: [
              { type: "table", head: ["Situation", "Expression", "Réponse / familier"], rows: [
                ["Matin", "おはようございます", "おはよう"],
                ["Journée / soir", "こんにちは / こんばんは", ""],
                ["Nuit", "おやすみなさい", "おやすみ"],
                ["Partir de chez soi", "いってきます", "いってらっしゃい"],
                ["Rentrer", "ただいま", "おかえり(なさい)"],
                ["Repas", "いただきます / ごちそうさまでした", ""],
                ["Remercier", "ありがとうございます", "どういたしまして"],
                ["Rencontre", "はじめまして。よろしくお願いします。", "こちらこそ"]
              ]}
            ]},
            { title: "Au travail, s'excuser", blocks: [
              { type: "table", head: ["Expression", "Quand"], rows: [
                ["失礼します", "Entrer / sortir d'une salle"],
                ["お先に失礼します", "Partir avant les autres → お疲れ様でした"],
                ["お疲れ様です", "Entre collègues en journée"],
                ["すみません", "Interpeller, petite excuse"],
                ["ごめんなさい", "Vraie excuse, avec des proches"],
                ["申し訳ありません", "Excuse très formelle"]
              ]}
            ]}
          ]
        },
        {
          id: "v-nombres", level: 1, src: "L12", title: "Les nombres",
          summary: "0 à 10, puis centaines, milliers, 万.",
          cards: [
            { title: "0 à 10", blocks: [
              { type: "table", head: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], rows: [
                ["ゼロ", "いち", "に", "さん", "よん", "ご", "ろく", "なな", "はち", "きゅう", "じゅう"]
              ]},
              { type: "p", text: "14 = じゅうよん · 40 = よんじゅう · 99 = きゅうじゅうきゅう." }
            ]},
            { title: "Grands nombres", blocks: [
              { type: "table", head: ["", "×100", "×1 000", "×10 000"], rows: [
                ["1", "ひゃく", "せん", "いちまん"],
                ["3", "さんびゃく", "さんぜん", "さんまん"],
                ["6", "ろっぴゃく", "ろくせん", "ろくまん"],
                ["8", "はっぴゃく", "はっせん", "はちまん"]
              ]},
              { type: "tip", text: "万 = 10 000 : on compte par 4 zéros. 100 000 = じゅうまん." }
            ]}
          ]
        },
        {
          id: "v-personnes", level: 1, src: "L13", title: "Compter les personnes : 人",
          summary: "ひとり, ふたり, さんにん… et les 3 lectures de 人.",
          cards: [
            { title: "Compter", blocks: [
              { type: "table", head: ["1", "2", "3", "4", "5", "7", "?"], rows: [
                ["ひとり", "ふたり", "さんにん", "よにん", "ごにん", "ななにん", "なんにん"]
              ]}
            ]},
            { title: "Les 3 lectures", blocks: [
              { type: "table", head: ["Lecture", "Usage", "Exemple"], rows: [
                ["ひと", "« une personne »", "あの人"],
                ["じん", "nationalité", "日本人, フランス人"],
                ["にん", "compteur", "三人, 何人"]
              ]}
            ]}
          ]
        },
        {
          id: "v-famille", level: 1, src: "L8 · L11", title: "La famille",
          summary: "Mots humbles pour la sienne, respectueux pour celle des autres.",
          cards: [
            { title: "Ma famille / autrui", blocks: [
              { type: "table", head: ["", "Ma famille", "Autrui"], rows: [
                ["Famille", "家族", "ご家族"],
                ["Parents", "両親", "ご両親"],
                ["Mère / Père", "母 / 父", "お母さん / お父さん"],
                ["Grand frère / sœur", "兄 / 姉", "お兄さん / お姉さん"],
                ["Petit frère / sœur", "弟 / 妹", "弟さん / 妹さん"],
                ["Grands-parents", "祖父 / 祖母", "おじいさん / おばあさん"],
                ["Oncle / Tante", "おじ / おば", "おじさん / おばさん"],
                ["Mari / Femme", "夫 / 妻", "ご主人 / 奥さん"],
                ["Enfant", "子供", "お子さん"]
              ]},
              { type: "trap", text: "おじいさん (grand-père) ≠ おじさん (oncle)." }
            ]}
          ]
        },
        {
          id: "v-ecole", level: 1, src: "L16", title: "L'école",
          summary: "Lieux, personnes, activités, verbes.",
          cards: [
            { title: "Vocabulaire", blocks: [
              { type: "table", head: ["Lieux", "Personnes", "Activités", "Verbes"], rows: [
                ["学校 école", "先生 professeur", "授業 cours", "勉強する étudier"],
                ["大学 université", "学生 étudiant", "宿題 devoirs", "教える enseigner"],
                ["教室 salle", "生徒 élève", "試験 examen", "習う apprendre"],
                ["図書館 bibliothèque", "留学生 étudiant étranger", "休み vacances", "分かる comprendre"],
                ["寮 résidence", "", "", ""]
              ]}
            ]}
          ]
        },
        {
          id: "v-calendrier", level: 1, src: "L20", title: "Jours, mois, dates",
          summary: "月曜日…, les mois, les dates irrégulières.",
          cards: [
            { title: "Jours", blocks: [
              { type: "table", head: ["Lun.", "Mar.", "Mer.", "Jeu.", "Ven.", "Sam.", "Dim."], rows: [
                ["月曜日", "火曜日", "水曜日", "木曜日", "金曜日", "土曜日", "日曜日"]
              ]}
            ]},
            { title: "Mois et dates", blocks: [
              { type: "p", text: "Mois = nombre + 月. Pièges : しがつ (avril), しちがつ (juillet), くがつ (sept.)." },
              { type: "table", head: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "14", "20"], rows: [
                ["ついたち", "ふつか", "みっか", "よっか", "いつか", "むいか", "なのか", "ようか", "ここのか", "とおか", "じゅうよっか", "はつか"]
              ]},
              { type: "ex", items: [["誕生日は5月3日です。", "Mon anniversaire est le 3 mai."]] }
            ]},
            { title: "Passé / présent / futur", blocks: [
              { type: "table", head: ["", "Passé", "Présent", "Futur", "Chaque"], rows: [
                ["Semaine", "先週", "今週", "来週", "毎週"],
                ["Mois", "先月", "今月", "来月", "毎月"],
                ["Année", "去年", "今年", "来年", "毎年"]
              ]}
            ]}
          ]
        },
        {
          id: "v-heure", level: 2, src: "L30", title: "L'heure",
          summary: "Heures, minutes (ふん / ぷん), et demie, a.m. / p.m.",
          cards: [
            { title: "Heures et minutes", blocks: [
              { type: "p", text: "Pièges : 4時 <b>よじ</b> · 7時 <b>しちじ</b> · 9時 <b>くじ</b>" },
              { type: "table", head: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], rows: [
                ["いっぷん", "にふん", "さんぷん", "よんぷん", "ごふん", "ろっぷん", "ななふん", "はっぷん", "きゅうふん", "じゅっぷん"]
              ]},
              { type: "p", text: "半 et demie · 午前 / 午後 a.m. / p.m. · 〜前 moins · ちょうど pile" },
              { type: "ex", items: [
                ["今、何時ですか。— 午後3時半です。", "Quelle heure est-il ? — 15 h 30."],
                ["6時45分に起きます。", "Je me lève à 6 h 45."]
              ]}
            ]}
          ]
        },
        {
          id: "v-metiers", level: 1, src: "L28 · L29", title: "Métiers et bureau",
          summary: "Dire son métier, le matériel de bureau.",
          cards: [
            { title: "Métiers", blocks: [
              { type: "table", head: ["Métier", "Sens", "Métier", "Sens"], rows: [
                ["会社員", "employé", "研究者", "chercheur"],
                ["エンジニア", "ingénieur", "医者", "médecin"],
                ["看護師", "infirmier", "教師", "enseignant"],
                ["弁護士", "avocat", "公務員", "fonctionnaire"]
              ]},
              { type: "ex", items: [["お仕事は何ですか。— エンジニアです。", "Votre métier ? — Ingénieur."]] },
              { type: "trap", text: "Pas de 先生 pour soi-même : 教師です." }
            ]},
            { title: "Bureau", blocks: [
              { type: "p", text: "机 · 椅子 · パソコン · 紙 · ペン · 鉛筆 · 消しゴム · ノート · はさみ · ホチキス · 本棚" }
            ]}
          ]
        },
        {
          id: "v-routine", level: 1, src: "L39", upcoming: true, title: "La routine",
          summary: "Les moments de la journée et les actions du quotidien.",
          cards: [
            { title: "Vocabulaire", blocks: [
              { type: "table", head: ["Moments", "Actions"], rows: [
                ["朝 matin", "起きる · 顔を洗う · 歯を磨く"],
                ["昼 midi", "シャワーを浴びる · お風呂に入る"],
                ["夕方 fin d'après-midi", "着替える · 出かける · 家を出る"],
                ["夜 soir", "帰る · 寝る"]
              ]},
              { type: "ex", items: [["毎朝7時に起きて、顔を洗って、朝ご飯を食べます。", "Chaque matin, levé à 7 h, visage, petit-déj."]] }
            ]}
          ]
        },
        {
          id: "v-couleurs", level: 2, src: "L34 · L35", upcoming: true, title: "Couleurs et vêtements",
          summary: "Les couleurs, et les 5 verbes « porter ».",
          cards: [
            { title: "Couleurs", blocks: [
              { type: "table", head: ["Adjectifs en い", "Noms (+ の)"], rows: [
                ["赤い · 青い", "緑 · 紫"],
                ["白い · 黒い", "ピンク · グレー"],
                ["黄色い · 茶色い", "→ 緑のシャツ"]
              ]}
            ]},
            { title: "« Porter »", blocks: [
              { type: "table", head: ["Verbe", "Pour", "Exemples"], rows: [
                ["着る", "haut du corps", "シャツ, コート"],
                ["はく", "bas, pieds", "ズボン, 靴"],
                ["かぶる", "la tête", "帽子"],
                ["かける", "lunettes", "眼鏡"],
                ["する", "accessoires", "ネクタイ, 時計"]
              ]}
            ]}
          ]
        },
        {
          id: "v-decrire", level: 2, src: "L33", upcoming: true, title: "Décrire les personnes",
          summary: "Physique et caractère.",
          cards: [
            { title: "Vocabulaire", blocks: [
              { type: "table", head: ["Physique", "Caractère"], rows: [
                ["背が高い / 低い", "優しい gentil"],
                ["髪が長い / 短い", "面白い drôle"],
                ["痩せている mince", "明るい joyeux"],
                ["眼鏡をかけている", "真面目な sérieux"]
              ]}
            ]}
          ]
        },
        {
          id: "v-voyage", level: 1, src: "L37 · L38", upcoming: true, title: "Voyage et Japon",
          summary: "Les régions, le vocabulaire du voyage.",
          cards: [
            { title: "Régions", blocks: [
              { type: "table", head: ["Région", "Repères"], rows: [
                ["北海道", "札幌, nord"], ["関東", "東京, 横浜"], ["中部", "名古屋, 富士山"],
                ["近畿 / 関西", "大阪, 京都, 奈良, 神戸"], ["九州・沖縄", "福岡, sud"]
              ]},
              { type: "p", text: "北 nord · 南 sud · 東 est · 西 ouest · 大阪出身 = originaire d'Osaka" }
            ]},
            { title: "Voyage", blocks: [
              { type: "p", text: "旅行 voyage · 観光 tourisme · 予約 réservation · 旅館 auberge · 空港 aéroport · 切符 billet · 荷物 bagages · お土産 souvenir · 地図 carte" }
            ]}
          ]
        }
      ]
    },

    /* ═════════════════════════ ÉCRITURE & PRONONCIATION ═════════════════════════ */
    {
      id: "ecriture", title: "Écriture et prononciation", icon: "字", color: "var(--c-kanji)",
      desc: "Kanji, kana, lectures, sons et rythme.",
      chapters: [
        {
          id: "e-ecritures", level: 1, src: "L5", title: "Les 3 écritures",
          summary: "Kanji = sens, hiragana = grammaire, katakana = mots étrangers.",
          cards: [
            { title: "Qui fait quoi", blocks: [
              { type: "table", head: ["Écriture", "Rôle", "Exemple"], rows: [
                ["Kanji", "Le sens", "食, 日本, 学生"],
                ["Hiragana", "Particules, terminaisons", "は, が, ます"],
                ["Katakana", "Mots étrangers", "テレビ, コーヒー"]
              ]},
              { type: "list", items: [
                "<b>Okurigana</b> : hiragana après le kanji (食べる → 食べない).",
                "<b>Furigana</b> : petits kana pour lire un kanji."
              ]}
            ]}
          ]
        },
        {
          id: "e-lectures", level: 2, src: "L5", title: "On'yomi et kun'yomi",
          summary: "Lecture chinoise dans les composés, japonaise seule.",
          cards: [
            { title: "Les deux lectures", blocks: [
              { type: "table", head: ["", "Quand", "人", "日"], rows: [
                ["音読み on", "composés", "ジン, ニン", "ニチ, ニ"],
                ["訓読み kun", "seul, + hiragana", "ひと", "ひ"]
              ]},
              { type: "ex", items: [["日本人 · 三人 · あの人", "nihonjin · sannin · ano hito"]] }
            ]}
          ]
        },
        {
          id: "e-prononciation", level: 1, src: "S7", title: "La prononciation",
          summary: "Mores, voyelles longues, っ, accent de hauteur.",
          cards: [
            { title: "Les bases", blocks: [
              { type: "table", head: ["Point", "Règle", "Exemples"], rows: [
                ["More", "1 kana = 1 temps", "に・ほ・ん (3) · コ・ー・ヒ・ー (4)"],
                ["Voyelle longue", "2 temps, change le sens", "おばさん / おばあさん"],
                ["っ", "Pause, consonne doublée", "きて / きって"],
                ["Voyelles muettes", "i, u avalés", "です → des"],
                ["Accent de hauteur", "Monte / descend", "箸 / 橋"]
              ]},
              { type: "tip", text: "Clavier AZERTY en saisie japonaise : ー = touche -." }
            ]}
          ]
        }
      ]
    }
  ],

  /* ═════════ Mes erreurs fréquentes (tirées des tests) ═════════ */
  mistakes: [
    { wrong: "友達を会った", right: "友達に会った", rule: "会う = aller vers quelqu'un → に", ch: "g-ni", count: 5 },
    { wrong: "人がたくさんあった", right: "人がたくさんいた", rule: "Ça peut partir tout seul → いる", ch: "g-iru-aru", count: 5 },
    { wrong: "四人は大阪に行った", right: "四人で大阪に行った", rule: "« à N personnes » → N人で", ch: "g-de", count: 4 },
    { wrong: "寒いでした", right: "寒かったです", rule: "Adj. い : forme neutre + です", ch: "c-adj-i", count: 4 },
    { wrong: "先週の見た映画", right: "先週見た映画", rule: "Verbe juste avant le nom → pas de の", ch: "g-devant-nom", count: 4 },
    { wrong: "寒いなの？", right: "寒いの？", rule: "なの seulement si la phrase neutre a だ", ch: "g-question", count: 3 },
    { wrong: "来る → きった", right: "来る → きた / きて", rule: "来る n'a jamais de っ", ch: "c-godan", count: 3 },
    { wrong: "部屋に寝た", right: "部屋で寝た", rule: "Action → で ; juste « être là » → に", ch: "g-lieu", count: 3 },
    { wrong: "日本にの生活", right: "日本での生活", rule: "にの n'existe pas", ch: "g-part-no", count: 3 },
    { wrong: "8時間のバス · 4か月ごろ", right: "8時のバス · 4か月ぐらい", rule: "間・か月 = durée → ぐらい ; sinon ごろ", ch: "g-temps", count: 3 },
    { wrong: "知っていません", right: "知りません", rule: "知る : non = 知らない / 知りません", ch: "g-wakaru-shiru", count: 2 },
    { wrong: "道で渡った · 家で出た", right: "道を渡った · 家を出た", rule: "Ligne traversée ou lieu quitté → を", ch: "g-wo", count: 2 },
    { wrong: "しません (passé)", right: "しませんでした", rule: "ません → ませんでした", ch: "c-verbes", count: 2 },
    { wrong: "ここで名前を書いて", right: "ここに名前を書いて", rule: "On écrit SUR un endroit → に", ch: "g-ni", count: 2 }
  ]
};
