# MyBlackWhite

Site de MyBlackWhite : https://scalariapp-byte.github.io/

- Accueil, catalogue des applis avec un aperçu pour chacune, page Kalvessor, vidéos.
- Chaque fiche d'appli affiche le projet GitHub (présentation, fichiers, versions, historique).
- Aperçu d'Assistant IA avec des données d'exemple dans `demo/`.

## SEO

Après chaque modification de `assets/apps.js`, lancer `node outils/seo.mjs`. Le script régénère une page par appli (`appli-<id>.html`), les balises `<head>` (description, canonique, Open Graph, JSON-LD), `sitemap.xml` et `robots.txt`.
