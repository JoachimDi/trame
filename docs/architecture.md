# Architecture

L'organisation visée pour `src/`. Chaque dossier apparaît au jalon qui en a besoin. Quand ce fichier et le code ne disent pas la même chose, c'est le code qui fait foi : mets ce fichier à jour.

```
src/
  main.tsx              démarrage
  app/                  l'écran : barre du haut, trois colonnes
  domain/               le métier en TypeScript pur, sans React
    form.ts             types : formulaire, section, groupe, champ
    tree.ts             trouver, ajouter, déplacer, supprimer, numéroter
    rules.ts            ce champ est-il visible ? obligatoire ?
    validation.ts       schéma Zod qui valide les réponses
    example.ts          le formulaire « Déclaration de sinistre habitation »
  state/                l'état de l'éditeur
    actions.ts          les modifications possibles
    reducer.ts          (état, action) => nouvel état
    history.ts          annuler et rétablir
    EditorProvider.tsx  met l'état à disposition des composants
  fields/               registre : pour chaque type de champ, son composant d'aperçu, ses réglages, son icône
  features/
    palette/            éléments à ajouter
    structure/          liste des lignes, drag & drop, clavier
    preview/            aperçu du formulaire
    properties/         panneau Propriétés
  storage/              IndexedDB et synchro entre onglets (jalon 5)
  io/                   import et export JSON (jalon 5)
  ui/                   bouton, dialogue, icônes
  styles/tokens.css     couleurs et tailles de la spec
```

Les principes qui gouvernent ces dossiers sont dans `CLAUDE.md`, les raisons des choix dans `docs/decisions.md`.
