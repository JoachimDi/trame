# Jalon 1 : afficher le formulaire

## 1. Objectif

À la fin du jalon, l'écran ressemble à la planche `docs/maquettes/VarianteB.dc.html` :

- la **palette** montre les 10 éléments qu'on pourra ajouter ;
- la **structure** montre l'arbre du formulaire d'exemple, ligne par ligne, avec les numéros (1, 1.1, 1.1.2). On peut replier et déplier les sections et les groupes ;
- l'**aperçu** montre le vrai formulaire, avec ses 14 champs ;
- un clic sur une ligne de la structure **sélectionne** l'élément : la ligne est surlignée, le panneau **Propriétés** affiche son type et son numéro, et l'aperçu défile jusqu'à lui.

Rien n'est encore modifiable. L'édition arrive au jalon 2.

Tout est conçu ci-dessous. Ton travail : écrire le code de chaque tâche, dans l'ordre, en comprenant les notions qu'elle introduit.

## 2. Ce qu'on construit

### Les zones de l'écran et leurs composants

| Zone de l'écran | Composant | Fichier |
|---|---|---|
| Tout l'écran | `App` | `src/app/App.tsx` |
| Barre du haut | `TopBar` | `src/app/TopBar.tsx` |
| Palette | `Palette` | `src/features/palette/Palette.tsx` |
| Structure | `Structure`, qui affiche des `StructureItem` | `src/features/structure/` |
| Aperçu | `Preview`, qui affiche des `PreviewNode` | `src/features/preview/` |
| Propriétés | `PropertiesPanel` | `src/features/properties/PropertiesPanel.tsx` |

### L'arbre des composants

```
App                          détient la sélection, calcule les numéros
├── TopBar                   titre du formulaire
├── Palette                  10 boutons, construits depuis le registre
├── Structure                détient les éléments repliés, calcule les lignes visibles
│   └── StructureItem ×20    une ligne : chevron, numéro, icône, libellé
├── Preview                  la feuille blanche
│   └── PreviewNode          récursif : section, groupe ou champ
│       └── FieldPreview     choisit le composant du champ dans le registre
│           └── InputPreview, SelectPreview, RadioPreview…
└── PropertiesPanel          type et numéro de l'élément sélectionné
```

### Comment circulent les données

- Le formulaire d'exemple est une **constante** importée par `App`. Au jalon 2, il viendra de l'état de l'éditeur.
- `App` calcule les **numéros** à partir du formulaire et détient l'**élément sélectionné**.
- Les données descendent vers les enfants par les **props**.
- Quand l'utilisateur clique sur une ligne, `StructureItem` appelle une fonction reçue en prop (`onSelect`). Cette fonction remonte l'information jusqu'à `App`, qui met à jour la sélection. React réaffiche alors tout ce qui en dépend.

En Angular, c'est le même principe que `@Input()` pour descendre et `@Output()` pour remonter. La différence : en React, l'« output » est une simple fonction passée en prop.

### Les fichiers du jalon

```
src/
  domain/
    form.ts                  types du formulaire                         tâche 1
    example.ts               le formulaire d'exemple                     tâche 2
    example.test.ts          test d'intégrité de l'exemple               tâche 3
    tree.ts                  fonctions de calcul sur l'arbre             tâches 4 et 5
    tree.test.ts             leurs tests                                 tâches 4 et 5
  ui/
    icons.tsx                icônes SVG                                  tâche 6
  fields/
    previews/                un composant d'aperçu par type de champ     tâche 7
    types.ts                 types du registre                           tâche 8
    registry.ts              le registre                                 tâche 8
    FieldPreview.tsx         affiche le bon composant d'aperçu           tâche 8
    NodeIcon.tsx             icône d'un élément                          tâche 8
    nodeTypeLabel.ts         « Section », « Groupe », « Liste déroulante »  tâche 8
  features/
    preview/                 Preview, PreviewNode                        tâches 9 et 15
    palette/                 Palette                                     tâche 11
    structure/               Structure, StructureItem                    tâches 12 et 13
    properties/              PropertiesPanel                             tâche 14
  app/
    App.tsx                                                              tâches 10 et 14
    App.test.tsx             test de l'écran                             tâche 16
```

Chaque composant a son fichier CSS Module à côté de lui (`Structure.module.css`). Les valeurs viennent des maquettes et des variables de `tokens.css`.

## 3. Organisation

Trois pull requests, chacune sur sa branche :

| Pull request | Branche | Tâches |
|---|---|---|
| 1. Le domaine | `jalon-1/domaine` | 1 à 5 |
| 2. Le registre et l'aperçu | `jalon-1/apercu` | 6 à 11 |
| 3. La structure et la sélection | `jalon-1/structure` | 12 à 17 |

Pour chaque tâche :

1. Lis la tâche en entier.
2. Écris le code.
3. Vérifie le critère « Terminé quand » (`npm test`, ou `npm run dev` dans le navigateur).
4. Si une notion n'est pas claire, demande à Claude Code « explique-moi … ». Si tu bloques, demande-lui un indice.
5. Commite.

À la fin de chaque branche : pousse, ouvre la pull request, puis `@agent-react-reviewer relis la PR`.

---

## 4. Pull request 1 : le domaine

Le domaine, c'est le métier en TypeScript pur, sans React. Aucun fichier de `src/domain/` n'importe React. On le teste sans navigateur.

### Tâche 1 : les types du formulaire

**Fichier :** `src/domain/form.ts`

**À quoi ça sert :** décrire exactement ce qu'est un formulaire. Tout le reste de l'application s'appuie sur ces types.

**Ce que tu crées :**

1. Une constante `FIELD_TYPES`, tableau des 8 types de champs dans l'ordre de la palette : `'text'`, `'textarea'`, `'number'`, `'email'`, `'date'`, `'select'`, `'radio'`, `'checkbox'`. Déclare-la avec `as const`.
2. Le type `FieldType`, déduit de `FIELD_TYPES` (voir les concepts).
3. Le type `NodeId`, alias de `string`. Il rend les signatures plus lisibles.
4. Les types suivants. Toutes les propriétés sont `readonly`, et les tableaux sont des `readonly NodeId[]`.

| Type | Propriétés |
|---|---|
| `ChoiceOption` | `id: string`, `label: string`, `value: string` |
| `SectionNode` | `kind: 'section'`, `id: NodeId`, `name: string`, `label: string`, `childIds: readonly NodeId[]` |
| `GroupNode` | `kind: 'group'`, `id`, `name`, `label`, `help?: string`, `columns: 1 \| 2`, `childIds` |

Les champs partagent une base (une interface non exportée) : `kind: 'field'`, `id`, `name`, `label`, `help?: string`, `required: boolean`. Chaque type de champ l'étend avec son discriminant `type` :

| Type | `type` | Propriétés en plus |
|---|---|---|
| `TextField` | `'text'` | — |
| `TextareaField` | `'textarea'` | — |
| `EmailField` | `'email'` | — |
| `DateField` | `'date'` | — |
| `CheckboxField` | `'checkbox'` | — |
| `NumberField` | `'number'` | `unit?: string` |
| `SelectField` | `'select'` | `options: readonly ChoiceOption[]` |
| `RadioField` | `'radio'` | `options: readonly ChoiceOption[]` |

5. Les unions : `FieldNode` (les 8 types de champs), `ContainerNode` (`SectionNode | GroupNode`), `FormNode` (`ContainerNode | FieldNode`).
6. Le type utilitaire `FieldOfType<T extends FieldType>`, égal à `Extract<FieldNode, { type: T }>`. Par exemple, `FieldOfType<'select'>` vaut `SelectField`.
7. Le type `Form` : `title: string`, `rootIds: readonly NodeId[]` (les sections, dans l'ordre), `nodes: Readonly<Record<NodeId, FormNode>>`.

**Les concepts :**

- **Union discriminée.** `kind` et `type` sont des **discriminants** : des propriétés dont la valeur littérale dit de quel type il s'agit. Après `if (node.kind === 'field')`, TypeScript sait que `node` est un `FieldNode` et te laisse lire `node.type`. Après `if (node.type === 'select')`, il te laisse lire `node.options`. C'est ce qu'on appelle le rétrécissement de type (narrowing).
- **Déduire un type d'une constante.** Écrire la liste une seule fois évite que le type et le tableau divergent :

  ```ts
  const COLORS = ['red', 'green'] as const;
  type Color = (typeof COLORS)[number]; // 'red' | 'green'
  ```

- **`readonly` protège l'immuabilité.** En React, on ne modifie jamais l'état : on le remplace (tu le verras à la tâche 13). Avec `readonly`, TypeScript refuse `childIds.push(…)` ou `node.label = …`. La règle est vérifiée à la compilation au lieu de reposer sur ta vigilance.
- **Un objet plutôt qu'une `Map` pour `nodes`.** Un objet se convertit en JSON sans effort, ce qui servira pour l'enregistrement et l'export au jalon 5. Il se copie aussi facilement avec la syntaxe `{ ...nodes, [id]: nouveau }` au jalon 2.

**Bonnes pratiques et pièges :**

- N'appelle pas ton type `Node` : c'est déjà un type global du DOM, et la confusion arrive vite. D'où `FormNode`.
- Ne mets que ce que le jalon affiche. Les réglages de validation arrivent au jalon 2, les règles au jalon 4.
- `help?: string` veut dire « absent ou texte ». N'utilise pas en plus la chaîne vide pour dire « pas d'aide ».

**Terminé quand :** `npm run typecheck` passe, sans aucun `any`.

### Tâche 2 : le formulaire d'exemple

**Fichier :** `src/domain/example.ts`

**À quoi ça sert :** les données que l'application affiche pendant les jalons 1 à 4.

C'est de la saisie, pas de la conception : délègue-la. Demande à Claude Code :

> Crée `src/domain/example.ts`, qui exporte `exampleForm: Form` : la « Déclaration de sinistre habitation » de `docs/maquettes/VarianteB.dc.html`, avec ses 3 sections, 3 groupes et 14 champs, dans l'ordre de la maquette. Identifiants internes lisibles en kebab-case (`type-sinistre`), identifiants techniques en camelCase (`typeDeSinistre`). Groupe « Identité » sur 2 colonnes, les autres sur 1. Options de « Type de sinistre » : Dégât des eaux, Vol, Incendie, Bris de glace, Autre. Options de « Origine de la fuite » : Mon logement, Logement voisin, Parties communes, Inconnue. Montant en « € ». Texte d'aide de « Numéro de contrat » : « Il figure en haut de votre attestation d'assurance. » Pas de règles.

Ensuite, relis le fichier en le comparant à la maquette.

**Le concept :** tout l'état de l'application sera une valeur comme celle-ci : un simple objet, sans classe ni méthode. Les composants ne font que l'afficher.

**Terminé quand :** le fichier compile, et tu l'as relu.

### Tâche 3 : le test d'intégrité de l'exemple

**Fichier :** `src/domain/example.test.ts`

**À quoi ça sert :** vérifier que les données respectent les règles de la spec. Au jalon 2, le reducer devra respecter ces mêmes règles après chaque modification.

**Ce que tu crées :** un `describe('exampleForm', …)` avec un test par règle :

1. Le formulaire compte 20 éléments : 3 sections, 3 groupes et 14 champs.
2. Chaque identifiant de `rootIds` et de chaque `childIds` existe dans `nodes`.
3. Chaque élément est référencé exactement une fois : pas d'orphelin, pas de double parent.
4. `rootIds` ne contient que des sections.
5. Chaque élément est rangé sous sa propre clé : `nodes[x].id === x`.
6. Les identifiants techniques (`name`) sont uniques.

**Les concepts :** la structure d'un test Vitest (`describe`, `it`, `expect`). Un test d'invariant vérifie une règle qui doit toujours être vraie, quelles que soient les données.

**Bonnes pratiques :** nomme les tests par une phrase qui décrit la règle (« chaque élément a un seul parent »). Une seule règle par test : quand il échoue, son nom dit ce qui est cassé.

**Terminé quand :** `npm test` passe. Casse volontairement une donnée pour vérifier que le bon test échoue, puis remets-la.

### Tâche 4 : lire l'arbre

**Fichier :** `src/domain/tree.ts`, testé dans `src/domain/tree.test.ts`

**À quoi ça sert :** les petites fonctions que tous les composants utiliseront pour lire le formulaire.

**Ce que tu crées :**

| Fonction | Signature | Comportement |
|---|---|---|
| `getNode` | `(form: Form, id: NodeId) => FormNode` | Renvoie l'élément. S'il n'existe pas, lève une `Error` : « Élément introuvable : <id> ». |
| `isContainer` | `(node: FormNode) => node is ContainerNode` | `true` pour une section ou un groupe. |
| `getChildIds` | `(node: FormNode) => readonly NodeId[]` | Les enfants d'un conteneur, `[]` pour un champ. |

Tests : `getNode` renvoie le bon élément, et lève une erreur pour un identifiant inconnu (`expect(() => …).toThrow()`). `isContainer` vaut `true` pour une section et `false` pour un champ. `getChildIds` renvoie `[]` pour un champ.

**Les concepts :**

- **`noUncheckedIndexedAccess`.** Avec cette option, `form.nodes[id]` est de type `FormNode | undefined`, car rien ne garantit que la clé existe. `getNode` règle la question une fois pour toutes.
- **Échouer tôt.** Un identifiant absent de `nodes` est un bug de programmation, pas un cas normal. Lever une erreur claire est mieux que propager un `undefined` qui casserait plus loin.
- **Garde de type.** Le type de retour `node is ContainerNode` dit à TypeScript : « si cette fonction renvoie `true`, `node` est un conteneur ». Après `if (isContainer(node))`, `node.childIds` est accessible.

**Terminé quand :** les tests passent.

### Tâche 5 : numéroter et aplatir l'arbre

**Fichier :** `src/domain/tree.ts`, testé dans `src/domain/tree.test.ts`

**À quoi ça sert :** produire les numéros (1.1.2) et la liste des lignes de la structure. Ce sont des **données dérivées** : on les calcule à partir du formulaire, on ne les stocke jamais.

**Ce que tu crées :**

1. Le type `StructureRow` : `node: FormNode`, `depth: number` (0 pour une section), `number: string`.
2. `flattenTree(form: Form, collapsedIds: ReadonlySet<NodeId> = new Set()): StructureRow[]`
   - Parcourt l'arbre en profondeur, dans l'ordre d'affichage : une section, puis ses enfants, puis la section suivante.
   - Numéro : `"1"` pour la première section, `"1.2"` pour le deuxième enfant de la section 1, `"1.2.1"`, etc.
   - Si un conteneur est dans `collapsedIds`, sa ligne est présente, mais pas celles de ses descendants.
   - Méthode : une fonction interne récursive `visit(ids, parentNumber, depth)`. Pour l'élément d'indice `i`, le numéro vaut `${i + 1}` sans parent, `${parentNumber}.${i + 1}` sinon. Elle ajoute la ligne, puis rappelle `visit` sur les enfants si l'élément est un conteneur non replié.
3. `computeNumbers(form: Form): ReadonlyMap<NodeId, string>`, construite à partir de `flattenTree(form)`.

Écris les tests **avant** le code, à partir de l'exemple :

- « Assuré » vaut `1`, « Prénom » `1.1.2`, « Origine de la fuite » `2.4.1`, « Assureur du tiers » `3.2.2`.
- Sans repli, `flattenTree` renvoie 20 lignes ; « Nom » est à la profondeur 2.
- Avec « Sinistre » replié : 12 lignes, et la ligne qui suit « Sinistre » est « Tiers impliqué », numéro `3`.
- Avec « Dégât des eaux » replié : 18 lignes.
- Un formulaire vide donne `[]`.

**Les concepts :**

- **Fonction pure.** Même entrée, même sortie, aucun effet de bord. Une fonction pure peut être appelée pendant le rendu d'un composant, autant de fois qu'on veut. C'est pour ça que la numérotation n'a besoin ni d'état, ni d'effet.
- **Replier ne change pas les numéros.** Le numéro d'un élément dépend de sa place dans son parent, pas de ce qui est visible.

**Terminé quand :** les tests passent. Pousse la branche, ouvre la pull request, fais-la relire.

---

## 5. Pull request 2 : le registre et l'aperçu

### Tâche 6 : les icônes

**Fichier :** `src/ui/icons.tsx`

**À quoi ça sert :** les icônes de la palette, de la structure et des Propriétés.

Délègue-la. Demande à Claude Code :

> Crée `src/ui/icons.tsx` avec un composant par icône, en reprenant les SVG de `docs/maquettes/VarianteB.dc.html` (16 × 16, trait de 1,5, `currentColor`) : `SectionIcon`, `GroupIcon`, `TextIcon`, `TextareaIcon`, `NumberIcon`, `EmailIcon`, `DateIcon`, `SelectIcon`, `RadioIcon`, `CheckboxIcon`, `ChevronIcon`. Chaque SVG porte `aria-hidden="true"`.

**Les concepts :** un composant peut n'être que du balisage. `aria-hidden` retire une image décorative de ce que lit le lecteur d'écran. `currentColor` donne à l'icône la couleur du texte, que le CSS peut changer.

**Terminé quand :** le fichier compile.

### Tâche 7 : les composants d'aperçu des champs

**Dossier :** `src/fields/previews/`, avec un seul fichier de style `previews.module.css`

**À quoi ça sert :** afficher chaque type de champ dans l'aperçu, comme sur la maquette.

**Ce que tu crées :** deux petits composants partagés, puis six composants d'aperçu.

| Composant | Props | Ce qu'il affiche |
|---|---|---|
| `LabelText` | `label: string`, `required: boolean` | Le libellé, suivi de « (obligatoire) » dans un `span` si le champ est obligatoire. Sert dans un `label` ou une `legend`. |
| `HelpText` | `id: string`, `text: string` | Un `p` avec cet `id`, en texte secondaire. |
| `InputPreview` | `field: TextField \| EmailField \| DateField` | Un `label` relié à un `input` dont le `type` vaut `field.type`, puis l'aide éventuelle. |
| `NumberPreview` | `field: NumberField` | Un `input type="text"` avec `inputMode="decimal"`, suivi de l'unité dans un `span`. |
| `TextareaPreview` | `field: TextareaField` | Un `textarea` de 3 lignes. |
| `SelectPreview` | `field: SelectField` | Un `select` : une première option vide « Choisir… », puis une `option` par `ChoiceOption` (`key={option.id}`, `value={option.value}`). |
| `RadioPreview` | `field: RadioField` | Un `fieldset`, avec `legend` et un `label` par option. Chaque `label` contient son `input type="radio"`, et toutes les options partagent le même `name`. |
| `CheckboxPreview` | `field: CheckboxField` | Un `label` qui contient l'`input type="checkbox"` puis le `LabelText`. |

Pour chaque champ :

- l'attribut `required` vaut `field.required` ;
- si le champ a une aide, l'`input` (ou le `fieldset`) porte `aria-describedby` vers l'`id` de l'aide. Pour le nombre, `aria-describedby` cite l'unité et l'aide, séparées par une espace ;
- les identifiants (`id` de l'`input`, de l'aide, `name` des boutons radio) viennent de `useId()`.

**Les concepts :**

- **JSX.** Du HTML dans du TypeScript, avec quelques différences : `className` au lieu de `class`, `htmlFor` au lieu de `for`, `inputMode` en camelCase. Les attributs `aria-*` gardent leurs tirets. Entre accolades, on écrit une expression TypeScript : `{field.label}`.
- **`useId()`.** Un hook qui fournit un identifiant unique et stable pour ce composant. Il permet de relier un `label` à son `input` sans risque de collision, même si le formulaire est affiché deux fois. Un hook s'appelle toujours en haut du composant, jamais dans une condition.
- **Affichage conditionnel.** `{field.help && <HelpText … />}` n'affiche l'aide que si elle existe. Attention avec les nombres : `{count && …}` affiche `0` quand `count` vaut 0.
- **Listes.** `field.options.map(option => <option key={option.id} …>)`. React utilise la `key` pour reconnaître chaque élément d'un rendu à l'autre.
- **Champs non contrôlés.** Ici, le navigateur garde lui-même ce que l'utilisateur tape. Au jalon 4, pour la validation, les réponses passeront dans l'état React : les champs deviendront « contrôlés ».

**Bonnes pratiques et pièges :**

- Un libellé visible et relié pour chaque champ. Le caractère obligatoire est écrit en toutes lettres, pas seulement signalé par une couleur ou un astérisque.
- `InputPreview` déclare ses props avec les types concrets (`TextField | EmailField | DateField`). Avec un type générique, TypeScript refusera de le ranger dans le registre.
- `type="text"` avec `inputMode="decimal"` plutôt que `type="number"` : le clavier numérique s'affiche sur mobile, sans les défauts de `type="number"` (molette qui change la valeur, saisie mal contrôlée).

**Terminé quand :** les composants compilent. Tu les verras à l'écran à la tâche 10.

### Tâche 8 : le registre

**Fichiers :** `src/fields/types.ts`, `registry.ts`, `FieldPreview.tsx`, `NodeIcon.tsx`, `nodeTypeLabel.ts`

**À quoi ça sert :** un seul endroit qui dit, pour chaque type de champ, son libellé, son icône et son composant d'aperçu. Ajouter un type de champ, c'est ajouter une entrée ici.

**Ce que tu crées :**

1. Dans `types.ts` :
   - `FieldDefinition<T extends FieldType>` : `label: string`, `Icon: ComponentType`, `Preview: ComponentType<{ field: FieldOfType<T> }>` ;
   - `FieldRegistry` : le type `{ [T in FieldType]: FieldDefinition<T> }`.
2. Dans `registry.ts` : `fieldRegistry: FieldRegistry`, avec les 8 entrées. Les libellés sont ceux de la palette : « Texte », « Zone de texte », « Nombre », « E-mail », « Date », « Liste déroulante », « Boutons radio », « Case à cocher ». `text`, `email` et `date` utilisent tous `InputPreview`.
3. Dans `FieldPreview.tsx` : le composant qui affiche le bon aperçu. Sa signature est générique :

   ```tsx
   export function FieldPreview<T extends FieldType>({ field }: { field: FieldOfType<T> })
   ```

   Il prend `Preview` dans `fieldRegistry[field.type]` et l'affiche avec `field` en prop.
4. Dans `NodeIcon.tsx` : `NodeIcon({ node }: { node: FormNode })`. Il affiche `SectionIcon` pour une section, `GroupIcon` pour un groupe, et l'`Icon` du registre pour un champ.
5. Dans `nodeTypeLabel.ts` : `nodeTypeLabel(node: FormNode): string`. Il renvoie « Section », « Groupe » ou le `label` du registre.

**Les concepts :**

- **Type mappé.** `{ [T in FieldType]: … }` crée une propriété par type de champ. S'il en manque une, la compilation échoue : impossible d'oublier un type. Essaie de retirer une entrée pour le voir, puis remets-la.
- **Un composant est une valeur.** Une fonction de composant se range dans un objet comme n'importe quelle valeur. En JSX, une variable qui contient un composant doit commencer par une majuscule : `const { Preview } = …; return <Preview field={field} />`.
- **Pourquoi `FieldPreview` est générique.** Sans le paramètre `T`, TypeScript voit d'un côté « un des 8 composants », de l'autre « un des 8 types de champs ». Il ne sait pas qu'ils vont ensemble, et il refuse avec une erreur du genre « Type 'FieldNode' is not assignable to type 'never' ». Le paramètre `T` relie les deux : pour un `T` donné, le champ et le composant correspondent. C'est le motif dit d'« union corrélée ».

**Bonnes pratiques :** un fichier ne doit pas exporter à la fois des composants et autre chose (une constante, une fonction ordinaire). Le rechargement à chaud de Vite fonctionne mal sinon. D'où `NodeIcon.tsx` et `nodeTypeLabel.ts` séparés.

**Terminé quand :** `npm run typecheck` passe.

### Tâche 9 : l'aperçu

**Fichiers :** `src/features/preview/Preview.tsx`, `PreviewNode.tsx`, `Preview.module.css`

**À quoi ça sert :** afficher le formulaire comme le remplira l'utilisateur final.

**Ce que tu crées :**

`Preview`, avec les props `form: Form`, `numbers: ReadonlyMap<NodeId, string>`, `selectedId: NodeId | null`. Il affiche :

- une `section` avec `aria-label="Aperçu"`, et le titre de panneau `h2` « Aperçu » ;
- la feuille blanche : le titre du formulaire, puis un `PreviewNode` par section de `rootIds`, avec `key={id}`.

`PreviewNode`, avec les props `form`, `id: NodeId`, `numbers`, `selectedId`. Il récupère l'élément avec `getNode`, son numéro dans `numbers`, et calcule `isSelected`. Il rend un `div` enveloppe, qui servira au crochet de sélection et au défilement (tâche 15). Dans ce `div`, selon `node.kind` :

| `kind` | Rendu |
|---|---|
| `'section'` | Une `section` avec `aria-labelledby` vers son titre, un `h3` « 2 Sinistre » (numéro dans un `span`), puis un `PreviewNode` par enfant. |
| `'group'` | Un `div` avec `role="group"` et `aria-labelledby` vers son titre, un `h4` « 2.4 Dégât des eaux », puis les enfants dans un conteneur sur 1 ou 2 colonnes, selon `columns`. |
| `'field'` | Le numéro dans un `span` (dans la marge, comme sur la maquette), puis `<FieldPreview field={node} />`. |

Utilise un `switch (node.kind)` avec un cas `default` qui vérifie l'exhaustivité (`const exhaustive: never = node`).

**Les concepts :**

- **Composant récursif.** `PreviewNode` s'affiche lui-même pour chaque enfant. La récursion s'arrête aux champs, qui n'ont pas d'enfants. L'aperçu épouse ainsi la forme du document : des sections qui contiennent des groupes, qui contiennent des champs.
- **Les règles des hooks.** `useId()`, pour l'identifiant du titre, s'appelle en haut du composant, avant le `switch`, même pour un champ qui ne s'en sert pas. React retrouve les hooks d'un rendu à l'autre grâce à leur ordre d'appel : un hook dans une condition casserait cet ordre.
- **Props transmises à chaque niveau.** `form`, `numbers` et `selectedId` descendent de niveau en niveau. C'est acceptable sur trois niveaux. Au jalon 2, un Context évitera cette transmission.

**Bonnes pratiques :** chaque `PreviewNode` enfant reçoit `key={childId}`. Les numéros viennent de `numbers` : on ne les recalcule pas dans chaque nœud.

**Terminé quand :** tu vois le formulaire complet à l'écran après la tâche 10, et « Identité » est sur deux colonnes.

### Tâche 10 : brancher l'aperçu dans `App`

**Fichier :** `src/app/App.tsx` (déplace-y ta coquille du jalon 0 si elle est ailleurs)

**Ce que tu fais :**

- importe `exampleForm` et écris `const form = exampleForm;` ;
- calcule `const numbers = computeNumbers(form);` dans le corps du composant ;
- affiche `<Preview form={form} numbers={numbers} selectedId={null} />` dans la colonne centrale ;
- passe `form.title` à `TopBar`.

**Les concepts :** un calcul fait dans le corps d'un composant est refait à chaque rendu. Pour 20 éléments, c'est négligeable. On n'ajoute pas de `useMemo` sans avoir mesuré un problème : ce sera le sujet du jalon 3, avec le React Compiler.

**Terminé quand :** `npm run dev` affiche le formulaire complet dans l'aperçu.

### Tâche 11 : la palette

**Fichiers :** `src/features/palette/Palette.tsx`, `Palette.module.css`

**À quoi ça sert :** les éléments que l'on pourra ajouter au jalon 2.

**Ce que tu crées :** le composant `Palette`, sans props.

- Un groupe « Conteneurs » avec deux boutons : Section (`SectionIcon`) et Groupe (`GroupIcon`).
- Un groupe « Champs » : `FIELD_TYPES.map(type => …)` construit un bouton par type, avec l'`Icon` et le `label` de `fieldRegistry[type]`, et `key={type}`.
- Les boutons n'ont pas encore de `onClick`.
- La disposition suit la spec : les conteneurs dans une colonne de 112 px, les champs en grille de 4 × 2.

**Le concept :** l'interface est dérivée du registre. Ajouter un type de champ l'ajoute à la palette, sans toucher à `Palette`. On parcourt `FIELD_TYPES`, qui est typé, plutôt que `Object.keys(fieldRegistry)`, qui renvoie de simples `string`.

**Terminé quand :** les 10 boutons s'affichent et sont atteignables avec Tab. Pousse, ouvre la pull request, fais-la relire.

---

## 6. Pull request 3 : la structure et la sélection

### Tâche 12 : une ligne de structure

**Fichiers :** `src/features/structure/StructureItem.tsx`, `Structure.module.css`

**À quoi ça sert :** afficher une ligne de l'arbre, comme sur la planche `Composants`.

**Ce que tu crées :** le composant `StructureItem`, avec ces props :

| Prop | Type | Rôle |
|---|---|---|
| `row` | `StructureRow` | L'élément, sa profondeur, son numéro |
| `isSelected` | `boolean` | La ligne est-elle sélectionnée ? |
| `isCollapsed` | `boolean` | Le conteneur est-il replié ? |
| `onSelect` | `(id: NodeId) => void` | Appelé au clic sur la ligne |
| `onToggle` | `(id: NodeId) => void` | Appelé au clic sur le chevron |

Il rend un `li` avec `data-kind={row.node.kind}`, qui contient de gauche à droite :

1. **Un emplacement vide de 24 px** pour la poignée de déplacement, qui arrive au jalon 3.
2. **Le décalage** de la profondeur : `style={{ paddingLeft: row.depth * 20 }}` sur l'élément qui suit.
3. **Le chevron**, pour une section ou un groupe : un `button type="button"` avec `aria-expanded={!isCollapsed}`, `aria-label={`Contenu de ${number} ${label}`}`, la `ChevronIcon`, et `onClick={() => onToggle(row.node.id)}`. Pour un champ, un emplacement vide de 24 px.
4. **Le bouton de sélection**, qui prend le reste de la largeur : un `button type="button"` avec `aria-current={isSelected ? 'true' : undefined}` et `onClick={() => onSelect(row.node.id)}`. Il contient le numéro, le `NodeIcon`, le libellé et, pour un champ obligatoire, la marque « Obligatoire ». Si le libellé dépasse 40 caractères, ajoute `title={label}` pour l'infobulle.
5. **Un emplacement vide de 24 px** pour le menu d'actions, qui arrive au jalon 2.

Le CSS suit la spec : ligne de 36 px, sections en 14/700, groupes en 13/600, champs en 13/400, libellé tronqué par `text-overflow: ellipsis`.

**Les concepts :**

- **Composant de présentation.** `StructureItem` n'a aucun état : il affiche ce qu'on lui donne et signale les clics. Il est simple à comprendre et à tester.
- **Callback en prop.** `onSelect` est l'équivalent d'un `@Output()`. La ligne ne sait pas ce que fait la sélection : elle prévient son parent.
- **Le style suit l'état accessible.** Sélectionne en CSS avec `[aria-current='true']`, le chevron replié avec `[aria-expanded='false']`, le type d'élément avec `[data-kind='section']`. Ainsi, impossible d'avoir l'air sélectionné sans l'être aussi pour un lecteur d'écran.
- **Style en ligne pour une valeur calculée.** Le décalage dépend de la profondeur : c'est le cas où `style={…}` est justifié. Tout le reste va dans le CSS Module.

**Bonnes pratiques et pièges :**

- `onClick={onSelect(row.node.id)}` appelle la fonction **pendant le rendu**, au lieu de la passer. Il faut une fonction : `onClick={() => onSelect(row.node.id)}`.
- Pas de `role="tree"` à ce jalon. Un rôle ARIA promet un comportement au clavier (les flèches, entre autres) que tu n'auras codé qu'au jalon 3. D'ici là, des boutons natifs sont plus honnêtes.
- Le libellé du chevron reste le même, ouvert ou fermé : c'est `aria-expanded` qui dit l'état.
- Laisse une espace entre le numéro et le libellé dans le JSX (`{number} {label}`, ou `{' '}` entre deux `span`). Sinon, le nom lu par le lecteur d'écran devient « 2.4Dégât des eaux ».

**Terminé quand :** le composant compile. Tu le verras à l'écran à la tâche suivante.

### Tâche 13 : la structure

**Fichier :** `src/features/structure/Structure.tsx`

**À quoi ça sert :** afficher toutes les lignes, et gérer le repli.

**Ce que tu crées :** le composant `Structure`, avec les props `form: Form`, `selectedId: NodeId | null`, `onSelect: (id: NodeId) => void`.

- **Son état :** `const [collapsedIds, setCollapsedIds] = useState<ReadonlySet<NodeId>>(() => new Set());`
- **Ses données dérivées :** `const rows = flattenTree(form, collapsedIds);`
- **Une fonction `toggle(id)`** qui appelle `setCollapsedIds` avec une fonction de mise à jour. Celle-ci crée une copie du `Set` précédent, ajoute ou retire `id`, et renvoie la copie.
- **Son rendu :** une `section` avec `aria-label="Structure"`, le titre de panneau `h2` « Structure », puis un `ul` qui contient un `StructureItem` par ligne, avec `key={row.node.id}`, `isSelected={row.node.id === selectedId}`, `isCollapsed={collapsedIds.has(row.node.id)}`, `onSelect={onSelect}` et `onToggle={toggle}`.

**Les concepts :**

- **`useState`.** Il renvoie la valeur actuelle et une fonction pour la changer. Appeler cette fonction demande à React de réafficher le composant avec la nouvelle valeur. Entre deux appels, la valeur est figée : c'est une photo de l'état pour ce rendu.
- **On remplace l'état, on ne le modifie pas.** React compare l'ancienne et la nouvelle valeur par référence. Si tu fais `collapsedIds.add(id)` puis `setCollapsedIds(collapsedIds)`, c'est le même objet : React ne voit aucun changement et n'affiche rien. Il faut un nouveau `Set`. Le type `ReadonlySet` t'empêche d'ailleurs d'appeler `add` sur l'état.
- **La mise à jour par fonction.** `setCollapsedIds(prev => …)` part de la dernière valeur connue de React. C'est la forme sûre dès que la nouvelle valeur dépend de l'ancienne.
- **L'initialisation paresseuse.** Avec `useState(() => new Set())`, la fonction n'est appelée qu'au premier rendu, et pas à chaque rendu.
- **L'état au plus près de ceux qui l'utilisent.** Personne d'autre que la structure ne s'intéresse aux éléments repliés : l'état vit donc ici.
- **Le dérivé n'est pas un état.** `rows` se recalcule à chaque rendu à partir de `form` et de `collapsedIds`. Le stocker dans un second `useState`, synchronisé par un `useEffect`, serait l'erreur classique : deux sources de vérité, et un rendu de retard.

**Terminé quand :** dans le navigateur, le chevron replie et déplie, à la souris comme au clavier (Tab jusqu'au chevron, puis Entrée ou Espace).

### Tâche 14 : la sélection

**Fichiers :** `src/app/App.tsx`, `src/features/properties/PropertiesPanel.tsx`, `PropertiesPanel.module.css`

**À quoi ça sert :** savoir quel élément est sélectionné, et l'afficher dans trois panneaux à la fois.

**Ce que tu crées :**

1. Dans `App` : `const [selectedId, setSelectedId] = useState<NodeId | null>(null);`. Passe `selectedId` à `Structure`, `Preview` et `PropertiesPanel`. Passe `onSelect={setSelectedId}` à `Structure`.
2. Le composant `PropertiesPanel`, avec les props `form`, `numbers` et `selectedId`. Il rend une `section` avec `aria-label="Propriétés"` et le titre de panneau `h2` « Propriétés ». Ensuite :
   - sans sélection, le texte « Sélectionnez un élément de la structure pour régler ses propriétés. » ;
   - avec une sélection, l'en-tête de la maquette : `NodeIcon`, `nodeTypeLabel(node)` (« Groupe ») et le numéro (« 2.4 »).

**Les concepts :**

- **Remonter l'état.** La sélection est utilisée par la structure, l'aperçu et les Propriétés. Elle vit donc dans leur parent commun, `App`, qui la transmet à chacun. Il n'y a qu'une source de vérité.
- **Stocker l'identifiant, pas l'objet.** Au jalon 2, l'élément sera modifié : un objet gardé dans la sélection deviendrait une copie périmée. L'identifiant, lui, reste valable, et l'objet à jour se retrouve avec `getNode`.
- **Passer le setter tel quel.** `setSelectedId` a déjà la bonne signature, `(id) => void` : inutile de l'envelopper dans une autre fonction.

**Terminé quand :** un clic sur « 2.4 Dégât des eaux » surligne la ligne et affiche « Groupe 2.4 » dans les Propriétés. Un clic sur une autre ligne déplace la sélection.

### Tâche 15 : le crochet et le défilement de l'aperçu

**Fichiers :** `src/features/preview/PreviewNode.tsx`, `Preview.module.css`

**À quoi ça sert :** montrer dans l'aperçu l'élément sélectionné, et l'amener à l'écran.

**Ce que tu crées :**

1. **Le crochet.** Le `div` enveloppe reçoit `data-selected={isSelected || undefined}`. Le CSS dessine le crochet vert dans la marge avec `[data-selected]::before`, en couleur `var(--trame-accent)`.
2. **Le défilement.** Une ref sur ce `div` : `const ref = useRef<HTMLDivElement>(null)`, passée par `ref={ref}`. Puis un `useEffect` qui dépend de `[isSelected]` : si l'élément est sélectionné, il appelle `ref.current?.scrollIntoView({ block: 'nearest' })`.

**Les concepts :**

- **`useRef`.** Une boîte qui garde une valeur d'un rendu à l'autre, sans provoquer de rendu quand elle change. Ici, elle contient le nœud du DOM. C'est l'équivalent de `@ViewChild`.
- **`useEffect` sert à se synchroniser avec l'extérieur.** La position de défilement appartient au navigateur, pas à React. L'effet s'exécute après l'affichage, chaque fois qu'une valeur de son tableau de dépendances change.
- **Pourquoi un effet, et pas le `onClick` de la ligne.** Au jalon 2, l'annulation sélectionnera un élément. Au jalon 3, le clavier aussi. L'effet réagit au changement de sélection, quelle qu'en soit la cause. Le `onClick` ne couvrirait que le clic.
- **`StrictMode` exécute les effets deux fois en développement.** Il monte le composant, le démonte et le remonte, pour vérifier que l'effet le supporte. Ici, défiler deux fois ne gêne pas.

**Piège :** si tes tests tournent sous jsdom, celui-ci ne connaît pas `scrollIntoView`, et les tests de la tâche 16 planteront. Demande à Claude Code d'en ajouter une version factice dans le fichier de configuration des tests (c'est de l'outillage).

**Terminé quand :** sélectionner « 3.2.2 Assureur du tiers » fait défiler l'aperçu jusqu'à lui, et le crochet apparaît.

### Tâche 16 : le test de l'écran

**Fichier :** `src/app/App.test.tsx`

**À quoi ça sert :** vérifier le jalon comme le ferait un utilisateur, de bout en bout dans l'écran.

**Ce que tu crées :** quatre tests, qui affichent `<App />` :

1. Sans sélection, les Propriétés affichent « Sélectionnez un élément de la structure pour régler ses propriétés. »
2. Un clic sur le bouton « 2.4 Dégât des eaux » de la structure : le bouton porte `aria-current="true"`, et les Propriétés affichent « Groupe » et « 2.4 ».
3. Un clic sur le chevron « Contenu de 2 Sinistre » : il passe à `aria-expanded="false"`, et le bouton « 2.3 Circonstances » n'est plus dans la structure. Un second clic le fait revenir.
4. L'aperçu contient une liste déroulante nommée « Type de sinistre (obligatoire) », avec 6 options.

**Les concepts :**

- **Tester comme un utilisateur.** On cherche les éléments par leur rôle et leur nom accessible (`getByRole('button', { name: '2.4 Dégât des eaux' })`), pas par une classe CSS. Si le test ne trouve pas un élément, un lecteur d'écran non plus.
- **`within`.** `within(screen.getByRole('region', { name: 'Structure' }))` limite la recherche à un panneau.
- **`getBy` ou `queryBy`.** `getBy…` lève une erreur si l'élément est absent. Pour vérifier une absence, utilise `queryBy…` et attends `null`.
- **Le nom d'un bouton, c'est tout son texte.** La ligne d'un champ obligatoire s'appelle « 1.1.1 Nom Obligatoire ». Donne le nom complet, ou une expression régulière (`{ name: /Nom/ }`).
- **`userEvent`.** `const user = userEvent.setup()` puis `await user.click(…)` simule un vrai clic, avec ses événements intermédiaires.

C'est la zone « assistée » : demande à Claude Code de te proposer la liste des requêtes, puis écris les tests toi-même.

**Terminé quand :** les 4 tests passent.

### Tâche 17 : clôture du jalon

- Pousse, ouvre la pull request, fais-la relire, corrige jusqu'à « Prêt à fusionner ».
- Dans `docs/decisions.md`, passe à « validé » les décisions que tu sais expliquer (1, 9, 10 et 11). Pour les autres, pose-moi la question.
- Demande à Claude Code de te poser les questions d'entretien ci-dessous.

---

## 7. Ce que ce jalon prouve en entretien

- Tu sais modéliser un domaine en TypeScript : unions discriminées, état stocké à plat, domaine séparé de l'interface.
- Tu fais la différence entre une donnée stockée et une donnée calculée.
- Tu sais rendre une interface à partir d'un registre : c'est la question classique sur un form builder.
- Tu sais où placer un état, et pourquoi.

## 8. Questions d'entretien

1. Pourquoi la numérotation n'est-elle pas stockée ? Que se passerait-il si elle l'était ?
2. Comment ajoutes-tu un nouveau type de champ ? Combien de fichiers touches-tu ?
3. Pourquoi la structure est-elle une liste plate, alors que l'aperçu est un composant récursif ?
4. Pourquoi la sélection vit-elle dans `App`, et les éléments repliés dans `Structure` ?
5. Pourquoi le défilement de l'aperçu est-il dans un `useEffect`, et pas dans le `onClick` ?