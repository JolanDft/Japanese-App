/* Contenu du cours — Bootcamp N5 (Obi Senpai), étoffé.
   Types de blocs :
   p     : texte court
   list  : liste à puces
   rule  : formule encadrée
   table : { head:[...], rows:[[...]] }
   ex    : exemples [[japonais, français], ...]
   trap  : piège ⚠️
   tip   : astuce 💡
   Tags de carte : gram, conj, vocab, kanji, pron
*/
window.COURSE = {
  level: "N5",
  sections: [
    /* ───────────────────────── SECTION 1 ───────────────────────── */
    {
      id: "s1", num: 1, title: "Les concepts clés", status: "validated", validated: "26/10",
      lessons: [
        {
          id: "l1", num: "L1", title: "だ・です — « être »",
          cards: [
            { title: "A est B", tag: "gram", blocks: [
              { type: "p", text: "Nom (ou adjectif en な) + <b>だ</b> / <b>です</b>, toujours en fin de phrase. だ = neutre (amis, famille, écrit), です = poli." },
              { type: "p", text: "Le sujet évident est omis." },
              { type: "ex", items: [
                ["学生です。", "Je suis étudiant."],
                ["田中さんは先生だ。", "Tanaka est professeur."],
                ["これは本です。", "Ceci est un livre."]
              ]}
            ]},
            { title: "Les 4 formes", tag: "conj", blocks: [
              { type: "table", head: ["", "Neutre", "Poli"], rows: [
                ["Présent", "先生だ", "先生です"],
                ["Négatif", "先生じゃない", "先生じゃないです / 先生ではありません"],
                ["Passé", "先生だった", "先生でした"],
                ["Passé nég.", "先生じゃなかった", "先生じゃなかったです / 先生ではありませんでした"]
              ]},
              { type: "tip", text: "Construire couche par couche : 日本人だ → 日本人じゃない → 日本人じゃなかった → 日本人じゃなかったです." },
              { type: "p", text: "じゃ = forme orale de では (plus soutenu). じゃない se conjugue comme un adjectif en い (ない → なかった)." }
            ]}
          ]
        },
        {
          id: "l2", num: "L2", title: "が — le sujet",
          cards: [
            { title: "Quand utiliser が", tag: "gram", blocks: [
              { type: "p", text: "が marque le sujet et met en valeur <b>ce qui est devant lui</b> : l'information nouvelle (« c'est X qui… »)." },
              { type: "table", head: ["Cas", "Exemple"], rows: [
                ["Mot interrogatif sujet + sa réponse", "誰が来ましたか。— 田中さんが来ました。"],
                ["Existence (いる・ある)", "犬がいる。Il y a un chien."],
                ["Scène nouvelle", "あ、バスが来た！"],
                ["Sujet dans une phrase à thème", "象は鼻が長い。"],
                ["« Objet » de 好き・嫌い・分かる・欲しい・できる", "日本語が分かる。寿司が好き。"]
              ]}
            ]},
            { title: "何を ou 何が ?", tag: "gram", blocks: [
              { type: "rule", text: "何 prend la particule qu'aurait la réponse." },
              { type: "ex", items: [
                ["コーヒーを飲んだ → 何を飲んだ？", "Qu'as-tu bu ?"],
                ["事故が起きた → 何が起きた？", "Que s'est-il passé ?"],
                ["寿司が好き → 何が好き？", "Qu'est-ce que tu aimes ?"],
                ["英語が分かる → 何が分かる？", "Qu'est-ce que tu comprends ?"]
              ]},
              { type: "trap", text: "Jamais 誰は / 何は : un mot interrogatif n'est jamais le thème." }
            ]}
          ]
        },
        {
          id: "l3", num: "L3", title: "か — poser une question",
          cards: [
            { title: "Former une question", tag: "gram", blocks: [
              { type: "p", text: "On ajoute か en fin de phrase, sans changer l'ordre. Le mot interrogatif prend la place de la réponse." },
              { type: "ex", items: [
                ["これはペンですか。", "Est-ce un stylo ?"],
                ["トイレはどこですか。", "Où sont les toilettes ?"],
                ["飲みましたか。", "Tu as bu ? (jamais 飲みましたですか)"]
              ]}
            ]},
            { title: "Les registres", tag: "gram", blocks: [
              { type: "table", head: ["Registre", "Nom", "Verbe", "Nuance"], rows: [
                ["Poli", "学生ですか", "行きますか", "Question normale"],
                ["Neutre", "学生？", "行く？", "Intonation montante"],
                ["Neutre + の", "学生なの？", "行くの？", "« Ah bon, tu… ? » (réaction)"],
                ["Neutre + か", "学生か？", "行くか？", "Brusque. だか n'existe pas"]
              ]}
            ]},
            { title: "の ou なの ?", tag: "gram", blocks: [
              { type: "rule", text: "な = だ transformé. J'entends だ dans la phrase neutre → なの. Sinon → の." },
              { type: "table", head: ["Phrase neutre", "だ ?", "Question"], rows: [
                ["暇だ", "oui", "暇なの？"],
                ["学生だ", "oui", "学生なの？"],
                ["寒い", "non", "寒いの？"],
                ["行く", "non", "行くの？"],
                ["学生だった", "だった reste", "学生だったの？"]
              ]},
              { type: "trap", text: "Jamais な après un verbe ou un adjectif en い : 寒いなの ❌ → 寒いの ✅" }
            ]}
          ]
        },
        {
          id: "l4", num: "L4", title: "は — le thème (et は ou が)",
          cards: [
            { title: "Les 3 usages de は", tag: "gram", blocks: [
              { type: "p", text: "は (prononcé <b>wa</b>) = « quant à X… ». Met en valeur <b>ce qui vient après</b>." },
              { type: "table", head: ["Usage", "Exemple"], rows: [
                ["Thème", "これは本です。"],
                ["Contraste", "肉は食べますが、魚は食べません。"],
                ["Thème + sujet", "象は鼻が長い。"]
              ]},
              { type: "p", text: "Le thème n'est pas forcément le sujet : 今日は暑い (aujourd'hui, il fait chaud)." }
            ]},
            { title: "は ou が ?", tag: "gram", blocks: [
              { type: "table", head: ["", "私は田中です", "私が田中です"], rows: [
                ["Sens", "Moi, je suis Tanaka", "C'est moi, Tanaka"],
                ["Info nouvelle", "le nom", "la personne"],
                ["Situation", "On se présente", "On cherche Tanaka, je lève la main"]
              ]},
              { type: "list", items: [
                "Mot interrogatif sujet et sa réponse → <b>が</b>",
                "Situation nouvelle, « il y a… » → <b>が</b>",
                "Sujet déjà connu, présentation, contraste → <b>は</b>"
              ]}
            ]}
          ]
        },
        {
          id: "l5", num: "L5", title: "Les kanji",
          cards: [
            { title: "Les 3 écritures", tag: "kanji", blocks: [
              { type: "table", head: ["Écriture", "Rôle", "Exemple"], rows: [
                ["Kanji", "Le sens : noms, radicaux", "食, 日本, 学生"],
                ["Hiragana", "La grammaire : particules, terminaisons", "は, が, ます"],
                ["Katakana", "Mots étrangers (voyelle longue = ー)", "テレビ, コーヒー"]
              ]}
            ]},
            { title: "On'yomi / kun'yomi", tag: "kanji", blocks: [
              { type: "table", head: ["", "Origine", "Quand", "人"], rows: [
                ["音読み on", "chinoise", "composés", "ジン (日本人), ニン (三人)"],
                ["訓読み kun", "japonaise", "seul, ou + hiragana", "ひと"]
              ]},
              { type: "list", items: [
                "<b>Okurigana</b> : hiragana après le kanji, porteurs de la conjugaison (食べる → 食べない).",
                "<b>Furigana</b> : petits kana au-dessus d'un kanji pour la lecture."
              ]}
            ]}
          ]
        },
        {
          id: "l6", num: "L6", title: "Les verbes — 3 groupes, 8 formes",
          cards: [
            { title: "Reconnaître le groupe", tag: "conj", blocks: [
              { type: "table", head: ["Groupe", "Reconnaître", "Exemples"], rows: [
                ["Godan 五段", "Pas de る final, ou -aru / -uru / -oru", "書く, 飲む, 話す, 分かる"],
                ["Ichidan 一段", "る précédé de -i ou -e", "食べる, 見る, 起きる, 寝る"],
                ["Irréguliers", "2 verbes", "する, 来る"]
              ]},
              { type: "trap", text: "Godan déguisés en -iru / -eru : 帰る, 入る, 知る, 走る, 切る, 要る → 帰らない, 帰った." },
              { type: "p", text: "Deux temps : non-passé (présent + futur : 明日行く) et passé." }
            ]},
            { title: "Les 8 formes", tag: "conj", blocks: [
              { type: "table", head: ["", "飲む", "帰る", "食べる", "する", "来る"], rows: [
                ["Dictionnaire", "飲む", "帰る", "食べる", "する", "くる"],
                ["Négatif", "飲まない", "帰らない", "食べない", "しない", "こない"],
                ["Passé", "飲んだ", "帰った", "食べた", "した", "きた"],
                ["Passé nég.", "飲まなかった", "帰らなかった", "食べなかった", "しなかった", "こなかった"],
                ["Poli", "飲みます", "帰ります", "食べます", "します", "きます"],
                ["Poli nég.", "飲みません", "帰りません", "食べません", "しません", "きません"],
                ["Poli passé", "飲みました", "帰りました", "食べました", "しました", "きました"],
                ["Poli passé nég.", "飲みませんでした", "帰りませんでした", "食べませんでした", "しませんでした", "きませんでした"]
              ]},
              { type: "tip", text: "Ichidan : on enlève る, c'est tout. 起きない, 起きた (jamais 起きらない)." }
            ]},
            { title: "Terminaisons godan", tag: "conj", blocks: [
              { type: "table", head: ["Fin", "う", "く", "ぐ", "す", "つ", "ぬ", "ぶ", "む", "る"], rows: [
                ["-a (ない)", "わ", "か", "が", "さ", "た", "な", "ば", "ま", "ら"],
                ["-i (ます)", "い", "き", "ぎ", "し", "ち", "に", "び", "み", "り"],
                ["た", "った", "いた", "いだ", "した", "った", "んだ", "んだ", "んだ", "った"]
              ]},
              { type: "trap", text: "行く → 行った (jamais 行いた) · う → わ au négatif (買わない) · ある → ない · 来る → くる / きます / こない / きた." }
            ]}
          ]
        }
      ]
    },

    /* ───────────────────────── SECTION 3 ───────────────────────── */
    {
      id: "s3", num: 3, title: "Vocabulaire de base et に", status: "validated", validated: "28/10",
      lessons: [
        {
          id: "l7", num: "L7", title: "Salutations et expressions",
          cards: [
            { title: "Au quotidien", tag: "vocab", blocks: [
              { type: "table", head: ["Situation", "Expression", "Réponse / familier"], rows: [
                ["Matin", "おはようございます", "おはよう"],
                ["Journée / soir", "こんにちは / こんばんは", "—"],
                ["Nuit", "おやすみなさい", "おやすみ"],
                ["Partir de chez soi", "いってきます", "いってらっしゃい"],
                ["Rentrer", "ただいま", "おかえり(なさい)"],
                ["Repas", "いただきます / ごちそうさまでした", "—"],
                ["Remercier", "ありがとうございます", "どういたしまして"],
                ["Rencontre", "はじめまして。よろしくお願いします。", "こちらこそ"]
              ]}
            ]},
            { title: "Au travail, s'excuser", tag: "vocab", blocks: [
              { type: "table", head: ["Expression", "Quand"], rows: [
                ["失礼します", "Entrer / sortir d'une salle, d'un bureau"],
                ["お先に失礼します", "Partir avant les autres → réponse : お疲れ様でした"],
                ["お疲れ様です", "Salutation entre collègues en journée"],
                ["すみません", "Interpeller, petite excuse, merci pour le dérangement"],
                ["ごめんなさい / ごめん", "Vraie excuse, plutôt avec des proches"],
                ["申し訳ありません", "Excuse très formelle"]
              ]}
            ]}
          ]
        },
        {
          id: "l8", num: "L8 + L11", title: "La famille",
          cards: [
            { title: "Ma famille / celle des autres", tag: "vocab", blocks: [
              { type: "p", text: "Mots humbles pour sa famille, respectueux (お〜さん) pour celle des autres." },
              { type: "table", head: ["", "Ma famille", "Autrui"], rows: [
                ["Famille", "家族", "ご家族"],
                ["Parents", "両親", "ご両親"],
                ["Mère / Père", "母 / 父", "お母さん / お父さん"],
                ["Grand frère / sœur", "兄 / 姉", "お兄さん / お姉さん"],
                ["Petit frère / sœur", "弟 / 妹", "弟さん / 妹さん"],
                ["Grand-père / mère", "祖父 / 祖母", "おじいさん / おばあさん"],
                ["Oncle / Tante", "おじ / おば", "おじさん / おばさん"],
                ["Mari / Femme", "夫 / 妻", "ご主人 / 奥さん"],
                ["Enfant", "子供", "お子さん"]
              ]},
              { type: "ex", items: [
                ["何人家族ですか。— 4人家族です。", "Vous êtes combien ? — 4."],
                ["お母さんは先生ですか。— いいえ、母は医者です。", "Votre mère est prof ? — Non, ma mère est médecin."]
              ]},
              { type: "trap", text: "おじいさん (grand-père) ≠ おじさん (oncle) · おばあさん ≠ おばさん. Pour la famille d'autrui : お兄さん, pas 兄さん." }
            ]}
          ]
        },
        {
          id: "l9", num: "L9", title: "いる・ある — « il y a », « avoir »",
          cards: [
            { title: "いる ou ある ?", tag: "gram", blocks: [
              { type: "rule", text: "Ça peut partir tout seul ? → いる. Sinon → ある." },
              { type: "table", head: ["いる", "ある"], rows: [
                ["Humains, animaux, insectes", "Objets, plantes, bâtiments"],
                ["Robot autonome, taxi qui attend", "Événements (テストがある), idées"]
              ]},
              { type: "ex", items: [
                ["人がたくさんいる。", "Il y a beaucoup de monde."],
                ["兄がいます。", "J'ai un grand frère."],
                ["車がありません。", "Je n'ai pas de voiture."],
                ["誰もいない。", "Il n'y a personne. (も remplace が)"]
              ]},
              { type: "trap", text: "人があった ❌ → 人がいた ✅ · 誰もがいない ❌ → 誰もいない ✅" }
            ]},
            { title: "Les 2 structures", tag: "gram", blocks: [
              { type: "table", head: ["Structure", "Question implicite", "Exemple"], rows: [
                ["Lieu に X が いる・ある", "Qu'y a-t-il ici ?", "机の上に本があります。"],
                ["X は Lieu に いる・ある", "Où est X ?", "本は机の上にあります。"]
              ]}
            ]},
            { title: "Conjugaison", tag: "conj", blocks: [
              { type: "table", head: ["", "Nég.", "Passé", "Passé nég.", "Poli", "Poli passé nég."], rows: [
                ["いる (ichidan)", "いない", "いた", "いなかった", "います", "いませんでした"],
                ["ある (godan)", "ない", "あった", "なかった", "あります", "ありませんでした"]
              ]},
              { type: "table", head: ["Les 3 « iru »", "Sens", "Groupe", "Passé"], rows: [
                ["いる", "être, se trouver", "ichidan", "いた"],
                ["要る", "avoir besoin", "godan", "要った"],
                ["入る (hairu)", "entrer", "godan", "入った"]
              ]}
            ]}
          ]
        },
        {
          id: "l10", num: "L10", title: "に — un point précis",
          cards: [
            { title: "Les usages de に", tag: "gram", blocks: [
              { type: "table", head: ["Usage", "Exemples"], rows: [
                ["Lieu d'existence", "部屋に猫がいる · 京都に住んでいる"],
                ["Moment précis", "7時に起きる · 月曜日にテストがある"],
                ["Destination", "東京に行く · 家に帰る · 駅に着く"],
                ["Personne visée", "友達に会う · 先生に話す"]
              ]},
              { type: "trap", text: "会う prend toujours に : 友達を会った ❌ → 友達に会った ✅" }
            ]},
            { title: "に avec le temps ?", tag: "gram", blocks: [
              { type: "table", head: ["Avec に (absolu)", "Sans に (relatif)"], rows: [
                ["7時に, 10月に", "今日, 明日, 昨日, 今"],
                ["2027年に, 月曜日に", "毎日, 毎朝, 毎週"],
                ["3月15日に", "来週, 先月, 去年"]
              ]}
            ]},
            { title: "に ou で ?", tag: "gram", blocks: [
              { type: "rule", text: "に = où l'on EST (ou arrive). で = où l'on FAIT quelque chose." },
              { type: "ex", items: [
                ["部屋にいる。", "Je suis dans ma chambre."],
                ["部屋で寝る。", "Je dors dans ma chambre."],
                ["日本で働く。", "Je travaille au Japon."]
              ]},
              { type: "tip", text: "Test : remplace le verbe par « être ». Si le sens tient → に. Sinon → で. Exception : 住む prend に." }
            ]}
          ]
        }
      ]
    },

    /* ───────────────────────── SECTION 4 ───────────────────────── */
    {
      id: "s4", num: 4, title: "Chiffres et particules", status: "validated", validated: "29/10",
      lessons: [
        {
          id: "l12", num: "L12", title: "Les chiffres",
          cards: [
            { title: "0 à 10", tag: "vocab", blocks: [
              { type: "table", head: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], rows: [
                ["ゼロ", "いち", "に", "さん", "よん", "ご", "ろく", "なな", "はち", "きゅう", "じゅう"]
              ]},
              { type: "p", text: "On évite し (死, la mort) et く (苦, la souffrance). 14 = じゅうよん · 40 = よんじゅう · 99 = きゅうじゅうきゅう." }
            ]},
            { title: "Grands nombres", tag: "vocab", blocks: [
              { type: "table", head: ["", "×100", "×1 000", "×10 000"], rows: [
                ["1", "ひゃく", "せん", "いちまん"],
                ["3", "さんびゃく", "さんぜん", "さんまん"],
                ["6", "ろっぴゃく", "ろくせん", "ろくまん"],
                ["8", "はっぴゃく", "はっせん", "はちまん"]
              ]},
              { type: "tip", text: "万 = 10 000 : paquets de 4 zéros. 100 000 = じゅうまん · 1 000 000 = ひゃくまん." },
              { type: "ex", items: [["いくらですか。— 2600円です。", "Combien ? — 2 600 yens."]] }
            ]}
          ]
        },
        {
          id: "l13", num: "L13", title: "人 — les personnes",
          cards: [
            { title: "Compter les personnes", tag: "vocab", blocks: [
              { type: "table", head: ["1", "2", "3", "4", "5", "7", "?"], rows: [
                ["ひとり", "ふたり", "さんにん", "よにん", "ごにん", "ななにん", "なんにん"]
              ]},
              { type: "table", head: ["Lecture", "Usage", "Exemple"], rows: [
                ["ひと", "« une personne »", "あの人"],
                ["じん", "nationalité", "日本人, フランス人"],
                ["にん", "compteur", "三人, 何人"]
              ]}
            ]},
            { title: "Place du nombre", tag: "gram", blocks: [
              { type: "rule", text: "Nom が + nombre-compteur + verbe" },
              { type: "ex", items: [
                ["日本人の友達が三人います。", "J'ai trois amis japonais."],
                ["教室に学生が12人います。", "Il y a 12 étudiants en classe."],
                ["猫が二匹いる。", "Il y a deux chats."]
              ]},
              { type: "trap", text: "Le nombre ne se colle pas devant le nom : 二人友達 ❌ → 友達二人 / 友達が二人 ✅" }
            ]}
          ]
        },
        {
          id: "l14", num: "L14", title: "の — relier deux noms",
          cards: [
            { title: "Les usages de の", tag: "gram", blocks: [
              { type: "table", head: ["Usage", "Exemple", "Sens"], rows: [
                ["Possession", "私の本", "mon livre"],
                ["Précision", "日本語の先生", "prof de japonais"],
                ["Apposition", "友達の田中さん", "mon ami Tanaka"],
                ["« le mien »", "これは私のです", "c'est le mien"]
              ]},
              { type: "tip", text: "Empiler du plus large au plus précis : 友達の日本語の先生. Entre deux noms, toujours の." }
            ]},
            { title: "Ce qui précède un nom", tag: "gram", blocks: [
              { type: "table", head: ["Avant le nom", "Liaison", "Exemple"], rows: [
                ["Nom", "の", "日本語の本"],
                ["Verbe", "rien", "昨日買った本"],
                ["Adjectif en い", "rien", "高い車"],
                ["Adjectif en な", "な", "静かな部屋"]
              ]}
            ]},
            { title: "Les relatives", tag: "gram", blocks: [
              { type: "p", text: "Une phrase entière devant un nom, verbe au neutre." },
              { type: "list", items: [
                "Phrase complète : 図書館で本を読んだ。",
                "Retire le nom et sa particule : 図書館で読んだ",
                "Place le nom à la fin : <b>図書館で読んだ本</b>"
              ]},
              { type: "ex", items: [
                ["母が作ったケーキ", "le gâteau que ma mère a fait"],
                ["京都に住んでいる人", "les gens qui habitent à Kyoto"],
                ["先週見た映画", "le film que j'ai vu la semaine dernière"]
              ]},
              { type: "trap", text: "Verbe juste avant le nom → jamais の. 先週の見た映画 ❌ · 勉強するの学生 ❌. Sujet de la relative : が (ou の), jamais は." }
            ]}
          ]
        },
        {
          id: "l15", num: "L15", title: "から — l'origine (et まで)",
          cards: [
            { title: "から et まで", tag: "gram", blocks: [
              { type: "table", head: ["Usage", "Exemple"], rows: [
                ["Lieu d'origine", "フランスから来ました。"],
                ["Personne", "母から手紙をもらいました。"],
                ["Départ dans le temps", "授業は9時からです。"],
                ["De… à…", "9時から5時まで働きます。"]
              ]},
              { type: "ex", items: [
                ["研究室から寮まで自転車で10分かかります。", "Du labo à la résidence, 10 min à vélo."],
                ["京都から東京までどのくらいかかりますか。", "Kyoto–Tokyo, ça prend combien de temps ?"]
              ]}
            ]}
          ]
        }
      ]
    },

    /* ───────────────────────── SECTION 5 ───────────────────────── */
    {
      id: "s5", num: 5, title: "を, で, へ", status: "validated", validated: "03/11",
      lessons: [
        {
          id: "l16", num: "L16", title: "L'école",
          cards: [
            { title: "Vocabulaire de l'école", tag: "vocab", blocks: [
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
          id: "l17", num: "L17", title: "を — objet, parcours, lieu quitté",
          cards: [
            { title: "Les 3 usages de を", tag: "gram", blocks: [
              { type: "table", head: ["Usage", "Exemples"], rows: [
                ["Objet direct", "本を読む · 音楽を聞く"],
                ["Espace parcouru", "道を歩く · 橋を渡る · 公園を散歩する"],
                ["Lieu quitté", "家を出る · 電車を降りる · 大学を卒業する"]
              ]},
              { type: "ex", items: [
                ["8時に家を出る。", "Je sors de la maison à 8 h."],
                ["京都で電車を降りました。", "Je suis descendu du train à Kyoto."]
              ]},
              { type: "trap", text: "Pas de を avec 会う (に), 分かる・好き・欲しい・できる (が), いる・ある (が)." }
            ]}
          ]
        },
        {
          id: "l18", num: "L18", title: "で — le cadre de l'action",
          cards: [
            { title: "Les rôles de で", tag: "gram", blocks: [
              { type: "table", head: ["Rôle", "Exemples"], rows: [
                ["Lieu de l'action", "図書館で読む · 駅で待つ"],
                ["Transport", "バスで行く · 電車で来た"],
                ["Langue, outil", "日本語で書く · 箸で食べる"],
                ["Nombre de personnes", "三人で行った · 一人で住んでいる"]
              ]}
            ]},
            { title: "N人で = « à N »", tag: "gram", blocks: [
              { type: "rule", text: "Je dirais « à N », « seul », « en famille » ? → で" },
              { type: "ex", items: [
                ["四人でカラオケに行きました。", "On est allés au karaoké à quatre."],
                ["家族で旅行した。", "On a voyagé en famille."],
                ["みんなで食べよう。", "Mangeons tous ensemble."]
              ]},
              { type: "trap", text: "四人は = « les quatre (dont on parle) ». 四人は大阪に行った ❌ si tu veux dire « à quatre »." }
            ]},
            { title: "を ou で ?", tag: "gram", blocks: [
              { type: "rule", text: "を = une ligne (je parcours). で = une zone (j'y fais quelque chose)." },
              { type: "table", head: ["を : je parcours", "で : j'agis dans la zone"], rows: [
                ["道を歩く", "道で遊ぶ"],
                ["川を泳いで渡る", "プールで泳ぐ"],
                ["空を飛ぶ", "空港で待つ"]
              ]},
              { type: "tip", text: "Traduisible par « parcourir », « traverser », « longer » → を." }
            ]}
          ]
        },
        {
          id: "l19", num: "L19", title: "へ — la direction, particule + の",
          cards: [
            { title: "へ", tag: "gram", blocks: [
              { type: "p", text: "Prononcé <b>e</b>. Seulement avec les verbes de mouvement. へ = vers, に = point d'arrivée. 東京へ行く ≈ 東京に行く." },
              { type: "trap", text: "友達へ会う ❌ : la personne visée reste に." }
            ]},
            { title: "Particule + の", tag: "gram", blocks: [
              { type: "p", text: "Pour accrocher un complément à un <b>nom</b> : on ajoute の après la particule." },
              { type: "table", head: ["Avec un verbe", "Devant un nom"], rows: [
                ["母へ手紙を書く", "母への手紙 (lettre pour ma mère)"],
                ["東京から来た電車", "東京からの電車"],
                ["駅まで行く道", "駅までの道"],
                ["日本で生活する", "日本での生活"],
                ["友達と約束した", "友達との約束"]
              ]},
              { type: "trap", text: "にの n'existe pas. Destination → への. Moment → の seul (9時の電車). Lieu d'action → での." }
            ]},
            { title: "の seul ≠ particule + の", tag: "gram", blocks: [
              { type: "table", head: ["の seul", "Particule + の"], rows: [
                ["東京のバス — les bus de Tokyo", "東京からのバス — le bus qui vient de Tokyo"],
                ["日本の生活 — le mode de vie japonais", "日本での生活 — ma vie au Japon"],
                ["母の手紙 — la lettre écrite par ma mère", "母への手紙 — la lettre pour ma mère"]
              ]},
              { type: "ex", items: [
                ["駅までの道を教えてください。", "Indiquez-moi le chemin jusqu'à la gare."],
                ["あ、母からの電話だ。", "Ah, c'est un appel de ma mère."],
                ["日本での生活はどうですか。", "Comment se passe ta vie au Japon ?"]
              ]}
            ]}
          ]
        }
      ]
    },

    /* ───────────────────────── SECTION 6 ───────────────────────── */
    {
      id: "s6", num: 6, title: "Le temps, comprendre, parler", status: "validated", validated: "18/11",
      lessons: [
        {
          id: "l20", num: "L20", title: "Jours et mois",
          cards: [
            { title: "Jours de la semaine", tag: "vocab", blocks: [
              { type: "table", head: ["Lun.", "Mar.", "Mer.", "Jeu.", "Ven.", "Sam.", "Dim.", "?"], rows: [
                ["月曜日", "火曜日", "水曜日", "木曜日", "金曜日", "土曜日", "日曜日", "何曜日"]
              ]},
              { type: "ex", items: [["今日は何曜日ですか。— 木曜日です。", "Quel jour ? — Jeudi."]] }
            ]},
            { title: "Mois et dates", tag: "vocab", blocks: [
              { type: "p", text: "Mois = nombre + 月 (がつ). Pièges : しがつ (avril), しちがつ (juillet), くがつ (septembre)." },
              { type: "table", head: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "14", "20"], rows: [
                ["ついたち", "ふつか", "みっか", "よっか", "いつか", "むいか", "なのか", "ようか", "ここのか", "とおか", "じゅうよっか", "はつか"]
              ]},
              { type: "ex", items: [["誕生日は5月3日です。", "Mon anniversaire est le 3 mai."]] }
            ]},
            { title: "Passé / présent / futur", tag: "vocab", blocks: [
              { type: "table", head: ["", "Passé", "Présent", "Futur", "Chaque"], rows: [
                ["Semaine", "先週", "今週", "来週", "毎週"],
                ["Mois", "先月", "今月", "来月", "毎月"],
                ["Année", "去年", "今年", "来年", "毎年"]
              ]},
              { type: "rule", text: "Date précise → に (3月15日に · 金曜日に). Mots relatifs → rien (来週行く)." }
            ]}
          ]
        },
        {
          id: "l21", num: "L21", title: "Durées",
          cards: [
            { title: "Les suffixes de durée", tag: "vocab", blocks: [
              { type: "table", head: ["Minutes", "Heures", "Jours", "Semaines", "Mois", "Années"], rows: [
                ["10分", "3時間", "5日間", "2週間", "3か月", "2年(間)"]
              ]}
            ]},
            { title: "Moment ou durée ?", tag: "gram", blocks: [
              { type: "table", head: ["", "Moment (quand ?)", "Durée (combien ?)"], rows: [
                ["Exemple", "3時に起きた", "3時間勉強した"],
                ["Particule", "に", "aucune"],
                ["Environ", "3時ごろ (vers 3 h)", "3時間ぐらい (environ 3 h)"],
                ["Question", "何時に？", "何時間？ どのくらい？"]
              ]},
              { type: "tip", text: "Le mot contient 間 ou か月 → durée → ぐらい. Sinon (時, 日, 月 seul) → moment → ごろ." },
              { type: "trap", text: "4月 = avril · 4か月 = 4 mois. 8時のバス = le bus de 8 h · 8時間 = 8 heures." }
            ]},
            { title: "Depuis, fréquence", tag: "gram", blocks: [
              { type: "ex", items: [
                ["日本語を1年勉強しています。", "J'étudie le japonais depuis 1 an."],
                ["3か月ぐらい京都で勉強しています。", "J'étudie à Kyoto depuis environ 3 mois."],
                ["一週間に3回ジムに行きます。", "Je vais à la salle 3 fois par semaine."],
                ["一日に2回コーヒーを飲みます。", "Je bois du café 2 fois par jour."],
                ["どのくらい京都にいますか。— 4か月ぐらいです。", "Vous restez combien de temps ? — Environ 4 mois."]
              ]}
            ]}
          ]
        },
        {
          id: "l22", num: "L22", title: "分かる (et 知る)",
          cards: [
            { title: "分かる", tag: "gram", blocks: [
              { type: "p", text: "Ce qu'on comprend prend <b>が</b> : 日本語が分かる. Godan : 分からない, 分かった." },
              { type: "p", text: "分かりました = « j'ai compris » ou « d'accord, entendu »." }
            ]},
            { title: "分かる ou 知る ?", tag: "conj", blocks: [
              { type: "table", head: ["", "分かる", "知る"], rows: [
                ["Sens", "comprendre", "connaître, savoir"],
                ["Oui", "分かる / 分かります", "知っている / 知っています"],
                ["Non", "分からない / 分かりません", "知らない / 知りません"],
                ["Particule", "が", "を"]
              ]},
              { type: "ex", items: [
                ["山田さんを知っていますか。— いいえ、知りません。", "Vous connaissez Yamada ? — Non."],
                ["この歌、知ってる？— ううん、知らない。", "Tu connais cette chanson ? — Non."]
              ]},
              { type: "trap", text: "Jamais 知っていない / 知っていません au négatif." }
            ]}
          ]
        },
        {
          id: "l23", num: "L23", title: "話す・言う — parler, dire",
          cards: [
            { title: "話す", tag: "gram", blocks: [
              { type: "table", head: ["Phrase", "Sens"], rows: [
                ["友達と話す", "parler avec (échange)"],
                ["先生に話す", "parler à (sens unique)"],
                ["日本語で話す", "parler en japonais (moyen)"],
                ["日本語を話す", "parler la langue"],
                ["プロジェクトについて話す", "parler de mon projet"]
              ]}
            ]},
            { title: "言う + と", tag: "gram", blocks: [
              { type: "rule", text: "Phrase rapportée au NEUTRE + と + 言う" },
              { type: "ex", items: [
                ["「ありがとう」と言った。", "Il a dit « merci »."],
                ["友達は明日来ると言いました。", "Mon ami a dit qu'il viendrait demain."],
                ["先生は試験が難しいと言いました。", "Le prof a dit que l'examen était difficile."],
                ["これは日本語で何と言いますか。", "Comment dit-on ça en japonais ?"],
                ["明日来るって言ってた。", "(oral) Il a dit qu'il venait demain."]
              ]},
              { type: "trap", text: "あります / 難しいでした devant と ❌ → ある / 難しい ✅. Nom ou adj. な : 学生だと言った." }
            ]}
          ]
        }
      ]
    },

    /* ───────────────────────── SECTION 7 ───────────────────────── */
    {
      id: "s7", num: 7, title: "Prononciation, adjectifs en い, forme て", status: "validated", validated: "24/11",
      lessons: [
        {
          id: "l7p", num: "S7", title: "La prononciation",
          cards: [
            { title: "Les bases", tag: "pron", blocks: [
              { type: "table", head: ["Point", "Règle", "Exemples"], rows: [
                ["More", "Chaque kana = 1 temps (ー, っ, ん compris)", "に・ほ・ん (3) · コ・ー・ヒ・ー (4)"],
                ["Voyelle longue", "2 temps, change le sens", "おばさん / おばあさん · ビル / ビール"],
                ["っ", "Pause, consonne doublée", "きて (viens) / きって (timbre)"],
                ["Voyelles muettes", "i, u souvent avalés", "です → des · した → shta"],
                ["Accent de hauteur", "Monte / descend", "箸 (haut-bas) / 橋 (bas-haut)"]
              ]}
            ]}
          ]
        },
        {
          id: "l7a", num: "S7", title: "Les adjectifs en い",
          cards: [
            { title: "Conjugaison", tag: "conj", blocks: [
              { type: "p", text: "Ils se conjuguent eux-mêmes (pas de だ). On enlève い + terminaison." },
              { type: "table", head: ["", "Neutre", "Poli", "いい (base よ)"], rows: [
                ["Présent", "高い", "高いです", "いい"],
                ["Négatif", "高くない", "高くないです / 高くありません", "よくない"],
                ["Passé", "高かった", "高かったです", "よかった"],
                ["Passé nég.", "高くなかった", "高くなかったです / 高くありませんでした", "よくなかった"]
              ]},
              { type: "rule", text: "Forme neutre d'abord, puis + です" },
              { type: "trap", text: "Jamais 〜いでした : 寒いでした ❌ → 寒かったです ✅ · Jamais 高いではありません ❌." }
            ]},
            { title: "Liaison, adverbe, nom", tag: "gram", blocks: [
              { type: "table", head: ["Forme", "Règle", "Exemple"], rows: [
                ["Liaison « et »", "い → くて", "安くて美味しい"],
                ["Adverbe", "い → く", "早く起きる · 可愛く書く"],
                ["Devenir", "く + なる", "寒くなる"],
                ["Nom (qualité)", "い → さ", "高さ (hauteur) · 可愛さ"],
                ["+ nom", "direct", "高い車"]
              ]},
              { type: "trap", text: "きれい, 嫌い, 有名 sont des adjectifs en な." }
            ]}
          ]
        },
        {
          id: "l7t", num: "S7", title: "La forme て",
          cards: [
            { title: "Formation", tag: "conj", blocks: [
              { type: "table", head: ["Fin", "Forme て", "Exemples"], rows: [
                ["う・つ・る", "って", "買って · 待って · 帰って"],
                ["む・ぶ・ぬ", "んで", "飲んで · 遊んで · 死んで"],
                ["く / ぐ", "いて / いで", "書いて / 泳いで"],
                ["す", "して", "話して"],
                ["Ichidan", "る → て", "食べて · 見て · 起きて · 出て"],
                ["Irréguliers", "して · きて", "勉強して · 来て"]
              ]},
              { type: "trap", text: "行く → 行って · 来る → 来て (jamais 来って, ni きった au passé)." }
            ]},
            { title: "Utilisations", tag: "gram", blocks: [
              { type: "ex", items: [
                ["今朝7時に起きて、シャワーを浴びて、研究室に行きました。", "Ce matin, je me suis levé à 7 h, douché, et suis allé au labo."],
                ["ちょっと待ってください。", "Attendez un instant, s'il vous plaît."],
                ["ここに名前を書いてください。", "Écrivez votre nom ici, s'il vous plaît."]
              ]},
              { type: "tip", text: "Le temps et la politesse sont donnés par le dernier verbe." }
            ]}
          ]
        },
        {
          id: "l24", num: "L24", title: "Verbes indispensables",
          cards: [
            { title: "Le tableau de référence", tag: "conj", blocks: [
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
                ["話す", "parler", "1", "話さない", "話した / て"],
                ["する", "faire", "3", "しない", "した / して"],
                ["来る", "venir", "3", "こない", "きた / きて"]
              ]},
              { type: "p", text: "1 = godan · 2 = ichidan · 3 = irrégulier · * godan déguisé." }
            ]}
          ]
        }
      ]
    },

    /* ───────────────────────── SECTION 8 ───────────────────────── */
    {
      id: "s8", num: 8, title: "ている, こそあど, l'heure, le volitif", status: "current",
      lessons: [
        {
          id: "l25", num: "L25", title: "Forme て + いる",
          cards: [
            { title: "Les 3 sens de ている", tag: "gram", blocks: [
              { type: "table", head: ["Sens", "Verbes typiques", "Exemple"], rows: [
                ["Action en cours", "読む, 食べる, 降る", "本を読んでいる (je suis en train de lire)"],
                ["État résultant", "結婚する, 住む, 知る, 着る", "結婚している (il est marié)"],
                ["Habitude, métier", "avec 毎日, いつも", "銀行で働いている"]
              ]},
              { type: "ex", items: [
                ["雨が降っています。", "Il pleut."],
                ["兄は結婚していて、大阪に住んでいます。", "Mon frère est marié et habite à Osaka."],
                ["まだ食べていない。", "Je n'ai pas encore mangé."]
              ]}
            ]},
            { title: "Conjugaison", tag: "conj", blocks: [
              { type: "p", text: "Se conjugue comme いる." },
              { type: "table", head: ["Neutre", "Poli", "Oral"], rows: [
                ["読んでいる", "読んでいます", "読んでる"],
                ["読んでいない", "読んでいません", "読んでない"],
                ["読んでいた", "読んでいました", "読んでた"]
              ]},
              { type: "trap", text: "知る : 知っている ✅ mais négatif = 知らない (pas 知っていない)." }
            ]}
          ]
        },
        {
          id: "l26", num: "L26", title: "の・こと — nominaliser un verbe",
          cards: [
            { title: "« Le fait de… »", tag: "gram", blocks: [
              { type: "rule", text: "Verbe neutre + の / こと = un nom" },
              { type: "table", head: ["Structure", "Exemple", "Sens"], rows: [
                ["〜のが好き", "泳ぐのが好きです", "J'aime nager."],
                ["〜のは〜", "日本語を話すのは難しい", "Parler japonais, c'est dur."],
                ["趣味は〜ことです", "趣味は漫画を読むことです", "Mon hobby, c'est lire des mangas."],
                ["〜ことができる", "英語を話すことができます", "Je sais parler anglais."]
              ]}
            ]},
            { title: "の ou こと ?", tag: "gram", blocks: [
              { type: "list", items: [
                "Souvent les deux possibles.",
                "<b>こと</b> obligatoire : devant です (〜ことです), dans ことができる.",
                "<b>の</b> obligatoire : verbes de perception (走るのを見た, 歌うのを聞いた)."
              ]},
              { type: "trap", text: "Verbe + の + NOM (勉強するの学生) ≠ nominalisation. Devant un nom, pas de の." }
            ]}
          ]
        },
        {
          id: "l27", num: "L27", title: "これ・それ・あれ — こそあど",
          cards: [
            { title: "Le tableau こそあど", tag: "gram", blocks: [
              { type: "table", head: ["", "こ (moi)", "そ (toi)", "あ (loin)", "ど (?)"], rows: [
                ["Chose", "これ", "それ", "あれ", "どれ"],
                ["+ nom", "この", "その", "あの", "どの"],
                ["Lieu", "ここ", "そこ", "あそこ", "どこ"],
                ["Direction (poli)", "こちら", "そちら", "あちら", "どちら"],
                ["Genre", "こんな", "そんな", "あんな", "どんな"]
              ]},
              { type: "trap", text: "これ / それ / あれ jamais devant un nom : これ本 ❌ → この本 ✅ · それの車 ❌ → その車 ✅" },
              { type: "ex", items: [
                ["こちらは田中さんです。", "Voici M. Tanaka. (poli)"],
                ["あの人は誰ですか。", "Qui est cette personne là-bas ?"]
              ]}
            ]}
          ]
        },
        {
          id: "l28", num: "L28 + L29", title: "Métiers et bureau",
          cards: [
            { title: "Métiers", tag: "vocab", blocks: [
              { type: "table", head: ["Métier", "Sens", "Métier", "Sens"], rows: [
                ["会社員", "employé", "研究者", "chercheur"],
                ["エンジニア", "ingénieur", "医者", "médecin"],
                ["看護師", "infirmier", "教師", "enseignant (soi)"],
                ["弁護士", "avocat", "公務員", "fonctionnaire"],
                ["店員", "vendeur", "学生", "étudiant"]
              ]},
              { type: "ex", items: [
                ["お仕事は何ですか。— エンジニアです。", "Quel est votre métier ? — Ingénieur."]
              ]},
              { type: "trap", text: "On ne dit pas 先生 pour soi-même : 教師です." }
            ]},
            { title: "Matériel de bureau", tag: "vocab", blocks: [
              { type: "p", text: "机 bureau · 椅子 chaise · パソコン ordinateur · 紙 papier · ペン · 鉛筆 crayon · 消しゴム gomme · ノート cahier · はさみ ciseaux · ホチキス agrafeuse · 本棚 étagère" },
              { type: "ex", items: [["ペンを貸してください。", "Prêtez-moi un stylo, s'il vous plaît."]] }
            ]}
          ]
        },
        {
          id: "l30", num: "L30", title: "L'heure",
          cards: [
            { title: "Heures et minutes", tag: "vocab", blocks: [
              { type: "p", text: "Pièges des heures : 4時 <b>よじ</b> · 7時 <b>しちじ</b> · 9時 <b>くじ</b>" },
              { type: "table", head: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], rows: [
                ["いっぷん", "にふん", "さんぷん", "よんぷん", "ごふん", "ろっぷん", "ななふん", "はっぷん", "きゅうふん", "じゅっぷん"]
              ]},
              { type: "table", head: ["Mot", "Sens"], rows: [
                ["半", "et demie"], ["午前 / 午後", "matin / après-midi"],
                ["〜前", "moins"], ["ちょうど", "pile"]
              ]},
              { type: "ex", items: [
                ["今、何時ですか。— 午後3時半です。", "Quelle heure est-il ? — 15 h 30."],
                ["6時45分に起きます。", "Je me lève à 6 h 45."],
                ["10時5分前", "9 h 55"]
              ]}
            ]}
          ]
        },
        {
          id: "l31", num: "L31", title: "Le volitif — « faisons… »",
          cards: [
            { title: "Formation", tag: "conj", blocks: [
              { type: "table", head: ["Groupe", "Règle", "Neutre", "Poli"], rows: [
                ["Godan", "-u → -ou", "行こう · 飲もう · 帰ろう", "行きましょう"],
                ["Ichidan", "る → よう", "食べよう · 見よう", "食べましょう"],
                ["する", "—", "しよう", "しましょう"],
                ["来る", "—", "こよう", "きましょう"]
              ]}
            ]},
            { title: "Usages", tag: "gram", blocks: [
              { type: "table", head: ["Usage", "Exemple"], rows: [
                ["« Faisons… »", "一緒に食べよう · 一緒に行きましょう"],
                ["Proposer son aide", "手伝いましょうか · 窓を開けようか"],
                ["Inviter (plus doux)", "一緒に映画館に行きませんか"],
                ["Intention", "日本で働こうと思う"]
              ]},
              { type: "tip", text: "Pour inviter, la forme négative 〜ませんか est plus douce que 〜ましょう." }
            ]}
          ]
        }
      ]
    },

    /* ───────────────────────── SECTION 9 ───────────────────────── */
    {
      id: "s9", num: 9, title: "Adjectifs en な, décrire, たい", status: "upcoming",
      lessons: [
        {
          id: "l32", num: "L32", title: "Les adjectifs en な",
          cards: [
            { title: "Conjugaison (comme un nom)", tag: "conj", blocks: [
              { type: "table", head: ["", "Neutre", "Poli"], rows: [
                ["Présent", "静かだ", "静かです"],
                ["Négatif", "静かじゃない", "静かではありません"],
                ["Passé", "静かだった", "静かでした"],
                ["Passé nég.", "静かじゃなかった", "静かではありませんでした"]
              ]}
            ]},
            { title: "い ou な ?", tag: "gram", blocks: [
              { type: "table", head: ["", "い (高い)", "な (静か)"], rows: [
                ["Négatif", "高くない", "静かじゃない"],
                ["Passé", "高かった", "静かだった"],
                ["+ nom", "高い車", "静かな部屋"],
                ["Liaison", "高くて", "静かで"],
                ["Adverbe", "高く", "静かに"],
                ["Question の", "高いの？", "静かなの？"]
              ]},
              { type: "trap", text: "Finissent par い mais sont en な : きれい, 嫌い, 有名 → きれいな花, きれいじゃない." },
              { type: "p", text: "好き・嫌い・上手・下手 prennent が : 寿司が好きです." }
            ]}
          ]
        },
        {
          id: "l33", num: "L33", title: "Décrire les personnes",
          cards: [
            { title: "A は B が adjectif", tag: "gram", blocks: [
              { type: "ex", items: [
                ["田中さんは背が高い。", "Tanaka est grand."],
                ["姉は髪が長い。", "Ma sœur a les cheveux longs."],
                ["兄は背が高くて、髪が短いです。", "Mon frère est grand et a les cheveux courts."]
              ]}
            ]},
            { title: "Vocabulaire", tag: "vocab", blocks: [
              { type: "table", head: ["Physique", "Caractère"], rows: [
                ["背が高い / 低い", "優しい gentil"],
                ["髪が長い / 短い", "面白い drôle"],
                ["痩せている mince", "明るい joyeux"],
                ["太っている gros", "真面目な sérieux"],
                ["眼鏡をかけている", "親切な aimable"]
              ]}
            ]}
          ]
        },
        {
          id: "l34", num: "L34 + L35", title: "Vêtements, couleurs, porter",
          cards: [
            { title: "Couleurs", tag: "vocab", blocks: [
              { type: "table", head: ["Adjectifs en い", "Noms (+ の)"], rows: [
                ["赤い rouge · 青い bleu", "緑 vert · 紫 violet"],
                ["白い blanc · 黒い noir", "ピンク · グレー"],
                ["黄色い jaune · 茶色い marron", "→ 緑のシャツ"]
              ]}
            ]},
            { title: "Les verbes « porter »", tag: "vocab", blocks: [
              { type: "table", head: ["Verbe", "Pour", "Exemples"], rows: [
                ["着る", "haut du corps, corps entier", "シャツ, コート, 着物"],
                ["はく", "bas du corps, pieds", "ズボン, スカート, 靴"],
                ["かぶる", "la tête", "帽子"],
                ["かける", "lunettes", "眼鏡"],
                ["する / つける", "accessoires", "ネクタイ, 時計, 指輪"]
              ]},
              { type: "ex", items: [["赤いシャツを着ている人", "la personne qui porte une chemise rouge"]] }
            ]}
          ]
        },
        {
          id: "l36", num: "L36", title: "たい et ほしい",
          cards: [
            { title: "Vouloir", tag: "gram", blocks: [
              { type: "table", head: ["", "Vouloir faire", "Vouloir une chose"], rows: [
                ["Forme", "radical ます + たい", "nom が ほしい"],
                ["Exemple", "寿司を食べたい", "新しいパソコンがほしい"]
              ]},
              { type: "trap", text: "Pour inviter, pas de 〜たいですか (trop direct) → 行きませんか." }
            ]},
            { title: "Conjugaison de たい", tag: "conj", blocks: [
              { type: "p", text: "Comme un adjectif en い." },
              { type: "table", head: ["Présent", "Négatif", "Passé", "Passé nég."], rows: [
                ["行きたい", "行きたくない", "行きたかった", "行きたくなかった"]
              ]}
            ]}
          ]
        }
      ]
    },

    /* ───────────────────────── SECTION 10 ───────────────────────── */
    {
      id: "s10", num: 10, title: "Japon, voyage, routine", status: "upcoming",
      lessons: [
        {
          id: "l37", num: "L37", title: "Les territoires du Japon",
          cards: [
            { title: "Régions", tag: "vocab", blocks: [
              { type: "p", text: "47 préfectures : 1 都 (東京都) · 1 道 (北海道) · 2 府 (大阪府, 京都府) · 43 県." },
              { type: "table", head: ["Région", "Repères"], rows: [
                ["北海道", "札幌, nord"], ["東北", "仙台"], ["関東", "東京, 横浜"],
                ["中部", "名古屋, 富士山"], ["近畿 / 関西", "大阪, 京都, 奈良, 神戸"],
                ["中国", "広島, 岡山"], ["四国", "plus petite grande île"], ["九州・沖縄", "福岡, sud"]
              ]},
              { type: "p", text: "北 nord · 南 sud · 東 est · 西 ouest · 〜出身 = originaire de (大阪出身です)." }
            ]}
          ]
        },
        {
          id: "l38", num: "L38", title: "Voyage — 〜に行く",
          cards: [
            { title: "Aller faire quelque chose", tag: "gram", blocks: [
              { type: "rule", text: "radical ます + に + 行く / 来る / 帰る" },
              { type: "ex", items: [
                ["京都にお寺を見に行きました。", "Je suis allé à Kyoto voir des temples."],
                ["友達が遊びに来た。", "Un ami est venu s'amuser."],
                ["買い物に行く。", "Aller faire des courses."]
              ]}
            ]},
            { title: "Vocabulaire du voyage", tag: "vocab", blocks: [
              { type: "p", text: "旅行 voyage · 観光 tourisme · 予約 réservation · 旅館 auberge · 空港 aéroport · 切符 billet · 荷物 bagages · お土産 souvenir · 写真を撮る · 地図 carte" }
            ]}
          ]
        },
        {
          id: "l39", num: "L39", title: "La routine",
          cards: [
            { title: "Raconter sa journée", tag: "gram", blocks: [
              { type: "p", text: "Forme て pour enchaîner ; le dernier verbe donne temps et politesse. それから = ensuite." },
              { type: "ex", items: [
                ["毎朝7時に起きて、顔を洗って、朝ご飯を食べます。", "Chaque matin je me lève à 7 h, me lave le visage et déjeune."],
                ["昨日は大学に行って、友達と昼ご飯を食べました。", "Hier je suis allé à la fac et j'ai déjeuné avec un ami."]
              ]}
            ]},
            { title: "Vocabulaire", tag: "vocab", blocks: [
              { type: "p", text: "朝 · 昼 · 夕方 · 夜 · 顔を洗う · 歯を磨く · シャワーを浴びる · お風呂に入る · 着替える · 出かける · 家を出る" }
            ]}
          ]
        }
      ]
    }
  ],

  /* ───────────── Mes erreurs fréquentes (tirées des tests) ───────────── */
  mistakes: [
    { wrong: "友達を会った", right: "友達に会った", rule: "会う = aller vers quelqu'un → に", lesson: "l10", count: 5 },
    { wrong: "人がたくさんあった", right: "人がたくさんいた", rule: "Ça peut partir tout seul → いる", lesson: "l9", count: 5 },
    { wrong: "四人は大阪に行った", right: "四人で大阪に行った", rule: "« à N personnes » → N人で", lesson: "l18", count: 4 },
    { wrong: "寒いでした", right: "寒かったです", rule: "Adj. い : forme neutre + です, jamais いでした", lesson: "l7a", count: 4 },
    { wrong: "先週の見た映画", right: "先週見た映画", rule: "Verbe juste avant le nom → pas de の", lesson: "l14", count: 4 },
    { wrong: "寒いなの？", right: "寒いの？", rule: "なの seulement si la phrase neutre a だ", lesson: "l3", count: 3 },
    { wrong: "来る → きった", right: "来る → きた / きて", rule: "来る n'a jamais de っ", lesson: "l6", count: 3 },
    { wrong: "部屋に寝た", right: "部屋で寝た", rule: "Action → で ; juste « être là » → に", lesson: "l10", count: 3 },
    { wrong: "日本にの生活", right: "日本での生活", rule: "にの n'existe pas ; on garde la particule de départ", lesson: "l19", count: 3 },
    { wrong: "8時間のバス / 4か月ごろ", right: "8時のバス / 4か月ぐらい", rule: "間・か月 = durée → ぐらい ; sinon moment → ごろ", lesson: "l21", count: 3 },
    { wrong: "知っていません", right: "知りません", rule: "知る : oui = 知っている, non = 知らない", lesson: "l22", count: 2 },
    { wrong: "道で渡った / 家で出た", right: "道を渡った / 家を出た", rule: "Ligne traversée ou lieu quitté → を", lesson: "l17", count: 2 },
    { wrong: "しません (passé nég.)", right: "しませんでした", rule: "ません → ませんでした : ne pas oublier le passé", lesson: "l6", count: 2 },
    { wrong: "ここで名前を書いて", right: "ここに名前を書いて", rule: "On écrit SUR un endroit → に", lesson: "l7t", count: 2 }
  ]
};
