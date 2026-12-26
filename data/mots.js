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
大(おお)きな | grand
小(ちい)さな | petit
池(いけ) | étang
入口(いりぐち) | entrée
出口(でぐち) | sortie
色(いろ) | couleur
色々(いろいろ) | divers, toutes sortes
鉛筆(えんぴつ) | crayon
大勢(おおぜい) | beaucoup de gens
奥(おく)さん | épouse (d'un autre)
お父(とう)さん | papa, père (d'un autre)
お兄(にい)さん | grand frère (d'un autre)
お姉(ねえ)さん | grande sœur (d'un autre)
お手洗(てあら)い | cabinet de toilette
男(おとこ)の子(こ) | garçon
女(おんな)の子(こ) | petite fille
同(おな)じ | même, pareil
階段(かいだん) | escalier
風(かぜ) | vent
家庭(かてい) | foyer
角(かど) | coin de rue
花瓶(かびん) | vase
体(からだ) | corps
可愛(かわい)い | mignon
黄色(きいろ) | jaune
黄色(きいろ)い | jaune
茶色(ちゃいろ) | marron
北(きた) | nord
南(みなみ) | sud
東(ひがし) | est
西(にし) | ouest
牛肉(ぎゅうにく) | bœuf
豚肉(ぶたにく) | porc
鶏肉(とりにく) | poulet
口(くち) | bouche
耳(みみ) | oreille
鼻(はな) | nez
手(て) | main
靴下(くつした) | chaussettes
曇(くも)り | temps couvert
曇(くも)る | se couvrir (ciel)
結構(けっこう) | assez, plutôt
交差点(こうさてん) | carrefour
午前(ごぜん) | matinée
今週(こんしゅう) | cette semaine
先(さき) | avant, plus loin
作文(さくぶん) | rédaction
雑誌(ざっし) | magazine
再来年(さらいねん) | dans deux ans
再来月(さらいげつ) | dans deux mois
再来週(さらいしゅう) | dans deux semaines
塩(しお) | sel
下(した) | dessous
自分(じぶん) | soi-même
醤油(しょうゆ) | sauce soja
食堂(しょくどう) | cantine
生徒(せいと) | élève
石鹸(せっけん) | savon
全部(ぜんぶ) | tout
大使館(たいしかん) | ambassade
建物(たてもの) | bâtiment
多分(たぶん) | peut-être, sans doute
段々(だんだん) | peu à peu
茶碗(ちゃわん) | bol
丁度(ちょうど) | pile, juste
戸(と) | porte coulissante
時々(ときどき) | parfois
年(とし) | âge, année
灰皿(はいざら) | cendrier
葉書(はがき) | carte postale
二十歳(はたち) | vingt ans
話(はなし) | récit, discussion
番号(ばんごう) | numéro
半分(はんぶん) | moitié
左(ひだり) | gauche
病気(びょうき) | maladie
封筒(ふうとう) | enveloppe
文章(ぶんしょう) | texte
辺(へん) | coin, environs
本棚(ほんだな) | bibliothèque (meuble)
毎月(まいつき) | tous les mois
毎年(まいとし) | tous les ans
毎晩(まいばん) | tous les soirs
皆(みな)さん | tout le monde (poli)
向(む)こう | là-bas, en face
村(むら) | village
門(もん) | portail
問題(もんだい) | problème
八百屋(やおや) | marchand de légumes
夕方(ゆうがた) | fin d'après-midi
夕飯(ゆうはん) | repas du soir
洋服(ようふく) | habits
横(よこ) | à côté
留学生(りゅうがくせい) | étudiant étranger
廊下(ろうか) | couloir
熱(あつ)い | brûlant
厚(あつ)い | épais
薄(うす)い | peu épais, fade
少(すく)ない | peu nombreux
太(ふと)い | gros
細(ほそ)い | mince
丸(まる)い | rond
弱(よわ)い | faible
易(やさ)しい | facile
温(ぬる)い | tiède
要(い)る | être nécessaire
生(う)まれる | naître
押(お)す | pousser, appuyer
引(ひ)く | tirer
貸(か)す | prêter
消(き)える | s'éteindre
困(こま)る | être embêté
咲(さ)く | fleurir
差(さ)す | ouvrir (un parapluie)
死(し)ぬ | mourir
閉(し)まる | se fermer
立(た)つ | être debout
頼(たの)む | demander un service, commander
違(ちが)う | être différent
勤(つと)める | être employé
飛(と)ぶ | voler (dans le ciel)
鳴(な)く | crier (animal)
無(な)くす | égarer
無(な)くなる | disparaître, s'épuiser
並(なら)ぶ | faire la queue
並(なら)べる | aligner
脱(ぬ)ぐ | enlever (habit)
始(はじ)まる | commencer (tout seul)
始(はじ)め | début
終(お)わり | la fin
貼(は)る | coller
吹(ふ)く | souffler
呼(よ)ぶ | appeler
飴(あめ) | bonbon
伯父(おじ)さん | oncle
伯母(おば)さん | tante
踏(ふ)む | marcher sur
盗(ぬす)む | dérober
鳴(な)る | sonner
生(い)きる | être en vie
苦(にが)い | amer
沸(わ)く | bouillir
沸(わ)かす | faire bouillir
意見(いけん) | avis
医学(いがく) | médecine
折(お)る | casser, plier
折(お)れる | se casser (branche, os)
聞(き)こえる | s'entendre
僕(ぼく) | je (masculin)
必(かなら)ず | à coup sûr
壊(こわ)す | abîmer
怒(おこ)る | se fâcher
叱(しか)る | gronder
床屋(とこや) | coiffeur (hommes)
止(や)む | s'arrêter (pluie)
表(おもて) | face avant
裏(うら) | envers, derrière
大学生(だいがくせい) | étudiant de fac
高校生(こうこうせい) | lycéen
運転手(うんてんしゅ) | chauffeur
予習(よしゅう)する | préparer un cours
復習(ふくしゅう)する | réviser
別(べつ) | autre, à part
非常(ひじょう)に | extrêmement
柔(やわ)らかい | tendre, moelleux
固(かた)い | dur (matière)
拾(ひろ)う | ramasser
比(くら)べる | comparer
郊外(こうがい) | banlieue
売(う)り場(ば) | rayon (magasin)
正月(しょうがつ) | Nouvel An
規則(きそく) | règlement
発音(はつおん) | prononciation
焼(や)く | griller, cuire
焼(や)ける | cuire (tout seul)
屋上(おくじょう) | toit-terrasse
失礼(しつれい) | impoli
点(てん) | point (note)
一生懸命(いっしょうけんめい) | de toutes ses forces
機会(きかい) | occasion
建(た)てる | construire
大事(だいじ) | précieux
贈(おく)り物(もの) | présent
泥棒(どろぼう) | voleur
注意(ちゅうい)する | faire attention
過(す)ぎる | dépasser
葉(は) | feuille
必要(ひつよう) | nécessaire
課長(かちょう) | chef de section
人口(じんこう) | population
絹(きぬ) | soie
木綿(もめん) | coton
深(ふか)い | profond
浅(あさ)い | peu profond
揺(ゆ)れる | trembler
落(お)ちる | tomber
落(お)とす | faire tomber
悲(かな)しい | malheureux
中学校(ちゅうがっこう) | collège
小学校(しょうがっこう) | école primaire
祈(いの)る | prier
盛(さか)ん | très pratiqué, prospère
起(お)こす | réveiller
噛(か)む | mâcher, mordre
赤(あか)ちゃん | bébé
嘘(うそ) | mensonge
親(おや) | parent
西洋(せいよう) | Occident
時代(じだい) | époque
出席(しゅっせき)する | assister à
迎(むか)える | accueillir
捕(つか)まえる | attraper
寄(よ)る | passer (chez, à)
決(き)まる | être décidé
決(き)める | décider
逃(に)げる | s'enfuir
畳(たたみ) | tatami
丁寧(ていねい) | soigné, poli
地理(ちり) | géographie
怖(こわ)い | effrayant
無理(むり) | impossible
品物(しなもの) | article
人形(にんぎょう) | poupée
利用(りよう)する | se servir de
飾(かざ)る | décorer
恥(は)ずかしい | avoir honte
用事(ようじ) | quelque chose à faire
頑張(がんば)る | faire de son mieux
投(な)げる | lancer
故障(こしょう)する | être en panne
力(ちから) | force
気分(きぶん) | humeur
気持(きも)ち | sentiment, sensation
星(ほし) | étoile
場合(ばあい) | cas
足(た)りる | suffire
足(た)す | ajouter
林(はやし) | bois (petit)
森(もり) | forêt
倍(ばい) | double
痩(や)せる | maigrir
太(ふと)る | grossir
線(せん) | ligne
戦争(せんそう) | guerre
寝坊(ねぼう)する | se lever trop tard
光(ひか)る | briller
光(ひかり) | lueur, rayon
夫(おっと) | mari
妻(つま) | ma femme (épouse)
雲(くも) | nuage
坂(さか) | pente
飛行場(ひこうじょう) | aérodrome
柔道(じゅうどう) | judo
事務所(じむしょ) | bureau (local)
客(きゃく) | invité, client
美(うつく)しい | beau, magnifique
適当(てきとう) | approprié
素晴(すば)らしい | formidable, magnifique
美術館(びじゅつかん) | musée d'art
文法(ぶんぽう) | grammaire
お礼(れい) | remerciement
歯医者(はいしゃ) | dentiste
熱心(ねっしん) | passionné, appliqué
泣(な)く | pleurer
治(なお)る | guérir
水道(すいどう) | eau courante
匂(にお)い | odeur
変(へん) | bizarre
辞典(じてん) | dictionnaire
残(のこ)る | rester
立(た)てる | dresser, établir
原因(げんいん) | cause
驚(おどろ)く | être surpris
場所(ばしょ) | endroit
漬(つ)ける | faire mariner
増(ふ)える | augmenter
選(えら)ぶ | choisir
心(こころ) | cœur, esprit
届(とど)ける | livrer
挨拶(あいさつ)する | saluer
確(たし)か | certain, si je me souviens bien
食料品(しょくりょうひん) | produits alimentaires
予定(よてい) | programme, ce qui est prévu
乾(かわ)く | sécher
石(いし) | pierre
思(おも)い出(だ)す | se rappeler
細(こま)かい | minutieux
塗(ぬ)る | peindre, étaler
ご主人(しゅじん) | mari (d'un autre)
珍(めずら)しい | rare
公務員(こうむいん) | fonctionnaire
お嬢(じょう)さん | fille (d'un autre)
用意(ようい)する | apprêter
支度(したく)する | se préparer
形(かたち) | forme
消(け)しゴム | gomme
海岸(かいがん) | bord de mer
火(ひ) | feu
味噌(みそ) | miso
お祝(いわ)い | félicitations, fête
乗(の)り物(もの) | moyen de transport
案内(あんない)する | guider
技術(ぎじゅつ) | technique
小鳥(ことり) | petit oiseau
招待(しょうたい)する | inviter
鏡(かがみ) | miroir
法律(ほうりつ) | droit, loi
進(すす)む | avancer
楽(たの)しむ | profiter de
楽(たの)しみ | plaisir, avoir hâte
貿易(ぼうえき) | commerce extérieur
反対(はんたい)する | s'opposer
反対(はんたい) | contraire
今夜(こんや) | cette nuit
空気(くうき) | air
交通(こうつう) | transports
喜(よろこ)ぶ | se réjouir
急行(きゅうこう) | train express
特急(とっきゅう) | train rapide
皆(みな) | tous
味(あじ) | goût
手袋(てぶくろ) | gants
校長(こうちょう) | directeur d'école
踊(おど)り | danse
興味(きょうみ) | intérêt
冷房(れいぼう) | climatisation
暖房(だんぼう) | chauffage
都合(つごう) | disponibilité
遠慮(えんりょ)する | se gêner
亡(な)くなる | décéder
科学(かがく) | science
港(みなと) | port
入学(にゅうがく)する | entrer à l'école
卒業(そつぎょう)する | être diplômé
写(うつ)す | recopier
火事(かじ) | incendie
教会(きょうかい) | église
彼(かれ)ら | eux
男性(だんせい) | homme
女性(じょせい) | femme
理由(りゆう) | raison
生産(せいさん)する | produire
暮(く)れる | tomber (jour)
釣(つ)る | pêcher
打(う)つ | frapper
謝(あやま)る | s'excuser
昼間(ひるま) | journée
教育(きょういく) | éducation
米(こめ) | riz (cru)
邪魔(じゃま) | gênant, qui encombre
国際(こくさい) | international
隅(すみ) | recoin
夢(ゆめ) | rêve
周(まわ)り | alentours
血(ち) | sang
毛(け) | poil
例(たと)えば | par exemple
中々(なかなか) | pas facilement (+ négatif)
随分(ずいぶん) | sacrément
押(お)し入(い)れ | placard japonais
変(か)える | changer (qqch)
変(か)わる | changer (tout seul)
講堂(こうどう) | grande salle
特(とく)に | surtout
計画(けいかく) | projet
計画(けいかく)する | planifier
通(とお)り | rue
下着(したぎ) | sous-vêtements
経済(けいざい) | économie
是非(ぜひ) | absolument, volontiers
以外(いがい) | sauf
以内(いない) | en moins de
以上(いじょう) | au moins, plus de
以下(いか) | au plus, moins de
済(す)む | être terminé
市(し) | ville (administrative)
引(ひ)き出(だ)し | tiroir
遊(あそ)び | jeu
見(み)える | se voir
十分(じゅうぶん) | suffisant
遠(とお)く | au loin
大体(だいたい) | à peu près
正(ただ)しい | exact
輸入(ゆにゅう)する | importer
輸出(ゆしゅつ)する | exporter
産業(さんぎょう) | industrie
工業(こうぎょう) | industrie lourde
伝(つた)える | transmettre
お金持(かねも)ち | riche
島(しま) | île
道具(どうぐ) | outil
滑(すべ)る | glisser
帰(かえ)り | retour
具合(ぐあい) | état (santé, machine)
駐車場(ちゅうしゃじょう) | parking
危険(きけん) | danger
間(あいだ) | entre (この間 : l'autre jour)
枝(えだ) | branche
専門(せんもん) | spécialité
騒(さわ)ぐ | faire du bruit
尋(たず)ねる | se renseigner
訪(たず)ねる | rendre visite
放送(ほうそう)する | diffuser
政治(せいじ) | politique
市民(しみん) | citoyen
指輪(ゆびわ) | bague
指(ゆび) | doigt
田舎(いなか) | campagne
見(み)つける | trouver
見(み)つかる | être retrouvé
講義(こうぎ) | cours magistral
昼休(ひるやす)み | pause de midi
忘(わす)れ物(もの) | objet oublié
下(お)りる | descendre
腕(うで) | bras
似(に)る | ressembler
留守(るす) | absent de chez soi
割合(わりあい) | proportion
普通(ふつう) | normal, d'habitude
お子(こ)さん | enfant (d'un autre)
会場(かいじょう) | salle (d'événement)
笑(わら)う | rire
運(はこ)ぶ | transporter
文学(ぶんがく) | littérature
下(さ)がる | baisser (tout seul)
下(さ)げる | baisser (qqch)
上(あ)がる | monter (tout seul)
上(あ)げる | lever (qqch)
褒(ほ)める | féliciter
最(もっと)も | le plus (écrit)
合(あ)う | aller bien avec
最後(さいご) | dernier
値段(ねだん) | prix
退院(たいいん)する | sortir de l'hôpital
展覧会(てんらんかい) | exposition
久(ひさ)しぶり | ça faisait longtemps
汽車(きしゃ) | train à vapeur
注射(ちゅうしゃ) | piqûre
安心(あんしん)する | être rassuré
集(あつ)める | collectionner, réunir
集(あつ)まる | se réunir
続(つづ)く | durer, continuer (tout seul)
続(つづ)ける | poursuivre
先輩(せんぱい) | aîné (école, travail)
世話(せわ) | soin (s'occuper de)
近所(きんじょ) | voisinage
文化(ぶんか) | culture
習慣(しゅうかん) | coutume
冷(ひ)える | refroidir
点(つ)く | s'allumer
格好(かっこう) | tenue, allure
出発(しゅっぱつ)する | partir
割(わ)れる | se briser
背中(せなか) | dos
新聞社(しんぶんしゃ) | journal (entreprise)
回(まわ)る | faire le tour, tourner sur soi
回(まわ)す | faire tourner
倒(たお)れる | s'écrouler
向(む)かう | se diriger vers
自由(じゆう) | librement
仕方(しかた) | façon de faire
首(くび) | cou
代(か)わり | à la place
失敗(しっぱい)する | échouer
移(うつ)る | changer d'endroit
研究室(けんきゅうしつ) | laboratoire
紹介(しょうかい)する | présenter
船(ふね) | bateau
動(うご)く | bouger, fonctionner
虫(むし) | insecte
植(う)える | planter
両方(りょうほう) | les deux
汚(よご)れる | se salir
濡(ぬ)れる | se mouiller
砂(すな) | sable
警察(けいさつ) | police
取(と)り替(か)える | échanger, remplacer
特別(とくべつ) | spécial
真(ま)ん中(なか) | au milieu
戻(もど)る | revenir
草(くさ) | herbe
途中(とちゅう) | en chemin
別(わか)れる | se séparer
見物(けんぶつ)する | visiter
眠(ねむ)る | s'endormir
翻訳(ほんやく)する | traduire
お陰(かげ) | grâce à
娘(むすめ) | ma fille
お湯(ゆ) | eau chaude
競争(きょうそう)する | faire la course
湖(みずうみ) | lac
糸(いと) | fil
関係(かんけい) | relation
棚(たな) | étagère
神社(じんじゃ) | sanctuaire
大分(だいぶ) | nettement
社会(しゃかい) | société
電灯(でんとう) | lampe
作家(さっか) | écrivain
真面目(まじめ) | sérieux
楽(らく) | confortable, sans effort
一杯(いっぱい) | un verre, plein
テーブル | table
カップ | tasse
コップ | verre
スプーン | cuillère
ストーブ | poêle, chauffage
カレンダー | calendrier
セーター | pull
テスト | contrôle
テープ | ruban adhésif
ニュース | infos
ネクタイ | cravate
ノート | cahier
バター | beurre
ハンカチ | mouchoir
フィルム | pellicule
ページ | page
ベッド | lit
ペット | animal de compagnie
ボールペン | stylo-bille
ペン | stylo
ポケット | poche
ポスト | boîte aux lettres
ボタン | bouton
キロ | kilo, kilomètre
グラム | gramme
メートル | mètre
ゼロ | zéro
ラジオ | radio
ワイシャツ | chemise (de costume)
スーツケース | valise
スーツ | costume
コピーする,コピーし,コピー | photocopier
ガソリンスタンド | station-service
ガソリン | essence
ステレオ | chaîne hi-fi
テキスト | manuel
オートバイ | moto
アフリカ | Afrique
アジア | Asie
ガラス | verre (matière)
ガス | gaz
エスカレーター | escalator
パート | temps partiel
サンドイッチ | sandwich
ぶどう | raisin
パパ | papa
ベル | sonnette
スクリーン | écran (cinéma)
ステーキ | steak
アナウンサー | présentateur
ジャム | confiture
チェックする,チェックし | vérifier
おつり | monnaie rendue
おもちゃ | jouet
サンダル | sandales
びっくりする,びっくりし | être étonné
けんかする,けんかし | se disputer
レジ | caisse
ハンバーグ | steak haché
ファックス | fax
カーテン | rideau
アクセサリー | bijou
ひげ | barbe
コンサート | concert
コンピューター | gros ordinateur
すり | pickpocket
アルコール | alcool
ソフト | logiciel
まずい,まずく,まずか | mauvais (au goût)
うまい,うまく,うまか | délicieux, habile
おかしい,おかしく,おかしか | étrange, drôle
ひどい,ひどく,ひどか | affreux
あげる,あげた,あげま,あげて,あげな | offrir (à quelqu'un)
もらう,もらっ,もらい,もらわ | recevoir
くれる,くれた,くれま,くれて,くれな | donner (à moi)
いじめる,いじめ | embêter, harceler
やる,やって,やった,やり,やらな | faire (familier)
りっぱ | imposant, admirable
だめ | interdit, pas bon
ごちそう | festin
しかし | cependant
そして | puis, et
それから | ensuite
それに | en plus
それで | du coup
だから | c'est pourquoi
すると | alors, là-dessus
または | ou bien
もしもし | allô
もし | si jamais
どうぞ | je vous en prie
どうも | merci bien
たいてい | la plupart du temps
とうとう | finalement
やっと | enfin
しっかり | fermement, bien
やっぱり | comme je pensais
ほとんど | presque tout
ちっとも | pas le moins du monde
できるだけ | autant que possible
なるべく | si possible
さっき | tout à l'heure
どんどん | de plus en plus
もちろん | bien sûr
すっかり | complètement
はっきり | clairement
しばらく | un moment
きっと | sûrement
まず | d'abord
なるほど | je vois
もうすぐ | très bientôt
これから | à partir de maintenant
たまに | de temps en temps
平和(へいわ) | paix
階(かい) | étage
タオル | serviette (de toilette)
ホーム | quai
ママ | maman
ボール | ballon, balle
玄関(げんかん) | entrée (de maison)
壁(かべ) | mur
割(わ)る | casser (verre)
黒(くろ) | noir
白(しろ) | blanc
佐藤(さとう)さん | Satō
残(のこ)す | laisser (un reste)
生産(せいさん) | production
返事(へんじ) | réponse (à un message)
頃(ごろ) | période (この頃 : ces temps-ci)
行(おこな)う | avoir lieu, organiser
決(けっ)して | en aucun cas
役(やく)に立(た)つ | être utile
赤(あか)ん坊(ぼう) | nourrisson
おじいさん | vieil homme, grand-père
おばあさん | vieille dame, grand-mère
おまわりさん | agent de police
おととし | il y a deux ans
ゆうべ | hier soir
気(き) | esprit, attention
クラスメート | camarade de classe
店長(てんちょう) | gérant
`;
