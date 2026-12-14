// Les pages tuto : une par problème que les gens tapent dans Google, avec l'appli comme solution.
// Ne rien affirmer ici que l'appli ne fait pas vraiment.
export const TUTOS = [
{
  slug: 'tuto-vieux-telephone-stream-deck', app: 'stream-deck',
  titre: 'Transformer un vieux téléphone Android en Stream Deck pour PC',
  seo: 'Transformer un vieux téléphone en Stream Deck pour PC (gratuit) · MyBlackWhite',
  desc: "Un vieux téléphone Android qui dort dans un tiroir peut devenir un Stream Deck gratuit : des boutons pour lancer tes jeux, tes applis et tes raccourcis, branché en USB à ton PC Windows.",
  intro: "Un Stream Deck, c'est un petit panneau de boutons posé à côté du clavier : un appui lance un jeu, ouvre une appli ou envoie un raccourci. Les modèles du commerce coûtent cher. Si tu as un vieux téléphone Android qui ne sert plus, il peut faire le même travail, gratuitement, avec l'appli Stream Deck.",
  besoin: ["Un vieux téléphone Android (il n'a pas besoin de carte SIM ni de Wi-Fi)", "Un câble USB pour le brancher au PC", "Un PC sous Windows"],
  etapes: [
    ['Télécharge l\'appli', "Sur la page de l'appli, ouvre l'onglet Versions et télécharge la dernière version. Installe-la sur le vieux téléphone."],
    ['Branche le téléphone au PC', "Relie le téléphone au PC avec le câble USB. La liaison se fait par le câble : pas besoin de Wi-Fi, donc pas de décalage ni de coupure."],
    ['Relie l\'appli au PC', "La présentation du projet (onglet Présentation sur la page de l'appli) explique comment relier l'appli à ton PC Windows."],
    ['Crée tes boutons', "Ajoute des boutons pour lancer tes jeux et tes applis, ou envoyer un raccourci clavier. Range-les par pages : une page pour les jeux, une pour le stream, une pour le travail."],
    ['Surveille ton PC', "L'appli affiche en direct l'utilisation du processeur, de la carte graphique et de la mémoire : pratique pendant une partie ou un stream."],
  ],
  faq: [
    ['Est-ce que c\'est gratuit ?', "Oui. L'appli est gratuite, et son code est visible sur GitHub pour un usage personnel."],
    ['Faut-il un téléphone récent ?', "Non, c'est justement fait pour redonner une utilité à un vieux téléphone Android."],
    ['Pourquoi en USB et pas en Wi-Fi ?', "Le câble évite les coupures et les décalages, et le téléphone se recharge en même temps."],
  ],
},
{
  slug: 'tuto-groupe-famille-prive', app: 'kalvessor',
  titre: 'Créer un groupe privé pour ta famille : discussions, carte et agenda, chez toi',
  seo: 'Créer un groupe familial privé (discussions, localisation, agenda) · Kalvessor',
  desc: "Discussions, position des proches, agenda et listes de courses partagés dans une seule appli privée, hébergée sur ton propre serveur : Raspberry Pi, PC, NAS ou Firebase gratuit.",
  intro: "Pour une famille, il faut souvent trois ou quatre applis : une messagerie, une appli de localisation, un agenda partagé, une liste de courses. Et tout passe par les serveurs d'une grande entreprise. Kalvessor réunit tout ça dans une seule appli, pour un petit groupe de personnes invitées, et les données restent sur ton propre serveur.",
  besoin: ["Un téléphone Android par membre du groupe", "Un serveur à la maison (PC Windows, Raspberry Pi, NAS Synology ou QNAP, vieux PC sous Linux, Docker), ou rien du tout avec un Firebase gratuit"],
  etapes: [
    ['Choisis où héberger ton cercle', "Prends ce que tu as déjà : un PC sous Windows, un Raspberry Pi, un NAS, un vieux PC sous Linux, Docker, ou un projet Firebase gratuit si tu n'as aucune machine allumée en permanence. Il y a un tuto vidéo pour chacun sur la page Kalvessor."],
    ['Installe le serveur', "Suis le tuto vidéo qui correspond à ta machine. Une fois installé, ton cercle tourne chez toi."],
    ['Invite tes proches', "Un cercle, c'est un groupe de personnes invitées. Tu peux en créer plusieurs (la famille, l'équipe) et passer de l'un à l'autre."],
    ['Discute et partage', "Messages, sondages, photos et documents dans les discussions du cercle."],
    ['Organise-toi', "La carte montre où sont les membres du cercle, et l'agenda et les listes de courses sont partagés."],
  ],
  faq: [
    ['Mes messages passent-ils par un serveur extérieur ?', "Non, si tu héberges ton cercle chez toi : tout reste sur ta machine. Avec l'option Firebase, les données sont dans ton propre projet Firebase."],
    ['Faut-il un serveur allumé en permanence ?', "Avec un PC, un Raspberry Pi ou un NAS, oui. Si tu n'en as pas, l'option Firebase gratuite évite d'avoir une machine allumée."],
    ['Est-ce sur Google Play ?', "Pas encore : l'arrivée sur Google Play est annoncée sur la page de l'appli."],
  ],
  video: 'zd6U71DSMTU',
},
{
  slug: 'tuto-galerie-photo-android-editeur', app: 'galerie',
  titre: 'Une galerie photo Android rapide, avec un vrai éditeur et les doublons repérés',
  seo: 'Galerie photo Android rapide avec éditeur (filtres, courbes) et doublons · MyBlackWhite',
  desc: "Range tes photos par jour, retrouve-les par album, date ou type, repère les doublons et retouche-les avec des filtres et des courbes : une galerie Android gratuite.",
  intro: "La galerie installée d'origine sur beaucoup de téléphones est lente ou limitée, et les éditeurs photo sont souvent des applis à part, remplies de pubs. Galerie fait les deux : elle range tes photos rapidement et elle les retouche avec de vrais outils.",
  besoin: ["Un téléphone Android"],
  etapes: [
    ['Télécharge l\'appli', "Sur la page de l'appli, ouvre l'onglet Versions et installe la dernière version."],
    ['Parcours ta chronologie', "Tes photos sont rangées par jour, sur 2 à 8 colonnes selon ce que tu préfères."],
    ['Retrouve tes photos', "Les albums automatiques regroupent les favoris, les captures d'écran et les doublons. Tu peux aussi chercher par date ou par type."],
    ['Retouche', "L'éditeur propose des filtres et des courbes pour régler la lumière et les couleurs."],
    ['Explore la carte et les vidéos', "La carte place tes photos là où elles ont été prises, et tu peux extraire une image d'une vidéo."],
  ],
  faq: [
    ['Est-ce que c\'est gratuit ?', "Oui, gratuit. Le code est visible sur GitHub, pour un usage personnel."],
    ['Comment retrouver mes photos en double ?', "Ouvre l'album automatique des doublons : Galerie les y regroupe."],
  ],
},
];
