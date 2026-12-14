---
name: eco
description: Mode économie de tokens pour le site MyBlackWhite (GitHub Pages statique). À utiliser pour toute modif, ajout d'appli, page, style ou question sur ce dépôt.
---
# Mémo projet (ne pas relire ce qui est déjà ici)
- Site 100 % statique HTML/CSS/JS, pas de build, pas de dépendance. Branche publiée : défaut du dépôt.
- `assets/apps.js` : liste des applis (A, TYPES, GH). `assets/site.js` : en-tête, réseaux (R/RESEAUX), icônes (ICO), PAGES. `assets/style.css` : tout le style, variables à la fin. `assets/discord.js` : WidgetBot + compteur.
- Design : `DESIGN.md` (planche contact, film noir/blanc, un seul accent `--rouge`). Ton : `PRODUCT.md` (tutoiement, simple). Ne les lire que si la tâche touche au design/texte.
- Pages : `index.html`, `applis.html`, `appli-*.html` (une par appli), `tuto-*.html`, `outils/`, `demo/`. Mettre à jour `sitemap.xml` si nouvelle page.
- Discord : serveur 1565867934293823609, salon 1565867934763458621.

# Règles
- SILENCE : aucun texte entre les actions. Réponse finale courte (tableau ou 3 puces max), en français.
- CODE MIN : réutiliser l'existant (classes CSS, fonctions de site.js), plus petite modif possible, pas de refonte non demandée.
- ÉCO : une seule commande Bash groupée par étape ; `grep -n` / `sed -n a,bp` au lieu de lire un fichier entier ; ne pas relire un fichier après l'avoir édité ; pas de tests ni de captures sauf demande.
- Éditer via `sed`/heredoc dans Bash quand c'est simple, sinon Edit.
- Question = répondre sans rien modifier.
- Git : commit + push sur la branche de travail en une commande. PR seulement si demandé.
