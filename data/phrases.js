/* Banque de phrases écrites à la main (elle complète les phrases fabriquées par data/exos.js).
   Une ligne = points travaillés | japonais | français. Au moins deux notions différentes par phrase.
   [を] = particule à trouver dans les exercices à trous ; [に/へ] = へ est accepté aussi ; {飲(の)みました|飲(の)む} = verbe à conjuguer.
   Le vocabulaire affiché vient tout seul de data/mots.js : tout mot en kanji doit y être (vérifié par tests/exos.test.js). */
globalThis.PHRASES = `
# Courses, konbini, argent
wo.objet to.et de.lieu verbe.poli | 仕事(しごと)の後(あと)、コンビニ[で]おにぎり[と]お茶(ちゃ)[を]{買(か)いました|買(か)う} | Après le travail, j'ai acheté un onigiri et du thé au konbini.
kosoado.distance comparer.plus adj.conj | このかばんはあのかばん[より]少(すこ)し高(たか)いですが、とても軽(かる)いです | Ce sac est un peu plus cher que celui-là, mais il est très léger.
naru.rendre te.kudasai | すみません、もう少(すこ)し安(やす)くしてください | Excusez-moi, baissez un peu le prix, s'il vous plaît.
commander.demander nombre.choses kosoado.distance | すみません、このパン[を]二(ふた)つと、コーヒー[を]一(ひと)つください | Excusez-moi, deux pains comme celui-ci et un café, s'il vous plaît.
de.moyen te.moii question.forme | カード[で]払(はら)ってもいいですか？ | Je peux payer par carte ?
iruaru.ilya no.de ni.etre question.forme | この近(ちか)く[に]安(やす)いスーパー[が]ありますか？ | Est-ce qu'il y a un supermarché pas cher près d'ici ?
tai.hoshii adj.nom iruaru.avoir | 新(あたら)しいパソコン[が]ほしいですが、お金(かね)[が]ありません | Je veux un nouvel ordinateur, mais je n'ai pas d'argent.
niiku.but to.avec ni.aller | 土曜日(どようび)[に]、友達(ともだち)[と]新宿(しんじゅく)[に/へ]服(ふく)[を]買(か)い[に]行(い)きます | Samedi, je vais à Shinjuku avec un ami pour acheter des vêtements.
relative.que adj.conj | 先週(せんしゅう)買(か)った靴(くつ)は少(すこ)し小(ちい)さかった | Les chaussures que j'ai achetées la semaine dernière étaient un peu petites.
relative.ou adj.et | 昨日(きのう)行(い)った店(みせ)は、安(やす)くて、店員(てんいん)[も]親切(しんせつ)だった | Le magasin où je suis allé hier n'était pas cher, et les vendeurs étaient gentils aussi.
comparer.ichiban question.mots no.de | この店(みせ)[の]中(なか)[で]、どれ[が]一番(いちばん)安(やす)いですか？ | Dans ce magasin, lequel est le moins cher ?
mo.rien verbe.poli de.lieu | デパート[で]三時間(さんじかん)買(か)い物(もの)[を]しましたが、何(なに)[も]買(か)いませんでした | J'ai fait les magasins pendant trois heures au grand magasin, mais je n'ai rien acheté.
to.kara question.mots duree.duree | この店(みせ)は何時(なんじ)[から]何時(なんじ)[まで]開(あ)いていますか？ | Ce magasin est ouvert de quelle heure à quelle heure ?
citer.omou comparer.plus kosoado.distance | あの店(みせ)[の]方(ほう)が、ここ[より]安(やす)い[と]思(おも)います | Je pense que ce magasin là-bas est moins cher qu'ici.
no.comb wo.objet te.iru | 母(はは)[への]誕生日(たんじょうび)プレゼント[を]探(さが)しています | Je cherche un cadeau d'anniversaire pour ma mère.
relative.que tai.nom kosoado.distance | これは前(まえ)からずっとほしかった時計(とけい)だ | C'est la montre que je voulais depuis longtemps.
te.suite de.lieu wo.objet | 銀行(ぎんこう)[で]お金(かね)[を]下(お)ろして、スーパー[で]野菜(やさい)[と]肉(にく)[を]買(か)った | J'ai retiré de l'argent à la banque, puis j'ai acheté des légumes et de la viande au supermarché.
naru.devenir comparer.plus | 去年(きょねん)[より]野菜(やさい)が高(たか)くなりましたね | Les légumes sont devenus plus chers que l'an dernier, hein.
commander.demander naide.demande | 袋(ふくろ)は大丈夫(だいじょうぶ)です。箸(はし)[を]二(ふた)つお願(ねが)いします | Pas besoin de sac. Mettez-moi deux paires de baguettes, s'il vous plaît.
te.moii kosoado.distance question.forme | すみません、このシャツ[を]試着(しちゃく)してもいいですか？ | Excusez-moi, je peux essayer cette chemise ?
volitif.offre motte.objet adj.nom | もっと大(おお)きいサイズ[を]持(も)ってきましょうか？ | Je vous apporte une taille plus grande ?
exp.jamais kosoado.distance de.lieu | この店(みせ)[で]買(か)い物(もの)[を]したことがない | Je n'ai jamais fait d'achats dans ce magasin.
waga.oppose adj.conj | 駅前(えきまえ)のスーパー[は]高(たか)いが、家(いえ)の近(ちか)くのスーパー[は]安(やす)い | Le supermarché devant la gare est cher, mais celui près de chez moi est bon marché.
# Restaurant, cuisine
commander.faim volitif.inviter to.avec | お腹(なか)[が]空(す)きました。一緒(いっしょ)[に]何(なに)か食(た)べ[に]行(い)きませんか？ | J'ai faim. Ça vous dirait d'aller manger quelque chose ensemble ?
commander.faim te.moii waga.sujet | 喉(のど)[が]渇(かわ)いた。この水(みず)、飲(の)んでもいい？ | J'ai soif. Je peux boire cette eau ?
naru.rendre question.mots | 私(わたし)はカレー[に]しますが、田中(たなか)さんは何(なに)[に]しますか？ | Moi, je vais prendre un curry, et vous, Tanaka, qu'est-ce que vous prenez ?
adj.et relative.ou citer.omou | 昨日(きのう)友達(ともだち)[と]行(い)ったレストランは、安(やす)くておいしかった[と]思(おも)う | Je trouve que le restaurant où je suis allé hier avec un ami était bon et pas cher.
waga.gout naide.demande te.kudasai | 辛(から)い物(もの)[が]苦手(にがて)です。唐辛子(とうがらし)[を]入(い)れないでください | Je supporte mal ce qui est épicé. Ne mettez pas de piment, s'il vous plaît.
comparer.prefere question.forme | 肉(にく)[と]魚(さかな)、どちら[の]方(ほう)が好(す)きですか？ | Vous préférez la viande ou le poisson ?
exp.jamais tai.tai mo.aussi | 納豆(なっとう)[を]食(た)べたことがありませんが、食(た)べたいです | Je n'ai jamais mangé de natto, mais j'aimerais en manger.
exp.deja question.forme de.lieu | 日本(にほん)[で]刺身(さしみ)[を]食(た)べたことがありますか？ | Avez-vous déjà mangé des sashimis au Japon ?
relative.sujet waga.gout adj.conj | 母(はは)[が]作(つく)ったカレー[が]一番(いちばん)好(す)きです | Ce que je préfère, c'est le curry que fait ma mère.
koto.aimer comparer.prefere de.lieu | 外(そと)で食(た)べる[より]、家(いえ)[で]料理(りょうり)する[の]方(ほう)が好(す)きだ | Je préfère cuisiner à la maison plutôt que manger dehors.
de.nb iruaru.ilya question.forme | 四人(よにん)[で]来(き)ましたが、席(せき)[が]ありますか？ | On est venus à quatre, il y a de la place ?
te.iru waga.sujet mo.aussi | まだ料理(りょうり)[が]来(き)ていません。飲(の)み物(もの)[も]来(き)ていません | Les plats ne sont pas encore arrivés. Les boissons non plus.
naide.sans mo.rien wo.trajet naru.adv | 今朝(けさ)は遅(おそ)く起(お)きて、何(なに)[も]食(た)べないで家(いえ)[を]出(で)た | Ce matin, je me suis levé tard et je suis sorti de chez moi sans rien manger.
citer.iu relative.que question.mots | この料理(りょうり)は日本語(にほんご)[で]何(なん)[と]言(い)いますか？ | Comment s'appelle ce plat en japonais ?
tai.tai mo.rien verbe.neutre | もうお腹(なか)[が]いっぱいで、何(なに)[も]食(た)べたくない | J'ai le ventre plein, je ne veux plus rien manger.
nombre.gens commander.demander | 大人(おとな)二人(ふたり)[と]子供(こども)一人(ひとり)です。静(しず)かな席(せき)[を]お願(ねが)いします | Deux adultes et un enfant. Une table au calme, s'il vous plaît.
te.suite wo.objet verbe.neutre | 野菜(やさい)[を]洗(あら)って、小(ちい)さく切(き)って、鍋(なべ)[に]入(い)れる | On lave les légumes, on les coupe en petits morceaux et on les met dans la casserole.
citer.iu relative.ou | 友達(ともだち)は、駅(えき)の前(まえ)[に]おいしいラーメン屋(や)[が]ある[と]言(い)っていた | Un ami m'a dit qu'il y avait un bon resto de ramens devant la gare.
adj.conj waga.gout | 子供(こども)の時(とき)は魚(さかな)[が]好(す)きじゃなかったが、今(いま)は大好(だいす)きだ | Enfant, je n'aimais pas le poisson, mais maintenant j'adore ça.
volitif.allons no.de adj.nom | 今晩(こんばん)は、駅前(えきまえ)[の]新(あたら)しい店(みせ)[で]食(た)べよう | Ce soir, mangeons au nouveau resto devant la gare.
question.mots tai.tai | 今日(きょう)の昼(ひる)ご飯(はん)は何(なに)[が]食(た)べたいですか？ | Qu'est-ce que vous voulez manger ce midi ?
tai.nom question.forme iruaru.ilya | メニュー[に]食(た)べたい物(もの)[が]ありましたか？ | Il y avait quelque chose que vous vouliez manger dans le menu ?
koto.savoir waga.gout wo.objet | 箸(はし)[で]食(た)べることができますか？ フォーク[を]持(も)ってきましょうか？ | Vous savez manger avec des baguettes ? Je vous apporte une fourchette ?
# Transports, chemin
ni.qui wo.trajet question.mots | 新宿(しんじゅく)[に/へ]行(い)きたいです。どの電車(でんしゃ)[に]乗(の)りますか？ | Je voudrais aller à Shinjuku. Quel train faut-il prendre ?
wo.trajet te.suite te.kudasai | 次(つぎ)の駅(えき)[で]電車(でんしゃ)[を]降(お)りて、バス[に]乗(の)ってください | Descendez du train à la prochaine gare et prenez le bus.
to.kara duree.duree de.moyen | 家(いえ)[から]会社(かいしゃ)[まで]、自転車(じてんしゃ)[で]二十分(にじゅっぷん)ぐらいかかります | De chez moi au bureau, il faut environ vingt minutes à vélo.
wo.trajet te.suite iruaru.ilya | この道(みち)[を]まっすぐ行(い)って、橋(はし)[を]渡(わた)ってください。右(みぎ)[に]郵便局(ゆうびんきょく)[が]あります | Allez tout droit dans cette rue et traversez le pont. La poste est à droite.
comparer.plus de.moyen citer.omou | バス[より]電車(でんしゃ)[の]方(ほう)が速(はや)い[と]思(おも)う | Je pense que le train est plus rapide que le bus.
ni.qui te.suite wo.objet | 道(みち)[が]分(わ)からなくて、駅員(えきいん)さん[に]聞(き)きました | Je ne connaissais pas le chemin et j'ai demandé à un employé de la gare.
duree.moment ni.aller verbe.poli | 昨日(きのう)は電車(でんしゃ)[が]遅(おく)れて、十時(じゅうじ)ごろ会社(かいしゃ)[に]着(つ)きました | Hier, le train a eu du retard et je suis arrivé au bureau vers dix heures.
to.raison no.de adj.nom ni.qui | 八時(はちじ)[の]電車(でんしゃ)はいつも人(ひと)[が]多(おお)いから、七時(しちじ)[の]電車(でんしゃ)[に]乗(の)る | Le train de huit heures est toujours bondé, alors je prends celui de sept heures.
te.iru relative.qui kosoado.distance | あそこ[に]止(と)まっているバスは、どこ[に/へ]行(い)きますか？ | Le bus qui est arrêté là-bas, il va où ?
naide.demande de.lieu kosoado.distance | 電車(でんしゃ)の中(なか)[で]電話(でんわ)[を]しないでください | Ne téléphonez pas dans le train, s'il vous plaît.
exp.jamais mo.aussi ni.qui | 新幹線(しんかんせん)[に]一度(いちど)[も]乗(の)ったことがない | Je n'ai jamais pris le Shinkansen, pas une seule fois.
no.comb question.forme te.moii | すみません、駅(えき)[までの]道(みち)[を]聞(き)いてもいいですか？ | Excusez-moi, je peux vous demander le chemin jusqu'à la gare ?
naru.devenir duree.depuis | 最近(さいきん)、駅(えき)[まで]歩(ある)くの[が]楽(たの)しくなった | Ces derniers temps, marcher jusqu'à la gare est devenu agréable.
naru.adv te.suite volitif.allons | 時間(じかん)[が]ない。早(はや)く準備(じゅんび)して、出(で)かけよう | On n'a pas le temps. Préparons-nous vite et partons.
ni.etre te.moii kosoado.distance | ここ[に]自転車(じてんしゃ)[を]止(と)めてもいいですか？ | Je peux garer mon vélo ici ?
citer.desho duree.moment verbe.neutre | 次(つぎ)のバスは九時(くじ)ごろ来(く)るでしょう | Le prochain bus arrivera sans doute vers neuf heures.
verbe.neutre ni.qui adj.conj | 昨日(きのう)は電車(でんしゃ)[に]乗(の)らなかった。天気(てんき)[が]よくて、家(いえ)[まで]歩(ある)いた | Hier, je n'ai pas pris le train. Il faisait beau et j'ai marché jusqu'à chez moi.
question.mots duree.duree to.kara | 東京(とうきょう)[から]大阪(おおさか)[まで]、新幹線(しんかんせん)[で]どのくらいかかりますか？ | Combien de temps faut-il de Tokyo à Osaka en Shinkansen ?
# Logement, maison
ni.etre duree.depuis no.de | 三(さん)か月(げつ)前(まえ)[から]、東京(とうきょう)[の]小(ちい)さいアパート[に]住(す)んでいます | J'habite dans un petit appartement à Tokyo depuis trois mois.
adj.et comparer.plus waga.oppose | 前(まえ)の部屋(へや)[より]広(ひろ)くて明(あか)るいが、駅(えき)[から]少(すこ)し遠(とお)い | C'est plus spacieux et plus lumineux que mon ancienne chambre, mais un peu loin de la gare.
naru.rendre te.suite | 友達(ともだち)[が]来(く)る前(まえ)に、部屋(へや)[を]掃除(そうじ)して、きれい[に]した | Avant l'arrivée de mes amis, j'ai fait le ménage et rendu la chambre propre.
naru.rendre te.kudasai adj.nom | もう遅(おそ)い時間(じかん)です。静(しず)か[に]してください | Il est déjà tard. Faites moins de bruit, s'il vous plaît.
volitif.offre adj.conj waga.theme | この部屋(へや)は暑(あつ)いですね。窓(まど)[を]開(あ)けましょうか？ | Il fait chaud dans cette pièce. J'ouvre la fenêtre ?
naru.devenir volitif.allons | 暗(くら)くなったね。電気(でんき)[を]つけよう | Il commence à faire sombre. Allumons la lumière.
naide.sans te.suite wo.trajet | 電気(でんき)[を]消(け)さないで家(いえ)[を]出(で)た | Je suis sorti de chez moi sans éteindre la lumière.
question.mots wo.objet ni.heure | 燃(も)えるごみは何曜日(なんようび)[に]出(だ)しますか？ | Quel jour sort-on les déchets incinérables ?
iruaru.ilya mo.rien verbe.poli | 冷蔵庫(れいぞうこ)の中(なか)[に]何(なに)[も]ありませんでした | Il n'y avait rien dans le frigo.
relative.ou adj.nom tai.tai | 駅(えき)[に]近(ちか)くて、静(しず)か[な]所(ところ)[に]住(す)みたい | Je veux habiter dans un endroit calme et près de la gare.
citer.omou tai.tai verbe.neutre | 来年(らいねん)、もっと広(ひろ)い部屋(へや)[に]引(ひ)っ越(こ)したい[と]思(おも)っています | Je pense déménager dans un logement plus grand l'an prochain.
te.iru question.mots kosoado.distance | この部屋(へや)の鍵(かぎ)は誰(だれ)[が]持(も)っていますか？ | Qui a la clé de cette pièce ?
comparer.ichiban relative.qui | 家族(かぞく)[の]中(なか)[で]、朝(あさ)一番(いちばん)早(はや)く起(お)きる人(ひと)は父(ちち)です | Dans ma famille, celui qui se lève le plus tôt, c'est mon père.
desu.conj adj.nom verbe.neutre | 昔(むかし)、ここは大(おお)きい公園(こうえん)だった | Avant, ici, c'était un grand parc.
te.suite duree.moment verbe.neutre | 十一時(じゅういちじ)ごろお風呂(ふろ)[に]入(はい)って、すぐ寝(ね)た | J'ai pris un bain vers onze heures et je me suis couché tout de suite.
koto.aimer waga.gout | 料理(りょうり)するの[は]好(す)きだが、掃除(そうじ)するの[は]好(す)きじゃない | J'aime cuisiner, mais je n'aime pas faire le ménage.
te.moii de.lieu question.forme | このアパート[で]猫(ねこ)[を]飼(か)ってもいいですか？ | On a le droit d'avoir un chat dans cet appartement ?
# Travail, études
waga.gout naru.devenir | 日本語(にほんご)[が]少(すこ)し上手(じょうず)[に]なりましたが、漢字(かんじ)はまだ難(むずか)しいです | Mon japonais s'est un peu amélioré, mais les kanjis restent difficiles.
duree.depuis tai.tai de.lieu | 日本語(にほんご)[を]二年(にねん)勉強(べんきょう)しています。いつか日本(にほん)の会社(かいしゃ)[で]働(はたら)きたいです | J'étudie le japonais depuis deux ans. Un jour, j'aimerais travailler dans une entreprise japonaise.
te.kudasai naru.adv nombre.fois | すみません、もう一回(いっかい)ゆっくり言(い)ってください | Excusez-moi, redites-le lentement encore une fois, s'il vous plaît.
to.kara nombre.fois ni.heure | 一週間(いっしゅうかん)[に]四回(よんかい)、十時(じゅうじ)[から]六時(ろくじ)[まで]働(はたら)いています | Je travaille quatre fois par semaine, de dix heures à dix-huit heures.
relative.que waga.gout te.kudasai | 先生(せんせい)[が]言(い)ったこと[が]分(わ)かりませんでした。もう一度(いちど)説明(せつめい)してください | Je n'ai pas compris ce que le prof a dit. Expliquez encore une fois, s'il vous plaît.
citer.omou adj.conj comparer.plus | 今回(こんかい)の試験(しけん)は、前(まえ)の試験(しけん)[より]難(むずか)しくなかった[と]思(おも)います | Je pense que l'examen de cette fois n'était pas plus difficile que le précédent.
naide.sans desu.conj | 昨日(きのう)は宿題(しゅくだい)[を]しないで寝(ね)た。今日(きょう)の朝(あさ)は大変(たいへん)だった | Hier, je me suis couché sans faire mes devoirs. Ce matin, ç'a été dur.
niiku.but ni.aller duree.depuis | 日本語(にほんご)[を]勉強(べんきょう)し[に]、去年(きょねん)フランス[から]日本(にほん)[に]来(き)ました | Je suis venu de France au Japon l'an dernier pour étudier le japonais.
no.comb adj.conj desu.conj | 日本(にほん)[での]仕事(しごと)は大変(たいへん)ですが、とても面白(おもしろ)いです | Le travail au Japon est dur, mais très intéressant.
te.iru kosoado.distance relative.qui | あそこ[で]先生(せんせい)[と]話(はな)している学生(がくせい)は、私(わたし)の友達(ともだち)です | L'étudiant qui parle avec le prof là-bas est mon ami.
koto.savoir waga.oppose | ひらがな[は]読(よ)むことができますが、漢字(かんじ)[は]まだ読(よ)むことができません | Je sais lire les hiraganas, mais pas encore les kanjis.
naru.devenir tai.tai question.forme | 将来(しょうらい)、何(なに)[に]なりたいですか？ | Plus tard, qu'est-ce que vous voulez devenir ?
verbe.irr ni.aller citer.iu | 田中(たなか)さんは、今日(きょう)は会社(かいしゃ)[に]来(こ)ない[と]言(い)っていました | Tanaka a dit qu'il ne viendrait pas au bureau aujourd'hui.
iruaru.avoir ni.heure to.kara | 明日(あした)の午後(ごご)三時(さんじ)[から]会議(かいぎ)[が]あります | J'ai une réunion demain à partir de trois heures de l'après-midi.
te.iru mo.rien ni.etre | 教室(きょうしつ)[に]誰(だれ)[も]いなかった。みんな図書館(としょかん)[で]勉強(べんきょう)していた | Il n'y avait personne en classe. Tout le monde étudiait à la bibliothèque.
volitif.offre waga.sujet question.forme | 忙(いそが)しいですか？ 私(わたし)[が]手伝(てつだ)いましょうか？ | Vous êtes occupé ? Je vous aide ?
mo.aussi ni.heure verbe.poli | 兄(あに)は日曜日(にちようび)[も]働(はたら)きます | Mon grand frère travaille aussi le dimanche.
comparer.ichiban citer.omou no.de | 日本語(にほんご)[の]勉強(べんきょう)[の]中(なか)[で]、漢字(かんじ)[が]一番(いちばん)大変(たいへん)だ[と]思(おも)う | Je pense que le plus dur dans l'étude du japonais, ce sont les kanjis.
te.moii duree.duree question.forme | すみません、五分(ごふん)休(やす)んでもいいですか？ | Excusez-moi, je peux faire une pause de cinq minutes ?
relative.que ni.qui te.suite | 分(わ)からない言葉(ことば)[が]あって、先生(せんせい)[に]聞(き)きました | Il y avait un mot que je ne comprenais pas, alors j'ai demandé au prof.
desu.conj de.lieu adj.nom | 父(ちち)は小(ちい)さい町(まち)の学校(がっこう)[の]先生(せんせい)でした | Mon père était professeur dans l'école d'une petite ville.
naide.sans te.kudasai de.nb | 答(こた)え[を]見(み)ないで、一人(ひとり)[で]考(かんが)えてください | Réfléchissez tout seul, sans regarder la réponse.
motte.objet ni.heure te.kudasai | 明日(あした)の授業(じゅぎょう)[に]辞書(じしょ)[を]持(も)ってきてください | Apportez un dictionnaire au cours de demain, s'il vous plaît.
relative.que te.iru question.mots | 今(いま)読(よ)んでいる本(ほん)は、どんな本(ほん)ですか？ | C'est quel genre de livre, celui que vous lisez en ce moment ?
# Santé, administration, imprévus
waga.partie te.iru ni.aller | 昨日(きのう)[から]頭(あたま)[が]痛(いた)くて、今日(きょう)は会社(かいしゃ)[を]休(やす)んでいます | J'ai mal à la tête depuis hier et je suis en congé maladie aujourd'hui.
naru.devenir te.kudasai naru.adv | ゆっくり休(やす)んで、早(はや)く元気(げんき)[に]なってください | Reposez-vous bien et remettez-vous vite.
niiku.but ni.aller adj.conj | 熱(ねつ)[が]高(たか)いですね。病院(びょういん)[に/へ]行(い)きましょうか？ | Vous avez beaucoup de fièvre. On va à l'hôpital ?
wo.objet nombre.fois ni.heure | この薬(くすり)[を]一日(いちにち)[に]三回(さんかい)飲(の)んでください | Prenez ce médicament trois fois par jour.
naide.demande te.suite wo.objet | お酒(さけ)[を]飲(の)まないで、薬(くすり)[を]飲(の)んで、早(はや)く寝(ね)てください | Pas d'alcool : prenez votre médicament et couchez-vous tôt.
de.lieu wo.objet verbe.poli | 昨日(きのう)、電車(でんしゃ)[で]財布(さいふ)[を]なくして、交番(こうばん)[に/へ]行(い)きました | Hier, j'ai perdu mon portefeuille dans le train et je suis allé au poste de police.
kosoado.distance te.kudasai de.moyen | ここ[に]名前(なまえ)[と]住所(じゅうしょ)[を]カタカナ[で]書(か)いてください | Écrivez votre nom et votre adresse ici en katakanas.
koto.savoir question.forme de.moyen | 英語(えいご)[を]話(はな)すことができる人(ひと)[が]いますか？ | Y a-t-il quelqu'un qui sait parler anglais ?
de.moyen te.moii waga.gout | 日本語(にほんご)[が]あまり分(わ)かりません。英語(えいご)[で]話(はな)してもいいですか？ | Je ne comprends pas très bien le japonais. Je peux parler en anglais ?
question.mots wo.objet te.iru | どこ[で]切手(きって)[を]売(う)っていますか？ | Où est-ce qu'on vend des timbres ?
naru.devenir adj.conj nombre.fois | 薬(くすり)[を]飲(の)んで、少(すこ)しよくなりました | J'ai pris le médicament et ça va un peu mieux.
te.iru verbe.irr question.forme | まだ荷物(にもつ)[が]来(き)ていない。店(みせ)[に]電話(でんわ)しようか？ | Le colis n'est pas encore arrivé. J'appelle le magasin ?
wo.objet te.suite ni.aller | 郵便局(ゆうびんきょく)[に/へ]行(い)って、家族(かぞく)[に]荷物(にもつ)[を]送(おく)った | Je suis allé à la poste et j'ai envoyé un colis à ma famille.
naide.demande adj.nom kosoado.distance | ここは危(あぶ)ない所(ところ)です。入(はい)らないでください | C'est un endroit dangereux. N'entrez pas, s'il vous plaît.
naru.rendre te.kudasai adj.conj | 髪(かみ)[を]もう少(すこ)し短(みじか)くしてください | Coupez-moi les cheveux un peu plus court, s'il vous plaît.
citer.omou waga.gout verbe.poli | 田中(たなか)さんは道(みち)[が]分(わ)からなかった[と]思(おも)います | Je pense que Tanaka n'a pas trouvé son chemin.
# Amis, sorties
volitif.inviter ni.heure niiku.but | 今度(こんど)の土曜日(どようび)[に]、一緒(いっしょ)[に]花火(はなび)[を]見(み)[に]行(い)きませんか？ | Ça vous dirait d'aller voir le feu d'artifice ensemble samedi prochain ?
volitif.inviter commander.faim | お腹(なか)空(す)いたね。ラーメン、食(た)べ[に]行(い)かない？ | On a faim, non ? On va manger des ramens ?
motte.vivant adj.conj de.lieu | 兄(あに)[が]友達(ともだち)[を]連(つ)れてきて、とてもにぎやかだった | Mon grand frère a amené des amis et c'était très animé.
motte.vivant volitif.allons ni.aller | 天気(てんき)[が]いいね。犬(いぬ)[を]公園(こうえん)[に/へ]連(つ)れていこう | Il fait beau. Emmenons le chien au parc.
motte.objet de.nb te.suite | 飲(の)み物(もの)[を]持(も)っていって、みんな[で]公園(こうえん)[で]食(た)べましょう | Emportons des boissons et mangeons tous ensemble au parc.
ni.qui duree.duree adj.conj | 三年(さんねん)ぶりに高校(こうこう)の友達(ともだち)[に]会(あ)って、とても嬉(うれ)しかった | J'ai revu un ami du lycée après trois ans et j'étais très content.
citer.iu tai.tai | 妹(いもうと)は一緒(いっしょ)[に]来(き)たい[と]言(い)っていました | Ma petite sœur a dit qu'elle voulait venir avec nous.
waga.sujet relative.ou question.mots | 誰(だれ)[が]この写真(しゃしん)[を]撮(と)りましたか？ | Qui a pris cette photo ?
waga.partie relative.qui te.iru | 髪(かみ)[が]長(なが)くて、眼鏡(めがね)[を]かけている人(ひと)[が]田中(たなか)さんです | La personne aux cheveux longs qui porte des lunettes, c'est Tanaka.
relative.qui waga.sujet te.iru | 赤(あか)い帽子(ぼうし)[を]かぶっている人(ひと)は誰(だれ)ですか？ | Qui est la personne qui porte un chapeau rouge ?
relative.sujet mo.aussi | 友達(ともだち)[が]好(す)きな歌(うた)[を]私(わたし)[も]好(す)き[に]なった | Je me suis mis à aimer, moi aussi, la chanson que mon ami aime.
de.nb verbe.neutre duree.moment | 昨日(きのう)は五人(ごにん)[で]カラオケ[に]行(い)って、朝(あさ)[まで]歌(うた)った | Hier, on est allés au karaoké à cinq et on a chanté jusqu'au matin.
question.forme te.iru | え、結婚(けっこん)しているの？ 知(し)らなかった | Hein, tu es marié ? Je ne savais pas.
question.forme naru.adv verbe.neutre | もう帰(かえ)るの？ まだ早(はや)いよ | Tu rentres déjà ? Il est encore tôt.
nombre.gens iruaru.avoir no.de | 日本人(にほんじん)[の]友達(ともだち)[が]三人(さんにん)いて、毎週(まいしゅう)一緒(いっしょ)[に]サッカー[を]します | J'ai trois amis japonais et on joue au foot ensemble toutes les semaines.
no.comb iruaru.avoir ni.heure | 金曜日(きんようび)[に]友達(ともだち)[との]約束(やくそく)[が]あります | Vendredi, j'ai rendez-vous avec un ami.
no.comb adj.conj verbe.neutre | 母(はは)[からの]手紙(てがみ)[を]読(よ)んで、嬉(うれ)しくなった | J'ai lu la lettre de ma mère et ça m'a rendu heureux.
to.avec de.lieu te.iru | 友達(ともだち)[と]駅(えき)の前(まえ)[で]一時間(いちじかん)[も]待(ま)っていました | J'ai attendu une heure entière devant la gare avec un ami.
verbe.irr adj.conj ni.aller | 昨日(きのう)のパーティー[に]、田中(たなか)さん[が]来(こ)なくて残念(ざんねん)だった | Hier, Tanaka n'est pas venu à la fête, c'était dommage.
tai.tai citer.iu adj.nom | 田中(たなか)さんは、静(しず)か[な]所(ところ)[で]話(はな)したい[と]言(い)った | Tanaka a dit qu'il voulait parler dans un endroit calme.
ni.qui verbe.poli naru.adv | 昨日(きのう)の夜(よる)、遅(おそ)く[まで]友達(ともだち)[に]電話(でんわ)していました | Hier soir, j'étais au téléphone avec un ami jusque tard.
te.moii motte.vivant question.forme | 明日(あした)のパーティー[に]友達(ともだち)[を]連(つ)れてきてもいいですか？ | Je peux amener un ami à la fête de demain ?
to.raison citer.desho iruaru.ilya adj.conj | 日曜日(にちようび)だから、公園(こうえん)[に]人(ひと)[が]たくさんいるでしょう | C'est dimanche, il y a sans doute beaucoup de monde au parc.
# Voyage
exp.deja nombre.fois ni.aller | 京都(きょうと)[に/へ]は二回(にかい)行(い)ったことがあります | Je suis déjà allé deux fois à Kyoto.
to.raison exp.jamais citer.omou tai.tai | 沖縄(おきなわ)[に/へ]行(い)ったことがないから、来年(らいねん)行(い)きたい[と]思(おも)う | Je ne suis jamais allé à Okinawa, donc j'aimerais y aller l'an prochain.
niiku.but de.moyen duree.duree | 夏休(なつやす)み[に]、車(くるま)[で]一週間(いっしゅうかん)北海道(ほっかいどう)[に/へ]旅行(りょこう)[に]行(い)きました | Pendant les vacances d'été, je suis parti une semaine en voiture à Hokkaido.
ni.etre comparer.prefere adj.nom | 大(おお)きいホテル[より]、古(ふる)い旅館(りょかん)[に]泊(と)まる[の]方(ほう)が好(す)きです | Je préfère loger dans une vieille auberge plutôt que dans un grand hôtel.
relative.que adj.et waga.theme | 京都(きょうと)[で]見(み)たお寺(てら)は、古(ふる)くてとてもきれいでした | Le temple que j'ai vu à Kyoto était ancien et très beau.
relative.que te.kudasai wo.objet | 旅行(りょこう)[で]撮(と)った写真(しゃしん)[を]見(み)せてください | Montrez-moi les photos que vous avez prises en voyage.
tai.nom iruaru.ilya no.de | 日本(にほん)[には]行(い)きたい所(ところ)[が]まだたくさんある | Au Japon, il y a encore plein d'endroits où je veux aller.
naide.demande kosoado.distance wo.objet | このお寺(てら)[の]中(なか)[で]は写真(しゃしん)[を]撮(と)らないでください | Ne prenez pas de photos à l'intérieur de ce temple.
to.avec exp.deja ni.qui | 父(ちち)[と]富士山(ふじさん)[に]登(のぼ)ったことがあります | J'ai déjà gravi le mont Fuji avec mon père.
iruaru.ilya de.lieu ni.etre | お寺(てら)[に]外国人(がいこくじん)[が]たくさんいて、みんな写真(しゃしん)[を]撮(と)っていた | Il y avait beaucoup d'étrangers au temple et tout le monde prenait des photos.
to.raison motte.objet citer.omou verbe.neutre | 明日(あした)は雨(あめ)[が]降(ふ)る[と]思(おも)うから、傘(かさ)[を]持(も)っていく | Je pense qu'il va pleuvoir demain, alors j'emporte un parapluie.
naru.adv te.suite ni.aller | 朝(あさ)早(はや)く起(お)きて、市場(いちば)[に/へ]行(い)って、新(あたら)しい魚(さかな)[を]食(た)べた | Je me suis levé tôt, je suis allé au marché et j'ai mangé du poisson frais.
wo.objet no.comb to.et | 家族(かぞく)[への]お土産(みやげ)[に]、お菓子(かし)[と]お茶(ちゃ)[を]買(か)いました | Comme souvenirs pour ma famille, j'ai acheté des gâteaux et du thé.
exp.deja relative.ou adj.conj | 一度(いちど)行(い)ったことがある町(まち)だが、道(みち)[を]全然(ぜんぜん)覚(おぼ)えていない | C'est une ville où je suis déjà allé une fois, mais je ne me souviens pas du tout des rues.
question.mots tai.tai to.avec | 日本(にほん)[で]誰(だれ)[と]どこ[に/へ]行(い)きたいですか？ | Avec qui et où aimeriez-vous aller au Japon ?
relative.ou waga.theme verbe.irr | 初(はじ)めて日本(にほん)[に]来(き)た日(ひ)[を]よく覚(おぼ)えています | Je me souviens bien du jour où je suis venu au Japon pour la première fois.
te.moii ni.etre de.lieu | この川(かわ)[で]泳(およ)いでもいいですか？ それとも危(あぶ)ないですか？ | On peut nager dans cette rivière ? Ou bien c'est dangereux ?
wo.trajet to.avec adj.nom | 夜(よる)、友達(ともだち)[と]にぎやか[な]町(まち)[を]歩(ある)くのは楽(たの)しい | Le soir, c'est agréable de marcher dans une ville animée avec un ami.
# Météo, saisons
naru.devenir ni.heure adj.conj | 十二月(じゅうにがつ)[に]なって、とても寒(さむ)くなりました | On est en décembre et il s'est mis à faire très froid.
citer.desho naru.devenir comparer.plus | 明日(あした)は今日(きょう)[より]暖(あたた)かくなるでしょう | Il fera sans doute plus doux demain qu'aujourd'hui.
comparer.ichiban waga.gout question.mots | 季節(きせつ)[の]中(なか)[で]、いつ[が]一番(いちばん)好(す)きですか？ | Quelle saison préférez-vous ?
naru.devenir naide.sans motte.objet | 急(きゅう)[に]雨(あめ)[が]降(ふ)って、傘(かさ)[を]持(も)っていなくて大変(たいへん)だった | Il s'est mis à pleuvoir d'un coup, je n'avais pas de parapluie et ç'a été la galère.
to.raison te.iru verbe.neutre ni.aller | 外(そと)は雪(ゆき)[が]降(ふ)っているから、今日(きょう)は出(で)かけない | Il neige dehors, alors je ne sors pas aujourd'hui.
comparer.prefere adj.conj | 日本(にほん)[の]夏(なつ)はとても暑(あつ)い。私(わたし)は冬(ふゆ)[の]方(ほう)が好(す)きだ | L'été japonais est très chaud. Je préfère l'hiver.
to.raison naru.devenir niiku.but volitif.allons | 春(はる)[に]なったから、みんな[で]花見(はなみ)[に]行(い)きましょう | C'est le printemps : allons tous voir les cerisiers en fleurs.
waga.theme adj.conj comparer.plus | 今年(ことし)の夏(なつ)は、去年(きょねん)[より]涼(すず)しかった | Cet été a été plus frais que l'an dernier.
citer.omou citer.iu waga.sujet | 天気予報(てんきよほう)は晴(は)れだ[と]言(い)っていたが、雨(あめ)[が]降(ふ)る[と]思(おも)う | La météo annonçait du beau temps, mais je pense qu'il va pleuvoir.
to.raison naide.demande adj.conj te.suite | 寒(さむ)いから窓(まど)[を]開(あ)けないで | Il fait froid, n'ouvre pas la fenêtre.
naru.devenir verbe.poli to.kara | 六時(ろくじ)[に]なりました。暗(くら)くなる前(まえ)に帰(かえ)りましょう | Il est six heures. Rentrons avant qu'il fasse nuit.
# Loisirs, goûts
koto.hobby adj.nom wo.objet | 趣味(しゅみ)は、古(ふる)い映画(えいが)[を]見(み)ることです | Mon passe-temps, c'est de regarder de vieux films.
koto.aimer de.nb wo.trajet | 一人(ひとり)[で]知(し)らない町(まち)[を]歩(ある)くの[が]好(す)きだ | J'aime marcher seul dans une ville que je ne connais pas.
koto.savoir mo.aussi waga.gout | 姉(あね)はピアノ[が]上手(じょうず)で、ギター[も]弾(ひ)くことができます | Ma grande sœur joue bien du piano, et elle sait aussi jouer de la guitare.
nombre.fois duree.duree wo.objet | 一週間(いっしゅうかん)[に]二回(にかい)、一時間(いちじかん)ぐらい走(はし)っています | Je cours environ une heure, deux fois par semaine.
relative.que citer.omou adj.conj | 昨日(きのう)見(み)た映画(えいが)は長(なが)かったが、面白(おもしろ)かった[と]思(おも)う | Le film que j'ai vu hier était long, mais je l'ai trouvé intéressant.
exp.deja question.forme relative.sujet | この人(ひと)[が]書(か)いた本(ほん)[を]読(よ)んだことがある？ | Tu as déjà lu un livre écrit par cette personne ?
naru.devenir waga.gout duree.depuis | 毎日(まいにち)練習(れんしゅう)して、テニス[が]強(つよ)くなった | Je me suis entraîné tous les jours et je suis devenu bon au tennis.
ni.qui adj.conj verbe.neutre | 昨日(きのう)の試合(しあい)[で]田中(たなか)さん[に]負(ま)けた。とても悔(くや)しかった | Au match d'hier, j'ai perdu contre Tanaka. J'étais vraiment dégoûté.
citer.desho question.mots waga.sujet | 明日(あした)の試合(しあい)はどちら[が]勝(か)つでしょうか？ | Je me demande qui va gagner le match de demain.
te.iru waga.oppose | 本(ほん)[は]毎日(まいにち)読(よ)んでいるが、新聞(しんぶん)[は]あまり読(よ)まない | Je lis des livres tous les jours, mais presque jamais le journal.
waga.gout question.mots | どんな音楽(おんがく)[が]好(す)きですか？ 日本(にほん)[の]音楽(おんがく)[も]聞(き)きますか？ | Vous aimez quel genre de musique ? Vous écoutez aussi de la musique japonaise ?
mo.deux comparer.prefere waga.gout | 犬(いぬ)[も]猫(ねこ)[も]好(す)きだが、猫(ねこ)[の]方(ほう)が静(しず)かだ | J'aime les chiens et les chats, mais les chats sont plus calmes.
mo.deux question.forme verbe.poli | 二(ふた)つ見(み)ましたが、どちら[も]買(か)いませんでした | J'en ai regardé deux, mais je n'ai acheté aucun des deux.
mo.deux adj.et citer.omou | どちら[も]安(やす)くてきれいだ[と]思(おも)います | Je trouve que les deux sont jolis et pas chers.
koto.aimer waga.gout naru.devenir | 前(まえ)は走(はし)るの[が]嫌(きら)いだったが、今(いま)は好(す)き[に]なった | Avant, je détestais courir, mais maintenant j'aime ça.
tai.hoshii mo.rien | 誕生日(たんじょうび)[に]何(なに)[が]ほしい？ 何(なに)[も]ほしくないの？ | Qu'est-ce que tu veux pour ton anniversaire ? Tu ne veux rien ?
tai.hoshii adj.nom waga.theme | もっと広(ひろ)くて明(あか)るい部屋(へや)[が]ほしいです | Je voudrais une chambre plus grande et plus lumineuse.
tai.hoshii verbe.neutre desu.conj | 子供(こども)の時(とき)、犬(いぬ)[が]ほしかったが、母(はは)は動物(どうぶつ)[が]嫌(きら)いだった | Enfant, je voulais un chien, mais ma mère détestait les animaux.
tai.tai adj.conj verbe.irr | 今日(きょう)は疲(つか)れて、何(なに)[も]したくない | Je suis fatigué aujourd'hui, je n'ai envie de rien faire.
tai.tai mo.rien ni.aller | 週末(しゅうまつ)はどこ[にも]行(い)きたくなかった | Ce week-end, je ne voulais aller nulle part.
tai.nom kosoado.distance relative.que | これ[が]ずっと読(よ)みたかった本(ほん)です | Voilà le livre que je voulais lire depuis longtemps.
tai.nom no.de question.mots | 日本(にほん)[で]一番(いちばん)したいことは何(なん)ですか？ | Qu'est-ce que vous voulez faire le plus au Japon ?
# Famille, gens
waga.partie adj.et comparer.plus | 弟(おとうと)は私(わたし)[より]背(せ)[が]高(たか)くて、足(あし)[も]長(なが)いです | Mon petit frère est plus grand que moi, et il a aussi de plus longues jambes.
waga.partie desu.conj | 祖母(そぼ)は目(め)[が]悪(わる)いですが、とても元気(げんき)です | Ma grand-mère a une mauvaise vue, mais elle est en pleine forme.
nombre.gens iruaru.avoir desu.conj | 兄弟(きょうだい)[が]二人(ふたり)います。兄(あに)は医者(いしゃ)で、妹(いもうと)は学生(がくせい)です | J'ai deux frères et sœurs. Mon frère est médecin et ma petite sœur est étudiante.
te.iru ni.etre duree.depuis | 姉(あね)は結婚(けっこん)して、今(いま)は大阪(おおさか)[に]住(す)んでいます | Ma grande sœur est mariée et habite maintenant à Osaka.
naru.devenir desu.conj te.iru | 兄(あに)は医者(いしゃ)[に]なって、大(おお)きい病院(びょういん)[で]働(はたら)いている | Mon frère est devenu médecin et travaille dans un grand hôpital.
no.de te.iru question.mots | お母(かあ)さん[の]仕事(しごと)は何(なん)ですか？ どこ[で]働(はたら)いていますか？ | Que fait votre mère ? Où travaille-t-elle ?
kosoado.distance no.de desu.conj | この傘(かさ)は私(わたし)[の]じゃない。それは誰(だれ)[の]？ | Ce parapluie n'est pas à moi. Et celui-là (près de toi), à qui est-il ?
kosoado.distance no.de question.forme | その赤(あか)いかばんはあなた[の]ですか？ | Ce sac rouge (près de vous) est à vous ?
wo.trajet to.avec ni.heure | 毎朝(まいあさ)、父(ちち)は犬(いぬ)[と]公園(こうえん)[を]散歩(さんぽ)する | Tous les matins, mon père se promène dans le parc avec le chien.
naru.devenir question.mots desu.conj | 息子(むすこ)さんは何歳(なんさい)[に]なりましたか？ | Quel âge a votre fils maintenant ?
relative.ou ni.etre adj.et | 祖父(そふ)[が]住(す)んでいる町(まち)は、海(うみ)[が]近(ちか)くてきれいだ | La ville où habite mon grand-père est belle et proche de la mer.
relative.sujet kosoado.distance te.iru | これは、父(ちち)[が]二十年(にじゅうねん)使(つか)っている時計(とけい)です | C'est une montre que mon père utilise depuis vingt ans.
relative.sujet citer.omou waga.gout | 彼女(かのじょ)[が]歌(うた)う歌(うた)はとてもいい[と]思(おも)います | Je trouve que les chansons qu'elle chante sont très bien.
relative.sujet exp.jamais wo.objet | 日本人(にほんじん)[が]よく食(た)べる物(もの)で、食(た)べたことがない物(もの)[が]ある | Il y a des choses que les Japonais mangent souvent et que je n'ai jamais mangées.
motte.vivant tai.tai ni.aller | 両親(りょうしん)[を]日本(にほん)[に/へ]連(つ)れてきたいです | J'aimerais faire venir mes parents au Japon.
motte.vivant te.kudasai niiku.but | 子供(こども)[を]病院(びょういん)[に/へ]連(つ)れていってください | Emmenez l'enfant à l'hôpital, s'il vous plaît.
volitif.offre motte.objet waga.partie | 荷物(にもつ)[が]重(おも)いですね。私(わたし)[が]持(も)っていきましょうか？ | Ces bagages sont lourds. Je les emporte pour vous ?
verbe.poli mo.aussi to.avec | 先月(せんげつ)は忙(いそが)しくて、家族(かぞく)[と]あまり話(はな)しませんでした | Le mois dernier, j'étais occupé et je n'ai pas beaucoup parlé avec ma famille.
desu.conj question.forme naru.devenir | あの静(しず)かだった子(こ)が先生(せんせい)[に]なったの？ | Cet enfant si calme est devenu prof ?
citer.iu desu.conj te.iru | 彼(かれ)は学生(がくせい)だ[と]言(い)ったが、本当(ほんとう)は働(はたら)いている | Il a dit qu'il était étudiant, mais en vrai il travaille.
# Journée, habitudes
te.suite duree.moment wo.trajet | 毎朝(まいあさ)六時半(ろくじはん)ごろ起(お)きて、シャワー[を]浴(あ)びて、八時(はちじ)[に]家(いえ)[を]出(で)ます | Tous les matins, je me lève vers six heures et demie, je prends une douche et je sors de chez moi à huit heures.
to.raison verbe.neutre adj.conj | 昨日(きのう)はあまり寝(ね)なかったから、今日(きょう)はとても眠(ねむ)い | Je n'ai pas beaucoup dormi hier, alors j'ai très sommeil aujourd'hui.
duree.duree to.kara de.lieu | 今日(きょう)は朝(あさ)[から]図書館(としょかん)[で]五時間(ごじかん)ぐらい勉強(べんきょう)した | Aujourd'hui, j'ai étudié environ cinq heures à la bibliothèque, depuis le matin.
to.raison naru.adv ni.heure tai.tai | 明日(あした)は休(やす)みだから、遅(おそ)く[まで]寝(ね)たい | Demain, c'est congé, donc je veux dormir tard.
naru.devenir naide.sans verbe.poli | 今日(きょう)は帰(かえ)り[が]遅(おそ)くなります。待(ま)たないで食(た)べてください | Je rentrerai tard aujourd'hui. Mangez sans m'attendre.
te.iru duree.moment question.mots | 昨日(きのう)の夜(よる)九時(くじ)ごろ、何(なに)[を]していましたか？ | Que faisiez-vous hier soir vers neuf heures ?
verbe.neutre ni.heure waga.oppose | 月曜日(げつようび)[は]働(はたら)くが、火曜日(かようび)[は]働(はたら)かない | Je travaille le lundi, mais pas le mardi.
wo.objet naide.sans naru.devenir | 今朝(けさ)はコーヒー[を]飲(の)まないで会社(かいしゃ)[に/へ]行(い)って、眠(ねむ)くなった | Ce matin, je suis allé au bureau sans boire de café et j'ai eu sommeil.
te.suite ni.aller duree.duree | 仕事(しごと)[が]終(お)わって、少(すこ)し買(か)い物(もの)して、七時(しちじ)ごろ家(いえ)[に/へ]帰(かえ)った | Le travail fini, j'ai fait quelques courses et je suis rentré vers sept heures.
nombre.fois ni.qui te.iru | 一(いっ)か月(げつ)[に]一回(いっかい)、フランスの家族(かぞく)[に]電話(でんわ)しています | J'appelle ma famille en France une fois par mois.
nombre.choses iruaru.ilya ni.etre | 机(つくえ)の上(うえ)[に]りんご[が]三(みっ)つあります | Il y a trois pommes sur la table.
nombre.choses te.moii question.forme | すみません、質問(しつもん)[が]二(ふた)つあります。今(いま)聞(き)いてもいいですか？ | Excusez-moi, j'ai deux questions. Je peux les poser maintenant ?
nombre.choses wo.objet volitif.allons | ケーキ[を]四(よっ)つ買(か)って、家族(かぞく)[で]食(た)べましょう | Achetons quatre gâteaux et mangeons-les en famille.
nombre.gens ni.etre iruaru.ilya | 会議室(かいぎしつ)[に]人(ひと)[が]何人(なんにん)いますか？ | Combien y a-t-il de personnes dans la salle de réunion ?
question.mots to.et waga.sujet | 田中(たなか)さん[と]鈴木(すずき)さん[と]、どちら[が]年上(としうえ)ですか？ | De Tanaka et Suzuki, lequel est le plus âgé ?
to.raison verbe.irr ni.qui de.moyen | 日本語(にほんご)[で]電話(でんわ)するのは難(むずか)しいから、メール[に]した | C'est difficile de téléphoner en japonais, alors j'ai choisi d'écrire un mail.
to.et adj.nom wo.objet | 白(しろ)いシャツ[と]黒(くろ)いズボン[を]買(か)いたい | Je veux acheter une chemise blanche et un pantalon noir.
to.et adj.et waga.oppose | 日本(にほん)[と]フランス[は]遠(とお)いが、どちら[も]食(た)べ物(もの)[が]おいしい国(くに)だ | Le Japon et la France sont éloignés, mais ce sont deux pays où l'on mange bien.
to.avec volitif.allons verbe.neutre | 今度(こんど)、みんな[と]もっと日本語(にほんご)[で]話(はな)そう | La prochaine fois, parlons davantage en japonais avec tout le monde.
commander.faim naru.devenir verbe.irr | たくさん運動(うんどう)して、喉(のど)[が]渇(かわ)きました。冷(つめ)たい水(みず)[が]飲(の)みたいです | J'ai fait beaucoup de sport et j'ai soif. Je veux boire de l'eau fraîche.
commander.faim te.iru naide.sans | 朝(あさ)[から]何(なに)[も]食(た)べていない。お腹(なか)[が]空(す)いた | Je n'ai rien mangé depuis ce matin. J'ai faim.
commander.demander adj.nom de.nb | すみません、温(あたた)かいお茶(ちゃ)[を]三(みっ)つお願(ねが)いします | Excusez-moi, trois thés chauds, s'il vous plaît.
commander.demander naru.rendre question.forme | じゃあ、私(わたし)はこの定食(ていしょく)[に]します。それから、お水(みず)[を]ください | Bon, moi je vais prendre ce menu. Et de l'eau, s'il vous plaît.
# Encore des invitations, des passe-temps, des raisons
volitif.inviter to.raison niiku.but | 天気(てんき)[が]いいですから、海(うみ)[に/へ]泳(およ)ぎ[に]行(い)きませんか？ | Il fait beau : ça vous dirait d'aller nager à la mer ?
volitif.inviter ni.heure to.avec | 金曜日(きんようび)[の]夜(よる)、私(わたし)たち[と]一緒(いっしょ)[に]飲(の)み[に]行(い)きませんか？ | Vendredi soir, ça vous dirait de venir boire un verre avec nous ?
volitif.inviter wo.trajet duree.duree | 少(すこ)し疲(つか)れたね。十分(じゅっぷん)ぐらい休(やす)まない？ | On est un peu fatigués, hein. On se repose une dizaine de minutes ?
volitif.inviter no.de question.forme | 明日(あした)、私(わたし)[の]家(いえ)[で]一緒(いっしょ)[に]料理(りょうり)しませんか？ | Demain, ça vous dirait de cuisiner ensemble chez moi ?
volitif.offre ni.aller de.moyen | 雨(あめ)ですね。車(くるま)[で]駅(えき)[まで]送(おく)りましょうか？ | Il pleut. Je vous dépose à la gare en voiture ?
volitif.offre question.forme wo.objet | この漢字(かんじ)[が]分(わ)からないの？ 読(よ)み方(かた)[を]教(おし)えようか？ | Tu ne comprends pas ce kanji ? Je t'apprends comment il se lit ?
koto.hobby de.lieu duree.depuis | 父(ちち)[の]趣味(しゅみ)は、庭(にわ)[で]花(はな)[を]育(そだ)てることです | Le passe-temps de mon père, c'est de cultiver des fleurs dans le jardin.
koto.hobby to.avec ni.heure | 趣味(しゅみ)は、日曜日(にちようび)[に]友達(ともだち)[と]山(やま)[に]登(のぼ)ることだ | Mon passe-temps, c'est de faire de la montagne avec des amis le dimanche.
koto.hobby question.mots desu.conj | 趣味(しゅみ)は何(なん)ですか？ 私(わたし)は絵(え)[を]描(か)くことです | C'est quoi, votre passe-temps ? Moi, c'est dessiner.
koto.savoir de.lieu wo.objet | このコンビニ[で]荷物(にもつ)[を]送(おく)ることができます | On peut envoyer des colis dans ce konbini.
koto.savoir to.raison verbe.poli | 目(め)[が]悪(わる)いですから、夜(よる)は車(くるま)[を]運転(うんてん)することができません | J'ai une mauvaise vue, donc je ne peux pas conduire la nuit.
mo.deux comparer.prefere citer.iu | 弟(おとうと)は、赤(あか)[も]青(あお)[も]好(す)きじゃない[と]言(い)った | Mon petit frère a dit qu'il n'aimait ni le rouge ni le bleu.
mo.deux exp.deja ni.aller | 京都(きょうと)[と]奈良(なら)、どちら[にも]行(い)ったことがあります | Je suis déjà allé à Kyoto et à Nara, les deux.
mo.rien te.iru question.forme | どうしたの？ 誰(だれ)[とも]話(はな)していないね | Qu'est-ce qu'il y a ? Tu ne parles à personne.
mo.aussi exp.jamais ni.aller | 私(わたし)[も]北海道(ほっかいどう)[に/へ]行(い)ったことがない | Moi non plus, je ne suis jamais allé à Hokkaido.
to.raison naru.adv volitif.allons | 明日(あした)は早(はや)いから、もう寝(ね)よう | On se lève tôt demain, alors couchons-nous.
to.raison tai.tai verbe.irr | お金(かね)[が]ないから、今月(こんげつ)はどこ[にも]旅行(りょこう)しない | Je n'ai pas d'argent, donc ce mois-ci je ne voyage nulle part.
to.raison te.kudasai naru.adv | 赤(あか)ちゃん[が]寝(ね)ていますから、静(しず)か[に]歩(ある)いてください | Le bébé dort, alors marchez doucement, s'il vous plaît.
to.raison desu.conj verbe.poli | 今日(きょう)は祝日(しゅくじつ)だから、銀行(ぎんこう)は開(あ)いていません | C'est férié aujourd'hui, donc la banque n'est pas ouverte.
to.raison question.mots verbe.neutre | どうして昨日(きのう)来(こ)なかったの？ 頭(あたま)[が]痛(いた)かったから | Pourquoi tu n'es pas venu hier ? Parce que j'avais mal à la tête.
relative.ou iruaru.ilya question.forme | 外国(がいこく)[の]お金(かね)[を]換(か)えることができる所(ところ)[が]ありますか？ | Y a-t-il un endroit où on peut changer de l'argent étranger ?
relative.qui koto.savoir iruaru.ilya | 私(わたし)[の]会社(かいしゃ)[には]、フランス語(ご)[を]話(はな)す人(ひと)[が]二人(ふたり)います | Dans mon entreprise, il y a deux personnes qui parlent français.
relative.que naide.sans tai.nom | 使(つか)わない物(もの)[を]捨(す)てて、部屋(へや)[を]広(ひろ)くした | J'ai jeté les choses que je n'utilise pas et j'ai gagné de la place dans ma chambre.
relative.que adj.conj iruaru.ilya | 冷蔵庫(れいぞうこ)[に]、昨日(きのう)食(た)べなかったケーキ[が]あるよ | Il y a dans le frigo le gâteau qu'on n'a pas mangé hier.
relative.que citer.iu to.raison | 先生(せんせい)[が]いい[と]言(い)った辞書(じしょ)[を]買(か)いました | J'ai acheté le dictionnaire que le prof a dit être bien.
relative.ou waga.gout te.iru | 私(わたし)[が]働(はたら)いている店(みせ)は、駅(えき)[から]近(ちか)くて便利(べんり)だ | Le magasin où je travaille est pratique et proche de la gare.
motte.objet to.raison citer.desho | 夜(よる)は寒(さむ)くなるでしょうから、上着(うわぎ)[を]持(も)っていってください | Il fera sans doute froid ce soir, alors emportez une veste.
motte.objet relative.sujet verbe.poli | 友達(ともだち)[が]持(も)ってきたお菓子(かし)[を]みんな[で]食(た)べました | On a mangé tous ensemble les gâteaux qu'un ami avait apportés.
naru.devenir duree.depuis waga.gout | 日本(にほん)[に]来(き)て半年(はんとし)[に]なりました。今(いま)は生活(せいかつ)[が]とても楽(たの)しいです | Ça fait six mois que je suis au Japon. Maintenant, la vie ici me plaît beaucoup.
naru.rendre volitif.offre question.forme | 寒(さむ)いですか？ 部屋(へや)[を]暖(あたた)かくしましょうか？ | Vous avez froid ? Je réchauffe la pièce ?
naru.rendre volitif.allons to.raison | もう時間(じかん)[が]ないから、簡単(かんたん)[に]しよう | On n'a plus le temps, alors faisons simple.
naru.rendre question.mots duree.moment | 待(ま)ち合(あ)わせは何時(なんじ)[に]しましょうか？ 六時(ろくじ)[に]しませんか？ | On se retrouve à quelle heure ? Disons six heures ?
naru.devenir question.forme to.raison | 顔(かお)[が]赤(あか)くなったよ。熱(ねつ)[が]あるの？ | Tu es devenu tout rouge. Tu as de la fièvre ?
naru.devenir tai.tai koto.hobby | 日本語(にほんご)[が]もっと上手(じょうず)[に]なりたいから、毎日(まいにち)ドラマ[を]見(み)ています | Je veux progresser en japonais, alors je regarde des séries tous les jours.
nombre.fois exp.deja relative.que | これは何回(なんかい)[も]読(よ)んだことがある本(ほん)だ | C'est un livre que j'ai déjà lu plusieurs fois.
duree.depuis te.iru ni.qui | 二時間(にじかん)前(まえ)[から]友達(ともだち)[を]待(ま)っていますが、まだ来(き)ません | J'attends mon ami depuis deux heures, mais il n'arrive toujours pas.
duree.depuis no.comb adj.conj | 東京(とうきょう)[での]生活(せいかつ)は、三(さん)か月(げつ)[で]楽(たの)しくなった | En trois mois, la vie à Tokyo m'est devenue agréable.
citer.desho to.raison iruaru.ilya | 電気(でんき)[が]ついているから、誰(だれ)かいるでしょう | La lumière est allumée, donc il y a sans doute quelqu'un.
comparer.ichiban relative.que question.mots | 今(いま)[まで]食(た)べた日本料理(にほんりょうり)[の]中(なか)[で]、何(なに)[が]一番(いちばん)おいしかったですか？ | De tous les plats japonais que vous avez mangés jusqu'ici, lequel était le meilleur ?
wo.trajet naru.devenir te.suite | 会社(かいしゃ)[を]出(で)て、暗(くら)くなった道(みち)[を]一人(ひとり)[で]歩(ある)いた | Je suis sorti du bureau et j'ai marché seul dans la rue devenue sombre.
wo.trajet no.comb question.mots | 空港(くうこう)[までの]バスは、どこ[を]通(とお)りますか？ | Le bus pour l'aéroport, il passe par où ?
verbe.irr to.raison ni.aller | 電車(でんしゃ)[が]来(こ)なかったから、タクシー[で]家(いえ)[に/へ]帰(かえ)った | Le train n'est pas venu, alors je suis rentré en taxi.
# Travail
no.comb to.raison verbe.poli | 明日(あした)は部長(ぶちょう)[との]会議(かいぎ)[が]あるから、今晩(こんばん)資料(しりょう)[を]{準備(じゅんび)します|準備(じゅんび)する} | Demain j'ai une réunion avec le chef de service, alors ce soir je prépare les documents.
te.iru to.kara de.lieu | 兄(あに)は去年(きょねん)[から]小(ちい)さい工場(こうじょう)[で]{働(はたら)いています|働(はたら)く} | Mon grand frère travaille dans une petite usine depuis l'an dernier.
waga.partie adj.et citer.omou | 新(あたら)しい社長(しゃちょう)は頭(あたま)[が]よくて、優(やさ)しい[と]{思(おも)います|思(おも)う} | Je pense que le nouveau patron est intelligent et gentil.
mo.aussi duree.duree verbe.poli | 昨日(きのう)[も]夜(よる)遅(おそ)くまで三時間(さんじかん)ぐらい{残業(ざんぎょう)しました|残業(ざんぎょう)する} | Hier aussi, j'ai fait environ trois heures supplémentaires jusque tard le soir.
to.raison naide.demande | 今(いま)会議中(かいぎちゅう)ですから、部屋(へや)[に]{入(はい)らないで|入(はい)る}ください | Une réunion est en cours, alors n'entrez pas dans la salle, s'il vous plaît.
ni.qui no.de te.kudasai | この書類(しょるい)[を]受付(うけつけ)[の]人(ひと)[に]{渡(わた)して|渡(わた)す}ください | Donnez ce document à la personne de l'accueil, s'il vous plaît.
relative.que adj.conj | 先週(せんしゅう)[の]面接(めんせつ)[で]会(あ)った社長(しゃちょう)は、あまり厳(きび)しくなかったです | Le patron que j'ai rencontré à l'entretien la semaine dernière n'était pas très sévère.
tai.tai to.raison comparer.plus | 給料(きゅうりょう)[が]安(やす)いから、もっといい仕事(しごと)[を]{探(さが)したい|探(さが)す}です | Le salaire est bas, alors je veux chercher un meilleur travail.
nombre.fois verbe.poli wo.objet | 一週間(いっしゅうかん)[に]三回(さんかい)、コンビニ[で]アルバイト[を]{しています|する} | Je fais un petit boulot au konbini trois fois par semaine.
citer.iu tai.tai waga.theme | 同僚(どうりょう)は、来年(らいねん)会社(かいしゃ)[を]{辞(や)めたい|辞(や)める}[と]言(い)っていました | Mon collègue a dit qu'il voulait quitter l'entreprise l'an prochain.
exp.deja question.forme no.comb | 日本(にほん)の会社(かいしゃ)[での]仕事(しごと)[を]{した|する}こと[が]ありますか？ | Vous avez déjà eu un travail dans une entreprise japonaise ?
naide.sans to.raison verbe.poli | 今日(きょう)はとても忙(いそが)しかったから、昼(ひる)ご飯(はん)[を]{食(た)べないで|食(た)べる}働(はたら)きました | Aujourd'hui j'étais très occupé, alors j'ai travaillé sans déjeuner.
naru.devenir te.suite de.nb | 仕事(しごと)[に]慣(な)れて、一人(ひとり)[で]お客(きゃく)さん[と]話(はな)すのが上手(じょうず)[に]{なりました|なる} | Je me suis habitué au travail et je suis devenu bon pour parler seul avec les clients.
kosoado.distance no.de comparer.ichiban | あそこ[に]いる人(ひと)は、この会社(かいしゃ)[の]中(なか)[で]一番(いちばん)若(わか)い社員(しゃいん)です | La personne là-bas est l'employé le plus jeune de cette entreprise.
volitif.offre ni.heure | 明日(あした)の朝(あさ)、9時(くじ)[に]もう一度(いちど){連絡(れんらく)しましょう|連絡(れんらく)する}か？ | Je vous recontacte demain matin à 9 h ?
# Santé
to.raison tai.tai naru.devenir | 風邪(かぜ)[を]引(ひ)いたから、今日(きょう)は早(はや)く家(いえ)[に/へ]{帰(かえ)りたい|帰(かえ)る}です | J'ai attrapé froid, alors aujourd'hui je veux rentrer tôt.
waga.partie to.kara te.iru | 三日前(みっかまえ)[から]喉(のど)[が]痛(いた)くて、咳(せき)[も]{出(で)ています|出(で)る} | J'ai mal à la gorge depuis trois jours, et je tousse aussi.
nombre.fois te.kudasai duree.depuis | この薬(くすり)[を]一日(いちにち)[に]二回(にかい)、一週間(いっしゅうかん)ぐらい{飲(の)んで|飲(の)む}ください | Prenez ce médicament deux fois par jour pendant environ une semaine, s'il vous plaît.
relative.qui iruaru.ilya question.forme | この病院(びょういん)[に]英語(えいご)[が]分(わ)かる医者(いしゃ)[は]{いますか|いる}？ | Est-ce qu'il y a un médecin qui comprend l'anglais dans cet hôpital ?
niiku.but ni.qui to.avec | 昨日(きのう)、友達(ともだち)[と]入院(にゅういん)している先生(せんせい)[の]お見舞(みま)い[に]{行(い)きました|行(い)く} | Hier, je suis allé avec un ami rendre visite au prof qui est hospitalisé.
de.moyen waga.sujet te.iru | 母(はは)は足(あし)[を]怪我(けが)して、タクシー[で]病院(びょういん)[に/へ]{通(かよ)っています|通(かよ)う} | Ma mère s'est blessée au pied et va régulièrement à l'hôpital en taxi.
naru.adv te.kudasai | 無理(むり)[を]しないで、ゆっくり{休(やす)んで|休(やす)む}ください | Ne forcez pas et reposez-vous bien, s'il vous plaît.
naide.demande te.suite to.raison | 熱(ねつ)[が]あるから、今日(きょう)はお風呂(ふろ)[に]{入(はい)らないで|入(はい)る}、早(はや)く寝(ね)てください | Tu as de la fièvre, alors aujourd'hui ne prends pas de bain et couche-toi tôt.
mo.rien waga.sujet te.iru | 昨日(きのう)[から]お腹(なか)[が]痛(いた)くて、何(なに)[も]{食(た)べていません|食(た)べる} | J'ai mal au ventre depuis hier et je n'ai rien mangé.
motte.objet te.kudasai | 病院(びょういん)[に/へ]保険証(ほけんしょう)[を]持(も)って{来(き)て|来(く)る}ください | Apportez votre carte d'assurance à l'hôpital, s'il vous plaît.
# Administration, poste, logement
question.mots ni.etre kosoado.distance | すみません、ここ[に]何(なに)[を]{書(か)きますか|書(か)く}？住所(じゅうしょ)ですか？ | Excusez-moi, qu'est-ce que j'écris ici ? L'adresse ?
niiku.but ni.aller wo.objet | 明日(あした)、新(あたら)しい住所(じゅうしょ)[を]知(し)らせ[に]市役所(しやくしょ)[に/へ]{行(い)きます|行(い)く} | Demain, je vais à la mairie pour signaler ma nouvelle adresse.
te.moii de.nb question.forme | 市役所(しやくしょ)[に/へ]一人(ひとり)[で]行(い)ってもいいですか？ | Je peux aller à la mairie tout seul ?
citer.desho to.raison adj.conj | この書類(しょるい)は複雑(ふくざつ)だから、時間(じかん)[が]かかるでしょう | Ce document est compliqué, alors ça prendra sans doute du temps.
te.iru duree.depuis wo.objet | 荷物(にもつ)[を]もう一週間(いっしゅうかん)[も]{待(ま)っています|待(ま)つ} | Ça fait déjà une semaine que j'attends mon colis.
no.comb waga.sujet verbe.poli | 今朝(けさ)、フランスの両親(りょうしん)[からの]荷物(にもつ)[が]{届(とど)きました|届(とど)く} | Ce matin, le colis envoyé par mes parents de France est arrivé.
relative.que tai.hoshii adj.nom | 台所(だいどころ)[が]広(ひろ)くて、駅(えき)[から]近(ちか)いアパート[が]ほしいです | Je veux un appartement avec une grande cuisine, près de la gare.
comparer.plus adj.et naru.devenir | 引(ひ)っ越(こ)して、前(まえ)[より]部屋(へや)[が]広(ひろ)く{なりました|なる} | J'ai déménagé et ma chambre est devenue plus grande qu'avant.
te.iru to.raison naide.demande | 隣(となり)の人(ひと)[が]寝(ね)ているから、大(おお)きい声(こえ)[で]{話(はな)さないで|話(はな)す}ください | Les voisins dorment, alors ne parlez pas fort, s'il vous plaît.
naru.rendre no.de te.kudasai | すみません、テレビ[の]音(おと)[を]少(すこ)し小(ちい)さく{して|する}ください | Excusez-moi, baissez un peu le son de la télé, s'il vous plaît.
waga.sujet to.raison volitif.allons | 洗濯機(せんたくき)[が]壊(こわ)れたから、新(あたら)しいの[を]買(か)い[に]{行(い)こう|行(い)く} | La machine à laver est en panne, alors allons en acheter une neuve.
wo.objet te.suite ni.heure | 台所(だいどころ)[を]片付(かたづ)けて、7時(しちじ)[に]晩(ばん)ご飯(はん)[を]{作(つく)りました|作(つく)る} | J'ai rangé la cuisine et j'ai préparé le dîner à 7 h.
exp.jamais no.de | 日本(にほん)[の]布団(ふとん)[で]{寝(ね)た|寝(ね)る}こと[が]ありません | Je n'ai jamais dormi dans un futon japonais.
iruaru.ilya no.de question.mots | 非常口(ひじょうぐち)はどこ[に]{ありますか|ある}？エレベーター[の]隣(となり)ですか？ | Où est la sortie de secours ? À côté de l'ascenseur ?
kosoado.distance motte.objet te.moii | この椅子(いす)[を]隣(となり)の部屋(へや)[に/へ]持(も)って{行(い)って|行(い)く}もいいですか？ | Je peux emporter cette chaise dans la pièce d'à côté ?
# Transports
wo.trajet te.suite ni.qui | 次(つぎ)の駅(えき)[で]電車(でんしゃ)[を]降(お)りて、地下鉄(ちかてつ)[に]{乗(の)り換(か)えます|乗(の)り換(か)える} | Je descends du train à la prochaine gare et je change pour le métro.
wo.trajet te.kudasai de.lieu | あの信号(しんごう)[を]右(みぎ)[に]{曲(ま)がって|曲(ま)がる}、銀行(ぎんこう)[の]前(まえ)[で]止(と)めてください | Tournez à droite à ce feu là-bas et arrêtez-vous devant la banque, s'il vous plaît.
to.raison verbe.neutre to.kara te.iru | 電車(でんしゃ)[が]混(こ)んでいたから、駅(えき)[まで]{歩(ある)いた|歩(ある)く} | Le train était bondé, alors j'ai marché jusqu'à la gare.
citer.iu te.iru to.raison | 事故(じこ)[が]あったから、電車(でんしゃ)[が]遅(おく)れている[と]駅員(えきいん)さん[が]{言(い)いました|言(い)う} | L'employé de gare a dit que le train était en retard à cause d'un accident.
question.mots de.moyen to.kara | 空港(くうこう)[から]ホテル[まで]何(なに)[で]{行(い)きましたか|行(い)く}？ | Comment êtes-vous allé de l'aéroport à l'hôtel ?
to.raison te.suite ni.aller | 道(みち)[を]間違(まちが)えたから、約束(やくそく)の時間(じかん)[に]遅(おく)れて{着(つ)きました|着(つ)く} | Je me suis trompé de chemin, alors je suis arrivé en retard au rendez-vous.
relative.que question.mots wo.objet | 昨日(きのう)電車(でんしゃ)[の]中(なか)[に]忘(わす)れた傘(かさ)[を]{探(さが)しています|探(さが)す} | Je cherche le parapluie que j'ai oublié dans le train hier.
comparer.prefere koto.aimer de.moyen | 混(こ)んでいる電車(でんしゃ)[に]乗(の)る[より]、自転車(じてんしゃ)[で]行(い)く方(ほう)[が]{好(す)きです|好(す)きだ} | Je préfère y aller à vélo plutôt que prendre un train bondé.
naru.rendre te.kudasai commander.demander | 東京駅(とうきょうえき)[まで]お願(ねが)いします。急(いそ)いでいますから、近(ちか)い道(みち)[に]{して|する}ください | À la gare de Tokyo, s'il vous plaît. Je suis pressé, alors prenez le chemin le plus court.
duree.duree to.kara koto.savoir | ここ[から]海(うみ)[まで]歩(ある)いて15分(じゅうごふん)ぐらい[で]行(い)くこと[が]{できます|できる} | On peut aller d'ici à la mer à pied en 15 minutes environ.
# Magasins, objets
relative.que adj.conj waga.oppose | 先月(せんげつ)買(か)った携帯(けいたい)[は]便利(べんり)だが、少(すこ)し重(おも)い | Le téléphone que j'ai acheté le mois dernier est pratique, mais un peu lourd.
exp.deja kosoado.distance no.de | この店(みせ)[の]パン[を]{食(た)べた|食(た)べる}こと[が]ある？すごくおいしいよ | Tu as déjà mangé le pain de ce magasin ? Il est super bon.
tai.hoshii iruaru.avoir comparer.ichiban | 今(いま)一番(いちばん)ほしい物(もの)[は]新(あたら)しい携帯(けいたい)ですが、お金(かね)[が]{ありません|ある} | Ce que je veux le plus en ce moment, c'est un nouveau téléphone, mais je n'ai pas d'argent.
to.raison waga.sujet te.kudasai | カメラ[が]壊(こわ)れましたから、{直(なお)して|直(なお)す}ください | Mon appareil photo est cassé, alors réparez-le, s'il vous plaît.
mo.deux adj.conj citer.omou | 赤(あか)いの[も]青(あお)いの[も]きれいだ[と]思(おも)う | Je trouve que le rouge et le bleu sont jolis tous les deux.
no.comb to.raison te.kudasai naru.adv | これは彼女(かのじょ)[への]プレゼントですから、きれいに{包(つつ)んで|包(つつ)む}ください | C'est un cadeau pour ma copine, alors emballez-le joliment, s'il vous plaît.
naru.devenir comparer.plus to.raison | 円(えん)[が]安(やす)くなったから、旅行(りょこう)[が]前(まえ)[より]安(やす)く{なった|なる} | Le yen a baissé, alors les voyages sont devenus moins chers qu'avant.
kosoado.distance relative.que te.kudasai adj.nom | そこ[に]ある白(しろ)い箱(はこ)[を]{見(み)せて|見(み)せる}ください | Montrez-moi la boîte blanche qui est là, s'il vous plaît.
verbe.irr waga.oppose wo.objet | 店(みせ)[は]予約(よやく)しましたが、花(はな)[は]まだ{注文(ちゅうもん)していません|注文(ちゅうもん)する} | J'ai réservé le restaurant, mais je n'ai pas encore commandé les fleurs.
nombre.choses commander.demander adj.nom | 冷(つめ)たいお茶(ちゃ)[を]二(ふた)つと、温(あたた)かいコーヒー[を]三(みっ)つお願(ねが)いします | Deux thés froids et trois cafés chauds, s'il vous plaît.
# Restaurant, cuisine
commander.faim volitif.inviter kosoado.distance | お腹(なか)[が]{空(す)きましたね|空(す)く}。あの店(みせ)[に]入(はい)りませんか？ | On a faim, hein. On n'entrerait pas dans ce restaurant là-bas ?
koto.hobby no.de wo.objet | 祖母(そぼ)[の]趣味(しゅみ)は庭(にわ)[で]野菜(やさい)[を]育(そだ)てることです | Le passe-temps de ma grand-mère, c'est de cultiver des légumes dans son jardin.
naide.sans koto.aimer | 砂糖(さとう)[を]{入(い)れないで|入(い)れる}コーヒー[を]飲(の)むのが好(す)きです | J'aime boire le café sans mettre de sucre.
relative.sujet adj.conj comparer.ichiban | 祖父(そふ)[が]作(つく)ったカレー[が]世界(せかい)[で]一番(いちばん)おいしい | Le curry que prépare mon grand-père est le meilleur du monde.
naru.rendre question.mots wo.objet | デザート[は]何(なに)[に]{しますか|する}？私(わたし)[は]アイスクリーム[に]します | Qu'est-ce que tu prends comme dessert ? Moi, je prends une glace.
te.iru waga.sujet to.raison | 店(みせ)[が]混(こ)んでいるから、外(そと)[で]30分(さんじゅっぷん)ぐらい{待(ま)ちました|待(ま)つ} | Le restaurant était plein, alors j'ai attendu dehors environ 30 minutes.
koto.savoir de.moyen waga.gout | まだ箸(はし)[で]上手(じょうず)に食(た)べること[が]{できません|できる} | Je ne sais pas encore bien manger avec des baguettes.
adj.conj relative.que waga.oppose | 友達(ともだち)[が]作(つく)ったスープ[は]辛(から)かったが、とても{おいしかった|おいしい} | La soupe que mon ami a préparée était épicée, mais très bonne.
volitif.offre naru.adv wo.objet | 野菜(やさい)[を]小(ちい)さく{切(き)りましょう|切(き)る}か？ | Je coupe les légumes en petits morceaux ?
mo.rien iruaru.ilya volitif.allons | 冷蔵庫(れいぞうこ)[に]何(なに)[も]ない。今晩(こんばん)は外(そと)[で]{食(た)べよう|食(た)べる} | Il n'y a rien dans le frigo. Ce soir, mangeons dehors.
# Études, japonais
relative.que ni.qui to.raison | 分(わ)からない言葉(ことば)[が]あったから、先生(せんせい)[に]意味(いみ)[を]{聞(き)きました|聞(き)く} | Il y avait des mots que je ne comprenais pas, alors j'ai demandé le sens au prof.
naru.devenir te.iru to.raison | 日本語(にほんご)[が]上手(じょうず)[に]なりたいから、毎日(まいにち)日記(にっき)[を]{書(か)いています|書(か)く} | Je veux devenir bon en japonais, alors j'écris un journal tous les jours.
te.kudasai naru.adv | すみません、もう少(すこ)し簡単(かんたん)な言葉(ことば)[で]ゆっくり{説明(せつめい)して|説明(せつめい)する}ください | Excusez-moi, expliquez lentement avec des mots un peu plus simples, s'il vous plaît.
exp.jamais relative.ou citer.iu | 田中(たなか)さんは外国(がいこく)[に]{住(す)んだ|住(す)む}ことがない[と]言(い)っていました | Tanaka a dit qu'il n'avait jamais habité à l'étranger.
comparer.plus koto.aimer adj.conj | 漢字(かんじ)[を]書(か)くのは、読(よ)む[より]ずっと難(むずか)しいです | Écrire les kanjis est bien plus difficile que les lire.
citer.omou desu.conj to.raison | 試験(しけん)は簡単(かんたん)だったから、大丈夫(だいじょうぶ)だ[と]{思(おも)います|思(おも)う} | L'examen était simple, alors je pense que ça ira.
question.mots te.iru no.de | 今(いま)、大学(だいがく)[で]何(なに)[を]{研究(けんきゅう)していますか|研究(けんきゅう)する}？ | Qu'est-ce que vous étudiez à la fac en ce moment, comme recherche ?
tai.nom iruaru.avoir nombre.choses ni.qui | 先生(せんせい)[に]{聞(き)きたい|聞(き)く}こと[が]二(ふた)つあります | J'ai deux choses à demander au prof.
nombre.gens relative.qui te.iru | クラス[に]中国(ちゅうごく)[から]来(き)た学生(がくせい)[が]四人(よにん){います|いる} | Dans la classe, il y a quatre étudiants venus de Chine.
desu.conj waga.theme adj.et | 日本(にほん)[の]歴史(れきし)[の]授業(じゅぎょう)は長(なが)くて、少(すこ)し{大変(たいへん)でした|大変(たいへん)だ} | Le cours d'histoire du Japon était long et un peu dur.
naide.demande to.avec te.kudasai | 試験(しけん)中(ちゅう)は隣(となり)の人(ひと)[と]{話(はな)さないで|話(はな)す}ください | Ne parlez pas avec votre voisin pendant l'examen, s'il vous plaît.
te.suite verbe.poli de.lieu | 図書館(としょかん)[で]本(ほん)[を]三冊(さんさつ)借(か)りて、家(いえ)[で]{読(よ)みました|読(よ)む} | J'ai emprunté trois livres à la bibliothèque et je les ai lus à la maison.
# Loisirs, sorties, voyages
exp.deja relative.que adj.conj | 去年(きょねん)、温泉(おんせん)[に/へ]{行(い)った|行(い)く}こと[が]あります。景色(けしき)[が]とてもきれいでした | Je suis déjà allé dans un onsen, l'an dernier. Le paysage était très beau.
tai.tai to.avec exp.jamais | 彼女(かのじょ)は一度(いちど)[も]温泉(おんせん)[に]入(はい)ったことがないから、今度(こんど)一緒(いっしょ)[に]{行(い)きたい|行(い)く} | Ma copine n'est jamais allée dans un onsen, alors je veux y aller avec elle la prochaine fois.
volitif.inviter to.avec no.comb | 日曜日(にちようび)、友達(ともだち)[との]食事(しょくじ)[に]一緒(いっしょ)[に]{来(き)ませんか|来(く)る}？ | Dimanche, ça vous dirait de venir au repas avec mes amis ?
relative.ou ni.etre comparer.ichiban | 今(いま)まで泊(と)まった旅館(りょかん)[の]中(なか)[で]、ここ[が]一番(いちばん)静(しず)か{です|だ} | De toutes les auberges où j'ai logé jusqu'ici, celle-ci est la plus calme.
wo.trajet to.avec duree.duree | 朝(あさ)早(はや)く、父(ちち)[と]海(うみ)の近(ちか)く[を]一時間(いちじかん)ぐらい{散歩(さんぽ)しました|散歩(さんぽ)する} | Tôt le matin, je me suis promené une heure environ près de la mer avec mon père.
niiku.but relative.que ni.heure | 週末(しゅうまつ)[に]、友達(ともだち)[が]出(で)ている試合(しあい)[を]見(み)[に]行(い)く | Ce week-end, je vais voir le match auquel participe mon ami.
motte.vivant to.raison te.moii | 子供(こども)[が]一人(ひとり)[で]家(いえ)[に]いるから、パーティー[に]連(つ)れて{来(き)て|来(く)る}もいいですか？ | Mon enfant est seul à la maison, alors je peux l'amener à la fête ?
motte.vivant wo.trajet waga.sujet | 毎朝(まいあさ)、父(ちち)[が]犬(いぬ)[を]公園(こうえん)[に/へ]連(つ)れて{行(い)きます|行(い)く} | Tous les matins, c'est mon père qui emmène le chien au parc.
koto.hobby to.et waga.theme | 私(わたし)の趣味(しゅみ)は、古(ふる)い町(まち)[を]歩(ある)くこと[と]写真(しゃしん)[を]撮(と)ることです | Mes passe-temps, c'est de marcher dans les vieilles villes et de prendre des photos.
de.nb to.kara duree.duree | 五人(ごにん)[で]夜(よる)8時(はちじ)[から]12時(じゅうにじ)[まで]カラオケ[で]{歌(うた)いました|歌(うた)う} | On a chanté au karaoké à cinq, de 20 h à minuit.
waga.gout koto.aimer waga.oppose | 弟(おとうと)は運動(うんどう)[は]嫌(きら)いだが、試合(しあい)[を]見(み)る[の]は好(す)きだ | Mon petit frère déteste le sport, mais il aime regarder les matchs.
to.et no.comb de.lieu wo.objet | 空港(くうこう)[で]家族(かぞく)[と]友達(ともだち)[への]お土産(みやげ)[を]{買(か)いました|買(か)う} | À l'aéroport, j'ai acheté des souvenirs pour ma famille et mes amis.
citer.desho naru.devenir | 台風(たいふう)[が]来(く)るから、明日(あした)の飛行機(ひこうき)は遅(おく)れるでしょう | Un typhon arrive, alors l'avion de demain aura sans doute du retard.
relative.que kosoado.distance te.iru | これは去年(きょねん)京都(きょうと)[で]撮(と)った写真(しゃしん)です。みんな着物(きもの)[を]{着(き)ています|着(き)る} | C'est une photo que j'ai prise à Kyoto l'an dernier. Tout le monde porte un kimono.
# Météo, émotions, relations
verbe.neutre to.raison waga.sujet | 昨日(きのう)の夜(よる)、大(おお)きい地震(じしん)[が]あったから、よく{寝(ね)なかった|寝(ね)る} | Hier soir, il y a eu un gros tremblement de terre, alors je n'ai pas bien dormi.
naru.devenir motte.objet to.raison | 空(そら)[が]暗(くら)く{なった|なる}から、傘(かさ)[を]持(も)って行(い)こう | Le ciel s'est assombri, alors emportons un parapluie.
adj.conj naru.devenir te.suite | 友達(ともだち)[が]国(くに)[に/へ]帰(かえ)って、とても{寂(さび)しくなりました|寂(さび)しくなる} | Mon ami est rentré dans son pays et je me sens très seul maintenant.
to.raison desu.conj | 初(はじ)めての面接(めんせつ)だったから、とても{緊張(きんちょう)しました|緊張(きんちょう)する} | C'était mon premier entretien, alors j'étais très stressé.
citer.iu waga.theme te.iru | 母(はは)は、毎日(まいにち)私(わたし)のこと[を]{心配(しんぱい)している|心配(しんぱい)する}[と]言(い)っていた | Ma mère a dit qu'elle s'inquiétait pour moi tous les jours.
ni.qui no.de verbe.neutre | 三年(さんねん)ぶり[に]、高校(こうこう)[の]時(とき)の先生(せんせい)[に]{会(あ)った|会(あ)う} | J'ai revu mon prof de lycée pour la première fois depuis trois ans.
waga.partie relative.qui te.iru | 髪(かみ)[が]長(なが)くて、赤(あか)い服(ふく)[を]着(き)ている人(ひと)[が]私(わたし)[の]姉(あね){です|だ} | La personne aux cheveux longs qui porte des vêtements rouges, c'est ma grande sœur.
naide.sans mo.rien wo.trajet | 弟(おとうと)は何(なに)[も]{言(い)わないで|言(い)う}部屋(へや)[を]出(で)ました | Mon petit frère est sorti de la pièce sans rien dire.
iruaru.avoir nombre.gens te.iru | 姉(あね)は子供(こども)[が]三人(さんにん)いますが、今(いま)[も]{働(はたら)いています|働(はたら)く} | Ma grande sœur a trois enfants, mais elle travaille encore.
question.forme kosoado.distance no.de | あのうるさい人(ひと)は君(きみ)[の]友達(ともだち)なの？ | Ce type bruyant, là-bas, c'est ton ami ?
duree.moment ni.aller to.raison | 雪(ゆき)[が]降(ふ)っていたから、昨日(きのう)は夜(よる)9時(くじ)ごろ家(いえ)[に]{着(つ)いた|着(つ)く} | Il neigeait, alors hier je suis arrivé chez moi vers 21 h.
comparer.ichiban no.de adj.conj | 一年(いちねん)[の]中(なか)[で]、八月(はちがつ)[が]一番(いちばん)暑(あつ)いです | De toute l'année, c'est août le plus chaud.
volitif.allons to.raison naru.devenir | もう遅(おそ)くなったから、そろそろ家(いえ)[に/へ]{帰(かえ)りましょう|帰(かえ)る} | Il se fait tard, alors rentrons bientôt.
mo.deux verbe.poli to.et | 昨日(きのう)[の]メール[と]電話(でんわ)、どちら[も]{返事(へんじ)しませんでした|返事(へんじ)する} | Le mail et l'appel d'hier, je n'ai répondu à aucun des deux.
tai.nom relative.que question.forme | 日本(にほん)[で]{経験(けいけん)したい|経験(けいけん)する}ことは何(なん)ですか？ | Qu'est-ce que vous voulez vivre comme expérience au Japon ?
no.comb desu.conj waga.oppose | 日本(にほん)[での]生活(せいかつ)は最初(さいしょ)[は]大変(たいへん)でしたが、今(いま)[は]とても楽(たの)しいです | La vie au Japon était dure au début, mais maintenant elle me plaît beaucoup.
koto.savoir to.raison te.iru | 祖父(そふ)はパソコン[を]使(つか)うことができないから、いつも手紙(てがみ)[を]書(か)いています | Mon grand-père ne sait pas utiliser l'ordinateur, alors il écrit toujours des lettres.
relative.sujet ni.etre adj.conj | 姉(あね)[が]{住(す)んでいる|住(す)む}町(まち)は、東京(とうきょう)[から]遠(とお)いですが、とても静(しず)かです | La ville où habite ma grande sœur est loin de Tokyo, mais très calme.
`;
