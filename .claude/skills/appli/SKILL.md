---
name: appli
description: Ajouter ou modifier une appli du site MyBlackWhite.
argument-hint: "<nom> : <description, type android|windows|web, repo>"
---
Appliquer d'abord les règles du skill eco (SILENCE, CODE MIN, ÉCO).
Demande : $ARGUMENTS

1. Copier le format d'une entrée existante de window.APPS dans assets/apps.js (id, repo, nom, type, lang, a, a2, court, desc, demo).
2. Créer appli-<id>.html en copiant la page appli-*.html la plus proche (sed sur le nom/id).
3. Ajouter la page dans sitemap.xml.
4. Commit + push. Réponse : liste des fichiers touchés.
