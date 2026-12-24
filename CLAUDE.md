# Carnet de japonais

Deux choses vivent ici : l'app de révision (site statique) et le suivi des cours de japonais.
L'utilisateur suit le Bootcamp N5 puis N4 d'Obi Senpai. **Toujours lui répondre en français**, simplement et sans jargon.

## L'app

- En ligne : https://jolandft.github.io/Japanese-App/ (GitHub Pages, branche `main`, sans build). Pousser sur `main` = mettre en ligne, compter environ une minute.
- Refaite le 23/12/2026, à sa demande. Trois pages : **Fiches**, **Exercices**, **Bilan**. `app.js` = affichage et suivi, `style.css` = style.
- `data/fiches.js` : 28 fiches en 6 types (`TYPES`). Chaque fiche a des cas ; un cas = un **point** (`te.iru`), l'unité suivie partout (`POINTS`).
- `data/exos.js` : une recette par point (`R["te.iru"]`), qui fabrique des phrases. `data/phrases.js` : banque écrite à la main (points | japonais | français). `data/mots.js` : lexique, d'où sort le vocabulaire affiché.
- Ajouter une notion = la fiche avec ses cas + une recette par cas + quelques phrases dans la banque + les mots nouveaux dans le lexique. Le test signale tout ce qui manque.
- **À chaque modification**, changer le numéro `?v=AAAAMMJJHHMM` de tous les fichiers dans `index.html`, sinon le téléphone garde l'ancienne version. C'est la date et l'heure UTC (`date -u +%Y%m%d%H%M`) : l'app l'affiche en bas de page et se recharge seule quand un numéro plus récent est en ligne. Lui donner ce numéro après chaque mise en ligne.
- Vérifier avant de pousser : `node tests/exos.test.js`, puis ouvrir la page en local (`python -m http.server`) en largeur ordinateur et téléphone.

Choix de l'utilisateur, à respecter :

- But des exercices : **faire du volume**. Il choisit les notions (tout ou ciblé), le nombre de questions et la proportion production / compréhension.
- Fiches simples mais **complètes** : sens, tous les cas avec formule et exemples, pièges. Court ne veut pas dire incomplet.
- Une question ne vise jamais une seule notion : au moins deux par phrase, le plus mélangé possible. Vocabulaire jusqu'au N4, phrases longues bienvenues.
- Titre des fiches : toujours le japonais, avec le sens en français dessous. Une couleur par type.
- Pas de fiches de vocabulaire (ni 分かる / 知る). Le vocabulaire utile est donné avec chaque question.
- Rangement par sujet, sans suivre Obi à la lettre : regrouper ce qui va ensemble. Une notion = une seule fiche. Section et leçon d'Obi en petit (champ `src`).
- Le bouton en bas d'une fiche mène aux réglages, jamais directement aux questions. Ouvrir une fiche ferme l'autre.
- Rien de sélectionnable ni d'appui long dans l'interface, sauf le texte des exercices (`.sel`). Pas de rebond en haut de page.
- Aucun tableau à faire défiler sur le côté, même sur téléphone. Les fiches se déplient sur place.
- Retirés à sa demande, ne pas remettre : écriture / kanji / prononciation, niveaux de difficulté, légende de l'accueil.

## Les tests

Déroulé : test de section → correction → test d'élimination sur les seuls points ratés, jusqu'à validation → mise à jour de l'app.

- 15 questions maximum. Seuil : 13/15 (environ 85 %). Formats variés : traduire, compléter, corriger, transformer, lire, produire.
- Vocabulaire donné entre parenthèses. On note la grammaire, la construction et la conjugaison, pas l'orthographe. Chiffres arabes acceptés ; rōmaji accepté si son clavier bugue.
- Test d'élimination : très court, uniquement ce qui reste faux. Dès qu'un point est juste, il sort.
- S'en tenir au programme d'Obi déjà vu. Ses pages Notion demandent un navigateur (JavaScript) : les ouvrir avec Playwright ; le site `obisenpai.notion.site` est autorisé dans l'environnement depuis le 23/12/2026.
- Glisser dans chaque test 2 ou 3 rappels tirés de ses erreurs fréquentes.

Format de correction, **obligatoire** : reprendre chaque question dans l'ordre, avec sa réponse. Juste → seulement ✅. Faux → ❌, la bonne réponse, et une explication courte. Répondre aux questions qu'il glisse dans ses réponses.

Après chaque test, mettre à jour `tests/erreurs.md` (augmenter le nombre si l'erreur existe, sinon l'ajouter). C'est la liste de référence de ses erreurs. Remplir la colonne « Point » : l'app s'en sert pour le bilan et pour faire revenir ces points. Si l'erreur est nouvelle, l'ajouter au piège de la fiche. Puis mettre à jour l'avancement ci-dessous.

## Avancement

| Section N5 | État |
|---|---|
| 1 | validée le 26/10/2026 |
| 2 (Anki) | pas de contenu |
| 3 | validée le 28/10/2026 |
| 4 | validée le 29/10/2026 |
| 5 | validée le 03/11/2026 |
| 6 | validée le 18/11/2026 |
| 7 | validée le 24/11/2026 |
| 8 | validée le 09/12/2026, à sa demande ; à revoir : lieu + に avec いる・ある, ましょうか des ichidan |
| 9 | validée le 07/12/2026 |
| 10 | **test envoyé le 10/12/2026, réponses attendues** : `tests/s10.md` |
| 11 à 17 | pas encore testées |

Le N5 compte 17 sections (51 leçons jusqu'à la section 12). L'app couvre la grammaire des sections 1 à 12, plus から = « parce que » (section 16), ajouté pour faire des phrases plus longues. Ensuite : sections 13 à 17, puis bootcamp N4.

Pages du cours : [N5](https://obisenpai.notion.site/Le-Bootcamp-N5-PUBLIC-f9dafeece95f438c870ee5ffda4bdc32) · [N4](https://obisenpai.notion.site/Le-Bootcamp-N4-PUBLIC-1b6f2b943ee78081afc6f398527c2217)
