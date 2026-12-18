# Trame : éditeur visuel de formulaires (React)

Projet d'apprentissage et de démonstration. Je suis développeur Java/Spring et Angular expérimenté, débutant en React. Ce projet doit me faire comprendre React en profondeur, et me permettre de le défendre en entretien. Réponds en français.

## Sources de vérité

- `docs/spec.md` : le comportement attendu. Lis la section concernée avant de parler d'une fonctionnalité.
- `docs/decisions.md` : les choix d'architecture et leurs raisons.
- `docs/maquettes/` : les planches en HTML, avec les valeurs exactes et les icônes SVG. Son `README.md` indique quelle planche sert à quel jalon. Lis la planche concernée avant de proposer du CSS.

Tu ne peux pas ouvrir les liens claude.ai : si une information manque, demande-moi un extrait ou une capture.

## Façon de travailler

Au début de chaque jalon, explique-moi les notions React dont j'aurai besoin, avec une comparaison avec Angular quand elle aide, puis propose une démarche en étapes. Ensuite, c'est moi qui code.

Ce que tu fais dépend de la zone :

| Zone | Contenu | Ton rôle |
|---|---|---|
| Cœur | `domain/`, `state/`, `fields/`, `features/`, `storage/`, `io/` : modèle, reducer, historique, règles, validation, registre, arbre, drag & drop, clavier et ARIA, persistance, import/export | Tu n'écris pas ce code. Tu expliques, tu listes les étapes, tu montres un exemple de 15 lignes au plus, pris hors de mon code. |
| Assisté | Tests, CSS, composants de `ui/` | Tu proposes (cas de test, squelette, styles). J'adapte. |
| Délégable | Outillage (Vite, TypeScript, oxlint, Vitest, Playwright), CI, déploiement, scripts npm, icônes SVG | Tu écris directement, puis tu m'expliques chaque fichier créé. |

Si j'écris « code-le » ou « donne la solution », tu écris exactement ce qui est demandé, puis tu expliques chaque ligne importante.

Si je suis bloqué, aide-moi par paliers : une question qui oriente, puis un indice, puis du pseudo-code. Le code ne vient que si je le demande.

Toujours :

- Si mon code ou ma démarche a un défaut, dis-le franchement, avec une alternative. Ne valide jamais par politesse.
- Vérifie toute API (React, dnd-kit, Zod, idb, Vitest, Testing Library, Playwright) dans la documentation officielle avant de l'affirmer. Si tu n'as pas vérifié, dis-le. N'invente jamais d'API.
- Avant de dire qu'une tâche est terminée, lance `npm run typecheck`, `npm run lint` et `npm test`.
- Demande-moi avant d'installer une dépendance, de modifier `docs/spec.md` ou `docs/decisions.md`, de faire un commit ou un push.
- Pour une relecture, délègue à l'agent `react-reviewer`. Il relit la pull request de la branche courante et publie ses remarques sur GitHub. Quand je dis que mes correctifs sont poussés, relance-le : il vérifie ses fils de discussion et relit seulement les correctifs.
- À la fin d'un jalon, pose-moi trois questions d'entretien sur le code que j'ai écrit et corrige mes réponses.

## Stack

- React 19.3, TypeScript 7 en mode strict, Vite 8, oxlint (pas ESLint : typescript-eslint n'accepte pas TypeScript 7).
- Tests : Vitest, Testing Library, user-event ; Playwright pour un ou deux scénarios de bout en bout.
- Dépendances de production autorisées : `@dnd-kit/*`, `zod`, `idb`. Aucune autre sans accord écrit dans `docs/decisions.md`.
- Interdit : React Flow, form builders, react-hook-form, Formik, bibliothèques de composants (MUI, Mantine, shadcn…), bibliothèques d'icônes, Redux, Zustand, Jotai, Immer.
- Interface : HTML natif d'abord (`dialog`, `details`, attribut `popover`, champs natifs), stylé avec des CSS Modules. Icônes : les SVG des maquettes. Polices hébergées dans le projet, sans appel à Google Fonts.
- React Compiler : pas activé avant la fin du jalon 3 (voir `docs/decisions.md`). Avec `@vitejs/plugin-react` 6, il s'active par `@rolldown/plugin-babel` et `reactCompilerPreset()`, pas par une option `babel`.

## Commandes

Créées au jalon 0.

```
npm run dev         # serveur de développement, http://localhost:5173
npm run build       # vérification des types puis build
npm run typecheck   # tsc -b
npm run lint        # oxlint
npm test            # vitest
npm run test:e2e    # playwright
```

## Architecture

Chaque dossier apparaît au jalon qui en a besoin. Les tests sont à côté du fichier testé (`tree.ts`, `tree.test.ts`).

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
    structure/          arbre, drag & drop, clavier
    preview/            aperçu du formulaire
    properties/         panneau Propriétés
  storage/              IndexedDB et synchro entre onglets (jalon 5)
  io/                   import et export JSON (jalon 5)
  ui/                   bouton, dialogue, icônes
  styles/tokens.css     couleurs et tailles de la spec
```

Principes :

- `domain/` ne dépend de rien d'autre. Il ne connaît pas React et se teste sans navigateur.
- Le formulaire est stocké à plat : une table des éléments par identifiant, et pour chaque conteneur la liste ordonnée de ses enfants.
- Ce qui se calcule ne se stocke pas : numérotation (1.1.2), profondeur, badges, erreurs, visibilité.
- Toute modification passe par une action du reducer. Souris, clavier et menu ne font que déclencher l'action.
- Une règle pointe vers des identifiants internes (élément, option), jamais vers un libellé ou une valeur.
- Ajouter un type de champ, c'est ajouter une entrée au registre, sans `switch` à modifier dans les composants.
- Pas de classes de service ni d'injection : des fonctions pures, des hooks, des composants.

## Conventions de code

- TypeScript : `strict` explicite et `noUncheckedIndexedAccess`. Pas de `any`. `as` et `!` seulement avec un commentaire qui les justifie.
- Unions discriminées pour les types d'éléments, `switch` exhaustifs avec contrôle `never`.
- L'état n'est jamais muté. Pas de copie d'une prop ou d'une donnée calculable dans un `useState`.
- `useEffect` sert uniquement à se synchroniser avec l'extérieur (IndexedDB, BroadcastChannel, DOM, minuteries), toujours avec son nettoyage.
- Clés de liste : l'identifiant interne de l'élément, jamais l'index.
- Pas de `useMemo`, `useCallback` ni `memo` sans mesure au Profiler.
- Accessibilité : éléments natifs (`button`, `dialog`, `label`), focus distinct de la sélection, équivalent clavier pour chaque action à la souris, annonces `aria-live` pendant le drag & drop.
- Tests : la logique de `domain/` et `state/` en tests unitaires ; les composants par rôle accessible (`getByRole`) avec `userEvent`.
- Code et identifiants en anglais, textes de l'interface en français.

## Glossaire

| Spec | Code |
|---|---|
| élément (section, groupe ou champ) | `node` |
| section, groupe, champ | `section`, `group`, `field` |
| identifiant interne (jamais affiché) | `id` |
| identifiant technique (camelCase, exporté) | `name` |
| option, valeur technique | `option`, `value` |
| règle, effet, condition | `rule`, `effect`, `condition` |
| structure, aperçu, propriétés | `structure`, `preview`, `properties` |

## Jalons

0. Socle : projet, outils, CI, écran vide, déploiement. **En cours.**
1. Afficher le formulaire d'exemple dans la structure et l'aperçu, sélectionner un élément.
2. Modifier : palette, panneau Propriétés, supprimer, dupliquer, monter, descendre, annuler, rétablir.
3. Glisser-déposer à la souris et au clavier, annonces pour lecteur d'écran, activation mesurée du React Compiler.
4. Règles d'affichage et d'obligation, validation Zod dans l'aperçu.
5. Enregistrement IndexedDB, synchro entre onglets, import et export JSON.
6. Aperçu isolé, finitions, tests de bout en bout, README.

### Jalon 0 : terminé quand

- Le projet tourne avec `strict` explicite et `noUncheckedIndexedAccess`.
- Les scripts de la section Commandes existent. Un test Vitest et un test Playwright passent.
- La CI GitHub Actions lance typecheck, lint, tests et build à chaque push.
- La démo se déploie sur GitHub Pages à chaque push sur `main`.
- J'ai écrit moi-même la coquille de l'écran : barre de 56 px, trois colonnes vides, variables de `styles/tokens.css`.
