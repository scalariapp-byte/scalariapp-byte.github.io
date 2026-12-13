/* Les applis du site : textes et maquettes d'écran (dessinées en HTML, pas de vraies captures). */
const GH = 'scalariapp-byte';
const st = '<div class="m-st"></div>';
const nav = (noms, on = 0) => '<div class="m-nav">' + noms.map((n, i) => `<span${i === on ? ' class="on"' : ''}>${n}</span>`).join('') + '</div>';
const it = (lettre, coul, titre, sous) => `<div class="m-it"><i style="background:${coul}">${lettre}</i><div><b>${titre}</b><small>${sous}</small></div></div>`;
const couv = (c1, c2, t) => `<div style="aspect-ratio:2/3;border-radius:8px;background:linear-gradient(160deg,${c1},${c2});display:flex;align-items:flex-end;padding:6px;font-size:9px;font-weight:800;line-height:1.1;color:#fff;box-shadow:0 6px 14px #0006">${t}</div>`;

window.APPS = [
{
  id: 'assistant-ia', repo: 'assistant-ia', nom: 'Assistant IA', type: 'windows', lang: 'Python', a: '#a78bfa', a2: '#f472b6',
  court: "Le tableau de bord de tes projets avec Claude Code et des IA locales.",
  desc: "Assistant IA réunit tes projets, ton journal, Claude Code, une équipe d'IA qui tournent sur ton PC, GitHub et ton téléphone Android, dans une seule fenêtre.",
  points: ["Projets avec journal : réalisations, problèmes et conversations", "Claude Code en direct, sans terminal", "Équipe d'IA locales qui travaillent ensemble (Ollama)", "Connexion GitHub en un clic", "Pilote ton téléphone Android branché en USB"],
  demo: 'demo/', telecharger: true, forme: 'fen',
  ecran: '<img src="demo/apercu.png" alt="Aperçu d\'Assistant IA">'
},
{
  id: 'kalvessor', nom: 'Kalvessor', type: 'android', lang: 'Kotlin', a: '#f97316', a2: '#fb923c', page: 'kalvessor.html',
  court: "Ta famille ou ton équipe dans une seule appli privée : discussions, carte, agenda et notes.",
  desc: "Kalvessor (Cercle) est une appli privée pour un petit groupe : on discute, on voit où sont les autres, on partage un agenda et des notes. Tout reste sur ton propre serveur.",
  points: ["Discussions, sondages, photos et documents", "Carte des membres du cercle", "Agenda et listes de courses partagés", "Sur ton propre serveur ou un Firebase gratuit"],
  forme: 'tel', ecran: '<img class="cap" src="assets/kalvessor/discussion.webp" alt="Discussion dans Kalvessor">'
},
{
  id: 'youfree', repo: 'Youfree', nom: 'Youfree', type: 'android', lang: 'TypeScript', a: '#ef4444', a2: '#f97316', telecharger: true,
  court: "Regarde YouTube sans pub, sans compte et sans serveur intermédiaire.",
  desc: "Youfree lit les vidéos directement depuis le téléphone : pas de publicité, pas de compte, rien qui passe par un serveur au milieu.",
  points: ["Lecteur sans pub avec choix de la qualité", "Shorts en défilement vertical", "Abonnements, historique avec reprise, « Plus tard »", "Recherche avec filtres (date, durée, popularité)"],
  forme: 'tel', ecran: st + `<div class="m-top" style="color:#ef4444">▶ <span style="color:#fff">Youfree</span></div>
  <div style="padding:0 14px 8px"><span class="m-chip on">Tout</span><span class="m-chip">Musique</span><span class="m-chip">Sciences</span><span class="m-chip">Cuisine</span></div>
  <div class="m-pad">` + [['#7c3aed', '#ec4899', 'Construire une cabane en bois', 'Atelier Martin · 12 min'], ['#0ea5e9', '#22c55e', 'Les volcans expliqués simplement', 'Planète Curieuse · 18 min'], ['#f59e0b', '#ef4444', 'Pâtes fraîches en 10 minutes', 'Chez Lola · 9 min']].map(v => `<div><div style="aspect-ratio:16/9;border-radius:12px;background:linear-gradient(135deg,${v[0]},${v[1]});position:relative"><span style="position:absolute;right:7px;bottom:7px;background:#000c;font-size:10px;padding:1px 5px;border-radius:4px">${v[3].split('· ')[1]}</span></div><b style="display:block;margin-top:7px;font-size:13px">${v[2]}</b><small style="color:#a1a1aa;font-size:11px">${v[3].split(' ·')[0]} · aucune pub</small></div>`).join('') + `</div>` + nav(['Accueil', 'Shorts', 'Abonnements', 'Plus tard'])
},
{
  id: 'stream-deck', repo: 'stream_deck', nom: 'Stream Deck', type: 'android', lang: 'Kotlin', a: '#22c55e', a2: '#06b6d4', telecharger: true,
  court: "Transforme un vieux téléphone en Stream Deck pour ton PC Windows.",
  desc: "Branche un vieux téléphone Android en USB : il devient un panneau de boutons pour lancer tes jeux et applis, envoyer des raccourcis et suivre les performances du PC.",
  points: ["Boutons pour lancer jeux, applis et raccourcis clavier", "Pages de boutons rangées par catégorie", "Processeur, carte graphique et mémoire en direct", "Relié en USB, sans Wi-Fi"],
  forme: 'tel', ecran: st + `<div class="m-top">Mon PC<small style="margin-left:auto;color:#22c55e">● relié en USB</small></div>
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;padding:0 14px 12px">` + [['CPU', 38], ['GPU', 71], ['RAM', 52]].map(g => `<div style="background:#ffffff0b;border-radius:12px;padding:8px;text-align:center"><small style="color:#a1a1aa;font-size:10px">${g[0]}</small><b style="display:block;font-size:17px">${g[1]} %</b><div class="m-barre"><i style="width:${g[1]}%"></i></div></div>`).join('') + `</div>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:0 14px;flex:1">` + [['Jeu', '#7c3aed'], ['Musique', '#22c55e'], ['Micro', '#ef4444'], ['Capture', '#0ea5e9'], ['Navig.', '#f59e0b'], ['Copier', '#64748b'], ['Coller', '#64748b'], ['Discord', '#6366f1'], ['Veille', '#334155'], ['Volume +', '#0891b2'], ['Volume −', '#0891b2'], ['Bureau', '#a855f7']].map(b => `<div style="aspect-ratio:1;border-radius:16px;background:linear-gradient(160deg,${b[1]},#0008);display:flex;align-items:flex-end;justify-content:center;padding:7px;font-size:10.5px;font-weight:700;box-shadow:inset 0 1px #ffffff30">${b[0]}</div>`).join('') + `</div>` + nav(['Jeux', 'Applis', 'Raccourcis', 'PC'], 0)
},
{
  id: 'galerie', repo: 'Galerie', nom: 'Galerie', type: 'android', lang: 'Kotlin', a: '#0ea5e9', a2: '#6366f1', telecharger: true,
  court: "Une galerie photo rapide et complète, avec un vrai éditeur.",
  desc: "Galerie range tes photos par jour, retrouve-les par album, date ou type, et les retouche avec des filtres et des courbes.",
  points: ["Chronologie par jour, de 2 à 8 colonnes", "Albums automatiques : favoris, captures, doublons…", "Éditeur avec filtres et courbes", "Carte des photos et capture d'image depuis une vidéo"],
  forme: 'tel', ecran: st + `<div class="m-top">Photos<small style="margin-left:auto">⌕</small></div><div style="padding:0 14px;flex:1;overflow:hidden">` + ['Aujourd\'hui', 'Hier'].map((j, k) => `<b style="display:block;margin:4px 0 7px;font-size:13px">${j}</b><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:3px;margin-bottom:12px">` + Array.from({ length: k ? 9 : 6 }, (_, i) => { const h = (i * 47 + k * 120) % 360; return `<div style="aspect-ratio:1;border-radius:${i === 0 && !k ? '12px 4px 4px 4px' : '4px'};background:linear-gradient(${i * 40}deg,hsl(${h} 70% 55%),hsl(${(h + 60) % 360} 70% 30%))"></div>`; }).join('') + `</div>`).join('') + `</div>` + nav(['Photos', 'Albums', 'Carte', 'Outils'])
},
{
  id: 'fichiers', repo: 'Gestionnaire-de-fichiers-android', nom: 'Fichiers', type: 'android', lang: 'Kotlin', a: '#f59e0b', a2: '#eab308', telecharger: true,
  court: "Un gestionnaire de fichiers simple, où tes fichiers ne quittent pas le téléphone.",
  desc: "Fichiers montre ce qui prend de la place, range tes dossiers et retrouve n'importe quel fichier. Rien n'est envoyé sur Internet.",
  points: ["Espace de stockage expliqué simplement", "Dossiers, recherche et tri", "Copier, déplacer, renommer, compresser", "Material 3, clair ou sombre"],
  forme: 'tel', ecran: st + `<div class="m-top">Fichiers</div><div class="m-pad"><div style="background:#ffffff0b;border-radius:16px;padding:14px"><small style="color:#a1a1aa">Stockage interne</small><b style="display:block;font-size:20px;margin:2px 0 8px">74,2 Go <span style="font-size:12px;color:#a1a1aa;font-weight:500">sur 128 Go</span></b><div style="display:flex;height:9px;border-radius:9px;overflow:hidden;gap:2px"><i style="flex:30;background:#f59e0b"></i><i style="flex:18;background:#0ea5e9"></i><i style="flex:9;background:#a855f7"></i><i style="flex:17;background:#64748b"></i><i style="flex:54;background:#ffffff14"></i></div></div>` +
    it('↓', '#0ea5e9', 'Téléchargements', '128 éléments · 3,4 Go') + it('▦', '#f59e0b', 'Images', '2 361 éléments · 18 Go') + it('≡', '#22c55e', 'Documents', '84 éléments · 640 Mo') + it('♪', '#a855f7', 'Musique', '412 éléments · 2,1 Go') + it('▶', '#ef4444', 'Vidéos', '96 éléments · 22 Go') + `</div><div class="m-fab">+</div>` + nav(['Accueil', 'Récents', 'Favoris', 'Nettoyer'])
},
{
  id: 'bimoji', repo: 'Bimoji-comme-snap', nom: 'Bimoji', type: 'android', lang: 'JavaScript', a: '#facc15', a2: '#f97316',
  court: "Tes stickers proposés pendant que tu tapes, dans toutes tes applis de chat.",
  desc: "Écris « mdr » ou « bonne nuit » : Bimoji te propose le bon sticker avec ton avatar. Il marche dans toutes les applis de discussion, sans Internet.",
  points: ["Stickers proposés selon ce que tu écris", "Avatar à ta ressemblance, recolorable", "Marche avec ton clavier habituel", "Aucune permission : pas d'Internet, pas de localisation"],
  forme: 'tel', ecran: st + `<div class="m-top"><i style="width:32px;height:32px;border-radius:50%;background:#8b5cf6;display:grid;place-items:center;font-style:normal;font-size:13px">L</i><div>Léa<small>en ligne</small></div></div>
  <div class="m-pad" style="justify-content:flex-end;padding-bottom:10px"><p style="margin:0;align-self:flex-start;background:#ffffff14;padding:8px 12px;border-radius:14px 14px 14px 4px">tu viens manger ce soir ?</p><p style="margin:0;align-self:flex-end;background:#facc15;color:#000;padding:8px 12px;border-radius:14px 14px 4px 14px">oui jai faim mdr</p></div>
  <div style="margin:0 12px 10px;padding:9px 12px;border-radius:20px;background:#ffffff12">jai faim mdr<span style="opacity:.6">|</span></div>
  <div style="background:#1c1c21;padding:10px 10px 18px;border-top:1px solid #ffffff14"><small style="color:#a1a1aa;font-size:10.5px;padding-left:3px">Bimoji pour « jai faim »</small><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin-top:7px">` + [['#fde68a', 'MIAM'], ['#fca5a5', 'FAIM'], ['#a5f3fc', 'MDR'], ['#c4b5fd', 'J\'ARRIVE'], ['#bbf7d0', 'OUI'], ['#fdba74', 'TROP BON'], ['#f9a8d4', 'MERCI'], ['#e5e7eb', 'BRB']].map(x => `<div style="aspect-ratio:1;border-radius:14px;background:${x[0]};position:relative;overflow:hidden"><i style="position:absolute;left:50%;top:14%;width:44%;aspect-ratio:1;margin-left:-22%;border-radius:50%;background:#e0a77a;box-shadow:0 -5px 0 2px #3b2414"></i><i style="position:absolute;left:24%;right:24%;bottom:-12%;height:34%;border-radius:40% 40% 0 0;background:#1e293b"></i><b style="position:absolute;bottom:4px;left:0;right:0;text-align:center;font-size:8px;color:#000">${x[1]}</b></div>`).join('') + `</div></div>`
},
{
  id: 'launcher', repo: 'Launcher', nom: 'Launcher', type: 'android', lang: 'Java', a: '#8b5cf6', a2: '#06b6d4', telecharger: true,
  court: "Un lanceur Android léger avec les gestes recréés.",
  desc: "Launcher remplace l'écran d'accueil et recrée les gestes accueil, récents et retour, avec des zones de gestes au-dessus de la barre de navigation.",
  points: ["Lanceur par défaut, léger et sans pub", "Gestes recréés : accueil, récents, retour", "Zones de gestes au-dessus de la barre de navigation", "Icônes et grille réglables"],
  forme: 'tel', ecran: `<div style="flex:1;display:flex;flex-direction:column;background:radial-gradient(circle at 30% 20%,#8b5cf6,transparent 55%),radial-gradient(circle at 80% 70%,#06b6d4,transparent 50%),#111827;padding:60px 18px 0"><b style="font-size:54px;font-weight:300;letter-spacing:-.02em;line-height:1">12:45</b><small style="opacity:.8;font-size:13px">dimanche 13 décembre · 8°</small>
  <div style="margin-top:auto;display:grid;grid-template-columns:repeat(4,1fr);gap:18px 14px;padding-bottom:20px">` + ['#ef4444', '#f59e0b', '#22c55e', '#0ea5e9', '#a855f7', '#ec4899', '#14b8a6', '#64748b'].map((c, i) => `<div style="text-align:center"><i style="display:block;aspect-ratio:1;border-radius:16px;background:${c};box-shadow:0 6px 16px #0005"></i><small style="font-size:9.5px">${['Photos', 'Notes', 'Plans', 'Météo', 'Musique', 'Agenda', 'Messages', 'Réglages'][i]}</small></div>`).join('') + `</div>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;padding:12px;margin:0 -6px;border-radius:24px;background:#ffffff22;backdrop-filter:blur(6px)">` + ['#22c55e', '#3b82f6', '#f97316', '#e11d48'].map(c => `<i style="aspect-ratio:1;border-radius:16px;background:${c}"></i>`).join('') + `</div>
  <div style="height:5px;width:110px;border-radius:5px;background:#fff;margin:14px auto 9px"></div></div>`
},
{
  id: 'folder-fences', repo: 'Reddit-service', nom: 'Folder Fences', type: 'android', lang: 'Kotlin', a: '#14b8a6', a2: '#84cc16', telecharger: true,
  court: "Des dossiers d'applis en widget, avec des coins arrondis.",
  desc: "Folder Fences ajoute sur l'écran d'accueil des widgets qui regroupent tes applis par dossier, dans le style d'Android 12.",
  points: ["Widget de dossiers d'applis", "Coins arrondis, style Android 12", "Choix des applis pour chaque dossier", "Ouverture en un geste"],
  forme: 'tel', ecran: `<div style="flex:1;display:flex;flex-direction:column;gap:14px;background:linear-gradient(170deg,#134e4a,#1e293b 60%,#365314);padding:64px 16px 20px">` + [['Jeux', ['#ef4444', '#f59e0b', '#8b5cf6', '#22c55e', '#0ea5e9', '#ec4899']], ['Travail', ['#3b82f6', '#64748b', '#14b8a6', '#f97316']], ['Réseaux', ['#6366f1', '#e11d48', '#0ea5e9']]].map(d => `<div style="border-radius:26px;background:#ffffff1c;backdrop-filter:blur(8px);padding:14px;border:1px solid #ffffff22"><b style="font-size:13px">${d[0]}</b><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:10px">` + d[1].map(c => `<i style="aspect-ratio:1;border-radius:50%;background:${c}"></i>`).join('') + `</div></div>`).join('') + `<div style="margin-top:auto;height:5px;width:110px;border-radius:5px;background:#fff;align-self:center"></div></div>`
},
{
  id: 'fanfichub', repo: 'Navigateur', nom: 'FanficHub', type: 'android', lang: 'Kotlin', a: '#e11d48', a2: '#a855f7', telecharger: true,
  court: "Un lecteur de fanfictions sombre et soigné : AO3, Wattpad et d'autres.",
  desc: "FanficHub rassemble tes fanfictions : favoris, liste à lire, abonnements et nouveaux chapitres, avec un lecteur confortable même hors ligne.",
  points: ["Compte AO3 : favoris, à lire, abonnements", "Nouveaux chapitres détectés tout seuls", "Lecteur Nuit, Sépia ou Papier, hors ligne", "Ajout par lien depuis Chrome"],
  forme: 'tel', ecran: st + `<div class="m-top">Bibliothèque</div><div style="padding:0 14px 8px"><span class="m-chip on">À lire</span><span class="m-chip">Favoris</span><span class="m-chip">Abonnements</span></div><div class="m-pad">` +
    [['La dernière étoile', 'Ch. 14 / 20', '#e11d48', 1], ['Sous la pluie de Kyoto', 'Ch. 6 / ?', '#7c3aed', 1], ['Le Pacte des Marées', 'Ch. 31 / 31', '#0891b2', 0], ['Lettres à personne', 'Ch. 3 / 12', '#ca8a04', 0]].map(f => `<div style="padding:12px;border-radius:14px;background:#ffffff0b;border-left:3px solid ${f[2]}"><b style="font-size:13.5px">${f[0]}</b>${f[3] ? '<span style="float:right;font-size:9.5px;font-weight:800;background:#e11d48;padding:2px 7px;border-radius:8px">NOUVEAU</span>' : ''}<small style="display:block;color:#a1a1aa;font-size:11px;margin:3px 0 7px">${f[1]} · 4 200 mots</small><div class="m-barre"><i style="width:${30 + f[0].length * 2}%"></i></div></div>`).join('') + `</div>` + nav(['Accueil', 'Bibliothèque', 'Recherche', 'Compte'], 1)
},
{
  id: 'mes-fanfics', repo: 'Mes-Fanfics', nom: 'Mes Fanfics', type: 'android', lang: 'JavaScript', a: '#ec4899', a2: '#8b5cf6',
  court: "Range les fanfics que tu aimes à partir de leurs liens.",
  desc: "Colle un lien AO3, FanFiction.net ou Wattpad : Mes Fanfics récupère le titre, l'auteur et le résumé, et te laisse tout ranger.",
  points: ["Ajout par simple lien", "AO3, FanFiction.net et Wattpad", "Étiquettes, notes et statut de lecture", "Tout reste sur le téléphone"],
  forme: 'tel', ecran: st + `<div class="m-top">Mes Fanfics<small style="margin-left:auto">42 histoires</small></div><div style="margin:0 14px 10px;padding:10px 12px;border-radius:12px;background:#ffffff12;color:#a1a1aa;font-size:12px">Colle un lien AO3, Wattpad…</div><div class="m-pad">` +
    [['AO3', '#991b1b', 'Les jardins suspendus', 'Romance · terminée'], ['W', '#f97316', 'Nos étés à Saint-Malo', 'Amitié · en cours'], ['FF', '#1e3a8a', 'Le Gardien du Phare', 'Aventure · terminée'], ['AO3', '#991b1b', 'Mille et une nuits blanches', 'Mystère · en pause'], ['W', '#f97316', 'Café, 7 h 12', 'Tranche de vie · en cours']].map(f => it(f[0], f[1], f[2], f[3])).join('') + `</div><div class="m-fab">+</div>` + nav(['Toutes', 'À lire', 'Favoris', 'Étiquettes'])
},
{
  id: 'livre', repo: 'Livre.com', nom: 'Livre.com', type: 'web', lang: 'TypeScript', a: '#10b981', a2: '#0ea5e9', site: 'https://livre-com.vercel.app', telecharger: true,
  court: "Ta bibliothèque et ton suivi de lecture, installable et hors ligne.",
  desc: "Livre.com garde la liste de tes livres, suit ta lecture, montre tes statistiques et n'oublie aucun prêt. Elle s'installe comme une appli et marche sans réseau.",
  points: ["Bibliothèque et suivi de lecture", "Statistiques et objectifs", "Prêts et calendrier", "Installable sur iPhone et Android, hors ligne"],
  forme: 'tel', ecran: st + `<div class="m-top">Ma lecture</div><div class="m-pad"><div style="display:flex;gap:12px;padding:12px;border-radius:16px;background:linear-gradient(135deg,#10b98133,#0ea5e922)"><div style="width:64px;flex:none">${couv('#10b981', '#064e3b', 'Le Fleuve')}</div><div style="flex:1"><small style="color:#6ee7b7;font-size:10.5px;font-weight:700">EN COURS</small><b style="display:block">Le Fleuve</b><small style="color:#a1a1aa;font-size:11px">p. 214 sur 336</small><div class="m-barre" style="margin-top:8px"><i style="width:64%"></i></div></div></div><b style="font-size:13px;margin-top:4px">Ma bibliothèque</b><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">` + [['#6366f1', '#1e1b4b', 'Nuit bleue'], ['#f59e0b', '#7c2d12', 'Désert'], ['#ec4899', '#500724', 'Rose'], ['#0ea5e9', '#082f49', 'Abysses'], ['#84cc16', '#1a2e05', 'Forêt'], ['#a855f7', '#3b0764', 'Orage'], ['#ef4444', '#450a0a', 'Braise'], ['#14b8a6', '#042f2e', 'Lagune']].map(c => couv(...c)).join('') + `</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div style="background:#ffffff0b;border-radius:12px;padding:10px"><b style="font-size:18px">23</b><small style="display:block;color:#a1a1aa;font-size:10.5px">livres lus cette année</small></div><div style="background:#ffffff0b;border-radius:12px;padding:10px"><b style="font-size:18px">2</b><small style="display:block;color:#a1a1aa;font-size:10.5px">prêts en cours</small></div></div></div>` + nav(['Lecture', 'Livres', 'Stats', 'Prêts'])
},
{
  id: 'pagivore', repo: 'pagivore', nom: 'Pagivore', type: 'web', lang: 'JavaScript', a: '#f43f5e', a2: '#f59e0b',
  court: "Ta collection de BD et de mangas, sur le web et sur Android.",
  desc: "Pagivore range ta collection de BD et de mangas : les tomes que tu as, ceux que tu as lus et ceux qui manquent.",
  points: ["Collection de BD et de mangas", "Tomes lus, à lire et manquants", "Sur le web et en appli Android", "Publiée avec GitHub Pages"],
  forme: 'tel', ecran: st + `<div class="m-top">Ma collection</div><div class="m-pad"><div style="display:flex;gap:8px"><div style="flex:1;background:#ffffff0b;border-radius:12px;padding:9px"><b style="font-size:18px">148</b><small style="display:block;color:#a1a1aa;font-size:10px">tomes</small></div><div style="flex:1;background:#ffffff0b;border-radius:12px;padding:9px"><b style="font-size:18px">112</b><small style="display:block;color:#a1a1aa;font-size:10px">lus</small></div><div style="flex:1;background:#ffffff0b;border-radius:12px;padding:9px"><b style="font-size:18px">6</b><small style="display:block;color:#a1a1aa;font-size:10px">manquants</small></div></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:9px">` + [['#f43f5e', '#4c0519', 'Ronin T.1'], ['#f59e0b', '#451a03', 'Ronin T.2'], ['#fb7185', '#4c0519', 'Ronin T.3'], ['#0ea5e9', '#0c4a6e', 'Pirates T.1'], ['#22d3ee', '#164e63', 'Pirates T.2'], ['#a3e635', '#1a2e05', 'Le Jardin'], ['#c084fc', '#3b0764', 'Étoiles T.1'], ['#e879f9', '#4a044e', 'Étoiles T.2'], ['#94a3b8', '#0f172a', 'Brume']].map((c, i) => `<div style="position:relative">${couv(...c)}${i % 4 !== 3 ? '<i style="position:absolute;top:5px;right:5px;width:16px;height:16px;border-radius:50%;background:#22c55e;font-style:normal;font-size:10px;display:grid;place-items:center">✓</i>' : ''}</div>`).join('') + `</div></div>` + nav(['Collection', 'À lire', 'Ajouter', 'Stats'])
},
{
  id: 'manga-scan', repo: 'Manga-scan', nom: 'Manga Scan', type: 'web', lang: 'JavaScript', a: '#f97316', a2: '#ef4444', telecharger: true,
  court: "Un lecteur de manga qui récupère le catalogue depuis l'API publique de MangaDex.",
  desc: "Manga Scan affiche les mangas populaires, les dernières mises à jour et les mieux notés, avec un lecteur de chapitres et des favoris.",
  points: ["Catalogue : populaires, nouveautés, mieux notés", "Chapitres en français, anglais, espagnol…", "Fiche manga avec tags et chapitres", "Favoris et reprise de lecture"],
  forme: 'fen', titre: 'Manga Scan', ecran: `<div style="flex:1;padding:16px 18px;overflow:hidden"><div style="display:flex;align-items:center;gap:10px;margin-bottom:14px"><b style="font-size:17px;color:#fb923c">Manga Scan</b><span style="flex:1;max-width:220px;margin-left:16px;padding:7px 12px;border-radius:9px;background:#ffffff12;color:#a1a1aa;font-size:11.5px">Rechercher un manga…</span><span class="m-chip on" style="margin:0 0 0 auto">FR</span></div><div><span class="m-chip on">Populaires</span><span class="m-chip">Mis à jour</span><span class="m-chip">Mieux notés</span></div><div style="display:grid;grid-template-columns:repeat(6,1fr);gap:11px;margin-top:8px">` + [['#f97316', '#431407', 'Lame d\'Écume'], ['#ef4444', '#450a0a', 'Rouge Néon'], ['#8b5cf6', '#2e1065', 'Académie Zéro'], ['#0ea5e9', '#082f49', 'Ciel Brisé'], ['#22c55e', '#052e16', 'Le Dernier Jardin'], ['#eab308', '#422006', 'Soleil Noir'], ['#ec4899', '#500724', 'Cœur de Fer'], ['#14b8a6', '#042f2e', 'Marées'], ['#6366f1', '#1e1b4b', 'Minuit'], ['#f43f5e', '#4c0519', 'Kitsune'], ['#84cc16', '#1a2e05', 'Racines'], ['#a855f7', '#3b0764', 'Orbite']].map(c => `<div>${couv(...c)}<small style="display:block;font-size:9.5px;color:#a1a1aa;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${c[2]}</small></div>`).join('') + `</div></div>`
},
{
  id: 'qbit-pilote', repo: 'qbit-pilote', nom: 'Qbit Pilote', type: 'web', lang: 'HTML', a: '#06b6d4', a2: '#3b82f6', site: 'https://scalariapp-byte.github.io/qbit-pilote/',
  court: "Une télécommande Bluetooth dans le navigateur pour le robot Qbit (micro:bit).",
  desc: "Qbit Pilote se connecte en Bluetooth au robot Qbit depuis le navigateur, sans rien installer : direction, vitesse et phares.",
  points: ["Télécommande Bluetooth dans le navigateur", "Pilote le robot Qbit (micro:bit)", "Croix de direction et réglage de vitesse", "Aucune installation"],
  forme: 'tel', ecran: st + `<div class="m-top">Qbit Pilote<small style="margin-left:auto;color:#22d3ee">● connecté</small></div><div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;padding:0 20px"><div style="display:grid;grid-template-columns:repeat(3,62px);grid-template-rows:repeat(3,62px);gap:8px">` + ['', '▲', '', '◀', '■', '▶', '', '▼', ''].map(b => b ? `<div style="border-radius:18px;background:${b === '■' ? '#ef4444' : 'linear-gradient(160deg,#06b6d4,#1e3a8a)'};display:grid;place-items:center;font-size:20px;box-shadow:0 8px 20px #0006,inset 0 1px #ffffff40">${b}</div>` : '<i></i>').join('') + `</div><div style="width:100%"><small style="color:#a1a1aa">Vitesse</small><div class="m-barre" style="height:10px;margin-top:6px"><i style="width:70%"></i></div></div><div style="display:flex;gap:10px;width:100%"><span style="flex:1;text-align:center;padding:11px;border-radius:14px;background:#ffffff12">Phares</span><span style="flex:1;text-align:center;padding:11px;border-radius:14px;background:#ffffff12">Klaxon</span></div></div>`
},
{
  id: 'microsoft-store-dev', repo: 'Microsoft-store-dev', nom: 'Microsoft Store Dev', type: 'windows', lang: 'Java', a: '#3b82f6', a2: '#22d3ee', telecharger: true,
  court: "Le tableau de bord développeur du Microsoft Store dans sa propre fenêtre.",
  desc: "Une petite appli de bureau qui ouvre le tableau de bord développeur du Microsoft Store et garde ton compte connecté d'un lancement à l'autre.",
  points: ["Fenêtre dédiée au tableau de bord", "Compte gardé connecté entre deux lancements", "Le mot de passe n'est jamais enregistré", "Windows, macOS et Linux"],
  forme: 'fen', titre: 'Microsoft Store Dev', ecran: `<div style="width:130px;flex:none;background:#ffffff08;border-right:1px solid #ffffff12;padding:14px 10px;display:flex;flex-direction:column;gap:5px;font-size:11.5px">` + ['Accueil', 'Applications', 'Analyses', 'Paiements', 'Réglages'].map((x, i) => `<span style="padding:7px 9px;border-radius:7px;${i === 1 ? 'background:#3b82f633;color:#93c5fd;font-weight:700' : 'color:#a1a1aa'}">${x}</span>`).join('') + `</div><div style="flex:1;padding:16px 18px;display:flex;flex-direction:column;gap:12px"><b style="font-size:16px">Mes applications</b><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">` + [['Installations', '1 284'], ['Note', '4,7 / 5'], ['Ce mois', '+212']].map(x => `<div style="background:#ffffff0b;border-radius:10px;padding:10px"><small style="color:#a1a1aa;font-size:10.5px">${x[0]}</small><b style="display:block;font-size:17px">${x[1]}</b></div>`).join('') + `</div><div style="flex:1;background:#ffffff08;border-radius:10px;padding:12px;display:flex;align-items:flex-end;gap:7px">` + [30, 45, 38, 60, 52, 75, 68, 90, 82, 100, 94, 110].map(h => `<i style="flex:1;height:${h}px;border-radius:5px 5px 2px 2px;background:linear-gradient(180deg,#22d3ee,#3b82f6)"></i>`).join('') + `</div></div>`
}
];

window.APPS.forEach(a => { if (a.repo) a.github = `https://github.com/${GH}/${a.repo}`; });
window.TYPES = { android: 'Appli Android', web: 'Appli web', windows: 'Logiciel PC' };
window.lienApp = a => a.page || `appli.html?a=${a.id}`;
window.maquette = a => a.forme === 'fen'
  ? `<div class="fen" style="--a:${a.a};--a2:${a.a2}"><div class="bar"><b></b><b></b><b></b><span>${a.titre || a.nom}</span></div><div class="corps">${a.ecran}</div></div>`
  : `<div class="tel" style="--a:${a.a};--a2:${a.a2}"><div class="ecran">${a.ecran}</div></div>`;

window.VIDEOS = [
  ['zd6U71DSMTU', 'Kalvessor : toute ta famille dans une seule appli'],
  ['VVh9l5B_X-Y', 'Kalvessor arrive bientôt sur Google Play'],
  ['8cSxv81m7jw', 'Installer Kalvessor sur un PC Windows 10 ou 11'],
  ['Dc0_pf0Eqrw', 'Installer Kalvessor sur un Raspberry Pi, depuis ton téléphone'],
  ['MrnNBuACMG0', 'Installer Kalvessor sur un NAS Synology ou QNAP'],
  ['QMbqTwc-onU', 'Installer Kalvessor sur un vieux PC Linux en une commande'],
  ['8SzMZN0dHTU', 'Créer son cercle Kalvessor gratuitement avec Firebase'],
  ['YRjx7CrBQ6g', 'Installer Kalvessor avec Docker sur un mini-PC ou un serveur']
];
window.carteVideo = v => `<div class="video apparait"><button class="vue" style="background-image:url(https://i.ytimg.com/vi/${v[0]}/hqdefault.jpg)" data-v="${v[0]}" aria-label="Lire : ${v[1]}"></button><p>${v[1]}</p></div>`;
document.addEventListener('click', e => {
  const b = e.target.closest('.vue[data-v]'); if (!b) return;
  b.outerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.v}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="Vidéo YouTube"></iframe>`;
});
