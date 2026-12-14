/* En-tête, pied de page, recherche et animations communes à toutes les pages. */
(() => {
  let ici = document.body.dataset.page || '';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  window.esc = esc;
  const ICO = {
    loupe: '<svg class="ico" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    yt: '<svg viewBox="0 0 24 24"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15.1V8.9L15.5 12Z"/></svg>',
    tt: '<svg viewBox="0 0 24 24"><path d="M16.6 2h-3.4v13.6a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.3a6.3 6.3 0 1 0 5.4 6.3V8.7a8 8 0 0 0 4.7 1.5V6.8a4.7 4.7 0 0 1-4.7-4.8Z"/></svg>',
    dc: '<svg viewBox="0 0 24 24"><path d="M20.3 4.4A19.6 19.6 0 0 0 15.4 3l-.6 1.3a18 18 0 0 0-5.6 0L8.6 3a19.5 19.5 0 0 0-4.9 1.5C.6 9.1-.3 13.6.1 18.1A19.8 19.8 0 0 0 6.1 21l1.3-2a12.7 12.7 0 0 1-2-1l.5-.4a14 14 0 0 0 12.2 0l.5.4-2 1 1.3 2a19.7 19.7 0 0 0 6-3c.5-5.2-.9-9.7-3.6-13.6ZM8 15.4c-1.2 0-2.2-1.1-2.2-2.4S6.8 10.6 8 10.6s2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Zm8 0c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Z"/></svg>',
    gh: '<svg viewBox="0 0 24 24"><path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5Z"/></svg>'
  };
  window.ICO = ICO;
  window.RESEAUX = { youtube: 'https://www.youtube.com/@myblackwhite.officiel', tiktok: 'https://www.tiktok.com/@myblackwhite.officiel', discord: 'https://discord.gg/JAg7dEp3c', github: 'https://github.com/scalariapp-byte' };
  const R = window.RESEAUX;
  const LANGUES = [['fr', 'Français'], ['en', 'English'], ['es', 'Español'], ['de', 'Deutsch'], ['it', 'Italiano'], ['pt', 'Português'], ['nl', 'Nederlands'], ['ar', 'العربية'], ['zh-CN', '中文 (简体)'], ['zh-TW', '中文 (繁體)'], ['ja', '日本語'], ['ko', '한국어'], ['hi', 'हिन्दी'], ['bn', 'বাংলা'], ['ur', 'اردو'], ['ru', 'Русский'], ['uk', 'Українська'], ['pl', 'Polski'], ['cs', 'Čeština'], ['sk', 'Slovenčina'], ['ro', 'Română'], ['hu', 'Magyar'], ['bg', 'Български'], ['el', 'Ελληνικά'], ['tr', 'Türkçe'], ['sv', 'Svenska'], ['no', 'Norsk'], ['da', 'Dansk'], ['fi', 'Suomi'], ['et', 'Eesti'], ['lv', 'Latviešu'], ['lt', 'Lietuvių'], ['hr', 'Hrvatski'], ['sr', 'Српски'], ['sl', 'Slovenščina'], ['sq', 'Shqip'], ['ca', 'Català'], ['eu', 'Euskara'], ['gl', 'Galego'], ['ga', 'Gaeilge'], ['he', 'עברית'], ['fa', 'فارسی'], ['id', 'Bahasa Indonesia'], ['ms', 'Bahasa Melayu'], ['vi', 'Tiếng Việt'], ['th', 'ไทย'], ['tl', 'Filipino'], ['sw', 'Kiswahili'], ['am', 'አማርኛ'], ['yo', 'Yorùbá'], ['ha', 'Hausa'], ['wo', 'Wolof'], ['mg', 'Malagasy'], ['ln', 'Lingála'], ['ht', 'Kreyòl ayisyen'], ['ta', 'தமிழ்'], ['te', 'తెలుగు'], ['pa', 'ਪੰਜਾਬੀ'], ['kk', 'Қазақ'], ['uz', "O'zbek"], ['hy', 'Հայերեն'], ['ka', 'ქართული'], ['az', 'Azərbaycan']];
  const LANGUES_FR = {"fr": "français", "en": "anglais", "es": "espagnol", "de": "allemand", "it": "italien", "pt": "portugais", "nl": "néerlandais hollandais", "ar": "arabe", "zh-CN": "chinois simplifié", "zh-TW": "chinois traditionnel", "ja": "japonais", "ko": "coréen", "hi": "hindi", "bn": "bengali", "ur": "ourdou", "ru": "russe", "uk": "ukrainien", "pl": "polonais", "cs": "tchèque", "sk": "slovaque", "ro": "roumain", "hu": "hongrois", "bg": "bulgare", "el": "grec", "tr": "turc", "sv": "suédois", "no": "norvégien", "da": "danois", "fi": "finnois", "et": "estonien", "lv": "letton", "lt": "lituanien", "hr": "croate", "sr": "serbe", "sl": "slovène", "sq": "albanais", "ca": "catalan", "eu": "basque", "gl": "galicien", "ga": "irlandais", "he": "hébreu", "fa": "persan farsi", "id": "indonésien", "ms": "malais", "vi": "vietnamien", "th": "thaï", "tl": "philippin tagalog", "sw": "swahili", "am": "amharique", "yo": "yoruba", "ha": "haoussa", "wo": "wolof", "mg": "malgache", "ln": "lingala", "ht": "créole haïtien", "ta": "tamoul", "te": "télougou", "pa": "pendjabi", "kk": "kazakh", "uz": "ouzbek", "hy": "arménien", "ka": "géorgien", "az": "azéri azerbaïdjanais"};
  const LANGUE = (document.cookie.match(/googtrans=\/fr\/([\w-]+)/) || [])[1] || 'fr';
  const PAGES = [['index.html', 'Accueil', 'accueil'], ['applis.html?t=android', 'Android', 'android'], ['applis.html?t=windows', 'PC', 'windows'], ['applis.html?t=web', 'Web', 'web'], ['kalvessor.html', 'Kalvessor', 'kalvessor'], ['videos.html', 'Vidéos', 'videos'], ['tutos.html', 'Tutos', 'tutos'], ['skills.html', 'Skills', 'skills'], ['stats.html', 'Stats', 'stats'], ['demo/', 'Essayer Assistant IA', 'demo']];
  const racine = document.body.dataset.racine || '';
  if (ici === 'applis') { const app = window.ID && (window.APPS || []).find(x => x.id === window.ID); ici = app ? app.type : new URLSearchParams(location.search).get('t') || ''; }

  document.body.insertAdjacentHTML('afterbegin', `<header class="entete"><div class="l">
    <a class="marque notranslate" href="${racine}index.html"><img src="${racine}assets/logo-180.png" alt="">MyBlackWhite</a>
    <nav class="liens">${PAGES.map(p => `<a href="${racine}${p[0]}" data-film="${p[1]}"${p[2] === ici ? ' class="ici"' : ''}>${p[1]}</a>`).join('')}</nav>
    <button class="chercher" type="button" aria-label="Rechercher">${ICO.loupe}<span>Rechercher…</span><kbd>Ctrl K</kbd></button>
    <div class="langue notranslate"><button type="button" aria-haspopup="true" aria-expanded="false" aria-label="Langue du site">${LANGUE.split('-')[0].toUpperCase()}</button>
      <div class="langues" role="menu"><input class="lg-filtre" placeholder="Chercher une langue…" aria-label="Chercher une langue">${LANGUES.map(([c, n]) => `<a href="#" role="menuitem" data-l="${c}" data-n="${n.toLowerCase()} ${LANGUES_FR[c] || ''} ${c.toLowerCase()}"${c === LANGUE ? ' class="ici"' : ''}><b>${c.split('-')[0].toUpperCase()}</b>${n}</a>`).join('')}</div></div>
    <a class="bobine-btn" href="${racine}index.html#bobine" aria-label="Choisir une page"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="6.6" r="2.2"/><circle cx="12" cy="17.4" r="2.2"/><circle cx="6.6" cy="12" r="2.2"/><circle cx="17.4" cy="12" r="2.2"/></svg></a>
  </div></header>`);
  const reseauxDejaLa = !!document.getElementById('res');
  document.body.insertAdjacentHTML('beforeend', `<footer class="pied"><div class="l">
    <div><a class="marque notranslate" href="${racine}index.html"><img src="${racine}assets/logo-180.png" alt="">MyBlackWhite</a><p>Des applis simples, faites avec l'IA. Code visible, usage personnel uniquement.</p></div>
    ${reseauxDejaLa ? '' : `<div class="icones"><a href="${R.youtube}" aria-label="YouTube">${ICO.yt}</a><a href="${R.tiktok}" aria-label="TikTok">${ICO.tt}</a><a href="${R.discord}" aria-label="Discord">${ICO.dc}</a><a href="${R.github}" aria-label="GitHub">${ICO.gh}</a></div>`}
  </div><div class="l copy">© ${new Date().getFullYear()} MyBlackWhite</div></footer>
  <div class="rech" role="dialog" aria-label="Recherche"><div class="boite"><label>${ICO.loupe}<input placeholder="Chercher une appli, une page, une vidéo…" autocomplete="off"></label><div class="res"></div></div></div>`);

  const ent = document.querySelector('.entete');

  /* Langue : le site est écrit en français ; les autres langues passent par la traduction automatique de Google,
     chargée seulement quand le visiteur en choisit une. */
  const lg = ent.querySelector('.langue'), lgBtn = lg.querySelector('button');
  const ouvreLg = o => { lg.classList.toggle('ouvert', o); lgBtn.setAttribute('aria-expanded', o); };
  lgBtn.onclick = e => { e.stopPropagation(); ouvreLg(!lg.classList.contains('ouvert')); };
  const filtre = lg.querySelector('.lg-filtre'), sansAcc = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  filtre.onclick = e => e.stopPropagation();
  filtre.oninput = () => { const q = sansAcc(filtre.value.trim()); lg.querySelectorAll('[data-l]').forEach(a => a.hidden = q && !sansAcc(a.dataset.n).includes(q)); };
  addEventListener('click', e => { if (!lg.contains(e.target)) ouvreLg(false); });
  lg.querySelectorAll('[data-l]').forEach(a => a.onclick = e => {
    e.preventDefault(); e.stopPropagation();
    const c = a.dataset.l, dom = location.hostname;
    for (const d of ['', `; domain=${dom}`, `; domain=.${dom}`]) document.cookie = `googtrans=${c === 'fr' ? '' : `/fr/${c}`}; path=/${d}${c === 'fr' ? '; max-age=0' : ''}`;
    location.reload();
  });
  if (LANGUE !== 'fr') {
    document.body.insertAdjacentHTML('beforeend', '<div id="gt" hidden></div>');
    window.gtInit = () => new google.translate.TranslateElement({ pageLanguage: 'fr', autoDisplay: false }, 'gt');
    const s = document.createElement('script'); s.src = 'https://translate.google.com/translate_a/element.js?cb=gtInit'; s.async = true;
    document.head.appendChild(s);
  }

  /* Recherche */
  const rech = document.querySelector('.rech'), champ = rech.querySelector('input'), res = rech.querySelector('.res');
  const sansAccent = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const tout = () => [
    ...(window.APPS || []).map(a => ({ g: 'Applis', t: a.nom, s: a.court, u: racine + window.lienApp(a), a, mots: [a.nom, a.court, a.desc, window.TYPES[a.type], a.lang, ...(a.points || [])].join(' ') })),
    ...PAGES.map(p => ({ g: 'Pages', t: p[1], s: 'Page du site', u: racine + p[0], mots: p[1] })),
    ...(window.VIDEOS || []).map(v => ({ g: 'Vidéos', t: v[1], s: 'Vidéo YouTube', u: 'https://www.youtube.com/watch?v=' + v[0], mots: v[1] + ' vidéo youtube' })),
    { g: 'Réseaux', t: 'YouTube', s: '@myblackwhite.officiel', u: R.youtube, mots: 'youtube chaine video' },
    { g: 'Réseaux', t: 'TikTok', s: '@myblackwhite.officiel', u: R.tiktok, mots: 'tiktok' },
    { g: 'Réseaux', t: 'Discord', s: 'Rejoindre le serveur', u: R.discord, mots: 'discord aide serveur communaute' },
    { g: 'Réseaux', t: 'GitHub', s: 'Le code (usage perso)', u: R.github, mots: 'github code depot source' }
  ];
  let sel = 0, liste = [];
  const affiche = () => {
    const q = sansAccent(champ.value.trim());
    liste = tout().filter(x => !q || q.split(/\s+/).every(m => sansAccent(x.t + ' ' + x.mots).includes(m))).slice(0, 30);
    sel = 0;
    if (!liste.length) { res.innerHTML = '<p>Rien trouvé. Essaie un autre mot.</p>'; return; }
    let g = '', h = '';
    liste.forEach((x, i) => {
      if (x.g !== g) { g = x.g; h += `<h5>${esc(g)}</h5>`; }
      const ic = x.a ? `<i style="background:linear-gradient(135deg,${x.a.a},${x.a.a2})">${esc(x.a.nom[0])}</i>` : `<i style="background:#ffffff14">${esc(x.t[0])}</i>`;
      h += `<a href="${esc(x.u)}" data-i="${i}"${i === 0 ? ' class="sel"' : ''}>${ic}<div><b>${esc(x.t)}</b><small>${esc(x.s)}</small></div></a>`;
    });
    res.innerHTML = h;
  };
  const ouvrir = () => { rech.classList.add('ouvert'); champ.value = ''; affiche(); setTimeout(() => champ.focus(), 30); };
  const fermer = () => rech.classList.remove('ouvert');
  window.ouvrirRecherche = ouvrir;
  ent.querySelector('.chercher').onclick = ouvrir;
  rech.onclick = e => { if (e.target === rech) fermer(); };
  champ.oninput = affiche;
  champ.onkeydown = e => {
    const els = res.querySelectorAll('a');
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + els.length) % els.length;
      els.forEach((a, i) => a.classList.toggle('sel', i === sel)); els[sel]?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter' && els[sel]) location.href = els[sel].href;
  };
  addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); rech.classList.contains('ouvert') ? fermer() : ouvrir(); }
    else if (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); ouvrir(); }
    else if (e.key === 'Escape') fermer();
  });

  /* Apparition au défilement */
  const vu = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vu'); vu.unobserve(e.target); } }), { threshold: 0, rootMargin: '0px 0px -12% 0px' });
  window.animer = (racineEl = document) => racineEl.querySelectorAll('.apparait:not(.vu)').forEach((el, i) => { el.style.transitionDelay = (el.dataset.d || 0) + 'ms'; vu.observe(el); });
  addEventListener('DOMContentLoaded', () => window.animer());

  /* Fondu en changeant de page */
  document.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || a.target || a.hasAttribute('download')) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || (u.pathname === location.pathname && u.hash)) return;
    e.preventDefault();
    if (a.dataset.film && !calme) return window.film(u.href, a.dataset.film);
    document.body.classList.add('sort'); setTimeout(() => location.href = u.href, 160);
  });
  addEventListener('pageshow', () => { document.body.classList.remove('sort'); document.querySelectorAll('.projo').forEach(p => p.remove()); });

  /* Bobine : la pellicule défile comme dans un vieux projecteur jusqu'à la page choisie */
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NOMS = PAGES.map(p => p[1]);
  const image = (t, n) => `<div class="projo-img"><div class="projo-cadre"><span class="projo-num">${String(n).padStart(2, '0')}A ▸ MBW 400 NOIR</span><b>${esc(t)}</b></div></div>`;
  /* Réduit le titre jusqu'à ce que le mot le plus long tienne sans être coupé */
  const ajuste = p => p.querySelectorAll('.projo-cadre b').forEach(b => {
    const box = b.parentElement, max = box.clientWidth - parseFloat(getComputedStyle(box).paddingLeft) * 2;
    let t = parseFloat(getComputedStyle(b).fontSize);
    b.style.whiteSpace = 'nowrap';
    const plein = b.textContent;
    const mot = () => { let w = 0; plein.split(/\s+/).forEach(m => { b.textContent = m; w = Math.max(w, b.scrollWidth); }); b.textContent = plein; return w; };
    while (t > 24 && mot() > max) { t -= 4; b.style.fontSize = t + 'px'; }
    b.style.whiteSpace = '';
  });
  window.film = (href, titre) => {
    const n = NOMS.indexOf(titre) + 1 || 1;
    const avant = Array.from({ length: 9 }, (_, i) => NOMS[(n + i * 3) % NOMS.length]);
    const p = document.createElement('div');
    p.className = 'projo';
    p.innerHTML = `<div class="projo-rail">${avant.map((t, i) => image(t, (n + i * 3) % NOMS.length + 1)).join('')}${image(titre, n)}</div>`;
    document.body.appendChild(p);
    ajuste(p);
    const rail = p.firstChild, h = p.querySelector('.projo-img').offsetHeight;
    rail.animate([
      { transform: 'translateY(0)', filter: 'blur(0)' },
      { transform: `translateY(${-h * 2.5}px)`, filter: 'blur(4px)', offset: .3 },
      { transform: `translateY(${-h * 8.6}px)`, filter: 'blur(2px)', offset: .78 },
      { transform: `translateY(${-h * 9.06}px)`, filter: 'blur(0)', offset: .9 },
      { transform: `translateY(${-h * 9}px)`, filter: 'blur(0)' }
    ], { duration: 1150, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'forwards' });
    try { sessionStorage.setItem('film', JSON.stringify([titre, n])); } catch (e) {}
    setTimeout(() => location.href = href, 1250);
  };
  try {
    const f = JSON.parse(sessionStorage.getItem('film') || 'null');
    sessionStorage.removeItem('film');
    if (f && !calme) {
      const p = document.createElement('div');
      p.className = 'projo arrive';
      p.innerHTML = `<div class="projo-rail">${image(f[0], f[1])}</div>`;
      document.body.appendChild(p);
      ajuste(p);
      setTimeout(() => {
        p.animate([{ opacity: 1 }, { opacity: 1, offset: .55 }, { opacity: 0 }], { duration: 700, fill: 'forwards' });
        p.firstChild.animate([{ transform: 'translateY(0)', filter: 'blur(0)' }, { transform: 'translateY(-105%)', filter: 'blur(5px)' }], { duration: 520, easing: 'cubic-bezier(.6,0,.9,.4)', fill: 'forwards' });
        setTimeout(() => p.remove(), 720);
      }, 260);
    }
  } catch (e) {}
})();

/* Loupe : développe en couleur le cliché qui passe au centre de l'écran (téléphone et ordinateur). */
(() => {
  if (!('IntersectionObserver' in window)) return;
  const bascule = es => es.forEach(e => e.target.classList.toggle('developpe', e.isIntersecting));
  const vertical = new IntersectionObserver(bascule, { rootMargin: '-38% 0px -38% 0px' });
  const horizontal = new IntersectionObserver(bascule, { rootMargin: '0px -36% 0px -36%' });
  const suivre = () => {
    document.querySelectorAll('.carte:not([data-loupe]),.video:not([data-loupe])').forEach(e => { e.dataset.loupe = 1; vertical.observe(e); });
    document.querySelectorAll('.cliche:not([data-loupe])').forEach(e => { e.dataset.loupe = 1; horizontal.observe(e); });
  };
  suivre();
  new MutationObserver(suivre).observe(document.body, { childList: true, subtree: true });
})();
