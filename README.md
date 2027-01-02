<p align="center">
<img src="assets/logo-180.png" width="96" alt="Logo de MyBlackWhite">
</p>

<h1 align="center">MyBlackWhite</h1>

<p align="center">Des applis Android, des logiciels Windows et des applis web gratuits, faits avec l'IA.</p>

<p align="center">
<a href="https://scalariapp-byte.github.io/"><img src="docs/readme/bouton-site.svg" width="440" alt="Voir le site"></a>
</p>

<p align="center">
<a href="https://discord.gg/JAg7dEp3c"><img src="docs/readme/bouton-discord.svg" width="440" alt="Rejoindre le Discord"></a>
</p>

<br>

<p align="center">
<img src="docs/readme/accueil.webp" width="820" alt="Le site MyBlackWhite sur ordinateur et sur téléphone">
</p>

<h3 align="center">Le site</h3>

<p align="center">Les <a href="https://scalariapp-byte.github.io/applis.html">applis</a>, les <a href="https://scalariapp-byte.github.io/tutos.html">tutos</a> et les <a href="https://scalariapp-byte.github.io/skills.html">skills Claude</a>. Ce dépôt contient son code.</p>

<br>

<p align="center">
<img src="docs/readme/qbit-pilote.webp" width="820" alt="Le joystick de Qbit Pilote">
</p>

<h3 align="center"><a href="qbit-pilote">Qbit Pilote</a></h3>

<p align="center">Une appli web pour piloter un robot Qbit en Bluetooth, hébergée dans ce dépôt. À ouvrir dans Chrome sur Android.</p>

<p align="center">
<a href="https://scalariapp-byte.github.io/qbit-pilote/"><img src="docs/readme/bouton-qbit.svg" width="440" alt="Ouvrir Qbit Pilote"></a>
</p>

## Les projets

- **[mes-applis](https://github.com/scalariapp-byte/mes-applis)** : Lecture, photos, widget et Stream Deck
- **[logiciels-windows](https://github.com/scalariapp-byte/logiciels-windows)** : Assistant IA et kits de commandes pour Claude Code
- **[Mes fichiers](https://github.com/scalariapp-byte/Gestionnaire-de-fichiers-android)** : Gestionnaire de fichiers Android
- **[Livre](https://github.com/scalariapp-byte/Livre.com)** : Bibliothèque et suivi de lecture
- **[Youfree](https://github.com/scalariapp-byte/Youfree)** : YouTube sans pub et musique
- **[Redless](https://github.com/scalariapp-byte/RedLess-)** : Jeu de rythme

## En savoir plus

<details>
<summary><b>Organisation du dépôt</b></summary>
<br>

Site statique : HTML, CSS et JavaScript, sans compilation.

- **`assets/apps.js`** : Le catalogue : c'est ici qu'on ajoute ou modifie une appli
- **`appli-<id>.html`** : Une page par appli, générée automatiquement
- **`tuto-*.html`** : Les tutos
- **`demo/`** : Aperçu d'Assistant IA avec des données d'exemple
- **`limpide/`** : Simulation du bureau Limpide, toujours en paysage, avec plein écran (`simu.js`, `simu.css`, thèmes et icônes dans `donnees.js`)
- **`qbit-pilote/`** : L'appli Qbit Pilote
- **`outils/`** : Scripts de génération et statistiques Discord
- **`DESIGN.md`, `PRODUCT.md`** : Règles de style et de contenu

</details>

<details>
<summary><b>Modifier le site</b></summary>
<br>

1. Modifie `assets/apps.js` ou la page voulue.
2. Si tu as touché au catalogue, lance :

   ```bash
   node outils/seo.mjs
   ```

   Le script régénère les pages d'applis, les balises de référencement, `sitemap.xml` et `robots.txt`.
3. Ouvre une pull request. Une fois fusionnée, GitHub Pages met le site à jour.

</details>

## Licence

Usage personnel gratuit, redistribution et usage commercial interdits sans autorisation : voir [LICENSE](LICENSE).

---

<p align="center">
Fait par <b>MyBlackWhite</b> · <a href="https://scalariapp-byte.github.io/">Site</a> · <a href="https://scalariapp-byte.github.io/applis.html">Toutes les applis</a>
</p>
