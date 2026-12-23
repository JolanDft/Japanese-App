/* Lexique : le vocabulaire affiché avec chaque question est retrouvé ici, tout seul.
   Une ligne = forme(s) | français. Formes en plus (séparées par une virgule) pour les mots qui changent de lecture.
   ! devant = mot reconnu mais jamais affiché (il donnerait la réponse). Les nombres sont ignorés d'office. */
globalThis.MOTS = `
!私(わたし) | je, moi
!誰(だれ) | qui
!一番(いちばん) | le plus
!方(ほう) | (comparaison)
!何(なに),何(なん) | quoi
!大丈夫(だいじょうぶ) | ça va
!中(なか) | dans
!願(ねが)い | s'il vous plaît
!前(まえ) | avant, devant
!時(とき) | quand
!物(もの) | chose
今(いま) | maintenant
昨日(きのう) | hier
一昨日(おととい) | avant-hier
今日(きょう) | aujourd'hui
明日(あした) | demain
明後日(あさって) | après-demain
今朝(けさ) | ce matin
今晩(こんばん) | ce soir
朝(あさ) | matin
昼(ひる) | midi, journée
晩(ばん) | soir
夜(よる) | nuit, soir
午後(ごご) | après-midi
先週(せんしゅう) | la semaine dernière
来週(らいしゅう) | la semaine prochaine
週末(しゅうまつ) | week-end
先月(せんげつ) | le mois dernier
今月(こんげつ) | ce mois-ci
来月(らいげつ) | le mois prochain
去年(きょねん) | l'an dernier
今年(ことし) | cette année
来年(らいねん) | l'an prochain
半年(はんとし) | six mois
毎日(まいにち) | tous les jours
毎朝(まいあさ) | tous les matins
毎週(まいしゅう) | toutes les semaines
月曜日(げつようび) | lundi
火曜日(かようび) | mardi
水曜日(すいようび) | mercredi
木曜日(もくようび) | jeudi
金曜日(きんようび) | vendredi
土曜日(どようび) | samedi
日曜日(にちようび) | dimanche
!月(げつ) | mois
日(ひ) | jour
祝日(しゅくじつ) | jour férié
誕生日(たんじょうび) | anniversaire
最近(さいきん) | ces derniers temps
昔(むかし) | autrefois
将来(しょうらい) | à l'avenir
今度(こんど) | la prochaine fois
今回(こんかい) | cette fois-ci
最初(さいしょ) | au début
初(はじ)めて | pour la première fois
後(あと) | après
次(つぎ) | prochain, suivant
時間(じかん) | temps
一緒(いっしょ)に | ensemble
一度(いちど) | une fois
一人(ひとり)で | seul
全然(ぜんぜん) | pas du tout
急(きゅう)に | soudain
本当(ほんとう) | vraiment
少(すこ)し | un peu
季節(きせつ) | saison
春(はる) | printemps
夏(なつ) | été
秋(あき) | automne
冬(ふゆ) | hiver
夏休(なつやす)み | vacances d'été
天気(てんき) | temps (météo)
天気予報(てんきよほう) | météo (bulletin)
雨(あめ) | pluie
雪(ゆき) | neige
晴(は)れ | beau temps
晴(は)れる | se dégager (ciel)
空(そら) | ciel
台風(たいふう) | typhon
地震(じしん) | tremblement de terre
友達(ともだち) | ami
家族(かぞく) | famille
両親(りょうしん) | parents
父(ちち) | mon père
母(はは) | ma mère
お母(かあ)さん | maman, mère
兄(あに) | mon grand frère
姉(あね) | ma grande sœur
弟(おとうと) | mon petit frère
妹(いもうと) | ma petite sœur
兄弟(きょうだい) | frères et sœurs
祖父(そふ) | mon grand-père
祖母(そぼ) | ma grand-mère
息子(むすこ) | fils
子供(こども) | enfant
子(こ) | enfant
大人(おとな) | adulte
彼(かれ) | lui, petit ami
彼女(かのじょ) | elle, petite amie
君(きみ) | toi
人(ひと) | personne
方(かた) | façon de…
男(おとこ) | homme
女(おんな) | femme
年上(としうえ) | plus âgé
田中(たなか)さん | Tanaka
鈴木(すずき)さん | Suzuki
先生(せんせい) | professeur
学生(がくせい) | étudiant
医者(いしゃ) | médecin
看護師(かんごし) | infirmier
会社員(かいしゃいん) | employé de bureau
社員(しゃいん) | employé
社長(しゃちょう) | patron
部長(ぶちょう) | chef de service
同僚(どうりょう) | collègue
店員(てんいん) | vendeur
駅員(えきいん) | employé de gare
警官(けいかん) | policier
歌手(かしゅ) | chanteur
お客(きゃく)さん | client
観光客(かんこうきゃく) | touriste
外国人(がいこくじん) | étranger (personne)
日本人(にほんじん) | Japonais
名前(なまえ) | nom
住所(じゅうしょ) | adresse
仕事(しごと) | travail
会社(かいしゃ) | entreprise, bureau
工場(こうじょう) | usine
会議(かいぎ) | réunion
会議中(かいぎちゅう) | en réunion
会議室(かいぎしつ) | salle de réunion
資料(しりょう) | documents, dossier
書類(しょるい) | papiers, formulaire
受付(うけつけ) | accueil
面接(めんせつ) | entretien (d'embauche)
給料(きゅうりょう) | salaire
残業(ざんぎょう)する | faire des heures supplémentaires
経験(けいけん) | expérience
経験(けいけん)する | vivre une expérience
連絡(れんらく)する | contacter
予約(よやく)する | réserver
約束(やくそく) | rendez-vous, promesse
学校(がっこう) | école
大学(だいがく) | université
高校(こうこう) | lycée
教室(きょうしつ) | salle de classe
授業(じゅぎょう) | cours
宿題(しゅくだい) | devoirs
試験(しけん) | examen
!中(ちゅう) | pendant
質問(しつもん) | question
言葉(ことば) | mot
意味(いみ) | sens
漢字(かんじ) | kanji
字(じ) | caractère, écriture
辞書(じしょ) | dictionnaire
数学(すうがく) | maths
歴史(れきし) | histoire
日本語(にほんご) | japonais (langue)
英語(えいご) | anglais
中国語(ちゅうごくご) | chinois
語(ご) | langue
会話(かいわ) | conversation
日記(にっき) | journal intime
日本(にほん) | Japon
東京(とうきょう) | Tokyo
東京駅(とうきょうえき) | gare de Tokyo
新宿(しんじゅく) | Shinjuku
大阪(おおさか) | Osaka
京都(きょうと) | Kyoto
奈良(なら) | Nara
沖縄(おきなわ) | Okinawa
北海道(ほっかいどう) | Hokkaido
富士山(ふじさん) | mont Fuji
中国(ちゅうごく) | Chine
韓国(かんこく) | Corée
国(くに) | pays
外国(がいこく) | étranger (pays)
世界(せかい) | monde
町(まち) | ville
家(いえ) | maison
部屋(へや) | chambre, pièce
台所(だいどころ) | cuisine (pièce)
お風呂(ふろ) | bain
庭(にわ) | jardin
窓(まど) | fenêtre
鍵(かぎ) | clé
机(つくえ) | bureau, table
椅子(いす) | chaise
布団(ふとん) | futon
冷蔵庫(れいぞうこ) | frigo
洗濯機(せんたくき) | machine à laver
電気(でんき) | lumière, électricité
隣(となり) | à côté
上(うえ) | dessus
後(うし)ろ | derrière
外(そと) | dehors
右(みぎ) | droite
所(ところ) | endroit
駅(えき) | gare
駅前(えきまえ) | devant la gare
空港(くうこう) | aéroport
店(みせ) | magasin, restaurant
屋(や) | (magasin de…)
本屋(ほんや) | librairie
市場(いちば) | marché
銀行(ぎんこう) | banque
病院(びょういん) | hôpital
郵便局(ゆうびんきょく) | poste
市役所(しやくしょ) | mairie
交番(こうばん) | poste de police
図書館(としょかん) | bibliothèque
映画館(えいがかん) | cinéma
喫茶店(きっさてん) | café (lieu)
公園(こうえん) | parc
動物園(どうぶつえん) | zoo
お寺(てら) | temple
旅館(りょかん) | auberge japonaise
温泉(おんせん) | source chaude, onsen
景色(けしき) | paysage
海(うみ) | mer
川(かわ) | rivière
山(やま) | montagne
橋(はし) | pont
道(みち) | rue, chemin
信号(しんごう) | feu (de circulation)
入(い)り口(ぐち) | entrée
非常口(ひじょうぐち) | sortie de secours
停(てい) | arrêt (de bus)
電車(でんしゃ) | train
地下鉄(ちかてつ) | métro
新幹線(しんかんせん) | Shinkansen
車(くるま) | voiture
自転車(じてんしゃ) | vélo
飛行機(ひこうき) | avion
切符(きっぷ) | ticket
席(せき) | place, siège
事故(じこ) | accident
荷物(にもつ) | bagage, colis
地図(ちず) | plan, carte
傘(かさ) | parapluie
財布(さいふ) | portefeuille
お金(かね) | argent
円(えん) | yen
代(だい) | prix de…
切手(きって) | timbre
手紙(てがみ) | lettre
電話(でんわ) | téléphone
電話(でんわ)する | téléphoner
携帯(けいたい) | portable
保険証(ほけんしょう) | carte d'assurance
時計(とけい) | montre
眼鏡(めがね) | lunettes
帽子(ぼうし) | chapeau
服(ふく) | vêtement
上着(うわぎ) | veste
着物(きもの) | kimono
靴(くつ) | chaussures
袋(ふくろ) | sac (plastique)
箱(はこ) | boîte
紙(かみ) | papier
お土産(みやげ) | souvenir (cadeau)
写真(しゃしん) | photo
絵(え) | dessin
音(おと) | bruit, son
声(こえ) | voix
音楽(おんがく) | musique
歌(うた) | chanson
映画(えいが) | film
番組(ばんぐみ) | émission
漫画(まんが) | manga
小説(しょうせつ) | roman
本(ほん) | livre
新聞(しんぶん) | journal
趣味(しゅみ) | passe-temps
試合(しあい) | match
野球(やきゅう) | base-ball
水泳(すいえい) | natation
お祭(まつ)り | festival
花火(はなび) | feu d'artifice
花見(はなみ) | admirer les cerisiers
花(はな) | fleur
木(き) | arbre
犬(いぬ) | chien
猫(ねこ) | chat
鳥(とり) | oiseau
馬(うま) | cheval
動物(どうぶつ) | animal
自動販売機(じどうはんばいき) | distributeur automatique
ご飯(はん) | repas, riz
朝(あさ)ご飯(はん) | petit-déjeuner
昼(ひる)ご飯(はん) | déjeuner
晩(ばん)ご飯(はん) | dîner
食事(しょくじ) | repas
食(た)べ物(もの) | nourriture
飲(の)み物(もの) | boisson
料理(りょうり) | plat, cuisine
料理(りょうり)する | cuisiner
日本料理(にほんりょうり) | cuisine japonaise
定食(ていしょく) | menu (plateau)
お弁当(べんとう) | bento
寿司(すし) | sushi
刺身(さしみ) | sashimi
肉(にく) | viande
魚(さかな) | poisson
野菜(やさい) | légumes
果物(くだもの) | fruit
卵(たまご) | œuf
納豆(なっとう) | natto
唐辛子(とうがらし) | piment
砂糖(さとう) | sucre
お菓子(かし) | gâteaux, sucreries
水(みず) | eau
お茶(ちゃ) | thé
紅茶(こうちゃ) | thé noir
牛乳(ぎゅうにゅう) | lait
お酒(さけ) | alcool
箸(はし) | baguettes
お皿(さら) | assiette
鍋(なべ) | casserole
頭(あたま) | tête
顔(かお) | visage
髪(かみ) | cheveux
目(め) | yeux
歯(は) | dents
喉(のど) | gorge
お腹(なか) | ventre
足(あし) | jambe, pied
背(せ) | taille (hauteur)
元気(げんき) | en forme
熱(ねつ) | fièvre
風邪(かぜ) | rhume
咳(せき) | toux
薬(くすり) | médicament
怪我(けが)する | se blesser
入院(にゅういん)する | être hospitalisé
お見舞(みま)い | visite à un malade
無理(むり)をする | trop forcer
買(か)う | acheter
買(か)い物(もの) | achats, courses
売(う)る | vendre
払(はら)う | payer
使(つか)う | utiliser
作(つく)る | faire, préparer
食(た)べる | manger
飲(の)む | boire
入(い)れる | mettre dedans
切(き)る | couper
洗(あら)う | laver
読(よ)む | lire
書(か)く | écrire
聞(き)く | écouter, demander
話(はな)す | parler
言(い)う | dire
思(おも)う | penser
考(かんが)える | réfléchir
覚(おぼ)える | retenir
忘(わす)れる | oublier
知(し)る | savoir, connaître
知(し)らせる | informer
分(わ)かる | comprendre
答(こた)える | répondre
答(こた)え | réponse
教(おし)える | enseigner, dire
習(なら)う | apprendre (avec un prof)
調(しら)べる | chercher (info)
説明(せつめい)する | expliquer
勉強(べんきょう) | étude
勉強(べんきょう)する | étudier
研究(けんきゅう)する | faire des recherches
練習(れんしゅう)する | s'entraîner
受(う)ける | passer (examen)
見(み)る | voir, regarder
見(み)せる | montrer
行(い)く | aller
来(く)る,来(き),来(こ) | venir
帰(かえ)る | rentrer
出(で)る | sortir, quitter
出(で)かける | sortir (de chez soi)
出(だ)す | sortir (qqch), rendre
入(はい)る | entrer
着(つ)く | arriver
通(とお)る | passer par
通(かよ)う | fréquenter, aller régulièrement
渡(わた)る | traverser
渡(わた)す | remettre, donner
曲(ま)がる | tourner
歩(ある)く | marcher
走(はし)る | courir
泳(およ)ぐ | nager
登(のぼ)る | gravir
乗(の)る | monter (transport)
乗(の)り換(か)える | changer (de train)
降(お)りる | descendre (transport)
降(ふ)る | tomber (pluie, neige)
止(と)まる | s'arrêter
止(と)める | arrêter, garer
遅(おく)れる | être en retard
急(いそ)ぐ | se dépêcher
間違(まちが)える | se tromper
間(ま)に合(あ)う | arriver à temps
待(ま)つ | attendre
会(あ)う | rencontrer, voir
遊(あそ)ぶ | s'amuser
休(やす)む | se reposer
休(やす)み | congé, vacances
寝(ね)る | dormir, se coucher
起(お)きる | se lever
座(すわ)る | s'asseoir
働(はたら)く | travailler
辞(や)める | démissionner
手伝(てつだ)う | aider
準備(じゅんび)する | préparer
掃除(そうじ)する | faire le ménage
洗濯(せんたく)する | faire la lessive
片付(かたづ)ける | ranger
捨(す)てる | jeter
住(す)む | habiter
泊(と)まる | loger (une nuit)
引(ひ)っ越(こ)す | déménager
持(も)つ | tenir, porter
持(も)って行(い)く,持(も)っていく | emporter
持(も)って来(く)る,持(も)って来(き),持(も)って来(こ),持(も)ってくる,持(も)ってき | apporter
連(つ)れて行(い)く,連(つ)れていく | emmener
連(つ)れて来(く)る,連(つ)れて来(き),連(つ)れて来(こ),連(つ)れてくる,連(つ)れてき | amener
取(と)る | prendre
置(お)く | poser
送(おく)る | envoyer
届(とど)く | arriver (colis)
借(か)りる | emprunter
返(かえ)す | rendre
返事(へんじ)する | répondre (message)
探(さが)す | chercher
開(あ)ける | ouvrir (qqch)
開(あ)く | s'ouvrir, être ouvert
閉(し)める | fermer (qqch)
消(け)す | éteindre
燃(も)える | brûler
下(お)ろす | retirer (argent)
着(き)る | porter (vêtement)
着替(きが)える | se changer
試着(しちゃく)する | essayer (vêtement)
浴(あ)びる | prendre (douche)
磨(みが)く | brosser
吸(す)う | fumer
触(さわ)る | toucher
撮(と)る | prendre (photo)
弾(ひ)く | jouer (piano, guitare)
歌(うた)う | chanter
踊(おど)る | danser
描(か)く | dessiner
運転(うんてん)する | conduire
運転(うんてん) | conduite
運動(うんどう)する | faire du sport
運動(うんどう) | sport, exercice
旅行(りょこう)する | voyager
旅行(りょこう) | voyage
散歩(さんぽ) | promenade
散歩(さんぽ)する | se promener
相談(そうだん)する | demander conseil
注文(ちゅうもん)する | commander
換(か)える | changer (échanger)
待(ま)ち合(あ)わせ | rendez-vous
風邪(かぜ)を引(ひ)く | attraper froid
包(つつ)む | emballer
直(なお)す | réparer
壊(こわ)れる | tomber en panne
始(はじ)める | commencer (qqch)
終(お)わる | finir
育(そだ)てる | faire pousser, élever
飼(か)う | avoir (un animal)
勝(か)つ | gagner
負(ま)ける | perdre
結婚(けっこん)する | se marier
緊張(きんちょう)する | être stressé
心配(しんぱい)する | s'inquiéter
慣(な)れる | s'habituer
疲(つか)れる | se fatiguer
空(す)く | se vider
混(こ)む | être bondé
渇(かわ)く | s'assécher
生活(せいかつ) | vie quotidienne
高(たか)い | cher, haut
安(やす)い | bon marché
新(あたら)しい | nouveau
古(ふる)い | vieux
大(おお)きい | grand
小(ちい)さい | petit
広(ひろ)い | spacieux
狭(せま)い | étroit
長(なが)い | long
短(みじか)い | court
重(おも)い | lourd
軽(かる)い | léger
明(あか)るい | lumineux
暗(くら)い | sombre
多(おお)い | nombreux
多(おお)くなる | augmenter
近(ちか)い | proche
近(ちか)く | près
遠(とお)い | loin
速(はや)い | rapide
早(はや)い | tôt
遅(おそ)い | tard, lent
強(つよ)い | fort
低(ひく)い | bas, petit
若(わか)い | jeune
暑(あつ)い | chaud (temps)
寒(さむ)い | froid (temps)
暖(あたた)かい | doux (temps)
涼(すず)しい | frais (temps)
温(あたた)かい | chaud (au toucher)
冷(つめ)たい | froid (au toucher)
辛(から)い | épicé
甘(あま)い | sucré
面白(おもしろ)い | intéressant
楽(たの)しい | amusant, agréable
難(むずか)しい | difficile
忙(いそが)しい | occupé
危(あぶ)ない | dangereux
痛(いた)い | douloureux
悪(わる)い | mauvais
汚(きたな)い | sale
優(やさ)しい | gentil
厳(きび)しい | sévère
嬉(うれ)しい | content
寂(さび)しい | seul, triste
悔(くや)しい | frustré
眠(ねむ)い | avoir sommeil
赤(あか) | rouge
青(あお) | bleu
赤(あか)い | rouge
青(あお)い | bleu
白(しろ)い | blanc
黒(くろ)い | noir
緑(みどり) | vert
紫(むらさき) | violet
好(す)き | aimé, qu'on aime
大好(だいす)き | adoré
嫌(きら)い | détesté
上手(じょうず) | doué
下手(へた) | mauvais (en…)
苦手(にがて) | pas doué, pas fan
静(しず)か | calme
便利(べんり) | pratique
不便(ふべん) | peu pratique
有名(ゆうめい) | célèbre
親切(しんせつ) | serviable
大変(たいへん) | dur, pénible
大切(たいせつ) | important
簡単(かんたん) | simple
複雑(ふくざつ) | compliqué
暇(ひま) | libre (temps)
丈夫(じょうぶ) | solide
安全(あんぜん) | sûr
残念(ざんねん) | dommage
コンビニ | konbini
スーパー | supermarché
デパート | grand magasin
レストラン | restaurant
ホテル | hôtel
アパート | appartement
プール | piscine
カラオケ | karaoké
トイレ | toilettes
ビル | immeuble
エレベーター | ascenseur
ベンチ | banc
バス | bus
タクシー | taxi
カード | carte
パン | pain
コーヒー | café
カレー | curry
ラーメン | ramen
ケーキ | gâteau
サラダ | salade
スープ | soupe
デザート | dessert
アイスクリーム | glace
ビール | bière
おにぎり | onigiri
りんご | pomme
メニュー | carte (menu)
フォーク | fourchette
ナイフ | couteau
シャツ | chemise
スカート | jupe
ズボン | pantalon
コート | manteau
サイズ | taille
ピンク | rose
プレゼント | cadeau
パソコン | ordinateur
カメラ | appareil photo
テレビ | télé
エアコン | clim
ドア | porte
ドラマ | série
ゲーム | jeu vidéo
スポーツ | sport
サッカー | foot
テニス | tennis
スキー | ski
ピアノ | piano
ギター | guitare
パーティー | fête
クラス | classe
アルバイト | petit boulot
レポート | rapport
メール | mail
シャワー | douche
カタカナ | katakana
ひらがな | hiragana
フランス | France
アメリカ | États-Unis
かばん | sac
ごみ | déchets, poubelle
たばこ | cigarette
きれい | joli, propre
にぎやか | animé
おいしい,おいしく,おいしか | bon (au goût)
うるさい | bruyant
つまらない,つまらなく,つまらなか | ennuyeux
すごく | super, très
ゆっくり | lentement, tranquillement
たくさん | beaucoup
もっと | plus, davantage
とても | très
あまり | pas très (+ négatif)
ずっと | tout le temps, bien (plus)
いつも | toujours
いつか | un jour
すぐに,すぐ | tout de suite
そろそろ | bientôt, il est temps
みんな | tout le monde
まっすぐ | tout droit
つける,つけて,つけな,つけよ,つけま | allumer
かける,かけて | porter (lunettes)
かぶ | porter (chapeau)
はいて | porter (chaussures, pantalon)
かかる,かかり | prendre (du temps)
できる,できま,できな,できた | pouvoir, savoir faire
`;
