/* Flowka - decors 3D des sections, apres l'histoire.
 * Quatre pieces dans le meme style que le bureau de l'histoire :
 *   office : bureau et portable (demo, fondateur)
 *   bank   : guichet de paiement (tarifs)
 *   qa     : salle de questions-reponses (questions)
 *   visio  : appel video (contact)
 * La camera glisse d'une piece a l'autre selon la section visible (#bglayer[data-on]).
 * Le rendu s'arrete quand le decor n'est pas affiche. */
import * as T from 'three';
import { LineSegments2 } from 'three/examples/jsm/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/examples/jsm/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';

const layer = document.getElementById('bglayer'), host = document.getElementById('bg3d');
if (layer && host) {
  let started = false;
  const go = () => { if (!started && layer.dataset.on && layer.dataset.on !== 'none') { started = true; start(); } };
  new MutationObserver(go).observe(layer, { attributes: true, attributeFilter: ['data-on'] }); go();
}

function start() {
  const INK = '#123F50';
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k;
  const io = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  let r;
  try { r = new T.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return; }
  r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap;
  r.setClearColor('#eef4f6', 1);
  host.appendChild(r.domElement);
  const sc = new T.Scene(), cam = new T.PerspectiveCamera(42, 1.6, .1, 200);
  const mats = [];
  const lm = (w = 2.4, c = INK) => { const m = new LineMaterial({ color: c, linewidth: w }); mats.push(m); return m; };
  const ink = lm(), thin = lm(1.5);
  const mat = (c, o = {}) => new T.MeshLambertMaterial({ color: c, polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 2, ...o });
  const edges = (g, a = 28, m = ink) => new LineSegments2(new LineSegmentsGeometry().fromEdgesGeometry(new T.EdgesGeometry(g, a)), m);
  function solid(g, m, { line = ink, angle = 28, p = sc, pos, rot, cast = true } = {}) { const o = new T.Mesh(g, m); o.castShadow = cast; o.receiveShadow = true; if (line) o.add(edges(g, angle, line)); if (pos) o.position.set(...pos); if (rot) o.rotation.set(...rot); p.add(o); return o; }
  const box = (w, h, d, c, o) => solid(new T.BoxGeometry(w, h, d), mat(c), o);
  const cyl = (r1, r2, h, c, o) => solid(new T.CylinderGeometry(r1, r2, h, 40), mat(c), { angle: 40, ...o });
  const C = (w, h, s = 1.5) => { const c = document.createElement('canvas'); c.width = w * s; c.height = h * s; const x = c.getContext('2d'); x.scale(s, s); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; t.x = x; t.w = w; t.h = h; return t; };
  const tx = (x, s, px, py, sz, w = 500, c = '#0F172A', al = 'left') => { x.font = `${w} ${sz}px Inter, system-ui, sans-serif`; x.fillStyle = c; x.textAlign = al; x.fillText(s, px, py); };
  const rr = (x, a, b, w, h, rad, c) => { x.fillStyle = c; x.beginPath(); x.roundRect(a, b, w, h, rad); x.fill(); };
  const screen = (p, w, h, tex, pos, rot) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: tex })); if (pos) m.position.set(...pos); if (rot) m.rotation.set(...rot); p.add(m); return m; };

  // lumieres communes
  const hemi = new T.HemisphereLight('#ffffff', '#e7eef1', 2.4); sc.add(hemi);
  const sun = new T.DirectionalLight('#fff3dc', 1.1); sun.castShadow = true; sun.shadow.mapSize.set(2048, 1024);
  Object.assign(sun.shadow.camera, { left: -20, right: 200, top: 30, bottom: -14, far: 120 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03;
  sun.position.set(60, 26, 30); sun.target.position.set(90, 0, -4); sc.add(sun, sun.target);

  // une piece : mur, plinthe, sol
  const room = (X, wall, floor) => {
    const g = new T.Group(); g.position.x = X; sc.add(g);
    const w = new T.Mesh(new T.PlaneGeometry(64, 40), mat(wall)); w.position.set(0, 8, -8); w.receiveShadow = true; g.add(w);
    const f = new T.Mesh(new T.PlaneGeometry(64, 40), mat(floor)); f.rotation.x = -Math.PI / 2; f.position.set(0, -6, 10); f.receiveShadow = true; g.add(f);
    box(64, .6, .2, '#ffffff', { p: g, pos: [0, -5.7, -7.9], line: thin });
    return g;
  };
  const plant = (p, x, y, z, k = 1) => {
    cyl(.7 * k, .55 * k, 1.3 * k, '#ffffff', { p, pos: [x, y + .65 * k, z] });
    [[0, 2.5, 0, 0, 1.15], [-.5, 2.1, .1, .5, 1], [.5, 2.2, -.1, -.5, 1], [-.75, 1.6, .2, .9, .8], [.7, 1.7, .2, -.9, .8]]
      .forEach(([dx, yy, dz, rz, s]) => solid(new T.SphereGeometry(.42, 18, 10), mat('#9fded5'), { p, pos: [x + dx * k, y + yy * k, z + dz * k], rot: [0, 0, rz], line: thin }).scale.set(.7 * s * k, 1.7 * s * k, .35 * k));
  };
  const mug = (p, x, y, z) => { cyl(.42, .38, .9, '#ffffff', { p, pos: [x, y + .45, z] }); const m = new T.Mesh(new T.CircleGeometry(.36, 32), mat('#5b4636')); m.rotation.x = -Math.PI / 2; m.position.set(x, y + .905, z); m.material.polygonOffset = false; p.add(m); };
  const steam = []; const steamAt = (p, x, y, z) => { for (let i = 0; i < 3; i++) { const s = new T.Mesh(new T.SphereGeometry(.16, 12, 8), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .8 })); s.position.set(x, y, z); p.add(s); steam.push({ s, x, y, z, k: i / 3 }); } };
  const desk = (p, x, w, d, c = '#dde8ec') => { box(w, .42, d, c, { p, pos: [x, -.21, 0] }); box(.4, 5.8, d - .8, '#c6d6dc', { p, pos: [x - w / 2 + .6, -3.1, 0] }); box(.4, 5.8, d - .8, '#c6d6dc', { p, pos: [x + w / 2 - .6, -3.1, 0] }); };

  // ---------- 1. bureau (demo, fondateur)
  const R1 = room(0, '#eef4f6', '#d6e0e2');
  desk(R1, 0, 20, 8);
  // fenetre
  { const sky = C(400, 260); const x = sky.x; const g = x.createLinearGradient(0, 0, 0, 260); g.addColorStop(0, '#cfe8f0'); g.addColorStop(1, '#f6e7c8'); x.fillStyle = g; x.fillRect(0, 0, 400, 260);
    x.fillStyle = '#c3d0d6'; [[10, 150, 60], [80, 120, 50], [140, 170, 70], [220, 110, 55], [285, 150, 60], [350, 130, 50]].forEach(([a, b, w]) => x.fillRect(a, b, w, 260 - b)); sky.needsUpdate = true;
    screen(R1, 8, 5.2, sky, [-6.5, 8, -7.9]); box(8.6, .3, .8, '#ffffff', { p: R1, pos: [-6.5, 5.25, -7.6] }); box(8.6, .3, .3, '#ffffff', { p: R1, pos: [-6.5, 10.75, -7.85] }); box(.3, 5.5, .3, '#ffffff', { p: R1, pos: [-6.5, 8, -7.85], line: thin }); }
  // grand ecran avec la demo
  const demoTex = C(640, 360);
  const mon = new T.Group(); mon.position.set(1.5, 0, -1.6); R1.add(mon);
  box(9.2, 5.4, .35, '#164E63', { p: mon, pos: [0, 4.4, 0] }); screen(mon, 8.7, 4.9, demoTex, [0, 4.4, .18]);
  box(.5, 1.7, .4, '#164E63', { p: mon, pos: [0, .85, 0], line: thin }); box(3, .16, 1.6, '#164E63', { p: mon, pos: [0, .08, 0] });
  plant(R1, -8, 0, 1.2); mug(R1, 7.2, 0, 1.6); steamAt(R1, 7.2, 1.1, 1.6);
  box(3.6, .14, 1.3, '#e8eff2', { p: R1, pos: [1.2, .07, 2.1], line: thin });
  // etagere
  box(5, .2, 1, '#ffffff', { p: R1, pos: [9, 8.6, -7.4] });
  [['#164E63', 1.7], ['#ffffff', 1.5], ['#14B8A6', 1.6], ['#dbe6ea', 1.4]].reduce((xx, [c, h]) => (box(.4, h, .8, c, { p: R1, pos: [xx, 8.7 + h / 2, -7.4], line: thin }), xx + .45), 7.4);
  function drawDemo(t) {
    const x = demoTex.x, w = 640, h = 360; x.fillStyle = '#164E63'; x.fillRect(0, 0, w, h);
    const g = x.createRadialGradient(200, 80, 10, 200, 80, 420); g.addColorStop(0, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    tx(x, 'flowka', 36, 70, 40, 750, '#ffffff'); tx(x, '.', 36 + x.measureText('flowka').width, 70, 40, 750, '#14B8A6');
    tx(x, 'DÉMO', 38, 98, 13, 650, 'rgba(255,255,255,.7)');
    const k = 1 + .06 * Math.sin(t * 2.4); x.save(); x.translate(w / 2, h / 2 + 10); x.scale(k, k);
    x.fillStyle = '#ffffff'; x.beginPath(); x.arc(0, 0, 38, 0, 7); x.fill(); x.fillStyle = '#164E63'; x.beginPath(); x.moveTo(-10, -16); x.lineTo(18, 0); x.lineTo(-10, 16); x.fill(); x.restore();
    rr(x, 36, h - 34, w - 72, 6, 3, 'rgba(255,255,255,.25)'); rr(x, 36, h - 34, (w - 72) * ((t / 12) % 1), 6, 3, '#14B8A6');
    demoTex.needsUpdate = true;
  }

  // ---------- 2. guichet (tarifs)
  const R2 = room(60, '#eaf1ef', '#d4dedd');
  box(26, 4.6, 3, '#164E63', { p: R2, pos: [0, -3.7, -.4] }); box(26.6, .4, 3.6, '#ffffff', { p: R2, pos: [0, -1.2, -.4] });
  box(26, .35, 6, '#dde8ec', { p: R2, pos: [0, -1.0, 3.8], line: thin });
  // vitre du guichet
  { const gl = new T.Mesh(new T.PlaneGeometry(12, 6), new T.MeshLambertMaterial({ color: '#dff3f0', transparent: true, opacity: .35 })); gl.position.set(-2, 2.2, -1.6); R2.add(gl);
    box(12.4, .25, .25, '#ffffff', { p: R2, pos: [-2, 5.2, -1.6], line: thin }); box(.25, 6, .25, '#ffffff', { p: R2, pos: [-8.1, 2.2, -1.6], line: thin }); box(.25, 6, .25, '#ffffff', { p: R2, pos: [4.1, 2.2, -1.6], line: thin }); }
  // tableau des prix au mur
  const priceTex = C(520, 300);
  { const x = priceTex.x; x.fillStyle = '#ffffff'; x.fillRect(0, 0, 520, 300); tx(x, 'Essentiel', 34, 66, 30, 700, '#164E63'); tx(x, '490 €', 34, 150, 74, 760, '#0F172A'); tx(x, 'une fois', 250, 150, 22, 500, '#64748B'); tx(x, '99 € / mois', 34, 214, 40, 700, '#0F766E'); rr(x, 34, 246, 200, 8, 4, '#14B8A6'); priceTex.needsUpdate = true; }
  box(8.4, 5, .3, '#ffffff', { p: R2, pos: [8.4, 9, -7.8] }); screen(R2, 7.8, 4.5, priceTex, [8.4, 9, -7.62]);
  // terminal de paiement, carte, ticket
  const term = new T.Group(); term.position.set(4.6, -.82, 3.2); term.rotation.set(-.35, -.3, 0); R2.add(term);
  box(2.2, .55, 3.4, '#164E63', { p: term, pos: [0, .27, 0] });
  const termTex = C(200, 120); screen(term, 1.7, 1.0, termTex, [0, .56, -.8], [-Math.PI / 2, 0, 0]);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) box(.36, .12, .3, '#ffffff', { p: term, pos: [-.55 + i * .55, .6, .25 + j * .42], line: null });
  const card = new T.Group(); R2.add(card); box(2.6, .08, 1.65, '#14B8A6', { p: card, pos: [0, 0, 0], line: thin }); box(.5, .09, .38, '#F3C263', { p: card, pos: [-.7, .01, -.2], line: null });
  const rcpt = new T.Mesh(new T.PlaneGeometry(1.2, 2.4), mat('#ffffff', { side: T.DoubleSide })); rcpt.geometry.translate(0, -1.2, 0); term.add(rcpt);
  // document signe et stylo
  { const doc = C(300, 400); const x = doc.x; x.fillStyle = '#fff'; x.fillRect(0, 0, 300, 400); tx(x, 'Bon pour accord', 28, 52, 22, 700, '#164E63'); x.fillStyle = '#d5dfe4'; for (let i = 0; i < 7; i++) x.fillRect(28, 90 + i * 30, 230 - (i % 3) * 40, 8);
    x.strokeStyle = '#164E63'; x.lineWidth = 3; x.beginPath(); x.moveTo(40, 340); x.bezierCurveTo(70, 300, 90, 370, 120, 330); x.bezierCurveTo(140, 305, 150, 350, 190, 330); x.stroke(); doc.needsUpdate = true;
    const d = new T.Mesh(new T.PlaneGeometry(3, 4), new T.MeshLambertMaterial({ map: doc })); d.rotation.set(-Math.PI / 2, 0, .2); d.position.set(-4.5, -.8, 3.6); d.receiveShadow = true; R2.add(d);
    const pen = solid(new T.CylinderGeometry(.09, .09, 3, 12), mat('#14B8A6'), { p: R2, line: null }); pen.rotation.set(0, 0, Math.PI / 2 - .2); pen.rotation.y = .6; pen.position.set(-2.2, -.7, 3.4); }
  // pile de pieces
  const coins = []; for (let i = 0; i < 6; i++) coins.push(cyl(.5, .5, .16, '#F3C263', { p: R2, pos: [1.4, -.74 + i * .17, 4.4], line: thin }));
  plant(R2, -11, -.82, 3.4, .9);
  function drawTerm(ok) { const x = termTex.x; x.fillStyle = ok ? '#DCFCE7' : '#dff5f1'; x.fillRect(0, 0, 200, 120); if (ok) { x.strokeStyle = '#15803D'; x.lineWidth = 10; x.lineCap = 'round'; x.beginPath(); x.moveTo(70, 62); x.lineTo(92, 84); x.lineTo(134, 38); x.stroke(); } else { tx(x, '490,00 €', 100, 72, 30, 700, '#164E63', 'center'); } termTex.needsUpdate = true; }

  // ---------- 3. salle de questions (questions)
  const R3 = room(120, '#e3ecee', '#cfdadc');
  // estrade, pupitre, ecran
  box(18, 1, 6, '#ffffff', { p: R3, pos: [0, -5.5, -4.5] });
  const pup = new T.Group(); pup.position.set(-4, -5, -3.2); R3.add(pup);
  solid(new T.CylinderGeometry(1.2, 1.5, 5, 4, 1), mat('#164E63'), { p: pup, pos: [0, 2.5, 0], rot: [0, Math.PI / 4, 0] });
  box(2.8, .2, 1.8, '#ffffff', { p: pup, pos: [0, 5.1, .1], rot: [.3, 0, 0] });
  for (const s of [-1, 1]) { const m = solid(new T.CylinderGeometry(.04, .04, 1.6, 8), mat(INK), { p: pup, line: null }); m.position.set(s * .5, 5.8, .3); m.rotation.z = s * .3; cyl(.16, .16, .45, '#164E63', { p: pup, pos: [s * .73, 6.6, .3], line: null }); }
  const qTex = C(560, 320);
  box(13, 7.6, .3, '#ffffff', { p: R3, pos: [3.5, 7.4, -7.7] }); screen(R3, 12.4, 7, qTex, [3.5, 7.4, -7.53]);
  // rangees de chaises vues de dos
  const chairs = new T.Group(); R3.add(chairs);
  for (let row = 0; row < 3; row++) for (let i = 0; i < 6; i++) {
    const cg = new T.Group(); cg.position.set(-10 + i * 4 + (row % 2) * 1.2, -6, 2.5 + row * 3.6); chairs.add(cg);
    box(2.6, .3, 2.4, '#ffffff', { p: cg, pos: [0, 2.6, 0], line: thin }); box(2.6, 2.6, .3, '#14B8A6', { p: cg, pos: [0, 4, 1.1] }); box(.2, 2.6, .2, '#94A3B8', { p: cg, pos: [0, 1.3, 0], line: null });
  }
  // une personne leve la main (bras)
  const arm = new T.Group(); arm.position.set(-1.6, -1.2, 6.2); R3.add(arm);
  solid(new T.CylinderGeometry(.22, .22, 3, 12), mat('#164E63'), { p: arm, pos: [0, 1.5, 0], line: null }); solid(new T.SphereGeometry(.38, 16, 10), mat('#f4d8c4'), { p: arm, pos: [0, 3.1, 0], line: thin });
  const bubble = new T.Group(); bubble.position.set(-1.6, 4.4, 6.2); R3.add(bubble);
  { const bt = C(240, 120); const x = bt.x; rr(x, 0, 0, 240, 100, 30, '#ffffff'); x.beginPath(); x.moveTo(60, 98); x.lineTo(40, 120); x.lineTo(90, 98); x.fill(); tx(x, '?', 120, 76, 70, 800, '#14B8A6', 'center'); bt.needsUpdate = true;
    const m = new T.Mesh(new T.PlaneGeometry(2.4, 1.2), new T.MeshBasicMaterial({ map: bt, transparent: true })); bubble.add(m); }
  plant(R3, 10.5, -5, -4.5, 1.2);
  function drawQ(t) { const x = qTex.x, w = 560, h = 320; x.fillStyle = '#164E63'; x.fillRect(0, 0, w, h); tx(x, 'Questions', 36, 56, 26, 700, 'rgba(255,255,255,.8)');
    const qs = ['Faut-il changer de logiciel ?', 'Où sont mes données ?', 'Comment mesure-t-on le résultat ?']; const k = Math.floor(t / 3) % 3;
    qs.forEach((q, i) => { rr(x, 36, 92 + i * 66, w - 72, 50, 12, i === k ? '#14B8A6' : 'rgba(255,255,255,.12)'); tx(x, q, 56, 124 + i * 66, 20, 600, i === k ? '#0F172A' : '#ffffff'); });
    qTex.needsUpdate = true; }

  // ---------- 4. visio (contact)
  const R4 = room(180, '#eef4f6', '#d6e0e2');
  desk(R4, 0, 22, 8);
  const vTex = C(640, 400);
  const scr = new T.Group(); scr.position.set(0, 0, -1.8); R4.add(scr);
  box(11.6, 7.2, .4, '#164E63', { p: scr, pos: [0, 5.2, 0] }); screen(scr, 11, 6.7, vTex, [0, 5.2, .21]);
  box(.6, 1.6, .5, '#164E63', { p: scr, pos: [0, .8, 0], line: thin }); box(3.4, .16, 1.8, '#164E63', { p: scr, pos: [0, .08, 0] });
  const camLed = new T.Mesh(new T.SphereGeometry(.09, 10, 8), new T.MeshBasicMaterial({ color: '#14B8A6' })); camLed.position.set(0, 8.65, .25); scr.add(camLed);
  box(5, .16, 1.6, '#e8eff2', { p: R4, pos: [0, .08, 2.4], line: thin }); mug(R4, 6.2, 0, 2); steamAt(R4, 6.2, 1.1, 2);
  plant(R4, -8.6, 0, .6); { const ph = new T.Group(); ph.position.set(-4.6, .06, 2.4); ph.rotation.y = .3; R4.add(ph); box(1.1, .12, 2.1, '#164E63', { p: ph, pos: [0, 0, 0] }); }
  // casque
  { const hs = solid(new T.TorusGeometry(.9, .12, 10, 24, Math.PI), mat('#164E63'), { p: R4, line: null }); hs.position.set(4, 1.0, -.6); hs.rotation.set(0, .5, 0); cyl(.35, .35, .3, '#14B8A6', { p: R4, pos: [3.2, .55, -1.1], rot: [0, 0, Math.PI / 2], line: null }); cyl(.35, .35, .3, '#14B8A6', { p: R4, pos: [4.8, .55, -.1], rot: [0, 0, Math.PI / 2], line: null }); }
  function person(x, a, b, w, h, c) { const cx = a + w / 2, cy = b + h * .45; x.fillStyle = c; x.beginPath(); x.arc(cx, cy, h * .17, 0, 7); x.fill(); x.beginPath(); x.ellipse(cx, b + h, h * .32, h * .3, 0, Math.PI, 0); x.fill(); }
  function drawV(t) { const x = vTex.x, w = 640, h = 400; x.fillStyle = '#0f3a4b'; x.fillRect(0, 0, w, h);
    const tw = 296, th = 160, pad = 16, sp = Math.floor(t / 2.5) % 3;
    const tiles = [[pad, pad], [pad * 2 + tw, pad], [pad, pad * 2 + th], [pad * 2 + tw, pad * 2 + th]];
    tiles.forEach(([a, b], i) => { rr(x, a, b, tw, th, 12, '#1d5a70'); x.save(); x.beginPath(); x.roundRect(a, b, tw, th, 12); x.clip();
      if (i === 3) { tx(x, 'flowka', a + tw / 2 - 8, b + th / 2 + 14, 40, 750, '#ffffff', 'center'); tx(x, '.', a + tw / 2 + 54, b + th / 2 + 14, 40, 750, '#14B8A6', 'center'); }
      else person(x, a, b, tw, th, ['#9fded5', '#c9d8de', '#F3C263'][i]);
      x.restore(); if (i === sp) { x.strokeStyle = '#14B8A6'; x.lineWidth = 5; x.beginPath(); x.roundRect(a + 2, b + 2, tw - 4, th - 4, 11); x.stroke(); } });
    const by = h - 36; [w / 2 - 66, w / 2 - 22, w / 2 + 22].forEach(cx => { x.fillStyle = 'rgba(255,255,255,.18)'; x.beginPath(); x.arc(cx, by, 15, 0, 7); x.fill(); });
    rr(x, w / 2 + 48, by - 12, 44, 24, 12, '#e05252'); vTex.needsUpdate = true; }

  // ---------- cameras par piece
  const shots = { office: [0, 6.2, 17, 0, 3.2, -3], bank: [60, 5.2, 17, 0 + 60, 2.2, -3], qa: [120, 5.8, 19, 120, 2.4, -3], visio: [180, 6.2, 17, 180, 3.6, -3] };
  let from = shots.office, to = shots.office, t0 = 0, cur = 'office';
  const P = new T.Vector3(), L = new T.Vector3();
  function setTarget(k) { if (!shots[k] || k === cur) return; const now = performance.now(); from = current(now); to = shots[k]; t0 = now; cur = k; }
  function current(now) { const k = io(cl((now - t0) / 1400)); return from.map((v, i) => mix(v, to[i], k)); }
  setTarget(layer.dataset.on);
  new MutationObserver(() => setTarget(layer.dataset.on)).observe(layer, { attributes: true, attributeFilter: ['data-on'] });

  function resize() { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; r.setSize(w, h, false); cam.aspect = w / h; cam.fov = w / h < 1 ? 58 : 42; cam.filmGauge = 35;
    cam.filmOffset = w / h > 1.3 ? -.17 * 35 * 2 * Math.tan(cam.fov * Math.PI / 360) * cam.aspect : 0; cam.updateProjectionMatrix(); const px = r.getPixelRatio(); mats.forEach(m => m.resolution.set(w * px, h * px)); }
  new ResizeObserver(resize).observe(host); resize();
  const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let last = 0;
  function loop(now) {
    requestAnimationFrame(loop);
    const on = layer.dataset.on; if (!on || on === 'none' || document.hidden) return;
    if (now - last < (still ? 1000 : 33)) return; last = now;
    const t = now / 1000, c = current(now), sway = still ? 0 : 1;
    P.set(c[0] + Math.sin(t * .25) * 1.2 * sway, c[1] + Math.sin(t * .31) * .25 * sway, c[2]); L.set(c[3], c[4], c[5]);
    cam.position.copy(P); cam.lookAt(L);
    // animations
    if (cur === 'office') drawDemo(t);
    steam.forEach(o => { const k = (t * .35 + o.k) % 1; o.s.position.set(o.x + Math.sin(k * 6 + o.k * 9) * .15, o.y + k * 2.2, o.z); o.s.material.opacity = .7 * (1 - k); o.s.scale.setScalar(.6 + k * 1.2); });
    if (cur === 'bank') { const k = (t % 5) / 5, ins = cl((k - .1) / .25), out = cl((k - .75) / .2);
      card.position.set(4.6 + mix(3.4, .2, io(ins)) + out * 3.4, -.1 + .9 * (1 - ins) * 0 + .2, 3.2 + mix(1.6, .2, io(ins)) + out * 1.6); card.rotation.set(-.35, -.3 + (1 - ins) * .4, 0);
      const ok = k > .38 && k < .95; drawTerm(ok); rcpt.scale.y = ok ? cl((k - .4) / .25) * .9 + .01 : .01; rcpt.position.set(0, .3, -1.7); rcpt.rotation.x = Math.PI / 2 + .3;
      coins.forEach((m, i) => { m.visible = i < 3 + Math.floor(cl((k - .4) / .4) * 3.99); }); }
    if (cur === 'qa') { drawQ(t); const k = (Math.sin(t * 1.3) + 1) / 2; arm.rotation.z = mix(.25, -.05, k); bubble.position.y = 4.4 + Math.sin(t * 2) * .15; bubble.scale.setScalar(.85 + .15 * k); }
    if (cur === 'visio') { drawV(t); camLed.material.color.set(Math.floor(t * 1.5) % 2 ? '#14B8A6' : '#0F766E'); }
    r.render(sc, cam); host.classList.add('ready');
  }
  requestAnimationFrame(loop);
}
