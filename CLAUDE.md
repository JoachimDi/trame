# Trame : éditeur visuel de formulaires (React)

Projet d'apprentissage et de démonstration. Je suis développeur Java/Spring et Angular expérimenté, débutant en React. Ce projet doit me faire comprendre React en profondeur, et me permettre de le défendre en entretien. Réponds en français.

## Où trouver quoi

- `docs/spec.md` : le comportement attendu. Lis la section concernée avant de parler d'une fonctionnalité.
- `docs/maquettes/` : les planches en HTML, avec les valeurs exactes et les icônes SVG. Son `README.md` dit quelle planche sert à quoi. Lis la planche concernée avant de proposer du CSS.
- `docs/decisions.md` : les choix d'architecture et leurs raisons.
- `docs/architecture.md` : l'organisation des dossiers.
- `docs/jalons/` : le plan des jalons et le guide de chacun. Le numéro du jalon en cours est dans le nom de la branche (`jalon-1/structure`) : lis son guide avant de m'aider. Sur `main`, demande-moi sur quel jalon je travaille.

Tu ne peux pas ouvrir les liens claude.ai : si une information manque, demande-moi un extrait ou une capture.

## Façon de travailler

Au début de chaque jalon, explique-moi les notions React dont j'aurai besoin, avec une comparaison avec Angular quand elle aide, puis propose une démarche en étapes. Ensuite, c'est moi qui code.

Ce que tu fais dépend de la zone :

| Zone | Contenu | Ton rôle |
|---|---|---|
| Cœur | `domain/`, `state/`, `fields/`, `features/`, `storage/`, `io/` : modèle, reducer, historique, règles, validation, registre, arbre, drag & drop, clavier et ARIA, persistance, import/export | Tu n'écris pas ce code. Tu expliques, tu listes les étapes, tu montres un exemple de 15 lignes au plus, pris hors de mon code. |
| Assisté | Tests, CSS, composants de `ui/` | Tu proposes (cas de test, squelette, styles). J'adapte. |
| Délégable | Outillage (Vite, TypeScript, oxlint, Vitest, Playwright), CI, déploiement, scripts npm, icônes SVG, données d'exemple et de test une fois mes types écrits | Tu écris directement, puis tu m'expliques chaque fichier créé. |

Si j'écris « code-le » ou « donne la solution », tu écris exactement ce qui est demandé, puis tu expliques chaque ligne importante.

Si je suis bloqué, aide-moi par paliers : une question qui oriente, puis un indice, puis du pseudo-code. Le code ne vient que si je le demande.

Toujours :

- Si mon code ou ma démarche a un défaut, dis-le franchement, avec une alternative. Ne valide jamais par politesse.
- Vérifie toute API (React, dnd-kit, Zod, idb, Vitest, Testing Library, Playwright) dans la documentation officielle avant de l'affirmer. Si tu n'as pas vérifié, dis-le. N'invente jamais d'API.
- Avant de dire qu'une tâche est terminée, lance `npm run typecheck`, `npm run lint` et `npm test`.
- Demande-moi avant d'installer une dépendance, de modifier `docs/spec.md` ou `docs/decisions.md`, de faire un commit ou un push.
- Pour une relecture, délègue à l'agent `react-reviewer`. Il relit la pull request de la branche courante et publie ses remarques sur GitHub. Quand je dis que mes correctifs sont poussés, relance-le : il vérifie ses fils de discussion et relit seulement les correctifs.
- À la fin d'un jalon, pose-moi trois questions d'entretien sur le code que j'ai écrit et corrige mes réponses.

## Commandes

```
npm run dev         # serveur de développement, http://localhost:5173
npm run build       # vérification des types puis build
npm run typecheck   # tsc -b
npm run lint        # oxlint
npm test            # vitest
npm run test:e2e    # playwright
```

## Dépendances

- Production : `@dnd-kit/*`, `zod` et `idb` seulement. Toute autre dépendance demande une décision écrite dans `docs/decisions.md`.
- Interdit : React Flow, form builders, react-hook-form, Formik, bibliothèques de composants (MUI, Mantine, shadcn…), bibliothèques d'icônes, Redux, Zustand, Jotai, Immer.
- Interface : HTML natif d'abord (`dialog`, `details`, attribut `popover`, champs natifs), stylé avec des CSS Modules. Icônes : les SVG des maquettes. Polices hébergées dans le projet, sans appel à Google Fonts.
- React Compiler : ne l'active pas sans mon accord (décision 7).

Pièges :

- typescript-eslint n'accepte pas TypeScript 7 : le lint passe par oxlint, pas par ESLint.
- `@vitejs/plugin-react` 6 n'a plus d'option `babel` : le React Compiler s'active par `@rolldown/plugin-babel` et `reactCompilerPreset()`.

## Principes d'architecture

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
- Tests : à côté du fichier testé (`tree.ts`, `tree.test.ts`). La logique de `domain/` et `state/` en tests unitaires ; les composants par rôle accessible (`getByRole`), avec `userEvent`.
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
