// Tableau de bord Discord : visites (GoatCounter) et téléchargements (releases GitHub).
// Lancé toutes les 30 min par .github/workflows/discord-stats.yml.
// Anonyme : seulement des totaux par page, aucune adresse IP ni identifiant de visiteur.
import { readFileSync, writeFileSync } from 'node:fs';

const GC = process.env.GC_URL || 'https://myblackwhite.goatcounter.com/api/v0';
const SITE = 'https://scalariapp-byte.github.io';
const OWNER = 'scalariapp-byte';
// Nettoie un secret collé avec des espaces, retours à la ligne ou guillemets.
const propre = v => (v || '').trim().replace(/^["'<]+|["'>]+$/g, '').trim();
const { GITHUB_TOKEN, STATE_FILE = 'state.json' } = process.env;
const GOATCOUNTER_TOKEN = propre(process.env.GOATCOUNTER_TOKEN);
const DISCORD_WEBHOOK = propre(process.env.DISCORD_WEBHOOK).replace(/\?.*$/, '').replace(/\/+$/, '');
if (!DISCORD_WEBHOOK) { console.log('Secret DISCORD_WEBHOOK absent : rien à faire.'); process.exit(0); }
if (!/^https:\/\/(\w+\.)?discord(app)?\.com\/api\/webhooks\/\d+\/[\w-]+$/.test(DISCORD_WEBHOOK) && !process.env.GC_URL) {
  console.log(`::error::Le secret DISCORD_WEBHOOK n'est pas une URL de webhook Discord (${DISCORD_WEBHOOK.length} caractères, ${DISCORD_WEBHOOK.startsWith("http") ? "c'est une adresse web, mais pas celle d'un webhook" : "ce n'est pas une adresse web"}). ` +
    "Il doit commencer par https://discord.com/api/webhooks/ : Paramètres du serveur → Intégrations → Webhooks → Copier l'URL du webhook.");
  process.exit(1);
}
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
const total = async debut => (await gc('/stats/total', { start: iso(debut), end: iso(now) }))?.total ?? null;
const top = async (quoi, debut, limit = 5) => (await gc(`/stats/${quoi}`, { start: iso(debut), end: iso(now), limit }))?.stats || [];

// Applis téléchargeables : lues dans assets/apps.js
function applis() {
  const src = readFileSync('assets/apps.js', 'utf8');
  const out = [];
  for (const bloc of src.split(/\bid:\s*'/).slice(1)) {
    const repo = bloc.match(/repo:\s*'([^']+)'/)?.[1], nom = bloc.match(/nom:\s*'([^']+)'/)?.[1];
    if (repo && nom && /telecharger:\s*true/.test(bloc.split(/\n\s*\},?\s*\n/)[0]) && !out.some(a => a.repo === repo)) out.push({ repo, nom });
  }
  return out;
}
async function telechargements(repo) {
  let n = 0;
  for (let p = 1; p < 10; p++) {
    const r = await fetch(`${process.env.GH_API || 'https://api.github.com'}/repos/${OWNER}/${repo}/releases?per_page=100&page=${p}`,
      { headers: { Accept: 'application/vnd.github+json', ...(GITHUB_TOKEN && { Authorization: `Bearer ${GITHUB_TOKEN}` }) } });
    if (!r.ok) return null;
    const rel = await r.json();
    for (const x of rel) for (const a of x.assets || []) if (!/sha256|\.txt$/i.test(a.name)) n += a.download_count;
    if (rel.length < 100) break;
  }
  return n;
}

async function discord(corps, id) {
  const url = id ? `${DISCORD_WEBHOOK}/messages/${id}` : `${DISCORD_WEBHOOK}?wait=true`;
  const r = await fetch(url, { method: id ? 'PATCH' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ allowed_mentions: { parse: [] }, ...corps }) });
  if (id && r.status === 404) return discord(corps);            // message supprimé : on en recrée un
  if (!r.ok) throw new Error(`Discord HTTP ${r.status} ${await r.text()}`);
  return (await r.json()).id;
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
const dl = {};
for (const a of apps) { const n = await telechargements(a.repo); if (n !== null) dl[a.repo] = n; }
const premierPassage = !state.dl;
const nouveauxDl = premierPassage ? [] : apps.filter(a => dl[a.repo] > (state.dl[a.repo] ?? dl[a.repo])).map(a => ({ ...a, n: dl[a.repo] - state.dl[a.repo] }));
const jour = iso(now).slice(0, 10);
if (state.jour !== jour) { state.jour = jour; state.dlJour = { ...(state.dl || dl) }; }
state.dl = { ...state.dl, ...dl };

if (!premierPassage && (nouvelles.length || nouveauxDl.length)) {
  const visiteurs = nouvelles.reduce((s, p) => s + p.n, 0);
  const fields = [];
  if (nouvelles.length) fields.push({ name: `👀 ${nb(visiteurs)} visite${visiteurs > 1 ? 's' : ''}`, value: liste(nouvelles.slice(0, 10), p => `**${p.n}** · ${lien(p)}`).slice(0, 1024) });
  if (nouveauxDl.length) fields.push({ name: '⬇️ Téléchargements', value: liste(nouveauxDl, a => `**+${a.n}** · ${a.nom}`).slice(0, 1024) });
  await discord({ embeds: [{ title: 'Nouvelle activité sur le site', color: 0xe0262b, fields, timestamp: iso(now) }] });
}

// 2. Tableau de bord (un seul message, mis à jour à chaque passage)
const [t1, t7, t30, top7, refs, pays, sys] = await Promise.all([
  total(ilYa(1)), total(ilYa(7)), total(ilYa(30)), pages(ilYa(7), now, 5), top('toprefs', ilYa(7)), top('locations', ilYa(7)), top('systems', ilYa(7), 4)]);
const totalDl = Object.values(dl).reduce((s, n) => s + n, 0);
const parAppli = apps.filter(a => dl[a.repo] != null).sort((a, b) => dl[b.repo] - dl[a.repo])
  .map(a => { const j = dl[a.repo] - (state.dlJour?.[a.repo] ?? dl[a.repo]); return `**${nb(dl[a.repo])}** · ${a.nom}${j > 0 ? ` (+${j} aujourd'hui)` : ''}`; });
const fields = GOATCOUNTER_TOKEN && !gcErreur ? [
  { name: '👀 Visiteurs', value: `24 h : **${nb(t1 ?? 0)}** · 7 jours : **${nb(t7 ?? 0)}** · 30 jours : **${nb(t30 ?? 0)}**` },
  { name: '📄 Pages les plus vues (7 j)', value: liste(top7, p => `**${nb(p.count)}** · ${lien(p)}`), inline: false },
  { name: '🔗 Venus de (7 j)', value: liste(refs, r => `**${nb(r.count)}** · ${r.name || 'Accès direct'}`), inline: true },
  { name: '🌍 Pays (7 j)', value: liste(pays, r => `**${nb(r.count)}** · ${r.name || 'Inconnu'}`), inline: true },
  { name: '📱 Systèmes (7 j)', value: liste(sys, r => `**${nb(r.count)}** · ${r.name || 'Inconnu'}`), inline: true },
] : [{ name: '👀 Visites', value: gcErreur ? '⚠️ Clé GoatCounter refusée : vérifie le secret GOATCOUNTER_TOKEN.' : 'Ajoute le secret GOATCOUNTER_TOKEN pour voir les visites.' }];
fields.push({ name: `⬇️ Téléchargements (total : ${nb(totalDl)})`, value: liste(parAppli, x => x).slice(0, 1024) });
state.tableau = await discord({ embeds: [{ title: '📊 Tableau de bord MyBlackWhite', url: SITE, color: 0x0b0b0a, fields,
  footer: { text: 'Mis à jour toutes les 30 min · statistiques anonymes' }, timestamp: iso(now) }] }, state.tableau);

writeFileSync(STATE_FILE, JSON.stringify(state, null, 1));
console.log(`OK : ${nouvelles.length} page(s) visitée(s), ${nouveauxDl.length} appli(s) téléchargée(s).`);
