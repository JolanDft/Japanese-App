/* Fiches. { id, g: type, t: titre japonais, s: sens en français, src: leçons d'Obi, mots: mots-clés de recherche (rōmaji, synonymes),
     sens, tabs: [{ c: légende, r: lignes }], cas: [{ k: clé, t: nom, f: formule, r: règle courte, ex: [[jp, fr]] }], pieges: [[faux, juste, pourquoi]] }
   Un « point » = "id.k" (ex. "te.iru") : c'est lui que visent les exercices (data/exos.js, data/phrases.js), le bilan et tests/erreurs.md.
   La règle courte `r` sert aussi de correction dans les exercices. Lecture : 漢字(かな). */
globalThis.TYPES = [
  { id: "part", t: "Particules" }, { id: "conj", t: "Conjugaison" }, { id: "te", t: "Forme て" },
  { id: "tour", t: "Tournures" }, { id: "phr", t: "Construire la phrase" }, { id: "nb", t: "Nombres et temps" }
];
globalThis.FICHES = [
  /* ═════ Particules ═════ */
  { id: "waga", g: "part", t: "は・が", s: "le thème, le sujet", src: "L2 · L4 · L22 · L33", mots: "wa ha ga theme sujet wakaru suki dekiru jouzu contraste opposition",
    sens: "は annonce de quoi on parle, et l'info vient après. が montre QUI ou QUOI, et l'info est juste avant.",
    cas: [
      { k: "theme", t: "は : le thème", f: "X は + ce qu'on en dit", r: "は : « quant à X… ». On sait déjà de qui on parle, l'info vient après.",
        ex: [["田中(たなか)さんは昨日(きのう)来(き)ました", "Tanaka, il est venu hier."], ["今日(きょう)は天気(てんき)がいい", "Aujourd'hui, il fait beau."]] },
      { k: "sujet", t: "が : c'est lui qui…", f: "誰・何 + が, réponse + が", r: "が : c'est LUI. Obligatoire après 誰 et 何 sujets, et dans la réponse.",
        ex: [["誰(だれ)が来(き)ましたか？", "Qui est venu ?"], ["田中(たなか)さんが来(き)ました", "C'est Tanaka qui est venu."]] },
      { k: "gout", t: "が : aimer, comprendre, savoir faire", f: "X が + 好(す)き・分(わ)かる・できる・上手(じょうず)・ほしい", r: "好き, 嫌い, 分かる, できる, 上手, 下手, ほしい → が, jamais を.",
        ex: [["日本語(にほんご)が少(すこ)し分(わ)かります", "Je comprends un peu le japonais."], ["兄(あに)は料理(りょうり)が上手(じょうず)です", "Mon grand frère cuisine bien."], ["辛(から)い物(もの)が好(す)きじゃない", "Je n'aime pas ce qui est épicé."]] },
      { k: "partie", t: "A は B が : décrire quelqu'un", f: "personne は + partie が + adjectif", r: "Pour décrire : personne は + partie du corps が + adjectif.",
        ex: [["姉(あね)は髪(かみ)が長(なが)い", "Ma grande sœur a les cheveux longs."], ["父(ちち)は背(せ)が高(たか)いです", "Mon père est grand."]] },
      { k: "oppose", t: "は… が、… は : opposer", f: "A は …が、B は …", r: "Quand on oppose deux choses, les deux prennent は. Le が du milieu veut dire « mais ».",
        ex: [["肉(にく)は食(た)べますが、魚(さかな)は食(た)べません", "Je mange de la viande, mais pas de poisson."]] }
    ],
    pieges: [["誰(だれ)は来(き)た？", "誰(だれ)が来(き)た？", "Jamais は juste après un mot interrogatif."], ["日本語(にほんご)を分(わ)かる", "日本語(にほんご)が分(わ)かる", "分かる = « être compréhensible »."]] },

  { id: "wo", g: "part", t: "を", s: "l'objet, le trajet", src: "L17 · L51", mots: "wo o objet cod traverser sortir quitter descendre",
    sens: "Ce sur quoi porte l'action. Aussi : le lieu qu'on traverse ou qu'on quitte.",
    cas: [
      { k: "objet", t: "を : l'objet", f: "nom + を + verbe", r: "を : ce qu'on lit, mange, achète… (lire QUOI ?)",
        ex: [["毎晩(まいばん)、本(ほん)を読(よ)みます", "Je lis un livre tous les soirs."], ["何(なに)を買(か)いましたか？", "Qu'est-ce que vous avez acheté ?"]] },
      { k: "trajet", t: "を : traverser, quitter", f: "lieu + を + 渡(わた)る・歩(ある)く・散歩(さんぽ)する・出(で)る・降(お)りる", r: "Lieu qu'on parcourt ou qu'on quitte → を, pas で ni から.",
        ex: [["橋(はし)を渡(わた)ってください", "Traversez le pont."], ["8時(はちじ)に家(いえ)を出(で)ます", "Je sors de chez moi à 8 h."], ["次(つぎ)の駅(えき)で電車(でんしゃ)を降(お)ります", "Je descends du train à la prochaine gare."]] }
    ],
    pieges: [["友達(ともだち)を会(あ)う", "友達(ともだち)に会(あ)う", "会う demande に."], ["道(みち)で渡(わた)る", "道(みち)を渡(わた)る", "On parcourt le lieu → を."]] },

  { id: "ni", g: "part", t: "に・へ", s: "où on est, où on va, quand, à qui", src: "L10 · L19 · L21 · L48", mots: "ni he e destination direction heure personne habiter aller rencontrer",
    sens: "Un point précis : un endroit, une heure, une personne. へ marche seulement pour une direction.",
    cas: [
      { k: "etre", t: "に : être quelque part", f: "lieu + に + いる・ある・住(す)む・泊(と)まる・座(すわ)る", r: "On y EST (être, habiter, loger, s'asseoir) → に.",
        ex: [["今(いま)、東京(とうきょう)に住(す)んでいます", "J'habite à Tokyo en ce moment."], ["兄(あに)は部屋(へや)にいる", "Mon frère est dans sa chambre."], ["ホテルに泊(と)まりました", "J'ai dormi à l'hôtel."]] },
      { k: "aller", t: "に・へ : aller quelque part", f: "lieu + に / へ + 行(い)く・来(く)る・帰(かえ)る・着(つ)く", r: "Destination → に, ou へ (se prononce « e »). Avec 着く, 入る, 乗る : に.",
        ex: [["来週(らいしゅう)、大阪(おおさか)に行(い)きます", "Je vais à Osaka la semaine prochaine."], ["何時(なんじ)に家(いえ)へ帰(かえ)りますか？", "À quelle heure rentrez-vous ?"]] },
      { k: "heure", t: "に : à telle heure, tel jour", f: "7時(しちじ)・月曜日(げつようび)・3月(さんがつ) + に", r: "Heure, jour de la semaine, date → に. Rien après 今日, 明日, 昨日, 毎日, 来週, 今.",
        ex: [["毎朝(まいあさ)、6時(ろくじ)に起(お)きる", "Je me lève à 6 h tous les matins."], ["土曜日(どようび)に友達(ともだち)と出(で)かけます", "Samedi, je sors avec un ami."]] },
      { k: "qui", t: "に : à qui, dans quoi", f: "personne + に + 会(あ)う・聞(き)く・電話(でんわ)する・勝(か)つ・負(ま)ける", r: "La personne visée → に. Aussi : 乗る (monter dans), 入る (entrer), 登る (gravir).",
        ex: [["駅(えき)で先生(せんせい)に会(あ)った", "J'ai croisé le prof à la gare."], ["店員(てんいん)に道(みち)を聞(き)きました", "J'ai demandé mon chemin à un employé."], ["電車(でんしゃ)に乗(の)る", "prendre le train"]] }
    ],
    pieges: [["明日(あした)に行(い)く", "明日(あした)行(い)く", "Pas de に après 明日."], ["部屋(へや)に寝(ね)た", "部屋(へや)で寝(ね)た", "On y fait quelque chose → で."]] },

  { id: "de", g: "part", t: "で", s: "où on agit, avec quoi, à combien", src: "L18", mots: "de lieu action moyen transport outil langue a plusieurs",
    sens: "Le cadre de l'action : l'endroit, le moyen, le nombre de personnes.",
    cas: [
      { k: "lieu", t: "で : où on fait l'action", f: "lieu + で + action", r: "On y FAIT quelque chose → で. (On y EST → に.)",
        ex: [["図書館(としょかん)で勉強(べんきょう)しています", "J'étudie à la bibliothèque."], ["昨日(きのう)、レストランで食(た)べた", "Hier, j'ai mangé au restaurant."]] },
      { k: "moyen", t: "で : avec quoi, comment", f: "transport・outil・langue + で", r: "Le moyen (transport, outil, langue, carte) → で.",
        ex: [["自転車(じてんしゃ)で駅(えき)まで行(い)きます", "Je vais à la gare à vélo."], ["日本語(にほんご)で話(はな)してください", "Parlez en japonais, s'il vous plaît."], ["カードで払(はら)ってもいいですか？", "Je peux payer par carte ?"]] },
      { k: "nb", t: "で : seul, à deux, à quatre", f: "一人(ひとり)・二人(ふたり)・四人(よにん) + で", r: "« Seul », « à N personnes » → 一人で, N人で.",
        ex: [["四人(よにん)で大阪(おおさか)に行(い)った", "On est allés à Osaka à quatre."], ["一人(ひとり)で映画(えいが)を見(み)ました", "J'ai vu un film tout seul."]] }
    ],
    pieges: [["四人(よにん)は行(い)った", "四人(よにん)で行(い)った", "« À quatre » = le cadre → で."], ["図書館(としょかん)で学生(がくせい)がいる", "図書館(としょかん)に学生(がくせい)がいる", "Avec いる・ある → に."]] },

  { id: "to", g: "part", t: "と・から・まで", s: "avec, et, de… à…, parce que", src: "L15 · L23 · L41 · L74", mots: "parce que raison donc cause to kara made avec et depuis jusqu'a origine",
    sens: "と relie (avec quelqu'un, une chose ET une autre). から = point de départ, ou la raison. まで = point d'arrivée.",
    cas: [
      { k: "avec", t: "と : avec quelqu'un", f: "personne + と (一緒(いっしょ)に)", r: "Avec quelqu'un → と. Avec un objet ou un outil → で.",
        ex: [["友達(ともだち)と一緒(いっしょ)に晩(ばん)ご飯(はん)を作(つく)った", "J'ai préparé le dîner avec un ami."]] },
      { k: "et", t: "と : A et B", f: "nom と nom", r: "と relie des NOMS seulement. Pour des verbes ou des adjectifs : forme て.",
        ex: [["パンと牛乳(ぎゅうにゅう)を買(か)いました", "J'ai acheté du pain et du lait."]] },
      { k: "kara", t: "から・まで : de… à…", f: "début + から + fin + まで", r: "から = à partir de, depuis. まで = jusqu'à. Marche pour l'heure et pour le lieu.",
        ex: [["9時(くじ)から5時(ごじ)まで働(はたら)きます", "Je travaille de 9 h à 5 h."], ["家(いえ)から駅(えき)まで歩(ある)きます", "Je marche de chez moi à la gare."], ["フランスから来(き)ました", "Je viens de France."]] },
      { k: "raison", t: "から : parce que", f: "raison (phrase) + から、conséquence", r: "La raison d'abord + から, puis la conséquence. Après un nom ou un adj. な : だから (poli : ですから).",
        ex: [["寒(さむ)いから、窓(まど)を閉(し)めよう", "Il fait froid, alors fermons la fenêtre."], ["明日(あした)は休(やす)みだから、ゆっくり寝(ね)る", "Demain c'est congé, alors je fais la grasse matinée."]] }
    ],
    pieges: [["安(やす)いとおいしい", "安(やす)くておいしい", "Deux adjectifs → くて / で."]] },

  { id: "mo", g: "part", t: "も", s: "aussi, non plus, rien, personne", src: "L46", mots: "mo aussi non plus rien personne nulle part les deux nanimo daremo dochiramo",
    sens: "« Aussi », ou « non plus » avec un négatif. Avec un mot interrogatif : rien, personne.",
    tabs: [{ c: "Avec un mot interrogatif", r: [["", "+ positif", "+ négatif"], ["何(なに)も", "—", "rien"], ["誰(だれ)も", "—", "personne"], ["どこにも", "—", "nulle part"], ["どちらも", "les deux", "aucun des deux"]] }],
    cas: [
      { k: "aussi", t: "も : aussi, non plus", f: "も prend la place de は, が, を", r: "も remplace は, が et を (jamais はも). Mais il s'ajoute après に et で : にも, でも.",
        ex: [["私(わたし)もフランス人(じん)です", "Moi aussi, je suis français."], ["ギターも弾(ひ)きます", "Je joue aussi de la guitare."], ["京都(きょうと)にも行(い)きました", "Je suis allé à Kyoto aussi."]] },
      { k: "rien", t: "何も・誰も : rien, personne", f: "何(なに)も・誰(だれ)も・どこにも + verbe NÉGATIF", r: "« Rien », « personne » : mot interrogatif + も, et c'est le VERBE qui est négatif.",
        ex: [["朝(あさ)から何(なに)も食(た)べていません", "Je n'ai rien mangé depuis ce matin."], ["教室(きょうしつ)に誰(だれ)もいない", "Il n'y a personne dans la classe."]] },
      { k: "deux", t: "どちらも : les deux", f: "どちらも + positif / négatif", r: "どちらも = les deux. Avec un négatif : aucun des deux.",
        ex: [["どちらも好(す)きです", "J'aime les deux."], ["どちらも買(か)わなかった", "Je n'ai acheté aucun des deux."]] }
    ],
    pieges: [["何(なに)も食(た)べた", "何(なに)も食(た)べなかった", "Sans verbe négatif, la phrase ne veut rien dire."]] },

  { id: "no", g: "part", t: "の", s: "de, à moi, への, での…", src: "L14 · L19", mots: "no possession appartenance de heno deno karano madeno tono couleur",
    sens: "Relie deux noms. Le nom principal est toujours à la FIN.",
    tabs: [{ c: "Particule + の", r: [["Sens", "Forme", "Exemple"], ["pour", "への", "母(はは)への手紙(てがみ)"], ["de la part de", "からの", "母(はは)からの手紙(てがみ)"], ["fait à, en", "での", "日本(にほん)での生活(せいかつ)"], ["jusqu'à", "までの", "駅(えき)までの道(みち)"], ["avec", "との", "友達(ともだち)との約束(やくそく)"]] }],
    cas: [
      { k: "de", t: "の : A の B = le B de A", f: "nom + の + nom", r: "Nom + nom → の entre les deux. Le nom principal est à la fin.",
        ex: [["友達(ともだち)の車(くるま)", "la voiture de mon ami"], ["日本語(にほんご)の先生(せんせい)", "un prof de japonais"], ["緑(みどり)のシャツ", "une chemise verte (緑 est un nom)"], ["この傘(かさ)は私(わたし)のです", "Ce parapluie est à moi."]] },
      { k: "comb", t: "への・での・からの", f: "nom + particule + の + nom", r: "On garde le sens de la particule : pour → への, fait à → での, de la part de → からの.",
        ex: [["母(はは)へのプレゼントを探(さが)しています", "Je cherche un cadeau pour ma mère."], ["東京(とうきょう)での生活(せいかつ)は忙(いそが)しい", "La vie à Tokyo est bien remplie."]] }
    ],
    pieges: [["日本(にほん)にの生活(せいかつ)", "日本(にほん)での生活(せいかつ)", "にの n'existe pas."], ["白(しろ)いの帽子(ぼうし)", "白(しろ)い帽子(ぼうし)", "Jamais の après un adj. en い."]] },

  /* ═════ Conjugaison ═════ */
  { id: "desu", g: "conj", t: "だ・です", s: "être (avec un nom)", src: "L1 · L6 · S7", mots: "da desu etre nom janai deshita datta dewa arimasen",
    sens: "« A est B ». Avec un nom, et pareil avec un adjectif en な.",
    tabs: [{ c: "学生(がくせい) + …", r: [["", "Neutre", "Poli"], ["Présent", "〜だ", "〜です"], ["Négatif", "〜じゃない", "〜じゃないです"], ["Passé", "〜だった", "〜でした"], ["Passé nég.", "〜じゃなかった", "〜じゃなかったです"]] }],
    cas: [
      { k: "conj", t: "だ・です : être", f: "nom + だ / です", r: "Nom + だ・です → じゃない, だった・でした, じゃなかった.",
        ex: [["兄(あに)は医者(いしゃ)です", "Mon grand frère est médecin."], ["昨日(きのう)は休(やす)みだった", "Hier, c'était congé."], ["これは私(わたし)の荷物(にもつ)じゃないです", "Ce ne sont pas mes bagages."], ["去年(きょねん)、まだ学生(がくせい)でした", "L'an dernier, j'étais encore étudiant."]] }
    ],
    pieges: [["私(わたし)は学生(がくせい)です (à chaque phrase)", "学生(がくせい)です", "Le « je » évident ne se dit pas."], ["学生(がくせい)だですか", "学生(がくせい)ですか", "だ OU です, jamais les deux."]] },

  { id: "verbe", g: "conj", t: "飲む・飲みます", s: "verbes : présent, passé, négatif, irréguliers", src: "L6 · L19 · L22 · S7 · L24", mots: "nomu nomimasu taberu dictionnaire neutre poli masu masen mashita nai ta godan ichidan suru kuru irregulier passe negatif conjuguer conjugaison verbe",
    sens: "8 formes à connaître : présent, négatif, passé, passé négatif, en neutre et en poli. Le présent sert aussi de futur.",
    tabs: [
      { c: "Godan : la dernière syllabe change", r: [["飲(の)む", "Neutre", "Poli"], ["Présent", "飲(の)む", "飲(の)みます"], ["Négatif", "飲(の)まない", "飲(の)みません"], ["Passé", "飲(の)んだ", "飲(の)みました"], ["Passé nég.", "飲(の)まなかった", "飲(の)みませんでした"]] },
      { c: "Ichidan (-iru, -eru) : on enlève る", r: [["食(た)べる", "Neutre", "Poli"], ["Présent", "食(た)べる", "食(た)べます"], ["Négatif", "食(た)べない", "食(た)べません"], ["Passé", "食(た)べた", "食(た)べました"], ["Passé nég.", "食(た)べなかった", "食(た)べませんでした"]] },
      { c: "Les 2 irréguliers", r: [["", "する faire", "来(く)る venir"], ["Présent", "する・します", "来(く)る・来(き)ます"], ["Négatif", "しない・しません", "来(こ)ない・来(き)ません"], ["Passé", "した・しました", "来(き)た・来(き)ました"], ["Passé nég.", "しなかった・しませんでした", "来(こ)なかった・来(き)ませんでした"]] },
      { c: "Godan : quelle syllabe ?", r: [["Fin", "Négatif", "Poli", "Passé"], ["う", "わない", "います", "った"], ["つ", "たない", "ちます", "った"], ["る", "らない", "ります", "った"], ["む", "まない", "みます", "んだ"], ["ぶ", "ばない", "びます", "んだ"], ["ぬ", "なない", "にます", "んだ"], ["く", "かない", "きます", "いた"], ["ぐ", "がない", "ぎます", "いだ"], ["す", "さない", "します", "した"]] }
    ],
    cas: [
      { k: "neutre", t: "Forme neutre (dictionnaire)", f: "飲(の)む · 飲(の)まない · 飲(の)んだ · 飲(の)まなかった", r: "Neutre : godan → la dernière syllabe change (飲む → 飲まない, 飲んだ). Ichidan → on enlève る (食べない, 食べた).",
        ex: [["昨日(きのう)、友達(ともだち)に会(あ)った", "Hier, j'ai vu un ami."], ["今日(きょう)は出(で)かけない", "Aujourd'hui, je ne sors pas."]] },
      { k: "poli", t: "Forme polie (ます)", f: "radical en -i + ます・ません・ました・ませんでした", r: "Poli : godan → son -i (飲み), ichidan → sans る (食べ), puis ます, ません, ました, ませんでした.",
        ex: [["昨日(きのう)、大学(だいがく)に行(い)きませんでした", "Hier, je ne suis pas allé à la fac."], ["毎朝(まいあさ)、コーヒーを飲(の)みます", "Je bois un café tous les matins."]] },
      { k: "irr", t: "する・来る et exceptions", f: "する → しない, した · 来(く)る → 来(こ)ない, 来(き)た", r: "する → しない, した, します. 来る → こない, きた, きます (jamais de っ). 行く → 行った. ある → ない.",
        ex: [["友達(ともだち)が日本(にほん)に来(き)た", "Un ami est venu au Japon."], ["宿題(しゅくだい)をしなかった", "Je n'ai pas fait mes devoirs."], ["時間(じかん)がない", "Je n'ai pas le temps."]] }
    ],
    pieges: [["昨日(きのう)、来(き)った", "昨日(きのう)、来(き)た", "来る n'a jamais de っ."], ["帰(かえ)た", "帰(かえ)った", "Godan déguisés : 帰る, 入る, 走る, 知る, 切る, 要る."], ["会(あ)あない", "会(あ)わない", "う → わない."], ["昨日(きのう)しません", "昨日(きのう)しませんでした", "Au passé : ませんでした."]] },

  { id: "adj", g: "conj", t: "高い・静かな", s: "adjectifs en い et en な", src: "S7 · L32 · L33 · L34", mots: "takai shizuka adjectif i na kunai katta kunakatta kute couleur yokatta ii kirei",
    sens: "Deux familles. Les い se conjuguent tout seuls. Les な marchent comme un nom avec だ・です.",
    tabs: [
      { c: "En fin de phrase (poli = + です)", r: [["", "高(たか)い", "静(しず)か"], ["Présent", "高(たか)い", "静(しず)かだ"], ["Négatif", "高(たか)くない", "静(しず)かじゃない"], ["Passé", "高(たか)かった", "静(しず)かだった"], ["Passé nég.", "高(たか)くなかった", "静(しず)かじゃなかった"], ["« et »", "高(たか)くて", "静(しず)かで"], ["+ nom", "高(たか)い店(みせ)", "静(しず)かな店(みせ)"]] },
      { c: "いい (bien) se conjugue sur よい", r: [["Négatif", "よくない"], ["Passé", "よかった"], ["Passé nég.", "よくなかった"], ["« et »", "よくて"]] }
    ],
    cas: [
      { k: "conj", t: "Conjuguer l'adjectif", f: "い → くない・かった・くなかった", r: "い : on enlève い → くない, かった, くなかった (+ です). な : じゃない, だった・でした, じゃなかった. いい → よくない, よかった.",
        ex: [["昨日(きのう)の試験(しけん)は難(むずか)しくなかったです", "L'examen d'hier n'était pas difficile."], ["旅行(りょこう)はとても楽(たの)しかった", "Le voyage était super."], ["この辺(へん)は静(しず)かじゃない", "Le coin n'est pas calme."]] },
      { k: "nom", t: "Adjectif devant un nom", f: "高(たか)い + nom · 静(しず)かな + nom", r: "Devant un nom : い → rien, な → な. Jamais の après い.",
        ex: [["新(あたら)しい靴(くつ)を買(か)いました", "J'ai acheté des chaussures neuves."], ["有名(ゆうめい)なお寺(てら)を見(み)た", "J'ai vu un temple célèbre."], ["赤(あか)いかばん", "un sac rouge (赤, 青, 白, 黒, 黄色, 茶色 sont en い)"]] },
      { k: "et", t: "Relier : 〜くて・〜で", f: "い → くて · な et nom → で", r: "« … et … » : い → くて, な → で (jamais と). Le dernier adjectif porte le temps.",
        ex: [["この店(みせ)は安(やす)くておいしい", "Ce resto est bon et pas cher."], ["部屋(へや)はきれいで広(ひろ)かったです", "La chambre était propre et spacieuse."]] }
    ],
    pieges: [["寒(さむ)いでした", "寒(さむ)かったです", "Le passé se met sur l'adjectif."], ["面白(おもしろ)いだ", "面白(おもしろ)い", "Jamais だ après い."], ["きれくない", "きれいじゃない", "きれい, 有名 et 嫌い sont en な."], ["緑(みどり)いシャツ", "緑(みどり)のシャツ", "緑, ピンク, 紫 sont des noms → の."]] },

  { id: "naru", g: "conj", t: "〜くなる・〜になる", s: "devenir, rendre, choisir, adverbes", src: "L51", mots: "naru ninaru kunaru narimashita ninarimashita ninatte kudasai samukunarimashita devenir changer suru kusuru nisuru rendre choisir adverbe hayaku shizukani",
    sens: "Dire que quelque chose change (なる) ou qu'on le change soi-même (する).",
    tabs: [
      { c: "On accroche なる ou する", r: [["", "Devant なる・する"], ["寒(さむ)い", "寒(さむ)く + なる"], ["静(しず)か", "静(しず)かに + なる"], ["先生(せんせい)", "先生(せんせい)に + なる"], ["いい", "よく + なる"]] },
      { c: "なる est un godan normal", r: [["C'est devenu", "寒(さむ)くなった・なりました"], ["Ça va devenir", "寒(さむ)くなる・なります"], ["Ça ne devient pas", "寒(さむ)くならない・なりません"], ["Ça devient (en cours)", "寒(さむ)くなっている"], ["Je veux devenir", "先生(せんせい)になりたい"], ["Devenez… !", "元気(げんき)になってください"]] }
    ],
    cas: [
      { k: "devenir", t: "なる : devenir", f: "い → く + なる · な et nom → に + なる", r: "Devenir : い → くなる, な et nom → になる (いい → よくなる). Le changement s'est fait → なった・なりました.",
        ex: [["寒(さむ)くなりましたね", "Il commence à faire froid, hein. (c'est devenu froid)"], ["日本語(にほんご)が上手(じょうず)になりました", "Mon japonais s'est amélioré."], ["もう春(はる)になった", "C'est déjà le printemps."], ["早(はや)く元気(げんき)になってください", "Remettez-vous vite."], ["医者(いしゃ)になりたいです", "Je veux devenir médecin."], ["今日(きょう)は遅(おそ)くなる", "Aujourd'hui, je rentrerai tard. (ça va devenir tard)"]] },
      { k: "rendre", t: "する : rendre, choisir", f: "い → く + する · な et nom → に + する", r: "C'est moi qui change la chose → くする, にする. Au resto, nom + にします = « je vais prendre… ».",
        ex: [["もう少(すこ)し安(やす)くしてください", "Baissez un peu le prix, s'il vous plaît."], ["部屋(へや)をきれいにした", "J'ai rangé la chambre. (rendu propre)"], ["静(しず)かにしてください", "Faites moins de bruit, s'il vous plaît."], ["私(わたし)はラーメンにします", "Moi, je vais prendre des ramens."]] },
      { k: "adv", t: "Adverbes : tôt, vite, bien…", f: "い → く + verbe · な → に + verbe", r: "Adjectif devant un verbe : い → く, な → に (早く起きる, 静かに話す). いい → よく.",
        ex: [["明日(あした)、早(はや)く起(お)きます", "Demain, je me lève tôt."], ["漢字(かんじ)をきれいに書(か)く", "écrire joliment les kanjis"]] }
    ],
    pieges: [["寒(さむ)いになった", "寒(さむ)くなった", "い → く, jamais いに."], ["先生(せんせい)くなる", "先生(せんせい)になる", "Un nom prend に."], ["いくなった", "よくなった", "いい → よく."]] },

  /* ═════ Forme て ═════ */
  { id: "te", g: "te", t: "〜て・〜ている", s: "et…, s'il vous plaît, en train de, avoir le droit", src: "L23 · L24 · L25 · L35 · L47", mots: "te teiru teimasu tekudasai temoii enchainer demander en train de etat habitude permission avoir le droit progressif porter vetements",
    sens: "La forme て laisse l'action « en suspens » : la suite de la phrase dit quoi en faire.",
    tabs: [
      { c: "Fabriquer て : comme le passé", r: [["Passé", "Forme て"], ["食(た)べた", "食(た)べて"], ["買(か)った", "買(か)って"], ["飲(の)んだ", "飲(の)んで"], ["書(か)いた", "書(か)いて"], ["泳(およ)いだ", "泳(およ)いで"], ["話(はな)した", "話(はな)して"], ["した / 来(き)た", "して / 来(き)て"]] },
      { c: "いる se conjugue comme 食べる", r: [["", "Neutre", "Poli"], ["Présent", "〜ている", "〜ています"], ["Négatif", "〜ていない", "〜ていません"], ["Passé", "〜ていた", "〜ていました"], ["Passé nég.", "〜ていなかった", "〜ていませんでした"]] }
    ],
    cas: [
      { k: "suite", t: "〜て、〜て : enchaîner", f: "A て、B て、C (temps à la fin)", r: "Et… et… : て, て, et seul le DERNIER verbe porte le temps et la politesse.",
        ex: [["朝(あさ)起(お)きて、シャワーを浴(あ)びて、出(で)かけました", "Le matin, je me suis levé, j'ai pris une douche et je suis sorti."]] },
      { k: "kudasai", t: "〜てください : demander", f: "forme て + ください", r: "Demander de faire : て + ください.",
        ex: [["ちょっと待(ま)ってください", "Attendez un peu, s'il vous plaît."], ["もう一度(いちど)ゆっくり言(い)ってください", "Redites-le lentement, s'il vous plaît."]] },
      { k: "iru", t: "〜ている : en cours, état, habitude", f: "forme て + いる", r: "ている : en train de faire, état qui dure (marié, habiter, porter un vêtement, savoir) ou habitude.",
        ex: [["今(いま)、電話(でんわ)で話(はな)しています", "Je suis en train de parler au téléphone."], ["結婚(けっこん)しています", "Je suis marié. (état)"], ["眼鏡(めがね)をかけている", "Il porte des lunettes. (état)"], ["銀行(ぎんこう)で働(はたら)いている", "Je travaille dans une banque. (habitude)"], ["その店(みせ)を知(し)っています", "Je connais ce magasin. Négatif : 知(し)りません."], ["まだ食(た)べていない", "Je n'ai pas encore mangé."]] },
      { k: "moii", t: "〜てもいい : avoir le droit", f: "forme て + もいい (ですか)", r: "Avoir le droit : て + もいい. En question : « je peux… ? ». (Savoir faire = ことができる.)",
        ex: [["ここに座(すわ)ってもいいですか？", "Je peux m'asseoir ici ?"], ["写真(しゃしん)を撮(と)ってもいいよ", "Tu peux prendre des photos."]] }
    ],
    pieges: [["帽子(ぼうし)をかぶって人(ひと)", "帽子(ぼうし)をかぶっている人(ひと)", "Devant un nom, て seul ne suffit pas."], ["知(し)っていません", "知(し)りません", "Au négatif, 知る perd ている."], ["行(い)いて", "行(い)って", "行く est une exception."], ["かぶる pour tout", "かぶる・着(き)る・はく・かける", "Tête · haut du corps · bas du corps et pieds · lunettes."]] },

  { id: "naide", g: "te", t: "〜ないで", s: "ne faites pas…, sans faire…", src: "L48", mots: "naide naidekudasai ne pas interdiction sans faire",
    sens: "Le contraire de て : on part du négatif neutre (ない) et on ajoute で.",
    cas: [
      { k: "demande", t: "〜ないでください : ne faites pas", f: "négatif neutre + で + ください", r: "Demander de NE PAS faire : ない + でください. On part de ない, pas de て.",
        ex: [["ここで写真(しゃしん)を撮(と)らないでください", "Ne prenez pas de photos ici, s'il vous plaît."], ["心配(しんぱい)しないで", "Ne t'inquiète pas. (entre amis, sans ください)"]] },
      { k: "sans", t: "〜ないで : sans faire", f: "négatif neutre + で + verbe principal", r: "« Sans faire » : ない + で. Le dernier verbe porte le temps.",
        ex: [["朝(あさ)ご飯(はん)を食(た)べないで出(で)かけた", "Je suis sorti sans prendre de petit-déjeuner."], ["傘(かさ)を持(も)たないで来(き)ました", "Je suis venu sans parapluie."]] }
    ],
    pieges: [["泳(およ)いでないでください", "泳(およ)がないでください", "泳ぐ → 泳がない → 泳がないで."]] },

  { id: "motte", g: "te", t: "持っていく・連れてくる", s: "emporter, apporter, emmener, amener", src: "L38 · L49", mots: "motteiku mottekuru tsureteiku tsuretekuru emporter apporter emmener amener",
    sens: "Se déplacer avec quelque chose ou quelqu'un : « tenir + aller / venir ».",
    tabs: [{ c: "Quoi ? et dans quel sens ?", r: [["", "いく : on part", "くる : on vient ici"], ["Objet", "持(も)っていく", "持(も)ってくる"], ["Être vivant", "連(つ)れていく", "連(つ)れてくる"]] }],
    cas: [
      { k: "objet", t: "持って + いく・くる : un objet", f: "objet を 持(も)っていく / 持(も)ってくる", r: "Objet → 持って. On s'éloigne → いく, on vient ici → くる.",
        ex: [["明日(あした)、傘(かさ)を持(も)っていきます", "Demain, j'emporte un parapluie."], ["水(みず)を持(も)ってきてください", "Apportez-moi de l'eau, s'il vous plaît."]] },
      { k: "vivant", t: "連れて + いく・くる : quelqu'un", f: "personne を 連(つ)れていく / 連(つ)れてくる", r: "Personne ou animal → 連れて. On s'éloigne → いく, on vient ici → くる.",
        ex: [["友達(ともだち)をパーティーに連(つ)れてきた", "J'ai amené un ami à la fête."], ["犬(いぬ)を公園(こうえん)に連(つ)れていく", "J'emmène le chien au parc."]] }
    ],
    pieges: [["友達(ともだち)を持(も)ってきた", "友達(ともだち)を連(つ)れてきた", "Un ami, ça ne se porte pas."]] },

  /* ═════ Tournures ═════ */
  { id: "tai", g: "tour", t: "〜たい・ほしい", s: "vouloir faire, vouloir quelque chose", src: "L36 · L53", mots: "tai hoshii vouloir envie desir takunai takatta aimerais",
    sens: "たい = vouloir FAIRE (avec un verbe). ほしい = vouloir une CHOSE (avec un nom).",
    tabs: [
      { c: "Les deux se conjuguent comme un adj. en い (poli = + です)", r: [["", "食(た)べたい", "ほしい"], ["Je veux", "食(た)べたい", "ほしい"], ["Je ne veux pas", "食(た)べたくない", "ほしくない"], ["Je voulais", "食(た)べたかった", "ほしかった"], ["Je ne voulais pas", "食(た)べたくなかった", "ほしくなかった"]] },
      { c: "Fabriquer たい : ます → たい", r: [["Godan", "行(い)きます → 行(い)きたい"], ["Ichidan", "食(た)べます → 食(た)べたい"], ["する", "します → したい"], ["来(く)る", "来(き)ます → 来(き)たい"]] }
    ],
    cas: [
      { k: "tai", t: "〜たい : vouloir faire", f: "radical de ます + たい", r: "Vouloir FAIRE : ます → たい, puis たくない, たかった, たくなかった. L'objet prend が (ou を).",
        ex: [["日本(にほん)で働(はたら)きたいです", "J'aimerais travailler au Japon."], ["寿司(すし)が食(た)べたい", "J'ai envie de sushis."], ["今日(きょう)はどこにも行(い)きたくない", "Aujourd'hui, je n'ai envie d'aller nulle part."], ["子供(こども)の時(とき)、医者(いしゃ)になりたかった", "Petit, je voulais devenir médecin."], ["何(なに)が飲(の)みたい？", "Qu'est-ce que tu veux boire ?"]] },
      { k: "nom", t: "〜たい + nom : que je veux…", f: "verbe en たい + nom", r: "たい peut décrire un nom, comme un adj. en い : 食べたい物 = ce que je veux manger.",
        ex: [["食(た)べたい物(もの)がありますか？", "Il y a quelque chose que vous voulez manger ?"], ["行(い)きたい所(ところ)がたくさんある", "Il y a plein d'endroits où je veux aller."]] },
      { k: "hoshii", t: "ほしい : vouloir une chose", f: "nom + が + ほしい", r: "Vouloir une CHOSE : nom + が + ほしい (jamais を).",
        ex: [["新(あたら)しい自転車(じてんしゃ)がほしいです", "Je veux un nouveau vélo."], ["もっと時間(じかん)がほしかった", "J'aurais voulu plus de temps."], ["今(いま)は何(なに)もほしくない", "Je ne veux rien pour l'instant."]] }
    ],
    pieges: [["兄(あに)は行(い)きたい", "兄(あに)は行(い)きたいと言(い)っていた", "On n'affirme pas l'envie d'un autre : on la rapporte, ou on pose la question."], ["車(くるま)をほしい", "車(くるま)がほしい", "ほしい → が."], ["コーヒーを飲(の)みたいですか (pour offrir)", "コーヒーを飲(の)みませんか", "Pour proposer poliment : ませんか."]] },

  { id: "volitif", g: "tour", t: "〜ましょう・〜ませんか", s: "allons-y, ça vous dit ?, je vous aide ?", src: "L31 · L35 · L44", mots: "volitif mashou mashouka masenka you ou ikou proposer inviter offrir aide allons",
    sens: "Proposer de faire ensemble, inviter, ou offrir son aide.",
    tabs: [
      { c: "Les trois propositions", r: [["", "Neutre", "Poli"], ["Allons-y !", "行(い)こう", "行(い)きましょう"], ["Ça te dit ?", "行(い)かない？", "行(い)きませんか"], ["Je te l'ouvre ?", "開(あ)けようか", "開(あ)けましょうか"]] },
      { c: "Fabriquer la forme neutre", r: [["Godan : -u → -ou", "行(い)く → 行(い)こう"], ["", "飲(の)む → 飲(の)もう"], ["Ichidan : る → よう", "食(た)べる → 食(た)べよう"], ["Irréguliers", "する → しよう"], ["", "来(く)る → 来(こ)よう"]] }
    ],
    cas: [
      { k: "allons", t: "〜ましょう・〜よう : faisons-le !", f: "radical + ましょう · neutre : 行(い)こう", r: "Faisons-le : radical de ます + ましょう. Neutre : godan -u → -ou (行こう), ichidan る → よう (食べよう).",
        ex: [["一緒(いっしょ)に帰(かえ)りましょう", "Rentrons ensemble."], ["明日(あした)、早(はや)く起(お)きよう", "Demain, levons-nous tôt."]] },
      { k: "inviter", t: "〜ませんか・〜ない？ : ça te dit ?", f: "verbe au négatif + か", r: "Inviter : 〜ませんか (poli), 〜ない？ (neutre). Pas 〜たいですか.",
        ex: [["今度(こんど)、一緒(いっしょ)に食事(しょくじ)に行(い)きませんか？", "Ça vous dirait d'aller manger ensemble un de ces jours ?"], ["映画(えいが)、見(み)ない？", "On se fait un film ?"]] },
      { k: "offre", t: "〜ましょうか : je vous aide ?", f: "radical + ましょうか · neutre : 〜ようか", r: "Offrir son aide : radical + ましょうか. Ichidan : on enlève seulement る (開けましょうか).",
        ex: [["荷物(にもつ)を持(も)ちましょうか？", "Je porte vos bagages ?"], ["窓(まど)を閉(し)めようか？", "Je ferme la fenêtre ?"]] }
    ],
    pieges: [["窓(まど)を開(あ)かましょうか", "窓(まど)を開(あ)けましょうか", "開ける est ichidan : 開け + ましょうか."]] },

  { id: "niiku", g: "tour", t: "〜に行く", s: "aller faire quelque chose", src: "L38", mots: "niiku ni iku kuru kaeru aller faire but asobini tabeni",
    sens: "Se déplacer DANS LE BUT de faire quelque chose.",
    tabs: [{ c: "Devant に行く", r: [["Verbe", "ます enlevé : 食(た)べに行(い)く"], ["Nom d'activité", "direct : 買(か)い物(もの)に行(い)く"]] }],
    cas: [
      { k: "but", t: "〜に行く・来る・帰る", f: "(lieu に) + radical de ます + に + 行(い)く・来(く)る・帰(かえ)る", r: "Aller faire : radical de ます + に + 行く・来る・帰る. Avec un nom (買い物, 旅行, 散歩) : nom + に.",
        ex: [["友達(ともだち)と映画(えいが)を見(み)に行(い)きました", "Je suis allé voir un film avec un ami."], ["日本(にほん)に勉強(べんきょう)しに来(き)ました", "Je suis venu au Japon pour étudier."], ["新宿(しんじゅく)に買(か)い物(もの)に行(い)こう", "Allons faire du shopping à Shinjuku."], ["昼(ひる)ご飯(はん)を食(た)べに家(いえ)に帰(かえ)る", "Je rentre déjeuner à la maison."]] }
    ],
    pieges: [["遊(あそ)ぶに行(い)く", "遊(あそ)びに行(い)く", "Radical de ます, pas la forme du dictionnaire."]] },

  { id: "commander", g: "tour", t: "〜をください", s: "commander, refuser, avoir faim ou soif", src: "L43 · L44", mots: "kudasai onegaishimasu daijoubu kekkou onaka suita nodo kawaita restaurant commander faim soif konbini magasin",
    sens: "Se débrouiller au resto, au konbini, au magasin.",
    tabs: [{ c: "Faim et soif : au PASSÉ", r: [["", "Neutre", "Poli"], ["J'ai faim", "お腹(なか)が空(す)いた", "お腹(なか)が空(す)きました"], ["J'ai soif", "喉(のど)が渇(かわ)いた", "喉(のど)が渇(かわ)きました"]] }],
    cas: [
      { k: "demander", t: "ください・お願いします", f: "chose + を (+ nombre) + ください / お願(ねが)いします", r: "Commander : chose を (+ quantité) + ください ou お願いします. La quantité va après を.",
        ex: [["水(みず)を二(ふた)つください", "Deux verres d'eau, s'il vous plaît."], ["お会計(かいけい)をお願(ねが)いします", "L'addition, s'il vous plaît."], ["袋(ふくろ)は大丈夫(だいじょうぶ)です", "Pas besoin de sac, merci."], ["これをください", "Je vais prendre ça."]] },
      { k: "faim", t: "お腹が空いた・喉が渇いた", f: "お腹(なか)が空(す)いた · 喉(のど)が渇(かわ)いた", r: "« J'ai faim / soif » se dit au PASSÉ : le ventre s'est vidé, la gorge s'est asséchée.",
        ex: [["お腹(なか)が空(す)きました。何(なに)か食(た)べませんか？", "J'ai faim. On mange quelque chose ?"], ["喉(のど)が渇(かわ)いたね", "On a soif, hein."]] }
    ],
    pieges: [["お腹(なか)が空(す)く (maintenant)", "お腹(なか)が空(す)いた", "Le ventre est déjà vide → passé."], ["いいえ (pour refuser)", "大丈夫(だいじょうぶ)です", "Plus poli qu'un « non » direct."]] },

  { id: "citer", g: "tour", t: "〜と思う・〜と言う・でしょう", s: "je pense que, il a dit que, sans doute", src: "L23 · L48 · L50", mots: "to omou toiu toitta deshou darou penser dire rapporter citation peut-etre sans doute je me demande",
    sens: "と ferme les guillemets : ce qu'on pense ou ce qu'on dit. でしょう = sans doute.",
    tabs: [{ c: "Avant と : toujours le NEUTRE", r: [["Verbe", "行(い)くと思(おも)う"], ["Adj. い", "高(たか)いと思(おも)う"], ["Adj. な", "静(しず)かだと思(おも)う"], ["Nom", "学生(がくせい)だと思(おも)う"]] }],
    cas: [
      { k: "omou", t: "〜と思う : je pense que", f: "phrase au neutre + と + 思(おも)う", r: "Penser que : phrase au NEUTRE + と思う. Nom ou adj. な : on garde だ (学生だと思う).",
        ex: [["明日(あした)は雨(あめ)が降(ふ)ると思(おも)います", "Je pense qu'il va pleuvoir demain."], ["この店(みせ)は高(たか)くないと思(おも)う", "Je pense que ce magasin n'est pas cher."]] },
      { k: "iu", t: "〜と言う : il a dit que", f: "phrase au neutre + と + 言(い)う", r: "Dire que : phrase au NEUTRE + と言う. Comment dit-on… ? = 〜は日本語で何と言いますか.",
        ex: [["田中(たなか)さんは明日(あした)来(く)ると言(い)いました", "Tanaka a dit qu'il viendrait demain."], ["これは日本語(にほんご)で何(なん)と言(い)いますか？", "Comment ça se dit en japonais ?"]] },
      { k: "desho", t: "でしょう・だろう : sans doute", f: "phrase au neutre + でしょう (poli) / だろう (neutre)", r: "Sans doute : neutre + でしょう / だろう. Ici だ disparaît (学生でしょう). + か = « je me demande ».",
        ex: [["明日(あした)も寒(さむ)いでしょう", "Il fera sans doute froid demain aussi."], ["どちらが勝(か)つでしょうか？", "Je me demande lequel va gagner."]] }
    ],
    pieges: [["来(き)ますと思(おも)います", "来(く)ると思(おも)います", "Jamais ます devant と思う."], ["暇(ひま)と思(おも)う", "暇(ひま)だと思(おも)う", "だ obligatoire après un nom ou un adj. な."], ["雨(あめ)だでしょう", "雨(あめ)でしょう", "Pas de だ devant でしょう."]] },

  { id: "koto", g: "tour", t: "〜のが好き・〜ことができる", s: "aimer faire, savoir faire, mon passe-temps c'est de…", src: "L26 · L45 · L75", mots: "no koto nominalisation nogasuki kotogadekiru shumi aimer faire savoir faire pouvoir passe-temps",
    sens: "Pour mettre un verbe à la place d'un nom, on lui ajoute の ou こと : « le fait de… ».",
    cas: [
      { k: "aimer", t: "〜のが好き : aimer faire", f: "verbe neutre + のが + 好(す)き・嫌(きら)い・上手(じょうず)", r: "Aimer FAIRE : verbe neutre + のが + 好き・嫌い・上手・下手.",
        ex: [["一人(ひとり)で旅行(りょこう)するのが好(す)きです", "J'aime voyager seul."], ["兄(あに)は絵(え)を描(か)くのが上手(じょうず)だ", "Mon frère dessine bien."]] },
      { k: "savoir", t: "〜ことができる : savoir, pouvoir faire", f: "verbe neutre + ことができる", r: "Savoir ou pouvoir faire : verbe neutre + ことができる (できます, できない…).",
        ex: [["漢字(かんじ)を読(よ)むことができますか？", "Vous savez lire les kanjis ?"], ["ここでお金(かね)を下(お)ろすことができます", "On peut retirer de l'argent ici."]] },
      { k: "hobby", t: "趣味は〜ことです", f: "趣味(しゅみ)は + verbe neutre + ことです", r: "Mon passe-temps, c'est de… : verbe neutre + ことです. Ici こと obligatoire, pas の.",
        ex: [["趣味(しゅみ)は写真(しゃしん)を撮(と)ることです", "Mon passe-temps, c'est la photo."]] }
    ],
    pieges: [["泳(およ)ぐが好(す)き", "泳(およ)ぐのが好(す)き", "Une particule s'accroche à un nom, pas à un verbe."], ["趣味(しゅみ)は読(よ)むのです", "趣味(しゅみ)は読(よ)むことです", "こと obligatoire avant です."]] },

  { id: "exp", g: "tour", t: "〜たことがある", s: "avoir déjà fait, n'avoir jamais fait", src: "L51", mots: "takotogaaru kotogaaru kotoganai kotogaarimasu experience deja jamais ichidomo hajimete",
    sens: "Parler d'une expérience dans sa vie. Mot à mot : « le fait d'avoir fait existe ».",
    tabs: [{ c: "Le verbe reste au PASSÉ, c'est ある qui change", r: [["", "Neutre", "Poli"], ["Déjà fait", "行(い)ったことがある", "行(い)ったことがあります"], ["Jamais fait", "行(い)ったことがない", "行(い)ったことがありません"], ["Déjà fait ?", "行(い)ったことある？", "行(い)ったことがありますか"]] }],
    cas: [
      { k: "deja", t: "〜たことがある : déjà", f: "verbe au passé neutre + ことがある", r: "Avoir déjà fait (dans sa vie) : verbe au PASSÉ neutre + ことがある. On peut ajouter 一度, 何回も.",
        ex: [["日本(にほん)に行(い)ったことがありますか？", "Vous êtes déjà allé au Japon ?"], ["富士山(ふじさん)に一度(いちど)登(のぼ)ったことがある", "J'ai déjà gravi le mont Fuji une fois."], ["この映画(えいが)は何回(なんかい)も見(み)たことがあります", "J'ai déjà vu ce film plusieurs fois."]] },
      { k: "jamais", t: "〜たことがない : jamais", f: "verbe au passé neutre + ことがない", r: "N'avoir JAMAIS fait : le verbe reste au passé positif, le négatif va sur ある → ことがない・ことがありません.",
        ex: [["納豆(なっとう)を食(た)べたことがない", "Je n'ai jamais mangé de natto."], ["一度(いちど)も着物(きもの)を着(き)たことがありません", "Je n'ai jamais porté de kimono. (pas une seule fois)"]] }
    ],
    pieges: [["行(い)かなかったことがある", "行(い)ったことがない", "Le négatif va sur ある."], ["行(い)くことがある", "行(い)ったことがある", "Sans le passé, le sens change : « il m'arrive d'y aller »."], ["昨日(きのう)行(い)ったことがある", "昨日(きのう)行(い)った", "Avec une date précise : simple passé."]] },

  /* ═════ Construire la phrase ═════ */
  { id: "question", g: "phr", t: "か・の？・なに・どこ", s: "poser une question", src: "L3 · L6 · L25", mots: "ka no nano question qui quoi ou quand comment combien pourquoi dare nani doko itsu ikura dou doushite donna",
    sens: "Poli : phrase + か. Neutre : on monte la voix. の ajoute « ah bon ? » ou « c'est que… ? ».",
    tabs: [
      { c: "Trois façons de demander", r: [["", "Nom, adj. な", "Verbe, adj. い"], ["Poli", "暇(ひま)ですか", "行(い)きますか"], ["Neutre", "暇(ひま)？", "行(い)く？"], ["Ah bon ?", "暇(ひま)なの？", "行(い)くの？"]] },
      { c: "Les mots interrogatifs", r: [["誰(だれ) qui", "何(なに) quoi"], ["どこ où", "いつ quand"], ["何時(なんじ) quelle heure", "いくら combien (prix)"], ["何人(なんにん) combien de gens", "どのくらい combien de temps"], ["どう comment", "どんな quel genre de"], ["どれ lequel (3 et +)", "どちら lequel (2)"], ["どうして pourquoi", "なんで pourquoi (oral)"]] }
    ],
    cas: [
      { k: "forme", t: "か・？・の？", f: "poli + か · neutre + ？ · neutre + の？", r: "Poli : + か. Neutre : la voix, ou + の (surprise). なの？ seulement après un nom ou un adj. な.",
        ex: [["明日(あした)、暇(ひま)ですか？", "Vous êtes libre demain ?"], ["え、もう帰(かえ)るの？", "Hein, tu rentres déjà ?"], ["寒(さむ)いの？", "Tu as froid ?"]] },
      { k: "mots", t: "どこ・いつ・何・どんな…", f: "le mot interrogatif prend la place de la réponse", r: "Le mot interrogatif se met à la PLACE de la réponse, avec sa particule : どこで食べますか, 何を買いますか.",
        ex: [["昨日(きのう)、どこで食(た)べましたか？", "Où avez-vous mangé hier ?"], ["誰(だれ)と行(い)くの？", "Tu y vas avec qui ?"], ["どんな音楽(おんがく)が好(す)きですか？", "Vous aimez quel genre de musique ?"], ["駅(えき)までどのくらいかかりますか？", "Il faut combien de temps jusqu'à la gare ?"]] }
    ],
    pieges: [["寒(さむ)いなの？", "寒(さむ)いの？", "なの seulement après un nom ou un adj. な."], ["学生(がくせい)だか？", "学生(がくせい)なの？ / 学生(がくせい)ですか？", "だか n'existe pas."]] },

  { id: "kosoado", g: "phr", t: "これ・この・ここ", s: "ce, ça, ici, là-bas", src: "L27", mots: "kore sore are dore kono sono ano dono koko soko asoko doko kochira demonstratif ce ceci cela ici la-bas",
    sens: "Montrer selon la distance : こ près de moi, そ près de toi, あ loin de nous deux, ど question.",
    tabs: [{ c: "Le tableau こそあど", r: [["", "Tout seul", "+ nom", "Lieu"], ["こ", "これ", "この本(ほん)", "ここ"], ["そ", "それ", "その本(ほん)", "そこ"], ["あ", "あれ", "あの本(ほん)", "あそこ"], ["ど", "どれ", "どの本(ほん)", "どこ"]] }],
    cas: [
      { k: "distance", t: "こ・そ・あ・ど", f: "これ = ça · この + nom = ce… · ここ = ici", r: "こ près de moi, そ près de toi, あ loin, ど question. Devant un nom : この本. Tout seul : これ.",
        ex: [["このかばんは誰(だれ)のですか？", "À qui est ce sac ?"], ["それは何(なん)ですか？", "C'est quoi, ça (près de toi) ?"], ["あそこの建物(たてもの)は学校(がっこう)です", "Le bâtiment là-bas, c'est une école."], ["どの電車(でんしゃ)に乗(の)りますか？", "Quel train prenez-vous ?"]] }
    ],
    pieges: [["これ本(ほん)", "この本(ほん)", "Devant un nom : この."], ["このは高(たか)い", "これは高(たか)い", "Tout seul : これ."]] },

  { id: "relative", g: "phr", t: "昨日買った本", s: "« le livre que j'ai acheté hier »", src: "L19 · L33 · L71", mots: "relative qui que ou dont katta hon decrire un nom avec une phrase proposition kinou yonda le livre que j'ai lu",
    sens: "Décrire un nom avec toute une phrase. En français : nom + « qui / que / où » + phrase. En japonais : phrase + nom, et c'est tout.",
    tabs: [
      { c: "La méthode, pas à pas", r: [["1. Français", "le livre | que j'ai acheté hier"], ["2. On retourne", "hier j'ai acheté | livre"], ["3. Verbe au neutre", "昨日(きのう)買(か)った | 本(ほん)"], ["4. On colle", "昨日(きのう)買(か)った本(ほん)"]] },
      { c: "Tous les temps marchent", r: [["que je lis, lirai", "読(よ)む本(ほん)"], ["que j'ai lu", "読(よ)んだ本(ほん)"], ["que je ne lis pas", "読(よ)まない本(ほん)"], ["que je n'ai pas lu", "読(よ)まなかった本(ほん)"], ["que je suis en train de lire", "読(よ)んでいる本(ほん)"], ["que je veux lire", "読(よ)みたい本(ほん)"]] }
    ],
    cas: [
      { k: "que", t: "« que » : ce que j'ai fait, acheté…", f: "(quand, où) + verbe neutre + nom", r: "« Le X que… » : phrase au NEUTRE collée devant le nom. Pas de mot pour « que », pas de の.",
        ex: [["昨日(きのう)見(み)た映画(えいが)は面白(おもしろ)かった", "Le film que j'ai vu hier était intéressant."], ["京都(きょうと)で撮(と)った写真(しゃしん)を見(み)せてください", "Montrez-moi les photos que vous avez prises à Kyoto."]] },
      { k: "qui", t: "« qui » : la personne qui…", f: "phrase au neutre + 人(ひと)", r: "« Le X qui… » : même chose. Une action en cours ou un vêtement porté → ている devant le nom.",
        ex: [["あそこで電話(でんわ)している人(ひと)は誰(だれ)ですか？", "Qui est la personne qui téléphone là-bas ?"], ["英語(えいご)が分(わ)かる人(ひと)がいますか？", "Il y a quelqu'un qui comprend l'anglais ?"], ["東京(とうきょう)に住(す)んでいる友達(ともだち)", "un ami qui habite à Tokyo"]] },
      { k: "sujet", t: "Quelqu'un d'autre fait l'action : が", f: "personne + が + verbe neutre + nom", r: "Dans la description, celui qui fait l'action prend が (ou の), jamais は.",
        ex: [["母(はは)が作(つく)ったケーキはおいしい", "Le gâteau que ma mère a fait est bon."], ["これは友達(ともだち)がくれた本(ほん)です", "C'est le livre qu'un ami m'a donné."]] },
      { k: "ou", t: "« où », « quand » : le lieu, le jour", f: "phrase au neutre + 所(ところ)・店(みせ)・日(ひ)・時(とき)", r: "« Le lieu où… », « le jour où… » : pareil, on ne traduit pas « où ».",
        ex: [["昨日(きのう)行(い)った店(みせ)は安(やす)かった", "Le magasin où je suis allé hier n'était pas cher."], ["日本(にほん)に来(き)た日(ひ)、雪(ゆき)が降(ふ)っていた", "Le jour où je suis arrivé au Japon, il neigeait."]] }
    ],
    pieges: [["先週(せんしゅう)の見(み)た映画(えいが)", "先週(せんしゅう)見(み)た映画(えいが)", "Pas de の : il y a un verbe avant le nom."], ["着(き)ます人(ひと)", "着(き)ている人(ひと)", "Jamais ます devant un nom."], ["母(はは)は作(つく)ったケーキ", "母(はは)が作(つく)ったケーキ", "Dans la description → が."], ["本(ほん)昨日(きのう)買(か)った", "昨日(きのう)買(か)った本(ほん)", "Le nom est à la fin."]] },

  { id: "iruaru", g: "phr", t: "いる・ある", s: "il y a, se trouver, avoir", src: "L9 · L13", mots: "iru aru imasu arimasu il y a exister avoir posseder se trouver nai",
    sens: "Ça bouge tout seul (gens, animaux) → いる. Le reste (objets, lieux, temps, rendez-vous) → ある.",
    tabs: [{ c: "Attention : le négatif de ある est ない", r: [["", "いる", "ある"], ["Présent", "いる・います", "ある・あります"], ["Négatif", "いない・いません", "ない・ありません"], ["Passé", "いた・いました", "あった・ありました"], ["Passé nég.", "いなかった・いませんでした", "なかった・ありませんでした"]] }],
    cas: [
      { k: "ilya", t: "Il y a… / X est à…", f: "lieu に X が いる・ある / X は lieu に いる・ある", r: "Vivant → いる, chose → ある. Le lieu prend に, jamais で.",
        ex: [["駅(えき)の前(まえ)に人(ひと)がたくさんいる", "Il y a beaucoup de monde devant la gare."], ["この近(ちか)くにコンビニがありますか？", "Il y a un konbini près d'ici ?"], ["トイレは二階(にかい)にあります", "Les toilettes sont au premier étage. (二階 = 2e niveau)"]] },
      { k: "avoir", t: "Avoir : un frère, du temps…", f: "X が いる・ある", r: "« Avoir » = « il existe » : 兄がいる, 時間がある. Avec が, jamais 持つ pour les gens.",
        ex: [["兄(あに)が二人(ふたり)います", "J'ai deux grands frères."], ["明日(あした)、約束(やくそく)がある", "J'ai un rendez-vous demain."], ["お金(かね)がない", "Je n'ai pas d'argent."]] }
    ],
    pieges: [["人(ひと)がたくさんあった", "人(ひと)がたくさんいた", "Des gens → いる."], ["図書館(としょかん)で学生(がくせい)がいた", "図書館(としょかん)に学生(がくせい)がいた", "いる・ある → に."], ["時間(じかん)があらない", "時間(じかん)がない", "ある → ない."]] },

  { id: "comparer", g: "phr", t: "より・の方が・一番", s: "plus que, préférer, le plus", src: "L33 · L41 · L45", mots: "yori nohouga ichiban dochira docchi dore comparer comparatif superlatif preferer plus que",
    sens: "L'adjectif ne change jamais : ce sont les petits mots autour qui comparent.",
    tabs: [{ c: "Les phrases types", r: [["A est plus … que B", "AはBより高(たか)い"], ["Lequel des deux ?", "AとB、どちらが好(す)き？"], ["Je préfère A", "Aの方(ほう)が好(す)き"], ["Je préfère A à B", "BよりAの方(ほう)が好(す)き"], ["Le plus… (3 et +)", "Aが一番(いちばん)好(す)き"]] }],
    cas: [
      { k: "plus", t: "より : plus que", f: "A は B より + adjectif", r: "A は B より + adjectif : より se colle à celui qui sert de repère (« que B »).",
        ex: [["電車(でんしゃ)はバスより速(はや)いです", "Le train est plus rapide que le bus."], ["田中(たなか)さんは兄(あに)より背(せ)が高(たか)い", "Tanaka est plus grand que mon frère."]] },
      { k: "prefere", t: "の方が : préférer", f: "(B より) A の方(ほう)が + 好(す)き・いい", r: "Préférer A : A の方が好き. Deux choix → どちら (oral : どっち).",
        ex: [["紅茶(こうちゃ)よりコーヒーの方(ほう)が好(す)きです", "Je préfère le café au thé."], ["肉(にく)と魚(さかな)、どちらがいいですか？", "Vous préférez la viande ou le poisson ?"]] },
      { k: "ichiban", t: "一番 : le plus", f: "(groupe の中(なか)で) A が一番(いちばん) + adjectif", r: "Le plus : 一番 + adjectif. À partir de trois choix : どれ, 何, 誰 + が一番….",
        ex: [["日本料理(にほんりょうり)の中(なか)で寿司(すし)が一番(いちばん)好(す)きです", "Dans la cuisine japonaise, ce que je préfère, ce sont les sushis."], ["どれが一番(いちばん)安(やす)いですか？", "Lequel est le moins cher ?"]] }
    ],
    pieges: [["電車(でんしゃ)よりバスは速(はや)い (le train est plus rapide)", "電車(でんしゃ)はバスより速(はや)い", "より va avec le perdant."]] },

  /* ═════ Nombres et temps ═════ */
  { id: "nombre", g: "nb", t: "三人・二つ・三回", s: "compter les gens, les choses, les fois", src: "L12 · L13 · L21 · L51", mots: "hitori futari sannin hitotsu futatsu mittsu kai compteur nombre combien nannin ikutsu",
    sens: "Le nombre se met APRÈS le nom et sa particule, juste avant le verbe.",
    tabs: [{ c: "Les trois compteurs les plus utiles", r: [["", "Gens", "Choses", "Fois"], ["1", "一人(ひとり)", "一(ひと)つ", "一回(いっかい)"], ["2", "二人(ふたり)", "二(ふた)つ", "二回(にかい)"], ["3", "三人(さんにん)", "三(みっ)つ", "三回(さんかい)"], ["4", "四人(よにん)", "四(よっ)つ", "四回(よんかい)"], ["5", "五人(ごにん)", "五(いつ)つ", "五回(ごかい)"], ["6", "六人(ろくにん)", "六(むっ)つ", "六回(ろっかい)"], ["?", "何人(なんにん)", "いくつ", "何回(なんかい)"]] }],
    cas: [
      { k: "gens", t: "〜人 : compter les gens", f: "nom が + N人(にん) + verbe", r: "Gens : 一人(ひとり), 二人(ふたり), puis 三人, 四人(よにん)… Le nombre va après が, sans particule.",
        ex: [["日本人(にほんじん)の友達(ともだち)が三人(さんにん)います", "J'ai trois amis japonais."], ["何人(なんにん)で来(き)ましたか？", "Vous êtes venus à combien ?"]] },
      { k: "choses", t: "〜つ : compter les choses", f: "nom を + 一(ひと)つ・二(ふた)つ… + verbe", r: "Choses : 一つ, 二つ, 三つ… après を ou が. Marche pour presque tout quand on ne connaît pas le compteur.",
        ex: [["りんごを三(みっ)つ買(か)いました", "J'ai acheté trois pommes."], ["質問(しつもん)が一(ひと)つあります", "J'ai une question."]] },
      { k: "fois", t: "〜回 : combien de fois", f: "一週間(いっしゅうかん)に + N回(かい) + verbe", r: "Fréquence : période + に + N回 (一週間に三回 = 3 fois par semaine).",
        ex: [["一週間(いっしゅうかん)に三回(さんかい)泳(およ)ぎます", "Je nage trois fois par semaine."], ["もう一回(いっかい)言(い)ってください", "Redites-le encore une fois."]] }
    ],
    pieges: [["二人(ふたり)友達(ともだち)がいる", "友達(ともだち)が二人(ふたり)いる", "Le nombre va après le nom."], ["四人(よんにん)", "四人(よにん)", "4 personnes se lit よにん."]] },

  { id: "duree", g: "nb", t: "3時・3時間・ごろ・ぐらい", s: "à quelle heure, combien de temps, depuis", src: "L10 · L20 · L21 · L30 · L60", mots: "ji jikan goro gurai kurai heure duree environ vers depuis pendant kagetsu nenkan shuukan",
    sens: "Un MOMENT sur l'horloge (3時) ou une DURÉE au chronomètre (3時間) : ça change la particule.",
    tabs: [{ c: "Moment ou durée ?", r: [["", "Moment", "Durée"], ["Exemple", "3時(さんじ)に", "3時間(さんじかん)"], ["Particule", "に", "rien"], ["Environ", "3時(さんじ)ごろ", "3時間(さんじかん)ぐらい"], ["Mots", "時(じ), 月(がつ), 曜日(ようび)", "時間(じかん), 分(ふん), 週間(しゅうかん), か月(げつ), 年(ねん)"]] }],
    cas: [
      { k: "moment", t: "ごろ : vers telle heure", f: "3時(さんじ) + ごろ (に)", r: "Un moment (« vers 3 h ») → ごろ.",
        ex: [["昨日(きのう)、11時(じゅういちじ)ごろ寝(ね)ました", "Hier, je me suis couché vers 11 h."]] },
      { k: "duree", t: "ぐらい : environ telle durée", f: "2時間(にじかん) + (ぐらい) + verbe", r: "Une durée → sans particule. « Environ » → ぐらい. 間, 分, か月 = durée.",
        ex: [["毎日(まいにち)、2時間(にじかん)ぐらい勉強(べんきょう)します", "J'étudie environ 2 heures par jour."], ["駅(えき)まで10分(じゅっぷん)かかります", "Il faut 10 minutes jusqu'à la gare."]] },
      { k: "depuis", t: "Depuis : durée + ている", f: "durée + forme て + いる", r: "« Depuis » + durée = la durée toute seule + ている. « Depuis » + date = から.",
        ex: [["日本語(にほんご)を一年(いちねん)勉強(べんきょう)しています", "J'étudie le japonais depuis un an."], ["4月(しがつ)から東京(とうきょう)に住(す)んでいます", "J'habite à Tokyo depuis avril."]] }
    ],
    pieges: [["4(よん)か月(げつ)ごろ", "4(よん)か月(げつ)ぐらい", "Une durée → ぐらい."], ["8時間(はちじかん)のバス", "8時(はちじ)のバス", "Le bus de 8 h = un moment."], ["2時間(にじかん)に勉強(べんきょう)した", "2時間(にじかん)勉強(べんきょう)した", "Pas de に après une durée."]] }
];
/* Tous les points : "te.iru" → { p, k, t, r, f: la fiche } */
globalThis.POINTS = Object.fromEntries(FICHES.flatMap(f => f.cas.map(c => [`${f.id}.${c.k}`, { ...c, p: `${f.id}.${c.k}`, f }])));
