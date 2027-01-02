// Génère le SEO du site : une page HTML par appli, balises <head>, sitemap.xml et robots.txt.
// À relancer après chaque modification de assets/apps.js :  node outils/seo.mjs
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { TUTOS } from './tutos.mjs';

const RACINE = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SITE = 'https://scalariapp-byte.github.io/';
const IMAGE = SITE + 'assets/logo.png';
const lire = f => fs.readFileSync(path.join(RACINE, f), 'utf8');
const ecrire = (f, t) => fs.writeFileSync(path.join(RACINE, f), t);
const esc = s => String(s).replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const ctx = { window: {}, document: { addEventListener() {} } };
vm.runInNewContext(lire('assets/apps.js'), ctx);
const { APPS, TYPES } = ctx.window;
const RESEAUX = Object.values(vm.runInNewContext('(' + lire('assets/site.js').match(/RESEAUX = (\{[^}]+\})/)[1] + ')'));
const fichierApp = a => a.page || `appli-${a.id}.html`;

// Bloc <head> remplacé à chaque génération (entre les marqueurs).
function tete(html, { titre, desc, url, jsonld, type = 'website', image = SITE + 'assets/og/site.jpg' }) {
  const bloc = `<!--seo-->
<meta name="description" content="${esc(desc)}"><link rel="canonical" href="${SITE}${url}">
<meta property="og:type" content="${type}"><meta property="og:site_name" content="MyBlackWhite"><meta property="og:locale" content="fr_FR">
<meta property="og:title" content="${esc(titre)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${SITE}${url}"><meta property="og:image" content="${image}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script data-goatcounter="https://myblackwhite.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>${jsonld ? `\n<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : ''}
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
  'index.html': { url: '', titre: "MyBlackWhite · Applis Android, logiciels PC et applis web gratuits", desc: `MyBlackWhite : ${APPS.length} applis Android, logiciels Windows et applis web gratuits, faits avec l'IA. Assistant IA, Kalvessor, Stream Deck et plus.`,
    jsonld: { '@context': 'https://schema.org', '@graph': [ORGA, { '@type': 'WebSite', name: 'MyBlackWhite', url: SITE, inLanguage: 'fr', publisher: { '@id': SITE + '#orga' } }] } },
  'applis.html': { titre: 'Toutes les applis MyBlackWhite · Android, PC et web', desc: `Le catalogue complet des ${APPS.length} applis MyBlackWhite : Android, logiciels Windows et applis web, gratuits.`,
    jsonld: { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Applis MyBlackWhite', itemListElement: APPS.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + fichierApp(a), name: a.nom })) } },
  'kalvessor.html': { image: SITE + 'assets/og/kalvessor.jpg', titre: 'Kalvessor · cercle privé famille et équipe, auto-hébergé · MyBlackWhite', desc: 'Kalvessor, appli Android gratuite : discussions, carte, agenda et notes pour ta famille ou ton équipe, sur ton propre serveur (Raspberry Pi, PC ou Firebase).', type: 'article',
    jsonld: { '@context': 'https://schema.org', '@graph': [{ '@type': 'MobileApplication', name: 'Kalvessor', operatingSystem: 'Android', applicationCategory: 'CommunicationApplication', offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR' }, publisher: ORGA, url: SITE + 'kalvessor.html' }, fil(['Applis', 'applis.html'], ['Kalvessor', 'kalvessor.html'])] } },
  'videos.html': { titre: 'Vidéos MyBlackWhite · présentations et tutos', desc: 'Les vidéos YouTube et TikTok de MyBlackWhite : présentations des applis et tutos pas à pas.' },
  'limpide/index.html': { image: SITE + 'assets/og/limpide.jpg', titre: "Essayer Limpide en ligne · MyBlackWhite", desc: "Essaie Limpide dans ton navigateur : un bureau Windows avec un Dock, des thèmes et ses applis, en plein écran et sans rien installer." },
  'demo/index.html': { titre: "Essayer Assistant IA en ligne · MyBlackWhite", desc: "Essaie Assistant IA dans ton navigateur : projets, journal, Claude Code et équipe d'IA locales, avec des données d'exemple." },
};

// 1. Pages statiques
for (const [f, p] of Object.entries(PAGES)) ecrire(f, tete(lire(f), { ...p, url: p.url ?? f }));

// 2. Une page par appli, avec le contenu principal déjà dans le HTML
const modele = lire('appli.html');
const apps = APPS.filter(a => !a.page);
for (const a of apps) {
  const f = fichierApp(a);
  const desc = `${a.nom} : ${a.court} ${TYPES[a.type]} ${a.type === 'windows' ? 'gratuit' : 'gratuite'} par MyBlackWhite.`.slice(0, 300);
  let h = tete(modele, {
    image: SITE + `assets/og/${a.id}.jpg`, titre: `${a.nom} · ${TYPES[a.type]} ${a.type === 'windows' ? 'gratuit' : 'gratuite'} · MyBlackWhite`, desc, url: f, type: 'article',
    jsonld: { '@context': 'https://schema.org', '@graph': [{
      '@type': CAT[a.type], name: a.nom, description: a.desc, operatingSystem: OS[a.type], applicationCategory: 'UtilitiesApplication',
      programmingLanguage: a.lang, url: SITE + f, ...(a.site ? { sameAs: a.site } : {}), codeRepository: a.repo ? `https://github.com/scalariapp-byte/${a.repo}${a.dossier ? '/tree/main/' + a.dossier : ''}` : undefined,
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR' }, publisher: ORGA,
    }, fil(['Applis', 'applis.html'], [a.nom, f])] },
  });
  h = h.replace(/<script src="assets\/apps\.js(\?v=[0-9a-f]+)?">/, m => `<script>window.ID=${JSON.stringify(a.id)}</script>${m}`)
    .replace(/<div class="l" id="haut">[\s\S]*?<\/div><\/div>/, `<div class="l" id="haut"><div><div class="ariane"><a href="applis.html">Applis</a> / ${esc(TYPES[a.type])}</div><h1>${esc(a.nom)}</h1><p class="desc">${esc(a.desc)}</p><ul>${a.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div></div></div>`);
  ecrire(f, h);
}

// Supprimer les fiches des applis retirées de apps.js
const garder = new Set(apps.map(fichierApp));
for (const f of fs.readdirSync(RACINE)) if (/^appli-.+\.html$/.test(f) && !garder.has(f)) { fs.unlinkSync(path.join(RACINE, f)); console.log('supprimé :', f); }

// 3. Catalogue : liens en dur (le script les remplace par les cartes animées)
ecrire('applis.html', lire('applis.html').replace(/<div class="grille" id="g">[\s\S]*?<\/div><p class="vide"/,
  `<div class="grille" id="g">${APPS.map(a => `<a class="carte" href="${fichierApp(a)}"><div class="infos"><span class="puce">${esc(TYPES[a.type])}</span><h3>${esc(a.nom)}</h3><p>${esc(a.court)}</p></div></a>`).join('')}</div><p class="vide"`));

// 3b. Pages tuto (outils/tutos.mjs) et leur sommaire tutos.html
const coque = (page, corps, script = '') => `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title></title><link rel="icon" href="favicon.ico"><link rel="apple-touch-icon" href="assets/logo-180.png"><meta name="theme-color" content="#0b0b0a">
<link rel="stylesheet" href="assets/style.css"></head>
<body data-page="${page}">
${corps}
<script src="assets/apps.js"></script><script src="assets/site.js"></script>${script}
</body></html>
`;
for (const u of TUTOS) {
  const a = APPS.find(x => x.id === u.app), f = u.slug + '.html', lien = fichierApp(a);
  const corps = `<article class="tuto"><div class="l">
  <div class="ariane"><a href="tutos.html">Tutos</a> / ${esc(a.nom)}</div>
  <h1>${esc(u.titre)}</h1>
  <p class="chapo">${esc(u.intro)}</p>
  <div class="tuto-app"><div class="vitrine" style="--a:${a.a};--a2:${a.a2}" id="maq"></div><div><b>La solution : ${esc(a.nom)}</b><p>${esc(a.court || a.desc)}</p><div class="btns"><a class="btn coul" href="${lien}">Voir ${esc(a.nom)}</a></div></div></div>
  <h2>Ce qu'il te faut</h2><ul class="besoin">${u.besoin.map(b => `<li>${esc(b)}</li>`).join('')}</ul>
  <h2>Pas à pas</h2><ol class="etapes">${u.etapes.map(([t, p]) => `<li><h3>${esc(t)}</h3><p>${esc(p)}</p></li>`).join('')}</ol>
  ${u.video ? `<h2>En vidéo</h2><div class="videos" style="max-width:720px">${`<div class="video"><button class="vue" style="background-image:url(https://i.ytimg.com/vi/${u.video}/hqdefault.jpg)" data-v="${u.video}" aria-label="Lire la vidéo"></button></div>`}</div>` : ''}
  <h2>Questions fréquentes</h2><div class="faq">${u.faq.map(([q, r]) => `<details><summary>${esc(q)}</summary><p>${esc(r)}</p></details>`).join('')}</div>
  <div class="btns" style="margin-top:40px"><a class="btn coul" href="${lien}">Télécharger ${esc(a.nom)}</a><a class="btn" href="tutos.html">Tous les tutos</a></div>
</div></article>`;
  const script = `<script>const A = APPS.find(x => x.id === ${JSON.stringify(a.id)}); document.getElementById('maq').innerHTML = maquette(A);</script>`;
  ecrire(f, tete(coque('tutos', corps, script), { titre: u.seo, desc: u.desc, url: f, type: 'article', image: SITE + `assets/og/${a.id}.jpg`, jsonld: { '@context': 'https://schema.org', '@graph': [
    { '@type': 'HowTo', name: u.titre, description: u.desc, inLanguage: 'fr', step: u.etapes.map(([t, p], i) => ({ '@type': 'HowToStep', position: i + 1, name: t, text: p })), supply: u.besoin.map(b => ({ '@type': 'HowToSupply', name: b })) },
    { '@type': 'FAQPage', mainEntity: u.faq.map(([q, r]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: r } })) },
    fil(['Tutos', 'tutos.html'], [u.titre, f])] } }));
}
ecrire('tutos.html', tete(coque('tutos', `<section style="padding-top:60px"><div class="l">
  <h1 class="titre">Les tutos</h1>
  <p class="sous">Des problèmes de tous les jours, et comment les régler avec une appli gratuite.</p>
  <div class="tutos-g">${TUTOS.map((u, i) => `<a class="tuto-c" href="${u.slug}.html"><span>${String(i + 1).padStart(2, '0')}A</span><h3>${esc(u.titre)}</h3><p>${esc(u.desc)}</p></a>`).join('')}</div>
</div></section>`), { titre: 'Tutos MyBlackWhite · régler un problème avec une appli gratuite', desc: 'Les tutos pas à pas de MyBlackWhite : Stream Deck avec un vieux téléphone, groupe familial privé, galerie photo avec éditeur.', url: 'tutos.html' }));

// 3c. Page Stats : chiffres réels, lus au chargement (GoatCounter et GitHub)
ecrire('stats.html', tete(coque('stats', `<section style="padding-top:60px"><div class="l">
  <h1 class="titre">Les stats</h1>
  <p class="sous">Les vrais chiffres, mis à jour en direct : visites du site, téléchargements et étoiles des applis sur GitHub.</p>
  <div class="st-gros" id="st-gros"><div><b id="st-visites">…</b><span>visites du site</span></div><div><b id="st-dl">…</b><span>téléchargements</span></div><div><b id="st-etoiles">…</b><span>étoiles GitHub</span></div><div><b>${APPS.length}</b><span>applis</span></div></div>
  <h2>Appli par appli</h2>
  <div class="st-table"><table><thead><tr><th>Appli</th><th>Téléchargements</th><th>Étoiles</th><th>Visites de la page</th><th>Mise à jour</th></tr></thead><tbody id="st-lignes"></tbody></table></div>
  <p class="st-note">Sources : GoatCounter pour les visites (sans cookie), GitHub pour les téléchargements des versions et les étoiles. Les visites ne comptent pas les personnes qui bloquent les statistiques.</p>
</div></section>`, `<script>
const GC = 'https://myblackwhite.goatcounter.com/counter/';
const nf = n => Number(n).toLocaleString('fr-FR');
const lire = async (u, cle) => { const s = sessionStorage.getItem(cle); if (s) return JSON.parse(s); const r = await fetch(u); if (!r.ok) throw new Error(r.status); const j = await r.json(); sessionStorage.setItem(cle, JSON.stringify(j)); return j; };
const visites = async chemin => { try { const j = await lire(GC + encodeURIComponent(chemin) + '.json', 'gc:' + chemin); return +String(j.count).replace(/\\D/g, ''); } catch { return null; } };
visites('TOTAL').then(n => document.getElementById('st-visites').textContent = n == null ? '—' : nf(n));
(async () => {
  const L = await Promise.all(APPS.map(async a => {
    const l = { a, dl: null, et: null, maj: null, vu: await visites('/' + lienApp(a)) };
    if (a.repo) try {
      const r = await lire('https://api.github.com/repos/' + GH + '/' + a.repo, 'gh:' + a.repo + ':/');
      l.et = a.dossier ? null : r.stargazers_count; l.maj = r.pushed_at;
      const v = await lire('https://api.github.com/repos/' + GH + '/' + a.repo + '/releases?per_page=100', 'gh:' + a.repo + ':/releases?per_page=100');
      if (a.dossier) l.maj = versionsDe(a, v)[0]?.published_at;
      l.dl = versionsDe(a, v).reduce((s, x) => s + (x.assets || []).reduce((y, f) => y + f.download_count, 0), 0);
    } catch {}
    return l;
  }));
  L.sort((x, y) => (y.dl || 0) - (x.dl || 0) || (y.vu || 0) - (x.vu || 0));
  const som = k => L.reduce((s, l) => s + (l[k] || 0), 0);
  document.getElementById('st-dl').textContent = nf(som('dl'));
  document.getElementById('st-etoiles').textContent = nf(som('et'));
  const max = Math.max(1, ...L.map(l => l.dl || 0));
  document.getElementById('st-lignes').innerHTML = L.map(l => '<tr><td><a href="' + lienApp(l.a) + '">' + esc(l.a.nom) + '</a><small>' + TYPES[l.a.type] + '</small></td><td><span class="st-barre"><i style="width:' + Math.round((l.dl || 0) / max * 100) + '%"></i></span>' + (l.dl == null ? '—' : nf(l.dl)) + '</td><td>' + (l.et == null ? '—' : nf(l.et)) + '</td><td>' + (l.vu == null ? '—' : nf(l.vu)) + '</td><td>' + (l.maj ? new Date(l.maj).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }) : '—') + '</td></tr>').join('');
})();
</script>`), { titre: 'Stats MyBlackWhite · visites, téléchargements et étoiles en direct', desc: 'Les chiffres réels de MyBlackWhite : visites du site, téléchargements et étoiles GitHub de chaque appli, mis à jour en direct.', url: 'stats.html' }));

// 4. sitemap.xml et robots.txt
const jour = new Date().toISOString().slice(0, 10);
const urls = ['', 'applis.html', 'kalvessor.html', 'videos.html', 'tutos.html', 'stats.html', 'demo/', 'limpide/', ...apps.map(fichierApp), ...TUTOS.map(u => u.slug + '.html')];
ecrire('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${SITE}${u}</loc><lastmod>${jour}</lastmod></url>`).join('\n')}\n</urlset>\n`);
ecrire('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
console.log(`${apps.length} fiches, ${urls.length} URL dans le sitemap.`);
await import('./version.mjs');
