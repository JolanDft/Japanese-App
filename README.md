# 日本語 — Carnet de cours

Fiches de révision du Bootcamp N5 d'Obi Senpai, étoffées : courtes, ordonnées et filtrables.

## Fonctionnalités

- Navigation par section et par leçon (barre latérale)
- Filtres : Grammaire, Conjugaison, Vocabulaire, Kanji, Prononciation
- Recherche plein texte (japonais ou français)
- 👁 Mode révision : traductions floutées, un clic pour révéler
- ⚠️ Mes erreurs fréquentes, tirées des tests
- Thème clair / sombre, adapté au mobile

## Modifier le contenu

Tout le contenu est dans `data/n5.js`. Chaque leçon est faite de cartes :

```js
{ title: "Titre", tag: "gram", blocks: [
  { type: "p", text: "Texte court" },
  { type: "rule", text: "Formule encadrée" },
  { type: "table", head: ["A", "B"], rows: [["…", "…"]] },
  { type: "ex", items: [["日本語", "traduction"]] },
  { type: "trap", text: "Piège" },
  { type: "tip", text: "Astuce" }
]}
```

Statut d'une section : `validated`, `current` ou `upcoming`.

Site statique, sans build : il est servi tel quel par GitHub Pages.
