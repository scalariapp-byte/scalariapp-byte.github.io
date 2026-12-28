<div align="center">

<img src="assets/logo-180.png" width="96" alt="Logo MyBlackWhite">

# MyBlackWhite

**Des applis Android, des logiciels Windows et des applis web gratuits, faits avec l'IA.**

[Voir le site](https://scalariapp-byte.github.io/) · [Applis](https://scalariapp-byte.github.io/applis.html) · [Tutos](https://scalariapp-byte.github.io/tutos.html) · [Skills Claude](https://scalariapp-byte.github.io/skills.html)

</div>

Ce dépôt contient le site. Les projets sont ici :

| Projet | Contenu |
|---|---|
| [mes-applis](https://github.com/scalariapp-byte/mes-applis) | Lecture, photos, widget et Stream Deck |
| [logiciels-windows](https://github.com/scalariapp-byte/logiciels-windows) | Assistant IA et kits de commandes pour Claude Code |
| [Mes fichiers](https://github.com/scalariapp-byte/Gestionnaire-de-fichiers-android) | Gestionnaire de fichiers Android |
| [Livre](https://github.com/scalariapp-byte/Livre.com) | Bibliothèque et suivi de lecture |
| [Écrin](https://github.com/scalariapp-byte/Youfree) | YouTube sans pub et musique |
| [Redless](https://github.com/scalariapp-byte/RedLess-) | Jeu de rythme |
| [Qbit Pilote](qbit-pilote) | Appli web, hébergée dans ce dépôt |

## Organisation

Site statique : HTML, CSS et JavaScript, sans compilation.

| Chemin | Rôle |
|---|---|
| `assets/apps.js` | Le catalogue : c'est ici qu'on ajoute ou modifie une appli |
| `appli-<id>.html` | Une page par appli, générée automatiquement |
| `tuto-*.html` | Les tutos |
| `demo/` | Aperçu d'Assistant IA avec des données d'exemple |
| `qbit-pilote/` | L'appli Qbit Pilote |
| `outils/` | Scripts de génération et statistiques Discord |
| `DESIGN.md`, `PRODUCT.md` | Règles de style et de contenu |

## Modifier le site

1. Modifie `assets/apps.js` ou la page voulue.
2. Si tu as touché au catalogue, lance :

   ```bash
   node outils/seo.mjs
   ```

   Le script régénère les pages d'applis, les balises de référencement, `sitemap.xml` et `robots.txt`.
3. Ouvre une pull request. Une fois fusionnée, GitHub Pages met le site à jour.

## Licence

Usage personnel gratuit, redistribution et usage commercial interdits sans autorisation : voir [LICENSE](LICENSE).
