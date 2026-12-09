// Domaine d'Anfa · walkable 3D model v2 (three.js, no build step)
// Plan frame: origin SW plot corner, X east, Y north, Z up (metres). three.js: (x, z, -y).
import * as THREE from '../vendor/three.module.min.js';
import { GLTFLoader } from '../vendor/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from '../vendor/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from '../vendor/jsm/environments/RoomEnvironment.js';
import MODEL from '../data/model.js';

const VERSION = 'v2';
const LEVELS = ['B', 'G', '1', 'R'];
const FLOOR_NAMES = { B: 'Basement', G: 'Ground floor', '1': 'First floor' };
const LEVEL_Z = { B: MODEL.levels.B.z, G: MODEL.levels.G.z, '1': MODEL.levels['1'].z };
const EYE = 1.6, RADIUS = 0.22, STEP = 0.42;
const isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0 && matchMedia('(pointer: coarse)').matches);
const isMobile = isTouch || matchMedia('(max-width: 820px)').matches;
if (isTouch) document.body.classList.add('touch');
const $ = (id) => document.getElementById(id);
function showError(msg) { const e = $('err'); e.textContent = msg; e.classList.remove('hidden'); }
const floorOf = (z) => (z < -1.5 ? 'B' : z < 2.2 ? 'G' : '1');
const pixelRatio = () => Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);

// ---------------------------------------------------------------- renderer / scene / light
const renderer = new THREE.WebGLRenderer({ antialias: !isMobile, powerPreference: 'high-performance' });
renderer.setPixelRatio(pixelRatio());
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
$('app').appendChild(renderer.domElement);
renderer.domElement.style.touchAction = 'none';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xcfdfec);
scene.fog = new THREE.Fog(0xcfdfec, 60, 220);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
pmrem.dispose();

const hemi = new THREE.HemisphereLight(0xf7f6f2, 0xd2c8b6, 1.55);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff4e6, 2.2);
sun.position.set(4, 34, 14);            // from the south-west, high (Casablanca)
sun.target.position.set(19, 0, -12);
sun.castShadow = true;
sun.shadow.mapSize.set(isMobile ? 1024 : 2048, isMobile ? 1024 : 2048);
Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 18, bottom: -18, near: 1, far: 90 });
sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; sun.shadow.radius = 3;
scene.add(sun, sun.target);

// ---------------------------------------------------------------- materials (PBR, CC0 textures, all local)
const texLoader = new THREE.TextureLoader();
const texCache = {};
function tex(name, srgb, rep = 1) {
  const key = name + rep;
  if (!texCache[key]) {
    const t = texLoader.load('assets/tex/' + name + '.webp');
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); t.anisotropy = isMobile ? 2 : 4;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    texCache[key] = t;
  }
  return texCache[key];
}
function pbrSet(name, rep, o = {}) {
  return new THREE.MeshStandardMaterial({ map: tex(name + '_col', true, rep), normalMap: tex(name + '_nor', false, rep), roughnessMap: tex(name + '_rgh', false, rep), ...o });
}
const L = (c, o = {}) => new THREE.MeshLambertMaterial({ color: c, ...o });
const S = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, ...o });
// Location 2 lift: solid brushed BRONZE (#8C6A3F..#A07B4F, metalness 0.8, roughness 0.35). No glass, no transparency.
const brushedR = tex('brushed_rgh', false, 2), brushedN = tex('brushed_nor', false, 2);
const bronze = (c, r = 0.35) => S(c, { metalness: 0.8, roughness: r, roughnessMap: brushedR, normalMap: brushedN, normalScale: new THREE.Vector2(0.12, 0.12), envMapIntensity: 0.85 });
// v2 fix: lift only. Deeper, less orange bronze; low env reflection; roughness ~0.45; fine low-contrast HORIZONTAL brush.
const liftBrushedR = tex('brushed_lift_rgh', false, 1), liftBrushedN = tex('brushed_lift_nor', false, 1);
// envMap is set to the scene environment on purpose: in r170 a material WITHOUT its own envMap ignores envMapIntensity and uses scene.environmentIntensity (1).
const liftBronze = (c) => S(c, { metalness: 0.75, roughness: 0.45, roughnessMap: liftBrushedR, normalMap: liftBrushedN, normalScale: new THREE.Vector2(0.05, 0.05), envMap: scene.environment, envMapIntensity: 0.35, emissive: c, emissiveIntensity: 0.22 });
const MATS = {
  wall: L(0xeee9e1), wall_ext: L(0xf2eee6), stone_wall: L(0xdccfb9), stone_ext: L(0xd2c7b4), coping: L(0xe9e3d7),
  floor: S(0xdccaa9, { roughness: 0.6 }), paving: pbrSet('patio_tiles', 0.5, { color: 0xe4ddd0, roughness: 0.9 }),
  ceiling: L(0xf6f4f0, { emissive: 0x4a4844 }), wood: S(0xa9774b, { roughness: 0.6, map: tex('oak_veneer_01_col', true, 0.7) }),
  wood_dark: S(0x8a6a50, { roughness: 0.6, map: tex('oak_veneer_01_col', true, 0.7) }), deck: S(0xb08a62, { roughness: 0.7, map: tex('oak_veneer_01_col', true, 0.5) }),
  dark: L(0x2b2b2d), frame: S(0x3b3b3d, { metalness: 0.5, roughness: 0.5 }), cabinet: L(0x3f3a35), stone_dark: L(0x4d4945), fabric: L(0xbdb19f), fabric2: L(0x9d7e5f),
  rug: L(0xcbbda6), white: L(0xf3f3f0), lawn: pbrSet('leafy_grass', 0.35, { color: 0xc8dcb0, roughness: 1 }), soil: L(0x6b5440), gravel: L(0xc0b8a8), asphalt: L(0x606265),
  drive: L(0xbab2a4), epoxy: S(0xa0a6ab, { roughness: 0.45 }), pool_tile: L(0x86cfdc), led: L(0xfff0cf, { emissive: 0xffd9a0, emissiveIntensity: 0.6 }),
  steel: S(0xc4c8cc, { metalness: 0.8, roughness: 0.35, roughnessMap: brushedR }), steel_dark: S(0x585d63, { metalness: 0.7, roughness: 0.42 }),
  bronze_trim: bronze(0x8f724f), bronze: liftBronze(0x83663f), bronze_dark: liftBronze(0x7a5e3a), bronze_door: liftBronze(0x83663f),
  glass: new THREE.MeshLambertMaterial({ color: 0xa9d2ee, transparent: true, opacity: 0.28, depthWrite: false, side: THREE.DoubleSide }),
  water: new THREE.MeshLambertMaterial({ color: 0x3f9fd0, transparent: true, opacity: 0.78, depthWrite: false }),
  // v2 floor finishes (thin overlays per room)
  f_marble: pbrSet('marble_01', 0.45, { color: 0xf4efe6, roughness: 0.35, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
  f_wood: pbrSet('laminate_floor_02', 0.5, { color: 0xe2cdb4, roughness: 0.75, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
  f_patio: pbrSet('patio_tiles', 0.5, { color: 0xeae2d4, roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
};
MATS.f_marble.normalScale = new THREE.Vector2(0.3, 0.3);
// furniture library (Kenney materials are remapped to these; Poly Haven models keep their own PBR textures)
const fab = (c, rep = 2) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.95, normalMap: tex('rough_linen_nor', false, rep), roughnessMap: tex('rough_linen_rgh', false, rep) });
const LIB = {
  linen_white: fab(0xf2efe8), linen_sand: fab(0xd8c7a8), linen_taupe: fab(0xb3a594), rug_wool: fab(0xcbbba0, 3),
  majlis: pbrSet('quatrefoil_jacquard_fabric', 2, { color: 0x8e3b2e, roughness: 0.9 }),
  leather_cream: S(0xe6dccb, { roughness: 0.55 }), leather_dark: S(0x2e2a27, { roughness: 0.5 }),
  oak: S(0xc49a6c, { roughness: 0.6, map: tex('oak_veneer_01_col', true, 2) }), oak_dark: S(0x7a5a43, { roughness: 0.6, map: tex('oak_veneer_01_col', true, 2) }),
  oak_light: S(0xe0c4a0, { roughness: 0.6, map: tex('oak_veneer_01_col', true, 2) }), teak: S(0xa7764c, { roughness: 0.7, map: tex('oak_veneer_01_col', true, 2) }),
  lacquer_stone: S(0xd9d2c6, { roughness: 0.45 }), worktop: pbrSet('marble_01', 1.5, { color: 0xffffff, roughness: 0.25 }),
  steel: MATS.steel, steel_dark: MATS.steel_dark, chrome: S(0xdfe3e6, { metalness: 1, roughness: 0.12 }),
  porcelain: S(0xfbfbf9, { roughness: 0.12 }), enamel: S(0xeef0f0, { roughness: 0.3 }), dark_glass: S(0x16181b, { roughness: 0.08, metalness: 0.2 }),
  shower_glass: new THREE.MeshStandardMaterial({ color: 0xdfeef2, transparent: true, opacity: 0.25, roughness: 0.05, depthWrite: false }),
  mirror: S(0xd8dde0, { metalness: 1, roughness: 0.04 }), brass: S(0xb58f4f, { metalness: 0.85, roughness: 0.3 }),
  lampshade: S(0xfff3d8, { emissive: 0xffe2b0, emissiveIntensity: 0.55, roughness: 0.9 }),
};

// ---------------------------------------------------------------- architecture geometry (merged boxes per level/material)
function boxGeometryInto(arr, b) {
  const [x0, x1, y0, y1, z0, z1] = b;
  const X0 = x0, X1 = x1, Y0 = z0, Y1 = z1, Z0 = -y1, Z1 = -y0;
  // world-aligned UVs (metres) so tiling textures line up across boxes
  const faces = [
    [[X1, Y0, Z0], [X1, Y1, Z0], [X1, Y1, Z1], [X1, Y0, Z1], [1, 0, 0], (p) => [-p[2], p[1]]],
    [[X0, Y0, Z1], [X0, Y1, Z1], [X0, Y1, Z0], [X0, Y0, Z0], [-1, 0, 0], (p) => [p[2], p[1]]],
    [[X0, Y1, Z0], [X0, Y1, Z1], [X1, Y1, Z1], [X1, Y1, Z0], [0, 1, 0], (p) => [p[0], -p[2]]],
    [[X0, Y0, Z1], [X0, Y0, Z0], [X1, Y0, Z0], [X1, Y0, Z1], [0, -1, 0], (p) => [p[0], p[2]]],
    [[X0, Y0, Z1], [X1, Y0, Z1], [X1, Y1, Z1], [X0, Y1, Z1], [0, 0, 1], (p) => [p[0], p[1]]],
    [[X1, Y0, Z0], [X0, Y0, Z0], [X0, Y1, Z0], [X1, Y1, Z0], [0, 0, -1], (p) => [-p[0], p[1]]],
  ];
  for (const [a, b2, c, d, n, uvf] of faces) {
    const q = [a, b2, c, d];
    for (const i of [0, 1, 2, 0, 2, 3]) {
      const v = q[i]; const uv = uvf(v);
      arr.p.push(v[0], v[1], v[2]); arr.n.push(n[0], n[1], n[2]); arr.u.push(uv[0], uv[1]);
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
const groups = {};
for (const lv of LEVELS) {
  groups[lv] = { main: new THREE.Group(), ceil: new THREE.Group(), labels: new THREE.Group(), furn: new THREE.Group() };
  scene.add(groups[lv].main, groups[lv].ceil, groups[lv].labels, groups[lv].furn);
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
  mesh.receiveShadow = true;
  mesh.castShadow = !MATS[B.m].transparent && !B.m.startsWith('f_') && B.m !== 'led';
  (B.k ? groups[B.lv].ceil : groups[B.lv].main).add(mesh);
}
for (const q of MODEL.quads) {
  const g = new THREE.BufferGeometry();
  const v = q.p.map(([x, y, z]) => [x, z, -y]);
  g.setAttribute('position', new THREE.Float32BufferAttribute([...v[0], ...v[1], ...v[2], ...v[0], ...v[2], ...v[3]], 3));
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, MATS[q.m]); m.renderOrder = 2;
  groups[q.lv].main.add(m);
}
// outer ground and a few simple trees for context
{
  const ground = new THREE.MeshLambertMaterial({ color: 0xd9d2c3 });
  for (const [x0, x1, y0, y1] of [[-120, -4, -120, 150], [38.1, 160, -120, 150], [-4, 38.1, -120, -0.05], [-4, 38.1, 23.75, 150]]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, y1 - y0), ground);
    m.rotation.x = -Math.PI / 2; m.position.set((x0 + x1) / 2, -0.33, -(y0 + y1) / 2); m.receiveShadow = true; groups.G.main.add(m);
  }
  const trunkM = L(0x7a6550), leafM = L(0x6f8f55), cypM = L(0x4f6f45);
  const trunkG = new THREE.CylinderGeometry(0.12, 0.16, 1, 8), crownG = new THREE.IcosahedronGeometry(1, 1), cypG = new THREE.ConeGeometry(0.6, 1, 10);
  const tree = (x, y, h, r, kind) => {
    const t = new THREE.Mesh(trunkG, trunkM); t.scale.set(1, h * (kind === 'palm' ? 1 : 0.5), 1); t.position.set(x, h * (kind === 'palm' ? 0.5 : 0.25), -y); t.castShadow = true; groups.G.main.add(t);
    const c = kind === 'cyp' ? new THREE.Mesh(cypG, cypM) : new THREE.Mesh(crownG, leafM);
    if (kind === 'cyp') { c.scale.set(1, h, 1); c.position.set(x, h * 0.55, -y); }
    else { c.scale.set(r, kind === 'palm' ? r * 0.35 : r * 0.8, r); c.position.set(x, kind === 'palm' ? h : h * 0.65, -y); }
    c.castShadow = true; groups.G.main.add(c);
  };
  [[2.2, 1.9, 7.8], [13.2, 1.9, 8.6], [21.8, 2.0, 7.4], [36.2, 2.2, 8.2]].forEach(([x, y, h]) => tree(x, y, h, 1.6, 'palm'));
  [[25.55, 8.05, 3.4, 1.0], [23.9, 6.7, 3.0, 0.85], [3.3, 10.8, 3.6, 1.1], [35.0, 22.0, 5.5, 1.7]].forEach(([x, y, h, r]) => tree(x, y, h, r, 'olive'));
  [4.0, 7.5, 11.0, 14.5, 18.0, 21.5].forEach((y) => tree(36.75, y, 7, 0.55, 'cyp'));
}

// ---------------------------------------------------------------- furniture (CC0 glTF, instanced per asset and floor)
const ROT = { S: 0, N: Math.PI, E: Math.PI / 2, W: -Math.PI / 2 };
const contactTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 4, 32, 32, 32); g.addColorStop(0, 'rgba(0,0,0,0.42)'); g.addColorStop(0.6, 'rgba(0,0,0,0.22)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); return t;
})();
const contactMat = new THREE.MeshBasicMaterial({ map: contactTex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
async function loadFurniture() {
  const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
  const used = [...new Set(MODEL.furniture.map((f) => f.a))];
  const assets = {};
  await Promise.all(used.map(async (key) => {
    const cat = MODEL.catalog[key];
    const gltf = await loader.loadAsync('assets/models/' + cat.f + '.glb');
    const root = gltf.scene; root.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(root);
    const parts = [];
    root.traverse((o) => {
      if (!o.isMesh) return;
      let mat = o.material;
      if (cat.m) {
        const remap = (m) => LIB[cat.m[m.name]] || LIB[cat.m[(m.name.match(/^[a-z]+/) || [''])[0]]] || LIB[cat.m._defaultMat] || m;
        mat = Array.isArray(mat) ? mat.map(remap) : remap(mat);
      } else if (mat.isMeshStandardMaterial) { mat.envMapIntensity = 0.8; }
      parts.push({ geo: o.geometry, mat, local: o.matrixWorld.clone() });
    });
    assets[key] = { box, parts };
  }));
  const byKey = {};
  for (const f of MODEL.furniture) (byKey[f.a + '|' + f.lv] ||= []).push(f);
  const tmp = new THREE.Matrix4(), M = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
  const shadowsBy = { B: [], G: [], '1': [] };
  for (const k in byKey) {
    const list = byKey[k]; const A = assets[list[0].a]; const lv = list[0].lv;
    const size = A.box.getSize(new THREE.Vector3()), c = A.box.getCenter(new THREE.Vector3());
    const mats = list.map((f) => {
      const s = new THREE.Vector3(f.w / Math.max(size.x, 1e-4), f.h / Math.max(size.y, 1e-4), f.d / Math.max(size.z, 1e-4));
      M.compose(new THREE.Vector3(f.x, f.z, -f.y), q.setFromAxisAngle(up, ROT[f.rot] || 0), s);
      return M.clone().multiply(tmp.makeTranslation(-c.x, -A.box.min.y, -c.z));
    });
    for (const p of A.parts) {
      const im = new THREE.InstancedMesh(p.geo, p.mat, mats.length);
      mats.forEach((m, i) => im.setMatrixAt(i, tmp.multiplyMatrices(m, p.local)));
      im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere();
      im.castShadow = !(Array.isArray(p.mat) ? p.mat[0] : p.mat).transparent; im.receiveShadow = true;
      if ((Array.isArray(p.mat) ? p.mat[0] : p.mat).transparent) im.renderOrder = 2;
      groups[lv].furn.add(im);
    }
    for (const f of list) if (f.z - LEVEL_Z[f.lv] < 0.1 && !['rug', 'rug_round', 'mirror'].includes(f.a)) shadowsBy[f.lv].push(f);
  }
  // soft contact shadows under every floor-standing piece (cheap ambient-occlusion stand-in)
  const plane = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  for (const lv in shadowsBy) {
    const l = shadowsBy[lv]; if (!l.length) continue;
    const im = new THREE.InstancedMesh(plane, contactMat, l.length);
    l.forEach((f, i) => {
      const [x0, x1, y0, y1] = f.bb;
      im.setMatrixAt(i, M.compose(new THREE.Vector3((x0 + x1) / 2, f.z + 0.012, -(y0 + y1) / 2), q.identity(), new THREE.Vector3((x1 - x0) * 1.25 + 0.15, 1, (y1 - y0) * 1.25 + 0.15)));
    });
    im.renderOrder = 1; groups[lv].furn.add(im);
  }
}

// ---------------------------------------------------------------- Location 2 lift (working cab)
const LIFT = MODEL.lift;
const lcx = (LIFT.x0 + LIFT.x1) / 2, LT = LIFT.t, DW = LIFT.doorW, DH = LIFT.doorH;
const lift = { z: LEVEL_Z.B, stop: 'B', target: 'B', phase: 'idle', open: 0, t: 0, from: 0, to: 0, dur: 1, rider: false, called: false };
const STOP = Object.fromEntries(LIFT.stops.map((s) => [s.lv, s]));
const cab = new THREE.Group(); scene.add(cab);
const PW = DW / 2 + 0.03;      // two telescopic panels per side
function panelBox(w, h, t, mat) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, t), mat); m.castShadow = true; m.receiveShadow = true; return m; }
// door set: 4 panels (2 per side, 2 tracks) for a face at plan-y 'py'; returns updater(open 0..1)
function doorSet(parent, py, zBase, out) {
  const ps = [];
  for (const side of [-1, 1]) for (const track of [0, 1]) {
    const m = panelBox(PW / 2 + 0.01, DH, 0.025, MATS.bronze_door);
    m.userData = { side, track }; m.position.set(0, zBase + DH / 2, -(py + out * (0.015 + track * 0.028)));
    parent.add(m); ps.push(m);
  }
  return (o) => {
    for (const m of ps) {
      const { side, track } = m.userData;
      const closedX = lcx + side * (track === 0 ? PW * 0.25 : PW * 0.75);
      const openX = lcx + side * (DW / 2 + PW / 4 - 0.02);
      m.position.x = closedX + (openX - closedX) * o;
    }
  };
}
// cab body (all opaque brushed bronze, no glass anywhere)
const CAB = { x0: LIFT.x0 + LT + 0.015, x1: LIFT.x1 - LT - 0.015, y0: LIFT.y0 + LT + 0.07, y1: LIFT.y1 - LT - 0.07, h: 2.3 };
{
  const w = CAB.x1 - CAB.x0, d = CAB.y1 - CAB.y0, cx = (CAB.x0 + CAB.x1) / 2, cy = (CAB.y0 + CAB.y1) / 2;
  const floor = panelBox(w, 0.06, d, MATS.bronze_dark); floor.position.set(cx, -0.03, -cy); cab.add(floor);
  const ceil = panelBox(w, 0.05, d, MATS.bronze); ceil.position.set(cx, CAB.h + 0.025, -cy); cab.add(ceil);
  const light = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.6, d * 0.6).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xfff1d6 }));
  light.position.set(cx, CAB.h - 0.002, -cy); cab.add(light);
  for (const sx of [CAB.x0 + 0.015, CAB.x1 - 0.015]) { const wl = panelBox(0.03, CAB.h, d, MATS.bronze); wl.position.set(sx, CAB.h / 2, -cy); cab.add(wl); }
  // jamb strips beside the door openings (front and back)
  for (const py of [CAB.y0, CAB.y1]) for (const sx of [-1, 1]) {
    const jw = (w - DW) / 2; const j = panelBox(jw, CAB.h, 0.04, MATS.bronze); j.position.set(cx + sx * (DW / 2 + jw / 2), CAB.h / 2, -py); cab.add(j);
    const hd = panelBox(DW, CAB.h - DH, 0.04, MATS.bronze); hd.position.set(cx, DH + (CAB.h - DH) / 2, -py); cab.add(hd);
  }
  const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, d - 0.2, 10).rotateX(Math.PI / 2), MATS.bronze_dark);
  rail.position.set(CAB.x0 + 0.07, 0.92, -cy); cab.add(rail);
  // button panel on the east wall: dark bronze plate + 3 buttons (lit by the app when selected)
  const plate = panelBox(0.02, 0.5, 0.2, MATS.bronze_dark); plate.position.set(CAB.x1 - 0.035, 1.2, -cy); cab.add(plate);
  cab.userData.buttons = ['1', 'G', 'B'].map((lv, i) => {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.012, 16).rotateZ(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x5a4328, metalness: 0.8, roughness: 0.3, emissive: 0x000000 }));
    b.position.set(CAB.x1 - 0.048, 1.35 - i * 0.12, -cy); b.userData.lv = lv; cab.add(b); return b;
  });
}
const cabDoors = { S: doorSet(cab, CAB.y0, 0, 1), N: doorSet(cab, CAB.y1, 0, -1) };
cab.traverse((o) => { if (o.isMesh) { /* cab is in world-x / plan coordinates already */ } });
const landing = {};
for (const st of LIFT.stops) {
  const g = new THREE.Group(); groups[st.lv].main.add(g);
  const py = st.face === 'S' ? LIFT.y0 + LT / 2 : LIFT.y1 - LT / 2;
  landing[st.lv] = doorSet(g, py, st.z, st.face === 'S' ? -1 : 1);
}
function liftOpenAmount(lv) { return lift.stop === lv && lift.phase !== 'moving' ? lift.open : 0; }
function updateLiftVisual() {
  cab.position.set(0, lift.z, 0);
  for (const lv in landing) landing[lv](liftOpenAmount(lv));
  const f = STOP[lift.stop].face;
  cabDoors[f](lift.phase === 'moving' ? 0 : lift.open); cabDoors[f === 'S' ? 'N' : 'S'](0);
  for (const b of cab.userData.buttons) b.material.emissive.setHex(b.userData.lv === lift.target && lift.phase !== 'idle' ? 0xffb860 : b.userData.lv === lift.stop ? 0x6a4a20 : 0x000000);
}
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
function inShaft(x, y) { return x > LIFT.x0 + LT && x < LIFT.x1 - LT && y > LIFT.y0 + LT && y < LIFT.y1 - LT; }
function playerInCab() { return inShaft(player.x, player.y) && Math.abs(player.z - lift.z) < 0.6; }
function liftGo(lv) {
  if (!STOP[lv]) return;
  if (lift.phase === 'moving' || lift.phase === 'closing') { return; }
  lift.target = lv;
  if (lv === lift.stop) { lift.phase = 'opening'; return; }
  lift.phase = 'closing';
}
function liftStep(dt) {
  const DOOR_T = 1.1;
  if (lift.phase === 'opening') { lift.open = Math.min(1, lift.open + dt / DOOR_T); if (lift.open >= 1) lift.phase = 'idle'; }
  else if (lift.phase === 'closing') {
    lift.open = Math.max(0, lift.open - dt / DOOR_T);
    if (lift.open <= 0) {
      lift.rider = playerInCab();
      lift.from = lift.z; lift.to = STOP[lift.target].z; lift.t = 0; lift.dur = 1.2 + Math.abs(lift.to - lift.from) / 1.0; lift.phase = 'moving';
    }
  } else if (lift.phase === 'moving') {
    lift.t += dt; const k = Math.min(1, lift.t / lift.dur);
    lift.z = lift.from + (lift.to - lift.from) * ease(k);
    if (lift.rider) { player.z = lift.z; player.vz = 0; }
    if (k >= 1) { lift.stop = lift.target; lift.phase = 'opening'; }
  }
  // auto-call: standing in front of a closed landing door brings the cab
  if (lift.phase === 'idle' && state.view === 'walk' && !playerInCab()) {
    const st = STOP[floorOf(player.z)];
    if (st && Math.abs(player.z - st.z) < 0.5) {
      const fy = st.face === 'S' ? LIFT.y0 - 0.7 : LIFT.y1 + 0.7;
      if (Math.abs(player.x - lcx) < 0.8 && Math.abs(player.y - fy) < 0.75 && !(lift.stop === st.lv && lift.open > 0.99)) liftGo(st.lv);
    }
  }
  updateLiftVisual(); updateLiftPanel();
}
// dynamic collision: a closed landing door blocks its opening; the cab body blocks when the player is inside
function liftBlocked(x, y, z) {
  for (const st of LIFT.stops) {
    if (Math.abs(z - st.z) > 1.0) continue;
    const open = liftOpenAmount(st.lv) > 0.92 && Math.abs(lift.z - st.z) < 0.02;
    if (open) continue;
    const ya = st.face === 'S' ? LIFT.y0 : LIFT.y1 - LT, yb = ya + LT;
    if (x > lcx - DW / 2 - RADIUS && x < lcx + DW / 2 + RADIUS && y > ya - RADIUS && y < yb + RADIUS) return true;
  }
  // inside the cab, the cab's own closed doors (other face) and walls keep the player in the cab
  if (inShaft(x, y) && Math.abs(z - lift.z) < 0.6) {
    if (y < CAB.y0 + RADIUS && !(STOP[lift.stop].face === 'S' && lift.open > 0.92)) return true;
    if (y > CAB.y1 - RADIUS && !(STOP[lift.stop].face === 'N' && lift.open > 0.92)) return true;
  }
  return false;
}
const liftPanel = $('liftpanel');
let lastPanelKey = '';
function updateLiftPanel() {
  const show = state.view === 'walk' && playerInCab();
  const key = show + '|' + lift.stop + '|' + lift.target + '|' + lift.phase;
  if (key === lastPanelKey) return; lastPanelKey = key;
  liftPanel.classList.toggle('hidden', !show);
  liftPanel.querySelectorAll('button').forEach((b) => {
    b.classList.toggle('on', b.dataset.lv === (lift.phase === 'idle' ? lift.stop : lift.target));
  });
  $('liftstatus').textContent = lift.phase === 'moving' ? 'Going to ' + FLOOR_NAMES[lift.target] : lift.phase === 'closing' ? 'Doors closing' : lift.phase === 'opening' ? 'Doors opening' : FLOOR_NAMES[lift.stop];
}
liftPanel.querySelectorAll('button').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); liftGo(b.dataset.lv); }));

// ---------------------------------------------------------------- labels (names only) + plan-view de-overlap
function makeLabel(text) {
  const c = document.createElement('canvas'); const ctx = c.getContext('2d');
  const fs = 44; const font = `600 ${fs}px -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif`; ctx.font = font;
  const w = Math.ceil(ctx.measureText(text).width) + 28, h = fs + 22;
  c.width = w; c.height = h; ctx.font = font;
  ctx.fillStyle = 'rgba(255,255,255,0.88)';
  const r = 14; ctx.beginPath(); ctx.moveTo(r, 0); ctx.arcTo(w, 0, w, h, r); ctx.arcTo(w, h, 0, h, r); ctx.arcTo(0, h, 0, 0, r); ctx.arcTo(0, 0, w, 0, r); ctx.fill();
  ctx.fillStyle = '#1b2a41'; ctx.textBaseline = 'middle'; ctx.textAlign = 'center'; ctx.fillText(text, w / 2, h / 2 + 2);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false }));
  s.userData.aspect = w / h; s.renderOrder = 10;
  return s;
}
const labelSprites = [];
for (const lb of MODEL.labels) {
  const s = makeLabel(lb.text);
  s.userData.base = [lb.x, lb.y, lb.z]; s.userData.lv = lb.lv; s.userData.text = lb.text;
  groups[lb.lv].labels.add(s); labelSprites.push(s);
}
// push overlapping plan labels apart (per floor), keeping each close to its room anchor
function declutter(list, h) {
  const R = list.map((s) => ({ s, x: s.userData.base[0], y: s.userData.base[1], w: h * s.userData.aspect + 0.12, h: h + 0.1 }));
  for (let it = 0; it < 60; it++) {
    let moved = false;
    for (let i = 0; i < R.length; i++) for (let j = i + 1; j < R.length; j++) {
      const a = R[i], b = R[j];
      const ox = (a.w + b.w) / 2 - Math.abs(a.x - b.x), oy = (a.h + b.h) / 2 - Math.abs(a.y - b.y);
      if (ox > 0 && oy > 0) {
        moved = true;
        if (oy < ox) { const d = (oy / 2 + 0.01) * (a.y >= b.y ? 1 : -1); a.y += d; b.y -= d; }
        else { const d = (ox / 2 + 0.01) * (a.x >= b.x ? 1 : -1); a.x += d; b.x -= d; }
      }
    }
    if (!moved) break;
  }
  return R;
}
let lastLayout = '';
function layoutLabels(mode) {
  const h = mode === 'plan' ? 0.42 * planLabelScale() : 0.045;
  const key = mode + '|' + h.toFixed(3) + '|' + state.floor;
  if (key === lastLayout) return; lastLayout = key;
  for (const s of labelSprites) {
    const [x, y, z] = s.userData.base;
    s.scale.set(h * s.userData.aspect, h, 1);
    s.position.set(x, mode === 'plan' ? z + 3.2 : z + 2.25, -y);
    if (s.material.sizeAttenuation !== (mode === 'plan')) { s.material.sizeAttenuation = mode === 'plan'; s.material.needsUpdate = true; }
    s.material.depthTest = mode !== 'plan';
  }
  if (mode === 'plan') {
    for (const lv of ['B', 'G', '1']) for (const r of declutter(labelSprites.filter((s) => s.userData.lv === lv), h)) r.s.position.set(r.x, r.s.position.y, -r.y);
  }
}
function labelRects(lv) {   // for QA: plan-space rectangles of the visible labels
  return labelSprites.filter((s) => s.userData.lv === lv).map((s) => ({ t: s.userData.text, x: s.position.x, y: -s.position.z, w: s.scale.x, h: s.scale.y }));
}

// ---------------------------------------------------------------- collision / ground
const CELL = 1.0;
function makeGrid(items) {
  const grid = new Map();
  items.forEach((b, i) => {
    for (let gx = Math.floor(b[0] / CELL); gx <= Math.floor(b[1] / CELL); gx++)
      for (let gy = Math.floor(b[2] / CELL); gy <= Math.floor(b[3] / CELL); gy++) {
        const k = gx + ',' + gy; if (!grid.has(k)) grid.set(k, []); grid.get(k).push(i);
      }
  });
  return grid;
}
const solids = MODEL.boxes.filter((b) => b.c).map((b) => b.b);
const surfaces = MODEL.boxes.filter((b) => b.s).map((b) => b.b);
const solidGrid = makeGrid(solids), surfGrid = makeGrid(surfaces);
const ramps = MODEL.ramps;
const rampSides = ramps.slice(0, 3).map((r) => ({ x0: r.x1, x1: r.x1 + 0.06, y0: r.y0, y1: r.y1, z0: r.z0, z1: r.z1 }));
function blocked(x, y, z) {
  for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
    const l = solidGrid.get((Math.floor(x / CELL) + dx) + ',' + (Math.floor(y / CELL) + dy)); if (!l) continue;
    for (const i of l) {
      const b = solids[i];
      if (b[4] < z + 1.65 && b[5] > z + STEP && x > b[0] - RADIUS && x < b[1] + RADIUS && y > b[2] - RADIUS && y < b[3] + RADIUS) return true;
    }
  }
  for (const s of rampSides) {
    if (x > s.x0 - RADIUS && x < s.x1 + RADIUS && y > s.y0 && y < s.y1) {
      const t = (y - s.y0) / (s.y1 - s.y0), zr = s.z0 + t * (s.z1 - s.z0);
      if (zr - 0.3 < z + 1.65 && zr + 1.0 > z + STEP) return true;
    }
  }
  return liftBlocked(x, y, z);
}
function groundAt(x, y, z) {
  if (inShaft(x, y)) return lift.z <= z + STEP && lift.z >= z - 1.2 ? lift.z : -Infinity;   // the cab floor is the only floor in the shaft
  let best = -Infinity;
  for (const i of surfGrid.get(Math.floor(x / CELL) + ',' + Math.floor(y / CELL)) || []) {
    const b = surfaces[i];
    if (x >= b[0] && x <= b[1] && y >= b[2] && y <= b[3] && b[5] <= z + STEP && b[5] > best) best = b[5];
  }
  for (const r of ramps) {
    if (x >= r.x0 && x <= r.x1 && y >= r.y0 - 0.01 && y <= r.y1 + 0.01) {
      const t = Math.min(1, Math.max(0, (y - r.y0) / (r.y1 - r.y0))); const h = r.z0 + t * (r.z1 - r.z0);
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
const state = { floor: 'G', view: 'walk', upper: false, plan: { cx: 16.5, cy: 14.2, span: 34 }, mini: false };
function planLabelScale() { return Math.max(0.6, Math.min(1.6, state.plan.span / 34)); }
function updateOrtho() {
  const a = window.innerWidth / window.innerHeight;
  let w = state.plan.span, h = w / a;
  if (a < 1) { h = state.plan.span; w = h * a; if (w < 24) { w = state.plan.span; h = w / a; } }
  Object.assign(ortho, { left: -w / 2, right: w / 2, top: h / 2, bottom: -h / 2, near: 1, far: 200 });
  const top = { B: 2.0, G: 3.5, '1': 8.0 }[state.floor];
  ortho.position.set(state.plan.cx, top + 60, -state.plan.cy); ortho.up.set(0, 0, -1); ortho.lookAt(state.plan.cx, 0, -state.plan.cy);
  ortho.updateProjectionMatrix();
}
function fitPlan() {
  const a = window.innerWidth / window.innerHeight;
  state.plan.cx = 16.6; state.plan.cy = 14.2; state.plan.span = a >= 1 ? Math.max(32, 23 * a) : 25;
}
function applyVisibility() {
  const fi = LEVELS.indexOf(state.floor);
  LEVELS.forEach((lv, i) => {
    const g = groups[lv];
    const show = state.view === 'walk' && state.upper ? true : i <= fi;
    g.main.visible = show;
    g.ceil.visible = show && !(state.view === 'plan' && i === fi);
    g.labels.visible = lv === state.floor;
    g.furn.visible = lv === state.floor || (state.upper && state.view === 'walk');   // furniture only on the current floor (phones)
  });
  cab.visible = state.upper || floorOf(lift.z + 0.1) === state.floor || lift.rider || state.view === 'plan' && floorOf(lift.z + 0.1) === state.floor;
  lastLayout = ''; layoutLabels(state.view);
  document.querySelectorAll('#floors button').forEach((b) => b.classList.toggle('on', b.dataset.floor === state.floor));
  document.querySelectorAll('#views button').forEach((b) => b.classList.toggle('on', b.dataset.view === state.view));
  $('upper').classList.toggle('on', state.upper);
  $('upper').style.display = state.view === 'walk' ? '' : 'none';
  $('floorname').textContent = FLOOR_NAMES[state.floor] + (state.view === 'plan' ? ' · plan' : '');
  const walkTouch = isTouch && state.view === 'walk';
  $('joy').classList.toggle('hidden', !walkTouch);
  $('lookpad').classList.toggle('hidden', !walkTouch);
  minimap.el.classList.toggle('hidden', state.view !== 'walk');
  minimap.draw(true);
  updateStartCard(); lastPanelKey = ''; updateLiftPanel();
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
// yaw in degrees: 0 = looking north (+Y), 90 = looking west, -90 = east
function setCamera(x, y, z, yawDeg = 0, pitchDeg = 0) {
  player.x = x; player.y = y; if (z !== undefined && z !== null) player.z = z; player.vz = 0;
  player.yaw = THREE.MathUtils.degToRad(yawDeg); player.pitch = THREE.MathUtils.degToRad(pitchDeg);
  const f = floorOf(player.z); if (f !== state.floor) { state.floor = f; } applyVisibility();
}

// ---------------------------------------------------------------- minimap (top-right, tap to expand)
const minimap = (() => {
  const el = $('minimap'), cv = $('minicv'), ctx = cv.getContext('2d');
  const EX = { x0: 3.6, x1: 34.2, y0: 4.6, y1: 23.9 };
  const plans = {};
  function bake(lv, W, H, k) {
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
    const z = LEVEL_Z[lv];
    const P = (x, y) => [(x - EX.x0) * k, (EX.y1 - y) * k];
    g.fillStyle = '#e9eef2'; g.fillRect(0, 0, W, H);
    for (const [, rects] of MODEL.rooms[lv]) for (const r of rects) { const [a, b] = P(r[0], r[3]); g.fillStyle = '#fbf8f1'; g.fillRect(a, b, (r[1] - r[0]) * k, (r[3] - r[2]) * k); }
    for (const bx of MODEL.boxes) {
      const [x0, x1, y0, y1, z0, z1] = bx.b;
      if (bx.m === 'water' && Math.abs(z1 - z) < 3) { const [a, b] = P(x0, y1); g.fillStyle = '#8cc7e0'; g.fillRect(a, b, (x1 - x0) * k, (y1 - y0) * k); }
    }
    for (const f of MODEL.furniture) if (f.lv === lv && f.c) { const [a, b] = P(f.bb[0], f.bb[3]); g.fillStyle = '#d6cbb8'; g.fillRect(a, b, (f.bb[1] - f.bb[0]) * k, (f.bb[3] - f.bb[2]) * k); }
    for (const bx of MODEL.boxes) {
      if (!bx.c || bx.f || bx.m === 'none') continue;
      const [x0, x1, y0, y1, z0, z1] = bx.b;
      if (!(z0 < z + 1.2 && z1 > z + 1.0)) continue;
      const [a, b] = P(x0, y1);
      g.fillStyle = bx.m.startsWith('bronze') ? '#8f6e45' : bx.m === 'glass' ? '#7fb2d6' : '#3b4048';
      g.fillRect(a, b, Math.max(1, (x1 - x0) * k), Math.max(1, (y1 - y0) * k));
    }
    const [la, lb] = P(LIFT.x0, LIFT.y1); g.fillStyle = 'rgba(143,110,69,0.35)'; g.fillRect(la, lb, (LIFT.x1 - LIFT.x0) * k, (LIFT.y1 - LIFT.y0) * k);
    if (W > 260) {
      g.font = `600 ${Math.round(Math.max(9, k * 0.32))}px -apple-system, Segoe UI, Roboto, sans-serif`; g.fillStyle = '#44505e'; g.textAlign = 'center'; g.textBaseline = 'middle';
      for (const lb2 of MODEL.labels) if (lb2.lv === lv && !['Stair', 'Lift', 'Dumbwaiter'].includes(lb2.text)) { const [a, b] = P(lb2.x, lb2.y); g.fillText(lb2.text, a, b); }
    }
    return c;
  }
  let size = { w: 0, h: 0, k: 1 };
  function layout() {
    const vw = window.innerWidth, vh = window.innerHeight;
    const aspect = (EX.x1 - EX.x0) / (EX.y1 - EX.y0);
    let w = state.mini ? Math.min(620, vw - 24) : (isMobile ? 132 : 180);
    let h = Math.round(w / aspect);
    const tb = $('topbar').getBoundingClientRect();
    const top = state.mini ? tb.bottom + 8 : 8;
    const maxH = vh - top - 64;
    if (h > maxH) { h = maxH; w = Math.round(h * aspect); }
    el.style.top = `calc(${top}px + env(safe-area-inset-top))`;
    el.style.width = w + 'px'; el.style.height = h + 'px';
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    size = { w: cv.width, h: cv.height, k: cv.width / (EX.x1 - EX.x0), dpr };
    for (const k in plans) delete plans[k];
    document.documentElement.style.setProperty('--mini-w', (isMobile ? 132 : 180) + 'px');
    el.classList.toggle('big', state.mini);
  }
  let last = '';
  function draw(force) {
    if (el.classList.contains('hidden')) return;
    const lv = state.floor;
    const key = lv + player.x.toFixed(2) + player.y.toFixed(2) + player.yaw.toFixed(2) + size.w;
    if (!force && key === last) return; last = key;
    const pk = lv + '|' + size.w;
    if (!plans[pk]) plans[pk] = bake(lv, size.w, size.h, size.k);
    ctx.drawImage(plans[pk], 0, 0);
    const px = (player.x - EX.x0) * size.k, py = (EX.y1 - player.y) * size.k;
    const r = Math.max(4, 4.5 * size.dpr);
    const fx = -Math.sin(player.yaw), fy = Math.cos(player.yaw);   // facing in plan frame
    ctx.save(); ctx.translate(px, py); ctx.rotate(Math.atan2(-fy, fx));   // canvas y is down
    ctx.fillStyle = 'rgba(214,40,40,0.9)'; ctx.beginPath(); ctx.moveTo(r * 3.2, 0); ctx.lineTo(r * 0.6, -r * 1.3); ctx.lineTo(r * 0.6, r * 1.3); ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#d62828'; ctx.strokeStyle = '#fff'; ctx.lineWidth = Math.max(1.5, size.dpr * 1.5);
    ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    $('mininame').textContent = FLOOR_NAMES[lv];
  }
  el.addEventListener('click', (e) => { e.stopPropagation(); state.mini = !state.mini; layout(); draw(true); });
  el.addEventListener('pointerdown', (e) => e.stopPropagation());
  return { el, layout, draw, get size() { return size; } };
})();

// ---------------------------------------------------------------- input
const keys = {};
addEventListener('keydown', (e) => {
  keys[e.code] = true;
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
  if (playerInCab() && state.view === 'walk') {
    const m = { Digit1: 'B', Numpad1: 'B', Digit2: 'G', Numpad2: 'G', Digit3: '1', Numpad3: '1' }[e.code];
    if (m) liftGo(m);
  }
  if (e.code === 'KeyM') { state.mini = !state.mini; minimap.layout(); minimap.draw(true); }
});
addEventListener('keyup', (e) => { keys[e.code] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
const canvas = renderer.domElement;
function updateStartCard() {
  const locked = document.pointerLockElement === canvas;
  $('start').classList.toggle('hidden', isTouch || state.view !== 'walk' || locked || !$('help').classList.contains('hidden') || playerInCab());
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
  if (ptrs.size === 1) { const k = worldPerPixel(); state.plan.cx -= (e.clientX - p.x) * k; state.plan.cy += (e.clientY - p.y) * k; }
  p.x = e.clientX; p.y = e.clientY;
  if (ptrs.size === 2 && pinch0) {
    const [a, b] = [...ptrs.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y);
    state.plan.span = Math.max(6, Math.min(90, pinch0.span * pinch0.d / Math.max(d, 1))); layoutLabels('plan');
  }
  updateOrtho();
});
const endPtr = (e) => { ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch0 = null; };
canvas.addEventListener('pointerup', endPtr); canvas.addEventListener('pointercancel', endPtr);
canvas.addEventListener('wheel', (e) => {
  if (state.view !== 'plan') return; e.preventDefault();
  state.plan.span = Math.max(6, Math.min(90, state.plan.span * Math.exp(e.deltaY * 0.0012))); layoutLabels('plan'); updateOrtho();
}, { passive: false });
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
document.querySelectorAll('#floors button').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); setFloor(b.dataset.floor); if (state.view === 'plan') updateOrtho(); }));
document.querySelectorAll('#views button').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); setView(b.dataset.view); }));
$('upper').addEventListener('click', () => { state.upper = !state.upper; applyVisibility(); });
$('helpbtn').addEventListener('click', () => { $('help').classList.remove('hidden'); if (document.pointerLockElement) document.exitPointerLock(); updateStartCard(); });
$('helpclose').addEventListener('click', () => { $('help').classList.add('hidden'); updateStartCard(); });
$('starthint').textContent = 'Click to walk · WASD / arrows · Esc to release';

// ---------------------------------------------------------------- movement (also used by the automated tests)
function roomAt(lv, x, y) {
  if (inShaft(x, y)) return 'Lift';
  for (const [name, rects] of MODEL.rooms[lv] || []) for (const r of rects) if (x >= r[0] && x <= r[1] && y >= r[2] && y <= r[3]) return name;
  return '';
}
let lastRoom = null;
function step(dt, input) {
  liftStep(dt);
  if (state.view !== 'walk') return;
  let f = 0, s = 0;
  if (input) { f = input.f || 0; s = input.s || 0; }
  else {
    if (keys.KeyW || keys.ArrowUp) f += 1; if (keys.KeyS || keys.ArrowDown) f -= 1;
    if (keys.KeyD) s += 1; if (keys.KeyA) s -= 1;
    if (keys.ArrowLeft) player.yaw += 1.8 * dt; if (keys.ArrowRight) player.yaw -= 1.8 * dt;
    if (joy.id !== null) { f -= joy.y; s += joy.x; }
  }
  if (lift.phase === 'moving' && lift.rider) { f = 0; s = 0; }
  const mag = Math.hypot(f, s); if (mag > 1) { f /= mag; s /= mag; }
  const speed = ((input && input.run) || keys.ShiftLeft || keys.ShiftRight ? 3.4 : 1.7) * dt;
  const fx = -Math.sin(player.yaw), fy = Math.cos(player.yaw), rx = Math.cos(player.yaw), ry = Math.sin(player.yaw);
  const dx = (fx * f + rx * s) * speed, dy = (fy * f + ry * s) * speed;
  const n = Math.max(1, Math.ceil(Math.hypot(dx, dy) / 0.08));
  const stuck = blocked(player.x, player.y, player.z);
  for (let i = 0; i < n; i++) {
    const nx = player.x + dx / n, ny = player.y + dy / n;
    if ((stuck && !inShaft(nx, player.y)) || !blocked(nx, player.y, player.z)) player.x = nx;
    if ((stuck && !inShaft(player.x, ny)) || !blocked(player.x, ny, player.z)) player.y = ny;
    const g = groundAt(player.x, player.y, player.z);
    if (g > -Infinity && g >= player.z - 0.05 && g <= player.z + STEP) { player.z = g; player.vz = 0; }
  }
  if (!(lift.phase === 'moving' && lift.rider)) {
    const g = groundAt(player.x, player.y, player.z);
    if (g === -Infinity) player.vz = 0;
    else if (g < player.z - 0.001) { player.vz -= 9.8 * dt; player.z = Math.max(g, player.z + player.vz * dt); if (player.z === g) player.vz = 0; }
  }
  const fl = floorOf(player.z);
  if (fl !== state.floor) { state.floor = fl; applyVisibility(); }
  if (lift.phase !== 'moving' && lift.rider) lift.rider = false;
  const room = roomAt(state.floor, player.x, player.y);
  if (room !== lastRoom) { $('roomname').textContent = room; lastRoom = room; updateStartCard(); }
}

// ---------------------------------------------------------------- loop
const clock = new THREE.Clock();
const perf = { frames: 0, t0: performance.now(), times: [] };
let paused = false;
function render() {
  if (paused) return;
  const t0 = performance.now();
  const dt = Math.min(0.05, clock.getDelta());
  step(dt);
  if (state.view === 'walk') {
    cam.position.set(player.x, player.z + EYE, -player.y);
    cam.rotation.set(player.pitch, player.yaw, 0);
    renderer.render(scene, cam);
    minimap.draw(false);
  } else {
    if (lastRoom !== '') { $('roomname').textContent = ''; lastRoom = ''; }
    renderer.render(scene, ortho);
  }
  perf.frames++; perf.times.push(performance.now() - t0); if (perf.times.length > 600) perf.times.shift();
}
renderer.setAnimationLoop(render);
function onResize() {
  renderer.setPixelRatio(pixelRatio());
  renderer.setSize(window.innerWidth, window.innerHeight);
  cam.aspect = window.innerWidth / window.innerHeight; cam.fov = cam.aspect < 1 ? 80 : 70; cam.updateProjectionMatrix();
  if (state.view === 'plan') updateOrtho();
  minimap.layout(); minimap.draw(true);
}
addEventListener('resize', onResize);
addEventListener('orientationchange', () => setTimeout(onResize, 200));
onResize();
setFloor('G');
setView('walk');
updateLiftVisual();

// ---------------------------------------------------------------- test / screenshot hooks
function simulate(input, seconds, dt = 1 / 60) { const n = Math.round(seconds / dt); for (let i = 0; i < n; i++) step(dt, input); }
// walk from A to B with the app's own movement + collision (steering toward B every step)
function walkTest(ax, ay, bx, by, maxSeconds = 12) {
  setCamera(ax, ay, null, 0, 0);
  const g = groundAt(ax, ay, player.z + 0.3); if (g > -Infinity) player.z = g;
  const dt = 1 / 60; let t = 0, best = 1e9;
  while (t < maxSeconds) {
    const dx = bx - player.x, dy = by - player.y, d = Math.hypot(dx, dy); best = Math.min(best, d);
    if (d < 0.12) return { ok: true, t: +t.toFixed(2), x: player.x, y: player.y, z: player.z };
    player.yaw = Math.atan2(-dx, dy);
    step(dt, { f: Math.min(1, d / 0.05) }); t += dt;
  }
  return { ok: false, t, x: +player.x.toFixed(2), y: +player.y.toFixed(2), z: +player.z.toFixed(2), best: +best.toFixed(2) };
}
window.__anfa = {
  version: VERSION,
  setFloor: (lv) => { setFloor(lv); if (state.view === 'plan') updateOrtho(); },
  setView, setCamera,
  setUpper: (v) => { state.upper = !!v; applyVisibility(); },
  setPlan: (cx, cy, span) => { state.plan.cx = cx; state.plan.cy = cy; if (span) state.plan.span = span; layoutLabels('plan'); updateOrtho(); },
  setMini: (big) => { state.mini = !!big; minimap.layout(); minimap.draw(true); },
  get state() { return { ...state, player: { ...player }, lift: { ...lift } }; },
  simulate, walkTest, groundAt, blocked, labelRects,
  lift: {
    go: liftGo, get: () => ({ ...lift }), inCab: playerInCab,
    place: (lv, open = true) => { const st = STOP[lv]; lift.z = st.z; lift.stop = lv; lift.target = lv; lift.phase = 'idle'; lift.open = open ? 1 : 0; updateLiftVisual(); applyVisibility(); },
    doorPositions: () => ({ open: lift.open, phase: lift.phase }),
  },
  doors: MODEL.doors,
  perf: () => { const a = [...perf.times].sort((x, y) => x - y); return { frames: perf.frames, medianCpuMs: a[Math.floor(a.length / 2)], calls: renderer.info.render.calls, tris: renderer.info.render.triangles }; },
  pause: (p) => { paused = !!p; },
  ready: false,
};
loadFurniture().then(() => { applyVisibility(); window.__anfa.ready = true; $('loading').classList.add('hidden'); })
  .catch((e) => { showError('Could not load furniture: ' + e.message); window.__anfa.ready = true; });
