# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Deux publics à égalité : le grand public qui arrive depuis YouTube et TikTok pour découvrir les applis, et des développeurs curieux du code et de la manière de créer des applis avec l'IA. Le site doit impressionner le premier sans décevoir le second.

## Product Purpose
Vitrine de MyBlackWhite, développeur indépendant : des applis Android, des logiciels Windows et des applis web, gratuits, faits avec l'IA. Réussite : le visiteur télécharge une appli et s'abonne (YouTube, TikTok, Discord).

## Positioning
Tout est gratuit, tout le code est visible (usage personnel uniquement) et consultable sans quitter le site (onglets GitHub intégrés), et tout est fait avec l'IA par une seule personne.

## Capabilities and Constraints
- Site statique sur GitHub Pages (HTML, CSS, JS sans build). Catalogue décrit dans `assets/apps.js` ; `node outils/seo.mjs` génère `appli-<id>.html`, les balises `<head>` (entre `<!--seo-->` et `<!--/seo-->`), le sitemap et robots.txt.
- Aperçu interactif d'Assistant IA dans `demo/`, conçu à part.
- Textes en français, tutoiement.

## Brand Commitments
- Nom MyBlackWhite, logo oiseau géométrique noir et blanc (`assets/logo.png`).
- Identité noir et blanc avec une seule couleur forte en accent (choix de l'utilisateur).
- Chaque appli garde ses deux couleurs propres (`a`, `a2` dans apps.js).

## Evidence on Hand
Captures réelles de Kalvessor (`assets/kalvessor/`), captures d'Assistant IA (`demo/`), vidéos YouTube (liste `VIDEOS`). Aucun témoignage, aucun chiffre de téléchargements : n'en inventer aucun.
