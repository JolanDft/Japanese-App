/* ═══════════════════════════════════════════════════════════════
   Carnet de japonais — Bootcamp N5 d'Obi Senpai, regroupé par sujet.
   Une notion = un seul endroit (formation + usages).

   Chapitre : { id, title, summary, src, cards }
   Carte    : { title, blocks }
   Blocs    : p · list · rule · table {head, rows} · ex [[jp, fr]] · trap · tip
   ═══════════════════════════════════════════════════════════════ */
window.COURSE = {
  categories: [
    /* ═════════════════════════ LA PHRASE ═════════════════════════ */
    {
      id: "phrase", title: "La phrase", icon: "文", color: "var(--c-gram)",
      desc: "Construire une phrase, poser une question, décrire un nom.",
      chapters: [
        {
          id: "p-base", src: "L1 · L3 · L6", title: "Phrase de base, だ・です, questions",
          summary: "Verbe à la fin, « A est B », か / の / なの.",
          cards: [
            { title: "L'ordre des mots", blocks: [
              { type: "rule", text: "Thème は … quand → avec qui → moyen → où → objet を → VERBE" },
              { type: "list", items: [
                "Le verbe est toujours <b>en dernier</b>, identique pour toutes les personnes.",
                "Le sujet évident est omis : 学生です = « je suis étudiant »."
              ]},
              { type: "ex", items: [["昨日、友達と電車で大学に行きました。", "Hier, je suis allé à la fac en train avec un ami."]] }
            ]},
            { title: "だ・です : « A est B »", blocks: [
              { type: "table", head: ["", "Neutre", "Poli"], rows: [
                ["Présent", "学生だ", "学生です"],
                ["Négatif", "学生じゃない", "学生じゃないです / ではありません"],
                ["Passé", "学生だった", "学生でした"],
                ["Passé nég.", "学生じゃなかった", "学生じゃなかったです / ではありませんでした"]
              ]},
              { type: "tip", text: "Vaut aussi pour les adjectifs en な (静かだ, 静かじゃない…)." }
            ]},
            { title: "Poser une question", blocks: [
              { type: "table", head: ["Registre", "Nom", "Verbe / adj. い"], rows: [
                ["Poli + か", "学生ですか", "行きますか · 寒いですか"],
                ["Neutre (intonation)", "学生？", "行く？ · 寒い？"],
                ["Neutre + の (« ah bon ? »)", "学生なの？", "行くの？ · 寒いの？"]
              ]},
              { type: "rule", text: "なの seulement si la phrase neutre contient だ (暇だ → 暇なの). Sinon の seul." },
              { type: "trap", text: "寒いなの ❌ → 寒いの ✅" }
            ]}
          ]
        },
        {
          id: "p-wa-ga", src: "L2 · L4", title: "は et が",
          summary: "は = le thème (« quant à… »), が = le sujet mis en valeur.",
          cards: [
            { title: "Les usages", blocks: [
              { type: "table", head: ["は (wa)", "が"], rows: [
                ["Thème : これは本です", "Interrogatif sujet + réponse : 誰が来た？— 田中さんが来た"],
                ["Contraste : 肉は食べるが、魚は食べない", "Existence : 犬がいる"],
                ["Présentation : 私は田中です", "Scène nouvelle : あ、バスが来た"],
                ["Thème + sujet : 象は鼻が長い", "好き・分かる・ほしい・できる : 日本語が分かる"]
              ]},
              { type: "tip", text: "は met en valeur ce qui SUIT, が ce qui PRÉCÈDE. 私が田中です = « c'est moi, Tanaka »." }
            ]},
            { title: "何を ou 何が ?", blocks: [
              { type: "rule", text: "Le mot interrogatif prend la particule de la réponse. Jamais 誰は / 何は." },
              { type: "ex", items: [
                ["何を飲んだ？ ← コーヒーを飲んだ", "Qu'as-tu bu ?"],
                ["何が好き？ ← 寿司が好き", "Qu'est-ce que tu aimes ?"]
              ]}
            ]}
          ]
        },
        {
          id: "p-kosoado", src: "L27", title: "こそあど : ce, ça, là-bas",
          summary: "こ près de moi · そ près de toi · あ loin · ど question.",
          cards: [
            { title: "Le tableau", blocks: [
              { type: "table", head: ["", "こ", "そ", "あ", "ど"], rows: [
                ["Chose", "これ", "それ", "あれ", "どれ"],
                ["+ nom", "この", "その", "あの", "どの"],
                ["Lieu", "ここ", "そこ", "あそこ", "どこ"],
                ["Poli", "こちら", "そちら", "あちら", "どちら"],
                ["Genre", "こんな", "そんな", "あんな", "どんな"]
              ]},
              { type: "trap", text: "これ本 ❌ → この本 · それの車 ❌ → その車. あそこの人 ✅ (lieu + の)." }
            ]}
          ]
        },
        {
          id: "p-nom", src: "L14 · L19 · L33", title: "Décrire un nom (の, adjectifs, relatives)",
          summary: "Tout ce qui peut se placer devant un nom, et comment le relier.",
          cards: [
            { title: "Qu'est-ce qui se colle au nom ?", blocks: [
              { type: "table", head: ["Devant le nom", "Liaison", "Exemple"], rows: [
                ["Nom", "の", "日本語の先生 · 友達の本"],
                ["Adjectif en い", "rien", "高い車"],
                ["Adjectif en な", "な", "静かな部屋"],
                ["Verbe (relative)", "rien", "昨日買った本"],
                ["Particule + nom", "particule + の", "東京からのバス"]
              ]}
            ]},
            { title: "Les relatives", blocks: [
              { type: "list", items: [
                "Phrase : 図書館で本を読んだ。",
                "On retire le nom et sa particule, on le met à la fin : <b>図書館で読んだ本</b>"
              ]},
              { type: "ex", items: [
                ["母が作ったケーキ", "le gâteau que ma mère a fait"],
                ["帽子をかぶっている人", "la personne qui porte un chapeau"],
                ["先週見た映画", "le film que j'ai vu la semaine dernière"]
              ]},
              { type: "trap", text: "先週の見た映画 ❌ · かぶって人 ❌ (forme て seule) → かぶっている人." }
            ]},
            { title: "Particule + の", blocks: [
              { type: "table", head: ["Avec un verbe", "Devant un nom"], rows: [
                ["母へ手紙を書く", "母への手紙 (pour ma mère)"],
                ["日本で生活する", "日本での生活 (ma vie au Japon)"],
                ["駅まで行く", "駅までの道"],
                ["友達と約束した", "友達との約束"]
              ]},
              { type: "trap", text: "にの n'existe pas → への (destination) ou の seul (9時の電車)." }
            ]},
            { title: "Décrire une personne : A は B が", blocks: [
              { type: "ex", items: [
                ["田中さんは背が高い。", "Tanaka est grand."],
                ["姉は髪が長くて、目が大きいです。", "Ma sœur a les cheveux longs et de grands yeux."]
              ]}
            ]}
          ]
        },
        {
          id: "p-temps", src: "L10 · L13 · L20 · L21", title: "Nombres et temps dans la phrase",
          summary: "Où placer un nombre, moment ou durée, ごろ ou ぐらい.",
          cards: [
            { title: "Placer un nombre", blocks: [
              { type: "rule", text: "Nom が + nombre-compteur + verbe" },
              { type: "ex", items: [
                ["日本人の友達が三人います。", "J'ai trois amis japonais."],
                ["本を二冊買った。", "J'ai acheté deux livres."]
              ]},
              { type: "trap", text: "二人友達 ❌ → 友達二人 ✅" }
            ]},
            { title: "Moment ou durée ?", blocks: [
              { type: "table", head: ["", "Moment (quand ?)", "Durée (combien ?)"], rows: [
                ["Exemple", "3時に起きた", "3時間勉強した"],
                ["Particule", "に (sauf 今日, 毎日, 来週…)", "aucune"],
                ["Environ", "3時ごろ", "3時間ぐらい"],
                ["Question", "何時に？", "どのくらい？"]
              ]},
              { type: "tip", text: "Le mot contient 間 ou か月 → durée → ぐらい. Sinon → ごろ." }
            ]},
            { title: "Depuis, fréquence", blocks: [
              { type: "ex", items: [
                ["日本語を1年勉強しています。", "J'étudie le japonais depuis 1 an."],
                ["一週間に3回ジムに行きます。", "Je vais à la salle 3 fois par semaine."]
              ]}
            ]}
          ]
        }
      ]
    },

    /* ═════════════════════════ PARTICULES ═════════════════════════ */
    {
      id: "particules", title: "Particules", icon: "助", color: "var(--c-part)",
      desc: "を, に, で et les autres : à quoi elles servent, comment choisir.",
      chapters: [
        {
          id: "pa-wo", src: "L17 · L18", title: "を",
          summary: "L'objet, l'espace parcouru, le lieu quitté.",
          cards: [
            { title: "Les 3 usages", blocks: [
              { type: "table", head: ["Usage", "Exemples"], rows: [
                ["Objet", "本を読む · 音楽を聞く"],
                ["Parcours (une ligne)", "道を歩く · 橋を渡る"],
                ["Lieu quitté", "家を出る · 電車を降りる"]
              ]},
              { type: "trap", text: "Pas de を avec 会う (に), 分かる・好き・ほしい (が), いる・ある (が)." }
            ]},
            { title: "を ou で ?", blocks: [
              { type: "rule", text: "を = je parcours (ligne) · で = j'agis dans une zone" },
              { type: "ex", items: [["道を歩く / 道で遊ぶ", "marcher le long de la rue / jouer dans la rue"]] }
            ]}
          ]
        },
        {
          id: "pa-ni", src: "L10", title: "に",
          summary: "Un point précis : où l'on est, où l'on va, quand, à qui.",
          cards: [
            { title: "Les usages", blocks: [
              { type: "table", head: ["Usage", "Exemples"], rows: [
                ["Existence", "部屋に猫がいる · 京都に住んでいる"],
                ["Destination", "東京に行く · 駅に着く"],
                ["Moment précis", "7時に · 月曜日に · 3月15日に"],
                ["Personne visée", "友達に会う · 先生に話す"],
                ["Surface", "ここに名前を書く"]
              ]},
              { type: "trap", text: "友達を会った ❌ → 友達に会った ✅" }
            ]}
          ]
        },
        {
          id: "pa-de", src: "L18", title: "で",
          summary: "Le cadre de l'action : lieu, moyen, nombre de personnes.",
          cards: [
            { title: "Les usages", blocks: [
              { type: "table", head: ["Usage", "Exemples"], rows: [
                ["Lieu d'une action", "図書館で読む · 部屋で寝る"],
                ["Moyen, langue", "バスで行く · 日本語で書く · 箸で食べる"],
                ["« à N », seul", "三人で行った · 一人で住んでいる · 家族で"]
              ]},
              { type: "trap", text: "四人は行った ❌ (= « les quatre dont on parle ») → 四人で ✅" }
            ]},
            { title: "に ou で ?", blocks: [
              { type: "rule", text: "に = où l'on EST · で = où l'on FAIT quelque chose" },
              { type: "ex", items: [["部屋にいる / 部屋で寝る", "être dans / dormir dans sa chambre"]] },
              { type: "tip", text: "Remplace le verbe par « être » : si ça tient → に. Exception : 住む → に." }
            ]}
          ]
        },
        {
          id: "pa-autres", src: "L15 · L19 · L23", title: "へ, から, まで, と",
          summary: "Direction, origine, limite, « avec ».",
          cards: [
            { title: "Le tableau", blocks: [
              { type: "table", head: ["Particule", "Sens", "Exemple"], rows: [
                ["へ (e)", "vers (mouvement)", "東京へ行く ≈ 東京に行く"],
                ["から", "depuis, de", "フランスから来た · 9時から"],
                ["まで", "jusqu'à", "5時まで · 駅まで"],
                ["と", "avec, et (noms)", "友達と話す · 猫と犬"]
              ]},
              { type: "ex", items: [["研究室から寮まで自転車で10分かかります。", "Du labo à la résidence : 10 min à vélo."]] },
              { type: "trap", text: "と relie seulement des noms. Deux adjectifs → forme liaison (静かで, 広くて)." }
            ]}
          ]
        }
      ]
    },

    /* ═════════════════════════ VERBES & ADJECTIFS ═════════════════════════ */
    {
      id: "formes", title: "Verbes et adjectifs", icon: "活", color: "var(--c-conj)",
      desc: "Les formes, et ce qu'on en fait.",
      chapters: [
        {
          id: "f-verbes", src: "L6", title: "Les verbes : groupes et 8 formes",
          summary: "Godan, ichidan, irréguliers ; présent, négatif, passé, poli.",
          cards: [
            { title: "Reconnaître le groupe", blocks: [
              { type: "table", head: ["Groupe", "Reconnaître", "Exemples"], rows: [
                ["Godan", "pas de る, ou -aru / -uru / -oru", "書く, 飲む, 分かる"],
                ["Ichidan", "-iru / -eru", "食べる, 見る, 起きる, 出る"],
                ["Irréguliers", "", "する, 来る"]
              ]},
              { type: "trap", text: "Godan déguisés : 帰る, 入る, 知る, 走る, 切る → 帰らない, 帰った." }
            ]},
            { title: "Les 8 formes", blocks: [
              { type: "table", head: ["", "飲む (godan)", "食べる (ichidan)", "する", "来る"], rows: [
                ["Négatif", "飲まない", "食べない", "しない", "こない"],
                ["Passé", "飲んだ", "食べた", "した", "きた"],
                ["Passé nég.", "飲まなかった", "食べなかった", "しなかった", "こなかった"],
                ["Poli", "飲みます", "食べます", "します", "きます"],
                ["Poli nég.", "飲みません", "食べません", "しません", "きません"],
                ["Poli passé", "飲みました", "食べました", "しました", "きました"],
                ["Poli passé nég.", "飲みませんでした", "食べませんでした", "しませんでした", "きませんでした"]
              ]},
              { type: "tip", text: "Ichidan : on enlève る, c'est tout. ない se conjugue comme un adjectif en い (ない → なかった)." }
            ]},
            { title: "Godan : les terminaisons", blocks: [
              { type: "table", head: ["Fin", "う", "く", "ぐ", "す", "つ", "ぬ", "ぶ", "む", "る"], rows: [
                ["ない", "わ", "か", "が", "さ", "た", "な", "ば", "ま", "ら"],
                ["ます", "い", "き", "ぎ", "し", "ち", "に", "び", "み", "り"],
                ["た / て", "った", "いた", "いだ", "した", "った", "んだ", "んだ", "んだ", "った"]
              ]},
              { type: "trap", text: "行く → 行った · ある → ない · 来る → きた (jamais きった) · ません → ませんでした." }
            ]}
          ]
        },
        {
          id: "f-iru-aru", src: "L9", title: "いる・ある : « il y a », « avoir »",
          summary: "いる pour ce qui bouge tout seul, ある pour le reste.",
          cards: [
            { title: "Choisir et conjuguer", blocks: [
              { type: "rule", text: "Ça peut partir tout seul ? → いる. Sinon → ある." },
              { type: "list", items: [
                "<b>いる</b> = ichidan, comme 食べる : いない, いた, います.",
                "<b>ある</b> = godan, comme 分かる, sauf le négatif : <b>ない</b>."
              ]},
              { type: "ex", items: [
                ["公園に子供がたくさんいた。", "Il y avait beaucoup d'enfants au parc."],
                ["兄がいます。車がありません。", "J'ai un frère. Je n'ai pas de voiture."],
                ["誰もいない。", "Il n'y a personne. (も remplace が)"]
              ]},
              { type: "trap", text: "人があった ❌ → 人がいた ✅" }
            ]},
            { title: "Les 2 structures", blocks: [
              { type: "table", head: ["Structure", "Répond à", "Exemple"], rows: [
                ["Lieu に X が ある", "Qu'y a-t-il ?", "机の上に本がある"],
                ["X は Lieu に ある", "Où est X ?", "本は机の上にある"]
              ]}
            ]}
          ]
        },
        {
          id: "f-te", src: "S7 · L25", title: "La forme て (et ている)",
          summary: "Formation, enchaîner, てください, ている.",
          cards: [
            { title: "Formation", blocks: [
              { type: "p", text: "Même règle que le passé : た → <b>て</b>, だ → <b>で</b>." },
              { type: "table", head: ["Fin", "て", "Exemples"], rows: [
                ["う・つ・る", "って", "買って · 待って · かぶって"],
                ["む・ぶ・ぬ", "んで", "飲んで · 遊んで"],
                ["く / ぐ", "いて / いで", "書いて / 泳いで"],
                ["す", "して", "話して"],
                ["Ichidan", "る → て", "食べて · 着て"],
                ["Irréguliers", "", "して · きて · 行って"]
              ]}
            ]},
            { title: "Les usages", blocks: [
              { type: "table", head: ["Usage", "Exemple"], rows: [
                ["Enchaîner (« et »)", "起きて、シャワーを浴びて、出かけた"],
                ["Demander", "待ってください · ここに書いてください"],
                ["ている : en cours", "本を読んでいる (je lis)"],
                ["ている : état", "結婚している · 東京に住んでいる · 眼鏡をかけている"],
                ["ている : habitude", "毎日走っている"]
              ]},
              { type: "list", items: [
                "Le dernier verbe donne le temps et la politesse.",
                "ている se conjugue comme <b>いる</b> (ichidan) : ていない, ていた, ています. Oral : 読んでる."
              ]},
              { type: "trap", text: "Devant un nom, jamais て seul : かぶって人 ❌ → かぶっている人. 知る au négatif : 知らない (pas 知っていない)." }
            ]}
          ]
        },
        {
          id: "f-adj", src: "S7 · L32", title: "Les adjectifs (い et な)",
          summary: "い se conjugue seul, な se conjugue comme un nom (avec だ).",
          cards: [
            { title: "Côte à côte", blocks: [
              { type: "table", head: ["", "い : 高い", "な : 静か", "Exception いい"], rows: [
                ["Négatif", "高くない", "静かじゃない", "よくない"],
                ["Passé", "高かった", "静かだった", "よかった"],
                ["Passé nég.", "高くなかった", "静かじゃなかった", "よくなかった"],
                ["Poli", "+ です", "comme だ・です", "+ です"],
                ["+ nom", "高い車", "静かな部屋", "いい人"],
                ["Liaison (« et »)", "高くて", "静かで", "よくて"],
                ["Adverbe", "高く", "静かに", "よく"],
                ["Devenir", "高くなる", "静かになる", "よくなる"],
                ["Nom (qualité)", "高さ", "静かさ", "よさ"]
              ]},
              { type: "rule", text: "い : forme neutre + です. Jamais いでした, jamais だ (面白いだ ❌)." },
              { type: "trap", text: "En な malgré le い final : きれい, 嫌い, 有名. Les formes en ない (行かない) et たい (行きたい) se conjuguent comme un adjectif en い." }
            ]}
          ]
        },
        {
          id: "f-vouloir", src: "L31 · L36 · L38", title: "Vouloir, proposer, aller faire",
          summary: "たい, ほしい, volitif, ませんか, 〜に行く.",
          cards: [
            { title: "Vouloir", blocks: [
              { type: "table", head: ["", "Formation", "Exemple"], rows: [
                ["Faire", "radical ます + たい", "寿司が食べたい(です)"],
                ["Une chose", "nom が ほしい", "新しいパソコンがほしい"]
              ]},
              { type: "p", text: "たい et ほしい se conjuguent comme un adjectif en い : 行きたくない, 行きたかった." }
            ]},
            { title: "Proposer", blocks: [
              { type: "table", head: ["Forme", "Godan", "Ichidan", "Sens"], rows: [
                ["Volitif", "行こう (-u → -ou)", "食べよう", "« Allons ! »"],
                ["Poli", "行きましょう", "食べましょう", "« Allons ! »"],
                ["+ か", "持ちましょうか", "開けようか", "« Je vous… ? »"],
                ["ませんか", "行きませんか", "食べませんか", "« Ça vous dirait ? »"]
              ]},
              { type: "p", text: "する → しよう · 来る → こよう." },
              { type: "tip", text: "Pour inviter : 〜ませんか (pas 〜たいですか)." }
            ]},
            { title: "Aller faire : 〜に行く", blocks: [
              { type: "rule", text: "radical ます + に + 行く / 来る" },
              { type: "ex", items: [["京都にお寺を見に行った。", "Je suis allé à Kyoto voir des temples."]] }
            ]}
          ]
        },
        {
          id: "f-speciaux", src: "L22 · L23 · L26", title: "分かる, 知る, 言う ; の・こと",
          summary: "Comprendre / savoir, rapporter des paroles, « le fait de… ».",
          cards: [
            { title: "分かる / 知る", blocks: [
              { type: "table", head: ["", "Oui", "Non", "Particule"], rows: [
                ["分かる comprendre", "分かります", "分かりません", "が"],
                ["知る connaître", "知っています", "知りません", "を"]
              ]},
              { type: "p", text: "分かりました = « j'ai compris » ou « d'accord »." }
            ]},
            { title: "話す / 言う + と", blocks: [
              { type: "p", text: "話す : 友達と話す (avec) · 先生に話す (à) · 日本語で話す · 〜について話す" },
              { type: "rule", text: "Phrase rapportée au NEUTRE + と言う" },
              { type: "ex", items: [
                ["友達は明日来ると言った。", "Mon ami a dit qu'il viendrait demain."],
                ["これは日本語で何と言いますか。", "Comment dit-on ça en japonais ?"]
              ]}
            ]},
            { title: "Verbe → nom : の・こと", blocks: [
              { type: "table", head: ["Structure", "Exemple"], rows: [
                ["〜のが好き", "泳ぐのが好きです"],
                ["趣味は〜ことです", "趣味は漫画を読むことです"],
                ["〜ことができる", "英語を話すことができます"]
              ]}
            ]}
          ]
        },
        {
          id: "f-reference", src: "L24", title: "Tableau des verbes courants",
          summary: "La référence : groupe, ない, た.",
          cards: [
            { title: "Référence", blocks: [
              { type: "table", head: ["Verbe", "Sens", "Gr.", "ない", "た"], rows: [
                ["食べる", "manger", "2", "食べない", "食べた"],
                ["見る", "voir", "2", "見ない", "見た"],
                ["起きる", "se lever", "2", "起きない", "起きた"],
                ["寝る", "dormir", "2", "寝ない", "寝た"],
                ["出る", "sortir", "2", "出ない", "出た"],
                ["着る", "porter (haut)", "2", "着ない", "着た"],
                ["飲む", "boire", "1", "飲まない", "飲んだ"],
                ["読む", "lire", "1", "読まない", "読んだ"],
                ["書く", "écrire", "1", "書かない", "書いた"],
                ["行く", "aller", "1", "行かない", "行った"],
                ["買う", "acheter", "1", "買わない", "買った"],
                ["会う", "rencontrer (に)", "1", "会わない", "会った"],
                ["待つ", "attendre", "1", "待たない", "待った"],
                ["帰る", "rentrer", "1*", "帰らない", "帰った"],
                ["分かる", "comprendre (が)", "1", "分からない", "分かった"],
                ["話す", "parler", "1", "話さない", "話した"],
                ["する", "faire", "3", "しない", "した"],
                ["来る", "venir", "3", "こない", "きた"]
              ]},
              { type: "p", text: "1 godan · 2 ichidan · 3 irrégulier · * godan déguisé. Forme て = forme た avec て / で." }
            ]}
          ]
        }
      ]
    },

    /* ═════════════════════════ VOCABULAIRE ═════════════════════════ */
    {
      id: "vocabulaire", title: "Vocabulaire", icon: "語", color: "var(--c-vocab)",
      desc: "Les mots par thème.",
      chapters: [
        {
          id: "v-politesse", src: "L7", title: "Salutations et politesse",
          summary: "Les expressions du quotidien et du travail.",
          cards: [
            { title: "Au quotidien", blocks: [
              { type: "table", head: ["Situation", "Expression", "Réponse"], rows: [
                ["Matin / jour / soir", "おはようございます / こんにちは / こんばんは", ""],
                ["Partir / rentrer", "いってきます / ただいま", "いってらっしゃい / おかえり"],
                ["Repas", "いただきます / ごちそうさまでした", ""],
                ["Merci", "ありがとうございます", "どういたしまして"],
                ["Rencontre", "はじめまして。よろしくお願いします。", "こちらこそ"]
              ]}
            ]},
            { title: "Travail, excuses", blocks: [
              { type: "table", head: ["Expression", "Quand"], rows: [
                ["失礼します", "Entrer / sortir d'une salle"],
                ["お先に失礼します", "Partir avant les autres → お疲れ様でした"],
                ["すみません", "Interpeller, petite excuse"],
                ["ごめんなさい / 申し訳ありません", "Vraie excuse / très formelle"]
              ]}
            ]}
          ]
        },
        {
          id: "v-nombres", src: "L12 · L13 · L30", title: "Nombres, personnes, heure",
          summary: "Compter, compter les gens, dire l'heure.",
          cards: [
            { title: "Nombres", blocks: [
              { type: "table", head: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], rows: [
                ["いち", "に", "さん", "よん", "ご", "ろく", "なな", "はち", "きゅう", "じゅう"]
              ]},
              { type: "p", text: "百 ひゃく (300 さんびゃく, 600 ろっぴゃく, 800 はっぴゃく) · 千 せん (3000 さんぜん, 8000 はっせん) · 万 = 10 000" }
            ]},
            { title: "Personnes : 人", blocks: [
              { type: "p", text: "ひとり · ふたり · さんにん · よにん · ごにん … なんにん" },
              { type: "p", text: "人 se lit ひと (une personne), じん (nationalité : 日本人), にん (compteur)." }
            ]},
            { title: "L'heure", blocks: [
              { type: "p", text: "Pièges : 4時 <b>よじ</b> · 7時 <b>しちじ</b> · 9時 <b>くじ</b>. Minutes : ふん / ぷん (1 いっぷん, 3 さんぷん, 6 ろっぷん, 10 じゅっぷん)." },
              { type: "p", text: "半 et demie · 午前 / 午後 · ちょうど pile" },
              { type: "ex", items: [["午後3時半です。", "Il est 15 h 30."]] }
            ]}
          ]
        },
        {
          id: "v-calendrier", src: "L20 · L21", title: "Calendrier et durées",
          summary: "Jours, mois, dates, semaine dernière / prochaine.",
          cards: [
            { title: "Jours et dates", blocks: [
              { type: "p", text: "月曜日 · 火曜日 · 水曜日 · 木曜日 · 金曜日 · 土曜日 · 日曜日 · 何曜日" },
              { type: "p", text: "Mois = nombre + 月 : しがつ (avril), しちがつ (juillet), くがつ (sept.)" },
              { type: "table", head: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "14", "20"], rows: [
                ["ついたち", "ふつか", "みっか", "よっか", "いつか", "むいか", "なのか", "ようか", "ここのか", "とおか", "じゅうよっか", "はつか"]
              ]}
            ]},
            { title: "Passé / présent / futur", blocks: [
              { type: "table", head: ["", "Avant", "Ce…", "Prochain", "Chaque"], rows: [
                ["Semaine", "先週", "今週", "来週", "毎週"],
                ["Mois", "先月", "今月", "来月", "毎月"],
                ["Année", "去年", "今年", "来年", "毎年"]
              ]},
              { type: "p", text: "Durées : 10分 · 3時間 · 5日間 · 2週間 · 3か月 · 2年" }
            ]}
          ]
        },
        {
          id: "v-personnes", src: "L8 · L11 · L28 · L33", title: "Famille, métiers, décrire",
          summary: "Parler des gens.",
          cards: [
            { title: "Famille (moi / autrui)", blocks: [
              { type: "table", head: ["", "Ma famille", "Autrui"], rows: [
                ["Mère / Père", "母 / 父", "お母さん / お父さん"],
                ["Grand frère / sœur", "兄 / 姉", "お兄さん / お姉さん"],
                ["Petit frère / sœur", "弟 / 妹", "弟さん / 妹さん"],
                ["Grands-parents", "祖父 / 祖母", "おじいさん / おばあさん"],
                ["Mari / Femme", "夫 / 妻", "ご主人 / 奥さん"]
              ]}
            ]},
            { title: "Métiers", blocks: [
              { type: "p", text: "会社員 employé · エンジニア · 研究者 chercheur · 医者 médecin · 教師 enseignant · 学生" },
              { type: "ex", items: [["お仕事は何ですか。— エンジニアです。", "Votre métier ? — Ingénieur."]] }
            ]},
            { title: "Décrire", blocks: [
              { type: "table", head: ["Physique", "Caractère"], rows: [
                ["背が高い / 低い", "優しい gentil · 面白い drôle"],
                ["髪が長い / 短い", "明るい joyeux · 親切な aimable"],
                ["痩せている / 太っている", "真面目な sérieux"]
              ]}
            ]}
          ]
        },
        {
          id: "v-vetements", src: "L34 · L35", title: "Couleurs et vêtements",
          summary: "6 couleurs en い, les autres + の ; les verbes « porter ».",
          cards: [
            { title: "Couleurs", blocks: [
              { type: "rule", text: "Seulement 6 en い : 赤い 青い 白い 黒い 黄色い 茶色い. Les autres = nom + の." },
              { type: "ex", items: [
                ["赤い車 · 緑のセーター · ピンクの靴", "voiture rouge · pull vert · chaussures roses"],
                ["青が好きです。", "J'aime le bleu. (couleur = nom)"]
              ]},
              { type: "trap", text: "緑いシャツ ❌ · 白いの帽子 ❌ · jamais な avec une couleur." }
            ]},
            { title: "« Porter »", blocks: [
              { type: "table", head: ["Verbe", "Pour", "Exemples"], rows: [
                ["着る", "haut du corps", "シャツ, コート"],
                ["はく", "bas, pieds", "ズボン, スカート, 靴"],
                ["かぶる", "tête", "帽子"],
                ["かける", "lunettes", "眼鏡"],
                ["する", "accessoires", "ネクタイ, 時計"]
              ]},
              { type: "p", text: "Toujours en ている pour décrire : 帽子をかぶっている人." }
            ]}
          ]
        },
        {
          id: "v-lieux", src: "L16 · L29 · L37 · L39", title: "École, bureau, quotidien, Japon",
          summary: "Lieux et objets de tous les jours.",
          cards: [
            { title: "École et bureau", blocks: [
              { type: "p", text: "学校 · 大学 · 教室 · 図書館 · 寮 · 授業 cours · 宿題 devoirs · 試験 examen · 勉強する · 習う apprendre" },
              { type: "p", text: "机 · 椅子 · パソコン · 紙 · ペン · 鉛筆 · ノート · 本棚" }
            ]},
            { title: "Journée", blocks: [
              { type: "p", text: "朝 · 昼 · 夕方 · 夜 · 起きる · 顔を洗う · 歯を磨く · シャワーを浴びる · 出かける · 寝る" }
            ]},
            { title: "Japon et voyage", blocks: [
              { type: "p", text: "北海道 · 関東 (東京) · 関西 (大阪, 京都, 奈良) · 九州 · 〜出身 originaire de" },
              { type: "p", text: "旅行 · 観光 · 予約 · 空港 · 切符 · 荷物 · お土産" }
            ]}
          ]
        }
      ]
    }
  ],

  /* ═════════ Mes erreurs fréquentes (tirées des tests) ═════════ */
  mistakes: [
    { wrong: "友達を会った", right: "友達に会った", rule: "会う → に", ch: "pa-ni", count: 5 },
    { wrong: "人がたくさんあった", right: "人がたくさんいた", rule: "Ça bouge tout seul → いる", ch: "f-iru-aru", count: 5 },
    { wrong: "四人は大阪に行った", right: "四人で大阪に行った", rule: "« à N personnes » → N人で", ch: "pa-de", count: 4 },
    { wrong: "寒いでした", right: "寒かったです", rule: "Adj. い : neutre + です", ch: "f-adj", count: 4 },
    { wrong: "先週の見た映画", right: "先週見た映画", rule: "Verbe avant le nom → pas de の", ch: "p-nom", count: 4 },
    { wrong: "寒いなの？", right: "寒いの？", rule: "なの seulement si だ", ch: "p-base", count: 3 },
    { wrong: "来る → きった", right: "来る → きた / きて", rule: "来る n'a jamais de っ", ch: "f-verbes", count: 3 },
    { wrong: "部屋に寝た", right: "部屋で寝た", rule: "Action → で", ch: "pa-de", count: 3 },
    { wrong: "日本にの生活", right: "日本での生活", rule: "にの n'existe pas", ch: "p-nom", count: 3 },
    { wrong: "8時間のバス · 4か月ごろ", right: "8時のバス · 4か月ぐらい", rule: "間・か月 = durée → ぐらい", ch: "p-temps", count: 3 },
    { wrong: "帽子をかぶって人", right: "帽子をかぶっている人", rule: "Devant un nom → ている", ch: "f-te", count: 2 },
    { wrong: "緑いシャツ · 白いの帽子", right: "緑のシャツ · 白い帽子", rule: "6 couleurs en い ; jamais い + の", ch: "v-vetements", count: 2 },
    { wrong: "知っていません", right: "知りません", rule: "知る : non = 知らない", ch: "f-speciaux", count: 2 },
    { wrong: "道で渡った · 家で出た", right: "道を渡った · 家を出た", rule: "Parcours ou lieu quitté → を", ch: "pa-wo", count: 2 },
    { wrong: "しません (passé)", right: "しませんでした", rule: "ません → ませんでした", ch: "f-verbes", count: 2 },
    { wrong: "面白いだ", right: "面白い", rule: "Adj. い : jamais だ", ch: "f-adj", count: 1 }
  ]
};
