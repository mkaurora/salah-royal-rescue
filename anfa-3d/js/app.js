// Domaine d'Anfa · walkable 3D model (three.js, no build step)
// Plan frame: origin SW plot corner, X east, Y north, Z up (metres). three.js: (x, z, -y).
import * as THREE from '../vendor/three.module.min.js';
import MODEL from '../data/model.js';

const LEVELS = ['B', 'G', '1', 'R'];
const FLOOR_NAMES = { B: 'Basement', G: 'Ground floor', '1': 'First floor' };
const EYE = 1.6, RADIUS = 0.22, STEP = 0.42;
const isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0 && matchMedia('(pointer: coarse)').matches);
if (isTouch) document.body.classList.add('touch');

const $ = (id) => document.getElementById(id);
function showError(msg) { const e = $('err'); e.textContent = msg; e.classList.remove('hidden'); }

// ---------------------------------------------------------------- renderer / scene
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
$('app').appendChild(renderer.domElement);
renderer.domElement.style.touchAction = 'none';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xcfdfec);
scene.fog = new THREE.Fog(0xcfdfec, 60, 220);

scene.add(new THREE.HemisphereLight(0xf4f7ff, 0xd8ccb8, 1.6));
const sun = new THREE.DirectionalLight(0xfff1dd, 1.6);
sun.position.set(-30, 50, 25);
scene.add(sun);
const fill = new THREE.DirectionalLight(0xdfe8ff, 0.45);
fill.position.set(25, 20, -30);
scene.add(fill);

// simple procedural environment for the metals (no external files)
function makeEnv() {
  const s = new THREE.Scene();
  const g = new THREE.SphereGeometry(50, 32, 16);
  const cols = [], p = g.attributes.position;
  const top = new THREE.Color(0xf6f8ff), mid = new THREE.Color(0xd9cbb5), bot = new THREE.Color(0x4a4036);
  for (let i = 0; i < p.count; i++) {
    const t = p.getY(i) / 50; const c = t > 0 ? mid.clone().lerp(top, t) : mid.clone().lerp(bot, -t);
    cols.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  s.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(30, 12), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  panel.position.set(0, 25, -35); panel.lookAt(0, 0, 0); s.add(panel);
  const panel2 = panel.clone(); panel2.position.set(35, 12, 10); panel2.lookAt(0, 0, 0); s.add(panel2);
  const pm = new THREE.PMREMGenerator(renderer);
  const rt = pm.fromScene(s, 0.04);
  pm.dispose();
  return rt.texture;
}
const envMap = makeEnv();

// brushed-metal streak texture (procedural)
function brushedTexture() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = '#d8d8d8'; x.fillRect(0, 0, 64, 256);
  for (let i = 0; i < 260; i++) {
    const v = 170 + Math.floor(Math.random() * 85);
    x.fillStyle = `rgba(${v},${v},${v},0.55)`;
    x.fillRect(Math.random() * 64, 0, 0.6 + Math.random() * 1.2, 256);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.repeat.set(2, 1);
  return t;
}
const brushed = brushedTexture();

const L = (c, o = {}) => new THREE.MeshLambertMaterial({ color: c, ...o });
const S = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, envMap, ...o });
const MATS = {
  wall: L(0xeee9e1), wall_ext: L(0xf2eee6), stone_wall: L(0xdccfb9), stone_ext: L(0xd2c7b4), coping: L(0xe9e3d7),
  floor: L(0xdccaa9), paving: L(0xcdc6b8), ceiling: L(0xf6f4f0, { emissive: 0x6d6a64 }), wood: L(0xa9774b), wood_dark: L(0x6e4b33), deck: L(0x9e7b58),
  dark: L(0x2b2b2d), frame: L(0x3b3b3d), cabinet: L(0x3f3a35), stone_dark: L(0x4d4945), fabric: L(0xbdb19f), fabric2: L(0x9d7e5f),
  rug: L(0xcbbda6), white: L(0xf3f3f0), lawn: L(0x7ea45a), soil: L(0x6b5440), gravel: L(0xc0b8a8), asphalt: L(0x606265),
  drive: L(0xbab2a4), epoxy: L(0xa0a6ab), pool_tile: L(0x86cfdc), led: L(0xfff0cf, { emissive: 0xffd9a0, emissiveIntensity: 0.6 }),
  steel: S(0xc4c8cc, { metalness: 0.7, roughness: 0.35 }), steel_dark: S(0x585d63, { metalness: 0.65, roughness: 0.42 }),
  bronze_trim: S(0xa8743f, { metalness: 0.85, roughness: 0.35 }),
  // Location 2 lift: solid, opaque, brushed bronze. No transparency anywhere on the lift.
  bronze: S(0x9c7148, { metalness: 0.9, roughness: 0.34, map: brushed, roughnessMap: brushed, envMapIntensity: 1.3 }),
  bronze_door: S(0xb38554, { metalness: 0.92, roughness: 0.26, map: brushed, envMapIntensity: 1.3 }),
  bronze_dark: S(0x6e4626, { metalness: 0.85, roughness: 0.38 }),
  glass: new THREE.MeshLambertMaterial({ color: 0xa9d2ee, transparent: true, opacity: 0.28, depthWrite: false, side: THREE.DoubleSide }),
  water: new THREE.MeshLambertMaterial({ color: 0x3f9fd0, transparent: true, opacity: 0.78, depthWrite: false }),
};

// ---------------------------------------------------------------- geometry
function boxGeometryInto(arr, b) {
  const [x0, x1, y0, y1, z0, z1] = b;
  // three coords: X=x, Y=z, Z=-y
  const X0 = x0, X1 = x1, Y0 = z0, Y1 = z1, Z0 = -y1, Z1 = -y0;
  const faces = [
    [[X1, Y0, Z0], [X1, Y1, Z0], [X1, Y1, Z1], [X1, Y0, Z1], [1, 0, 0], Z1 - Z0, Y1 - Y0],
    [[X0, Y0, Z1], [X0, Y1, Z1], [X0, Y1, Z0], [X0, Y0, Z0], [-1, 0, 0], Z1 - Z0, Y1 - Y0],
    [[X0, Y1, Z0], [X0, Y1, Z1], [X1, Y1, Z1], [X1, Y1, Z0], [0, 1, 0], X1 - X0, Z1 - Z0],
    [[X0, Y0, Z1], [X0, Y0, Z0], [X1, Y0, Z0], [X1, Y0, Z1], [0, -1, 0], X1 - X0, Z1 - Z0],
    [[X0, Y0, Z1], [X1, Y0, Z1], [X1, Y1, Z1], [X0, Y1, Z1], [0, 0, 1], X1 - X0, Y1 - Y0],
    [[X1, Y0, Z0], [X0, Y0, Z0], [X0, Y1, Z0], [X1, Y1, Z0], [0, 0, -1], X1 - X0, Y1 - Y0],
  ];
  for (const [a, b2, c, d, n, w, h] of faces) {
    const uv = [[0, 0], [0, h], [w, h], [w, 0]];
    for (const i of [0, 1, 2, 0, 2, 3]) {
      const v = [a, b2, c, d][i];
      arr.p.push(v[0], v[1], v[2]); arr.n.push(n[0], n[1], n[2]); arr.u.push(uv[i][0], uv[i][1]);
    }
  }
}
function buildMesh(arr, mat) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(arr.p, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(arr.n, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(arr.u, 2));
  g.computeBoundingSphere();
  const m = new THREE.Mesh(g, mat);
  if (mat.transparent) m.renderOrder = 2;
  return m;
}

// groups: level -> { main, ceil }
const groups = {};
for (const lv of LEVELS) {
  groups[lv] = { main: new THREE.Group(), ceil: new THREE.Group(), labels: new THREE.Group() };
  scene.add(groups[lv].main, groups[lv].ceil, groups[lv].labels);
}
const buckets = {};
for (const bx of MODEL.boxes) {
  if (bx.m === 'none' || !MATS[bx.m]) continue;
  const key = bx.lv + '|' + bx.k + '|' + bx.m;
  (buckets[key] ||= { p: [], n: [], u: [], lv: bx.lv, k: bx.k, m: bx.m });
  boxGeometryInto(buckets[key], bx.b);
}
for (const k in buckets) {
  const B = buckets[k];
  const mesh = buildMesh(B, MATS[B.m]);
  mesh.name = k;
  (B.k ? groups[B.lv].ceil : groups[B.lv].main).add(mesh);
}
// sloped stair balustrade glass
for (const q of MODEL.quads) {
  const g = new THREE.BufferGeometry();
  const v = q.p.map(([x, y, z]) => [x, z, -y]);
  const pos = [...v[0], ...v[1], ...v[2], ...v[0], ...v[2], ...v[3]];
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, MATS[q.m]); m.renderOrder = 2;
  groups[q.lv].main.add(m);
}
// outer ground (around the plot) and a few simple trees for context
{
  const ground = new THREE.MeshLambertMaterial({ color: 0xd9d2c3 });
  const parts = [[-120, -4, -120, 150], [38.1, 160, -120, 150], [-4, 38.1, -120, -0.05], [-4, 38.1, 23.75, 150]];
  for (const [x0, x1, y0, y1] of parts) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, y1 - y0), ground);
    m.rotation.x = -Math.PI / 2; m.position.set((x0 + x1) / 2, -0.33, -(y0 + y1) / 2); groups.G.main.add(m);
  }
  const trunkM = L(0x7a6550), leafM = L(0x6f8f55), cypM = L(0x4f6f45);
  const trunkG = new THREE.CylinderGeometry(0.12, 0.16, 1, 8), crownG = new THREE.IcosahedronGeometry(1, 1), cypG = new THREE.ConeGeometry(0.6, 1, 10);
  const tree = (x, y, h, r, kind) => {
    const t = new THREE.Mesh(trunkG, trunkM); t.scale.set(1, h * (kind === 'palm' ? 1 : 0.5), 1); t.position.set(x, h * (kind === 'palm' ? 0.5 : 0.25), -y); groups.G.main.add(t);
    if (kind === 'cyp') { const c = new THREE.Mesh(cypG, cypM); c.scale.set(1, h, 1); c.position.set(x, h * 0.55, -y); groups.G.main.add(c); return; }
    const c = new THREE.Mesh(crownG, leafM); c.scale.set(r, kind === 'palm' ? r * 0.35 : r * 0.8, r); c.position.set(x, kind === 'palm' ? h : h * 0.65, -y); groups.G.main.add(c);
  };
  [[2.2, 1.9, 7.8], [13.2, 1.9, 8.6], [21.8, 2.0, 7.4], [36.2, 2.2, 8.2]].forEach(([x, y, h]) => tree(x, y, h, 1.6, 'palm'));
  [[25.55, 8.05, 3.4, 1.0], [23.9, 6.7, 3.0, 0.85], [3.3, 10.8, 3.6, 1.1], [35.0, 22.0, 5.5, 1.7]].forEach(([x, y, h, r]) => tree(x, y, h, r, 'olive'));
  [4.0, 7.5, 11.0, 14.5, 18.0, 21.5].forEach((y) => tree(36.75, y, 7, 0.55, 'cyp'));
}

// ---------------------------------------------------------------- labels (names only)
function makeLabel(text) {
  const c = document.createElement('canvas'); const ctx = c.getContext('2d');
  const fs = 44; ctx.font = `600 ${fs}px -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif`;
  const w = Math.ceil(ctx.measureText(text).width) + 28, h = fs + 22;
  c.width = w; c.height = h;
  ctx.font = `600 ${fs}px -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif`;
  ctx.fillStyle = 'rgba(255,255,255,0.86)';
  const r = 14; ctx.beginPath(); ctx.moveTo(r, 0); ctx.arcTo(w, 0, w, h, r); ctx.arcTo(w, h, 0, h, r); ctx.arcTo(0, h, 0, 0, r); ctx.arcTo(0, 0, w, 0, r); ctx.fill();
  ctx.fillStyle = '#1b2a41'; ctx.textBaseline = 'middle'; ctx.textAlign = 'center'; ctx.fillText(text, w / 2, h / 2 + 2);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const m = new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false });
  const s = new THREE.Sprite(m); s.userData.aspect = w / h; s.renderOrder = 10;
  return s;
}
const labelSprites = [];
for (const lb of MODEL.labels) {
  const s = makeLabel(lb.text);
  s.userData.base = [lb.x, lb.y, lb.z];
  groups[lb.lv].labels.add(s); labelSprites.push(s);
}
function layoutLabels(mode) {
  for (const s of labelSprites) {
    const [x, y, z] = s.userData.base;
    // plan: world-sized text; walk: constant on-screen size (fraction of the view height)
    const h = mode === 'plan' ? 0.42 * planLabelScale() : 0.045;
    s.scale.set(h * s.userData.aspect, h, 1);
    s.position.set(x, mode === 'plan' ? z + 3.2 : z + 2.25, -y);
    if (s.material.sizeAttenuation !== (mode === 'plan')) { s.material.sizeAttenuation = mode === 'plan'; s.material.needsUpdate = true; }
    s.material.depthTest = mode !== 'plan';
  }
}

// ---------------------------------------------------------------- collision / ground
const CELL = 1.0;
function makeGrid(items, rect) {
  const grid = new Map();
  items.forEach((it, i) => {
    const [x0, x1, y0, y1] = rect(it);
    for (let gx = Math.floor(x0 / CELL); gx <= Math.floor(x1 / CELL); gx++)
      for (let gy = Math.floor(y0 / CELL); gy <= Math.floor(y1 / CELL); gy++) {
        const k = gx + ',' + gy; if (!grid.has(k)) grid.set(k, []); grid.get(k).push(i);
      }
  });
  return grid;
}
const solids = MODEL.boxes.filter((b) => b.c).map((b) => b.b);
const surfaces = MODEL.boxes.filter((b) => b.s).map((b) => b.b);
const solidGrid = makeGrid(solids, (b) => b);
const surfGrid = makeGrid(surfaces, (b) => b);
const ramps = MODEL.ramps;
// sloped balustrade / stair-side collision (east side of the ground-floor flights)
const rampSides = ramps.slice(0, 3).map((r) => ({ x0: r.x1 + 0.0, x1: r.x1 + 0.06, y0: r.y0, y1: r.y1, z0: r.z0, z1: r.z1 }));

function blocked(x, y, z) {
  const near = [];
  for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
    const l = solidGrid.get((Math.floor(x / CELL) + dx) + ',' + (Math.floor(y / CELL) + dy)); if (l) near.push(...l);
  }
  for (const i of near) {
    const b = solids[i];
    if (b[4] < z + 1.65 && b[5] > z + STEP && x > b[0] - RADIUS && x < b[1] + RADIUS && y > b[2] - RADIUS && y < b[3] + RADIUS) return true;
  }
  for (const s of rampSides) {
    if (x > s.x0 - RADIUS && x < s.x1 + RADIUS && y > s.y0 && y < s.y1) {
      const t = (y - s.y0) / (s.y1 - s.y0), zr = s.z0 + t * (s.z1 - s.z0);
      if (zr - 0.3 < z + 1.65 && zr + 1.0 > z + STEP) return true;
    }
  }
  return false;
}
function groundAt(x, y, z) {
  let best = -Infinity;
  const l = surfGrid.get(Math.floor(x / CELL) + ',' + Math.floor(y / CELL)) || [];
  for (const i of l) {
    const b = surfaces[i];
    if (x >= b[0] && x <= b[1] && y >= b[2] && y <= b[3] && b[5] <= z + STEP && b[5] > best) best = b[5];
  }
  for (const r of ramps) {
    if (x >= r.x0 && x <= r.x1 && y >= r.y0 - 0.01 && y <= r.y1 + 0.01) {
      const t = Math.min(1, Math.max(0, (y - r.y0) / (r.y1 - r.y0)));
      const h = r.z0 + t * (r.z1 - r.z0);
      if (h <= z + STEP && h > best) best = h;
    }
  }
  return best;
}

// ---------------------------------------------------------------- cameras & state
const cam = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.05, 400);
cam.rotation.order = 'YXZ';
const ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
const player = { x: 15.97, y: 15.3, z: 0.05, vz: 0, yaw: 0, pitch: 0 };
const state = { floor: 'G', view: 'walk', upper: false, plan: { cx: 16.5, cy: 14.2, span: 34 } };

function planLabelScale() { return Math.max(0.6, Math.min(1.6, state.plan.span / 34)); }
function updateOrtho() {
  const a = window.innerWidth / window.innerHeight;
  let w = state.plan.span, h = w / a;
  if (a < 1) { h = state.plan.span; w = h * a; if (w < 24) { w = state.plan.span; h = w / a; } }
  ortho.left = -w / 2; ortho.right = w / 2; ortho.top = h / 2; ortho.bottom = -h / 2;
  ortho.updateProjectionMatrix();
  const top = { B: 2.0, G: 3.5, '1': 8.0 }[state.floor];
  ortho.position.set(state.plan.cx, top + 60, -state.plan.cy);
  ortho.up.set(0, 0, -1);
  ortho.lookAt(state.plan.cx, 0, -state.plan.cy);
  ortho.near = 1; ortho.far = 200;
  ortho.updateProjectionMatrix();
}
function fitPlan() {
  const a = window.innerWidth / window.innerHeight;
  state.plan.cx = 16.6; state.plan.cy = 14.2;
  state.plan.span = a >= 1 ? Math.max(32, 23 * a) : 25;
}

function applyVisibility() {
  const fi = LEVELS.indexOf(state.floor);
  LEVELS.forEach((lv, i) => {
    const g = groups[lv];
    const show = state.view === 'walk' && state.upper ? true : i <= fi;
    g.main.visible = show;
    g.ceil.visible = show && !(state.view === 'plan' && i === fi);
    g.labels.visible = lv === state.floor;
  });
  layoutLabels(state.view);
  document.querySelectorAll('#floors button').forEach((b) => b.classList.toggle('on', b.dataset.floor === state.floor));
  document.querySelectorAll('#views button').forEach((b) => b.classList.toggle('on', b.dataset.view === state.view));
  $('upper').classList.toggle('on', state.upper);
  $('upper').style.display = state.view === 'walk' ? '' : 'none';
  $('floorname').textContent = FLOOR_NAMES[state.floor] + (state.view === 'plan' ? ' · plan' : '');
  const walkTouch = isTouch && state.view === 'walk';
  $('joy').classList.toggle('hidden', !walkTouch);
  $('lookpad').classList.toggle('hidden', !walkTouch);
  updateStartCard();
}

function setFloor(lv, teleport = true) {
  if (!FLOOR_NAMES[lv]) return;
  state.floor = lv;
  if (teleport) {
    const s = MODEL.starts[lv];
    player.x = s.x; player.y = s.y; player.z = s.z; player.vz = 0;
    player.yaw = THREE.MathUtils.degToRad(s.yaw || 0); player.pitch = -0.05;
  }
  applyVisibility();
}
function setView(v) {
  state.view = v === 'plan' ? 'plan' : 'walk';
  if (state.view === 'plan') { if (document.pointerLockElement) document.exitPointerLock(); fitPlan(); updateOrtho(); }
  applyVisibility();
}
// yaw in degrees: 0 = looking north (+Y), 90 = looking west (left turn), -90 = east
function setCamera(x, y, z, yawDeg = 0, pitchDeg = 0) {
  player.x = x; player.y = y; if (z !== undefined && z !== null) player.z = z; player.vz = 0;
  player.yaw = THREE.MathUtils.degToRad(yawDeg); player.pitch = THREE.MathUtils.degToRad(pitchDeg);
  const f = player.z < -1.5 ? 'B' : player.z < 2.2 ? 'G' : '1';
  if (f !== state.floor) { state.floor = f; applyVisibility(); }
}

// ---------------------------------------------------------------- input
const keys = {};
addEventListener('keydown', (e) => {
  keys[e.code] = true;
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
});
addEventListener('keyup', (e) => { keys[e.code] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; });

const canvas = renderer.domElement;
function updateStartCard() {
  const locked = document.pointerLockElement === canvas;
  $('start').classList.toggle('hidden', isTouch || state.view !== 'walk' || locked || !$('help').classList.contains('hidden'));
}
canvas.addEventListener('click', () => {
  if (state.view === 'walk' && !isTouch && canvas.requestPointerLock) {
    try { const r = canvas.requestPointerLock(); if (r && r.catch) r.catch(() => {}); } catch (e) { /* ignore */ }
  }
});
document.addEventListener('pointerlockchange', updateStartCard);
document.addEventListener('mousemove', (e) => {
  if (document.pointerLockElement !== canvas || state.view !== 'walk') return;
  player.yaw -= e.movementX * 0.0022; player.pitch -= e.movementY * 0.0022;
  player.pitch = Math.max(-1.45, Math.min(1.45, player.pitch));
});

// plan view: drag pan, wheel / pinch zoom
const ptrs = new Map(); let pinch0 = null;
function worldPerPixel() { return (ortho.right - ortho.left) / window.innerWidth; }
canvas.addEventListener('pointerdown', (e) => {
  if (state.view !== 'plan') return;
  canvas.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = { d: Math.hypot(a.x - b.x, a.y - b.y), span: state.plan.span }; }
});
canvas.addEventListener('pointermove', (e) => {
  if (state.view !== 'plan' || !ptrs.has(e.pointerId)) return;
  const p = ptrs.get(e.pointerId);
  if (ptrs.size === 1) {
    const k = worldPerPixel();
    state.plan.cx -= (e.clientX - p.x) * k; state.plan.cy += (e.clientY - p.y) * k;
  }
  p.x = e.clientX; p.y = e.clientY;
  if (ptrs.size === 2 && pinch0) {
    const [a, b] = [...ptrs.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y);
    state.plan.span = Math.max(6, Math.min(90, pinch0.span * pinch0.d / Math.max(d, 1)));
    layoutLabels('plan');
  }
  updateOrtho();
});
const endPtr = (e) => { ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch0 = null; };
canvas.addEventListener('pointerup', endPtr); canvas.addEventListener('pointercancel', endPtr);
canvas.addEventListener('wheel', (e) => {
  if (state.view !== 'plan') return; e.preventDefault();
  state.plan.span = Math.max(6, Math.min(90, state.plan.span * Math.exp(e.deltaY * 0.0012)));
  layoutLabels('plan'); updateOrtho();
}, { passive: false });

// touch walk: joystick + look pad
const joy = { id: null, x: 0, y: 0 };
const joyEl = $('joy'), knob = $('joyknob');
function joyMove(e) {
  const r = joyEl.getBoundingClientRect(); const R = r.width / 2;
  let dx = e.clientX - (r.left + R), dy = e.clientY - (r.top + R);
  const d = Math.hypot(dx, dy); if (d > R) { dx *= R / d; dy *= R / d; }
  joy.x = dx / R; joy.y = dy / R; knob.style.transform = `translate(${dx}px, ${dy}px)`;
}
joyEl.addEventListener('pointerdown', (e) => { joy.id = e.pointerId; joyEl.setPointerCapture(e.pointerId); joyMove(e); e.preventDefault(); });
joyEl.addEventListener('pointermove', (e) => { if (e.pointerId === joy.id) joyMove(e); });
const joyEnd = (e) => { if (e.pointerId !== joy.id) return; joy.id = null; joy.x = joy.y = 0; knob.style.transform = ''; };
joyEl.addEventListener('pointerup', joyEnd); joyEl.addEventListener('pointercancel', joyEnd);
const look = { id: null, x: 0, y: 0 }; const pad = $('lookpad');
pad.addEventListener('pointerdown', (e) => { look.id = e.pointerId; look.x = e.clientX; look.y = e.clientY; pad.setPointerCapture(e.pointerId); e.preventDefault(); });
pad.addEventListener('pointermove', (e) => {
  if (e.pointerId !== look.id) return;
  player.yaw -= (e.clientX - look.x) * 0.005; player.pitch -= (e.clientY - look.y) * 0.005;
  player.pitch = Math.max(-1.45, Math.min(1.45, player.pitch)); look.x = e.clientX; look.y = e.clientY;
});
const lookEnd = (e) => { if (e.pointerId === look.id) look.id = null; };
pad.addEventListener('pointerup', lookEnd); pad.addEventListener('pointercancel', lookEnd);
document.addEventListener('gesturestart', (e) => e.preventDefault());

// UI buttons
document.querySelectorAll('#floors button').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); setFloor(b.dataset.floor); if (state.view === 'plan') updateOrtho(); }));
document.querySelectorAll('#views button').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); setView(b.dataset.view); }));
$('upper').addEventListener('click', () => { state.upper = !state.upper; applyVisibility(); });
$('helpbtn').addEventListener('click', () => { $('help').classList.remove('hidden'); if (document.pointerLockElement) document.exitPointerLock(); updateStartCard(); });
$('helpclose').addEventListener('click', () => { $('help').classList.add('hidden'); updateStartCard(); });
$('starthint').textContent = 'Click to walk · WASD / arrows · Esc to release';

// ---------------------------------------------------------------- loop
function roomAt(lv, x, y) {
  for (const [name, rects] of MODEL.rooms[lv] || []) for (const r of rects) if (x >= r[0] && x <= r[1] && y >= r[2] && y <= r[3]) return name;
  return '';
}
const clock = new THREE.Clock();
let lastRoom = null;
function step(dt) {
  if (state.view !== 'walk') return;
  let f = 0, s = 0;
  if (keys.KeyW || keys.ArrowUp) f += 1; if (keys.KeyS || keys.ArrowDown) f -= 1;
  if (keys.KeyD) s += 1; if (keys.KeyA) s -= 1;
  if (keys.ArrowLeft) player.yaw += 1.8 * dt; if (keys.ArrowRight) player.yaw -= 1.8 * dt;
  if (joy.id !== null) { f -= joy.y; s += joy.x; }
  const mag = Math.hypot(f, s); if (mag > 1) { f /= mag; s /= mag; }
  const speed = (keys.ShiftLeft || keys.ShiftRight ? 3.4 : 1.7) * dt;
  // plan frame: yaw 0 looks north (+y); yaw positive turns left (west)
  const fx = -Math.sin(player.yaw), fy = Math.cos(player.yaw);
  const rx = Math.cos(player.yaw), ry = Math.sin(player.yaw);
  const dx = (fx * f + rx * s) * speed, dy = (fy * f + ry * s) * speed;
  const n = Math.max(1, Math.ceil(Math.hypot(dx, dy) / 0.08));
  const stuck = blocked(player.x, player.y, player.z);   // e.g. teleported into furniture: let the player walk out
  for (let i = 0; i < n; i++) {
    const nx = player.x + dx / n, ny = player.y + dy / n;
    if (stuck || !blocked(nx, player.y, player.z)) player.x = nx;
    if (stuck || !blocked(player.x, ny, player.z)) player.y = ny;
    const g = groundAt(player.x, player.y, player.z);
    if (g > -Infinity && g >= player.z - 0.05 && g <= player.z + STEP) { player.z = g; player.vz = 0; }
  }
  const g = groundAt(player.x, player.y, player.z);
  if (g === -Infinity) { player.vz = 0; }
  else if (g < player.z - 0.001) { player.vz -= 9.8 * dt; player.z = Math.max(g, player.z + player.vz * dt); if (player.z === g) player.vz = 0; }
  const fl = player.z < -1.5 ? 'B' : player.z < 2.2 ? 'G' : '1';
  if (fl !== state.floor) { state.floor = fl; applyVisibility(); }
  const room = roomAt(state.floor, player.x, player.y);
  if (room !== lastRoom) { $('roomname').textContent = room; lastRoom = room; }
}
function render() {
  const dt = Math.min(0.05, clock.getDelta());
  step(dt);
  if (state.view === 'walk') {
    cam.position.set(player.x, player.z + EYE, -player.y);
    cam.rotation.set(player.pitch, player.yaw, 0);
    renderer.render(scene, cam);
  } else {
    if (lastRoom !== '') { $('roomname').textContent = ''; lastRoom = ''; }
    renderer.render(scene, ortho);
  }
}
renderer.setAnimationLoop(render);

function onResize() {
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  cam.aspect = window.innerWidth / window.innerHeight; cam.fov = cam.aspect < 1 ? 80 : 70; cam.updateProjectionMatrix();
  if (state.view === 'plan') updateOrtho();
}
addEventListener('resize', onResize);
addEventListener('orientationchange', () => setTimeout(onResize, 200));

onResize();
setFloor('G');
setView('walk');
window.__anfa = {
  setFloor: (lv) => { setFloor(lv); if (state.view === 'plan') updateOrtho(); },
  setView, setCamera,
  setUpper: (v) => { state.upper = !!v; applyVisibility(); },
  setPlan: (cx, cy, span) => { state.plan.cx = cx; state.plan.cy = cy; if (span) state.plan.span = span; layoutLabels('plan'); updateOrtho(); },
  get state() { return { ...state, player: { ...player } }; },
  ready: true,
};
