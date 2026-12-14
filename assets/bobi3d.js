/* Bobi en 3D (Three.js, chargé seulement quand Bobi est visible).
   L'humeur vient de la classe posée sur #bobi : matin, midi, gouter, soir, minuit.
   Si WebGL n'est pas dispo, l'image bobi.webp reste affichée. */
const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';
const boite = document.getElementById('bobi');

if (boite) new IntersectionObserver((e, o) => {
  if (e[0].isIntersecting) { o.disconnect(); import(THREE_URL).then(demarre).catch(() => {}); }
}, { rootMargin: '200px' }).observe(boite);

function demarre(THREE) {
  const humeur = ['matin', 'midi', 'gouter', 'soir', 'minuit'].find(c => boite.classList.contains(c)) || 'midi';
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let rendu;
  try { rendu = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch { return; }
  rendu.setPixelRatio(Math.min(devicePixelRatio, 2));
  rendu.outputColorSpace = THREE.SRGBColorSpace;
  const img = boite.querySelector('img');
  const L = img.clientWidth || 130, H = Math.round(L * 1.13);
  rendu.setSize(L, H);
  rendu.domElement.style.cssText = 'display:block;width:100%;height:auto';
  img.replaceWith(rendu.domElement);

  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(30, L / H, .1, 50);
  cam.position.set(0, 1.7, 7); cam.lookAt(0, 1.7, 0);
  const nuit = humeur === 'minuit';
  scene.add(new THREE.HemisphereLight(0xffffff, 0x444444, nuit ? 1.2 : 2.2));
  const soleil = new THREE.DirectionalLight(0xffffff, nuit ? 1.2 : 2.6); soleil.position.set(3, 5, 6); scene.add(soleil);

  // Matériaux façon dessin animé : 3 tons + contour noir
  const degrade = new THREE.DataTexture(new Uint8Array([70, 150, 255]), 3, 1, THREE.RedFormat);
  degrade.minFilter = degrade.magFilter = THREE.NearestFilter; degrade.needsUpdate = true;
  const toon = (c, map) => new THREE.MeshToonMaterial({ color: c, gradientMap: degrade, map });
  const encre = new THREE.MeshBasicMaterial({ color: 0x0a0a0a, side: THREE.BackSide });
  const piece = (geo, mat, parent, pos, ech = 1.07) => {
    const m = new THREE.Mesh(geo, mat); if (pos) m.position.set(...pos);
    if (ech) { const o = new THREE.Mesh(geo, encre); o.scale.setScalar(ech); m.add(o); }
    parent.add(m); return m;
  };
  const toile = (dessin, l = 512, h = 512) => {
    const c = document.createElement('canvas'); c.width = l; c.height = h;
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    t.redessine = (...a) => { dessin(c.getContext('2d'), ...a); t.needsUpdate = true; };
    t.redessine(); return t;
  };

  // --- Visage (redessiné pour cligner des yeux) ---
  const visage = toile((g, ferme) => {
    g.fillStyle = '#d6d5d1'; g.fillRect(0, 0, 512, 512);
    g.strokeStyle = '#8f8e8a'; g.lineWidth = 10; g.beginPath(); g.arc(256, 256, 236, 0, 7); g.stroke();
    for (let i = 0; i < 6; i++) { // fenêtres avec circuits
      const a = i * Math.PI / 3 + Math.PI / 2, x = 256 + Math.cos(a) * 168, y = 256 - Math.sin(a) * 168;
      g.save(); g.translate(x, y); g.rotate(-a + Math.PI / 2);
      g.fillStyle = '#1b1b1a'; g.beginPath(); g.ellipse(0, 0, 50, 34, 0, 0, 7); g.fill();
      g.strokeStyle = '#6d6d69'; g.lineWidth = 3; g.strokeRect(-18, -12, 36, 24);
      g.beginPath(); g.moveTo(-40, 0); g.lineTo(-18, 0); g.moveTo(18, 0); g.lineTo(40, 0); g.stroke(); g.restore();
    }
    g.fillStyle = '#e4e3df'; g.beginPath(); g.arc(256, 262, 118, 0, 7); g.fill();
    g.strokeStyle = g.fillStyle = '#111'; g.lineWidth = 9; g.lineCap = 'round';
    const oeil = (x, sens) => {
      if (ferme || humeur === 'minuit') { g.beginPath(); g.arc(x, 222, 22, .2, Math.PI - .2); g.stroke(); return; }
      if (humeur === 'gouter') { g.beginPath(); g.arc(x, 236, 22, Math.PI + .2, -.2); g.stroke(); return; }
      g.beginPath(); g.ellipse(x, 222, 18, 28, 0, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(x + 6 * sens, 210, 7, 0, 7); g.fill(); g.fillStyle = '#111';
      if (humeur === 'matin' || humeur === 'soir') { // paupières mi-closes
        g.fillStyle = '#e4e3df'; g.fillRect(x - 24, 190, 48, humeur === 'matin' ? 30 : 22);
        g.fillStyle = '#111'; g.beginPath(); g.moveTo(x - 24, humeur === 'matin' ? 220 : 212); g.lineTo(x + 24, humeur === 'matin' ? 220 : 212); g.stroke();
      }
    };
    oeil(214, 1); oeil(298, 1);
    g.fillStyle = '#bdbcb8'; g.beginPath(); g.ellipse(256, 262, 16, 12, 0, 0, 7); g.fill(); g.stroke(); // nez
    g.fillStyle = '#111';
    if (humeur === 'matin') { g.beginPath(); g.ellipse(256, 318, 26, 34, 0, 0, 7); g.fill(); }
    else if (humeur === 'minuit') { g.beginPath(); g.arc(256, 312, 12, 0, 7); g.stroke(); }
    else if (humeur === 'soir') { g.beginPath(); g.arc(256, 280, 46, .45, Math.PI - .45); g.stroke(); }
    else {
      g.beginPath(); g.moveTo(196, 292); g.quadraticCurveTo(256, 390, 316, 292); g.closePath(); g.fill();
      g.fillStyle = '#e0262b'; g.beginPath(); g.ellipse(256, 340, 26, 14, 0, 0, 7); g.fill();
    }
    g.strokeStyle = '#e0262b'; g.globalAlpha = .45; g.lineWidth = 6;
    for (const x of [170, 342]) { g.beginPath(); g.moveTo(x - 14, 280); g.lineTo(x + 14, 274); g.stroke(); }
    g.globalAlpha = 1;
  });
  const pellicule = toile(g => {
    g.fillStyle = '#242423'; g.fillRect(0, 0, 512, 64); g.fillStyle = '#dcdbd6';
    for (let x = 6; x < 512; x += 32) { g.fillRect(x, 6, 16, 10); g.fillRect(x, 48, 16, 10); }
  }, 512, 64);
  pellicule.wrapS = THREE.RepeatWrapping; pellicule.repeat.set(4, 1);

  // --- Construction ---
  const bobi = new THREE.Group(); scene.add(bobi);
  const corps = new THREE.Group(); corps.position.y = 1.6; bobi.add(corps);
  const tranche = piece(new THREE.CylinderGeometry(1, 1, .56, 48, 1, true), toon(0xffffff, pellicule), corps, null, 0);
  tranche.rotation.x = Math.PI / 2;
  for (const z of [.28, -.28]) {
    const f = new THREE.Mesh(new THREE.CircleGeometry(1, 64), toon(0xffffff, z > 0 ? visage : null));
    f.position.z = z; if (z < 0) { f.rotation.y = Math.PI; f.material.color.set(0x9a9a96); } corps.add(f);
    const r = new THREE.Mesh(new THREE.TorusGeometry(1, .055, 10, 64), toon(0x555553)); r.position.z = z; corps.add(r);
  }
  const beret = piece(new THREE.SphereGeometry(.6, 32, 16), toon(0x262626), corps, [.12, 1.02, 0], 1.05);
  beret.scale.set(1.05, .38, 1); beret.rotation.z = -.22;
  piece(new THREE.SphereGeometry(.07, 12, 8), toon(0x262626), beret, [0, .9, 0], 0);
  const antenne = new THREE.Group(); antenne.position.set(-.62, .82, .1); antenne.rotation.z = .25; corps.add(antenne);
  piece(new THREE.BoxGeometry(.16, .22, .1), toon(0x3a3a3a), antenne);
  piece(new THREE.CylinderGeometry(.015, .015, .4), toon(0x222222), antenne, [0, .3, 0], 0);
  piece(new THREE.SphereGeometry(.04), toon(0x222222), antenne, [0, .5, 0], 0);

  const tube = new THREE.CylinderGeometry(.055, .055, .42, 10);
  const gant = toon(0xf4f4f2), chaussure = toon(0x6e6e6a);
  const bras = s => { // s = 1 droite, -1 gauche
    const epaule = new THREE.Group(); epaule.position.set(.96 * s, -.12, 0); corps.add(epaule);
    piece(tube, toon(0x9a9a96), epaule, [0, -.21, 0]);
    const coude = new THREE.Group(); coude.position.y = -.42; epaule.add(coude);
    piece(tube, toon(0x9a9a96), coude, [0, -.21, 0]);
    const main = piece(new THREE.SphereGeometry(.17, 16, 12), gant, coude, [0, -.5, 0]);
    piece(new THREE.SphereGeometry(.07, 10, 8), gant, main, [-.13 * s, .06, .05]);
    return { epaule, coude };
  };
  const jambe = s => {
    const hanche = new THREE.Group(); hanche.position.set(.3 * s, .68, 0); bobi.add(hanche);
    piece(new THREE.CylinderGeometry(.06, .06, .5, 10), toon(0x9a9a96), hanche, [0, -.25, 0]);
    const p = piece(new THREE.SphereGeometry(.2, 16, 12), chaussure, hanche, [0, -.55, .1]);
    p.scale.set(1, .65, 1.45); return hanche;
  };
  const B = { d: bras(1), g: bras(-1) }, J = { d: jambe(1), g: jambe(-1) };

  // --- Animations ---
  let vise = 0, tourne = 0, cligne = 0;
  addEventListener('pointermove', e => { vise = (e.clientX / innerWidth - .5) * .9; });
  const S = Math.sin, horloge = new THREE.Clock();
  const pose = t => {
    bobi.position.y = 0; bobi.rotation.set(0, 0, 0); corps.rotation.set(0, 0, 0); corps.scale.setScalar(1);
    for (const k of ['d', 'g']) { B[k].epaule.rotation.set(0, 0, k === 'd' ? .15 : -.15); B[k].coude.rotation.set(0, 0, 0); J[k].rotation.set(0, 0, 0); }
    if (humeur === 'midi') { // marche
      const f = t * 6;
      J.d.rotation.x = S(f) * .6; J.g.rotation.x = -S(f) * .6;
      B.d.epaule.rotation.x = -S(f) * .6; B.g.epaule.rotation.x = S(f) * .6;
      B.d.coude.rotation.x = B.g.coude.rotation.x = -.5;
      bobi.position.y = Math.abs(S(f)) * .1; corps.rotation.z = S(f) * .05; bobi.rotation.y = S(t * .6) * .35;
    } else if (humeur === 'gouter') { // saute, bras en l'air
      const p = (t * 1.5) % 1, air = 4 * p * (1 - p);
      bobi.position.y = air * .7; corps.scale.set(1 + (1 - air) * .05, 1 - (1 - air) * .05, 1);
      B.d.epaule.rotation.z = 2.5 + S(t * 14) * .2; B.g.epaule.rotation.z = -2.5 - S(t * 14) * .2;
      J.d.rotation.x = J.g.rotation.x = -air * .5; corps.rotation.z = S(t * 3) * .08;
    } else if (humeur === 'matin') { // bâille, une main devant la bouche, s'étire
      const e = (S(t * .7) + 1) / 2;
      corps.rotation.z = S(t * .8) * .06; corps.scale.set(1, .97 + e * .05, 1);
      B.d.epaule.rotation.set(-.9, 0, .35); B.d.coude.rotation.set(-1.9, 0, -.6);
      B.g.epaule.rotation.z = -.15 - e * 2.4; B.g.coude.rotation.z = e * .4;
    } else if (humeur === 'soir') { // mains sur les hanches, se balance en rythme
      corps.rotation.z = S(t * 2) * .08; bobi.position.y = Math.abs(S(t * 2)) * .03;
      B.d.epaule.rotation.z = .6; B.d.coude.rotation.z = -2; B.g.epaule.rotation.z = -.6; B.g.coude.rotation.z = 2;
      J.d.rotation.x = Math.max(0, S(t * 4)) * -.25;
    } else { // minuit : assis, endormi
      bobi.position.y = -.42; J.d.rotation.x = J.g.rotation.x = -1.45;
      corps.rotation.set(.12, 0, .22); corps.scale.setScalar(1 + S(t * 1.3) * .02);
      B.d.epaule.rotation.set(-.5, 0, .2); B.g.epaule.rotation.set(-.5, 0, -.2);
      B.d.coude.rotation.x = B.g.coude.rotation.x = -.6;
    }
    tourne += (vise - tourne) * .05; bobi.rotation.y += tourne;
    if (humeur !== 'minuit' && humeur !== 'gouter') { // clignement toutes les 4 s
      const c = t % 4 < .14 ? 1 : 0; if (c !== cligne) { cligne = c; visage.redessine(c); }
    }
  };
  let visible = true;
  new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(boite);
  const boucle = () => {
    if (visible) { pose(calme ? 0 : horloge.getElapsedTime()); rendu.render(scene, cam); }
    if (!calme) requestAnimationFrame(boucle);
  };
  boucle();
}
