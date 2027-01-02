/* Simulation de Limpide : rien n'est envoyé, rien n'est installé, tout est inventé pour l'exemple. */
(() => {
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const i = (n, t) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"${t ? ` style="font-size:${t}px"` : ''}><path d="${ICONES[n] || ICONES.fichier}"/></svg>`;
const scene = $('#scene'), pc = $('#pc'), calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
const lire = (c, d) => { try { return JSON.parse(localStorage.getItem('limpide-simu')) || d; } catch { return d; } };
const E = Object.assign({ theme: 'toile', taille: 52, loupe: true, aspirer: true, masquer: false, sous: [], ecl: '' }, lire());
const garder = () => { try { localStorage.setItem('limpide-simu', JSON.stringify(E)); } catch { } };
let T, W = 1280, H = 720, z = 1, tourne = false, haut = 10;

/* ---- Écran : toujours en paysage, même si le téléphone est debout ---- */
function mesurer() {
  const plein = scene.classList.contains('plein'), w = scene.clientWidth, h = scene.clientHeight; if (!w || !h) return;
  tourne = plein && h > w; const L = tourne ? h : w, l = tourne ? w : h;
  H = Math.max(470, Math.min(820, l * (l < 480 ? 1.25 : 1))); z = l / H; W = L / z;
  pc.style.width = W + 'px'; pc.style.height = H + 'px';
  pc.style.transform = tourne ? `translate(${w}px,0) rotate(90deg) scale(${z})` : `scale(${z})`;
  $$('.z-f', pc).forEach(f => { if (f.classList.contains('max')) return agrandir(f, true); poser(f, f.offsetLeft, f.offsetTop); });
}
/** Un point de l'écran, dans les coordonnées du bureau simulé. */
const pt = e => { const r = scene.getBoundingClientRect(); return tourne ? { x: (e.clientY - r.top) / z, y: (r.right - e.clientX) / z } : { x: (e.clientX - r.left) / z, y: (e.clientY - r.top) / z }; };
const cadre = el => { const r = el.getBoundingClientRect(), a = pt({ clientX: r.left, clientY: r.top }), b = pt({ clientX: r.right, clientY: r.bottom }); return { x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), l: Math.abs(a.x - b.x), h: Math.abs(a.y - b.y) }; };
function traits(o) { scene.classList.toggle('plein', o); document.body.classList.toggle('simu-plein', o); $$('[data-plein]').forEach(b => b.setAttribute('aria-pressed', o)); mesurer(); setTimeout(mesurer, 300); dessinerBarre(); }
async function plein(o) {
  if (o === scene.classList.contains('plein')) return; traits(o);
  try {
    if (o) { const f = scene.requestFullscreen || scene.webkitRequestFullscreen; if (f) { await f.call(scene); await screen.orientation?.lock?.('landscape').catch(() => { }); } }
    else if (document.fullscreenElement || document.webkitFullscreenElement) { screen.orientation?.unlock?.(); await (document.exitFullscreen || document.webkitExitFullscreen).call(document); }
  } catch { } mesurer();
}
['fullscreenchange', 'webkitfullscreenchange'].forEach(n => document.addEventListener(n, () => { if (!(document.fullscreenElement || document.webkitFullscreenElement)) traits(false); else mesurer(); }));
new ResizeObserver(mesurer).observe(scene);

/* ---- Thème ---- */
function toile() {
  const c = [1180, 60], n = 15, r = []; let d = '';
  for (let a = 0; a < n; a++) { const t = Math.PI * 2 * a / n + .1; r.push(t); d += `M${c}L${c[0] + Math.cos(t) * 1900} ${c[1] + Math.sin(t) * 1900}`; }
  for (let k = 1; k < 20; k++) { const R = 16 * k + k * k * 3.4; r.forEach((t, a) => { const u = r[(a + 1) % n], m = t + Math.PI / n, p = x => `${c[0] + Math.cos(x) * R} ${c[1] + Math.sin(x) * R}`; d += `M${p(t)}Q${c[0] + Math.cos(m) * R * .88} ${c[1] + Math.sin(m) * R * .88} ${p(u)}`; }); }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="g" cx=".72" cy=".08" r="1"><stop stop-color="#2b2e33"/><stop offset="1" stop-color="#0a0b0c"/></radialGradient></defs><rect width="1600" height="900" fill="url(#g)"/><path d="${d}" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1.3"/></svg>`;
}
const svgToile = toile(), img = (t, f) => t[0] === 'toile' ? `url("data:image/svg+xml,${encodeURIComponent(svgToile)}")` : `url("${new URL(`img/${t[0]}${f ? '' : '-t'}.webp`, document.baseURI)}")`;
function habiller(id) {
  T = THEMES.find(t => t[0] === id) || THEMES[0]; E.theme = T[0]; const s = pc.style, v = (n, x) => s.setProperty('--' + n, x);
  T[4].forEach((c, k) => v('n' + (k + 1), c)); T[5].forEach((c, k) => v('c' + (k + 1), c));
  ['tx', 'gr', 'ac', 'sa', 'fo', 'fl', 'ca', 'et', 'cr', 'me', 'vo', 'pa', 'go'].forEach((n, k) => v(n, T[6][k])); v('ec', E.ecl || T[7]); v('im', img(T)); pc.classList.toggle('clair', !!T[3]);
  $('#fond').style.backgroundImage = img(T, 1); garder();
}

/* ---- Applis ---- */
const APPLIS = { fichiers: ['Fichiers', 'dossier'], web: ['Navigateur', 'web'], toutes: ['Toutes les applis', 'grille'], reglages: ['Réglages de Limpide', 'goutte'], magasin: ['Magasin', 'magasin'], agenda: ['Agenda', 'agenda'], meteo: ['Météo', 'eclaircie'], sante: ['Entretien', 'sante'], corbeille: ['Corbeille', 'corbeille'] };
const DOCK = ['fichiers', 'web', 'toutes', 'magasin', 'agenda', 'meteo', 'reglages', 'sante', '|', 'corbeille'];
const fen = id => $(`.z-f[data-a="${id}"]`, pc), ouvertes = () => $$('.z-f', pc);
const k = (c, t, cl = '', x = '') => `<button class="k ${cl}" ${x}>${t}</button>`;
const inter = (v, n, x = '') => `<button class="inter" role="switch" aria-checked="${!!v}" aria-label="${esc(n)}" ${x}></button>`;
const li = (t, d, x = '', g = '') => `<div class="li">${g}<div>${t}${d ? `<small>${d}</small>` : ''}</div>${x}</div>`;

function dessinerDock() {
  const d = $('#dock'); pc.style.setProperty('--td', E.taille + 'px'); let n = 0;
  d.innerHTML = DOCK.map(a => a === '|' ? '<div class="sep"></div>' : `<button class="k tx" data-o="${a}" aria-label="${APPLIS[a][0]}" style="--ox:${-n * 58 - 60}px;--oy:${-40 - n++ % 2 * 12}px">${i(APPLIS[a][1])}<i></i><em>${APPLIS[a][0]}</em></button>`).join(''); marquer();
}
function marquer() { $$('#dock .k').forEach(b => b.classList.toggle('ouv', !!fen(b.dataset.o))); const d = devant(); $('#appli') && ($('#appli').textContent = d ? APPLIS[d.dataset.a][0] : 'Bureau'); }
const devant = () => ouvertes().filter(f => !f.classList.contains('cachee')).sort((a, b) => b.style.zIndex - a.style.zIndex)[0];
function poser(f, x, y) { f.style.left = Math.max(60 - f.offsetWidth, Math.min(W - 60, x)) + 'px'; f.style.top = Math.max(31, Math.min(H - 50, y)) + 'px'; }
function monter(f) { f.style.zIndex = ++haut; marquer(); }
function agrandir(f, oui) { if (oui && !f.classList.contains('max')) f.avant = [f.offsetLeft, f.offsetTop, f.style.width, f.style.height]; f.classList.toggle('max', oui); if (oui) Object.assign(f.style, { left: 0, top: '30px', width: W + 'px', height: H - 30 - (E.masquer ? 0 : E.taille + 28) + 'px' }); else { const a = f.avant; f.style.width = a[2]; f.style.height = a[3]; poser(f, a[0], a[1]); } }
function reduire(f) { const b = $(`#dock [data-o="${f.dataset.a}"]`), fin = () => { f.classList.add('cachee'); f.classList.remove('aspire'); f.style.transform = f.style.opacity = ''; marquer(); }; if (!E.aspirer || calme || !b) return fin(); const r = cadre(b); f.classList.add('aspire'); f.style.transform = `translate(${r.x + r.l / 2 - f.offsetLeft - f.offsetWidth / 2}px,${r.y - f.offsetTop - f.offsetHeight / 2}px) scale(.06,.1)`; f.style.opacity = .3; setTimeout(fin, 340); }
function fermer(f) { f.remove(); marquer(); }

function ouvrir(id, arg) {
  panneau(); if (id === 'toutes') return toutes(); $('#toutes')?.remove(); let f = fen(id);
  if (f) { f.classList.remove('cachee'); monter(f); if (arg != null) { f.arg = arg; remplir(f); } return; }
  const t = { meteo: [400, 560], web: [800, 540], agenda: [720, 500], corbeille: [520, 360] }[id] || [770, 540], l = Math.min(t[0], W - 40), h = Math.min(t[1], H - 60 - E.taille);
  f = document.createElement('section'); f.className = 'z-f'; f.dataset.a = id; f.arg = arg; f.setAttribute('aria-label', APPLIS[id][0]); f.style.width = l + 'px'; f.style.height = h + 'px'; pc.append(f); const n = ouvertes().length - 1;
  poser(f, (W - l) / 2 + n % 5 * 26 - 26, Math.max(36, (H - h - E.taille) / 2 + n % 5 * 18)); remplir(f); monter(f);
}
const feux = () => [['fermer', 'Fermer', 'croix'], ['reduire', 'Réduire', 'moins'], ['agrandir', 'Agrandir', 'plus']].map(x => `<button class="k feu" data-f="${x[0]}" aria-label="${x[1]}">${i(x[2])}</button>`).join('');
const simple = (f, corps, droite = '') => f.innerHTML = `<div class="tete">${feux()}<h3>${APPLIS[f.dataset.a][0]}</h3>${droite}</div><div class="z-corps"><div class="z-defile">${corps}</div></div><div class="coin"></div>`;
const avecMenu = (f, menu, tete, corps) => f.innerHTML = `<div class="z-corps avec"><div class="flanc"><div class="tete" style="padding:10px 2px 12px">${feux()}</div>${menu}</div><div class="droite">${tete}<div class="z-defile">${corps}</div></div></div><div class="coin"></div>`;
const menu = (l, ou, n) => l.map(x => `<button class="nav ${x[0] === ou ? 'k c' : ''}" data-${n}="${x[0]}">${i(x[2])}<span>${x[1]}</span></button>`).join('');

/* Fichiers */
const D = { 'Chez moi': ['Bureau/', 'Documents/', 'Images/', 'Téléchargements/', 'Musique/'], Bureau: ['À lire.txt', 'Projets/'], Documents: ['Facture janvier.pdf', 'Recettes/', 'Liste de courses.txt'], Images: ['Aurore.jpg', 'Cerisier.jpg', 'Dunes.jpg', 'Abysses.jpg', 'Nébuleuse.jpg', 'Papier.jpg'], 'Téléchargements': ['Limpide.zip', 'Photo de groupe.jpg'], Musique: ['Morceau 1.mp3', 'Morceau 2.mp3'], Projets: ['Idées.txt'], Recettes: ['Crêpes.txt'], Corbeille: ['Vieux brouillon.txt', 'Capture 12.png'] };
const IMG = { Aurore: 'aurore', Cerisier: 'sakura', Dunes: 'dunes', Abysses: 'abysses', 'Nébuleuse': 'nebuleuse', Papier: 'papier', 'Photo de groupe': 'pluie' }, TXT = { 'À lire.txt': 'Bienvenue ! Ouvre les applis, déplace les fenêtres, change de thème.', 'Crêpes.txt': '250 g de farine, 4 œufs, un demi-litre de lait, une pincée de sel. Laisser reposer une heure.', 'Liste de courses.txt': 'Lait, œufs, farine, café', 'Idées.txt': 'Un bureau plus calme. Moins de pubs. Des touches qu\'on a envie d\'enfoncer.' };
const nom = x => x.replace('/', ''), pic = x => { const g = IMG[x.replace(/\.\w+$/, '')]; return g ? `<div class="mi" style="background-image:url(img/${g}.webp)"></div>` : i(x.endsWith('/') ? 'dossier' : /mp3$/.test(x) ? 'musique' : 'fichier'); };
function fichiers(f) {
  f.fil = f.fil || ['Chez moi']; const ou = f.fil[f.fil.length - 1], v = f.vue;
  const t = `<div class="tete"><button class="k pt" data-ret ${f.fil.length < 2 && !v ? 'disabled' : ''} aria-label="Retour">${i('gauche')}</button><div class="champ"><b>${esc(v || ou)}</b></div></div>`;
  avecMenu(f, menu([['Chez moi', 'Chez moi', 'accueil'], ['Bureau', 'Bureau', 'ecran'], ['Documents', 'Documents', 'fichier'], ['Images', 'Images', 'image'], ['Téléchargements', 'Téléchargements', 'bas'], ['Musique', 'Musique', 'son']], ou, 'd'), t,
    v ? pic(v).includes('mi') ? `<div style="height:100%;min-height:200px;border-radius:9px;background:url(img/${IMG[v.replace(/\.\w+$/, '')]}.webp) center/cover"></div>` : `<div class="carte-l" style="padding:16px">${esc(TXT[v] || 'Aperçu indisponible dans la simulation.')}</div>` : `<div class="fic">${D[ou].map(x => `<button data-x="${esc(x)}">${pic(x)}<span>${esc(nom(x))}</span></button>`).join('')}</div>`);
}
/* Navigateur */
const SITES = { 'MyBlackWhite': ['scalariapp-byte.github.io', 'Des applis simples, faites avec l\'IA', 'Applis Android, logiciels PC et applis web.'], 'Wikipédia': ['fr.wikipedia.org', 'Wikipédia', 'L\'encyclopédie libre.'], 'Météo': ['exemple.fr/meteo', 'Le temps qu\'il fait', 'Une page d\'exemple.'] };
function web(f) {
  const q = f.arg || '', s = SITES[q];
  f.innerHTML = `<div class="tete">${feux()}<div class="ong" style="margin-left:8px"><button class="k ${'c'}" style="height:30px">${esc(q || 'Nouvel onglet')}</button></div></div><div class="tete" style="padding-top:0"><button class="k pt" data-acc ${q ? '' : 'disabled'} aria-label="Retour">${i('gauche')}</button><form class="champ" style="margin:0">${i('loupe')}<input type="text" name="q" value="${esc(s ? s[0] : q)}" placeholder="Chercher, ou taper une adresse" autocomplete="off" aria-label="Adresse"></form><button class="k pt" data-dire="Pubs cachées, pistage bloqué, cookies refusés tout seuls." aria-label="Protection">${i('bouclier')}</button></div><div class="z-corps">${!q ? `<div class="z-defile"><div class="acc">${Object.entries(SITES).map(([n, x]) => `<button class="k tx" data-s="${n}"><span>${n}<small>${x[0].split('/')[0].slice(0, 17)}</small></span></button>`).join('')}</div><p class="g" style="text-align:center;margin-top:22px">Pas de pub, pas d'actualités : juste tes sites.</p></div>` : `<div class="web">${s ? `<h4>${s[1]}</h4><p>${s[2]}</p><p style="color:#777">Dans la vraie appli, le site s'affiche ici, sans pub ni pistage.</p>` : `<h4>${esc(q)}</h4>${['Premier résultat', 'Deuxième résultat', 'Troisième résultat'].map((r, n) => `<p class="r"><b>${r} pour « ${esc(q)} »</b>exemple.fr/page-${n + 1}<br>Un résultat d'exemple. Ta recherche n'a été envoyée nulle part.</p>`).join('')}`}</div>`}</div><div class="coin"></div>`;
}
/* Magasin */
const MAG = [['VLC', 'Lit toutes les vidéos, sans pub.'], ['OBS Studio', 'Filme l\'écran et diffuse en direct.'], ['HandBrake', 'Convertit et allège les vidéos.'], ['Audacity', 'Enregistre et monte le son.'], ['Krita', 'Dessin et peinture.'], ['GIMP', 'Retouche de photos.'], ['LibreOffice', 'Textes, tableaux et présentations.'], ['7-Zip', 'Ouvre toutes les archives.']], mis = new Set(['7-Zip']);
const magasin = f => { const q = (f.q || '').toLowerCase(), l = MAG.filter(x => (x[0] + x[1]).toLowerCase().includes(q)); simple(f, `<div class="champ" style="height:38px;margin-bottom:12px">${i('loupe')}<input type="text" data-mag value="${esc(f.q || '')}" placeholder="De quoi as-tu besoin ?" aria-label="Chercher une appli"></div><div class="carte-l">${l.map(x => li(x[0], x[1], mis.has(x[0]) ? '<span class="g">Installé</span>' : `<button class="k" data-inst="${x[0]}">Installer</button>`, `<div class="let">${x[0][0]}</div>`)).join('') || li('Rien trouvé', 'Essaie « vidéo » ou « photo ».')}</div>`); };
/* Agenda et calendrier */
const auj = new Date(); let memo = [[3, 'Dentiste 14 h 30'], [0, 'Appeler Lina'], [8, 'Anniversaire']].map(([j, t]) => [new Date(auj.getFullYear(), auj.getMonth(), auj.getDate() + j).toDateString(), t]), mois = new Date(auj.getFullYear(), auj.getMonth(), 1);
const cal = () => { const d = new Date(mois); d.setDate(1 - (d.getDay() + 6) % 7); let h = [...'lmmjvsd'].map(x => `<i>${x}</i>`).join(''); do { for (let n = 0; n < 7; n++) { h += `<span class="${d.toDateString() === auj.toDateString() ? 'auj' : d.getMonth() !== mois.getMonth() ? 'hors' : ''}"${memo.some(m => m[0] === d.toDateString()) ? ' style="text-decoration:underline 2px;text-underline-offset:4px"' : ''}>${d.getDate()}</span>`; d.setDate(d.getDate() + 1); } } while (d.getMonth() === mois.getMonth()); const n = mois.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }); return `<div style="display:flex;align-items:center;gap:5px;padding:2px 4px 8px"><b style="flex:1">${n[0].toUpperCase() + n.slice(1)}</b><button data-mois="-1" aria-label="Mois précédent">${i('gauche', 16)}</button><button data-mois="1" aria-label="Mois suivant">${i('droite', 16)}</button></div><div class="mois">${h}</div>`; };
const quand = s => s === auj.toDateString() ? "Aujourd'hui" : new Date(s).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
const agenda = f => simple(f, `<div style="display:flex;gap:18px;flex-wrap:wrap"><div class="carte-l" style="flex:1 1 280px;padding:13px">${cal()}</div><div style="flex:1 1 230px"><form class="champ" data-memo style="height:36px;margin:0 0 10px"><input type="text" name="t" placeholder="Dentiste 14h30" aria-label="Ajouter" autocomplete="off"></form><p class="g" style="margin:0 2px 10px;font-size:12px">Écris et valide avec Entrée.</p><div class="carte-l">${memo.slice().sort((a, b) => new Date(a[0]) - new Date(b[0])).map(m => li(esc(m[1]), quand(m[0]))).join('')}</div></div></div>`);
/* Météo */
const meteo = f => simple(f, `<div class="ciel">Paris<strong>19°</strong>Éclaircies, ressenti 18°</div><div class="carte-l"><div class="hr">${['eclaircie', 'soleil', 'soleil', 'nuage', 'nuage', 'pluie', 'pluie'].map((x, n) => `<span class="g">${(auj.getHours() + n) % 24} h${i(x)}<b style="color:var(--tx)">${19 + [0, 1, 2, 1, 0, -2, -3][n]}°</b></span>`).join('')}</div></div><div class="carte-l">${['soleil', 'eclaircie', 'pluie', 'nuage', 'soleil'].map((x, n) => `<div class="li" style="gap:10px"><span style="width:42px">${new Date(+auj + n * 864e5).toLocaleDateString('fr-FR', { weekday: 'short' })}</span>${i(x)}<span class="g">${11 + n % 3}°</span><div class="jau"><i style="left:${n % 3 * 9}%;right:${30 - n * 6}%"></i></div><span>${20 + n}°</span></div>`).join('')}</div><p class="g" style="font-size:12px">Des valeurs d'exemple.</p>`);
/* Entretien */
const sante = f => simple(f, `<div class="h1">Entretien</div><div class="carte-l">${li('Un pilote manque', 'Windows Update l\'a souvent, dans « Mises à jour facultatives ».', '<button class="k" data-rep>Réparer</button>', i('cle'))}${li('Disque en bon état', '', '<span class="g">OK</span>', i('disque'))}${li('Antivirus actif', '', '<span class="g">OK</span>', i('bouclier'))}</div><div class="h2">Faire de la place</div><div class="carte-l">${f.net ? li('C\'est propre', '2,4 Go rendus (pour de faux)', '', i('etoile')) : li('Fichiers qui ne servent à rien', 'Temporaires, restes de mises à jour, miniatures', '<button class="k c" data-net>Nettoyer</button>', i('corbeille'))}</div>`);
const corbeille = f => simple(f, f.vide ? '<p class="g" style="text-align:center;margin-top:60px">La corbeille est vide.</p>' : `<div class="fic">${D.Corbeille.map(x => `<button>${i('fichier')}<span>${x}</span></button>`).join('')}</div>`, `<button class="k" data-vider ${f.vide ? 'disabled' : ''}>Vider</button>`);
/* Réglages */
const ALL = [['Retirer les publicités de Windows', 'Menu Démarrer, Paramètres et applis installées sans demander.'], ['Retirer Bing du menu Démarrer', 'La recherche ne montre plus que tes applis et tes fichiers.'], ['Retirer Copilot et les boutons IA', 'Dans Windows, Edge, le Bloc-notes et Paint.'], ['Retirer « Terminons la configuration »', 'L\'écran bleu qui revient après une mise à jour.'], ['Ne plus proposer les touches rémanentes', 'Plus de fenêtre quand tu appuies cinq fois sur Maj.'], ['Mettre au repos les gros logiciels oubliés', 'Ils rendent leur mémoire, et repartent dès que tu y reviens.']], all = new Set();
const ECL = ['', '#ffffff', '#ff4d4d', '#ff9a2e', '#ffe14d', '#4dff88', '#3ef0e4', '#4da3ff', '#a56bff', '#ff6bb5'];
function reglages(f) {
  const ou = f.arg || 'Bureau', R = {
    Bureau: () => `<div class="h2" style="margin-top:4px">Dock</div><div class="carte-l">${li('Taille', '', `<input type="range" min="40" max="68" value="${E.taille}" data-taille aria-label="Taille du Dock">`)}${[['loupe', 'Effet de loupe', 'Les icônes grossissent sous la souris.'], ['aspirer', 'Aspirer les fenêtres réduites', 'La fenêtre plonge dans sa touche.'], ['masquer', 'Masquer automatiquement', 'Le Dock revient quand tu touches le bas de l\'écran.']].map(x => li(x[1], x[2], inter(E[x[0]], x[1], `data-r="${x[0]}"`))).join('')}</div><div class="h2">Petites icônes dans la barre</div><div class="carte-l">${PETITES.map(p => li(p[0], '', inter(!E.sous.includes(p[0]), p[0], `data-p="${p[0]}"`), i(p[1]))).join('')}</div>`,
    'Thèmes': () => `<div class="h2" style="margin-top:4px">Éclairage des touches</div><div class="carte-l" style="padding:13px 15px"><div class="pts">${ECL.map(c => `<button data-ecl="${c}" class="${E.ecl === c ? 'z-on' : ''}" aria-label="${c || 'Couleur du thème'}" style="background:${c || T[7]}"></button>`).join('')}</div></div><div class="h2">Les thèmes</div><div class="th">${THEMES.map(t => `<button data-t="${t[0]}" class="${t === T ? 'z-on' : ''}"><i style='background-image:${img(t, 1)}'></i>${t[1]}<small>${t[2]}</small></button>`).join('')}</div>`,
    'Alléger': () => `<div class="carte-l">${li(`<b>${all.size} sur ${ALL.length} réglages appliqués</b>`, 'Tout se remet comme avant.', `<button class="k c" data-tout>${all.size === ALL.length ? 'Remettre' : 'Tout optimiser'}</button>`)}</div><div class="carte-l">${ALL.map((x, n) => li(x[0], x[1], inter(all.has(n), x[0], `data-al="${n}"`))).join('')}</div>` };
  const y = $('.z-defile', f)?.scrollTop, meme = f.ou === ou; f.ou = ou;
  avecMenu(f, menu([['Bureau', 'Bureau', 'dock'], ['Thèmes', 'Thèmes', 'palette'], ['Alléger', 'Alléger', 'eclair']], ou, 'pg'), `<div class="tete" style="padding-bottom:0"><div class="h1" style="margin:4px 6px 4px;flex:1">${ou}</div></div>`, R[ou]()); if (meme && y) $('.z-defile', f).scrollTop = y;
}
const remplir = f => ({ fichiers, web, magasin, agenda, meteo, sante, corbeille, reglages })[f.dataset.a](f);

/* ---- Barre du haut et panneaux ---- */
const PETITES = [['VPN', 'bouclier', 'Connecté'], ['Nuage', 'nuage', 'Tout est à jour'], ['Manette', 'sante', 'Aucun jeu lancé'], ['Musique', 'musique', 'Rien en lecture']];
let avis = [['Messages', 'note', [['Lina', 'On joue ce soir ? Je suis là vers 21 h.', 'il y a 3 min'], ['Salon général', 'Nouveau message', 'il y a 22 min']]], ['Courrier', 'courrier', [['Facture de janvier', 'Ta facture est disponible.', '6:59']]]], vus = false, muet = false;
function dessinerBarre() {
  const d = new Date(), n = avis.reduce((s, a) => s + a[2].length, 0), po = scene.classList.contains('plein');
  $('#barre').innerHTML = `<button data-pan="pc" aria-label="Menu du PC">${i('goutte')}</button><b id="appli">Bureau</b><div class="e"></div>${PETITES.filter(p => !E.sous.includes(p[0])).map(p => `<button data-dire="${p[0]} : ${p[2]}" aria-label="${p[0]}">${i(p[1])}</button>`).join('')}<button data-pan="fleche" aria-label="Petites icônes">${i('chevron')}</button><button data-dire="Wi-Fi : connecté (pour l'exemple)" aria-label="Réseau">${i('wifi')}</button><button data-pan="rech" aria-label="Recherche">${i('loupe')}</button><button data-pan="centre" aria-label="Centre de contrôle">${i('reglages')}</button><button data-pan="avis" aria-label="Calendrier et notifications">${d.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' })}&ensp;${d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}${n && !vus ? `<span class="past">${n}</span>` : ''}</button><button data-sc aria-label="${po ? 'Quitter le plein écran' : 'Plein écran'}" title="${po ? 'Quitter le plein écran' : 'Plein écran'}">${i(po ? 'croix' : 'ecran')}</button>`; marquer();
}
function panneau(n, b) {
  const a = $('.pan', pc), q = a?.dataset.n; a?.remove(); $$('#barre .z-on').forEach(x => x.classList.remove('z-on')); if (!n || q === n) return;
  const p = document.createElement('div'); p.className = 'pan'; p.dataset.n = n; const r = b && cadre(b); b?.classList.add('z-on'); let l = 250;
  const M = (t, o, x = '') => `<button class="men" ${o}>${t}<span class="g">${x}</span></button>`;
  if (n === 'pc') { p.style.padding = '6px'; p.innerHTML = M('À propos de ce PC', 'data-dire="Un PC de démonstration, dans ton navigateur."') + M('Réglages de Limpide', 'data-o="reglages"') + '<hr>' + M('Toutes les applications', 'data-o="toutes"') + M('Montrer le bureau', 'data-bureau') + '<hr>' + M(scene.classList.contains('plein') ? 'Quitter le plein écran' : 'Plein écran', 'data-sc') + M('Éteindre…', 'data-off'); }
  if (n === 'fleche') { const s = PETITES.filter(x => E.sous.includes(x[0])); p.innerHTML = (s.length ? `<div style="display:flex;gap:5px;margin-bottom:7px">${s.map(x => `<button class="k pt" style="width:42px;height:42px" data-dire="${x[0]} : ${x[2]}" aria-label="${x[0]}">${i(x[1])}</button>`).join('')}</div>` : '<p class="g" style="margin:3px 11px 8px">Toutes sont déjà dans la barre.</p>') + M('Choisir ce qui se voit…', 'data-o="reglages" data-arg="Bureau"'); }
  if (n === 'centre') { l = 350; const t = (c, o, d, x) => `<button class="k ${x ? 'c' : ''}" ${d}>${i(c)}<span>${o[0]}<small>${o[1]}</small></span></button>`; p.innerHTML = `<div class="tuiles">${t('wifi', ['Réseau', 'Connecté'], 'data-dire="Connecté, pour l\'exemple."')}${t('lune', ['Ne pas déranger', muet ? 'Actif' : 'Désactivé'], 'data-muet', muet)}${t('palette', ['Thème', T[1]], 'data-o="reglages" data-arg="Thèmes"')}${t('capture', ['Capture', 'Photo de l\'écran'], 'data-flash')}${t('eclaircie', ['Météo', 'Paris, 19°'], 'data-o="meteo"')}${t('dossier', ['Fichiers', 'Ouvrir'], 'data-o="fichiers"')}</div><div class="gl">${i('soleil')}<input type="range" min="25" max="100" value="${100 - $('#nuit').style.opacity * 100}" data-lum aria-label="Luminosité"></div><div class="gl">${i('son')}<input type="range" value="60" aria-label="Volume"></div>`; }
  if (n === 'avis') { l = 350; p.innerHTML = `<div style="display:flex;align-items:center;gap:6px;margin:1px 3px 10px"><b style="font-size:16px;flex:1">Notifications</b>${avis.length ? '<button class="k" data-effacer>Tout effacer</button>' : ''}<button class="k pt ${muet ? 'c' : ''}" data-muet aria-label="Ne pas déranger">${i('lune')}</button></div>${avis.map(a => `<div class="av"><header>${i(a[1])}${a[0]}</header>${a[2].map(x => `<p><b>${x[0]}<small>${x[2]}</small></b>${x[1]}</p>`).join('')}</div>`).join('') || `<p class="g" style="margin:2px 4px 12px">Rien de neuf.</p>`}<div class="av">${cal()}</div>`; vus = true; $('#barre .past')?.remove(); }
  if (n === 'rech') { p.classList.add('rech-l'); p.innerHTML = `<label>${i('loupe', 22)}<input type="text" placeholder="Rechercher une appli, un fichier, un réglage…" aria-label="Rechercher" autocomplete="off"></label><div class="res"></div>`; pc.append(p); $('input', p).focus(); return; }
  p.style.width = l + 'px'; p.style.maxHeight = H - 44 + 'px'; p.style.top = '34px'; p.style.left = Math.max(6, Math.min(W - l - 8, r.x + r.l / 2 - (n === 'pc' ? 20 : l / 2))) + 'px'; pc.append(p);
}
function toutes() { if ($('#toutes')) return $('#toutes').remove(); const d = document.createElement('div'); d.id = 'toutes'; d.innerHTML = `<b style="font-size:20px">Toutes les applications</b><div class="gr-a">${Object.entries(APPLIS).filter(a => a[0] !== 'toutes').map(([a, x], n) => `<button data-o="${a}"><span class="k tx" style="--ox:${-n * 70}px;--oy:-60px">${i(x[1])}</span>${x[0]}</button>`).join('')}</div>`; pc.append(d); }
let tDire; function dire(t) { const d = $('#dire'); d.textContent = t; d.classList.add('z-on'); clearTimeout(tDire); tDire = setTimeout(() => d.classList.remove('z-on'), 2600); }
const sans = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function chercher(q) {
  const l = [...Object.entries(APPLIS).map(([a, x]) => [x[0], x[1], 'Appli', `data-o="${a}"`]), ...Object.entries(D).flatMap(([d, v]) => v.map(x => [nom(x), x.endsWith('/') ? 'dossier' : 'fichier', d, `data-o="fichiers" data-va="${esc(d)}"`])), ...THEMES.map(t => ['Thème ' + t[1], 'palette', 'Réglage', `data-t="${t[0]}"`])].filter(x => sans(x[0]).includes(sans(q))).slice(0, 5);
  $('.pan .res').innerHTML = !q.trim() ? '' : [...l, [`Chercher « ${q} » sur le web`, 'monde', 'Navigateur', `data-o="web" data-arg="${esc(q)}"`]].map((x, n) => `<button class="tr ${n ? '' : 's'}" ${x[3]}>${i(x[1])}${esc(x[0])}<small>${x[2]}</small></button>`).join('');
}

/* ---- Les clics ---- */
pc.addEventListener('click', e => {
  const b = e.target.closest('button'), f = e.target.closest('.z-f'), d = b?.dataset, re = () => remplir(f); if (e.target.id === 'toutes') return e.target.remove(); if (!b) { if (!e.target.closest('.pan')) panneau(); return; }
  if (d.f) return d.f === 'fermer' ? fermer(f) : d.f === 'reduire' ? reduire(f) : agrandir(f, !f.classList.contains('max'));
  if ('sc' in d) { panneau(); return plein(!scene.classList.contains('plein')); }
  if (d.pan) return panneau(d.pan, b);
  if (d.dire) { panneau(); return dire(d.dire); }
  if (d.va) { ouvrir('fichiers'); const g = fen('fichiers'); g.fil = ['Chez moi', d.va]; g.vue = null; return remplir(g); }
  if (d.o) { const g = fen(d.o); if (b.closest('#dock') && g && g === devant()) return reduire(g); if (b.closest('#dock')) { b.classList.add('bas'); setTimeout(() => b.classList.remove('bas'), 170); } return ouvrir(d.o, d.arg); }
  if (d.t) { habiller(d.t); panneau(); $$('.z-f').forEach(x => x.dataset.a === 'reglages' && remplir(x)); return dessinerBarre(); }
  if ('ecl' in d) { E.ecl = d.ecl; habiller(E.theme); return re(); }
  if (d.r) { E[d.r] = !E[d.r]; garder(); cacherDock(E.masquer); return re(); }
  if (d.p) { E.sous = E.sous.includes(d.p) ? E.sous.filter(x => x !== d.p) : [...E.sous, d.p]; garder(); dessinerBarre(); return re(); }
  if (d.al) { const n = +d.al; all.has(n) ? all.delete(n) : all.add(n); return re(); }
  if ('tout' in d) { const v = all.size === ALL.length; all.clear(); if (!v) ALL.forEach((_, n) => all.add(n)); return re(); }
  if (d.pg) { f.arg = d.pg; return re(); }
  if (d.d) { f.fil = ['Chez moi', ...(d.d === 'Chez moi' ? [] : [d.d])]; f.vue = null; return re(); }
  if (d.x) { if (d.x.endsWith('/')) f.fil.push(nom(d.x)); else f.vue = d.x; return re(); }
  if ('ret' in d) { if (f.vue) f.vue = null; else f.fil.pop(); return re(); }
  if (d.s) { f.arg = d.s; return re(); } if ('acc' in d) { f.arg = ''; return re(); }
  if (d.inst) { const n = d.inst; b.outerHTML = '<div class="pro"><i></i></div>'; const j = $('.pro i', f); let v = 0; const t = setInterval(() => { j.style.width = (v += 7) + '%'; if (v >= 100) { clearInterval(t); mis.add(n); if (f.isConnected) re(); dire(n + ' : installé, pour de faux'); } }, 90); return; }
  if (d.mois) { mois = new Date(mois.getFullYear(), mois.getMonth() + +d.mois, 1); if (f) return re(); b.closest('.av').innerHTML = cal(); return; }
  if ('effacer' in d) { avis = []; panneau(); return panneau('avis', $('#barre [data-pan=avis]')); }
  if ('muet' in d) { muet = !muet; const n = $('.pan').dataset.n; panneau(); panneau(n, $(`#barre [data-pan=${n}]`)); return dire(muet ? 'Ne pas déranger : actif' : 'Ne pas déranger : arrêté'); }
  if ('bureau' in d) { panneau(); return ouvertes().forEach(reduire); }
  if ('flash' in d) { panneau(); const n = $('#nuit'), o = n.style.opacity; n.style.background = '#fff'; n.style.opacity = .9; return setTimeout(() => { n.style.background = '#000'; n.style.opacity = o; dire('Capture rangée dans Images'); }, 120); }
  if ('off' in d) { panneau(); const x = document.createElement('div'); x.id = 'eteint'; x.textContent = 'Touche pour rallumer'; x.onclick = ev => { ev.stopPropagation(); x.remove(); }; return pc.append(x); }
  if ('net' in d) { f.net = 1; return re(); } if ('vider' in d) { f.vide = 1; return re(); } if ('rep' in d) { b.outerHTML = '<span class="g">Réparé</span>'; }
});
pc.addEventListener('input', e => { const t = e.target, f = t.closest('.z-f'); if ('taille' in t.dataset) { E.taille = +t.value; pc.style.setProperty('--td', t.value + 'px'); garder(); } else if ('lum' in t.dataset) $('#nuit').style.opacity = 1 - t.value / 100; else if (t.closest('.rech-l')) chercher(t.value); else if ('mag' in t.dataset) { f.q = t.value; const p = t.selectionStart; magasin(f); const n = $('[data-mag]', f); n.focus(); n.setSelectionRange(p, p); } });
pc.addEventListener('submit', e => { e.preventDefault(); const f = e.target.closest('.z-f'), v = new FormData(e.target); if ('memo' in e.target.dataset) { const t = v.get('t').trim(); if (t) memo.push([auj.toDateString(), t]); return remplir(f); } f.arg = v.get('q').trim(); remplir(f); });
pc.addEventListener('keydown', e => { if (e.key === 'Escape') { panneau(); $('#toutes')?.remove(); } const l = $$('.rech-l .tr'); if (!l.length) return; let n = l.findIndex(x => x.classList.contains('s')); if (e.key === 'Enter') { e.preventDefault(); l[n].click(); } else if (/Arrow(Up|Down)/.test(e.key)) { e.preventDefault(); l[n].classList.remove('s'); l[(n + (e.key === 'ArrowDown' ? 1 : l.length - 1)) % l.length].classList.add('s'); } });

/* ---- Déplacer, redimensionner, loupe ---- */
let prise;
pc.addEventListener('pointerdown', e => {
  const f = e.target.closest('.z-f'); if (f) { monter(f); panneau(); } if (!f || e.target.closest('button,input,form')) return; const coin = e.target.closest('.coin'); if (!coin && !e.target.closest('.tete')) return;
  const p = pt(e); prise = { f, coin, x: p.x, y: p.y, l: f.offsetLeft, t: f.offsetTop, w: f.offsetWidth, h: f.offsetHeight }; pc.setPointerCapture(e.pointerId); e.preventDefault();
});
pc.addEventListener('pointermove', e => {
  const p = pt(e); if (prise) { const { f } = prise, dx = p.x - prise.x, dy = p.y - prise.y; if (prise.coin) { f.style.width = Math.max(320, prise.w + dx) + 'px'; f.style.height = Math.max(220, prise.h + dy) + 'px'; } else if (Math.abs(dx) + Math.abs(dy) > 3) { if (f.classList.contains('max')) { agrandir(f, false); prise.l = p.x - f.offsetWidth / 2; prise.t = 31; prise.x = p.x; prise.y = p.y; } poser(f, prise.l + p.x - prise.x, prise.t + p.y - prise.y); } return; }
  if (e.pointerType !== 'mouse') return; if (E.masquer) cacherDock(p.y < H - (cache ? 8 : E.taille + 34));
  const d = $('#dock'); if (!E.loupe || calme) return; const sur = e.target.closest('#dock'); if (sur || d.gros) { d.gros = sur; $$('.k', d).forEach(b => { const r = cadre(b), g = sur ? Math.max(0, 1 - Math.abs(p.x - r.x - r.l / 2) / 105) : 0, t = g ? E.taille * (1 + .36 * g) + 'px' : ''; b.style.width = b.style.height = t; }); }
});
['pointerup', 'pointercancel'].forEach(n => pc.addEventListener(n, () => prise = null)); pc.addEventListener('dblclick', e => { const t = e.target.closest('.tete'); if (t && !e.target.closest('button,input')) { const f = t.closest('.z-f'); agrandir(f, !f.classList.contains('max')); } });
let cache = false; function cacherDock(o) { cache = o; $('#dock').classList.toggle('cache', o); } $('#bord').addEventListener('pointerdown', () => cacherDock(false)); $('#fond').addEventListener('pointerdown', () => E.masquer && cacherDock(true));

$$('[data-plein]').forEach(b => b.addEventListener('click', () => plein(true)));
mesurer(); habiller(E.theme); dessinerBarre(); dessinerDock(); cacherDock(E.masquer); setInterval(() => $('.pan') || dessinerBarre(), 30000); ouvrir('reglages', 'Thèmes');
})();
