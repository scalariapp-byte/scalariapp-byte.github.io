// Image du tableau de bord Discord (HTML rendu en PNG par Chrome sans interface).
// Style du site : planche contact, film noir, papier, une seule couleur : le rouge.
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

// Format vertical pensé pour le téléphone : l'image remplit la largeur de l'écran dans Discord.
export const LARGEUR = 1080, HAUTEUR = 1920;
export const BILAN_L = 1080, BILAN_H = 1350;
const FOND = '#0b0b0a', CARTE = '#151514', PAPIER = '#ecebe7', GRIS = '#9b9a95', TRAIT = '#2a2a28', ROUGE = '#e0262b';

const nb = n => (n ?? 0).toLocaleString('fr-FR');
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const court = (s, n) => (s = String(s ?? '')).length > n ? s.slice(0, n - 1) + '…' : s;

// Variation par rapport à la période précédente : flèche + texte (jamais la couleur seule).
function evolution(act, prec) {
  if (prec == null || act == null) return '';
  if (!prec) return act ? `<span class="evo">▲ nouveau</span>` : '';
  const p = Math.round((act - prec) / prec * 100);
  return `<span class="evo">${p > 0 ? '▲ +' : p < 0 ? '▼ ' : '= '}${p}&nbsp;%</span>`;
}

// Colonnes verticales : 4 px arrondis en haut, carrées à la base, épaisseur ≤ 24 px.
function colonnes(valeurs, { l, h, etiquettes = [], accent = -1, moyenne = false }) {
  const max = Math.max(1, ...valeurs), pas = l / valeurs.length, ep = Math.min(24, pas - 3);
  const y = v => h - (v / max) * (h - 24);
  let s = `<line x1="0" x2="${l}" y1="${h}" y2="${h}" stroke="${TRAIT}"/>`;
  valeurs.forEach((v, i) => {
    const x = i * pas + (pas - ep) / 2, top = y(v), hh = h - top;
    if (hh > 0) s += `<path d="M${x},${h}V${top + Math.min(4, hh)}q0,-${Math.min(4, hh)} ${Math.min(4, ep / 2)},-${Math.min(4, hh)}h${ep - 2 * Math.min(4, ep / 2)}q${Math.min(4, ep / 2)},0 ${Math.min(4, ep / 2)},${Math.min(4, hh)}V${h}Z" fill="${i === accent ? ROUGE : PAPIER}" opacity="${i === accent ? 1 : .82}"/>`;
    if (etiquettes[i]) { const bord = i === 0 ? ['start', x] : i === valeurs.length - 1 ? ['end', x + ep] : ['middle', x + ep / 2];
      s += `<text x="${bord[1]}" y="${h + 20}" class="ax" text-anchor="${bord[0]}">${etiquettes[i]}</text>`; }
  });
  if (moyenne && valeurs.length) {
    const m = valeurs.reduce((a, b) => a + b, 0) / valeurs.length, ym = y(m);
    s += `<line x1="0" x2="${l}" y1="${ym}" y2="${ym}" stroke="${GRIS}" stroke-width="1.5" stroke-dasharray="6 4"/>
      <text x="4" y="${ym - 9}" class="ax halo">moyenne ${nb(Math.round(m))}</text>`;
  }
  const iMax = valeurs.indexOf(Math.max(...valeurs));
  if (valeurs[iMax] > 0) s += `<text x="${iMax * pas + pas / 2}" y="${y(valeurs[iMax]) - 8}" class="val" text-anchor="middle">${nb(valeurs[iMax])}</text>`;
  return `<svg width="${l}" height="${h + 28}" viewBox="0 0 ${l} ${h + 28}">${s}</svg>`;
}

// Classement : nom, valeur, barre fine proportionnelle.
function classement(items, n = 6, extra = () => '') {
  if (!items.length) return `<p class="vide">Pas encore de données</p>`;
  const max = Math.max(1, ...items.map(x => x.n));
  return `<ol class="rang">${items.slice(0, n).map(x => `<li><div class="lg"><span>${esc(court(x.nom, 22))}</span><b>${nb(x.n)}${extra(x)}</b></div>
    <i style="width:${Math.max(2, x.n / max * 100)}%"></i></li>`).join('')}</ol>`;
}

// En-tête commun (polices et styles) du tableau et du bilan.
function tete(l, h) {
  const racine = pathToFileURL(resolve('assets/fonts')).href;
  return `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><style>
@font-face{font-family:Archivo;font-weight:100 900;font-stretch:62% 125%;src:url("${racine}/archivo-latin.woff2") format("woff2")}
@font-face{font-family:Marker;src:url("${racine}/permanent-marker-400-latin.woff2") format("woff2")}
*{box-sizing:border-box;margin:0}
body{width:${l}px;height:${h}px;background:${FOND};color:${PAPIER};font:20px/1.35 Archivo,system-ui,sans-serif;overflow:hidden;position:relative}
.perfo{display:flex;justify-content:space-between;padding:0 12px;height:12px;margin:14px 0}
.perfo span{width:14px;height:10px;border-radius:2px;background:${PAPIER};opacity:.9}
.page{padding:0 32px}
header{display:flex;align-items:flex-end;justify-content:space-between;margin:10px 0 20px}
h1{font-stretch:62%;font-weight:900;font-size:84px;line-height:.86;text-transform:uppercase;letter-spacing:-.01em}
h1 small{display:block;font-size:17px;font-stretch:75%;font-weight:700;letter-spacing:.2em;color:${ROUGE};margin-bottom:12px}
.maj{text-align:right;color:${GRIS};font-stretch:75%;font-weight:700;letter-spacing:.14em;text-transform:uppercase;font-size:16px}
.maj b{display:block;color:${PAPIER};font-size:28px;letter-spacing:.03em;margin-top:2px}
.direct{font-family:Marker;color:${ROUGE};font-size:30px;transform:rotate(-6deg);display:block;margin-bottom:6px;letter-spacing:0;text-transform:none}
.grille{display:grid;gap:14px;margin-top:14px}
.carte{background:${CARTE};border-radius:3px;padding:18px 22px 20px;position:relative;min-width:0}
.num{font-stretch:75%;font-weight:700;font-size:14px;letter-spacing:.16em;color:${ROUGE}}
h3{font-stretch:62%;font-weight:900;font-size:30px;text-transform:uppercase;margin:2px 0 12px;letter-spacing:.01em;white-space:nowrap}
h3 em{font-style:normal;color:${GRIS};font-size:18px;font-stretch:75%;font-weight:700;letter-spacing:.06em}
.kpi .gros{font-stretch:62%;font-weight:900;font-size:96px;line-height:.9}
.kpi .sous{color:${GRIS};font-size:18px;margin-top:8px;font-weight:600}
.evo{color:${PAPIER};margin-right:8px;font-weight:800}
.ax{fill:${GRIS};font:600 15px Archivo,sans-serif}
.halo{paint-order:stroke;stroke:${CARTE};stroke-width:6px;stroke-linejoin:round;fill:${PAPIER}}
.val{fill:${PAPIER};font:800 18px Archivo,sans-serif}
.rang{list-style:none;padding:0;display:grid;gap:11px}
.rang .lg{display:flex;justify-content:space-between;gap:10px;font-size:19px;margin-bottom:5px}
.rang .lg span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rang b{font-weight:800;white-space:nowrap}.rang b small{color:${ROUGE};font-weight:800;margin-left:6px;font-size:inherit}
.rang i{display:block;height:7px;border-radius:0 3px 3px 0;background:${PAPIER};opacity:.82}
.vide{color:${GRIS};font-size:18px}
footer{display:flex;justify-content:space-between;gap:20px;color:${GRIS};font-size:16px;font-weight:600;margin-top:18px}
.demo{position:absolute;top:300px;right:50px;font-family:Marker;color:${ROUGE};font-size:52px;transform:rotate(-10deg);border:4px solid ${ROUGE};padding:2px 18px;border-radius:8px;background:${FOND}}
</style></head><body>`;
}
const perfo = `<div class="perfo">${'<span></span>'.repeat(40)}</div>`;

export function tableauHTML(d) {
  const jours = d.jours.map(j => j.n);
  const etiqJours = d.jours.map((j, i) => (i % 5 === 0 || i === d.jours.length - 1) ? j.day.slice(8, 10) + '/' + j.day.slice(5, 7) : '');
  const heureCour = d.heureCourante ?? 23;
  const etiqHeures = d.heures.map((_, i) => i % 6 === 0 ? `${i}h` : '');
  const kpi = (num, titre, val, prec, sous = '') => `<div class="carte kpi"><span class="num">${num}</span><h3>${titre}</h3>
    <div class="gros">${nb(val)}</div><div class="sous">${evolution(val, prec)}${sous}</div></div>`;
  return `${tete(LARGEUR, HAUTEUR)}
${perfo}
<div class="page">
<header><h1><small>MYBLACKWHITE ▸ MBW 400 NOIR</small>Tableau de bord</h1>
<div class="maj"><span class="direct">en direct</span>Mis à jour<b>${esc(d.maj)}</b></div></header>
<div class="grille" style="grid-template-columns:1fr 1fr">
${kpi('01A', 'Visiteurs · 24 h', d.kpi.v24, d.kpi.v24p, 'vs 24 h avant')}
${kpi('02A', 'Visiteurs · 7 jours', d.kpi.v7, d.kpi.v7p, 'vs 7 jours avant')}
${kpi('03A', 'Visiteurs · 30 jours', d.kpi.v30, d.kpi.v30p, 'vs 30 jours avant')}
<div class="carte kpi"><span class="num">04A</span><h3>Téléchargements</h3><div class="gros">${nb(d.kpi.dl)}</div>
<div class="sous"><span class="evo">${d.kpi.dlJour > 0 ? '▲ +' + nb(d.kpi.dlJour) : '= 0'}</span>aujourd'hui</div></div>
</div>
<div class="grille"><div class="carte"><span class="num">05A</span><h3>Visiteurs par jour <em>· 30 derniers jours</em></h3>${colonnes(jours, { l: 972, h: 220, etiquettes: etiqJours, accent: jours.length - 1, moyenne: true })}</div></div>
<div class="grille" style="grid-template-columns:1fr 1fr">
<div class="carte"><span class="num">06A</span><h3>Téléchargements <em>· par appli</em></h3>${classement(d.applis, 7, x => x.jour > 0 ? `<small>+${nb(x.jour)}</small>` : '')}</div>
<div class="carte"><span class="num">07A</span><h3>Aujourd'hui <em>· par heure</em></h3>${colonnes(d.heures, { l: 456, h: 300, etiquettes: etiqHeures, accent: heureCour })}</div>
</div>
<div class="grille" style="grid-template-columns:1fr 1fr 1fr">
<div class="carte"><span class="num">08A</span><h3>Pages <em>· 7 j</em></h3>${classement(d.pages, 4)}</div>
<div class="carte"><span class="num">09A</span><h3>Venus de <em>· 7 j</em></h3>${classement(d.refs, 4)}</div>
<div class="carte"><span class="num">10A</span><h3>Pays <em>· 7 j</em></h3>${classement(d.pays, 4)}</div>
</div>
<footer><span>Systèmes (7 j) : ${d.systemes.length ? d.systemes.slice(0, 4).map(s => `${esc(s.nom)} ${nb(s.n)}`).join(' · ') : '—'}</span><span>statistiques anonymes · heure de Paris</span></footer>
</div>
${d.demo ? '<div class="demo">données de démo</div>' : ''}
<div style="position:absolute;bottom:0;left:0;right:0">${perfo}</div>
</body></html>`;
}

// Bilan de la semaine (format 4:5) : visiteurs jour par jour face à la semaine d'avant, applis, pages.
export function bilanHTML(d) {
  const max = Math.max(1, ...d.jours.map(j => j.n), ...d.joursPrec), l = 972, h = 350, pas = l / 7, ep = 44;
  const y = v => h - v / max * (h - 30);
  let svg = `<line x1="0" x2="${l}" y1="${h}" y2="${h}" stroke="#2a2a28"/>`;
  d.jours.forEach((j, i) => {
    const x = i * pas + (pas - ep) / 2, p = d.joursPrec[i] ?? 0;
    if (p > 0) svg += `<path d="M${x - 10},${y(p)}h${ep + 20}" stroke="#9b9a95" stroke-width="3" stroke-dasharray="5 4"/>`;
    if (j.n > 0) { const t = y(j.n), r = Math.min(4, h - t);
      svg += `<path d="M${x},${h}V${t + r}q0,-${r} ${r},-${r}h${ep - 2 * r}q${r},0 ${r},${r}V${h}Z" fill="${i === 6 ? '#e0262b' : '#ecebe7'}" opacity="${i === 6 ? 1 : .85}"/>`;
      svg += `<text x="${x + ep / 2}" y="${Math.min(t, p > 0 ? y(p) : t) - 12}" class="val" text-anchor="middle">${nb(j.n)}</text>`; }
    svg += `<text x="${x + ep / 2}" y="${h + 26}" class="ax" text-anchor="middle">${esc(j.nom)}</text>`;
  });
  const evo = d.visiteursPrec == null ? '' : evolution(d.visiteurs, d.visiteursPrec);
  const top = d.applis[0];
  return `${tete(BILAN_L, BILAN_H)}
${perfo}
<div class="page">
<header><h1><small>MYBLACKWHITE ▸ BILAN</small>La semaine</h1>
<div class="maj"><span class="direct">bilan</span>Du<b>${esc(d.periode)}</b></div></header>
<div class="grille" style="grid-template-columns:1fr 1fr 1fr">
<div class="carte kpi"><span class="num">01A</span><h3>Visiteurs</h3><div class="gros">${nb(d.visiteurs)}</div><div class="sous">${evo}vs semaine d'avant</div></div>
<div class="carte kpi"><span class="num">02A</span><h3>Télécharg.</h3><div class="gros">+${nb(d.dlGagnes)}</div><div class="sous"><span class="evo">${nb(d.dlTotal)}</span>au total</div></div>
<div class="carte kpi"><span class="num">03A</span><h3>Top appli</h3><div class="gros" style="font-size:${top && top.nom.length > 9 ? 52 : 78}px;line-height:1.1">${top ? esc(court(top.nom, 16)) : '—'}</div><div class="sous">${top ? `<span class="evo">+${nb(top.n)}</span>cette semaine` : 'pas de téléchargement'}</div></div>
</div>
<div class="grille"><div class="carte"><span class="num">04A</span><h3>Visiteurs par jour <em>· pointillés : semaine d'avant</em></h3><svg width="${l}" height="${h + 34}" viewBox="0 0 ${l} ${h + 34}">${svg}</svg></div></div>
<div class="grille" style="grid-template-columns:1fr 1fr 1fr">
<div class="carte"><span class="num">05A</span><h3>Pages <em>· 7 j</em></h3>${classement(d.pages, 4)}</div>
<div class="carte"><span class="num">06A</span><h3>Venus de <em>· 7 j</em></h3>${classement(d.refs, 4)}</div>
<div class="carte"><span class="num">07A</span><h3>Pays <em>· 7 j</em></h3>${classement(d.pays, 4)}</div>
</div>
<footer><span>Applis de la semaine : ${d.applis.length ? d.applis.slice(0, 4).map(a => `${esc(a.nom)} +${nb(a.n)}`).join(' · ') : '—'}</span><span>statistiques anonymes</span></footer>
</div>
${d.demo ? '<div class="demo">données de démo</div>' : ''}
<div style="position:absolute;bottom:0;left:0;right:0">${perfo}</div>
</body></html>`;
}

export function bilanDemo() {
  const r = (a, b) => Math.round(a + Math.random() * (b - a));
  return { demo: true, periode: '8 déc. → 14 déc.', visiteurs: 412, visiteursPrec: 355,
    jours: ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'].map(nom => ({ nom, n: r(30, 90) })), joursPrec: Array.from({ length: 7 }, () => r(20, 80)),
    dlGagnes: 17, dlTotal: 171, applis: [{ nom: 'Fichiers', n: 9 }, { nom: 'Galerie', n: 5 }, { nom: 'FanficHub', n: 3 }],
    pages: donneesDemo().pages, refs: donneesDemo().refs, pays: donneesDemo().pays };
}

// Données fictives pour prévisualiser la mise en page (affichées avec un tampon « démo »).
export function donneesDemo() {
  const r = (a, b) => Math.round(a + Math.random() * (b - a));
  const auj = new Date();
  const jours = Array.from({ length: 30 }, (_, i) => { const d = new Date(auj - (29 - i) * 864e5); return { day: d.toISOString().slice(0, 10), n: r(20, 90) + (d.getDay() % 6 === 0 ? 40 : 0) }; });
  return {
    demo: true, maj: auj.toLocaleString('fr-FR', { timeZone: 'Europe/Paris', dateStyle: 'medium', timeStyle: 'short' }),
    kpi: { v24: 74, v24p: 61, v7: 412, v7p: 455, v30: 1630, v30p: 1210, dl: 153, dlJour: 4 },
    jours, heures: Array.from({ length: 24 }, (_, h) => h <= 14 ? r(0, 9) + (h > 7 ? 4 : 0) : 0), heureCourante: 14,
    applis: [['Fichiers', 111, 2], ['Galerie', 13, 1], ['Microsoft Store Dev', 11, 0], ['FanficHub', 6, 1], ['Assistant IA', 5, 0], ['Manga Scan', 5, 0], ['Stream Deck', 2, 0]].map(([nom, n, jour]) => ({ nom, n, jour })),
    pages: [['Accueil', 160], ['Fichiers', 92], ['Applis Android', 61], ['Galerie', 40], ['Skills', 22]].map(([nom, n]) => ({ nom, n })),
    refs: [['Accès direct', 180], ['google.com', 95], ['tiktok.com', 60], ['youtube.com', 41], ['discord.com', 20]].map(([nom, n]) => ({ nom, n })),
    pays: [['France', 290], ['Belgique', 48], ['Canada', 31], ['Suisse', 19], ['Maroc', 12]].map(([nom, n]) => ({ nom, n })),
    systemes: [['Android', 230], ['Windows', 120], ['iOS', 40], ['Linux', 9]].map(([nom, n]) => ({ nom, n })),
  };
}
