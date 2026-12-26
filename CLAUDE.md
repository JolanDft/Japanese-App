# Carnet de japonais

L'app de révision (site statique) est le centre du projet. Les tests de section faits dans le chat sont abandonnés à sa demande (26/12/2026) : le test du jour de l'app les remplace.
L'utilisateur suit le Bootcamp N5 puis N4 d'Obi Senpai. **Toujours lui répondre en français**, simplement et sans jargon.

## L'app

- En ligne : https://jolandft.github.io/Japanese-App/ (GitHub Pages, branche `main`, sans build). Pousser sur `main` = mettre en ligne, compter environ une minute.
- Quatre pages : **Aujourd'hui** (test du jour, série, niveau, calendrier, quêtes), **Exercices** (révision libre), **Fiches**, **Bilan** (temps, statistiques, points faibles). `app.js` = affichage et suivi, `style.css` = style.
- `jeu.js` : règles de la série, de l'XP, des quêtes et composition du test du jour, sans affichage. Tout se calcule à partir du journal gardé dans le navigateur (`journal`, `suivi`, `test`) : ne jamais renommer ces clés ni changer leur format sans reprise des anciennes données, sinon la série est perdue.
- Test du jour : 20 questions, composition décidée par `JEU.plan` sans hasard (points faibles, puis ce qui est travaillé en ce moment, puis tous les types et les points vus il y a le plus longtemps). Part de rédaction selon les erreurs récentes, 40 à 70 %. Seul le test fini compte pour la série, quel que soit le score ; la révision libre donne de l'XP mais ne suffit pas.
- `juge.js` : corrige les réponses écrites (`JUGE.ja`, `JUGE.trou`, `JUGE.fr`), sans affichage. Il découpe la phrase en mots, particules et formes grâce au lexique, puis compare. Verdict : juste, faux (avec la faute, la correction, la règle de la fiche et le point à noter), ou « à vérifier » quand il ne peut pas savoir (mot inconnu du lexique, autre tournure) : là seulement, c'est l'utilisateur qui décide. Un mot connu mais d'un autre sens est faux, un quasi-synonyme est accepté avec la nuance (`NEAR`, liste écrite à la main). `JUGE.mots` donne le mot à mot de la phrase (sens, forme, rôle de la particule), affiché sous chaque correction. Priorité : ne jamais compter faux une bonne réponse. S'il signale une correction fausse, ajouter le cas dans `tests/juge.test.js`.
- `data/fiches.js` : 28 fiches en 6 types (`TYPES`). Chaque fiche a des cas ; un cas = un **point** (`te.iru`), l'unité suivie partout (`POINTS`).
- `data/exos.js` : une recette par point (`R["te.iru"]`), qui fabrique des phrases. `data/phrases.js` : banque écrite à la main (points | japonais | français). `data/mots.js` : lexique (vocabulaire N5 + N4), d'où sort le vocabulaire affiché. Entre plusieurs phrases possibles, l'app prend celle dont les mots ont été le moins vus (`EXOS.vus`, gardé sous la clé `mots`).
- Ajouter une notion = la fiche avec ses cas + une recette par cas + quelques phrases dans la banque + les mots nouveaux dans le lexique. Le test signale tout ce qui manque.
- **À chaque modification**, changer le numéro `?v=AAAAMMJJHHMM` de tous les fichiers dans `index.html`, sinon le téléphone garde l'ancienne version. C'est la date et l'heure UTC (`date -u +%Y%m%d%H%M`) : l'app l'affiche en bas de page et se recharge seule quand un numéro plus récent est en ligne. Lui donner ce numéro après chaque mise en ligne.
- Vérifier avant de pousser : `node tests/exos.test.js`, `node tests/jeu.test.js` et `node tests/juge.test.js`, puis ouvrir la page en local (`python -m http.server`) en largeur ordinateur et téléphone.

Choix de l'utilisateur, à respecter :

- But des exercices : **faire du volume**. Il choisit les notions (tout ou ciblé), le nombre de questions et la proportion production / compréhension.
- Fiches simples mais **complètes** : sens, tous les cas avec formule et exemples, pièges. Court ne veut pas dire incomplet.
- Une question ne vise jamais une seule notion : au moins deux par phrase, le plus mélangé possible. Vocabulaire N5 et N4 **complet** et varié (pas toujours la famille et les amis), phrases longues bienvenues. Volontairement absents : le langage honorifique (いらっしゃる, 召し上がる…) et les tournures (はず, つもり, まま…), qui viendront avec leurs leçons, et les mots sortis de l'usage (電報, 字引…).
- Titre des fiches : toujours le japonais, avec le sens en français dessous. Une couleur par type.
- Pas de fiches de vocabulaire (ni 分かる / 知る). Le vocabulaire utile est donné avec chaque question.
- Rangement par sujet, sans suivre Obi à la lettre : regrouper ce qui va ensemble. Une notion = une seule fiche. Section et leçon d'Obi en petit (champ `src`).
- Le bouton en bas d'une fiche mène aux réglages, jamais directement aux questions. Ouvrir une fiche ferme l'autre.
- Rien de sélectionnable ni d'appui long dans l'interface, sauf le texte des exercices (`.sel`). Pas de rebond en haut de page.
- Aucun tableau à faire défiler sur le côté, même sur téléphone. Les fiches se déplient sur place.
- Il ne veut pas se noter lui-même : l'app corrige et explique, **entièrement dans l'app** (pas de lien vers Claude ni vers un autre site). « C'était juste » reste possible si elle se trompe.
- Au doigt, le clavier ne s'ouvre jamais tout seul ; quand il est ouvert, la phrase, la case et le bouton restent visibles (`frame()` dans `app.js`).
- Marque visuelle : le sceau rouge 済 (« fait »), sur le calendrier et à la fin du test.
- Retirés à sa demande, ne pas remettre : écriture / kanji / prononciation, niveaux de difficulté, légende de l'accueil.

## Ses erreurs

`tests/erreurs.md` est la liste de ses erreurs, tirée des anciens tests ; l'app s'en sert au démarrage pour viser juste (colonne « Point »). S'il envoie des phrases à corriger dans le chat : reprendre chaque question dans l'ordre avec sa réponse, ✅ si c'est juste, sinon ❌, la bonne réponse et une explication courte ; puis augmenter le nombre dans la liste, ou ajouter la ligne et le piège de la fiche. On note la grammaire, pas l'orthographe.

Les pages Notion d'Obi demandent un navigateur : les ouvrir avec Playwright (`obisenpai.notion.site` est autorisé).

## Avancement

Sections 1 à 9 validées par les anciens tests (à revoir : lieu + に avec いる・ある, ましょうか des ichidan). La section 10 n'a pas été testée et ne le sera plus ainsi.

Le N5 compte 17 sections (51 leçons jusqu'à la section 12). L'app couvre la grammaire des sections 1 à 12, plus から = « parce que » (section 16), ajouté pour faire des phrases plus longues. Ensuite : sections 13 à 17, puis bootcamp N4.

Pages du cours : [N5](https://obisenpai.notion.site/Le-Bootcamp-N5-PUBLIC-f9dafeece95f438c870ee5ffda4bdc32) · [N4](https://obisenpai.notion.site/Le-Bootcamp-N4-PUBLIC-1b6f2b943ee78081afc6f398527c2217)
