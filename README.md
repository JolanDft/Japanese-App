# 日本語 — Fiches et exercices

Révision de la grammaire du Bootcamp N5 d'Obi Senpai. Site statique, sans build, servi par GitHub Pages.

- **Aujourd'hui** : test du jour composé selon tes difficultés, série de jours, XP et niveaux, quêtes, calendrier. Règles dans `jeu.js`.
- **Fiches** (`data/fiches.js`) : 28 notions rangées en 6 types, avec tous leurs cas, des exemples et les pièges.
- **Exercices** : production (français → japonais) et compréhension. Chaque phrase mélange plusieurs notions. Deux sources : des recettes qui fabriquent des phrases (`data/exos.js`) et une banque écrite à la main (`data/phrases.js`). Le vocabulaire affiché vient de `data/mots.js`.
- **Correction** (`juge.js`) : chaque réponse écrite est analysée, avec la faute, la correction et la règle.
- **Bilan** : temps d'étude, statistiques, points à travailler, progression et erreurs des anciens tests (`tests/erreurs.md`). Gardé dans le navigateur.

Notation du japonais dans les données : `漢字(かんじ)` donne la lecture ; `[を]` marque une particule à trouver ; `[に/へ]` accepte les deux ; `{飲(の)みました|飲(の)む}` marque un verbe à conjuguer.

Vérifier : `node tests/exos.test.js`, `node tests/jeu.test.js` et `node tests/juge.test.js`
