# Trame, spécification pour le développement

> Copie exportée le 17/12/2026 du document Claude « Trame, spécification pour le développement ». Désormais, c'est cette version, dans le dépôt, qui fait foi.

Dec 17, 2026 · @Joachim

## Objet

Ce document rassemble les décisions de conception de Trame qui doivent passer dans le code. Les écrans de référence sont sur le canevas [Trame, éditeur de formulaires](https://claude.ai/artifact/Xu33c1UvS5whRrTj5SBN8G) : 20 planches réparties sur 7 pages. Le canevas fait foi pour l’apparence, ce document pour le comportement.

Le fichier `declaration-de-sinistre-habitation.json`, export complet du formulaire d’exemple, n’existe pas encore. Il sera produit au jalon 5 par la fonction d’export, à partir de `src/domain/example.ts`, et servira de jeu de test pour l’import, l’export et la validation.

Hors périmètre, selon le brief : connexion, page d’accueil, tableau de bord, liste de formulaires, galerie de modèles, partage, avatars, statistiques, éditeur de thème, mode sombre, assistant IA.

## Valeurs de base

Toutes les couleurs viennent du brief, sauf le survol du bouton principal (`#08503F`). Le violet et le bleu de focus sont réservés à un seul usage chacun.

| Variable CSS | Valeur | Usage |
| --- | --- | --- |
| `--trame-fond` | `#EDF1EF` | Fond de l’application, fond des cellules au survol |
| `--trame-surface` | `#FFFFFF` | Panneaux, feuille de l’aperçu, dialogues |
| `--trame-texte` | `#17211E` | Texte principal |
| `--trame-texte-2` | `#52605B` | Texte secondaire, numéros, icônes |
| `--trame-filet` | `#CBD3D0` | Filets de séparation, bordures désactivées |
| `--trame-bordure-champ` | `#75837E` | Bordures des champs, poignées, barres de défilement |
| `--trame-accent` | `#0B6B57` | Action principale, sélection, crochet de l’aperçu |
| `--trame-accent-survol` | `#08503F` | Survol du bouton principal |
| `--trame-selection` | `#DCEFE9` | Fond de ligne ou d’entrée sélectionnée |
| `--trame-regle` / `--trame-regle-fond` | `#6A3FA0` / `#EFE8F8` | Règles conditionnelles, et rien d’autre |
| `--trame-erreur` / `--trame-erreur-fond` | `#B3261E` / `#FCEBE9` | Erreurs |
| `--trame-focus` | `#1B4DD1` | Anneau de focus clavier, et rien d’autre |
| `--trame-voile` | `rgba(23, 33, 30, 0.4)` | Voile derrière un dialogue |
| `--trame-ombre` | `0 4px 12px rgba(23, 33, 30, 0.28)` | Menu, dialogue, élément déplacé |

Contrastes calculés : texte secondaire 6,6:1 sur blanc, 5,8:1 sur le fond et 5,5:1 sur la sélection. Bordure de champ 4,0:1 sur blanc et 3,3:1 sur la sélection. Violet sur son fond 6,2:1, blanc sur l’accent 6,5:1, rouge sur son fond 5,7:1, bleu de focus 6,9:1 sur blanc.

- **Typographie :** Public Sans 400, 600, 700 et 800 pour l’interface. JetBrains Mono 400 seulement pour les identifiants techniques, les noms de fichier et le JSON.
- **Tailles :** 13/20 px pour l’interface, 14/20 px pour les titres de panneau, les sections de la structure et les titres de dialogue, 16/24 px dans l’aperçu, 20/28 px pour les titres de section de l’aperçu.
- **Chiffres tabulaires** (`font-variant-numeric: tabular-nums`) pour les numéros, heures, dates et montants.
- **Dimensions récurrentes :** barre supérieure 56 px, en-tête de panneau 40 px, ligne de structure 36 px, bouton et champ du panneau Propriétés 32 px, champ de l’aperçu 40 px, icône 16 px dans une cible de 24 px au minimum. Tous les espacements sont des multiples de 4.
- **Rayons :** 2 px sur les contrôles, 4 px sur les menus et dialogues.
- **Focus :** `outline: 2px solid var(--trame-focus); outline-offset: 2px`. La sélection n’utilise jamais ce bleu : elle passe par un fond et des filets accent.

## Disposition

La variante B est retenue : trois colonnes de 560, 540 et 340 px sous une barre de 56 px, sur un écran de 1440 × 900.

- **Colonne de gauche, 560 px :** la palette (137 px, fixe) au-dessus de la structure, seule partie qui défile. La palette compte 2 conteneurs dans une colonne de 112 px et 8 champs en grille de 4 × 2.
- **Aperçu, 540 px :** une feuille blanche posée sur le fond, avec 24 px de marge de chaque côté.
- **Propriétés, 340 px :** remplacées par le panneau Historique quand il est ouvert.

| Largeur de fenêtre | Comportement |
| --- | --- |
| 1440 px et plus | Disposition complète |
| 1280 à 1439 px | L’aperçu reste ouvert et se réduit jusqu’à 380 px |
| Moins de 1280 px | Aperçu replié par défaut en bande de 40 px ; la structure prend la place (644 px à 1024) |
| Moins de 1280 px, aperçu rouvert | Propriétés repliées en bande de 40 px ; aperçu de 424 px à 1024 |
| Moins de 1120 px | Annuler, Rétablir et Historique réduits à leur icône, avec infobulle |
| Moins de 1370 px, enregistrement en échec | Message dans un bandeau de 32 px sur toute la largeur, sous la barre ; l’état d’enregistrement normal disparaît |

Quand un bouton de repli disparaît, le focus passe sur le bouton qui le remplace (par exemple « Replier » après avoir rouvert l’aperçu).

## Composants et états

La page Composants du canevas montre les six premiers composants dans tous leurs états. Les suivants n’existent que sur les écrans où ils ont été dessinés.

| Composant | États | Où le voir |
| --- | --- | --- |
| Ligne de structure | Repos, survol, focus, focus sur la poignée, sélectionnée, sélectionnée avec focus, soulevée, estompée à l’origine, destination d’un dépôt, avec règle, en erreur, section repliée, niveau 5, libellé tronqué | Composants |
| Élément de palette | Repos, survol, focus, en cours de glissement, désactivé | Composants, Historique |
| Champ du panneau Propriétés | Texte, nombre, liste, case à cocher, choix segmenté ; chacun au repos, en focus, en erreur | Composants |
| Champ de l’aperçu | Les 8 types, au repos, en focus, en erreur | Composants |
| Bouton | Principal, secondaire, icône seule ; repos, survol, focus, désactivé | Composants |
| État d’enregistrement | En cours, enregistré, modifié ailleurs, échec | Composants, 1024 px échec |
| Bloc repliable | Ouvert, replié avec résumé à droite | Liste déroulante, bloc Options |
| Liste d’options | Ligne normale, ligne en focus, option utilisée par une règle | Liste déroulante, bloc Options |
| Cadre de règle | Groupe (titre seul), champ (liste Effet), en erreur | Variante B, règle d’obligation, après l’import |
| Compteur d’erreurs | « 1 erreur » dans l’en-tête de Structure | Après l’import |
| Entrée d’historique | Normale, version actuelle, consultée, annulée | Historique |
| Dialogue | Confirmation, erreur, avertissement listant des problèmes | Import et export |
| Vue de code | Numéros de ligne, lignes surlignées, ligne en erreur | Onglet Schéma JSON, erreurs d’import |

Anatomie d’une ligne de structure, de gauche à droite : poignée (24 px, toujours visible), un guide de 20 px par niveau, chevron (24 px, conteneurs seulement), numéro, icône du type, libellé (tronqué, infobulle au-delà de 40 caractères), puis les marques alignées en colonnes (« Obligatoire » 68 px, « Règle » 46 px) et le menu (24 px). Les sections sont en 14/700, les groupes en 13/600, les champs en 13/400.

## Structure et déplacement

La numérotation (1, 1.1, 1.1.2) se calcule à partir de l’ordre et n’est jamais stockée. La racine n’accepte que des sections ; groupes et champs vont dans une section ou un groupe, sur 5 niveaux au plus.

- **Palette :** un clic ou Entrée ajoute l’élément après la sélection. Un champ ajouté sans section disponible crée une section.
- **Sélection et focus :** la sélection pilote les Propriétés et le crochet de l’aperçu ; le focus suit le clavier. Les deux coexistent sur des éléments différents.
- **Déplacer un élément ne change pas la sélection.**

### À la souris

- La ligne d’origine reste en place, sur fond gris et dans un cadre en tirets.
- Un élément flottant compact (icône et libellé, avec ombre) suit le pointeur.
- Le futur parent est encadré de 2 px accent. Un trait d’insertion de 2 px part de son chevron et s’aligne sur le niveau de destination.
- Une étiquette dit où l’élément arrivera : « Dans Identité, en 1.1.3 ». Le niveau suit la position horizontale du pointeur.
- Rien n’est renuméroté avant le dépôt.
- Dépôt impossible : pas de trait d’insertion, et un message rouge près de l’élément flottant, par exemple « Une section se place à la racine du formulaire ».

### Au clavier

1. Espace ou Entrée sur la poignée soulève la ligne (ombre et anneau de focus).
2. Flèches haut et bas pour déplacer, gauche et droite pour changer de niveau. La structure, l’aperçu et les Propriétés se mettent à jour à chaque pas.
3. Espace pour déposer, Échap pour tout remettre en place.

Une barre d’aide de 40 px rappelle ces touches en bas de la structure pendant le déplacement. Chaque pas est annoncé par une région `aria-live` : « Montant estimé des dommages, position 3 sur 6 dans Sinistre. »

### Sans glisser

| Action du menu | Raccourci |
| --- | --- |
| Monter | Alt+↑ |
| Descendre | Alt+↓ |
| Déplacer vers… | Alt+Maj+M |
| Dupliquer | Ctrl+D |
| Supprimer | Suppr |

Ctrl+D ajoute un favori dans le navigateur : bloquer ce comportement par défaut, seulement quand la structure a le focus. « Déplacer vers… » ouvre un dialogue avec deux listes, Destination et Position (par exemple « Après « Type de sinistre » »), et les boutons Annuler et Déplacer.

## Propriétés

Le panneau empile des blocs repliables, jamais des onglets. Un bloc replié garde son résumé à droite de son titre, par exemple le libellé pour Général. L’en-tête rappelle le type et le numéro de l’élément sélectionné.

| Élément | Blocs |
| --- | --- |
| Groupe | Général (libellé, identifiant, texte d’aide, colonnes 1 ou 2), Règles |
| Liste déroulante, boutons radio | Général, Options, Validation, Règles |
| Autres champs | Général, Validation, Règles |

| Type de champ | Réglages de validation |
| --- | --- |
| Texte, zone de texte | Obligatoire, longueur minimale, longueur maximale |
| Nombre | Obligatoire, valeur minimale, valeur maximale, nombre de décimales |
| Date | Obligatoire, date la plus ancienne, date la plus récente (dont « aujourd’hui ») |
| E-mail, liste déroulante, boutons radio, case à cocher | Obligatoire seulement |

### Identifiant technique

- Généré en camelCase à partir du libellé à la création, puis figé ; modifiable à la main. Affiché en JetBrains Mono.
- Unique dans tout le formulaire, sections et groupes compris.
- Un doublon met le champ et sa ligne de structure en erreur (« Déjà utilisé par 1.1.1 Nom »). Tant que l’erreur reste, l’export garde l’ancien identifiant.

### Options

- Chaque option a une poignée, un libellé, une valeur technique et une corbeille. Les en-têtes de colonne servent de libellés visibles.
- Une option utilisée par une règle porte le badge « Règle » et les numéros concernés : « Utilisée par 2.3 et 2.6 ».
- Une règle pointe vers un identifiant interne de l’option, jamais vers sa valeur technique : modifier une valeur met les règles à jour.
- Supprimer une option utilisée laisse la règle en place, en erreur : « Cette option n’existe plus ».

### Règles

- Une règle = un effet et une condition (champ, opérateur, valeur). Plusieurs règles par élément sont possibles.
- Effets d’un champ : « Afficher ce champ si », « Rendre ce champ obligatoire si », choisis dans la liste Effet en tête du cadre violet. Un groupe n’a qu’un effet, « Afficher ce groupe si », donc pas de liste.
- Opérateurs : « est égal à » et « est parmi » (plusieurs valeurs cochées).
- Une règle d’obligation laisse la case « Obligatoire » décochée et ajoute dessous « Règle · Obligatoire si le type de sinistre est Vol ». Cocher la case en plus est une erreur.
- Une règle qui pointe vers un champ ou une option absente est en erreur : « Champ introuvable », Opérateur et Valeur désactivés jusqu’au choix d’un champ. Elle est ignorée dans l’aperçu, donc l’élément reste affiché.
- Le compteur « 1 erreur » dans l’en-tête de Structure mène à la première erreur.

## Aperçu et format d’export

L’export est un seul fichier : du JSON Schema 2020-12 standard pour les données, plus un mot-clé `x-trame` pour tout ce qui est propre à l’éditeur. L’onglet « Schéma JSON » affiche exactement ce fichier.

### Aperçu

- **Formulaire :** lecture seule, texte en 16 px sur une feuille blanche. Les numéros sont ceux de la structure. Un élément masqué par une règle laisse un trou dans la numérotation, comme sur un formulaire papier. L’élément sélectionné est marqué par un crochet vert dans la marge, et la vue défile jusqu’à lui.
- **Schéma JSON :** le fichier en JetBrains Mono 13/20, avec numéros de ligne. La vue défile jusqu’au nœud de l’élément sélectionné, surligné avec le même crochet. Un bouton « Copier » ; le nom du fichier vient du titre, sans accents et en minuscules séparées par des tirets.

### Contenu du fichier

| Clé | Contenu | Lue à l’import |
| --- | --- | --- |
| `properties` | Une clé par champ, à plat, sans niveau par section : `type`, `title`, `description` (texte d’aide), `format` (`email`, `date`), `oneOf` avec `const` et `title` pour les options, bornes de valeur et de longueur | Oui |
| `required` | Les obligations sans condition | Non, régénérée |
| `allOf` | Un `if` / `then` par obligation conditionnelle : règle d’obligation, ou champ obligatoire sous une règle d’affichage | Non, régénérée |
| `x-trame` | `version`, puis `structure` : l’arbre des sections, groupes et champs avec type, identifiant, libellé des conteneurs, colonnes, unité, `obligatoire` et `regles` | Oui |

Une règle dans `x-trame` :

```json
{ "effet": "rendreObligatoire", "champ": "typeDeSinistre", "operateur": "estEgalA", "valeur": "vol" }
```

Avec « est parmi » : `"operateur": "estParmi", "valeurs": ["vol", "incendie"]`, traduit par un `enum` dans le `if`.

### Points d’implémentation

- Sérialiser avec `JSON.stringify(schema, null, 2)` pour que l’onglet et le fichier soient identiques ligne pour ligne.
- Chaque `if` porte aussi `"required"` sur le champ de la condition. Sans cela, il est vrai quand le champ est absent.
- En 2020-12, `format` n’est qu’une indication par défaut : activer sa vérification dans le validateur (ajv-formats côté Angular).
- Les dates sont exportées en ISO (`2026-12-03`) et affichées en `03/12/2026`.
- Le schéma tolère les valeurs d’un champ masqué. C’est le formulaire qui les retire à l’envoi.
- Au jalon 5, le fichier d’exemple exporté doit passer un validateur JSON Schema 2020-12. La réponse saisie dans l’aperçu est acceptée. Huit cas invalides sont refusés : vol sans circonstances, vol sans dépôt de plainte, dégât des eaux sans origine, tiers sans nom, nom de plus de 80 caractères, type inconnu, montant négatif, date au format `03/12/2026`.

## Import

Un fichier est soit refusé sans rien changer, soit importé après confirmation, éventuellement avec des problèmes à corriger ensuite. « Importer » ouvre le sélecteur de fichiers du système ; les contrôles s’enchaînent dans l’ordre du schéma ci-dessous.

*Diagram: Un fichier n’est importé qu’après confirmation (contrôles de l'import · 3 refus, 1 confirmation)*

Seule la confirmation modifie le formulaire ; à chaque refus, le formulaire en cours reste intact.

| Cas | Dialogue | Boutons |
| --- | --- | --- |
| Fichier valide | « Remplacer le formulaire actuel ? », avec le nom du fichier, son titre et ses effectifs (3 sections, 3 groupes, 14 champs, 4 règles). Le formulaire en cours reste dans l’Historique | Annuler (focus initial), Remplacer |
| JSON illisible | « Impossible d’importer ce fichier », avec ligne, colonne et extrait de 3 lignes. Sans position fournie par le navigateur, pas d’extrait | Fermer, Choisir un autre fichier |
| Pas de `x-trame` | « Ce fichier ne vient pas de Trame » | Fermer, Choisir un autre fichier |
| Version plus récente | Même dialogue : « Ce fichier a été créé par une version plus récente de Trame. » (non dessiné) | Fermer, Choisir un autre fichier |
| Type d’élément inconnu | Refus, même forme (non dessiné) | Fermer, Choisir un autre fichier |
| Règle cassée, identifiant en double | Dialogue de remplacement, plus la liste des problèmes à corriger après l’import | Annuler, Remplacer |

Tous les refus précisent « Le formulaire en cours n’a pas changé. » Le remplacement crée une seule entrée d’historique. Le glisser-déposer d’un fichier sur la fenêtre n’est pas dessiné ; il réutiliserait les mêmes dialogues.

## Historique et enregistrement

Chaque modification crée une version complète du formulaire dans IndexedDB, et aucune action de l’Historique ne supprime de version.

### Enregistrement

- Automatique, dans le navigateur. Quatre états : « Enregistrement… », « Enregistré dans ce navigateur », « Mis à jour depuis un autre onglet », « Échec de l’enregistrement. Exportez le formulaire pour ne rien perdre. »
- Une entrée par modification, pas par frappe : un champ de saisie crée son entrée quand on le quitte, ou après une seconde sans frappe.
- 500 entrées au plus ; au-delà, la plus ancienne est supprimée. Un formulaire comme l’exemple pèse une dizaine de Ko, soit environ 5 Mo au total.

### Panneau Historique

- Il remplace Propriétés ; le bouton « Historique » reste enfoncé (`aria-pressed`) tant qu’il est ouvert.
- Entrées groupées par jour, les plus récentes en haut : heure, action, élément touché. Le numéro et le libellé sont figés au moment de l’action.
- Cliquer une entrée, ou la choisir aux flèches, ouvre la consultation : la structure et l’aperçu montrent cette version, en lecture seule, avec l’élément concerné sélectionné.
- Pendant la consultation, la palette, Annuler, Rétablir, Importer et Exporter sont désactivés. Un bandeau propose « Revenir à la version actuelle » et « Restaurer cette version ».
- Restaurer ajoute une entrée en tête, « Restauré la version de 20:02 ».

### Annuler et Rétablir

- Annuler fait descendre la marque « Version actuelle » d’une entrée. L’entrée annulée reste visible au-dessus, barrée et grisée, avec « Annulé, Rétablir le réapplique ».
- Rétablir la réapplique. La prochaine modification efface les entrées annulées.
- Après une annulation, l’élément touché est sélectionné et le focus reste sur Annuler.

## Premier lancement

Le formulaire s’appelle « Formulaire sans titre » et toute la zone de structure sert de cible de dépôt.

- **Barre supérieure :** Annuler, Rétablir et Exporter désactivés ; pas d’état d’enregistrement avant la première modification.
- **Structure :** cadre en tirets avec « Le formulaire est vide », une phrase d’aide et deux boutons, « Ajouter une section » et « Ouvrir l’exemple ».
- **Ouvrir l’exemple :** charge la déclaration de sinistre et crée une entrée d’historique. C’est un ajout au brief, à retirer si besoin.
- **Aperçu :** le titre du formulaire et une phrase qui explique ce qui va apparaître.
- **Propriétés :** « Sélectionnez un élément de la structure pour régler ses propriétés. »

## Points ouverts

Ces points n’ont pas été tranchés ni dessinés.

- [ ] Propriétés d’une section sélectionnée : Général seul, ou aussi des règles d’affichage ?
- [ ] Modification dans deux onglets : lequel gagne quand « Mis à jour depuis un autre onglet » s’affiche ?
- [ ] Opérateurs pour les nombres et les dates (supérieur à, avant le…) : prévus ou non ?
- [ ] Conditions combinées par ET entre plusieurs champs : « est parmi » ne couvre que le OU sur un même champ.
- [ ] Panneau Historique vide, avant toute modification.
- [ ] Dialogues « version plus récente » et « type inconnu », et glisser-déposer d’un fichier.
- [ ] Options d’exemple de « Type de sinistre » : Incendie, Bris de glace et Autre ont été inventées ; remplacer par la vraie liste.
- [ ] Page Composants : y ajouter les composants dessinés après elle (bloc replié, liste d’options, cadre de règle, entrée d’historique, dialogue, vue de code).