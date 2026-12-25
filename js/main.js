// Idea Desk — 3D portfolio desk (Three.js).
// You normally only edit the files in js/data/. This file builds the scene and the interactions.
//
// Sections (search for the  ---------- name ----------  markers):
//   renderer / scene · helpers · room · desk (cabinet drawers) · computer · mouse · book rack + clock
//   camera · magazine · glasses · envelope · coffee · headphones · water bottle · fan · chair
//   floating ideas & bulb · camera framing · UI: panel / toast · first-person computer mode
//   skill books · magazine pages · music · labels · item actions · picking · loop
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { PROFILE } from './data/profile.js';
import { SKILLS, CERTS } from './data/skills.js';
import { PROJECTS, CATEGORIES as CATS, LANGUAGE_COLORS as LANG } from './data/projects.js';

const CONFIG = { ...PROFILE, skills: SKILLS, certs: CERTS };

const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ghURL = 'https://github.com/' + encodeURIComponent(CONFIG.githubUser);
$('ghLink').href = CONFIG.homeLink || ghURL;
$('brandName').textContent = CONFIG.name;
$('brandTag').textContent = CONFIG.tagline;

/* ---------- renderer / scene ---------- */
const canvas = $('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xffd3e6);
scene.fog = new THREE.Fog(0xffd3e6, 7, 14);

const camera = new THREE.PerspectiveCamera(40, 1, 0.05, 50);
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.enablePan = false;
controls.minDistance = 1.2;
controls.maxDistance = 4.6;
controls.minPolarAngle = 0.55;
controls.maxPolarAngle = 1.48;
controls.minAzimuthAngle = -1.0;
controls.maxAzimuthAngle = 1.0;

scene.add(new THREE.HemisphereLight(0xfff2f8, 0xc9b2ff, 1.5));
const sun = new THREE.DirectionalLight(0xfff3e0, 2.4);
sun.position.set(2.2, 4.2, 3);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -3; sun.shadow.camera.right = 3;
sun.shadow.camera.top = 3; sun.shadow.camera.bottom = -3;
sun.shadow.bias = -0.0005;
sun.shadow.radius = 4;
scene.add(sun);
const fill = new THREE.PointLight(0xff9ccf, 1.2, 6);
fill.position.set(-1.8, 1.6, 1.2);
scene.add(fill);

/* ---------- helpers ---------- */
const C = {pink:0xff4f9a,bubble:0xffb3d4,lemon:0xffe14d,lime:0xb8f04a,mint:0x3fd9b8,tang:0xff8a3d,grape:0x8d5cff,lilac:0xcdb8ff,sky:0x4cb8ff,cream:0xfff7ee,ink:0x2a1436,white:0xffffff,coffee:0x6b3a26};
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.5, metalness: 0.02, ...o });
const mesh = (g, m) => new THREE.Mesh(g, m);
const rbox = (w, h, d, c, r = 0.02) => mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2, h / 2, d / 2)), typeof c === 'number' ? M(c) : c);
const cyl = (rt, rb, h, c, seg = 32, open = false) => mesh(new THREE.CylinderGeometry(rt, rb, h, seg, 1, open), typeof c === 'number' ? M(c) : c);
const sph = (r, c) => mesh(new THREE.SphereGeometry(r, 24, 16), typeof c === 'number' ? M(c) : c);
const put = (p, o, x = 0, y = 0, z = 0) => { o.position.set(x, y, z); p.add(o); return o; };
const TOP = 0.77;
const items = {};
const itemList = [];
function item(id, label, sub, x, z, rot = 0, y = TOP) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rot;
  g.userData = { id, label, sub, baseY: y, hover: 0, anim: 0 };
  scene.add(g);
  items[id] = g; itemList.push(g);
  return g;
}
function canvasTex(w, h, draw) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const ctx = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  const redraw = (...a) => { draw(ctx, w, h, ...a); tex.needsUpdate = true; };
  redraw();
  return { tex, redraw, ctx };
}
const FONT = '"Fredoka","Huninn","Noto Sans TC",sans-serif';
const rr = (ctx, x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); };

/* ---------- room ---------- */
const floor = mesh(new THREE.PlaneGeometry(16, 16), M(0xd2bfff, { roughness: 0.9 }));
floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
[[1.75, C.lemon], [1.45, C.bubble], [1.15, C.lemon], [0.85, 0xffd0e5]].forEach(([r, c], i) => {
  const d = mesh(new THREE.CircleGeometry(r, 64), M(c, { roughness: 0.95 }));
  d.rotation.x = -Math.PI / 2; d.position.set(0, 0.003 + i * 0.001, 0.35); d.receiveShadow = true; scene.add(d);
});
const wallTex = canvasTex(256, 256, (ctx, w, h) => {
  for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? '#ffd9ea' : '#ffc3dd'; ctx.fillRect(i * w / 8, 0, w / 8, h); }
});
wallTex.tex.wrapS = wallTex.tex.wrapT = THREE.RepeatWrapping; wallTex.tex.repeat.set(10, 4);
const wall = mesh(new THREE.PlaneGeometry(16, 6), M(0xffffff, { map: wallTex.tex, roughness: 0.95 }));
// the desk stands against the middle of the back wall (z = BACK); the side wall is far off to the left
const BACK = -0.74, LEFT = -3.2;
wall.position.set(0, 3, BACK); wall.receiveShadow = true; scene.add(wall);
put(scene, rbox(16, 0.14, 0.04, C.mint, 0.015), 0, 0.07, BACK + 0.02);
const side = mesh(new THREE.PlaneGeometry(8, 6), M(0xc4f5e6, { roughness: 0.95 }));
side.rotation.y = Math.PI / 2; side.position.set(LEFT, 3, BACK + 4); side.receiveShadow = true; scene.add(side);
put(scene, rbox(0.04, 0.14, 8, C.lemon, 0.015), LEFT + 0.02, 0.07, BACK + 4);

// round window
const winTex = canvasTex(256, 256, (ctx, w, h) => {
  const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#7fd3ff'); g.addColorStop(1, '#ffe0f0');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#fff';
  [[70, 90, 26], [100, 80, 32], [135, 92, 24], [170, 170, 18], [195, 162, 24], [220, 172, 16]].forEach(([x, y, r]) => { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); });
  ctx.fillStyle = '#ffe14d'; ctx.beginPath(); ctx.arc(196, 62, 22, 0, 7); ctx.fill();
});
const win = new THREE.Group(); win.position.set(1.7, 1.55, BACK + 0.02); scene.add(win);
put(win, mesh(new THREE.CircleGeometry(0.4, 48), new THREE.MeshBasicMaterial({ map: winTex.tex })), 0, 0, 0.012);
put(win, mesh(new THREE.TorusGeometry(0.42, 0.04, 16, 64), M(C.lemon)), 0, 0, 0.02);
put(win, rbox(0.02, 0.8, 0.02, C.lemon, 0.008), 0, 0, 0.025);
put(win, rbox(0.8, 0.02, 0.02, C.lemon, 0.008), 0, 0, 0.025);

// sticky notes = lots of ideas
const notes = [
  ['New idea!', '#ffe14d', -1.85, 1.38, 0.08], ['Build an app', '#b8f04a', -1.55, 1.66, -0.1], ['Learn shaders', '#7fd3ff', -1.25, 1.32, 0.12],
  ['Trip plans', '#ffb3d4', -0.95, 1.62, -0.06], ['Why?', '#ff8a3d', -0.7, 1.3, 0.1], ['Photo walk', '#b8f04a', 0.75, 1.62, 0.07],
  ['Just start', '#ffe14d', 0.95, 1.3, -0.1], ['Draw a cat', '#ffb3d4', 1.05, 1.72, 0.08], ['TODO 30+', '#7fd3ff', -2.1, 1.65, -0.08]
];
const noteTexs = [];
notes.forEach(([t, col, x, y, r, onSide]) => {
  const nt = canvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = col; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(0,0,0,.08)'; ctx.fillRect(0, 0, w, 34);
    ctx.fillStyle = '#2a1436'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    let fs = 46; do { ctx.font = `600 ${fs}px ${FONT}`; fs -= 2; } while (ctx.measureText(t).width > 216 && fs > 20);
    ctx.fillText(t, w / 2, h / 2 + 10);
    ctx.strokeStyle = '#2a1436'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(60, 190); ctx.quadraticCurveTo(128, 205, 196, 186); ctx.stroke();
  });
  noteTexs.push(nt);
  const n = mesh(new THREE.PlaneGeometry(0.27, 0.27), M(0xffffff, { map: nt.tex, roughness: 0.9 }));
  if (onSide) { // x is the position along the side wall
    n.position.set(LEFT + 0.006, y, x); n.rotation.set(0, Math.PI / 2, r);
    put(scene, sph(0.016, C.pink), LEFT + 0.02, y + 0.11, x);
  } else {
    n.position.set(x, y, BACK + 0.015); n.rotation.z = r;
    put(scene, sph(0.016, C.pink), x, y + 0.11, BACK + 0.03);
  }
  n.castShadow = true; scene.add(n);
});

/* ---------- desk ---------- */
put(scene, rbox(2.7, 0.07, 1.35, C.mint, 0.03), 0, TOP - 0.035, 0);
[[-1.27, -0.6], [1.27, -0.6], [1.27, 0.6], [-1.27, 0.6]].forEach(([x, z]) => put(scene, cyl(0.045, 0.035, TOP - 0.07, C.lemon), x, (TOP - 0.07) / 2, z));
const cab = put(scene, rbox(0.52, 0.52, 1.1, C.pink, 0.03), -0.86, 0.44, -0.05);
// two drawers that slide out: front panel + open tray with a few things inside
const drawers = [];
const noRay = () => {};
let duckObj = null;
[[0.58, 'drawer1', 'Top Drawer'], [0.32, 'drawer2', 'Bottom Drawer']].forEach(([y, id, label], di) => {
  put(scene, mesh(new THREE.PlaneGeometry(0.44, 0.19), M(0x7a1f4f, { roughness: 0.9 })), -0.86, y, 0.502); // dark opening behind the front
  const g = item(id, label, 'Click to pull it open', -0.86, 0, 0, y);
  const front = put(g, rbox(0.46, 0.21, 0.03, C.bubble, 0.02), 0, 0, 0.51);
  put(g, rbox(0.14, 0.03, 0.03, C.lemon, 0.012), 0, 0.04, 0.535);
  const inner = new THREE.Group(); g.add(inner);
  put(inner, rbox(0.42, 0.015, 0.5, C.cream, 0.006), 0, -0.085, 0.245);
  [-1, 1].forEach(sd => put(inner, rbox(0.015, 0.14, 0.5, C.bubble, 0.006), sd * 0.2, -0.02, 0.245));
  put(inner, rbox(0.42, 0.14, 0.015, C.bubble, 0.006), 0, -0.02, 0.005);
  const F = -0.077; // tray floor
  if (di === 0) {
    // candy, pencils and sticky notes
    [C.pink, C.sky, C.lime, C.tang].forEach((c, k) => {
      const pen = put(inner, cyl(0.009, 0.009, 0.17, c, 12), -0.08, F + 0.009, 0.25 + k * 0.03); pen.rotation.z = Math.PI / 2;
      const tip = put(inner, mesh(new THREE.ConeGeometry(0.009, 0.025, 12), M(0xffe0b8)), 0.017, F + 0.009, 0.25 + k * 0.03); tip.rotation.z = -Math.PI / 2;
    });
    [[0.09, 0.4, C.pink], [0.14, 0.34, C.lemon], [0.07, 0.31, C.mint], [0.13, 0.43, C.grape]].forEach(([x, z, c]) => {
      const cd = new THREE.Group(); put(inner, cd, x, F + 0.016, z); cd.rotation.y = x * 20;
      put(cd, sph(0.016, c), 0, 0, 0);
      [-1, 1].forEach(sd => { const w = put(cd, mesh(new THREE.ConeGeometry(0.012, 0.022, 10), M(c)), sd * 0.024, 0, 0); w.rotation.z = sd * Math.PI / 2; });
    });
    put(inner, rbox(0.085, 0.022, 0.085, C.lemon, 0.004), -0.1, F + 0.011, 0.41).rotation.y = 0.2;
    put(inner, rbox(0.06, 0.02, 0.03, C.bubble, 0.006), 0.12, F + 0.01, 0.24);
  } else {
    // old sketchbooks, a rubber duck and a few polaroids
    [C.grape, C.mint, C.tang].forEach((c, k) => { const b = put(inner, rbox(0.17, 0.022, 0.13, c, 0.006), -0.08, F + 0.011 + k * 0.023, 0.37); b.rotation.y = (k - 1) * 0.12; });
    const duck = new THREE.Group(); put(inner, duck, 0.11, F, 0.4); duck.rotation.y = -0.6; duckObj = duck;
    put(duck, sph(0.035, C.lemon), 0, 0.03, 0).scale.set(1.2, 0.85, 1);
    put(duck, sph(0.022, C.lemon), 0, 0.072, 0.022);
    const beak = put(duck, mesh(new THREE.ConeGeometry(0.009, 0.022, 10), M(C.tang)), 0, 0.068, 0.048); beak.rotation.x = Math.PI / 2;
    [-1, 1].forEach(sd => put(duck, sph(0.004, C.ink), sd * 0.009, 0.08, 0.04));
    [[0.09, 0.29, 0.25], [0.14, 0.3, -0.3]].forEach(([x, z, r]) => {
      const ph = put(inner, rbox(0.07, 0.004, 0.085, C.white, 0.002), x, F + 0.003, z); ph.rotation.y = r;
      put(ph, mesh(new THREE.PlaneGeometry(0.056, 0.056), M(r > 0 ? C.sky : C.bubble)), 0, 0.0025, -0.008).rotation.x = -Math.PI / 2;
    });
  }
  inner.traverse(o => { if (o.isMesh) o.raycast = noRay; });
  if (di === 1) { // the rubber duck can be clicked once its drawer is open
    const hitDuck = function (...a) { const u = drawers[1].userData; if (u.open && u.k > 0.8) THREE.Mesh.prototype.raycast.apply(this, a); };
    duckObj.traverse(o => { if (o.isMesh) o.raycast = hitDuck; });
    duckObj.userData = { id: 'duck', label: 'Rubber Duck', sub: 'Pick me up and give me a squeeze', fixed: true,
      base: duckObj.position.clone(), rot: duckObj.rotation.y, t: -1 };
    duckObj.rotation.order = 'YXZ';
  }
  g.userData.fixed = true; g.userData.open = false; g.userData.k = 0; g.userData.front = front;
  drawers.push(g);
});
const DRAWER_TOAST = ['Top drawer: candy, colored pencils and sticky notes — fuel for ideas', 'Bottom drawer: old sketchbooks, polaroids and a rubber duck for debugging'];
let quackBus = null;
function quack(t, pitch = 1) { // a duck "quack": buzzy nasal voice through moving vowel formants
  const a = ensureAudio();
  if (!quackBus) { // loud but safe: boost into a compressor
    const comp = a.createDynamicsCompressor(); comp.threshold.value = -12; comp.knee.value = 6; comp.ratio.value = 6; comp.attack.value = 0.002; comp.release.value = 0.12;
    quackBus = a.createGain(); quackBus.gain.value = 2.2; quackBus.connect(comp).connect(a.destination);
  }
  const d = 0.32, voice = a.createGain(), env = a.createGain(), oscs = [];
  // source: two slightly detuned saws, pitch rises then sags like "kwaaa-k"
  [[1, 'sawtooth'], [1.012, 'sawtooth'], [0.5, 'square']].forEach(([m, tp]) => {
    const o = a.createOscillator(); o.type = tp;
    o.frequency.setValueAtTime(260 * pitch * m, t);
    o.frequency.linearRampToValueAtTime(330 * pitch * m, t + 0.05);
    o.frequency.exponentialRampToValueAtTime(230 * pitch * m, t + d);
    const g = a.createGain(); g.gain.value = tp === 'square' ? 0.25 : 0.5; o.connect(g).connect(voice); oscs.push(o);
  });
  // rasp: fast amplitude wobble gives the throaty duck buzz
  const rasp = a.createOscillator(), rg = a.createGain(), am = a.createGain();
  rasp.type = 'triangle'; rasp.frequency.value = 48; rg.gain.value = 0.45; am.gain.value = 0.6;
  rasp.connect(rg).connect(am.gain); voice.connect(am); oscs.push(rasp);
  // formants: "w" -> open "a" -> closing, nasal
  [[[480, 1050, 720], 6, 1.0], [[1000, 1650, 1250], 7, 0.8], [[2500, 2900, 2600], 9, 0.35]].forEach(([[f0, f1, f2], q, gv]) => {
    const f = a.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = q;
    f.frequency.setValueAtTime(f0 * pitch, t); f.frequency.linearRampToValueAtTime(f1 * pitch, t + 0.06); f.frequency.linearRampToValueAtTime(f2 * pitch, t + d);
    const g = a.createGain(); g.gain.value = gv * 2.4; am.connect(f).connect(g).connect(env);
  });
  // tiny "k" click at the start
  const n = a.createBufferSource(), nb = a.createBuffer(1, a.sampleRate * 0.03, a.sampleRate), nd = nb.getChannelData(0);
  for (let i = 0; i < nd.length; i++) nd[i] = (Math.random() * 2 - 1) * (1 - i / nd.length);
  const nf = a.createBiquadFilter(), ng = a.createGain(); nf.type = 'bandpass'; nf.frequency.value = 2200; nf.Q.value = 1.5; ng.gain.value = 0.5;
  n.buffer = nb; n.connect(nf).connect(ng).connect(env);
  env.gain.setValueAtTime(0, t); env.gain.linearRampToValueAtTime(1, t + 0.015);
  env.gain.setValueAtTime(0.95, t + 0.16); env.gain.exponentialRampToValueAtTime(0.25, t + d - 0.04); env.gain.linearRampToValueAtTime(0, t + d);
  env.connect(quackBus);
  oscs.forEach(o => { o.start(t); o.stop(t + d + 0.05); }); n.start(t);
}
const DUCK_T = 2.8; // seconds: lift, squeeze twice, put back
function squeezeDuck() {
  const u = duckObj.userData;
  if (u.t >= 0) return;
  u.t = 0;
  try { const now = ensureAudio().currentTime; quack(now + DUCK_T * 0.33, 1.35); quack(now + DUCK_T * 0.53, 1.43); } catch (e) {}
  setTimeout(() => toast('Quack! Quack! 🦆'), DUCK_T * 330);
}
function toggleDrawer(i) {
  const g = drawers[i], u = g.userData;
  const open = !u.open;
  closeDrawers();
  noise(0.32, open ? 380 : 300, 0.1, 0.7);
  if (open) {
    u.open = true; u.sub = 'Click to push it closed';
    closePanel(true); if (seat.on) standUp();
    drawerView = true;
    flyTo(new THREE.Vector3(-0.86, 1.75, 1.15), new THREE.Vector3(-0.86, 0.4, 0.86)); // look down into the drawer
    toast(DRAWER_TOAST[i]);
  } else goHome();
}
let drawerView = false;
function closeDrawers() { drawerView = false; drawers.forEach(d => { d.userData.open = false; d.userData.sub = 'Click to pull it open'; }); }

/* ---------- computer ---------- */
const screenState = { hue: 0 };
const screenThemes = [['#2a1436', '#8d5cff'], ['#1c2a4a', '#4cb8ff'], ['#3a1430', '#ff4f9a'], ['#163a33', '#3fd9b8']];
const codeLines = Array.from({ length: 11 }, (_, i) => ({ ind: [0, 1, 2, 2, 1, 0, 1, 2, 3, 1, 0][i], segs: Array.from({ length: 2 + (i * 7) % 3 }, (_, j) => [28 + ((i * 31 + j * 17) % 70), ['#ffe14d', '#ff8ac2', '#7ff0d6', '#b8f04a', '#ffb066'][(i + j) % 5]]) }));
const screen = canvasTex(640, 380, (ctx, w, h, t = 0) => {
  const [bg, acc] = screenThemes[screenState.hue % screenThemes.length];
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  // window bar
  ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(0, 0, w, 34);
  ['#ff4f9a', '#ffe14d', '#3fd9b8'].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(22 + i * 22, 17, 7, 0, 7); ctx.fill(); });
  ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.font = `500 16px ${FONT}`; ctx.fillText('~/github/' + CONFIG.githubUser, 96, 23);
  // code
  const shown = (t * 9) % (codeLines.length + 6);
  codeLines.forEach((l, i) => {
    if (i > shown) return;
    let x = 30 + l.ind * 26; const y = 62 + i * 21;
    ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.font = `500 13px ${FONT}`; ctx.fillText(String(i + 1).padStart(2, ' '), 6, y + 8);
    l.segs.forEach(([sw, c]) => { ctx.fillStyle = c; rr(ctx, x, y, sw, 10, 5); ctx.fill(); x += sw + 10; });
  });
  if (Math.floor(t * 2.5) % 2) { const ci = Math.min(Math.floor(shown), codeLines.length - 1), cl = codeLines[ci]; ctx.fillStyle = '#fff'; ctx.fillRect(30 + cl.ind * 26 + cl.segs.reduce((a, [sw]) => a + sw + 10, 0), 62 + ci * 21 - 2, 9, 15); }
  // CTA card
  ctx.fillStyle = acc; rr(ctx, 380, 250, 236, 104, 22); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.font = `700 34px ${FONT}`; ctx.fillText('My Projects', 400, 296);
  ctx.font = `500 19px ${FONT}`; ctx.fillText('See my work →', 402, 332);
  // floating blobs
  ctx.globalAlpha = .9;
  ctx.fillStyle = '#ffe14d'; ctx.beginPath(); ctx.arc(560 + Math.sin(t * 2) * 10, 110, 30, 0, 7); ctx.fill();
  ctx.fillStyle = '#ff4f9a'; ctx.beginPath(); ctx.arc(500, 170 + Math.cos(t * 1.7) * 8, 20, 0, 7); ctx.fill();
  ctx.fillStyle = '#3fd9b8'; ctx.beginPath(); ctx.arc(600, 200 + Math.sin(t * 1.3) * 6, 14, 0, 7); ctx.fill();
  ctx.globalAlpha = 1;
});
{
  const g = item('computer', 'Computer', 'Sit down and browse my projects', 0, -0.34);
  g.userData.custom = true;
  put(g, rbox(0.34, 0.025, 0.22, C.grape, 0.012), 0, 0.0125, 0);
  put(g, rbox(0.07, 0.34, 0.045, C.grape, 0.02), 0, 0.18, -0.045);
  put(g, rbox(1.0, 0.63, 0.055, C.grape, 0.04), 0, 0.62, -0.012);
  const scr = mesh(new THREE.PlaneGeometry(0.91, 0.54), new THREE.MeshBasicMaterial({ map: screen.tex, toneMapped: false }));
  put(g, scr, 0, 0.635, 0.0175); g.userData.screen = scr;
  put(g, sph(0.014, C.lemon), 0, 0.332, 0.016);
  // candy keyboard
  put(g, rbox(0.62, 0.026, 0.2, C.cream, 0.012), 0, 0.013, 0.44);
  const kg = new RoundedBoxGeometry(0.036, 0.016, 0.032, 2, 0.006);
  const keyCols = [C.pink, C.lemon, C.mint, C.sky, C.tang, C.grape, C.bubble, C.lime];
  const keyMats = keyCols.map(c => M(c));
  for (let r = 0; r < 4; r++) for (let k = 0; k < 13; k++) {
    if (r === 3 && k > 3 && k < 9) continue;
    put(g, mesh(kg, keyMats[(r * 5 + k * 3) % keyMats.length]), -0.258 + k * 0.043, 0.032, 0.375 + r * 0.043);
  }
  put(g, rbox(0.2, 0.016, 0.032, C.pink, 0.006), 0, 0.032, 0.375 + 3 * 0.043);
}

/* ---------- mouse ---------- */
{
  const g = item('mouse', 'Mouse', 'Click to change the screen colors', 0.5, 0.12, -0.15);
  put(g, rbox(0.27, 0.008, 0.23, C.lime, 0.004), 0, 0.004, 0);
  const b = put(g, sph(1, C.pink), 0, 0.03, 0); b.scale.set(0.045, 0.032, 0.07);
  const wheel = put(g, cyl(0.009, 0.009, 0.008, C.lemon, 16), 0, 0.058, -0.028); wheel.rotation.z = Math.PI / 2;
  g.userData.body = b;
}

/* ---------- book rack + clock ---------- */
const shelfBooks = [];
{
  const g = item('books', 'Skill Shelf', 'Each book is a skill — pick one to open', -0.95, -0.47, 0.18);
  // small upright rack: base, two sides, back
  const W = 0.46, D = 0.19, H = 0.22;
  put(g, rbox(W, 0.022, D, C.pink, 0.008), 0, 0.011, 0);
  [-1, 1].forEach(sd => put(g, rbox(0.022, H, D, C.pink, 0.008), sd * (W / 2 - 0.011), H / 2, 0));
  put(g, rbox(W, H * 0.8, 0.016, C.bubble, 0.006), 0, H * 0.4 + 0.01, -D / 2 + 0.008);
  put(g, rbox(0.06, 0.014, 0.006, C.lemon, 0.003), 0, 0.011, D / 2 + 0.003);
  // upright books, spines facing front: one per skill + a certificate book
  const BOOKS = [...CONFIG.skills.map(k => ({ spine: k.spine, color: k.color, name: k.name })),
    { spine: 'CERTS', color: 0xfff7ee, name: `${CONFIG.certs.length} Certificates` }];
  const sizes = [[0.05, 0.185], [0.048, 0.17], [0.052, 0.19], [0.048, 0.175], [0.05, 0.18], [0.047, 0.168], [0.044, 0.158]];
  const light = c => [0xffe14d, 0xb8f04a, 0x3fd9b8, 0xfff7ee].includes(c);
  let x = -W / 2 + 0.024;
  BOOKS.forEach((bdef, i) => {
    const [th, h] = sizes[i], c = bdef.color;
    const bk = new THREE.Group(); g.add(bk);
    const lean = i === BOOKS.length - 1;
    bk.position.set(x + th / 2 + (lean ? 0.012 : 0), 0.022, 0.005);
    if (lean) bk.rotation.z = -0.17;
    const dd = 0.15;
    put(bk, rbox(th, h, dd, c, 0.006), 0, h / 2, 0);
    put(bk, mesh(new THREE.BoxGeometry(th - 0.008, h - 0.012, dd - 0.006), M(C.cream)), 0, h / 2 + 0.001, -0.004);
    const tex = canvasTex(96, 384, (ctx, w, hh) => {
      ctx.fillStyle = '#' + c.toString(16).padStart(6, '0'); ctx.fillRect(0, 0, w, hh);
      const ink = light(c) ? '#2a1436' : '#fff7ee';
      ctx.fillStyle = ink; ctx.fillRect(0, 22, w, 7); ctx.fillRect(0, hh - 30, w, 7);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.save(); ctx.translate(w / 2, hh / 2); ctx.rotate(-Math.PI / 2);
      let fs = 54; do { ctx.font = `700 ${fs}px ${FONT}`; fs -= 2; } while (ctx.measureText(bdef.spine).width > 290 && fs > 20);
      ctx.fillText(bdef.spine, 0, 3); ctx.restore();
    });
    const lab = mesh(new THREE.PlaneGeometry(th - 0.008, h - 0.014), new THREE.MeshStandardMaterial({ map: tex.tex, roughness: 0.6 }));
    put(bk, lab, 0, h / 2, dd / 2 + 0.0012);
    bk.traverse(o => o.userData.book = i + 1);
    bk.userData.base = 0.022; bk.userData.lift = 0;
    bk.userData.book = i + 1; bk.userData.title = bdef.name;
    shelfBooks.push(bk);
    x += th + 0.004;
  });
}
const hands = {};
{
  const g = item('clock', 'Clock', 'What time is it?', -0.37, -0.2, 0.15);
  const body = put(g, cyl(0.11, 0.11, 0.065, C.tang, 40), 0, 0.14, 0); body.rotation.x = Math.PI / 2;
  const face = put(g, mesh(new THREE.CircleGeometry(0.093, 40), M(C.cream)), 0, 0.14, 0.0335);
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2, tk = mesh(new THREE.BoxGeometry(0.006, i % 3 ? 0.012 : 0.02, 0.003), M(C.ink));
    tk.position.set(Math.sin(a) * 0.078, 0.14 + Math.cos(a) * 0.078, 0.035); tk.rotation.z = -a; g.add(tk);
  }
  const mkHand = (len, wd, c, z) => { const p = new THREE.Group(); p.position.set(0, 0.14, z); const m = mesh(new THREE.BoxGeometry(wd, len, 0.004), M(c)); m.position.y = len / 2 - 0.01; p.add(m); g.add(p); return p; };
  hands.h = mkHand(0.055, 0.012, C.ink, 0.038); hands.m = mkHand(0.078, 0.008, C.ink, 0.041); hands.s = mkHand(0.085, 0.004, C.pink, 0.044);
  put(g, sph(0.011, C.pink), 0, 0.14, 0.045);
  [-1, 1].forEach(s => {
    const bell = put(g, sph(0.04, C.lemon), s * 0.072, 0.245, -0.005); bell.scale.y = 0.75;
    put(g, sph(0.018, C.lemon), s * 0.065, 0.03, 0.01);
  });
  const top = put(g, mesh(new THREE.TorusGeometry(0.035, 0.008, 8, 24, Math.PI), M(C.lemon)), 0, 0.255, -0.005);
  g.userData.face = face;
}

/* ---------- camera ---------- */
{
  const g = item('camera', 'Camera', 'Take a photo', -0.6, -0.02, 0.35);
  put(g, rbox(0.23, 0.14, 0.1, C.sky, 0.028), 0, 0.07, 0);
  put(g, rbox(0.234, 0.06, 0.104, C.cream, 0.022), 0, 0.06, 0);
  put(g, rbox(0.08, 0.045, 0.07, C.sky, 0.015), -0.02, 0.152, 0);
  const lens = put(g, cyl(0.048, 0.05, 0.06, C.ink, 32), 0.01, 0.07, 0.075); lens.rotation.x = Math.PI / 2;
  const ring = put(g, cyl(0.054, 0.054, 0.016, C.pink, 32), 0.01, 0.07, 0.06); ring.rotation.x = Math.PI / 2;
  put(g, mesh(new THREE.CircleGeometry(0.034, 32), M(0x22406e, { metalness: 0.6, roughness: 0.12 })), 0.01, 0.07, 0.1055);
  put(g, rbox(0.05, 0.026, 0.012, C.white, 0.005), -0.075, 0.118, 0.051);
  put(g, cyl(0.016, 0.016, 0.016, C.pink, 20), 0.075, 0.148, 0.01);
  put(g, cyl(0.012, 0.012, 0.012, C.lemon, 20), 0.04, 0.146, 0.01);
}

/* ---------- magazine ---------- */
const cover = canvasTex(480, 640, (ctx, w, h) => {
  ctx.fillStyle = '#ff4f9a'; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#ffe14d'; ctx.beginPath(); ctx.arc(360, 420, 150, 0, 7); ctx.fill();
  ctx.fillStyle = '#3fd9b8'; ctx.beginPath(); ctx.arc(130, 520, 90, 0, 7); ctx.fill();
  ctx.fillStyle = '#4cb8ff'; rr(ctx, 60, 250, 140, 140, 30); ctx.fill();
  ctx.fillStyle = '#fff7ee'; ctx.font = `700 140px ${FONT}`; ctx.fillText('IDEAS', 26, 150);
  ctx.fillStyle = '#2a1436'; ctx.font = `600 30px ${FONT}`; ctx.fillText('Vol.12 Capstone Issue', 32, 205);
  ctx.font = `700 26px ${FONT}`; ctx.fillText('ISNST 2026', 232, 290); ctx.fillText('Oral Talk', 238, 326);
  ctx.fillStyle = '#fff7ee'; ctx.font = `700 40px ${FONT}`; ctx.textAlign = 'right'; ctx.fillText('Teaching', 462, 410); ctx.fillText('AI to read', 462, 460); ctx.fillText('dispatchers', 462, 510); ctx.textAlign = 'left';
});
{
  const g = item('magazine', 'Magazine', 'Open my capstone issue', -0.8, 0.3, -0.35);
  const m2 = put(g, rbox(0.3, 0.012, 0.4, C.lime, 0.004), 0.025, 0.006, 0.02); m2.rotation.y = 0.14;
  const side = M(C.cream), mats = [side, side, M(0xffffff, { map: cover.tex, roughness: 0.6 }), side, side, side];
  put(g, mesh(new THREE.BoxGeometry(0.3, 0.01, 0.4), mats), 0, 0.017, 0);
}

/* ---------- glasses ---------- */
{
  const g = item('glasses', 'Glasses', 'Put them on to see every label', -0.28, 0.36, 0.25);
  const rimM = M(C.pink), lensM = new THREE.MeshStandardMaterial({ color: 0x9fdcff, transparent: true, opacity: 0.38, roughness: 0.05, side: THREE.DoubleSide });
  [-1, 1].forEach(s => {
    put(g, mesh(new THREE.TorusGeometry(0.042, 0.0075, 10, 36), rimM), s * 0.052, 0.05, 0);
    put(g, mesh(new THREE.CircleGeometry(0.04, 32), lensM), s * 0.052, 0.05, 0);
    const tp = put(g, mesh(new THREE.BoxGeometry(0.007, 0.007, 0.15), rimM), s * 0.094, 0.06, -0.075); tp.rotation.y = s * -0.08;
  });
  put(g, mesh(new THREE.TorusGeometry(0.014, 0.006, 8, 16, Math.PI), rimM), 0, 0.058, 0);
}

/* ---------- envelope ---------- */
{
  const g = item('envelope', 'Envelope', 'Open it for my contact info', 0.2, 0.42, 0.12);
  put(g, rbox(0.28, 0.01, 0.18, C.lemon, 0.004), 0, 0.005, 0);
  const s = new THREE.Shape(); s.moveTo(-0.14, 0.09); s.lineTo(0.14, 0.09); s.lineTo(0, -0.012); s.closePath();
  const flap = put(g, mesh(new THREE.ShapeGeometry(s), M(0xffc81f)), 0, 0.0106, 0); flap.rotation.x = -Math.PI / 2;
  const hs = new THREE.Shape(); hs.moveTo(0, -0.022); hs.bezierCurveTo(-0.04, 0.004, -0.026, 0.034, 0, 0.016); hs.bezierCurveTo(0.026, 0.034, 0.04, 0.004, 0, -0.022);
  const heart = put(g, mesh(new THREE.ExtrudeGeometry(hs, { depth: 0.006, bevelEnabled: false }), M(C.pink)), 0, 0.011, -0.006); heart.rotation.x = -Math.PI / 2;
}

/* ---------- coffee ---------- */
const steam = [];
const coffee = { t: -1, level: 0.1, target: 0.1, w: 0, sipped: false };
{
  const g = item('coffee', 'Coffee', 'Take a sip', 0.64, 0.36);
  g.userData.custom = true;
  put(g, cyl(0.085, 0.075, 0.012, C.pink, 36), 0, 0.006, 0);
  const mug = put(g, new THREE.Group(), 0, 0, 0); mug.rotation.order = 'YXZ'; coffee.mug = mug;
  put(mug, cyl(0.05, 0.045, 0.1, M(C.mint, { side: THREE.DoubleSide }), 32, true), 0, 0.062, 0);
  const bot = put(mug, mesh(new THREE.CircleGeometry(0.045, 32), M(C.mint)), 0, 0.013, 0); bot.rotation.x = -Math.PI / 2;
  coffee.liquid = put(mug, mesh(new THREE.CircleGeometry(0.047, 32), M(C.coffee, { roughness: 0.25, side: THREE.DoubleSide })), 0, 0.1, 0);
  put(mug, mesh(new THREE.TorusGeometry(0.028, 0.009, 10, 24), M(C.mint)), 0.056, 0.065, 0);
  coffee.foam = put(mug, sph(0.012, C.cream), 0, 0.1, 0); coffee.foam.scale.y = 0.2;
  for (let i = 0; i < 4; i++) {
    const p = put(g, sph(0.016, new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.6, roughness: 1 })), 0, 0.12, 0);
    p.userData.off = i / 4; p.raycast = () => {}; steam.push(p);
  }
}

/* ---------- headphones ---------- */
{
  const g = item('headphones', 'Headphones', 'Listen to my original playlist', 0.8, -0.16, -0.45);
  [-1, 1].forEach(s => {
    const cup = put(g, cyl(0.047, 0.047, 0.038, C.grape, 28), s * 0.115, 0.052, 0); cup.rotation.z = Math.PI / 2;
    const pad = put(g, cyl(0.042, 0.042, 0.02, C.bubble, 28), s * 0.088, 0.052, 0); pad.rotation.z = Math.PI / 2;
    const dot = put(g, cyl(0.018, 0.018, 0.04, C.lemon, 20), s * 0.12, 0.052, 0); dot.rotation.z = Math.PI / 2;
  });
  put(g, mesh(new THREE.TorusGeometry(0.115, 0.013, 12, 48, Math.PI), M(C.lemon)), 0, 0.052, 0);
  const pad = put(g, mesh(new THREE.TorusGeometry(0.115, 0.019, 12, 24, Math.PI * 0.42), M(C.pink)), 0, 0.052, 0); pad.rotation.z = Math.PI * 0.29;
}

/* ---------- water bottle ---------- */
let water;
const spill = { t: -1, acc: 0, dripAcc: 0, deskT: -99, lastWet: -99, edgeX: 1.1, pour: true, drops: [], puddles: [] };
{
  const g = item('bottle', 'Water Bottle', 'Careful not to knock it over', 1.02, 0.22);
  g.userData.custom = true;
  const b = put(g, new THREE.Group(), 0, 0, 0); spill.body = b;
  water = put(b, cyl(0.04, 0.04, 0.22, M(C.sky, { roughness: 0.15 }), 24), 0, 0.115, 0);
  water.userData = { level: 0.8, target: 0.8 };
  put(b, cyl(0.046, 0.046, 0.24, new THREE.MeshStandardMaterial({ color: 0xd4fff4, transparent: true, opacity: 0.35, roughness: 0.05 }), 28), 0, 0.12, 0);
  put(b, cyl(0.047, 0.047, 0.035, C.tang, 28, true), 0, 0.06, 0);
  spill.cap = put(b, new THREE.Group(), 0, 0.262, 0);
  put(spill.cap, cyl(0.041, 0.046, 0.045, C.pink, 28), 0, 0, 0);
  put(spill.cap, mesh(new THREE.TorusGeometry(0.022, 0.006, 8, 20), M(C.lemon)), 0, 0.034, 0);
  spill.mouth = put(b, new THREE.Object3D(), 0, 0.25, 0);
}
// water drops (pooled) and puddles
const DROPS = 320, dropMat = new THREE.Matrix4();
const dropMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.011, 8, 6), new THREE.MeshStandardMaterial({ color: 0x5cc4ff, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.85 }), DROPS);
dropMesh.frustumCulled = false; scene.add(dropMesh);
for (let i = 0; i < DROPS; i++) spill.drops.push({ p: new THREE.Vector3(), v: new THREE.Vector3(), alive: false, prevY: 0 });
const blobGeo = (() => {
  const sh = new THREE.Shape();
  for (let i = 0; i <= 48; i++) {
    const a = i / 48 * Math.PI * 2, r = 1 + 0.13 * Math.sin(a * 3 + 1) + 0.08 * Math.sin(a * 5 + 2) + 0.05 * Math.sin(a * 8);
    i ? sh.lineTo(Math.cos(a) * r, Math.sin(a) * r) : sh.moveTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  const g = new THREE.ShapeGeometry(sh); g.rotateX(-Math.PI / 2); return g;
})();
function addPuddle(x, y, z) {
  const m = mesh(blobGeo, new THREE.MeshStandardMaterial({ color: 0x6cc9ff, transparent: true, opacity: 0.72, roughness: 0.04, metalness: 0.15, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
  m.position.set(x, y, z); m.rotation.y = Math.random() * 6; m.scale.setScalar(0.001);
  m.userData = { area: 0, life: 1, cur: 0.001, max: y > 0.3 ? 0.3 : 0.55 };
  scene.add(m); spill.puddles.push(m); return m;
}
function wet(x, y, z, amt, now) {
  let best = null, bd = 0.2;
  for (const p of spill.puddles) {
    if (Math.abs(p.position.y - y) > 0.05) continue;
    const d = Math.hypot(p.position.x - x, p.position.z - z);
    if (d < bd) { bd = d; best = p; }
  }
  if (!best) { if (spill.puddles.length > 16) return; best = addPuddle(x, y, z); }
  else { best.position.x += (x - best.position.x) * 0.03; best.position.z += (z - best.position.z) * 0.03; }
  best.userData.area += amt; best.userData.life = 1; spill.lastWet = now;
}
const tmpQ = new THREE.Quaternion(), tmpU = new THREE.Vector3(), tmpV = new THREE.Vector3();
function spawnDrop(pos, vel) {
  const d = spill.drops.find(x => !x.alive); if (!d) return;
  d.p.copy(pos); d.v.copy(vel); d.prevY = d.p.y; d.alive = true;
}

/* ---------- fan ---------- */
const fan = { speed: 1, head: null, blades: null };
{
  const g = item('fan', 'Fan', 'Change the fan speed', 1.04, -0.44, -0.6);
  put(g, cyl(0.1, 0.115, 0.032, C.lemon, 36), 0, 0.016, 0);
  put(g, cyl(0.012, 0.012, 0.012, C.pink, 12), 0.05, 0.036, 0.04);
  put(g, cyl(0.014, 0.014, 0.27, C.cream, 16), 0, 0.165, 0);
  const head = put(g, new THREE.Group(), 0, 0.31, 0); fan.head = head;
  const motor = put(head, cyl(0.04, 0.048, 0.08, C.pink, 24), 0, 0, -0.04); motor.rotation.x = Math.PI / 2;
  const blades = put(head, new THREE.Group(), 0, 0, 0.012); fan.blades = blades;
  for (let i = 0; i < 4; i++) {
    const piv = new THREE.Group(); piv.rotation.z = i * Math.PI / 2; blades.add(piv);
    const bl = put(piv, sph(1, C.mint), 0, 0.058, 0); bl.scale.set(0.032, 0.058, 0.006); bl.rotation.y = 0.35;
  }
  put(head, sph(0.024, C.lemon), 0, 0, 0.02);
  const cageM = M(C.cream);
  put(head, mesh(new THREE.TorusGeometry(0.125, 0.006, 8, 48), cageM), 0, 0, 0.012);
  put(head, mesh(new THREE.TorusGeometry(0.085, 0.004, 8, 40), cageM), 0, 0, 0.03);
  put(head, mesh(new THREE.TorusGeometry(0.045, 0.004, 8, 32), cageM), 0, 0, 0.036);
  for (let i = 0; i < 8; i++) { const sp = put(head, mesh(new THREE.BoxGeometry(0.004, 0.25, 0.004), cageM), 0, 0, 0.026); sp.rotation.z = i * Math.PI / 8; }
}

/* ---------- chair ---------- */
{
  const g = item('chair', 'Chair', 'Sit down facing the desk', 0.72, 0.9, -0.5, 0);
  g.userData.custom = true;
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * Math.PI * 2, leg = put(g, rbox(0.3, 0.03, 0.05, C.lemon, 0.012), Math.cos(a) * 0.15, 0.06, Math.sin(a) * 0.15);
    leg.rotation.y = -a;
    put(g, sph(0.028, C.pink), Math.cos(a) * 0.29, 0.028, Math.sin(a) * 0.29);
  }
  put(g, cyl(0.026, 0.03, 0.36, C.cream, 16), 0, 0.25, 0);
  put(g, rbox(0.52, 0.08, 0.5, C.tang, 0.04), 0, 0.46, 0);
  put(g, rbox(0.45, 0.05, 0.43, C.bubble, 0.025), 0, 0.515, -0.01);
  put(g, rbox(0.05, 0.28, 0.04, C.tang, 0.02), 0, 0.6, 0.23);
  put(g, rbox(0.5, 0.3, 0.07, C.tang, 0.04), 0, 0.79, 0.25);
  put(g, rbox(0.43, 0.24, 0.03, C.bubble, 0.015), 0, 0.79, 0.205);
}

/* ---------- floating ideas & bulb ---------- */
const floaters = [];
{
  const star = new THREE.Shape();
  for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.035 : 0.08, a = i / 10 * Math.PI * 2 + Math.PI / 2; i ? star.lineTo(Math.cos(a) * r, Math.sin(a) * r) : star.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
  const starG = new THREE.ExtrudeGeometry(star, { depth: 0.03, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01, bevelSegments: 2 });
  starG.center();
  const geos = [starG, new THREE.TorusGeometry(0.06, 0.025, 14, 32), new THREE.IcosahedronGeometry(0.06, 0), new THREE.SphereGeometry(0.05, 20, 14), new THREE.ConeGeometry(0.05, 0.1, 20), new THREE.TorusKnotGeometry(0.045, 0.015, 60, 8)];
  const cols = [C.lemon, C.pink, C.mint, C.sky, C.tang, C.grape, C.lime];
  const spots = [[-2.1, 1.55, -0.5], [-1.55, 1.95, -0.45], [-1.75, 1.15, 0.2], [2.05, 1.95, -0.45], [2.25, 1.2, 0.1], [1.45, 2.05, -0.3], [-0.6, 2.05, -0.55], [0.4, 2.15, -0.55], [-2.3, 0.85, 0.9], [2.4, 0.9, 1.0], [-1.1, 1.85, -0.55], [1.05, 1.85, -0.55]];
  spots.forEach(([x, y, z], i) => {
    const f = mesh(geos[i % geos.length], M(cols[i % cols.length], { roughness: 0.35 }));
    f.position.set(x, y, z); f.castShadow = true;
    f.userData = { y, sp: 0.4 + (i % 4) * 0.15, ph: i * 1.3 };
    scene.add(f); floaters.push(f);
  });
}
const bulb = item('bulb', 'Idea Bulb', 'Give me an idea', 0.64, -0.46, 0, TOP + 0.83);
{
  bulb.add(mesh(new THREE.SphereGeometry(0.07, 28, 20), M(C.lemon, { emissive: 0xffd400, emissiveIntensity: 0.6, roughness: 0.3 })));
  put(bulb, cyl(0.035, 0.03, 0.05, C.cream, 20), 0, -0.075, 0);
  put(bulb, cyl(0.02, 0.02, 0.012, C.grape, 16), 0, -0.106, 0);
  const glow = new THREE.PointLight(0xffe14d, 0.8, 1.6); bulb.add(glow);
  bulb.userData.glow = glow;
}

scene.traverse(o => { if (o.isMesh && !o.material.transparent && o !== floor) { o.castShadow = true; o.receiveShadow = true; } });

/* ---------- camera framing ---------- */
const HOME = { pos: new THREE.Vector3(0, 1.85, 2.85), target: new THREE.Vector3(0, 0.88, -0.05) };
let baseFov = 40;
let homeScaled = { pos: HOME.pos.clone(), target: HOME.target.clone() };
let camGoal = null;
function resize() {
  const w = innerWidth, h = innerHeight, a = w / h;
  renderer.setSize(w, h, false);
  camera.aspect = a;
  camera.fov = baseFov = a < 1 ? 52 : 40;
  camera.updateProjectionMatrix();
  const k = a < 1 ? 1 + (1 - a) * 1.7 : a < 1.3 ? 1.12 : 1;
  homeScaled.pos = HOME.target.clone().add(HOME.pos.clone().sub(HOME.target).multiplyScalar(k));
  homeScaled.target = HOME.target.clone();
}
addEventListener('resize', resize); resize();
camera.position.copy(homeScaled.pos).add(new THREE.Vector3(1.6, 1.4, 2.2));
controls.target.copy(homeScaled.target);
const flyTo = (pos, target) => { camGoal = { pos: pos.clone(), target: target.clone() }; };
controls.addEventListener('start', () => { camGoal = null; });
// seated first-person view (chair rolled up to the desk)
const seat = { on: false, k: 0, pos: new THREE.Vector3(0, 1.15, 1.2), target: new THREE.Vector3(0, 1.101, 0.904) };
// book-rack close-up: first click zooms in on the whole rack, second click picks a book
const shelf = { on: false };
function enterShelf() {
  closePanel(true); exitComputer(true);
  const g = items.books, wp = new THREE.Vector3(); g.getWorldPosition(wp);
  const t = wp.add(new THREE.Vector3(0, 0.11, 0));
  const vf = camera.fov * Math.PI / 360, hf = Math.atan(Math.tan(vf) * camera.aspect);
  const dist = Math.max((camera.aspect < 1 ? 0.27 : 0.36) / Math.tan(hf), 0.2 / Math.tan(vf));
  const dir = new THREE.Vector3(Math.sin(g.rotation.y), 0.32, Math.cos(g.rotation.y)).normalize();
  LIMITS.shelf[0] = dist * 0.75; LIMITS.shelf[1] = dist * 1.25;
  const az = g.rotation.y; LIMITS.shelf[4] = az - 0.7; LIMITS.shelf[5] = az + 0.7;
  shelf.on = true; limMode = '';
  $('shelfBack').hidden = false; $('stand').hidden = true; $('hint').style.opacity = 0;
  flyTo(t.clone().add(dir.multiplyScalar(dist)), t);
  toast('Which skill? Click a book to open it');
}
function exitShelf(stay) {
  if (!shelf.on) return;
  shelf.on = false; hoverBook = 0;
  $('shelfBack').hidden = true; if (seat.on) $('stand').hidden = false;
  if (!stay) goHome();
}
$('shelfBack').onclick = () => { closeSkill(); exitShelf(); };
const goHome = () => seat.on ? flyTo(seat.pos, seat.target) : flyTo(homeScaled.pos, homeScaled.target);
const LIMITS = {
  room: [1.2, 4.6, 0.55, 1.48, -1.0, 1.0, true, 1],
  seat: [0.29, 0.31, 0.85, 2.2, -1.2, 1.2, false, 0.6],
  loose: [0.05, 20, 0, Math.PI, -Infinity, Infinity, true, 1],
  shelf: [0.4, 1, 0.7, 1.7, -0.7, 1.1, false, 0.45],
  drawer: [1.0, 2.2, 0, 0.55, -0.6, 0.6, false, 0.5]
};
let limMode = '';
function applyLimits() {
  const m = camGoal || pcState.on || openId ? 'loose' : shelf.on ? 'shelf' : drawerView ? 'drawer' : seat.on ? 'seat' : 'room';
  if (m === limMode && m !== 'shelf') return;
  limMode = m;
  [controls.minDistance, controls.maxDistance, controls.minPolarAngle, controls.maxPolarAngle, controls.minAzimuthAngle, controls.maxAzimuthAngle, controls.enableZoom, controls.rotateSpeed] = LIMITS[m];
}
function sitDown() {
  if (seat.on) { standUp(); return; }
  closePanel(true);
  seat.on = true;
  $('hint').style.opacity = 0; $('stand').hidden = false;
  flyTo(seat.pos, seat.target);
  toast('Seated! Drag to look around, then try clicking things on the desk');
}
function standUp() {
  if (!seat.on) return;
  seat.on = false; $('stand').hidden = true;
  closePanel(true);
  goHome();
}
$('stand').onclick = standUp;
function focusOn(id) {
  const g = items[id]; if (!g) return;
  const wp = new THREE.Vector3(); g.getWorldPosition(wp);
  const mobile = innerWidth <= 700;
  const t = wp.clone().add(new THREE.Vector3(0, id === 'computer' ? 0.42 : id === 'chair' ? 0.4 : 0.1, 0));
  const dist = id === 'computer' ? 2.0 : id === 'chair' ? 1.7 : 0.95;
  const dir = new THREE.Vector3(0.12, 0.5, 1).normalize().multiplyScalar(dist * (mobile ? 1.25 : 1));
  const shift = mobile ? new THREE.Vector3(0, -dist * 0.32, 0) : new THREE.Vector3(dist * 0.3, 0, 0);
  flyTo(t.clone().add(dir).add(shift), t.clone().add(shift));
}

/* ---------- UI: panel / toast ---------- */
const panel = $('panel'), body = $('body');
let openId = null;
function openPanel(id) {
  const P = PANELS[id]; if (!P) return;
  openId = id;
  $('ptitle').textContent = P.title;
  $('pkicker').textContent = P.kicker;
  body.innerHTML = P.html();
  P.after?.();
  body.scrollTop = 0;
  panel.classList.add('open');
  focusOn(id);
  $('hint').style.opacity = 0;
}
function closePanel(stay) {
  if (!openId) return;
  openId = null;
  panel.classList.remove('open');
  if (!stay) goHome();
}
$('close').onclick = closePanel;
addEventListener('keydown', e => {
  if (skState.on) { if (e.key === 'Escape') closeSkill(); else if (e.key === 'ArrowRight') skillGo(1); else if (e.key === 'ArrowLeft') skillGo(-1); return; }
  if (magOn) { if (e.key === 'Escape') closeMag(); else if (e.key === 'ArrowRight') magGo(1); else if (e.key === 'ArrowLeft') magGo(-1); return; }
  if (e.key === 'Escape') { if (pcState.on) exitComputer(); else if (openId) closePanel(); else if (shelf.on) exitShelf(); else standUp(); }
});
document.querySelectorAll('[data-open]').forEach(b => b.onclick = () => { const o = b.dataset.open; if (o === 'computer') { exitShelf(true); return enterComputer(); } exitComputer(true); if (o === 'magazine') { exitShelf(true); return openMag(); } closeMag(); closeSkill(); if (o === 'books') return enterShelf(); exitShelf(true); openPanel(o); });
$('home').onclick = e => { e.preventDefault(); exitComputer(true); closePanel(true); closeSkill(); exitShelf(true); seat.on = false; $('stand').hidden = true; goHome(); };

/* ---------- first-person computer mode ---------- */
const pc = $('pc'), pcList = $('pcList');
const pcState = { on: false, ready: false, loose: false };
$('pcPath').textContent = `~/github/${CONFIG.githubUser} — projects`;
function pcGoal() {
  const g = items.computer, scr = g.userData.screen, sv = g.scale.x;
  g.scale.setScalar(1); g.updateMatrixWorld(true);
  const c = new THREE.Vector3(); scr.getWorldPosition(c);
  const n = new THREE.Vector3(0, 0, 1).applyQuaternion(scr.getWorldQuaternion(new THREE.Quaternion()));
  g.scale.setScalar(sv); g.updateMatrixWorld(true);
  const tf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  const d = Math.max((0.54 / 0.88) / 2 / tf, (0.91 / 0.94) / 2 / (tf * camera.aspect));
  flyTo(c.clone().addScaledVector(n, d), c);
}
function enterComputer() {
  closeSkill();
  if (pcState.on) return;
  closePanel(true);
  pcState.on = true; pcState.ready = false;
  hovered = null; tip.style.opacity = 0; $('hint').style.opacity = 0;
  controls.enabled = false;
  $('pcSub').textContent = `${PROJECTS.length} projects — click a card to open its GitHub repo`;
  pcList.innerHTML = repoHTML(); bindFilters(pcList);
  $('pcScroll').scrollTop = 0;
  pcGoal();
}
function exitComputer(stay) {
  if (!pcState.on) return;
  pcState.on = pcState.ready = false;
  pc.classList.remove('on');
  controls.enabled = true;
  if (!stay) goHome();
}
$('pcExit').onclick = () => exitComputer();
addEventListener('resize', () => { if (pcState.on) pcGoal(); });
const corner = new THREE.Vector3();
function placePC() {
  if (innerWidth <= 700) { pc.classList.add('full'); return; }
  pc.classList.remove('full');
  const scr = items.computer.userData.screen;
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const [x, y] of [[-0.455, -0.27], [0.455, -0.27], [0.455, 0.27], [-0.455, 0.27]]) {
    corner.set(x, y, 0); scr.localToWorld(corner); corner.project(camera);
    const sx = (corner.x + 1) / 2 * innerWidth, sy = (1 - corner.y) / 2 * innerHeight;
    x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy);
  }
  pc.style.left = x0 + 'px'; pc.style.top = y0 + 'px';
  pc.style.width = (x1 - x0) + 'px'; pc.style.height = (y1 - y0) + 'px';
}

let toastT;
function toast(msg) {
  const t = $('toast'); t.textContent = msg; t.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600);
}

const pale = ['#fff2a8', '#ffd3e6', '#c9f7ea', '#d8ecff', '#ffe0c7', '#e6dcff'];
let projCat = 'all';
function repoHTML() {
  const list = PROJECTS.filter(p => projCat === 'all' || p.cat === projCat);
  return '<div class="filters" role="group" aria-label="Filter projects">' + CATS.map(([k, l]) => `<button data-cat="${k}" aria-pressed="${k === projCat}">${l}</button>`).join('') + '</div>' +
    '<div class="repos">' + list.map((r, i) => `<a class="repo" style="--c:${pale[i % pale.length]}" href="${esc(r.url || ghURL + '/' + r.repo)}" target="_blank" rel="noopener">
      ${r.badge ? `<em class="badge">${esc(r.badge)}</em>` : ''}<b>${esc(r.title)}</b><small>${esc(r.repo)}</small>
      <p>${esc(r.sum)}</p>
      <span>${r.lang ? `<span><i style="background:${esc(LANG[r.lang] || '#ccc')}"></i>${esc(r.lang)}</span>` : ''}${(r.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</span></a>`).join('') + '</div>' +
    `<a class="big-link gh" href="${esc(ghURL)}" target="_blank" rel="noopener"><svg viewBox="0 0 16 16" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.34c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.72 1.22 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>github.com/${esc(CONFIG.githubUser)}</a>`;
}
function bindFilters(el) {
  el.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { projCat = b.dataset.cat; el.innerHTML = repoHTML(); bindFilters(el); });
}
const photos = [];

/* ---------- skill books: click a book on the rack, it opens as a thick hardcover ---------- */
const skState = { on: false, idx: 0, t: 0 };
const SKBOOKS = () => [...CONFIG.skills, {
  spine: 'CERTS', name: 'Certificates', hex: '#fff7ee', certs: true,
  intro: `To round out my skills, I have earned ${CONFIG.certs.length} international certificates along the way.`,
  used: ['Microsoft', 'IBM', 'Google', 'Meta', 'NVIDIA', 'AWS'] }];
function fillSkill(i) {
  const k = SKBOOKS()[i], n = SKBOOKS().length, sk = $('skBook');
  sk.style.setProperty('--bc', k.hex);
  $('skFront').innerHTML = `<h2>${esc(k.name)}</h2><small>Vol.${i + 1} · Idea Desk Skill Book</small>`;
  $('skL').innerHTML = `<p class="kick">Skill book ${i + 1} / ${n}</p><h2>${esc(k.name)}</h2>
    <p class="lead">${esc(k.intro)}</p>
    <div class="used"><b>${k.certs ? 'Issued by' : 'Used in these projects'}</b>${k.used.map(u => `<span>${esc(u)}</span>`).join('')}</div><span class="sk-num">${2 * i + 1}</span>`;
  $('skL2').innerHTML = $('skL').innerHTML;
  $('skR').innerHTML = k.certs
    ? `<p class="kick">All certificates</p><div class="sk-certs">${CONFIG.certs.map(c => `<span>${esc(c)}</span>`).join('')}</div>
       <a class="big-link gh" style="margin-top:auto" href="${ghURL}" target="_blank" rel="noopener">See all my work on GitHub →</a><span class="sk-num">${2 * i + 2}</span>`
    : `<p class="kick">What I can do &amp; where I used it</p><ul class="sk-list">${k.items.map(([a, b], j) => `<li><i>${j + 1}</i><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ul><span class="sk-num">${2 * i + 2}</span>`;
  $('skName').textContent = k.name;
}
function openSkill(i) {
  closePanel(true); closeMag(); exitComputer(true);
  const sk = $('sk'), bk = $('skBook');
  clearTimeout(skState.t);
  skState.idx = i; fillSkill(i);
  if (!skState.on) {
    skState.on = true; sk.classList.remove('open'); sk.classList.add('on'); sk.setAttribute('aria-hidden', 'false');
    hovered = null; tip.style.opacity = 0;
    bk.style.transition = 'none'; bk.style.setProperty('--sc', .45); bk.style.setProperty('--shift', -1); bk.style.setProperty('--tilt', '25deg');
    bk.offsetWidth; bk.style.transition = '';
    requestAnimationFrame(() => { bk.style.setProperty('--sc', 1); bk.style.setProperty('--tilt', '0deg'); });
    skState.t = setTimeout(() => { sk.classList.add('open'); bk.style.setProperty('--shift', 0); try { noise(0.5, 1800, 0.1, 0.8, 0, 600); } catch (e) {} }, 650);
  }
}
function skillGo(d) {
  const n = SKBOOKS().length, sk = $('sk'), bk = $('skBook');
  const next = (skState.idx + d + n) % n;
  clearTimeout(skState.t);
  sk.classList.remove('open'); bk.style.setProperty('--shift', -1);
  skState.t = setTimeout(() => { skState.idx = next; fillSkill(next); skState.t = setTimeout(() => { sk.classList.add('open'); bk.style.setProperty('--shift', 0); }, 120); }, 650);
}
function closeSkill() {
  if (!skState.on) return;
  clearTimeout(skState.t);
  skState.on = false; const sk = $('sk');
  sk.classList.remove('open', 'on'); sk.setAttribute('aria-hidden', 'true');
  $('skBook').style.setProperty('--sc', .45);
}
$('skClose').onclick = closeSkill; $('skBg').onclick = closeSkill;
$('skPrev').onclick = () => skillGo(-1); $('skNext').onclick = () => skillGo(1);

/* ---------- magazine: soft pages that curl as they turn ---------- */
const mag = $('mag'), book = $('book'), magScroll = $('magScroll');
const pageEls = [...$('magPages').content.children];
const NS = 10, LEAVES = Math.ceil(pageEls.length / 2);
let magOn = false, magPage = 0, magTimer = 0, ticking = false;
const leaves = [], flips = new Map();
function makeSlice(pg, k, back) {
  const d = document.createElement('div'); d.className = 'slice' + (back ? ' back' : '');
  if (pg) { const c = pg.cloneNode(true); c.style.left = `calc(var(--pw) * ${back ? -(NS - 1 - k) : -k} / ${NS})`; d.append(c); }
  const sh = document.createElement('i'); sh.className = 'shade'; d.append(sh);
  return [d, sh];
}
for (let i = 0; i < LEAVES; i++) {
  const el = document.createElement('div'); el.className = 'leaf';
  const strips = [], shades = [];
  let parent = el;
  for (let k = 0; k < NS; k++) {
    const st = document.createElement('div'); st.className = 'strip';
    const [f, fs] = makeSlice(pageEls[2 * i], k, false), [b, bs] = makeSlice(pageEls[2 * i + 1], k, true);
    st.append(f, b); parent.append(st); parent = st;
    strips.push(st); shades.push([fs, bs]);
  }
  book.append(el);
  leaves.push({ el, strips, shades, a: 0, target: 0 });
}
function renderLeaf(i, a, curl) {
  const L = leaves[i]; L.a = a;
  const per = curl / (NS - 1), s0 = -(a + curl / 2);
  L.strips.forEach((st, k) => {
    st.style.transform = `rotateY(${k ? per : s0}deg)`;
    const cum = (s0 + k * per) * Math.PI / 180, o = curl ? 0.32 * Math.abs(Math.sin(cum)) : 0;
    L.shades[k][0].style.opacity = L.shades[k][1].style.opacity = o;
  });
}
const restZ = i => leaves[i].target ? i + 1 : LEAVES * 2 - i;
function tick(now) {
  for (const [i, f] of flips) {
    const t = Math.min(1, (now - f.t0) / f.dur), e = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
    renderLeaf(i, f.from + (f.to - f.from) * e, Math.sign(f.to - f.from) * Math.sin(Math.PI * t) * 46);
    if (t >= 1) { flips.delete(i); leaves[i].el.style.zIndex = restZ(i); }
  }
  if (flips.size) requestAnimationFrame(tick); else ticking = false;
}
function flipLeaf(i, to, instant) {
  const L = leaves[i]; L.target = to;
  if (instant) { flips.delete(i); renderLeaf(i, to, 0); L.el.style.zIndex = restZ(i); return; }
  L.el.style.zIndex = 100 + (to ? i : LEAVES - i);
  flips.set(i, { from: L.a, to, t0: performance.now(), dur: 950 });
  if (!ticking) { ticking = true; requestAnimationFrame(tick); }
}
leaves.forEach((_, i) => flipLeaf(i, 0, true));
pageEls.forEach(pg => { const m = document.createElement('div'); m.className = 'mpage'; m.append(pg.cloneNode(true)); magScroll.append(m); });
const mobileMag = () => innerWidth <= 700;
const dotCount = () => mobileMag() ? pageEls.length : LEAVES + 1;
function magDots(cur) {
  $('magDots').innerHTML = Array.from({ length: dotCount() }, (_, i) => `<i class="${i === cur ? 'on' : ''}"></i>`).join('');
  $('magPrev').disabled = cur <= 0; $('magNext').disabled = cur >= dotCount() - 1;
}
function sizeBook() { book.style.setProperty('--pw', book.offsetWidth / 2 + 'px'); }
function setMag(n, instant) {
  magPage = Math.max(0, Math.min(LEAVES, n));
  leaves.forEach((L, i) => { const want = i < magPage ? 180 : 0; if (instant || L.target !== want) flipLeaf(i, want, instant); });
  book.style.setProperty('--shift', magPage === 0 ? -1 : magPage === LEAVES ? 1 : 0);
  magDots(magPage);
}
function mobileIdx() { const w = magScroll.firstElementChild?.offsetWidth || 1; return Math.round(magScroll.scrollLeft / (w + innerWidth * 0.04)); }
function magGo(d) {
  if (mobileMag()) { const i = Math.max(0, Math.min(pageEls.length - 1, mobileIdx() + d)); magScroll.children[i].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); return; }
  const before = magPage; setMag(magPage + d);
  if (magPage !== before) noise(0.45, 2600, 0.09, 0.7, 0, 800);
}
book.addEventListener('click', e => {
  if (e.target.closest('a')) return;
  const r = book.getBoundingClientRect();
  magGo(e.clientX > r.left + r.width / 2 ? 1 : -1);
});
magScroll.addEventListener('scroll', () => magDots(mobileIdx()), { passive: true });
function openMag() {
  if (magOn) return;
  closePanel(true); closeSkill();
  magOn = true; mag.classList.add('on'); mag.setAttribute('aria-hidden', 'false');
  items.magazine.visible = false; hovered = null; tip.style.opacity = 0; $('hint').style.opacity = 0;
  clearTimeout(magTimer);
  if (mobileMag()) { magScroll.scrollLeft = 0; magDots(0); return; }
  sizeBook();
  book.style.transition = 'none'; book.style.setProperty('--sc', 0.5); setMag(0, true); book.offsetWidth; book.style.transition = '';
  requestAnimationFrame(() => book.style.setProperty('--sc', 1));
  magTimer = setTimeout(() => { setMag(1); noise(0.45, 2600, 0.09, 0.7, 0, 800); }, 600);
}
function closeMag() {
  if (!magOn) return;
  magOn = false; clearTimeout(magTimer);
  mag.classList.remove('on'); mag.setAttribute('aria-hidden', 'true');
  book.style.setProperty('--sc', 0.5);
  setTimeout(() => { if (!magOn) items.magazine.visible = true; }, 300);
}
$('magClose').onclick = closeMag; $('magBg').onclick = closeMag;
$('magPrev').onclick = () => magGo(-1); $('magNext').onclick = () => magGo(1);
addEventListener('resize', () => { if (!magOn) return; sizeBook(); magDots(mobileMag() ? mobileIdx() : magPage); });
const PANELS = {
  envelope: {
    title: 'Contact Me', kicker: 'My contact details, straight from the envelope',
    html: () => `<div class="letter">
        <p class="hi">Hi, thanks for stopping by!</p>
        <p>Whether it’s an internship, a job opportunity, a project collaboration, or just a chat about data and AI ideas, I’d love to hear from you.</p>
        <ul class="contacts">${CONFIG.contacts.map((x, i) => `<li style="--c:${x.c}">
          <a href="${esc(x.href)}" ${x.href.startsWith('mailto:') ? '' : 'target="_blank" rel="noopener"'}><b>${esc(x.k)}</b><span>${esc(x.v)}</span></a>
          ${x.copy ? `<button data-copy="${i}">Copy</button>` : '<em>↗</em>'}</li>`).join('')}</ul>
        <p class="sign">Heng Yu Liu<small>NTUT · Information &amp; Finance Management</small></p>
      </div>`,
    after: () => body.querySelectorAll('[data-copy]').forEach(b => b.onclick = async () => {
      const v = CONFIG.contacts[b.dataset.copy].v;
      try { await navigator.clipboard.writeText(v); toast('Email copied'); } catch (e) { toast('Please select and copy it manually'); }
    })
  },
  camera: {
    title: 'Polaroids', kicker: 'The desk, snapped from where you stood',
    html: () => photos.length ? '<div class="photos">' + photos.map(p => `<figure><img src="${p.src}" alt="Desk photo"><figcaption>${esc(p.cap)}</figcaption></figure>`).join('') + '</div><p class="note">Change the angle and click the camera again for another shot.</p>' : '<p>No photos yet.</p>'
  }
};

/* ---------- music (headphones): three original songs synthesized live ---------- */
let actx = null, music = false, mTimer = 0, mStep = 0, mNext = 0, mBeat = 0.5, song = 0, mBus = null, mVerb = null, noiseBuf = null, mVol = 0.7;
const hz = n => 440 * 2 ** ((n - 69) / 12);
function note(f, t, d, type, v) { // short one-off tones used by sound effects
  const o = actx.createOscillator(), g = actx.createGain();
  o.type = type; o.frequency.value = f;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g).connect(actx.destination); o.start(t); o.stop(t + d + 0.05);
}
const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const midi = t => { const m = t.match(/^([A-G])(#?)(\d)$/); return 12 * (+m[3] + 1) + NOTE[m[1]] + (m[2] ? 1 : 0); };
// melody: one token per 8th note, "-" holds the previous note, "." is a rest
function parseMel(str) {
  const out = []; let cur = null;
  str.trim().split(/\s+/).forEach(tok => {
    if (tok === '-') { if (cur) cur.len += 2; out.push(null, null); return; }
    if (tok === '.') { cur = null; out.push(null, null); return; }
    cur = { n: midi(tok), len: 2 }; out.push(cur, null);
  });
  return out;
}
const SONGS = [
  { title: 'Sweet & Sour Candy', sub: 'Bright Pop · 112 BPM', color: '#ff4f9a', bpm: 112, swing: 0,
    chords: [[60,64,67],[57,60,64],[53,57,60],[55,59,62],[60,64,67],[57,60,64],[50,53,57],[55,59,62]], roots: [36,33,41,43,36,33,38,43],
    mel: parseMel(`E5 G5 C6 G5 E5 G5 A5 G5  E5 - C5 E5 A5 - G5 E5  F5 A5 C6 A5 F5 A5 C6 D6  B5 - G5 - D5 - . .
                   E5 G5 C6 E6 D6 C6 G5 E5  A5 - G5 E5 C5 E5 G5 A5  F5 - A5 - D6 - C6 A5  G5 - B5 - D6 - - .`),
    lead: 'square', leadVol: 0.05, comp: 'x.....x...x.....', compType: 'triangle', compVol: 0.035, compLen: 0.18,
    kick: 'x...x...x...x...', snare: '....x.......x...', hat: '..x...x...x...x.', bassType: 'triangle', bassPat: 'x.......x.x.....' },
  { title: 'Afternoon Lemon Soda', sub: 'Lo-fi · 80 BPM', color: '#ffe14d', bpm: 80, swing: 0.2, vinyl: true,
    chords: [[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59],[53,57,60,64],[52,55,59,62],[50,53,57,60],[55,59,62,65]], roots: [41,40,38,36,41,40,38,43],
    mel: parseMel(`A5 - - G5 A5 - C6 -  B5 - G5 - - . E5 -  F5 - A5 - C6 - A5 G5  E5 - - - - . . .
                   A5 - C6 - E6 - D6 C6  B5 - - G5 - . E5 G5  A5 - F5 - D5 - F5 A5  G5 - - - B5 - D6 -`),
    lead: 'sine', leadVol: 0.07, comp: 'x.......x..x....', compType: 'epiano', compVol: 0.03, compLen: 1.1,
    kick: 'x......x..x.....', snare: '....x.......x...', hat: 'x.x.x.x.x.x.x.x.', bassType: 'sine', bassPat: 'x......x..x.....' },
  { title: 'Idea Burst', sub: 'Chiptune · 132 BPM', color: '#3fd9b8', bpm: 132, swing: 0, arp: true,
    chords: [[57,60,64],[53,57,60],[60,64,67],[55,59,62],[57,60,64],[53,57,60],[55,59,62],[55,59,62]], roots: [45,41,48,43,45,41,43,43],
    mel: parseMel(`A5 . C6 . E6 . C6 A5  A5 . C6 . F6 - E6 C6  G5 . C6 . E6 . G6 E6  D6 - B5 - G5 - D6 -
                   E6 . E6 . D6 C6 B5 A5  C6 - A5 - F5 - A5 C6  B5 . D6 . G6 - F6 D6  E6 - - - D6 - B5 -`),
    lead: 'square', leadVol: 0.045, kick: 'x...x...x...x.x.', snare: '....x.......x...', hat: 'xxxxxxxxxxxxxxxx', bassType: 'square', bassPat: 'x.x.x.x.x.x.x.x.' },
];
function audioSetup() {
  actx ||= new (window.AudioContext || window.webkitAudioContext)();
  if (mBus) return;
  const comp = actx.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 3; comp.connect(actx.destination);
  mBus = actx.createGain(); mBus.gain.value = mVol; mBus.connect(comp);
  // small room reverb built from decaying noise
  mVerb = actx.createConvolver();
  const len = actx.sampleRate * 1.6, ir = actx.createBuffer(2, len, actx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3; }
  mVerb.buffer = ir; const vg = actx.createGain(); vg.gain.value = 0.22; mVerb.connect(vg).connect(mBus);
  noiseBuf = actx.createBuffer(1, actx.sampleRate, actx.sampleRate);
  const nd = noiseBuf.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
}
function voice(f, t, d, type, v, opt = {}) {
  const g = actx.createGain(), oscs = [];
  const mk = (tp, fr, det = 0) => { const o = actx.createOscillator(); o.type = tp; o.frequency.value = fr; o.detune.value = det; oscs.push(o); return o; };
  let src;
  if (type === 'epiano') { src = actx.createGain(); mk('sine', f).connect(src); const o2 = mk('sine', f * 2, 3), g2 = actx.createGain(); g2.gain.value = 0.25; o2.connect(g2).connect(src); }
  else { src = mk(type, f, opt.det || 0); }
  let out = src;
  if (opt.lp) { const lp = actx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = opt.lp; src.connect(lp); out = lp; }
  if (opt.vib) { const l = actx.createOscillator(), lg = actx.createGain(); l.frequency.value = 5.5; lg.gain.value = 6; l.connect(lg); oscs.forEach(o => lg.connect(o.detune)); l.start(t + 0.12); l.stop(t + d + 0.1); }
  const a = opt.a || 0.008;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a);
  g.gain.setTargetAtTime(v * (opt.sus ?? 0.6), t + a, d * 0.3); g.gain.setTargetAtTime(0, t + d, 0.05);
  out.connect(g); g.connect(mBus); if (opt.verb) { const s2 = actx.createGain(); s2.gain.value = opt.verb; g.connect(s2).connect(mVerb); }
  oscs.forEach(o => { o.start(t); o.stop(t + d + 0.4); });
}
function drum(kind, t, v = 1) {
  if (kind === 'kick') {
    const o = actx.createOscillator(), g = actx.createGain();
    o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
    g.gain.setValueAtTime(0.5 * v, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
    o.connect(g).connect(mBus); o.start(t); o.stop(t + 0.32); return;
  }
  const n = actx.createBufferSource(), f = actx.createBiquadFilter(), g = actx.createGain();
  n.buffer = noiseBuf; n.playbackRate.value = 0.8 + Math.random() * 0.4;
  if (kind === 'snare') { f.type = 'bandpass'; f.frequency.value = 1800; f.Q.value = 0.8; g.gain.setValueAtTime(0.22 * v, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.16); }
  else if (kind === 'hat') { f.type = 'highpass'; f.frequency.value = 7000; g.gain.setValueAtTime(0.06 * v, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.04); }
  else { f.type = 'bandpass'; f.frequency.value = 3000; f.Q.value = 2; g.gain.setValueAtTime(0.02 * v, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.02); } // vinyl crackle
  n.connect(f).connect(g).connect(mBus); if (kind === 'snare') { const s2 = actx.createGain(); s2.gain.value = 0.3; g.connect(s2).connect(mVerb); }
  n.start(t, Math.random() * 0.5); n.stop(t + 0.2);
}
function sched() {
  const S = SONGS[song], sd = 60 / S.bpm / 4; mBeat = sd * 4;
  while (mNext < actx.currentTime + 0.2) {
    const st = mStep % 128, bar = st >> 4, s16 = st % 16;
    const t = mNext + (s16 % 2 ? S.swing * sd : 0);
    const m = S.mel[st]; if (m) voice(hz(m.n), t, m.len * sd * 0.92, S.lead, S.leadVol, { vib: S.lead === 'sine' || m.len > 2, lp: S.lead === 'square' ? 3200 : 0, verb: 0.35, sus: 0.7 });
    if (S.comp && S.comp[s16] === 'x') S.chords[bar].forEach(n => voice(hz(n), t, S.compLen, S.compType, S.compVol, { a: S.compType === 'epiano' ? 0.01 : 0.005, sus: 0.4, verb: 0.4 }));
    if (S.arp) { const c = S.chords[bar]; voice(hz(c[s16 % c.length] + 12), t, sd * 0.8, 'square', 0.018, { lp: 2500, sus: 0.3 }); }
    if (S.bassPat[s16] === 'x') voice(hz(S.roots[bar]), t, sd * (S.bassType === 'sine' ? 5 : 1.6), S.bassType, S.bassType === 'square' ? 0.05 : 0.16, { lp: 600, sus: 0.8 });
    if (S.kick[s16] === 'x') drum('kick', t);
    if (S.snare[s16] === 'x') drum('snare', t, S.vinyl ? 0.6 : 1);
    if (S.hat[s16] === 'x') drum('hat', t, S.vinyl ? 0.7 : s16 % 4 === 2 ? 1 : 0.6);
    if (S.vinyl && Math.random() < 0.35) drum('vinyl', t + Math.random() * sd);
    mNext += sd; mStep++;
  }
}
function renderPlayer() {
  const S = SONGS[song];
  $('mpTitle').textContent = S.title; $('mpSub').textContent = `${song + 1}/${SONGS.length} · ${S.sub}`;
  $('mp').style.setProperty('--mc', S.color); $('mp').classList.toggle('playing', music);
  $('mpPlay').textContent = music ? '❚❚' : '▶'; $('mpPlay').setAttribute('aria-label', music ? 'Pause' : 'Play');
}
async function playMusic(on) {
  try {
    audioSetup(); await actx.resume();
    music = on; clearInterval(mTimer);
    if (music) { mNext = actx.currentTime + 0.08; mStep = 0; sched(); mTimer = setInterval(sched, 50); }
    $('mp').hidden = false; renderPlayer();
  } catch (e) { toast('This browser can’t play sound'); }
}
function toggleMusic() { playMusic(!music).then(() => { if (music) toast(`♪ Now playing: ${SONGS[song].title}`); }); }
function changeSong(d) { song = (song + d + SONGS.length) % SONGS.length; if (music) { mNext = actx.currentTime + 0.08; mStep = 0; } renderPlayer(); }
$('mpPlay').onclick = () => playMusic(!music);
$('mpPrev').onclick = () => changeSong(-1);
$('mpNext').onclick = () => changeSong(1);
$('mpVol').oninput = e => { mVol = +e.target.value; if (mBus) mBus.gain.setTargetAtTime(mVol, actx.currentTime, 0.05); };
$('mpClose').onclick = () => { playMusic(false); $('mp').hidden = true; };

/* ---------- labels (glasses) ---------- */
let labelsOn = false;
const labelBox = $('labels');
const labelEls = itemList.map(g => { const s = document.createElement('span'); s.textContent = g.userData.label; return s; });
function toggleLabels() { labelsOn = !labelsOn; labelBox.replaceChildren(...(labelsOn ? labelEls : [])); toast(labelsOn ? 'Glasses on — now everything is labelled' : 'Glasses off'); }

/* ---------- item actions ---------- */
let ideaIdx = Math.floor(Math.random() * CONFIG.ideas.length);
const nextIdea = () => CONFIG.ideas[ideaIdx++ % CONFIG.ideas.length];
function takePhoto() {
  const f = $('flash'); f.style.transition = 'none'; f.style.opacity = 1;
  requestAnimationFrame(() => { f.style.transition = ''; f.style.opacity = 0; });
  renderer.render(scene, camera);
  const src = canvas.toDataURL('image/jpeg', 0.82);
  const d = new Date();
  photos.unshift({ src, cap: `The desk at ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}` });
  photos.length = Math.min(photos.length, 6);
  openPanel('camera');
}
function ensureAudio() { actx ||= new (window.AudioContext || window.webkitAudioContext)(); actx.resume(); return actx; }
function noise(dur, freq, vol, q = 1, delay = 0, sweep = 0) {
  try {
    const a = ensureAudio(), n = Math.floor(a.sampleRate * dur), buf = a.createBuffer(1, n, a.sampleRate), ch = buf.getChannelData(0);
    for (let i = 0; i < n; i++) ch[i] = Math.random() * 2 - 1;
    const src = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(), t0 = a.currentTime + delay;
    src.buffer = buf; f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(freq, t0);
    if (sweep) f.frequency.exponentialRampToValueAtTime(sweep, t0 + dur);
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + 0.04); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f).connect(g).connect(a.destination); src.start(t0);
  } catch (e) {}
}
function plip(delay) { try { const a = ensureAudio(), o = a.createOscillator(), g = a.createGain(), t0 = a.currentTime + delay; o.frequency.setValueAtTime(900 + Math.random() * 700, t0); o.frequency.exponentialRampToValueAtTime(300, t0 + 0.08); g.gain.setValueAtTime(0.06, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.1); o.connect(g).connect(a.destination); o.start(t0); o.stop(t0 + 0.12); } catch (e) {} }
function drinkCoffee() {
  if (coffee.t >= 0) return;
  if (coffee.level < 0.035) { coffee.target = 0.1; noise(1.1, 600, 0.12, 0.8); toast('Refilled with a fresh hot coffee'); return; }
  coffee.t = 0; coffee.sipped = false;
}
function knockBottle() {
  if (spill.t >= 0) return;
  spill.t = 0; spill.acc = 0;
  spill.pour = water.userData.level > 0.2;
  if (spill.pour) {
    water.userData.target = 0.1;
    noise(1.3, 1400, 0.3, 0.6, 0.1, 500);
    for (let i = 0; i < 9; i++) plip(0.45 + i * 0.13 + Math.random() * 0.08);
    toast('Oops! Knocked the bottle — water everywhere…');
  } else toast('The bottle wobbled — luckily it was almost empty');
}
const ACTIONS = {
  computer: enterComputer,
  magazine: openMag,
  books: enterShelf,
  envelope: () => openPanel('envelope'),
  camera: takePhoto,
  headphones: toggleMusic,
  glasses: toggleLabels,
  mouse: () => { screenState.hue++; toast('Click! The screen changed color'); },
  bottle: knockBottle,
  clock: () => { const d = new Date(); toast(`It’s ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')} — a perfect time to make something`); },
  coffee: drinkCoffee,
  bulb: () => toast('Ding! ' + nextIdea()),
  fan: () => { fan.speed = (fan.speed + 1) % 4; toast(fan.speed ? `Fan speed ${fan.speed} — ideas are flying everywhere` : 'Fan off'); },
  chair: sitDown,
  drawer1: () => toggleDrawer(0),
  drawer2: () => toggleDrawer(1),
  duck: squeezeDuck
};

/* ---------- picking ---------- */
const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
let hovered = null, downAt = null, pickedBook = 0, hoverBook = 0;
const tip = $('tip');
function pick(e) {
  const r = canvas.getBoundingClientRect();
  ptr.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
  ray.setFromCamera(ptr, camera);
  const hit = ray.intersectObjects(itemList, true)[0];
  let o = hit?.object;
  pickedBook = o?.userData.book || 0;
  while (o && !o.userData.id) o = o.parent;
  return o || null;
}
canvas.addEventListener('pointermove', e => {
  if (e.pointerType === 'touch' || pcState.on) return;
  hovered = pick(e);
  hoverBook = shelf.on && hovered?.userData.id === 'books' ? pickedBook : 0;
  canvas.style.cursor = hovered ? 'pointer' : 'grab';
  if (hovered) {
    const bk = hoverBook && shelfBooks[hoverBook - 1];
    tip.innerHTML = bk ? `${esc(bk.userData.title)}<small>Click to open this book</small>`
      : hovered.userData.id === 'books' ? (shelf.on ? 'Skill Shelf<small>Click a book to open it</small>' : 'Skill Shelf<small>Click for a closer look</small>')
      : `${esc(hovered.userData.label)}<small>${esc(hovered.userData.sub)}</small>`;
    tip.style.left = e.clientX + 'px'; tip.style.top = e.clientY + 'px'; tip.style.opacity = 1;
  } else tip.style.opacity = 0;
});
canvas.addEventListener('pointerleave', () => { hovered = null; hoverBook = 0; tip.style.opacity = 0; });
canvas.addEventListener('pointerdown', e => { downAt = [e.clientX, e.clientY]; });
canvas.addEventListener('pointerup', e => {
  if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 6) return;
  if (pcState.on) { exitComputer(); return; }
  const g = pick(e);
  if (!g) { if (openId) closePanel(); else if (shelf.on) exitShelf(); else if (drawerView) { closeDrawers(); goHome(); } return; }
  if (g.userData.id === 'books') { if (!shelf.on) enterShelf(); else if (pickedBook) openSkill(pickedBook - 1); $('hint').style.opacity = 0; return; }
  if (shelf.on) exitShelf(true);
  if (drawerView && !g.userData.fixed) closeDrawers();
  g.userData.anim = 1;
  ACTIONS[g.userData.id]?.();
  $('hint').style.opacity = 0;
});

/* ---------- loop ---------- */
const clock = new THREE.Clock();
const clamp = x => Math.min(1, Math.max(0, x)), ease = x => x * x * (3 - 2 * x);
let lastScreen = 0, first = true;
const tmp = new THREE.Vector3();
function loop() {
  const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;

  if (t - lastScreen > 0.1) { screen.redraw(t); lastScreen = t; }
  shelfBooks.forEach((bk, i) => {
    const want = skState.on && skState.idx === i ? 0.09 : hoverBook === i + 1 ? 0.025 : 0;
    bk.userData.lift += (want - bk.userData.lift) * Math.min(1, dt * 10);
    bk.position.y = bk.userData.base + bk.userData.lift;
  });

  const now = new Date(), sec = now.getSeconds() + now.getMilliseconds() / 1000, min = now.getMinutes() + sec / 60, hr = (now.getHours() % 12) + min / 60;
  const spinBoost = items.clock.userData.anim > 0 ? items.clock.userData.anim * 30 : 0;
  hands.s.rotation.z = -sec / 60 * Math.PI * 2 - spinBoost;
  hands.m.rotation.z = -min / 60 * Math.PI * 2 - spinBoost * 0.3;
  hands.h.rotation.z = -hr / 12 * Math.PI * 2;

  fan.blades.rotation.z -= fan.speed * 9 * dt;
  fan.head.rotation.y = Math.sin(t * 0.6) * 0.5 * (fan.speed ? 1 : 0.2);

  // ---- coffee sip
  if (coffee.t >= 0) {
    coffee.t += dt;
    const p = coffee.t / 2.6, g = items.coffee;
    const w = ease(clamp(p / 0.3)) * (1 - ease(clamp((p - 0.74) / 0.26)));
    const tilt = ease(clamp((p - 0.3) / 0.16)) * (1 - ease(clamp((p - 0.62) / 0.14))) * 1.05;
    camera.getWorldDirection(tmpV);
    tmpU.set(0, 1, 0).applyQuaternion(camera.quaternion);
    const goal = tmp.copy(camera.position).addScaledVector(tmpV, 0.62).addScaledVector(tmpU, -0.11);
    g.worldToLocal(goal);
    coffee.mug.position.set(0, 0, 0).lerp(goal, w);
    const toCam = g.worldToLocal(tmpV.copy(camera.position)).sub(coffee.mug.position);
    coffee.mug.rotation.set(tilt, Math.atan2(toCam.x, toCam.z) * w, 0);
    coffee.w = w;
    if (!coffee.sipped && p > 0.44) {
      coffee.sipped = true;
      coffee.target = Math.max(0.03, coffee.level - 0.024);
      noise(0.55, 700, 0.22, 2.5, 0, 1800);
      try { note(170, ensureAudio().currentTime + 0.6, 0.18, 'sine', 0.25); } catch (e) {}
    }
    if (p >= 1) {
      coffee.t = -1; coffee.w = 0;
      coffee.mug.position.set(0, 0, 0); coffee.mug.rotation.set(0, 0, 0);
      toast(coffee.target < 0.035 ? 'All gone! Click again for a refill' : 'Ahh, delicious — brain rebooted');
    }
  }
  coffee.level += (coffee.target - coffee.level) * Math.min(1, dt * 2.5);
  coffee.liquid.position.y = coffee.foam.position.y = coffee.level;
  coffee.liquid.rotation.x = -Math.PI / 2 - coffee.mug.rotation.x * 0.85;
  coffee.liquid.scale.setScalar((0.045 + 0.005 * (coffee.level - 0.012) / 0.1) / 0.047);
  coffee.liquid.visible = coffee.level > 0.027;
  coffee.foam.visible = coffee.level > 0.06;

  const hot = coffee.level > 0.035 ? 1 - coffee.w : 0;
  steam.forEach(p => {
    const k = (t * 0.35 + p.userData.off) % 1;
    p.position.set(Math.sin(k * 8 + p.userData.off * 6) * 0.018, 0.12 + k * 0.22, Math.cos(k * 6) * 0.01);
    p.scale.setScalar(0.6 + k * 1.4); p.material.opacity = 0.55 * (1 - k) * hot;
  });

  // ---- bottle knock + spill
  if (spill.t >= 0) {
    spill.t += dt;
    const s = spill.t, ang = 0.8 * Math.exp(-2.1 * s) * Math.sin(5.2 * s);
    spill.body.rotation.set(ang * 0.9, 0, ang * 0.35);
    spill.body.position.y = 0.046 * Math.abs(Math.sin(ang));
    if (spill.pour) {
      const cj = clamp((s - 0.04) / 0.6);
      spill.cap.position.y = 0.262 + Math.sin(cj * Math.PI) * 0.13;
      spill.cap.rotation.x = cj * Math.PI * 2;
      if (s > 0.08 && s < 1.0 && ang > 0.1) {
        spill.acc += dt * 260;
        spill.body.getWorldQuaternion(tmpQ);
        while (spill.acc >= 1) {
          spill.acc--;
          spill.mouth.getWorldPosition(tmp);
          tmpU.set(0, 1, 0).applyQuaternion(tmpQ).multiplyScalar(1.1);
          tmpU.add(tmpV.set(-0.35, 0, 0.95).multiplyScalar(0.6 + Math.random() * 0.7));
          tmpU.x += (Math.random() - 0.5) * 0.45; tmpU.z += (Math.random() - 0.5) * 0.4; tmpU.y += Math.random() * 0.4;
          spawnDrop(tmp, tmpU);
        }
      }
    }
    if (s > 3.2) { spill.t = -1; spill.body.rotation.set(0, 0, 0); spill.body.position.y = 0; spill.cap.position.y = 0.262; spill.cap.rotation.x = 0; }
  }
  // drips running off the front edge of the desk
  if (t - spill.deskT < 4) {
    spill.dripAcc += dt * 16;
    while (spill.dripAcc >= 1) {
      spill.dripAcc--;
      spawnDrop(tmp.set(spill.edgeX + (Math.random() - 0.5) * 0.12, TOP - 0.01, 0.685), tmpU.set(0, -0.15, 0.12 + Math.random() * 0.1));
    }
  }
  let di = 0;
  for (const d of spill.drops) {
    if (d.alive) {
      d.prevY = d.p.y;
      d.v.y -= 9.8 * dt;
      d.p.addScaledVector(d.v, dt);
      if (d.prevY > TOP && d.p.y <= TOP + 0.004 && Math.abs(d.p.x) < 1.35 && Math.abs(d.p.z) < 0.675) {
        d.alive = false; wet(d.p.x, TOP + 0.0035, d.p.z, 0.0016, t);
        spill.deskT = t; spill.edgeX = Math.max(-1.3, Math.min(1.3, d.p.x));
      } else if (d.p.y <= 0.012) { d.alive = false; wet(d.p.x, 0.011, d.p.z, 0.0022, t); }
    }
    tmp.copy(d.p); tmpV.setScalar(d.alive ? 1 : 0);
    dropMesh.setMatrixAt(di++, dropMat.compose(tmp, tmpQ.identity(), tmpV));
  }
  dropMesh.instanceMatrix.needsUpdate = true;
  for (let i = spill.puddles.length - 1; i >= 0; i--) {
    const pd = spill.puddles[i], u = pd.userData;
    if (pd.position.y > 0.3 && t - spill.lastWet < 5 && pd.position.z < 0.6) pd.position.z += dt * 0.02;
    if (t - spill.lastWet > 10) u.life -= dt / 25;
    if (u.life <= 0) { scene.remove(pd); pd.material.dispose(); spill.puddles.splice(i, 1); continue; }
    u.cur += (Math.min(u.max, Math.sqrt(u.area)) - u.cur) * Math.min(1, dt * 4);
    const sc = u.cur * (0.6 + 0.4 * u.life);
    pd.scale.set(sc, 1, sc);
    pd.material.opacity = 0.72 * Math.min(1, u.life * 1.5);
  }

  const wind = 1 + fan.speed * 0.9;
  floaters.forEach(f => {
    const u = f.userData;
    f.rotation.x += dt * u.sp * wind * 0.6; f.rotation.y += dt * u.sp * wind;
    f.position.y = u.y + Math.sin(t * u.sp * 1.5 + u.ph) * 0.06;
  });

  water.userData.level += (water.userData.target - water.userData.level) * Math.min(1, dt * 3);
  if (Math.abs(water.userData.target - water.userData.level) < 0.01 && water.userData.target < 0.8) water.userData.target = Math.min(0.8, water.userData.target + dt * 0.03);
  const lv = water.userData.level; water.scale.y = lv; water.position.y = 0.005 + 0.22 * lv / 2;

  bulb.userData.glow.intensity = 0.6 + Math.sin(t * 3) * 0.25;

  // ---- rubber duck: lifted toward the camera, squeezed twice, put back
  { const u = duckObj.userData;
    if (u.t >= 0) {
      u.t += dt;
      const p = u.t / DUCK_T, d = duckObj;
      const w = ease(clamp(p / 0.22)) * (1 - ease(clamp((p - 0.78) / 0.22)));
      camera.getWorldDirection(tmpV); tmpU.set(0, 1, 0).applyQuaternion(camera.quaternion);
      const goal = tmp.copy(camera.position).addScaledVector(tmpV, 0.42).addScaledVector(tmpU, -0.05);
      d.parent.worldToLocal(goal);
      d.position.copy(u.base).lerp(goal, w);
      const toCam = d.parent.worldToLocal(tmpV.copy(camera.position)).sub(d.position);
      const yaw = Math.atan2(toCam.x, toCam.z), pitch = Math.atan2(toCam.y, Math.hypot(toCam.x, toCam.z));
      d.rotation.y = u.rot + (yaw - u.rot) * w; d.rotation.x = -pitch * 0.85 * w;
      const bump = c => Math.sin(Math.PI * clamp((p - c) / 0.13));
      const sq = bump(0.31) + bump(0.51);
      d.scale.set(1 + 0.22 * sq, 1 - 0.34 * sq, 1 + 0.22 * sq);
      if (p >= 1) { u.t = -1; d.position.copy(u.base); d.rotation.set(0, u.rot, 0); d.scale.setScalar(1); }
    }
  }

  // chair rolls up to the desk when seated
  seat.k += ((seat.on ? 1 : 0) - seat.k) * Math.min(1, dt * 2.5);
  { const ck = ease(clamp(seat.k)), ch = items.chair; ch.position.x = 0.72 * (1 - ck); ch.position.z = 0.9 + 0.3 * ck;
    const fv = baseFov + 14 * ck; if (Math.abs(camera.fov - fv) > 0.01) { camera.fov = fv; camera.updateProjectionMatrix(); } ch.rotation.y = -0.5 * (1 - ck); }

  itemList.forEach(g => {
    const u = g.userData;
    u.hover += ((hovered === g ? 1 : 0) - u.hover) * Math.min(1, dt * 12);
    u.anim = Math.max(0, u.anim - dt * 1.6);
    if (u.fixed) { // drawers slide instead of bouncing
      u.k += ((u.open ? 1 : 0) - u.k) * Math.min(1, dt * 6);
      g.position.z = ease(clamp(u.k)) * 0.5;
      u.front.material.emissive.setHex(0xff4f9a); u.front.material.emissiveIntensity = u.hover * 0.35;
      return;
    }
    let s = 1 + u.hover * 0.07, y = u.baseY + u.hover * 0.02;
    if (u.id === 'bulb') y += Math.sin(t * 1.6) * 0.03;
    if (u.id === 'headphones' && music) { const b = Math.abs(Math.sin(t * Math.PI / mBeat)); y += b * 0.025; s *= 1 + b * 0.04; }
    if (u.anim > 0 && !u.custom) {
      const a = u.anim;
      if (u.id === 'chair') { g.rotation.y = -0.5 + (1 - a) ** 0.5 * Math.PI * 2; }
      else { s *= 1 + Math.sin(a * Math.PI) * 0.12; y += Math.sin(a * Math.PI) * 0.05; }
    }
    g.scale.setScalar(s); g.position.y = y;
  });

  if (camGoal) {
    const k = 1 - Math.exp(-dt * 3.2);
    camera.position.lerp(camGoal.pos, k);
    controls.target.lerp(camGoal.target, k);
    if (camera.position.distanceTo(camGoal.pos) < 0.005) camGoal = null;
  }
  applyLimits();
  controls.update();
  if (pcState.on) {
    if (!pcState.ready && !camGoal) { pcState.ready = true; pc.classList.add('on'); }
    if (pcState.ready) placePC();
  }

  if (labelsOn) {
    itemList.forEach((g, i) => {
      g.getWorldPosition(tmp); tmp.y += g.userData.id === 'computer' ? 0.98 : g.userData.id === 'chair' ? 1.0 : 0.3;
      tmp.project(camera);
      const el = labelEls[i];
      el.style.left = (tmp.x + 1) / 2 * innerWidth + 'px';
      el.style.top = (1 - tmp.y) / 2 * innerHeight + 'px';
      el.style.display = tmp.z < 1 ? '' : 'none';
    });
  }

  renderer.render(scene, camera);
  if (first) { first = false; const l = $('loader'); l.style.opacity = 0; setTimeout(() => l.remove(), 700); goHome(); }
  requestAnimationFrame(loop);
}
document.fonts?.ready.then(() => { cover.redraw(); noteTexs.forEach(n => n.redraw()); });
loop();
