# Maquettes

Copies des planches du canevas Claude Design « Trame, éditeur de formulaires », récupérées le 18/12/2026. La variante B a été retenue ; la variante A n'est pas incluse.

Ce sont des pages HTML statiques, avec les styles écrits en ligne. On y lit donc chaque taille, couleur et espacement. Les icônes sont des SVG en ligne (16 × 16, trait de 1,5), réutilisables telles quelles.

Hors du canevas, elles ne s'affichent pas parfaitement : il leur manque le script `support.js`. Pour l'aspect visuel, la référence reste le canevas sur claude.ai.

Dans l'application, ne recopie pas les styles en ligne : transforme-les en classes de CSS Modules, et les couleurs en variables de `src/styles/tokens.css`.

| Fichier | Contenu | Jalon |
|---|---|---|
| `VarianteB.dc.html` | Écran principal : barre, palette, structure, aperçu, propriétés | 0 et 1 |
| `Composants.dc.html` | Tous les composants dans tous leurs états | Tous |
| `Formulaire-Vide.dc.html` | Premier lancement, formulaire vide | 2 |
| `Champ-Selectionne.dc.html` | Propriétés d'un champ, identifiant en double | 2 |
| `Champ-Liste-Options.dc.html` | Liste déroulante, bloc Options | 2 |
| `Deplacement-4-Menu.dc.html` | Menu d'actions d'une ligne, dialogue « Déplacer vers… » (bonus) | 2 |
| `Historique-Annule.dc.html` | Historique après deux annulations | 2 |
| `Deplacement-1-Souris.dc.html` | Glisser à la souris | 3 |
| `Deplacement-2-Refus.dc.html` | Dépôt impossible | 3 |
| `Deplacement-3-Clavier.dc.html` | Déplacer au clavier | 3 |
| `Champ-Regle-Obligation.dc.html` | Zone de texte avec règle d'obligation | 4 |
| `Import-Remplacer.dc.html` | Importer un fichier valide | 5 |
| `Import-Erreurs.dc.html` | Fichiers refusés ou à corriger | 5 |
| `Import-Apres.dc.html` | Après l'import, règle en erreur | 5 |
| `Schema-JSON.dc.html` | Onglet « Schéma JSON » (bonus) | 5 |
| `Largeur-1024.dc.html` | 1024 px, aperçu replié | 6 |
| `Largeur-1024-Apercu.dc.html` | 1024 px, aperçu rouvert | 6 |
| `Largeur-1024-Echec.dc.html` | 1024 px, échec d'enregistrement | 6 |
| `Historique.dc.html` | Consultation d'une ancienne version (bonus) | — |

`canvas.json` décrit l'emplacement et le titre de chaque planche dans le canevas.
