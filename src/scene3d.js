/* Flowka - decor de l'histoire en 3D (meme decor que la video de demo).
 * Vue depuis la chaise : bureau, portable, fenetre, horloge, lampe. Le defilement
 * fait passer du jour a la nuit, empile les papiers, puis Flowka range tout.
 * Source : src/scene3d.js. Compile en assets/scene3d.js (voir README). */
import * as T from 'three';
import { LineSegments2 } from 'three/examples/jsm/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/examples/jsm/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';

const host = document.getElementById('scene3d');
if (host) start(host);

function start(host) {
  // ---------- outils
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), seg = (t, a, b) => cl((t - a) / (b - a)), mix = (a, b, k) => a + (b - a) * k;
  const io = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, out = k => 1 - Math.pow(1 - k, 4), ins = k => k * k * (3 - 2 * k);
  let seed = 7; const R = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }, rr = (a, b) => a + R() * (b - a);
  const col = (a, b, k) => '#' + new T.Color(a).lerp(new T.Color(b), k).getHexString();
  const INK = '#123F50';

  // ---------- rendu
  let r;
  try { r = new T.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return; }
  r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap;
  r.setClearColor('#eef4f6', 1);
  host.appendChild(r.domElement);
  const sc = new T.Scene(), cam = new T.PerspectiveCamera(44, 1.43, .1, 120);
  const mats = [];
  const lm = (w = 2.6, c = INK) => { const m = new LineMaterial({ color: c, linewidth: w }); mats.push(m); return m; };
  const ink = lm(), thin = lm(1.6);
  const mat = (c, o = {}) => new T.MeshLambertMaterial({ color: c, polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 2, ...o });
  const add = (p, o) => (p.add(o), o);
  const edges = (g, a = 28, m = ink) => new LineSegments2(new LineSegmentsGeometry().fromEdgesGeometry(new T.EdgesGeometry(g, a)), m);
  function solid(g, m, { line = ink, angle = 28, p = sc, pos, rot, cast = true } = {}) { const o = new T.Mesh(g, m); o.castShadow = cast; o.receiveShadow = true; if (line) o.add(edges(g, angle, line)); if (pos) o.position.set(...pos); if (rot) o.rotation.set(...rot); p.add(o); return o; }
  const box = (w, h, d, c, o) => solid(new T.BoxGeometry(w, h, d), mat(c), o);

  // lumieres
  const hemi = add(sc, new T.HemisphereLight('#ffffff', '#e7eef1', 2.2));
  const sun = add(sc, new T.DirectionalLight('#fff3dc', 1.3)); sc.add(sun.target); sun.position.set(-9, 17, 12); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 13, bottom: -10, far: 50 }); sun.shadow.radius = 4; sun.shadow.bias = -.0006; sun.shadow.normalBias = .03;
  const lamp = add(sc, new T.SpotLight('#ffd58a', 0, 40, .62, .55, 0)); lamp.castShadow = true; lamp.shadow.mapSize.set(1024, 1024); lamp.shadow.bias = -.0006; lamp.shadow.normalBias = .03; lamp.shadow.radius = 5;

  // ---------- textures dessinees
  const C = (w, h, f, s = 2) => { const c = document.createElement('canvas'); c.width = w * s; c.height = h * s; const x = c.getContext('2d'); x.scale(s, s); f(x, w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; t.c = x; return t; };
  const tx = (x, s, px, py, sz, w = 400, c = '#0F172A', al = 'left') => { x.font = `${w} ${sz}px Inter, system-ui, sans-serif`; x.fillStyle = c; x.textAlign = al; x.fillText(s, px, py); };
  const bar = (x, a, b, w, h, c = '#d5dfe4') => { x.fillStyle = c; x.beginPath(); x.roundRect(a, b, w, h, h / 2); x.fill(); };
  function docTex(kind, who, num, total, accent = '#164E63') {
    return C(420, 594, (x, w, h) => {
      x.fillStyle = '#fff'; x.fillRect(0, 0, w, h);
      tx(x, who, 34, 58, 17, 700, '#164E63'); bar(x, 34, 72, 120, 7); bar(x, 34, 86, 90, 7);
      tx(x, kind, w - 34, 64, kind.length > 9 ? 25 : 34, 800, accent, 'right'); tx(x, num, w - 34, 88, 13, 500, '#475569', 'right');
      bar(x, 34, 140, 64, 7, '#aebfc7'); bar(x, 34, 156, 130, 7); bar(x, 34, 172, 104, 7); bar(x, w - 164, 140, 130, 7); bar(x, w - 134, 156, 100, 7);
      x.fillStyle = '#E3EDF1'; x.fillRect(34, 212, w - 68, 28);
      for (let i = 0; i < 6; i++) { const y = 262 + i * 32; bar(x, 44, y, 110 + ((i * 67 + num.length * 31) % 90), 7); bar(x, 250, y, 34, 7); bar(x, w - 94, y, 50, 7, '#aebfc7'); x.fillStyle = '#E2E8F0'; x.fillRect(34, y + 18, w - 68, 1.5); }
      tx(x, 'Total', w - 170, 498, 16, 700, '#0F172A', 'right'); tx(x, total, w - 34, 498, 20, 800, '#0F172A', 'right');
    }, 1);
  }
  const docs = [docTex('FACTURE', 'Garrigue Matériaux', 'N° F-20418', '2 340,00 €'), docTex('DEVIS', 'Vidal Rénovation', 'N° D-0112', '7 815,60 €', '#0F766E'), docTex('BON DE LIVRAISON', 'Sud Carrelage', 'N° BL-3057', '48 m²'), docTex('RELANCE', 'Vidal Rénovation', '3e rappel', '3 996,00 €', '#B45309'), docTex('FACTURE', 'Électro Huveaune', 'N° 7731', '418,90 €'), docTex('DEVIS', 'Vidal Rénovation', 'N° D-0113', '12 480,00 €', '#0F766E'), docTex('PLANNING', 'Vidal Rénovation', 'Semaine 52', 'à refaire', '#B45309')];
  const env = C(440, 220, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.moveTo(0, 0); x.lineTo(w / 2, h * .56); x.lineTo(w, 0); x.stroke(); }, 1);
  const side = C(256, 64, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = '#b9c9d0'; for (let y = 7; y < h; y += 9) x.fillRect((y * 37) % 23, y, w - (y * 53) % 31, 1.6); }, 1);

  // ---------- piece
  const wall = new T.Mesh(new T.PlaneGeometry(70, 40), mat('#eef4f6')); wall.position.set(0, 6, -7); wall.receiveShadow = true; sc.add(wall);
  // fenetre et ciel
  const sky = C(900, 640, () => {}, 1); const win = new T.Group(); win.position.set(.5, 5.5, -6.95); sc.add(win);
  const WX = 8.4, WY = 5.9; win.add(new T.Mesh(new T.PlaneGeometry(WX, WY), new T.MeshBasicMaterial({ map: sky })));
  const bl = [[0, 130, 210], [130, 100, 280], [230, 150, 180], [380, 90, 250], [470, 130, 160], [600, 110, 230], [710, 90, 300], [800, 100, 200]];
  let birdsT = 0;
  function drawSky(n) {
    const x = sky.c, w = 900, h = 640;
    x.fillStyle = n < .5 ? col('#FDEAC4', '#e9a77c', n * 2) : col('#e9a77c', '#15384a', (n - .5) * 2); x.fillRect(0, 0, w, h);
    x.fillStyle = '#F3C263'; x.strokeStyle = INK; x.lineWidth = 4; x.beginPath(); x.arc(650, mix(210, 700, ins(cl(n * 1.5))), 62, 0, 7); x.fill(); x.stroke();
    x.globalAlpha = cl((n - .7) * 4); x.fillStyle = '#fff';
    for (const [a, b] of [[90, 80], [210, 150], [330, 60], [520, 110], [700, 70], [820, 170], [600, 210], [420, 190]]) { x.beginPath(); x.arc(a, b, 3.2, 0, 7); x.fill(); }
    x.beginPath(); x.arc(190, 120, 34, 0, 7); x.fillStyle = '#FDF1DC'; x.fill(); x.globalAlpha = 1;
    // oiseaux le jour
    if (n < .45) {
      x.globalAlpha = 1 - n / .45; x.fillStyle = '#334155';
      const base = (birdsT * 38) % 1300 - 200;
      [[0, 0], [-34, 14], [-62, -8]].forEach(([dx, dy], k) => {
        const bx = base + dx, by = 170 + dy + Math.sin(birdsT * 1.3 + k) * 8, f = Math.sin(birdsT * 9 + k * 1.7);
        x.beginPath(); x.moveTo(bx - 14, by - 7 * f); x.quadraticCurveTo(bx - 6, by - 4 * f - 2, bx, by); x.quadraticCurveTo(bx + 6, by - 4 * f - 2, bx + 14, by - 7 * f); x.quadraticCurveTo(bx + 6, by - 1, bx, by + 2.5); x.quadraticCurveTo(bx - 6, by - 1, bx - 14, by - 7 * f); x.fill();
      });
      x.globalAlpha = 1;
    }
    bl.forEach(([a, bw, bh], i) => {
      x.fillStyle = col(i % 2 ? '#dfe9ed' : '#cbd9df', '#0f2c3b', n); x.beginPath(); x.rect(a, h - bh, bw, bh + 9); x.fill(); x.lineWidth = 3.4; x.strokeStyle = INK; x.stroke();
      for (let u = 0; u < 3; u++) for (let v = 0; v < Math.floor(bh / 52); v++) { const on = ((i * 7 + u * 3 + v * 5) % 4) < 2; x.fillStyle = on ? col('#f8fafc', '#F3C263', cl(n * 1.6 - .5)) : col('#f8fafc', '#1c4455', n); x.fillRect(a + bw * (.17 + u * .27), h - bh + 20 + v * 50, bw * .14, 22); }
    });
    sky.needsUpdate = true;
  }
  for (const [w, h, x, y] of [[WX + .5, .26, 0, WY / 2], [WX + .5, .26, 0, -WY / 2], [.26, WY - .1, -WX / 2, 0], [.26, WY - .1, WX / 2, 0], [.2, WY - .1, 0, 0]]) box(w, h, w > 1 ? .42 : .26, '#ffffff', { p: win, pos: [x, y, .12] });
  box(WX + 1.3, .22, .9, '#ffffff', { p: win, pos: [0, -WY / 2 - .24, .35] });
  // horloge
  const CK = [-6.9, 7.1, -6.8], CKW = [6.1, 9.4, -6.8]; const clock = new T.Group(); clock.position.set(...CK); sc.add(clock);
  const disc = (r1, h, c, z, o = {}) => solid(new T.CylinderGeometry(r1, r1, h, 64), mat(c), { p: clock, pos: [0, 0, z], rot: [Math.PI / 2, 0, 0], ...o });
  disc(1.32, .3, '#164E63', .1); disc(1.14, .06, '#ffffff', .26, { cast: false });
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, l = i % 3 ? .12 : .24; const m = new T.Mesh(new T.BoxGeometry(i % 3 ? .035 : .06, l, .02), new T.MeshBasicMaterial({ color: INK })); m.position.set(Math.sin(a) * (1.02 - l / 2), Math.cos(a) * (1.02 - l / 2), .31); m.rotation.z = -a; clock.add(m); }
  const hand = (w, l, c, z) => { const g = new T.Group(); const s = new T.Shape(); s.absarc(0, 0, w / 2, Math.PI, 0, false); s.absarc(0, l, w / 2, 0, Math.PI, false); g.add(new T.Mesh(new T.ShapeGeometry(s, 12), new T.MeshBasicMaterial({ color: c }))); g.position.z = z; clock.add(g); return g; };
  const hh = hand(.11, .55, INK, .33), mh = hand(.08, .82, INK, .35), sh = hand(.032, .9, '#14B8A6', .37);
  { const m = new T.Mesh(new T.CircleGeometry(.085, 24), new T.MeshBasicMaterial({ color: '#14B8A6' })); m.position.z = .39; clock.add(m); }
  // etagere
  box(4.4, .2, 1.1, '#ffffff', { pos: [8.3, 6.2, -6.4] });
  [['#164E63', 1.7, .42], ['#ffffff', 1.5, .36], ['#14B8A6', 1.62, .3], ['#dbe6ea', 1.4, .46], ['#ffffff', 1.66, .34]].reduce((x, [c, h, w]) => (box(w, h, .85, c, { pos: [x + w / 2, 6.3 + h / 2, -6.4], line: thin }), x + w + .03), 6.7);
  // plante
  { const pot = solid(new T.CylinderGeometry(.75, .6, 1.4, 40), mat('#ffffff'), { pos: [-6.5, .7, 3.0], angle: 40 });
    const lf = mat('#9fded5');
    [[-.5, 2.4, .2, .5], [.45, 2.7, -.1, -.45], [0, 3.1, 0, 0], [-.2, 2.0, .5, .9], [.4, 2.1, .4, -.9]].forEach(([dx, y, dz, rz]) => solid(new T.SphereGeometry(.42, 20, 12), lf, { pos: [-6.5 + dx, y, 3.0 + dz], rot: [0, 0, rz], line: thin }).scale.set(.7, 1.7, .35));
  }
  // bureau
  box(37.6, .42, 8.6, '#dde8ec', { pos: [11.2, -.21, .4] });
  // pied du bureau (panneau) et sol
  box(.42, 4.78, 8.6, '#b9cbd2', { pos: [-7.2, -2.81, .4] });
  { const fl = new T.Mesh(new T.PlaneGeometry(90, 40), mat('#cdd8d9')); fl.rotation.x = -Math.PI / 2; fl.position.set(0, -5.2, 6); fl.receiveShadow = true; sc.add(fl);
    box(70, .5, .12, '#ffffff', { pos: [0, -4.95, -6.92], line: thin }); }
  // portable
  const lap = new T.Group(); lap.position.set(0, 0, 2.1); sc.add(lap); box(4, .16, 2.6, '#cbd9df', { p: lap, pos: [0, .09, 0] });
  const keys = C(400, 240, (x, w, h) => { x.fillStyle = '#e8eff2'; x.fillRect(0, 0, w, h); x.fillStyle = '#164E63'; for (let j = 0; j < 4; j++) for (let i = 0; i < 12; i++) { x.beginPath(); x.roundRect(20 + i * 30.3, 18 + j * 31, 25, 25, 5); x.fill(); } x.fillStyle = '#cbd9df'; x.beginPath(); x.roundRect(140, 155, 120, 70, 8); x.fill(); }, 1);
  { const k = new T.Mesh(new T.PlaneGeometry(3.7, 2.3), new T.MeshLambertMaterial({ map: keys })); k.rotation.x = -Math.PI / 2; k.position.y = .176; k.receiveShadow = true; lap.add(k); }
  const lid = new T.Group(); lid.position.set(0, .16, -1.28); lid.rotation.x = -.3; lap.add(lid); box(4, 2.6, .12, '#164E63', { p: lid, pos: [0, 1.3, -.06] });
  const scr = C(760, 480, () => {}, 1); const sm = new T.Mesh(new T.PlaneGeometry(3.78, 2.38), new T.MeshBasicMaterial({ map: scr })); sm.position.set(0, 1.3, .012); lid.add(sm);
  const RowsD = ['Garrigue Matériaux|F-20418|2 340,00', 'Sud Carrelage|F-1187|1 195,20', 'Électro Huveaune|7731|418,90', 'Prado Peinture|FA-0932|864,00', 'Calanques Bois|22-618|3 120,50', 'Garrigue Matériaux|F-20431|259,00', 'Sud Carrelage|F-1192|67,20', 'Électro Huveaune|7758|1 903,68', 'Prado Peinture|FA-0947|540,00', 'Calanques Bois|22-640|712,30'];
  function drawSheet(typed, blink) {
    const x = scr.c, w = 760, h = 480; x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = '#164E63'; x.fillRect(0, 0, w, 44); tx(x, 'achats_decembre.xls', 22, 30, 19, 600, '#fff');
    x.fillStyle = '#E3EDF1'; x.fillRect(0, 44, w, 34); tx(x, 'Fournisseur', 50, 67, 16, 600, '#475569'); tx(x, 'Numéro', 390, 67, 16, 600, '#475569'); tx(x, 'Montant', w - 24, 67, 16, 600, '#475569', 'right');
    let k = typed;
    for (let i = 0; i < 10; i++) {
      const y = 78 + i * 40; x.fillStyle = '#E2E8F0'; x.fillRect(0, y + 39, w, 1.5); x.fillRect(38, y, 1.5, 40); x.fillRect(374, y, 1.5, 40); x.fillRect(560, y, 1.5, 40); tx(x, String(i + 2), 19, y + 26, 14, 500, '#94a3b8', 'center');
      RowsD[i].split('|').forEach((v, j) => {
        const n2 = cl(Math.floor(k), 0, v.length), act = k >= 0 && k < v.length, px = [50, 386, w - 24][j];
        tx(x, v.slice(0, n2), px, y + 27, 18, 500, '#0F172A', j == 2 ? 'right' : 'left');
        if (act) { x.strokeStyle = '#0F766E'; x.lineWidth = 3; x.strokeRect([39, 375, 561][j], y + 1, [335, 185, 198][j], 37); if (blink) { x.fillStyle = '#0F172A'; const tw = x.measureText(v.slice(0, n2)).width; x.fillRect(j == 2 ? px + 3 : px + tw + 2, y + 10, 2, 21); } }
        k -= v.length + 2;
      });
    }
    scr.needsUpdate = true;
  }
  function drawFlowka(k) {
    const x = scr.c, w = 760, h = 480; x.fillStyle = '#F8FAFC'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#164E63'; x.fillRect(0, 0, 170, h); tx(x, 'flowka', 24, 44, 26, 750, '#fff'); tx(x, '.', 104, 44, 26, 750, '#14B8A6');
    ['Accueil', 'Documents', 'Devis', 'Planning', 'Relances'].forEach((s, i) => { if (i == 1) { x.fillStyle = 'rgba(255,255,255,.12)'; x.beginPath(); x.roundRect(12, 78 + i * 40, 146, 32, 8); x.fill(); } tx(x, s, 26, 100 + i * 40, 15, 500, i == 1 ? '#fff' : '#C5DCE4'); });
    tx(x, 'À traiter', 196, 50, 22, 700, '#0F172A');
    const rows = ['Garrigue Matériaux · F-20418', 'Sud Carrelage · F-1187', 'Électro Huveaune · 7731', 'Prado Peinture · FA-0932', 'Calanques Bois · 22-618', 'Devis Mme Martin'];
    rows.forEach((s, i) => {
      const y = 80 + i * 62, done = k > (i + 1) / (rows.length + 1);
      x.fillStyle = '#fff'; x.strokeStyle = '#E2E8F0'; x.lineWidth = 1.5; x.beginPath(); x.roundRect(196, y, w - 222, 48, 10); x.fill(); x.stroke();
      tx(x, s, 216, y + 30, 16, 550, '#0F172A');
      x.fillStyle = done ? '#DCFCE7' : '#E3EDF1'; x.beginPath(); x.roundRect(w - 150, y + 12, 112, 24, 12); x.fill();
      tx(x, done ? 'Enregistré' : 'En cours…', w - 94, y + 29, 13, 650, done ? '#15803D' : '#475569', 'center');
    });
    scr.needsUpdate = true;
  }
  // tasse
  const mug = new T.Group(); mug.position.set(3.0, 0, 3.45); sc.add(mug);
  solid(new T.CylinderGeometry(.42, .38, .9, 40), mat('#ffffff'), { p: mug, pos: [0, .45, 0], angle: 40 });
  solid(new T.TorusGeometry(.24, .065, 10, 24, Math.PI * 1.1), mat('#ffffff'), { p: mug, pos: [.4, .46, 0], rot: [0, 0, -Math.PI * .55], line: null });
  { const m = new T.Mesh(new T.CircleGeometry(.36, 32), mat('#5b4636')); m.rotation.x = -Math.PI / 2; m.position.y = .905; m.material.polygonOffset = false; mug.add(m); }
  // lampe
  const LB = [7.6, 0, 1.1]; solid(new T.CylinderGeometry(.85, .95, .2, 40), mat('#164E63'), { pos: [LB[0], .1, LB[2]], angle: 40 });
  const rod = (a, b, rad = .09, c = '#164E63') => { const A = new T.Vector3(...a), B = new T.Vector3(...b), d = B.clone().sub(A); const m = solid(new T.CylinderGeometry(rad, rad, d.length(), 12), mat(c), { line: null }); m.position.copy(A).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return m; };
  const j1 = [LB[0], .2, LB[2]], j2 = [8.5, 3.5, .7], j3 = [5.7, 6.1, 1.5]; rod(j1, j2); rod(j2, j3); for (const j of [j2, j3]) solid(new T.SphereGeometry(.17, 16, 12), mat('#14B8A6'), { line: null, pos: j });
  const head = new T.Group(); head.position.set(...j3); sc.add(head); const tgt = new T.Vector3(.4, 0, 1.2);
  head.quaternion.setFromUnitVectors(new T.Vector3(0, -1, 0), tgt.clone().sub(head.position).normalize());
  solid(new T.CylinderGeometry(.24, .92, 1.15, 40, 1, true), mat('#164E63', { side: T.DoubleSide }), { p: head, pos: [0, -.55, 0], angle: 40, cast: false });
  const bulb = new T.Mesh(new T.SphereGeometry(.36, 24, 12), new T.MeshBasicMaterial({ color: '#fff' })); bulb.position.y = -.85; head.add(bulb);
  lamp.position.copy(head.position).add(tgt.clone().sub(head.position).normalize().multiplyScalar(1.3)); lamp.target.position.copy(tgt); sc.add(lamp.target);


  // ---------- suite de la piece, a gauche (visible sur grand ecran)
  { const D = new T.Group(); D.position.set(-17.5, 0, -6.9); sc.add(D);
    const glass = new T.Mesh(new T.PlaneGeometry(6.4, 15.8), mat('#d7e6ec')); glass.position.set(0, 2.7, .02); glass.receiveShadow = true; D.add(glass);
    // couloir derriere la vitre : bandes claires et lumieres du plafond
    const cor = C(320, 530, (x, w, h) => { x.fillStyle = '#e4eef2'; x.fillRect(0, 0, w, h); x.fillStyle = '#d3e2e8'; x.beginPath(); x.moveTo(0, h); x.lineTo(w * .32, h * .55); x.lineTo(w * .68, h * .55); x.lineTo(w, h); x.fill();
      x.fillStyle = '#c6d8df'; x.fillRect(w * .32, h * .22, w * .36, h * .33); x.fillStyle = '#f7fbfc'; for (let k = 0; k < 3; k++) { const y = 26 + k * 34, a = 40 + k * 26; x.fillRect(w / 2 - (w * .5 - a) / 1, y, (w * .5 - a) * 2, 6 - k); }
      x.strokeStyle = '#b8ccd4'; x.lineWidth = 2; x.beginPath(); x.moveTo(w * .32, h * .22); x.lineTo(0, 0); x.moveTo(w * .68, h * .22); x.lineTo(w, 0); x.stroke(); }, 1);
    const cm = new T.Mesh(new T.PlaneGeometry(2.7, 8.4), new T.MeshLambertMaterial({ map: cor, transparent: true, opacity: .55 })); cm.scale.y = 1.6; cm.position.set(-1.45, 3.2, .04); D.add(cm);
    const fr = (w, h, x, y) => box(w, h, .3, '#ffffff', { p: D, pos: [x, y, .15], line: thin });
    fr(6.8, .28, 0, 10.6); fr(.28, 15.8, -3.3, 2.7); fr(.28, 15.8, 3.3, 2.7); fr(.2, 15.8, -.05, 2.7); fr(3.2, .16, 1.6, 4.4);
    box(.12, 1.1, .2, '#164E63', { p: D, pos: [-.45, 2.6, .36], line: null });
    // bandeau depoli
    const band = new T.Mesh(new T.PlaneGeometry(6.2, .5), mat('#ffffff')); band.position.set(0, 2.9, .05); D.add(band);
  }
  // porte-manteau
  { const P = new T.Group(); P.position.set(-13.4, -5.2, -5.6); sc.add(P);
    solid(new T.CylinderGeometry(.09, .12, 15.4, 12), mat('#164E63'), { p: P, pos: [0, 7.7, 0], line: null }); solid(new T.CylinderGeometry(1.1, 1.2, .25, 32), mat('#164E63'), { p: P, pos: [0, .12, 0], angle: 40 });
    solid(new T.SphereGeometry(.2, 16, 10), mat('#14B8A6'), { p: P, pos: [0, 15.4, 0], line: null });
    for (const a of [0, 2.1, 4.2]) { const h = solid(new T.CylinderGeometry(.05, .05, .9, 8), mat('#164E63'), { p: P, line: null }); h.position.set(Math.cos(a) * .35, 14.85, Math.sin(a) * .35); h.rotation.set(Math.sin(a) * .9, 0, -Math.cos(a) * .9); }
    const coat = new T.Shape(); coat.moveTo(-.55, 0); coat.lineTo(.55, 0); coat.lineTo(.95, -3.6); coat.lineTo(.75, -4.3); coat.lineTo(-.85, -4.3); coat.lineTo(-1, -3.6); coat.closePath();
    const cg = new T.ExtrudeGeometry(coat, { depth: .5, bevelEnabled: true, bevelSize: .12, bevelThickness: .12, bevelSegments: 2 });
    solid(cg, mat('#a9c3cd'), { p: P, pos: [.45, 14.9, .25], rot: [0, -.25, -.06], angle: 40 });
    const sc2 = new T.Shape(); sc2.moveTo(-.2, 0); sc2.lineTo(.2, 0); sc2.lineTo(.28, -2.2); sc2.lineTo(-.08, -2.3); sc2.closePath();
    solid(new T.ExtrudeGeometry(sc2, { depth: .12, bevelEnabled: false }), mat('#14B8A6'), { p: P, pos: [-.25, 14.95, .65], rot: [0, .3, .08], line: thin });
  }
  // grande plante au sol, derriere le bureau
  { const lf = mat('#8fd3c8'); const X = -15.6, Z = -3.2, Y0 = -5.2;
    solid(new T.CylinderGeometry(1.1, .85, 2.6, 32), mat('#ffffff'), { pos: [X, Y0 + 1.3, Z], angle: 40 });
    [[0, 6.8, 0, 0, 1.25], [-.8, 5.6, .2, .45, 1.1], [.8, 5.9, -.1, -.4, 1.15], [-1.3, 4.3, .3, .8, .95], [1.25, 4.5, .2, -.8, .95], [-.3, 4.0, .5, .25, .9], [.5, 3.4, .4, -.5, .8]]
      .forEach(([dx, y, dz, rz, k]) => solid(new T.SphereGeometry(.55, 20, 12), lf, { pos: [X + dx, Y0 + y - .6, Z + dz], rot: [0, 0, rz], line: thin }).scale.set(.75 * k, 2.1 * k, .35));
  }


  // ---------- objets des sections apres l'histoire (apparaissent en douceur)
  const extras = {};
  const grow = (name, g) => { g.scale.setScalar(.001); g.visible = false; extras[name] = { g, k: 0 }; return g; };
  // terminal de paiement et carte (tarifs)
  { const g = grow('pay', new T.Group()); g.position.set(4.7, 0, .5); g.rotation.y = -.35; sc.add(g);
    box(1.9, .5, 2.9, '#164E63', { p: g, pos: [0, .25, 0] });
    const ts = C(200, 120, () => {}, 1); extras.payTex = ts;
    const m = new T.Mesh(new T.PlaneGeometry(1.5, .9), new T.MeshBasicMaterial({ map: ts })); m.rotation.x = -Math.PI / 2; m.position.set(0, .51, -.65); g.add(m);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) box(.34, .1, .26, '#ffffff', { p: g, pos: [-.48 + i * .48, .55, .2 + j * .36], line: null });
    const card = new T.Group(); g.add(card); extras.card = card; box(2.2, .07, 1.4, '#14B8A6', { p: card, pos: [0, 0, 0], line: thin }); box(.42, .08, .32, '#F3C263', { p: card, pos: [-.6, .01, -.2], line: null });
    const coins = []; for (let i = 0; i < 5; i++) coins.push(solid(new T.CylinderGeometry(.42, .42, .14, 32), mat('#F3C263'), { p: g, pos: [-1.9, .07 + i * .15, 1.6], line: thin })); extras.coins = coins; }
  // tableau de liege avec des notes (questions), sur le mur a droite de la lampe
  { const g = grow('faq', new T.Group()); g.position.set(13.2, 5.4, -6.85); sc.add(g);
    box(7, 4.8, .25, '#e9d9bd', { p: g, pos: [0, 0, 0] }); box(7.3, .25, .32, '#ffffff', { p: g, pos: [0, 2.5, .02], line: thin }); box(7.3, .25, .32, '#ffffff', { p: g, pos: [0, -2.5, .02], line: thin });
    const notes = []; [['#FDEAC4', -2.3, 1.1, .1], ['#CDF2EE', -.4, 1.3, -.08], ['#E6DEFA', 1.6, .9, .12], ['#D8E8FB', -1.6, -1.1, -.1], ['#FDEAEA', .6, -.9, .06], ['#CDF2EE', 2.4, -1.2, -.12]].forEach(([c, x, y, r]) => {
      const n = new T.Group(); n.position.set(x, y, .2); n.rotation.z = r; g.add(n); box(1.5, 1.5, .05, c, { p: n, pos: [0, 0, 0], line: thin }); box(.18, .18, .12, '#164E63', { p: n, pos: [0, .55, .06], line: null }); notes.push(n); });
    extras.notes = notes;
    const qm = C(160, 160, (x, w, h) => { x.clearRect(0, 0, w, h); x.font = '800 150px Inter, system-ui, sans-serif'; x.fillStyle = '#14B8A6'; x.textAlign = 'center'; x.fillText('?', w / 2, 135); }, 1);
    const q = new T.Mesh(new T.PlaneGeometry(1.3, 1.3), new T.MeshBasicMaterial({ map: qm, transparent: true })); q.position.set(-.4, 1.3, .25); g.add(q); extras.qmark = q; }
  // casque audio (contact)
  { const g = grow('visio', new T.Group()); g.position.set(-3.3, 0, 2.6); g.rotation.y = .5; sc.add(g);
    solid(new T.TorusGeometry(.85, .1, 10, 28, Math.PI), mat('#164E63'), { p: g, pos: [0, .35, 0], rot: [-Math.PI / 2, 0, 0], line: null });
    for (const sx of [-1, 1]) solid(new T.CylinderGeometry(.36, .36, .32, 24), mat('#14B8A6'), { p: g, pos: [sx * .85, .18, 0], line: thin }); }
  // ecrans des sections
  function drawSection(kind, now) {
    const x = scr.c, w = 760, h = 480, t = now / 1000;
    if (kind === 'play') {
      x.fillStyle = '#164E63'; x.fillRect(0, 0, w, h);
      const g = x.createRadialGradient(240, 120, 10, 240, 120, 520); g.addColorStop(0, 'rgba(255,255,255,.14)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      const k = 1 + .07 * Math.sin(t * 2.6); x.save(); x.translate(w / 2, h / 2); x.scale(k, k);
      x.fillStyle = 'rgba(20,184,166,.25)'; x.beginPath(); x.arc(0, 0, 70, 0, 7); x.fill();
      x.fillStyle = '#ffffff'; x.beginPath(); x.arc(0, 0, 48, 0, 7); x.fill(); x.fillStyle = '#164E63'; x.beginPath(); x.moveTo(-13, -21); x.lineTo(23, 0); x.lineTo(-13, 21); x.fill(); x.restore();
      x.fillStyle = 'rgba(255,255,255,.22)'; x.beginPath(); x.roundRect(40, h - 44, w - 80, 8, 4); x.fill();
      x.fillStyle = '#14B8A6'; x.beginPath(); x.roundRect(40, h - 44, (w - 80) * ((t / 14) % 1), 8, 4); x.fill();
    } else if (kind === 'pay') {
      x.fillStyle = '#F8FAFC'; x.fillRect(0, 0, w, h); x.fillStyle = '#164E63'; x.fillRect(0, 0, 170, h);
      for (let i = 0; i < 5; i++) { x.fillStyle = i === 2 ? 'rgba(255,255,255,.3)' : 'rgba(255,255,255,.14)'; x.beginPath(); x.roundRect(22, 80 + i * 40, 120, 18, 9); x.fill(); }
      const sel = Math.floor(t / 2.5) % 2;
      [[200, 70], [478, 70]].forEach(([a, b], i) => { x.fillStyle = '#fff'; x.strokeStyle = i === sel ? '#14B8A6' : '#E2E8F0'; x.lineWidth = i === sel ? 5 : 2; x.beginPath(); x.roundRect(a, b, 256, 330, 16); x.fill(); x.stroke();
        x.fillStyle = '#164E63'; x.beginPath(); x.roundRect(a + 24, b + 30, 120, 16, 8); x.fill(); x.fillStyle = '#0F172A'; x.beginPath(); x.roundRect(a + 24, b + 70, 150, 40, 10); x.fill();
        x.fillStyle = '#d5dfe4'; for (let j = 0; j < 4; j++) { x.beginPath(); x.roundRect(a + 24, b + 140 + j * 30, 190 - j * 22, 10, 5); x.fill(); }
        x.fillStyle = i === sel ? '#164E63' : '#E3EDF1'; x.beginPath(); x.roundRect(a + 24, b + 272, 208, 36, 18); x.fill(); });
    } else if (kind === 'visio') {
      x.fillStyle = '#0f3a4b'; x.fillRect(0, 0, w, h);
      const tw = 352, th = 196, pad = 18, sp = Math.floor(t / 2.4) % 4, cols = ['#9fded5', '#c9d8de', '#F3C263', '#b8a2ee'];
      [[pad, pad], [pad * 2 + tw, pad], [pad, pad * 2 + th], [pad * 2 + tw, pad * 2 + th]].forEach(([a, b], i) => {
        x.fillStyle = '#1d5a70'; x.beginPath(); x.roundRect(a, b, tw, th, 14); x.fill();
        const cx = a + tw / 2, bob = i === sp ? Math.sin(t * 9) * 3 : 0; x.fillStyle = cols[i]; x.beginPath(); x.arc(cx, b + th * .42 + bob, th * .17, 0, 7); x.fill(); x.beginPath(); x.ellipse(cx, b + th, th * .33, th * .3, 0, Math.PI, 0); x.fill();
        if (i === sp) { x.strokeStyle = '#14B8A6'; x.lineWidth = 6; x.beginPath(); x.roundRect(a + 3, b + 3, tw - 6, th - 6, 12); x.stroke(); } });
      const by = h - 34; [w / 2 - 66, w / 2 - 22, w / 2 + 22].forEach(cx => { x.fillStyle = 'rgba(255,255,255,.2)'; x.beginPath(); x.arc(cx, by, 14, 0, 7); x.fill(); });
      x.fillStyle = '#e05252'; x.beginPath(); x.roundRect(w / 2 + 48, by - 12, 46, 24, 12); x.fill();
    }
    scr.needsUpdate = true;
  }
  function drawPayTex(ok) { const t = extras.payTex, x = t.c; x.fillStyle = ok ? '#DCFCE7' : '#dff5f1'; x.fillRect(0, 0, 200, 120);
    if (ok) { x.strokeStyle = '#15803D'; x.lineWidth = 12; x.lineCap = 'round'; x.beginPath(); x.moveTo(68, 62); x.lineTo(92, 86); x.lineTo(136, 36); x.stroke(); }
    else { x.fillStyle = '#164E63'; x.beginPath(); x.roundRect(40, 50, 120, 22, 11); x.fill(); } t.needsUpdate = true; }

  // ---------- papiers
  const PW = 2.1, PH = 2.97;
  function item(type, i) {
    const g = new T.Group(); let th;
    if (type == 'bundle') {
      th = rr(.42, .95); const m = new T.MeshLambertMaterial({ map: side, polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 2 }), top = new T.MeshLambertMaterial({ map: docs[i % 7], polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 2 });
      const geo = new T.BoxGeometry(PW, th, PH); const b = new T.Mesh(geo, [m, m, top, m, m, m]); b.position.y = th / 2; b.castShadow = b.receiveShadow = true; b.add(edges(geo, 28, ink)); g.add(b);
    } else if (type == 'folder') {
      th = rr(.4, .62); const c = ['#164E63', '#14B8A6', '#F3C263', '#dbe6ea'][i % 4];
      box(PW + .25, .07, PH + .2, c, { p: g, pos: [0, .035, 0], line: thin }); box(PW + .25, .07, PH + .2, c, { p: g, pos: [0, th - .035, 0], line: thin });
      const geo = new T.BoxGeometry(PW, th - .14, PH); const b = new T.Mesh(geo, new T.MeshLambertMaterial({ map: side })); b.position.y = th / 2; b.castShadow = b.receiveShadow = true; b.add(edges(geo, 28, thin)); g.add(b);
    } else if (type == 'binder') {
      th = .85; box(PW + .4, th, PH, ['#164E63', '#e3edf1', '#0F766E'][i % 3], { p: g, pos: [0, th / 2, 0] }); box(.9, .42, .03, '#ffffff', { p: g, pos: [0, th / 2, PH / 2 + .02], line: thin });
    } else {
      th = .09; const geo = new T.BoxGeometry(2.3, th, 1.2); const m = mat('#ffffff'); const b = new T.Mesh(geo, [m, m, new T.MeshLambertMaterial({ map: env }), m, m, m]); b.position.y = th / 2; b.castShadow = b.receiveShadow = true; b.add(edges(geo, 28, thin)); g.add(b);
    }
    g.visible = false; sc.add(g); return { g, th };
  }
  const stacks = [[-2.75, -1.9], [.05, -2.2], [2.85, -1.8], [-5.6, -1.3], [5.65, -2.3], [-4.6, 1.7], [4.9, 2.5]].map(([x, z], k) => ({ x, z, h: 0, yaw: rr(-.08, .08), k }));
  const items = [], NI = 56, order = [0, 2, 1, 3, 5, 4, 0, 1, 2, 6, 3, 1, 0, 2, 4, 5];
  for (let i = 0; i < NI; i++) {
    const s = stacks[order[i % order.length]]; if ((s.k == 5 || s.k == 6) && s.h > 4.2) continue;
    const ty = ['bundle', 'bundle', 'folder', 'bundle', 'binder', 'env'][Math.floor(R() * 6)]; const it = item(ty, i);
    Object.assign(it, { y: s.h, x: s.x + rr(-.16, .16), z: s.z + rr(-.14, .14), yaw: s.yaw + rr(-.16, .16) + (ty == 'env' ? rr(-.4, .4) : 0), tx: rr(-.5, .5), tz: rr(-.6, .6), tyw: rr(-1.2, 1.2), fx: rr(-1, 1) });
    s.h += it.th; items.push(it);
  }

  // ---------- camera
  const V = (a, b, c) => new T.Vector3(a, b, c);
  const shots = [ // [progression, position, cible]
    [0, V(.2, 6.3, 14.6), V(0, 3.4, -3)],
    [1, V(0, 6.6, 13.2), V(0, 3.0, -3)],
    [2, V(.1, 5.2, 12.2), V(0, 3.45, -3)],
    [3, V(0, 6.0, 13.0), V(0, 3.2, -3)],
    [7, V(0, 6.0, 13.0), V(0, 3.2, -3)],
    [8, V(-2.2, 4.8, 11.6), V(.3, 3.6, -2)]
  ];
  const tmpP = V(0, 0, 0), tmpL = V(0, 0, 0), lastL = V(0, 3.2, -3);
  const SECT = ['pay', 'play', 'calm', 'faq', 'visio'];
  // [position, cible] par section ; ordinateur (large) puis telephone (portrait)
  const SHOT = {
    pay: [[2.6, 4.4, 10.4], [1.2, 1.2, .2]], play: [[0, 4.3, 9.4], [0, 2.0, -1]], calm: [[-1, 6.8, 14.2], [0, 4.0, -3]],
    faq: [[7.5, 6.2, 11.5], [10.5, 4.6, -4]], visio: [[-2.6, 4.2, 9.4], [-3.4, 2.0, -1]] };
  const camP = V(0, 6, 13), camL = V(0, 3.2, -3), goP = V(0, 0, 0), goL = V(0, 0, 0);
  let camInit = false;
  function camera(g) {
    if (g >= 8) {
      const sh = SHOT[SECT[Math.floor(g) - 8]] || SHOT.calm; goP.set(...sh[0]); goL.set(...sh[1]);
      if (portrait) { const fx = { pay: 4.4, visio: 0, faq: 13, play: 0, calm: 0 }[SECT[Math.floor(g) - 8]] ?? 0; goL.x = fx; goP.x = fx; goP.z += 3.5; goP.y += 1; }
      if (!camInit) { camP.copy(cam.position); camL.copy(lastL); camInit = true; }
      camP.lerp(goP, .06); camL.lerp(goL, .06); if (camP.distanceTo(goP) > .01) dirty = true;
      const tt = performance.now() / 1000; cam.position.set(camP.x + Math.sin(tt * .3) * .35, camP.y + Math.sin(tt * .37) * .12, camP.z); cam.lookAt(camL); return;
    }
    camInit = false;
    let i = 0; while (i < shots.length - 2 && g > shots[i + 1][0]) i++;
    const [a, pa, la] = shots[i], [b, pb, lb] = shots[i + 1], k = io(cl((g - a) / (b - a)));
    tmpP.copy(pa).lerp(pb, k); tmpL.copy(la).lerp(lb, k);
    if (wide && g > 7) { tmpP.set(0, 6, 13); tmpL.set(0, 3.2, -3); }
    if (wide) tmpL.y -= .7;
    if (portrait) { tmpP.z += 4; tmpP.y += 1.6; tmpL.y -= 1.3; }
    cam.position.copy(tmpP); cam.lookAt(tmpL); lastL.copy(tmpL);
  }

  // ---------- etat pilote par le defilement
  let S = { i: 0, t: 0 }, dirty = true, lastScreen = '', lastN = -1; const story = host.closest('.story');
  function apply(now) {
    const { i, t } = S;
    let night = .12, pile = 0, gone = 0, minutes = 18 * 60, lampOn = 0, screen = 'sheet', typed = 30 + t * 60, lidK = 0, fk = 1;
    if (i === 0) { minutes = 18 * 60 + 6 * t; }
    else if (i === 1) { night = mix(.12, 1, ins(seg(t, 0, .6))); pile = t; minutes = mix(18 * 60 + 10, 22 * 60 + 47, t); lampOn = ins(seg(t, .3, .4)); typed = 90 + t * 200; }
    else if (i === 2) { night = mix(1, .1, ins(seg(t, .25, .9))); pile = 1; gone = seg(t, .1, .7); minutes = mix(22 * 60 + 47, 40 * 60 + 40, io(seg(t, .2, .9))); lampOn = 1 - seg(t, .5, .7); screen = 'flowka'; fk = seg(t, .3, 1); }
    else if (i <= 6) { night = .1; pile = 0; minutes = 16 * 60 + 40 + (i - 3) * 12 + t * 10; screen = 'flowka'; }
    else if (i === 7) { night = .3; pile = 0; minutes = 17 * 60 + 30; screen = 'flowka'; lidK = io(seg(t, .3, .75)); }
    else { const SN = SECT[i - 8] || 'calm'; night = SN === 'calm' ? .32 : SN === 'visio' ? .2 : .06; pile = 0; minutes = 9 * 60 + (now / 60000) % 600; screen = SN === 'calm' || SN === 'faq' ? 'flowka' : SN; }
    // horloge
    hh.rotation.z = -minutes / 720 * Math.PI * 2; mh.rotation.z = -minutes / 60 * Math.PI * 2;
    const secs = Math.floor(now / 1000); sh.rotation.z = -secs * Math.PI / 30;
    // ambiance
    hemi.intensity = mix(2.75, .95, night) + .55 * Math.sin(Math.PI * night);
    hemi.color.set(night < .45 ? col('#ffffff', '#ffdcbc', night / .45) : col('#ffdcbc', '#4f93b5', (night - .45) / .55));
    hemi.groundColor.set(col('#e7eef1', '#2c5a70', night)); sun.intensity = mix(1.15, .12, night);
    lamp.intensity = lampOn * mix(1.2, 4.6, night); bulb.material.color.set(lampOn > .5 ? '#ffe7ae' : '#ffffff');
    r.setClearColor(col('#eef4f6', '#28485a', night * .6), 1);
    drawSky(night);
    if (Math.abs(night - lastN) > .005) { lastN = night; story && story.style.setProperty('--n', night.toFixed(3)); story && story.classList.toggle('is-night', night > .5); }
    let moving = false;
    // ecran
    const blink = Math.floor(now / 500) % 2 === 0, key = screen + Math.floor(typed) + blink + Math.round(fk * 20);
    if (screen === 'play' || screen === 'pay' || screen === 'visio') { drawSection(screen, now); lastScreen = ''; }
    else if (key !== lastScreen) { lastScreen = key; screen === 'sheet' ? drawSheet(typed, blink) : drawFlowka(fk); }
    // objets des sections
    const cur = i >= 8 ? SECT[i - 8] : '';
    for (const n of ['pay', 'faq', 'visio']) { const e = extras[n]; const want = cur === n ? 1 : 0; e.k += (want - e.k) * .12; if (Math.abs(want - e.k) > .002) moving = true; e.g.visible = e.k > .01; e.g.scale.setScalar(Math.max(.001, io(cl(e.k)))); }
    if (cur === 'pay') { const k = (now / 1000 % 5) / 5, ins = cl((k - .08) / .25), out = cl((k - .8) / .15), ok = k > .36 && k < .96;
      extras.card.position.set(mix(2.2, .1, io(ins)) + out * 2.2, mix(1.6, .62, io(ins)) + out * 1, mix(-1.2, -.6, io(ins))); extras.card.rotation.set(0, (1 - ins) * .5, 0);
      drawPayTex(ok); extras.coins.forEach((c, n) => { c.visible = n < 2 + Math.floor(cl((k - .36) / .5) * 3.99); }); }
    if (cur === 'faq') { const tt = now / 1000; extras.notes.forEach((n, j) => { n.rotation.z = Math.sin(tt * 1.3 + j) * .06 + (j % 2 ? -.08 : .08); n.position.z = .2 + Math.max(0, Math.sin(tt * 1.1 + j * 1.7)) * .25; }); extras.qmark.scale.setScalar(1 + .12 * Math.sin(tt * 2.4)); }
    lid.rotation.x = mix(-.3, Math.PI / 2 - .02, lidK);
    // papiers : chute a l'arrivee, envol quand Flowka arrive
    const shown = Math.floor(pile * items.length + .001);
    items.forEach((it, n) => {
      const due = n < shown, away = cl(gone * 1.6 - (n / items.length) * .6);
      if (!due) { it.t0 = 0; it.g.visible = false; return; }
      if (!it.t0) it.t0 = now;
      const u = cl((now - it.t0) / 520); if (u < 1) moving = true;
      it.g.visible = away < 1;
      if (!it.g.visible) return;
      const f = 1 - u * u, a = ins(away), bounce = u >= 1 ? 0 : 0;
      it.g.position.set(mix(it.x, it.fx * .5, a), it.y + f * 6 + a * 7 + bounce, mix(it.z, 2.1, a));
      it.g.rotation.set(it.tx * f, it.yaw + it.tyw * (f + a), it.tz * f);
      it.g.scale.setScalar(1 - a * .85);
    });
    if (moving) dirty = true;
    camera(i + t);
  }

  // ---------- taille et boucle
  let wide = false, portrait = false; const q = new URLSearchParams(location.search); const WFOV = +q.get('fov') || 48, SHIFT = +q.get('shift') || .13;
  function resize() {
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
    r.setSize(w, h, false); cam.aspect = w / h; wide = w > 880 && w / h > 1.25; portrait = w / h < .9;
    cam.fov = portrait ? 64 : w / h < 1.25 ? 52 : wide ? WFOV : 44; clock.position.set(...(wide ? CKW : CK)); clock.scale.setScalar(wide ? .85 : 1); cam.filmGauge = 35;
    cam.filmOffset = wide ? -SHIFT * 35 * 2 * Math.tan(cam.fov * Math.PI / 360) * cam.aspect : 0; cam.updateProjectionMatrix();
    const px = r.getPixelRatio(); mats.forEach(m => m.resolution.set(w * px, h * px)); dirty = true;
  }
  new ResizeObserver(resize).observe(host); resize();
  let visible = true, last = 0;
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) loop(); }, { rootMargin: '100px' }).observe(host);
  const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function loop(now) {
    if (!visible) return;
    now = now || performance.now();
    if (dirty || now - last > (still ? 1000 : (S.i === 0 || S.i >= 7 ? 33 : 500))) { dirty = false; birdsT = now / 1000; apply(now); r.render(sc, cam); last = now; host.classList.add('ready'); }
    requestAnimationFrame(loop);
  }
  window.FlowkaScene = { set(i, t) { if (i !== S.i || Math.abs(t - S.t) > .001) { S = { i, t }; dirty = true; } } };
  document.dispatchEvent(new Event('flowka:scene'));
  requestAnimationFrame(loop);
}
