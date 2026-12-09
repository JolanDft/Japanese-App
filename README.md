# 日本語 — Carnet de cours

Fiches de révision du Bootcamp N5 d'Obi Senpai, étoffées : courtes, ordonnées et filtrables.

## Fonctionnalités

- 4 onglets : La phrase, Particules, Verbes et adjectifs, Vocabulaire
- Une notion = un seul chapitre (formation + usages), chapitres dépliables sur place
- Recherche plein texte (japonais ou français)
- 👁 Mode révision : traductions floutées, un clic pour révéler
- ⚠️ Mes erreurs fréquentes, tirées des tests
- Thème clair / sombre, adapté au mobile

## Modifier le contenu

Tout le contenu est dans `data/cours.js` : thèmes → chapitres → cartes.

Chapitre : `{ id, title, summary, src: "L17 · L18", cards }`

Carte :

```js
{ title: "Titre", blocks: [
  { type: "p", text: "Texte court" },
  { type: "rule", text: "Formule encadrée" },
  { type: "table", head: ["A", "B"], rows: [["…", "…"]] },
  { type: "ex", items: [["日本語", "traduction"]] },
  { type: "trap", text: "Piège" },
  { type: "tip", text: "Astuce" }
]}
```


Site statique, sans build : il est servi tel quel par GitHub Pages.
