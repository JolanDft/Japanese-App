# Carnet de japonais

Deux choses vivent ici : l'app de révision (site statique) et le suivi des cours de japonais.
L'utilisateur suit le Bootcamp N5 puis N4 d'Obi Senpai. **Toujours lui répondre en français**, simplement et sans jargon.

## L'app

- En ligne : https://jolandft.github.io/Japanese-App/ (GitHub Pages, branche `main`, sans build). Pousser sur `main` = mettre en ligne, compter environ une minute.
- Refaite de zéro le 23/12/2026, à sa demande. Deux pages : **Fiches** (`data/fiches.js`) et **Exercices** (`data/exos.js`, un générateur par notion). `app.js` = affichage, `style.css` = style.
- Une notion = une fiche + un générateur, avec le même `id`. Ajouter une notion = ajouter les deux.
- **À chaque modification**, changer le numéro `?v=AAAAMMJJHHMM` des quatre fichiers dans `index.html`, sinon le téléphone garde l'ancienne version.
- Vérifier avant de pousser : `node tests/exos.test.js`, puis ouvrir la page en local (`python -m http.server`) en largeur ordinateur et téléphone.

Choix de l'utilisateur, à respecter :

- But des exercices : **faire du volume**. Il choisit les notions (tout ou ciblé), le nombre de questions et la proportion production / compréhension.
- Fiches hyper simplifiées : sens, comment l'appliquer, exemples, piège. Pas de longs textes.
- Pas de fiches de vocabulaire. Le vocabulaire utile est donné avec chaque question.
- Rangement par sujet, jamais par section. Une notion = une seule fiche. Section et leçon d'Obi en petit (champ `src`).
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

Après chaque test, mettre à jour `tests/erreurs.md` (augmenter le nombre si l'erreur existe, sinon l'ajouter). C'est la liste de référence de ses erreurs. Si l'erreur est nouvelle, l'ajouter au piège de la fiche. Puis mettre à jour l'avancement ci-dessous.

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

Le N5 compte 17 sections (51 leçons jusqu'à la section 12). L'app couvre la grammaire des sections 1 à 12. Ensuite : sections 13 à 17, puis bootcamp N4.

Pages du cours : [N5](https://obisenpai.notion.site/Le-Bootcamp-N5-PUBLIC-f9dafeece95f438c870ee5ffda4bdc32) · [N4](https://obisenpai.notion.site/Le-Bootcamp-N4-PUBLIC-1b6f2b943ee78081afc6f398527c2217)
