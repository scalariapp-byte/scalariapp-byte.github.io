// Tableau de bord Discord : visites (GoatCounter) et téléchargements (releases GitHub).
// Lancé toutes les 30 min par .github/workflows/discord-stats.yml.
// Anonyme : seulement des totaux par page, aucune adresse IP ni identifiant de visiteur.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { tableauHTML, bilanHTML, LARGEUR, HAUTEUR, BILAN_L, BILAN_H } from './tableau.mjs';

const GC = process.env.GC_URL || 'https://myblackwhite.goatcounter.com/api/v0';
const SITE = 'https://scalariapp-byte.github.io';
const OWNER = 'scalariapp-byte';
// Nettoie un secret collé avec des espaces, retours à la ligne ou guillemets.
const propre = v => (v || '').trim().replace(/^["'<]+|["'>]+$/g, '').trim();
const { GITHUB_TOKEN, STATE_FILE = 'state.json' } = process.env;
const GOATCOUNTER_TOKEN = propre(process.env.GOATCOUNTER_TOKEN);
const webhook = nom => propre(process.env[nom]).replace(/\?.*$/, '').replace(/\/+$/, '');
const DISCORD_WEBHOOK = webhook('DISCORD_WEBHOOK');
// Salon du tableau de bord (facultatif) : sinon, même salon que les messages d'activité.
const TABLEAU_WEBHOOK = webhook('DISCORD_WEBHOOK_TABLEAU') || DISCORD_WEBHOOK;
// Salon des annonces (facultatif) : nouvelles versions et paliers de téléchargements.
const ANNONCES_WEBHOOK = webhook('DISCORD_WEBHOOK_ANNONCES') || DISCORD_WEBHOOK;
if (!DISCORD_WEBHOOK) { console.log('Secret DISCORD_WEBHOOK absent : rien à faire.'); process.exit(0); }
for (const [nom, v] of [['DISCORD_WEBHOOK', DISCORD_WEBHOOK], ['DISCORD_WEBHOOK_TABLEAU', TABLEAU_WEBHOOK], ['DISCORD_WEBHOOK_ANNONCES', ANNONCES_WEBHOOK]])
  if (!/^https:\/\/(\w+\.)?discord(app)?\.com\/api\/webhooks\/\d+\/[\w-]+$/.test(v) && !process.env.GC_URL) {
    console.log(`::error::Le secret ${nom} n'est pas une URL de webhook Discord (${v.length} caractères, ${v.startsWith("http") ? "c'est une adresse web, mais pas celle d'un webhook" : "ce n'est pas une adresse web"}). ` +
      "Il doit commencer par https://discord.com/api/webhooks/ : Modifier le salon → Intégrations → Webhooks → Copier l'URL du webhook.");
    process.exit(1);
  }
const idHook = u => u.match(/webhooks\/(\d+)/)?.[1] || u;
let gcErreur = false;

const state = (() => { try { return JSON.parse(readFileSync(STATE_FILE, 'utf8')); } catch { return {}; } })();
const now = new Date();
const heure = d => { const x = new Date(d); x.setUTCMinutes(0, 0, 0); return x; };
const iso = d => new Date(d).toISOString().replace(/\.\d+Z$/, 'Z');
const ilYa = j => heure(now.getTime() - j * 864e5);
const nb = n => n.toLocaleString('fr-FR');

async function gc(chemin, params = {}) {
  if (!GOATCOUNTER_TOKEN || gcErreur) return null;
  const u = new URL(GC + chemin);
  for (const [k, v] of Object.entries(params)) u.searchParams.set(k, v);
  const r = await fetch(u, { headers: { Authorization: `Bearer ${GOATCOUNTER_TOKEN}`, 'Content-Type': 'application/json' } });
  if (r.status === 429) { await new Promise(s => setTimeout(s, 3000)); return gc(chemin, params); }
  if (r.status === 401 || r.status === 403) {
    if (!gcErreur) console.log("::warning::Clé GoatCounter refusée (" + (await r.text()) + ") : vérifie le secret GOATCOUNTER_TOKEN (Settings → API sur GoatCounter, permission « Read statistics »). Les téléchargements sont quand même envoyés.");
    gcErreur = true; return null;
  }
  if (r.status === 404) return null;                          // aucune visite sur la période
  if (!r.ok) { console.log(`GoatCounter ${chemin} : HTTP ${r.status} ${await r.text()}`); return null; }
  return r.json();
}
const pages = async (debut, fin = now, limit = 100) =>
  ((await gc('/stats/hits', { start: iso(debut), end: iso(fin), limit }))?.hits || []).filter(h => !h.event);
const totalP = (debut, fin = now) => gc('/stats/total', { start: iso(debut), end: iso(fin) });
const total = async (debut, fin = now) => (await totalP(debut, fin))?.total ?? null;
const top = async (quoi, debut, limit = 5) => (await gc(`/stats/${quoi}`, { start: iso(debut), end: iso(now), limit }))?.stats || [];

// Applis téléchargeables : lues dans assets/apps.js
function applis() {
  const src = readFileSync('assets/apps.js', 'utf8');
  const out = [];
  for (const bloc of src.split(/\bid:\s*'/).slice(1)) {
    const repo = bloc.match(/repo:\s*'([^']+)'/)?.[1], nom = bloc.match(/nom:\s*'([^']+)'/)?.[1], dossier = bloc.match(/dossier:\s*'([^']+)'/)?.[1];
    const cle = dossier?.split('/').pop() || repo;          // clé de l'appli dans l'état : un dépôt commun en contient plusieurs
    const id = bloc.split("'")[0], page = bloc.match(/page:\s*'([^']+)'/)?.[1] || `appli-${id}.html`;
    if (repo && nom && /telecharger:\s*true/.test(bloc.split(/\n\s*\},?\s*\n/)[0]) && !out.some(a => a.cle === cle)) out.push({ repo, dossier, cle, nom, id, page });
  }
  return out;
}
async function telechargements({ repo, dossier, cle }) {
  let n = 0, derniere = null;
  for (let p = 1; p < 10; p++) {
    const r = await fetch(`${process.env.GH_API || 'https://api.github.com'}/repos/${OWNER}/${repo}/releases?per_page=100&page=${p}`,
      { headers: { Accept: 'application/vnd.github+json', ...(GITHUB_TOKEN && { Authorization: `Bearer ${GITHUB_TOKEN}` }) } });
    if (!r.ok) return null;
    const page = await r.json(), rel = dossier ? page.filter(x => x.tag_name.startsWith(cle + '-')) : page;
    derniere ||= rel.find(x => !x.draft) && (x => ({ id: x.id, tag: x.tag_name, titre: x.name, corps: x.body || '', url: x.html_url, date: x.published_at }))(rel.find(x => !x.draft));
    for (const x of rel) for (const a of x.assets || []) if (!/sha256|\.txt$/i.test(a.name)) n += a.download_count;
    if (page.length < 100) break;
  }
  return { n, derniere };
}

async function discord(corps, id, image, hook = DISCORD_WEBHOOK, fichier = 'tableau.png') {
  const url = id ? `${hook}/messages/${id}` : `${hook}?wait=true`;
  const json = { allowed_mentions: { parse: [] }, ...corps, ...(image && { attachments: [{ id: 0, filename: fichier }] }) };
  let body = JSON.stringify(json), headers = { 'Content-Type': 'application/json' };
  if (image) {                                                    // image jointe : envoi en multipart
    body = new FormData(); headers = {};
    body.append('payload_json', JSON.stringify(json));
    body.append('files[0]', new Blob([image], { type: 'image/png' }), fichier);
  }
  const r = await fetch(url, { method: id ? 'PATCH' : 'POST', headers, body });
  if (id && r.status === 404) return discord(corps, null, image, hook, fichier); // message supprimé : on en recrée un
  if (!r.ok) throw new Error(`Discord HTTP ${r.status} ${await r.text()}`);
  return (await r.json()).id;
}

// HTML → PNG avec Chrome sans interface (déjà installé sur les machines GitHub Actions).
function rendre(html, l = LARGEUR, h = HAUTEUR) {
  const chrome = [process.env.CHROME, '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(c => c && existsSync(c));
  if (!chrome) { console.log('::warning::Chrome introuvable : tableau envoyé en texte.'); return null; }
  const f = join(tmpdir(), 'tableau.html'), png = join(tmpdir(), 'tableau.png');
  writeFileSync(f, html);
  try {
    execFileSync(chrome, ['--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2',
      `--window-size=${l},${h}`, '--virtual-time-budget=4000', `--screenshot=${png}`, `file://${f}`], { stdio: 'pipe', timeout: 60000 });
    return readFileSync(png);
  } catch (e) { console.log('::warning::Rendu de l\'image impossible : ' + String(e.stderr || e.message).slice(0, 300)); return null; }
}

const lien = p => `[${p.path === '/' ? 'Accueil' : (p.title || p.path).slice(0, 60)}](${SITE}${p.path})`;
const liste = (xs, f, vide = '—') => xs.length ? xs.map(f).join('\n') : vide;

// 1. Activité depuis le dernier passage
const hCour = heure(now);
const hPrec = state.heure ? new Date(state.heure) : hCour;
const vues = await pages(hPrec);
const deja = state.heure === iso(hCour) || state.heure === iso(hPrec) ? (state.vus || {}) : {};
const nouvelles = vues.map(p => ({ ...p, n: p.count - (deja[p.path] || 0) })).filter(p => p.n > 0).sort((a, b) => b.n - a.n);
const vusMaintenant = hPrec.getTime() === hCour.getTime() ? vues : await pages(hCour);
state.heure = iso(hCour);
state.vus = Object.fromEntries(vusMaintenant.map(p => [p.path, p.count]));

const apps = applis();
const dl = {}, versions = {};
for (const a of apps) { const t = await telechargements(a); if (t) { dl[a.cle] = t.n; if (t.derniere) versions[a.cle] = t.derniere; } }
const premierPassage = !state.dl;
const avant = { ...state.dl };
const nouveauxDl = premierPassage ? [] : apps.filter(a => dl[a.cle] > (avant[a.cle] ?? dl[a.cle])).map(a => ({ ...a, n: dl[a.cle] - avant[a.cle] }));
const jour = iso(now).slice(0, 10);
if (state.jour !== jour) { state.jour = jour; state.dlJour = { ...(state.dl || dl) }; }
state.dl = { ...state.dl, ...dl };
state.dlSemaine ||= { ...state.dl };

// Activité regroupée : un seul message par heure au maximum
const attente = state.attente || { pages: {}, dl: {} };
for (const p of nouvelles) { const x = attente.pages[p.path] ||= { n: 0, title: p.title }; x.n += p.n; }
for (const a of nouveauxDl) attente.dl[a.cle] = (attente.dl[a.cle] || 0) + a.n;
state.attente = attente;
const enAttente = Object.keys(attente.pages).length + Object.keys(attente.dl).length;
if (!premierPassage && enAttente && state.activiteHeure !== iso(hCour)) {
  const pg = Object.entries(attente.pages).map(([path, x]) => ({ path, title: x.title, n: x.n })).sort((a, b) => b.n - a.n);
  const ds = apps.filter(a => attente.dl[a.cle]).map(a => ({ ...a, n: attente.dl[a.cle] })).sort((a, b) => b.n - a.n);
  const visiteurs = pg.reduce((s, p) => s + p.n, 0);
  const fields = [];
  if (pg.length) fields.push({ name: `👀 ${nb(visiteurs)} visite${visiteurs > 1 ? 's' : ''}`, value: liste(pg.slice(0, 10), p => `**${p.n}** · ${lien(p)}`).slice(0, 1024) });
  if (ds.length) fields.push({ name: '⬇️ Téléchargements', value: liste(ds, a => `**+${a.n}** · ${a.nom}`).slice(0, 1024) });
  await discord({ embeds: [{ title: 'Activité sur le site', color: 0xe0262b, fields, footer: { text: 'Regroupé : un message par heure au maximum' }, timestamp: iso(now) }] });
  state.attente = { pages: {}, dl: {} };
  state.activiteHeure = iso(hCour);
}

// Nouvelles versions : annonce dès qu'une release sort sur GitHub (pas les anciennes)
const notes = t => t.replace(/\r/g, '').replace(/^#{1,6}\s*(.+)$/gm, '**$1**').replace(/<!--[\s\S]*?-->/g, '').trim().slice(0, 1500) || 'Nouvelle version disponible.';
if (state.versions) for (const a of apps) {
  const v = versions[a.cle];
  if (a.dossier && !state.versions[a.cle]) continue;        // appli qui vient d'arriver dans le dépôt commun : version déjà connue
  if (!v || state.versions[a.cle] === v.id || now - new Date(v.date) > 7 * 864e5) continue;
  await discord({ embeds: [{ author: { name: 'Nouvelle version' }, title: `🚀 ${a.nom} ${v.tag}`.slice(0, 256), url: `${SITE}/${a.page}`, color: 0xe0262b,
    description: (v.titre && v.titre !== v.tag ? `**${v.titre}**\n\n` : '') + notes(v.corps),
    fields: [{ name: '⬇️ Télécharger', value: `[Page de l'appli](${SITE}/${a.page}) · [Voir sur GitHub](${v.url})` }],
    footer: { text: 'MyBlackWhite' }, timestamp: v.date }] }, null, null, ANNONCES_WEBHOOK);
}
state.versions = { ...state.versions, ...Object.fromEntries(Object.entries(versions).map(([r, v]) => [r, v.id])) };

// Paliers de téléchargements : 10, 25, 50, 100…
const PALIERS = [10, 25, 50, 100, 150, 200, 250, 500, 750, 1000, 1500, 2000, 5000, 10000, 25000, 50000, 100000];
const franchi = (x, y) => PALIERS.filter(p => x < p && y >= p).pop();
const somme = o => Object.values(o).reduce((s, n) => s + n, 0);
if (!premierPassage) {
  const fetes = apps.map(a => ({ a, p: avant[a.cle] != null && franchi(avant[a.cle], dl[a.cle] ?? 0) })).filter(x => x.p)
    .map(({ a, p }) => `🎉 **${a.nom}** passe les **${nb(p)}** téléchargements !`);
  const pt = franchi(somme(avant), somme(state.dl));
  if (pt) fetes.push(`🏆 **${nb(pt)}** téléchargements au total sur toutes les applis !`);
  if (fetes.length) await discord({ embeds: [{ title: 'Nouveau palier', color: 0xe0262b, description: fetes.join('\n') + '\n\nMerci à tous ❤️', timestamp: iso(now) }] }, null, null, ANNONCES_WEBHOOK);
}

// 2. Tableau de bord : une image, dans un seul message mis à jour à chaque passage
const paris = d => new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', dateStyle: 'medium', timeStyle: 'short' }).format(d);
const partsParis = d => Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' }).formatToParts(d).map(p => [p.type, p.value]));
const minuitUTC = j => { const x = new Date(now.getTime() - j * 864e5); x.setUTCHours(0, 0, 0, 0); return x; };
const ok = GOATCOUNTER_TOKEN && !gcErreur;
const [s30, v24p, v7p, v30p, top7, refs, pays, sys] = ok ? await Promise.all([
  totalP(minuitUTC(29)), total(ilYa(2), ilYa(1)), total(ilYa(14), ilYa(7)), total(ilYa(60), ilYa(30)),
  pages(ilYa(7), now, 5), top('toprefs', ilYa(7)), top('locations', ilYa(7)), top('systems', ilYa(7), 4)]) : [];
const [v24, v7, v30] = ok ? await Promise.all([total(ilYa(1)), total(ilYa(7)), total(ilYa(30))]) : [];
const statsJour = s30?.stats || [];
const parJour = Object.fromEntries(statsJour.map(x => [x.day, x.daily]));
const jours = Array.from({ length: 30 }, (_, i) => { const day = iso(minuitUTC(29 - i)).slice(0, 10); return { day, n: parJour[day] || 0 }; });
// Heures d'aujourd'hui, à l'heure de Paris (GoatCounter compte en UTC)
const pNow = partsParis(now), jourParis = `${pNow.year}-${pNow.month}-${pNow.day}`, heures = Array(24).fill(0);
for (const x of statsJour.slice(-2)) (x.hourly || []).forEach((n, h) => {
  const p = partsParis(new Date(`${x.day}T${String(h).padStart(2, '0')}:00:00Z`));
  if (`${p.year}-${p.month}-${p.day}` === jourParis) heures[+p.hour] += n;
});
const totalDl = Object.values(dl).reduce((s, n) => s + n, 0);
const dlAuj = apps.reduce((s, a) => s + Math.max(0, (dl[a.cle] ?? 0) - (state.dlJour?.[a.cle] ?? dl[a.cle] ?? 0)), 0);
const nomPage = p => p.path === '/' ? 'Accueil' : ((p.title || '').split(/\s+[·|–]\s+/)[0].replace(/MyBlackWhite/i, '').trim() || p.path);
const donnees = {
  maj: paris(now),
  kpi: { v24, v24p, v7, v7p, v30, v30p, dl: totalDl, dlJour: dlAuj },
  jours, heures, heureCourante: +pNow.hour,
  applis: apps.filter(a => dl[a.cle] != null).map(a => ({ nom: a.nom, n: dl[a.cle], jour: dl[a.cle] - (state.dlJour?.[a.cle] ?? dl[a.cle]) })).sort((a, b) => b.n - a.n),
  pages: (top7 || []).map(p => ({ nom: nomPage(p), n: p.count })),
  refs: (refs || []).map(r => ({ nom: r.name || 'Accès direct', n: r.count })),
  pays: (pays || []).map(r => ({ nom: r.name || 'Inconnu', n: r.count })),
  systemes: (sys || []).map(r => ({ nom: r.name || 'Inconnu', n: r.count })),
};
const image = rendre(tableauHTML(donnees));
const resume = ok ? `👀 **${nb(v24 ?? 0)}** visiteurs en 24 h · **${nb(v7 ?? 0)}** en 7 jours · ⬇️ **${nb(totalDl)}** téléchargements${dlAuj ? ` (+${dlAuj} aujourd'hui)` : ''}`
  : `⚠️ ${gcErreur ? 'Clé GoatCounter refusée : vérifie le secret GOATCOUNTER_TOKEN.' : 'Ajoute le secret GOATCOUNTER_TOKEN pour voir les visites.'} · ⬇️ **${nb(totalDl)}** téléchargements`;
// Changement de salon : on efface l'ancien tableau et on en publie un nouveau dans le bon salon.
const hookAvant = state.tableauHook || idHook(DISCORD_WEBHOOK);
if (state.tableau && hookAvant !== idHook(TABLEAU_WEBHOOK)) {
  const ancien = [DISCORD_WEBHOOK, TABLEAU_WEBHOOK].find(u => idHook(u) === hookAvant);
  if (ancien) await fetch(`${ancien}/messages/${state.tableau}`, { method: 'DELETE' }).catch(() => {});
  delete state.tableau;
}
// Avec l'image : envoyée seule, sans cadre, pour qu'elle prenne toute la largeur de l'écran.
let corps;
if (image) corps = { content: `📊 **Tableau de bord MyBlackWhite** · mis à jour toutes les 30 min\n${resume}`, embeds: [] };
else corps = { content: '', embeds: [{ title: '📊 Tableau de bord MyBlackWhite', url: SITE, color: 0xe0262b, description: resume,
  fields: [{ name: '⬇️ Téléchargements', value: liste(donnees.applis, a => `**${nb(a.n)}** · ${a.nom}`).slice(0, 1024) }],
  footer: { text: 'Mis à jour toutes les 30 min · statistiques anonymes' }, timestamp: iso(now) }] };
state.tableau = await discord(corps, state.tableau, image, TABLEAU_WEBHOOK);
state.tableauHook = idHook(TABLEAU_WEBHOOK);

// 3. Bilan de la semaine : chaque lundi à partir de 9 h (Paris), un nouveau message dans le salon du tableau
const lundi = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', weekday: 'short' }).format(now) === 'Mon';
if ((lundi && +pNow.hour >= 9 && state.bilan !== jourParis) || process.env.BILAN_FORCE) {
  const sem = jours.slice(-8, -1), prec = jours.slice(-15, -8);
  const gagnes = apps.map(a => ({ nom: a.nom, n: Math.max(0, (dl[a.cle] ?? 0) - (state.dlSemaine?.[a.cle] ?? dl[a.cle] ?? 0)) })).sort((a, b) => b.n - a.n);
  const jourCourt = d => new Date(d + 'T12:00:00Z').toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', timeZone: 'UTC' });
  const db = {
    periode: `${jourCourt(sem[0].day)} → ${jourCourt(sem[6].day)}`,
    visiteurs: sem.reduce((s, j) => s + j.n, 0), visiteursPrec: ok ? prec.reduce((s, j) => s + j.n, 0) : null,
    jours: sem.map(j => ({ nom: new Date(j.day + 'T12:00:00Z').toLocaleDateString('fr-FR', { weekday: 'short', timeZone: 'UTC' }).replace('.', ''), n: j.n })),
    joursPrec: prec.map(j => j.n),
    dlGagnes: gagnes.reduce((s, a) => s + a.n, 0), dlTotal: totalDl, applis: gagnes.filter(a => a.n > 0),
    pages: donnees.pages, refs: donnees.refs, pays: donnees.pays,
  };
  const img = rendre(bilanHTML(db), BILAN_L, BILAN_H);
  const texte = `🗓️ **Bilan de la semaine** · ${db.periode}\n👀 **${nb(db.visiteurs)}** visiteurs · ⬇️ **+${nb(db.dlGagnes)}** téléchargements` +
    (gagnes[0]?.n ? ` · 🏅 ${gagnes[0].nom} (+${nb(gagnes[0].n)})` : '');
  await discord({ content: texte }, null, img, TABLEAU_WEBHOOK, 'bilan.png');
  if (process.env.APERCU) writeFileSync(process.env.APERCU.replace(/\.png$/, '-bilan.png'), img || '');
  state.bilan = jourParis;
  state.dlSemaine = { ...state.dl };
}
if (process.env.APERCU) writeFileSync(process.env.APERCU, image || '');

writeFileSync(STATE_FILE, JSON.stringify(state, null, 1));
console.log(`OK : ${nouvelles.length} page(s) visitée(s), ${nouveauxDl.length} appli(s) téléchargée(s).`);
