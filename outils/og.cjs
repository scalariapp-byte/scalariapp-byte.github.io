// Fabrique une image d'aperçu (1200x630) par appli pour les partages (Discord, WhatsApp, X…).
// Usage : node outils/og.cjs   (nécessite Playwright ; le site doit être servi sur http://localhost:8765)
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.goto('http://localhost:8765/applis.html', { waitUntil: 'load' });
  const ids = await p.evaluate(() => APPS.map(a => a.id));
  for (const id of [...ids, 'site']) {
    await p.evaluate(id => {
      const a = APPS.find(x => x.id === id);
      document.body.innerHTML = `<div id="og" style="position:fixed;inset:0;display:grid;grid-template-columns:1fr 470px;background:#0b0b0a;z-index:99999">
        <div style="background:#ecebe7;color:#121211;padding:56px 60px;display:flex;flex-direction:column;justify-content:space-between">
          <div style="display:flex;align-items:center;gap:14px;font:900 26px Archivo;font-stretch:75%;text-transform:uppercase"><img src="assets/logo-180.png" style="width:52px;height:52px;border-radius:6px">MyBlackWhite</div>
          <div><div style="font:900 ${a ? (a.nom.length > 12 ? 92 : 120) : 104}px/.9 Archivo;font-stretch:62%;text-transform:uppercase;position:relative">${a ? a.nom : 'Des applis simples, faites avec l\'IA.'}</div>
          <div style="font:400 26px/1.35 Archivo;margin-top:22px;color:#3a3936;max-width:20ch">${a ? (a.court || '') : 'Android · PC · Web · Code ouvert'}</div></div>
          <div style="font:700 15px Archivo;font-stretch:75%;letter-spacing:.14em;text-transform:uppercase;color:#55534e;border-top:2px solid #121211;padding-top:12px">${a ? TYPES[a.type] + ' · gratuit · code ouvert' : 'scalariapp-byte.github.io'}</div>
        </div>
        <div style="position:relative;overflow:hidden;display:grid;place-items:center">
          <div style="position:absolute;left:0;right:0;top:10px;height:18px;background:var(--perfo) 0 0/26px 18px repeat-x"></div>
          <div style="position:absolute;left:0;right:0;bottom:10px;height:18px;background:var(--perfo) 0 0/26px 18px repeat-x"></div>
          <div id="m" style="transform:scale(${a && a.forme === 'fen' ? .72 : .86})">${a ? maquette(a) : '<img src="assets/logo.png" style="width:340px">'}</div>
        </div></div>`;
    }, id);
    await p.waitForTimeout(400);
    await p.screenshot({ path: `assets/og/${id}.jpg`, type: 'jpeg', quality: 82 });
  }
  await b.close(); console.log(fs.readdirSync('assets/og').length + ' images');
})();
