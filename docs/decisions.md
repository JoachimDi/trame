# Décisions

Chaque décision tient en quelques lignes : ce qu'on a choisi, pourquoi, ce qu'on a écarté. Ce fichier sert surtout en entretien, pour répondre à « pourquoi as-tu fait comme ça ? ».

Statut : **proposé** (par le mentor, à valider), **validé** (je l'ai compris et accepté), **revu** (changé après coup, avec la raison).

## 1. Le formulaire est stocké à plat

Statut : proposé. Jalon 1.

- **Choix :** une table des éléments indexée par identifiant, et pour chaque conteneur la liste ordonnée des identifiants de ses enfants.
- **Pourquoi :** presque toutes les actions visent un élément précis (renommer, régler, supprimer, déplacer). On le retrouve directement par son identifiant, sans parcourir l'arbre. Déplacer revient à retirer un identifiant d'une liste et à l'insérer dans une autre.
- **Écarté :** l'arbre imbriqué (chaque élément contient ses enfants). Plus naturel à lire, mais chaque modification oblige à recopier tout le chemin depuis la racine.
- **Conséquence :** l'affichage reconstruit l'arbre depuis la racine. La numérotation (1.1.2) se calcule à ce moment et n'est jamais stockée.

## 2. Gestion d'état : `useReducer` et Context, puis store externe

Statut : proposé. Jalons 2 et 5.

- **Choix :** au jalon 2, `useReducer` et un Context, les outils fournis par React. Au jalon 5, le même reducer passe dans un petit store écrit à la main, lu avec `useSyncExternalStore`.
- **Pourquoi :** on commence par le plus simple. La synchro entre onglets se prête mieux à un store qui vit hors de React : IndexedDB et BroadcastChannel s'y abonnent directement. Le reducer étant une fonction pure, seul son contenant change. On compare les deux versions au Profiler : c'est la comparaison demandée, avec de vraies mesures.
- **Écarté :** Redux, Zustand et les autres bibliothèques d'état. Elles cacheraient justement ce qu'on veut montrer.

## 3. Annuler et rétablir par instantanés

Statut : proposé. Jalon 2.

- **Choix :** on garde la liste des états précédents et suivants. Annuler, c'est revenir à l'état précédent. Chaque entrée porte un libellé (« Déplacer « Montant estimé des dommages » ») pour l'infobulle et le panneau Historique.
- **Pourquoi :** comme l'état n'est jamais modifié sur place, deux versions successives partagent tout ce qui n'a pas changé. Garder 100 versions coûte peu.
- **Écarté :** les commandes inverses (chaque action sait se défaire). Plus de code, plus de risques d'erreur, aucun gain ici.
- **Bonus :** les 500 versions enregistrées, consultables et restaurables de la spec.

## 4. CSS Modules

Statut : proposé. Jalon 0.

- **Choix :** un fichier `.module.css` par composant, et les couleurs et tailles de la spec en variables CSS globales dans `styles/tokens.css`.
- **Pourquoi :** intégré à Vite, rien à installer. Les classes sont locales au composant.
- **Écarté :** Tailwind et CSS-in-JS : une dépendance de plus, sans rien apporter au sujet du projet.

## 5. Code en anglais, interface en français

Statut : proposé. Jalon 0.

- **Pourquoi :** c'est l'usage dans les équipes. Les textes de l'interface suivent la spec. Le glossaire de `CLAUDE.md` fait le lien.

## 6. Démo sur GitHub Pages

Statut : proposé. Jalon 0.

- **Choix :** déploiement par GitHub Actions à chaque push sur `main`.
- **Pourquoi :** le code et la CI sont déjà sur GitHub : un compte de moins. Il faut seulement régler `base` dans la configuration de Vite.

## 7. React Compiler activé au jalon 3, après mesure

Statut : proposé. Jalon 3.

- **Choix :** désactivé jusqu'à la fin du jalon 3. On mesure alors au Profiler deux scénarios (saisir un libellé, glisser un élément dans un grand formulaire), puis on active le compilateur et on mesure à nouveau.
- **Pourquoi :** sans le compilateur, on voit les re-renders que provoque la structure de l'état, et on apprend à les corriger. Les mesures avant et après iront dans le README.

## 8. Bibliothèque de drag & drop

Statut : à proposer au jalon 3.

- **Options :** `@dnd-kit/react` (versions 0.x, publiées régulièrement) ou `@dnd-kit/core` (stable, mais plus rien de publié depuis décembre 2024).
