// Génère le SEO du site : une page HTML par appli, balises <head>, sitemap.xml et robots.txt.
// À relancer après chaque modification de assets/apps.js :  node outils/seo.mjs
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

const RACINE = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SITE = 'https://scalariapp-byte.github.io/';
const IMAGE = SITE + 'assets/logo.png';
const lire = f => fs.readFileSync(path.join(RACINE, f), 'utf8');
const ecrire = (f, t) => fs.writeFileSync(path.join(RACINE, f), t);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const ctx = { window: {}, document: { addEventListener() {} } };
vm.runInNewContext(lire('assets/apps.js'), ctx);
const { APPS, TYPES } = ctx.window;
const RESEAUX = Object.values(vm.runInNewContext('(' + lire('assets/site.js').match(/RESEAUX = (\{[^}]+\})/)[1] + ')'));
const fichierApp = a => a.page || `appli-${a.id}.html`;

// Bloc <head> remplacé à chaque génération (entre les marqueurs).
function tete(html, { titre, desc, url, jsonld, type = 'website' }) {
  const bloc = `<!--seo-->
<meta name="description" content="${esc(desc)}"><link rel="canonical" href="${SITE}${url}">
<meta property="og:type" content="${type}"><meta property="og:site_name" content="MyBlackWhite"><meta property="og:locale" content="fr_FR">
<meta property="og:title" content="${esc(titre)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${SITE}${url}"><meta property="og:image" content="${IMAGE}">
<meta name="twitter:card" content="summary">${jsonld ? `\n<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : ''}
<!--/seo-->`;
  html = html.replace(/<!--seo-->[\s\S]*?<!--\/seo-->\n?/, '')
    .replace(/<meta name="description"[^>]*>/, '').replace(/<meta property="og:(title|image)"[^>]*>/g, '')
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(titre)}</title>`);
  return html.replace('</head>', bloc + '\n</head>');
}

const ORGA = {
  '@type': 'Organization', '@id': SITE + '#orga', name: 'MyBlackWhite', url: SITE, logo: IMAGE, sameAs: RESEAUX,
};
const fil = (...e) => ({ '@type': 'BreadcrumbList', itemListElement: e.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + u })) });
const OS = { android: 'Android', windows: 'Windows', web: 'Web' };
const CAT = { android: 'MobileApplication', windows: 'DesktopApplication', web: 'WebApplication' };

const PAGES = {
  'index.html': { url: '', titre: "MyBlackWhite · Applis Android, logiciels PC et applis web gratuits", desc: `MyBlackWhite : ${APPS.length} applis Android, logiciels Windows et applis web gratuits et open source, faits avec l'IA. Assistant IA, Kalvessor, YouFree et plus.`,
    jsonld: { '@context': 'https://schema.org', '@graph': [ORGA, { '@type': 'WebSite', name: 'MyBlackWhite', url: SITE, inLanguage: 'fr', publisher: { '@id': SITE + '#orga' } }] } },
  'applis.html': { titre: 'Toutes les applis MyBlackWhite · Android, PC et web', desc: `Le catalogue complet des ${APPS.length} applis MyBlackWhite : Android, logiciels Windows et applis web, gratuits et open source.`,
    jsonld: { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Applis MyBlackWhite', itemListElement: APPS.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + fichierApp(a), name: a.nom })) } },
  'kalvessor.html': { titre: 'Kalvessor · cercle privé famille et équipe, auto-hébergé · MyBlackWhite', desc: 'Kalvessor, appli Android gratuite : discussions, carte, agenda et notes pour ta famille ou ton équipe, sur ton propre serveur (Raspberry Pi, PC ou Firebase).', type: 'article',
    jsonld: { '@context': 'https://schema.org', '@graph': [{ '@type': 'MobileApplication', name: 'Kalvessor', operatingSystem: 'Android', applicationCategory: 'CommunicationApplication', offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR' }, publisher: ORGA, url: SITE + 'kalvessor.html' }, fil(['Applis', 'applis.html'], ['Kalvessor', 'kalvessor.html'])] } },
  'videos.html': { titre: 'Vidéos MyBlackWhite · présentations et tutos', desc: 'Les vidéos YouTube et TikTok de MyBlackWhite : présentations des applis et tutos pas à pas.' },
  'demo/index.html': { titre: "Essayer Assistant IA en ligne · MyBlackWhite", desc: "Essaie Assistant IA dans ton navigateur : projets, journal, Claude Code et équipe d'IA locales, avec des données d'exemple." },
};

// 1. Pages statiques
for (const [f, p] of Object.entries(PAGES)) ecrire(f, tete(lire(f), { ...p, url: p.url ?? f }));

// 2. Une page par appli, avec le contenu principal déjà dans le HTML
const modele = lire('appli.html');
const apps = APPS.filter(a => !a.page);
for (const a of apps) {
  const f = fichierApp(a);
  const desc = `${a.nom} : ${a.court} ${TYPES[a.type]} ${a.type === 'windows' ? 'gratuit' : 'gratuite'} et open source par MyBlackWhite.`.slice(0, 300);
  let h = tete(modele, {
    titre: `${a.nom} · ${TYPES[a.type]} ${a.type === 'windows' ? 'gratuit' : 'gratuite'} · MyBlackWhite`, desc, url: f, type: 'article',
    jsonld: { '@context': 'https://schema.org', '@graph': [{
      '@type': CAT[a.type], name: a.nom, description: a.desc, operatingSystem: OS[a.type], applicationCategory: 'UtilitiesApplication',
      programmingLanguage: a.lang, url: SITE + f, ...(a.site ? { sameAs: a.site } : {}), codeRepository: a.repo ? `https://github.com/scalariapp-byte/${a.repo}` : undefined,
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR' }, publisher: ORGA,
    }, fil(['Applis', 'applis.html'], [a.nom, f])] },
  });
  h = h.replace('<script src="assets/apps.js">', `<script>window.ID=${JSON.stringify(a.id)}</script><script src="assets/apps.js">`)
    .replace(/<div class="l" id="haut">[\s\S]*?<\/div><\/div>/, `<div class="l" id="haut"><div><div class="ariane"><a href="applis.html">Applis</a> / ${esc(TYPES[a.type])}</div><h1>${esc(a.nom)}</h1><p class="desc">${esc(a.desc)}</p><ul>${a.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div></div></div>`);
  ecrire(f, h);
}

// Supprimer les fiches des applis retirées de apps.js
const garder = new Set(apps.map(fichierApp));
for (const f of fs.readdirSync(RACINE)) if (/^appli-.+\.html$/.test(f) && !garder.has(f)) { fs.unlinkSync(path.join(RACINE, f)); console.log('supprimé :', f); }

// 3. Catalogue : liens en dur (le script les remplace par les cartes animées)
ecrire('applis.html', lire('applis.html').replace(/<div class="grille" id="g">[\s\S]*?<\/div><p class="vide"/,
  `<div class="grille" id="g">${APPS.map(a => `<a class="carte" href="${fichierApp(a)}"><div class="infos"><span class="puce">${esc(TYPES[a.type])}</span><h3>${esc(a.nom)}</h3><p>${esc(a.court)}</p></div></a>`).join('')}</div><p class="vide"`));

// 4. sitemap.xml et robots.txt
const jour = new Date().toISOString().slice(0, 10);
const urls = ['', 'applis.html', 'kalvessor.html', 'videos.html', 'demo/', ...apps.map(fichierApp)];
ecrire('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${SITE}${u}</loc><lastmod>${jour}</lastmod></url>`).join('\n')}\n</urlset>\n`);
ecrire('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
console.log(`${apps.length} fiches, ${urls.length} URL dans le sitemap.`);
