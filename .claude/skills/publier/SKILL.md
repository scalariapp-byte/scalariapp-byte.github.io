---
name: publier
description: Mettre en ligne les modifs (pull request vers la branche principale).
argument-hint: ""
---
Appliquer d'abord les règles du skill eco (SILENCE, CODE MIN, ÉCO).
Demande : $ARGUMENTS

1. Vérifier git status, commit + push si besoin.
2. Si une PR ouverte existe pour la branche : donner son lien. Sinon en créer une via gh api (titre et résumé courts en français).
3. Ne jamais fusionner soi-même : donner le lien pour que l'utilisateur appuie sur Merge.
