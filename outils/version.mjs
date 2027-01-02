// Ajoute ?v=<empreinte> aux CSS/JS du site pour que les navigateurs prennent toujours la dernière version.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
const racine = join(dirname(new URL(import.meta.url).pathname), '..');
const fichiers = ['assets/style.css', 'assets/site.js', 'assets/apps.js', 'assets/discord.js'];
const v = Object.fromEntries(fichiers.map(f => [f, createHash('sha1').update(readFileSync(join(racine, f))).digest('hex').slice(0, 8)]));
const pages = [...readdirSync(racine).filter(f => f.endsWith('.html')).map(f => join(racine, f)), ...['demo', 'limpide'].flatMap(d => readdirSync(join(racine, d)).filter(f => f.endsWith('.html')).map(f => join(racine, d, f)))];
let n = 0;
for (const p of pages) {
  const avant = readFileSync(p, 'utf8');
  let s = avant;
  for (const f of fichiers) s = s.replace(new RegExp(`((?:\\.\\./)?${f.replace('.', '\\.')})(\\?v=[0-9a-f]+)?(?=["'])`, 'g'), `$1?v=${v[f]}`);
  if (s !== avant) { writeFileSync(p, s); n++; }
}
// Démos : leurs scripts et leur feuille de style, relatifs à leur dossier
for (const [dos, pg] of [['demo', 'app.html'], ['limpide', 'index.html']]) {
  const d = join(racine, dos), page = join(d, pg);
  const avant = readFileSync(page, 'utf8');
  const s = avant.replace(/(src|href)="([\w-]+\.(?:js|css))(\?v=[0-9a-f]+)?"/g, (m, a, f) => {
    try { return `${a}="${f}?v=${createHash('sha1').update(readFileSync(join(d, f))).digest('hex').slice(0, 8)}"`; } catch { return m; }
  });
  if (s !== avant) { writeFileSync(page, s); n++; }
}
console.log(`versions : ${n} pages mises à jour`);
