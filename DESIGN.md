# Design : planche contact

Le site est la planche contact d'un photographe. Chaque appli est un cliché noir et blanc sur une bande de film perforée. Le crayon gras rouge entoure et annote ce qui vaut le coup. Au survol, un cliché « se développe » et retrouve sa couleur.

## Couleurs (`assets/style.css`, à la fin)
- Film : `--fond #0b0b0a`. Papier baryté : `--papier #ecebe7`. Encre : `--encre #121211`.
- Une seule couleur : le crayon gras, `--rouge #e0262b`. Sur papier, en texte, utiliser `--rouge2 #b81c20` (contraste).
- La couleur propre d'une appli n'apparaît que dans l'agrandissement (`.vitrine`) ou au survol d'un cliché.

## Typographie (auto-hébergée dans `assets/fonts/`)
- Titres : Archivo, chasse 62 %, graisse 900, en capitales.
- Marquages de bord (numéros, types, navigation) : Archivo, chasse 75 %, capitales espacées.
- Texte courant : Archivo 100 %.
- Annotations : Permanent Marker, en rouge, jamais pour un texte à lire.

## Éléments
- Perforations : `var(--perfo)` en bordure haute de chaque bande, carte, vidéo et de l'en-tête.
- Marques au crayon : `var(--cercle)` (cercle), `var(--trait)` (soulignement), le tracé SVG animé du titre d'accueil.
- Les cartes deviennent des clichés numérotés (`01A ▸ MBW 400 NOIR`, compteur CSS), en gris tant qu'on ne les survole pas.
- Boutons : étiquettes rectangulaires (rayon 3 px). Le bouton principal est rouge plein.
- Mouvement : un seul moment, le tracé du crayon au chargement, plus la bande qui défile lentement (arrêtée avec `prefers-reduced-motion`).
