import * as T from "./three.js";
import { bodies, stars, moments } from "./bodies.js";
import { AU, DAY, GM, rad, tau, eq, ecl, orbitOf, spinOf, fromState } from "./orbits.js";
import { Sandbox } from "./sandbox.js";
import * as S from "./shaders.js";
import { aliens } from "./aliens.js";
import { constellations } from "./constellations.js";
import { sound } from "./sound.js";
import { buildProbe, probeEnv } from "./probe.js";

const V = T.Vector3,
  $ = (s) => document.querySelector(s),
  on = (s, f) => ($(s).onclick = f),
  clamp = T.MathUtils.clamp,
  lerp = T.MathUtils.lerp,
  smooth = T.MathUtils.smoothstep,
  calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const byName = Object.fromEntries(bodies.map((b) => [b.name, b]));
const sun = byName.Sun,
  planets = bodies.filter((b) => b.group === "planet");
const kids = (b) => bodies.filter((m) => m.parent === b.name);
bodies.forEach((b) => (b.host = b.parent && byName[b.parent]));

/* ---------- renderer ---------- */
const FOV = 42,
  canvas = $("#space"),
  renderer = new T.WebGLRenderer({ canvas, antialias: true, logarithmicDepthBuffer: true }),
  scene = new T.Scene(),
  sky = new T.Scene(),
  cam = new T.PerspectiveCamera(FOV, 1, 1e-4, 1e14),
  scam = new T.PerspectiveCamera(FOV, 1, 0.01, 100);
renderer.autoClear = false;
renderer.setClearColor(0x02040a);
const loader = new T.TextureLoader(),
  cache = {};
function load(file, done) {
  let t = cache[file];
  if (!t) {
    t = cache[file] = loader.load(file, () => (t.ready = true));
    t.wrapS = T.RepeatWrapping;
    t.anisotropy = 8;
  }
  return t;
}
const blank = new T.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1);
blank.needsUpdate = true;
const cloud = load("earth_clouds.jpg"),
  night = load("earth_nightmap.jpg"),
  ringMap = load("ring.png"),
  sunMap = load("sun.jpg");

function glow(stops) {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const x = c.getContext("2d"),
    g = x.createRadialGradient(256, 256, 0, 256, 256, 256);
  for (const [r, a] of stops) g.addColorStop(r, `rgba(255,255,255,${a})`);
  x.fillStyle = g;
  x.fillRect(0, 0, 512, 512);
  return new T.CanvasTexture(c);
}
const halo = glow([[0, 1], [0.158, 1], [0.174, 0.58], [0.21, 0.34], [0.34, 0.12], [0.6, 0.03], [1, 0]]),
  mist = glow([[0, 1], [0.06, 0.55], [0.15, 0.27], [0.3, 0.1], [0.55, 0.028], [1, 0]]);
const sprite = (map, color, opacity) =>
  new T.Sprite(new T.SpriteMaterial({ map, color, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity }));

const balls = [new T.SphereGeometry(1, 28, 18), new T.SphereGeometry(1, 72, 48), new T.SphereGeometry(1, 224, 144)];

/* ---------- lumpy shapes ---------- */
function rough(axes, amount, seed) {
  const g = new T.SphereGeometry(1, 128, 84),
    p = g.attributes.position,
    v = new V();
  const wave = [...Array(14)].map((_, i) => {
    const r = (k) => {
      const x = Math.sin(seed * 91.7 + i * 47.3 + k * 13.1) * 43758.5453;
      return x - Math.floor(x);
    };
    return { d: new V(r(1) - 0.5, r(2) - 0.5, r(3) - 0.5).normalize(), f: 1.6 + i * 0.7, o: r(4) * tau, a: 1 / (1.5 + i * 0.75) };
  });
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    let h = 0;
    for (const w of wave) h += w.a * Math.sin(v.dot(w.d) * w.f + w.o);
    v.multiplyScalar(1 + amount * h).multiply(axes);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  return seam(g, 128);
}
function seam(g, w) {
  g.computeVertexNormals();
  const n = g.attributes.normal, a = new V(), b = new V();
  for (let i = 0; i < n.count; i += w + 1) {
    a.fromBufferAttribute(n, i).add(b.fromBufferAttribute(n, i + w)).normalize();
    n.setXYZ(i, a.x, a.y, a.z);
    n.setXYZ(i + w, a.x, a.y, a.z);
  }
  return g;
}
function join(a, b) {
  const g = new T.BufferGeometry(), k = a.attributes.position.count;
  for (const n of ["position", "normal", "uv"])
    g.setAttribute(n, new T.Float32BufferAttribute([...a.attributes[n].array, ...b.attributes[n].array], a.attributes[n].itemSize));
  g.setIndex([...a.index.array, ...[...b.index.array].map((i) => i + k)]);
  return g;
}
function shapeOf(b, seed) {
  if (b.shape === "arrokoth")
    return join(rough(new V(1.15, 0.55, 0.98), 0.03, 3).translate(-0.72, 0, 0), rough(new V(0.8, 0.5, 0.78), 0.04, 8).translate(1.02, 0.03, 0));
  if (b.shape === "duck")
    return join(rough(new V(1.08, 0.62, 0.9), 0.07, 5).translate(-0.3, -0.25, 0), rough(new V(0.68, 0.62, 0.6), 0.07, 2).translate(0.72, 0.52, 0));
  const [x, y, z, n] = b.shape;
  return rough(new V(x, z, y).divideScalar(b.radius), n, seed);
}

/* ---------- building a body ---------- */
const kindOf = (b) => (b.hole ? 7 : b.group === "star" ? 0 : b.name === "Earth" ? 1 : ["Jupiter", "Saturn", "Uranus", "Neptune", "Venus"].includes(b.name) || b.gas ? 3 : 2);
const features = { herschel: 1, sponge: 2, patchwork: 3, canyon: 4 };
let count = 0;
function build(b) {
  const id = count++;
  b.R = b.radius / AU;
  b.pos = new V(); // true heliocentric position
  b.view = new V(); // where it is drawn (differs only in compact mode)
  b.p = new V(); // scene position this frame
  b.group3 = new T.Group();
  scene.add(b.group3);
  if (b.group === "craft") {
    b.group3.add(buildProbe(b.name, craftEnv));
    return;
  }
  const kind = kindOf(b);
  b.u = {
    surface: { value: b.gas ? load("jupiter.jpg") : kind === 0 ? sunMap : blank },
    under: { value: blank }, part: { value: 0 },
    cloud: { value: cloud }, night: { value: night }, ringMap: { value: b.rings === "saturn" ? ringMap : blank },
    sun: { value: new V(1, 0, 0) }, tint: { value: raw(b.color) },
    occ: { value: [0, 0, 0, 0].map(() => new T.Vector4()) },
    ring: { value: new T.Vector2(1.17, b.rings === "saturn" ? 2.32 : 0) }, ringN: { value: new V(0, 1, 0) }, ringO: { value: new V() }, ringR: { value: 1 },
    tick: { value: 0 }, kind: { value: kind }, ready: { value: b.gas || kind === 0 ? 1 : 0 }, sunSize: { value: 0.005 },
    bump: { value: kind === 2 ? 0.9 : 0 }, haze: { value: b.air ? 1 : 0 }, seed: { value: (id * 3.71) % 17 }, feature: { value: features[b.proc] || 0 },
    detail: { value: 0 }, blood: { value: b.name === "Moon" ? 1 : 0 }, speck: { value: 0 },
  };
  b.globe = new T.Mesh(balls[0], new T.ShaderMaterial({ vertexShader: S.bodyVertex, fragmentShader: S.bodyFragment, uniforms: b.u }));
  b.group3.add(b.globe);
  if (b.map && kind) b.u.surface.value = blank;
  if (b.air) {
    const [tint, H, power] = b.air;
    b.au = { center: { value: new V() }, sun: b.u.sun, tint: { value: raw(tint) }, R: { value: 1 }, H: { value: H }, power: { value: power }, shade: { value: 1 } };
    b.shell = new T.Mesh(balls[1], new T.ShaderMaterial({ vertexShader: S.airVertex, fragmentShader: S.airFragment, uniforms: b.au, transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
    b.shell.scale.setScalar(1 + H * 6.2);
    b.shell.renderOrder = 3;
    b.group3.add(b.shell);
  }
  if (b.rings) {
    const [a, z, tint, style] = { saturn: [1.17, 2.32, "#f0e2c8", 0], uranus: [1.6, 2.04, "#9fb4bd", 1], haumea: [2.86, 3.02, "#aeb6bd", 2] }[b.rings];
    b.ru = { map: { value: b.rings === "saturn" ? ringMap : blank }, center: { value: new V() }, sun: b.u.sun, normal: b.u.ringN, tint: { value: raw(tint) }, span: { value: new T.Vector2(a, z) }, R: { value: 1 }, style: { value: style }, sunSize: b.u.sunSize };
    b.ringMesh = new T.Mesh(new T.RingGeometry(a, z, 256, 1), new T.ShaderMaterial({ vertexShader: S.ringVertex, fragmentShader: S.ringFragment, uniforms: b.ru, side: T.DoubleSide, transparent: true, depthWrite: false }));
    b.ringMesh.rotation.x = -Math.PI / 2;
    b.ringMesh.renderOrder = 2;
    b.group3.add(b.ringMesh);
  }
  if (b.group === "star") {
    b.halo = sprite(halo, b.color, 0.95);
    b.halo.scale.setScalar(7);
    b.flare = sprite(mist, b.color, 0.42);
    b.flare.scale.setScalar(26);
    b.group3.add(b.halo, b.flare);
  }
  if (b.hole) {
    b.halo = sprite(mist, "#ff9b52", 0.9);
    b.halo.scale.setScalar(16);
    b.group3.add(b.halo);
  }
  if (b.tail) {
    b.coma = sprite(mist, b.color, 1);
    scene.add(b.coma);
    b.ion = tail(b.color, 1);
    b.dust = tail("#ffe3b8", 0.25);
  }
  if (b.plumes)
    b.jets = [...Array(7)].map((_, i) => {
      const j = tail("#cfe6ff", 0.6);
      j.aim = new V(Math.cos(i * 2.4) * 0.34, -1, Math.sin(i * 2.4) * 0.34).normalize();
      return j;
    });
}
function raw(c) {
  return new T.Color(c).convertLinearToSRGB();
}
const strip = (() => {
  const g = new T.BufferGeometry(), st = [], ix = [], n = 48, m = 8;
  for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) st.push((i / n) ** 1.5, (j / m) * 2 - 1);
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++) {
      const a = i * (m + 1) + j;
      ix.push(a, a + 1, a + m + 1, a + 1, a + m + 2, a + m + 1);
    }
  g.setAttribute("st", new T.Float32BufferAttribute(st, 2));
  g.setAttribute("position", new T.Float32BufferAttribute(new Float32Array((st.length / 2) * 3), 3));
  g.setIndex(ix);
  return g;
})();
function tail(color, streak) {
  const u = { at: { value: new V() }, dir: { value: new V(1, 0, 0) }, bend: { value: new V() }, len: { value: 1 }, wide: { value: 0.1 }, root: { value: 0 }, color: { value: raw(color) }, opacity: { value: 1 }, tick: { value: 0 }, streak: { value: streak } };
  const m = new T.Mesh(strip, new T.ShaderMaterial({ vertexShader: S.tailVertex, fragmentShader: S.tailFragment, uniforms: u, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending }));
  m.frustumCulled = false;
  m.u = u;
  scene.add(m);
  return m;
}
const craftEnv = probeEnv(renderer);
const beam = new T.DirectionalLight(0xfff5e4, 3.8);
const rimBeam = new T.DirectionalLight(0x88b4ff, 1.35);
const fillBeam = new T.HemisphereLight(0xb8ceef, 0x262018, 0.55);
scene.add(beam, beam.target, rimBeam, rimBeam.target, fillBeam);
bodies.forEach(build);
const distantStar = { name: "star", group: "star", radius: AU, color: "#ffd895" };
build(distantStar);

/* ---------- alien worlds: real planets, imagined surfaces ---------- */
let alive = true;
const farSun = () => {
  const b = { name: "star", group: "star", radius: AU, color: "#ffffff" };
  build(b);
  b.group3.visible = false;
  return b;
};
const alienSuns = [farSun(), farSun()];
const alien = (() => {
  const v3 = () => ({ value: new V() }), f = (x) => ({ value: x }), group = new T.Group();
  const u = { sun: v3(), sun2: v3(), a: v3(), b: v3(), c: v3(), life: v3(), light1: v3(), light2: v3(), style: f(1), seed: f(0), alive: f(1), cities: f(0), tick: f(0), second: f(0) };
  const globe = new T.Mesh(balls[2], new T.ShaderMaterial({ vertexShader: S.bodyVertex, fragmentShader: S.alienFragment, uniforms: u }));
  const au = { center: v3(), sun: u.sun, tint: v3(), R: f(1), H: f(0.02), power: f(1), shade: f(1) };
  const shell = new T.Mesh(balls[1], new T.ShaderMaterial({ vertexShader: S.airVertex, fragmentShader: S.airFragment, uniforms: au, transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
  shell.renderOrder = 3;
  const moons = [0, 1].map(() => {
    const mu = { ...Object.fromEntries(Object.entries(u).map(([k, x]) => [k, { value: x.value?.clone ? x.value.clone() : x.value }])), sun: u.sun };
    const m = new T.Mesh(balls[1], new T.ShaderMaterial({ vertexShader: S.bodyVertex, fragmentShader: S.alienFragment, uniforms: mu }));
    m.u = mu;
    group.add(m);
    return m;
  });
  group.add(globe, shell);
  group.visible = false;
  scene.add(group);
  return { group, globe, shell, moons, u, au };
})();
const vec = (out, color) => { const c = raw(color); return out.set(c.r, c.g, c.b); };
const alienView = [0.7, 0.12], alienFar = 60; // suns are drawn 60 planet radii out, at the size they would look
function drawAlien(w, scale, tick) {
  const { group, globe, shell, moons, u, au } = alien;
  group.visible = !!w;
  alienSuns.forEach((s, i) => (s.group3.visible = !!w && i < w.suns.length));
  if (!w) return;
  group.scale.setScalar(scale);
  // On a tall screen, bring suns that belong in the picture closer to the planet
  const [turn, height] = W < H && w.light[0] > 2.5 ? [lerp(w.light[0], Math.PI, 0.56), w.light[1] - 0.05] : w.light;
  const toSun = camDir(alienView[0] + turn, alienView[1] + height);
  // Two suns circle each other every 41 days, far enough apart to see
  const side = new V().crossVectors(up, toSun).normalize(), swing = ((time / DAY) % 41) / 41 * tau + 0.9;
  const spots = w.suns.map((_, i) => {
    const off = w.suns.length < 2 ? 0 : i ? 0.17 : -0.05;
    return toSun.clone().multiplyScalar(w.a + off * Math.sin(swing)).addScaledVector(side, off * Math.cos(swing));
  });
  w.suns.forEach(([radius, color], i) => {
    const s = alienSuns[i], far = spots[i].length(), size = (alienFar * radius * 0.00465) / far;
    s.group3.position.copy(spots[i]).normalize().multiplyScalar(alienFar * scale);
    s.group3.scale.setScalar(size * scale);
    s.globe.geometry = balls[1];
    s.u.tick.value = tick;
    s.u.tint.value.copy(raw(color));
    s.halo.material.color.set(color);
    s.flare.material.color.set(color);
    // Keep a small sun's glare visible and a huge one's in check
    s.flare.scale.setScalar(clamp(14 / size, 5, 60));
    s.flare.material.opacity = 0.4;
  });
  u.sun.value.copy(spots[0]).normalize();
  u.sun2.value.copy(spots[1] || spots[0]).normalize();
  u.second.value = spots[1] ? 1 : 0;
  vec(u.light1.value, w.suns[0][1]).lerp(new V(1, 1, 1), 0.62);
  vec(u.light2.value, (w.suns[1] || w.suns[0])[1]);
  w.colors.forEach((c, i) => vec(u["abc"[i]].value, c));
  vec(u.life.value, w.life || "#000");
  u.style.value = w.style;
  u.seed.value = w.seed;
  u.cities.value = w.cities || 0;
  u.tick.value = calm ? 0 : tick;
  u.alive.value = clamp(u.alive.value + (alive ? 0.03 : -0.03), 0, 1);
  // Worlds this close to a sun keep one face to it; the others turn
  globe.rotation.y = w.a > 0.2 && !calm ? tick * 0.012 : 0;
  const [tint, thick, power] = w.air;
  vec(au.tint.value, tint);
  au.H.value = thick;
  au.R.value = scale;
  au.power.value = power;
  shell.scale.setScalar(1 + thick * 6.2);
  moons.forEach((m, i) => {
    const k = w.neighbours?.[i];
    m.visible = !!k;
    if (!k) return;
    m.position.copy(camDir(alienView[0] + k[1], alienView[1] + k[2])).multiplyScalar(alienFar);
    m.scale.setScalar(k[0] * alienFar);
    vec(m.u.b.value, k[3]);
    vec(m.u.a.value, k[3]).multiplyScalar(0.6);
    vec(m.u.c.value, "#e8edf2");
    m.u.light1.value.copy(u.light1.value);
    m.u.style.value = 2;
    m.u.seed.value = 21 + i * 4;
    m.u.alive.value = 0;
  });
}

/* ---------- orbit ribbons ---------- */
const KX = [0, ...planets.map((p) => p.a), 68],
  KY = [0, ...planets.map((p) => p.compact / 0.79), 38];
let trueScale = true,
  paths = true,
  smalls = true;
const squash = { value: 0 };
function squeeze(v, out) {
  out.copy(v);
  if (trueScale) return out;
  const r = v.length();
  if (r < 1e-9) return out;
  let m = (KY[1] / KX[1]) * r;
  for (let i = 1; i < 9; i++)
    if (r > KX[i]) m = lerp(KY[i], KY[i + 1], Math.log(r / KX[i]) / Math.log(KX[i + 1] / KX[i]));
  if (r > KX[9]) m = KY[9] * (1 + 0.42 * Math.log(r / KX[9]));
  return out.multiplyScalar(m / r);
}
const ribbon = (() => {
  const g = new T.BufferGeometry(), s = [], side = [], ix = [], n = 420;
  for (let i = 0; i <= n; i++) {
    s.push((i / n) * 2 - 1, (i / n) * 2 - 1);
    side.push(-1, 1);
    if (i < n) ix.push(2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 1, 2 * i + 3, 2 * i + 2);
  }
  g.setAttribute("s", new T.Float32BufferAttribute(s, 1));
  g.setAttribute("side", new T.Float32BufferAttribute(side, 1));
  g.setAttribute("position", new T.Float32BufferAttribute(new Float32Array(s.length * 3), 3));
  g.setIndex(ix);
  return g;
})();
function track(color, warp) {
  const v3 = () => ({ value: new V() }), f = (x) => ({ value: x });
  const u = { A: v3(), B: v3(), at: v3(), helio: v3(), view: v3(), E: f(0), hyper: f(0), px: f(1), scale: f(1), warp: f(warp), reach: f(Math.PI), color: { value: raw(color) }, opacity: f(1), kx: f(KX), ky: f(KY), squash };
  const m = new T.Mesh(ribbon, new T.ShaderMaterial({ vertexShader: S.orbitVertex, fragmentShader: S.orbitFragment, uniforms: u, transparent: true, depthWrite: false, side: T.DoubleSide }));
  m.frustumCulled = false;
  m.renderOrder = 1;
  m.u = u;
  m.visible = false;
  scene.add(m);
  return m;
}
const lineColor = { planet: null, moon: "#9fb6d6", dwarf: "#a08fd0", comet: "#6fc9c4" };
bodies.forEach((b) => {
  if (b !== sun && b.group !== "craft") b.track = track(lineColor[b.group] || b.color, b.parent ? 0 : 1);
});
const aim = track("#efc990", 0); // preview in the sandbox

/* ---------- sandbox VFX: drop ring, slingshot vector, shockwaves, gravity well ---------- */
const dropRing = (() => {
  const pts = [];
  for (let i = 0; i <= 64; i++) {
    const a = (i / 64) * tau;
    pts.push(Math.cos(a), 0, Math.sin(a));
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
  const m = new T.Line(g, new T.LineBasicMaterial({ color: 0xefc990, transparent: true, opacity: 0.75, depthWrite: false }));
  m.visible = false;
  m.renderOrder = 4;
  scene.add(m);
  return m;
})();
const slingshotLine = (() => {
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(new Float32Array(6), 3));
  const m = new T.Line(g, new T.LineBasicMaterial({ color: 0xefc990, transparent: true, opacity: 0.9, depthWrite: false }));
  m.visible = false;
  m.frustumCulled = false;
  m.renderOrder = 4;
  scene.add(m);
  return m;
})();
const waveGeo = new T.PlaneGeometry(2, 2);
const shocks = [];
function spawnShock(posAU, color = "#efc990", maxAU = 0.8, duration = 1200) {
  const u = { color: { value: raw(color) }, opacity: { value: 1 } };
  const mesh = new T.Mesh(waveGeo, new T.ShaderMaterial({ vertexShader: S.waveVertex, fragmentShader: S.waveFragment, uniforms: u, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending }));
  mesh.rotation.x = -Math.PI / 2;
  mesh.renderOrder = 4;
  mesh.frustumCulled = false;
  scene.add(mesh);
  shocks.push({ mesh, u, pos: posAU.clone(), born: performance.now(), duration, maxAU });
}
let wellOn = false;
const wellMesh = (() => {
  const N = 40, span = 34, step = (span * 2) / N;
  const idx = [];
  for (let i = 0; i <= N; i++)
    for (let j = 0; j < N; j++) {
      const a = i * (N + 1) + j, b = a + 1;
      idx.push(a, b);
      const c = j * (N + 1) + i, d = c + (N + 1);
      idx.push(c, d);
    }
  const verts = (N + 1) * (N + 1);
  const base = new Float32Array(verts * 2);
  for (let i = 0; i <= N; i++)
    for (let j = 0; j <= N; j++) {
      const k = (i * (N + 1) + j) * 2;
      base[k] = -span + j * step;
      base[k + 1] = -span + i * step;
    }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(new Float32Array(verts * 3), 3));
  g.setAttribute("color", new T.Float32BufferAttribute(new Float32Array(verts * 3), 3));
  g.setIndex(idx);
  const m = new T.LineSegments(g, new T.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.42, depthWrite: false, blending: T.AdditiveBlending }));
  m.visible = false;
  m.frustumCulled = false;
  m.renderOrder = 0;
  m.base = base;
  m.verts = verts;
  scene.add(m);
  return m;
})();

/* ---------- light-speed pulse (1c wavefront) ---------- */
const C_AU_PER_MS = 1 / 499004.784;
let pulse = null;
const pulseGroup = (() => {
  const g = new T.Group();
  const u = { color: { value: raw("#f5d48a") }, opacity: { value: 0.9 } };
  const mat = new T.ShaderMaterial({ vertexShader: S.waveVertex, fragmentShader: S.waveFragment, uniforms: u, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending });
  const horiz = new T.Mesh(waveGeo, mat);
  horiz.rotation.x = -Math.PI / 2;
  const vert = new T.Mesh(waveGeo, mat);
  vert.material = mat.clone();
  vert.material.uniforms = { color: u.color, opacity: { value: 0.28 } };
  g.add(horiz, vert);
  g.visible = false;
  g.renderOrder = 4;
  g.u = u;
  g.vu = vert.material.uniforms;
  g.vert = vert;
  scene.add(g);
  return g;
})();

/* ---------- scale comparison ghost ---------- */
let compareOn = false;
const ghostGroup = (() => {
  const g = new T.Group();
  const gu = { surface: { value: blank }, tint: { value: raw("#efc990") }, textured: { value: 1 }, tick: { value: 0 } };
  const sphere = new T.Mesh(balls[1], new T.ShaderMaterial({ vertexShader: S.ghostVertex, fragmentShader: S.ghostFragment, uniforms: gu, transparent: true, depthWrite: false }));
  // Wireframe mountain peak for Mount Everest (height = 1 unit, centered vertically at 0)
  const peakGeo = new T.ConeGeometry(0.95, 1, 6, 2);
  const peakMat = new T.MeshBasicMaterial({ color: 0xefc990, wireframe: true, transparent: true, opacity: 0.65, depthWrite: false });
  const peak = new T.Mesh(peakGeo, peakMat);
  peak.visible = false;
  // Minimal glowing astronaut/human silhouette (total height = 1 unit, centered at 0)
  const human = new T.Group();
  const hMat = new T.MeshBasicMaterial({ color: 0xefc990, wireframe: true, transparent: true, opacity: 0.78, depthWrite: false });
  const hPart = (geo, x, y, z, rz = 0) => {
    const m = new T.Mesh(geo, hMat);
    m.position.set(x, y, z);
    m.rotation.z = rz;
    human.add(m);
  };
  hPart(new T.SphereGeometry(0.09, 10, 8), 0, 0.41, 0); // head
  hPart(new T.CylinderGeometry(0.085, 0.07, 0.32, 8), 0, 0.14, 0); // torso
  hPart(new T.CylinderGeometry(0.032, 0.026, 0.28, 6), -0.14, 0.12, 0, 0.22); // left arm
  hPart(new T.CylinderGeometry(0.032, 0.026, 0.28, 6), 0.14, 0.12, 0, -0.22); // right arm
  hPart(new T.CylinderGeometry(0.038, 0.03, 0.42, 6), -0.055, -0.25, 0, 0.06); // left leg
  hPart(new T.CylinderGeometry(0.038, 0.03, 0.42, 6), 0.055, -0.25, 0, -0.06); // right leg
  human.visible = false;
  // Subtle halo ring so microscopic Earth next to the Sun is still easy to spot
  const callout = new T.Line(dropRing.geometry, new T.LineBasicMaterial({ color: 0xefc990, transparent: true, opacity: 0.7, depthWrite: false }));
  callout.visible = false;
  g.add(sphere, peak, human, callout);
  g.visible = false;
  g.renderOrder = 4;
  g.sphere = sphere;
  g.peak = peak;
  g.human = human;
  g.callout = callout;
  g.u = gu;
  scene.add(g);
  return g;
})();

/* ---------- belts ---------- */
const belts = [];
function belt(color, px, list) {
  const g = new T.BufferGeometry();
  g.setAttribute("el", new T.Float32BufferAttribute(list.flatMap((e) => e.slice(0, 3)), 3));
  g.setAttribute("an", new T.Float32BufferAttribute(list.flatMap((e) => e.slice(3, 6)), 3));
  g.setAttribute("shade", new T.Float32BufferAttribute(list.map(() => Math.random() ** 2), 1));
  g.setAttribute("position", new T.Float32BufferAttribute(new Float32Array(list.length * 3), 3));
  const u = { target: { value: new V() }, days: { value: 0 }, scale: { value: 1 }, px: { value: px }, color: { value: raw(color) }, opacity: { value: 1 }, kx: { value: KX }, ky: { value: KY }, squash };
  const m = new T.Points(g, new T.ShaderMaterial({ vertexShader: S.beltVertex, fragmentShader: S.dotFragment, uniforms: u, transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
  m.frustumCulled = false;
  m.u = u;
  m.base = px;
  scene.add(m);
  belts.push(m);
}
const R = Math.random,
  bell = () => (R() + R() + R() + R() - 2) * 0.86,
  rayleigh = (s) => s * Math.sqrt(-2 * Math.log(1 - R()));
{
  const main = [];
  while (main.length < 7000) {
    const a = 2.08 + R() * 1.2 + (R() < 0.1 ? 0.15 : 0);
    // Jupiter clears the Kirkwood gaps
    if ([[2.5, 0.022], [2.825, 0.018], [2.958, 0.014], [3.28, 0.04]].some(([c, w]) => Math.abs(a - c) < w)) continue;
    main.push([a, Math.min(0.32, rayleigh(0.1)), rayleigh(0.11), R() * tau, R() * tau, R() * tau]);
  }
  belt("#d8b98e", 1, main);
  const lead = [];
  for (let i = 0; i < 1500; i++) {
    const node = R() * tau, peri = R() * tau, L = 34.4 * rad + (i % 5 < 3 ? 1 : -1) * 60 * rad + bell() * 0.24;
    lead.push([5.2026, rayleigh(0.05), rayleigh(0.16), node, peri, L - node - peri]);
  }
  belt("#b7a08c", 1, lead);
  const far = [];
  for (let i = 0; i < 5200; i++) {
    const k = R(), spread = k > 0.86;
    const a = k < 0.24 ? 39.4 + bell() * 0.3 : spread ? 48 + R() * 40 : 42 + R() * 5.6;
    far.push([a, spread ? clamp(1 - (33 + R() * 6) / a, 0.05, 0.6) : k < 0.24 ? 0.1 + R() * 0.2 : rayleigh(0.05), rayleigh(spread ? 0.25 : k > 0.55 ? 0.05 : 0.19), R() * tau, R() * tau, R() * tau]);
  }
  belt("#8ba6d8", 1, far);
}
const debris = (() => {
  const n = 900, g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(new Float32Array(n * 3), 3));
  const u = { target: { value: new V() }, scale: { value: 1 }, px: { value: 1 }, color: { value: raw("#e6c79c") }, opacity: { value: 0.75 } };
  const m = new T.Points(g, new T.ShaderMaterial({ vertexShader: S.debrisVertex, fragmentShader: S.dotFragment, uniforms: u, transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
  m.frustumCulled = false;
  m.visible = false;
  m.u = u;
  m.n = n;
  scene.add(m);
  return m;
})();

/* ---------- sky ---------- */
const catalog = await (await fetch("stars.json")).json();
const coords = [], rgb = [], bright = [];
const starPosById = new Map();
for (const [id, ra, dec, mag, bv] of catalog) {
  const v = eq({ x: Math.cos(dec * rad) * Math.cos(ra * rad), y: Math.cos(dec * rad) * Math.sin(ra * rad), z: Math.sin(dec * rad) });
  starPosById.set(id, v.clone());
  const s = stars.find((x) => x[0] === id);
  if (s) s.dir = v.clone();
  coords.push(...v.multiplyScalar(20).toArray());
  rgb.push(...raw(bv > 1.4 ? "#ffb070" : bv > 0.9 ? "#ffd2a0" : bv > 0.5 ? "#fff0dc" : bv > 0.1 ? "#eef3ff" : "#b4d2ff").toArray());
  bright.push(mag);
}
for (const w of aliens) {
  const [ra, dec] = w.at.map((x) => x * rad);
  const s = [0, w.name, "Alien world", w.ly, 0, w.suns[0][1], w.known];
  s.world = w;
  s.dir = eq({ x: Math.cos(dec) * Math.cos(ra), y: Math.cos(dec) * Math.sin(ra), z: Math.sin(dec) });
  stars.push(s);
}
const points = new T.BufferGeometry();
for (const [k, a, n] of [["position", coords, 3], ["color", rgb, 3], ["mag", bright, 1]]) points.setAttribute(k, new T.Float32BufferAttribute(a, n));
const sm = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { power: { value: 1 }, px: { value: 1 }, tick: { value: 0 } }, vertexShader: S.starVertex, fragmentShader: S.starFragment });
sky.add(new T.Points(points, sm));

/* ---------- constellations & Earth POV horizon ---------- */
let showConstellations = true, activeConst = -1, skyHorizon = false;
let obsLat = 40, obsLon = -(new Date().getTimezoneOffset() / 4);
const allConstVerts = [];
constellations.forEach((c) => {
  const pts = [], seen = new Set(), sum = new V();
  for (const [a, b] of c.lines) {
    const va = starPosById.get(a), vb = starPosById.get(b);
    if (!va || !vb) continue;
    pts.push(va.x * 20, va.y * 20, va.z * 20, vb.x * 20, vb.y * 20, vb.z * 20);
    allConstVerts.push(va.x * 20, va.y * 20, va.z * 20, vb.x * 20, vb.y * 20, vb.z * 20);
    if (!seen.has(a)) (seen.add(a), sum.add(va));
    if (!seen.has(b)) (seen.add(b), sum.add(vb));
  }
  c.dir = sum.normalize();
  let maxAng = 0;
  for (const id of seen) {
    const a = Math.acos(clamp(c.dir.dot(starPosById.get(id)), -1, 1));
    if (a > maxAng) maxAng = a;
  }
  c.span = maxAng / rad;
  c.verts = new Float32Array(pts);
});
const constLinesAll = (() => {
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(allConstVerts, 3));
  const m = new T.LineSegments(g, new T.LineBasicMaterial({ color: 0x8fb4eb, transparent: true, opacity: 0.28, depthWrite: false }));
  m.visible = false;
  sky.add(m);
  return m;
})();
const constLinesActive = (() => {
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(new Float32Array(6), 3));
  const m = new T.LineSegments(g, new T.LineBasicMaterial({ color: 0xefc990, transparent: true, opacity: 0.92, depthWrite: false }));
  m.visible = false;
  sky.add(m);
  return m;
})();
const horizonGroup = (() => {
  const g = new T.Group();
  // Shaded lower hemisphere (below Earth's local horizon)
  const dome = new T.Mesh(
    new T.SphereGeometry(19.2, 48, 24, 0, tau, Math.PI / 2, Math.PI / 2),
    new T.MeshBasicMaterial({ color: 0x030710, transparent: true, opacity: 0.78, side: T.BackSide, depthWrite: false }),
  );
  // Subtle golden horizon ring
  const ringPts = [];
  for (let i = 0; i <= 96; i++) {
    const a = (i / 96) * tau;
    ringPts.push(Math.cos(a) * 19.5, 0, Math.sin(a) * 19.5);
  }
  const rg = new T.BufferGeometry();
  rg.setAttribute("position", new T.Float32BufferAttribute(ringPts, 3));
  const ring = new T.Line(rg, new T.LineBasicMaterial({ color: 0xefc990, transparent: true, opacity: 0.5, depthWrite: false }));
  g.add(dome, ring);
  g.visible = false;
  sky.add(g);
  return g;
})();
function earthBasis(ms) {
  const lst = ((window.Astronomy.SiderealTime(new Date(ms)) * 15 + obsLon) * rad);
  const lat = obsLat * rad;
  const zenith = eq({ x: Math.cos(lat) * Math.cos(lst), y: Math.cos(lat) * Math.sin(lst), z: Math.sin(lat) }).normalize();
  const east = eq({ x: -Math.sin(lst), y: Math.cos(lst), z: 0 }).normalize();
  const north = eq({ x: -Math.sin(lat) * Math.cos(lst), y: -Math.sin(lat) * Math.sin(lst), z: Math.cos(lat) }).normalize();
  return { zenith, east, north };
}
const compassDirs = ["North", "Northeast", "East", "Southeast", "South", "Southwest", "West", "Northwest"];
function altAzOf(dir, ms) {
  const { zenith, east, north } = earthBasis(ms);
  const alt = Math.asin(clamp(dir.dot(zenith), -1, 1)) / rad;
  const az = ((Math.atan2(dir.dot(east), dir.dot(north)) / rad) + 360) % 360;
  return { alt, az, compass: compassDirs[Math.round(az / 45) % 8] };
}
const milky = new T.Mesh(new T.SphereGeometry(40, 72, 48), new T.MeshBasicMaterial({ map: load("milky_way_glow.png"), side: T.DoubleSide, transparent: true, depthWrite: false, color: 0xffffff }));
{
  // The texture is in galactic coordinates with north at the bottom
  const dir = (ra, dec) => eq({ x: Math.cos(dec * rad) * Math.cos(ra * rad), y: Math.cos(dec * rad) * Math.sin(ra * rad), z: Math.sin(dec * rad) }),
    center = dir(266.405, -28.936), south = dir(192.8595, 27.1283).negate();
  milky.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(center, south, new V().crossVectors(center, south)));
}
milky.material.map.colorSpace = T.SRGBColorSpace;
milky.renderOrder = -1;
sky.add(milky);

/* ---------- time ---------- */
let time = Date.now(), live = true, run = true, sign = 1, rate = 1;
// Until someone touches the clock, time runs fast in the overview and slower up close
let auto = !calm;
function pace() {
  if (!auto || sandbox) return;
  live = false;
  run = true;
  sign = 1;
  rate = focus ? 3600 : 604800;
  tickControls();
}
const lo = Date.UTC(1900, 0), hi = Date.UTC(2101, 0) - 1;
const clock = $("#stamp"), slider = $("#time");

/* ---------- camera ---------- */
let W, H, mobile, lens, skyMode = false, sandbox = null, focus = null, starFocus = -1;
const eye = { T: new V(), D: 30, yaw: 0.67, pitch: 0.5, vy: 0, vp: 0, shiftX: 0, shiftY: 0 };
let wantD = 30, flight = null, fov = FOV;
// What the overview orbits: the Sun, or whatever swallowed it
const hub = () => (sandbox && sun.asleep ? sandbox.star().body : sun);
const closeUp = () => (skyMode ? starFocus >= 0 : !!focus);
const narrow = () => (W < H ? (H / W) * 0.72 : 1);
const frames = { inner: [5.2, 0.62], outer: [84, 0.56], beyond: [175, 0.42], home: [19, 0.4] };
let frameName = "home";
const heading = (v) => [Math.atan2(v.x, v.z), Math.asin(clamp(v.y / v.length(), -1, 1))];
const camDir = (yaw, pitch) => new V(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));

function pathBetween(w0, w1, d) {
  const q = 1.55, q2 = q * q;
  if (d < 1e-7 * Math.min(w0, w1)) {
    const L = Math.log(w1 / w0);
    return { S: Math.abs(L) / q, at: (k) => [k, 1 - k, w0 * Math.exp(L * k)] };
  }
  const b0 = (w1 * w1 - w0 * w0 + q2 * q2 * d * d) / (2 * w0 * q2 * d),
    b1 = (w1 * w1 - w0 * w0 - q2 * q2 * d * d) / (2 * w1 * q2 * d),
    r0 = -Math.asinh(b0), r1 = -Math.asinh(b1), S = (r1 - r0) / q;
  return {
    S,
    at(k) {
      const s = S * k, z = S - s;
      return [
        ((w0 / (q2 * d)) * Math.sinh(q * s)) / Math.cosh(q * s + r0),
        ((w1 / (q2 * d)) * Math.sinh(q * z)) / Math.cosh(q * z - r1),
        k < 0.5 ? (w0 * Math.cosh(r0)) / Math.cosh(q * s + r0) : (w1 * Math.cosh(r1)) / Math.cosh(q * z - r1),
      ];
    },
  };
}
function fly(from, D, yaw, pitch, quick) {
  let dy = yaw - eye.yaw;
  dy -= tau * Math.round(dy / tau);
  const to = focus || hub();
  // Leave from wherever the camera is now, measured from the body it was following
  const offset = eye.T.clone().sub((from || hub()).view);
  const span = pathBetween(eye.D, D, to.view.distanceTo(eye.T) || 0).S;
  flight = { from: from || hub(), offset, D0: eye.D, D1: D, y0: eye.yaw, dy, p0: eye.pitch, dp: pitch - eye.pitch, t: 0, ms: calm || quick ? 1 : clamp(650 + span * 145, 950, 2600) };
  wantD = D;
  eye.vy = eye.vp = 0;
}
const restDist = (b) => {
  if (b.group === "craft") return b.R * (mobile ? 8.5 : 5.2);
  if (b.tail && b.pos.length() < 3.4) return 0.55 * b.tail * narrow();
  const k = b.rings === "saturn" ? 8.4 : b.rings ? 7.6 : b.group === "star" ? 7.5 : 5.3;
  return b.R * k * (W < H ? (b.rings ? 1.75 : 1.4) : 1);
};
function approach(b) {
  // Stand on the sunlit side; for a moon, keep its planet in the background
  const toSun = b.pos.clone().negate().normalize();
  if (b === sun) return [0.7, 0.12];
  let [y, p] = heading(toSun);
  if (b.host) {
    const out = b.pos.clone().sub(b.host.pos).normalize();
    const v = out.multiplyScalar(0.95).add(toSun.clone().multiplyScalar(0.85));
    if (v.length() > 0.35) {
      [y, p] = heading(v);
      return [y - 0.16, clamp(p + 0.1, -1.2, 1.2)];
    }
  }
  if (b.rings === "saturn") {
    // Look at the side of the rings the Sun is on
    const n = spinOf(b, time)[1], lit = Math.sign(toSun.dot(n)) || 1;
    const flat = toSun.addScaledVector(n, -toSun.dot(n)).normalize().applyAxisAngle(n, 0.8);
    return heading(flat.multiplyScalar(Math.cos(0.36)).addScaledVector(n, lit * Math.sin(0.36)));
  }
  return [y + 0.86, clamp(p + 0.17, -1.3, 1.3)];
}
function home(quick, from = focus) {
  if (skyMode) {
    fov = starFocus >= 0 ? FOV : mobile ? 88 : 68;
    if (starFocus >= 0) {
      eye.T.set(0, 0, 0);
      eye.D = 14;
      wantD = W < H ? 9.5 : 6.6;
      [eye.yaw, eye.pitch] = [0.7, 0.12];
    } else {
      [eye.yaw, eye.pitch] = heading(eq({ x: Math.cos(87 * rad), y: Math.sin(87 * rad), z: -0.08 }).negate());
    }
    flight = null;
    return;
  }
  fov = FOV;
  if (focus) return fly(from, restDist(focus), ...approach(focus), quick);
  const [D, pitch] = trueScale ? frames[frameName] : [frameName === "inner" ? 26 : frameName === "beyond" ? 100 : 68, 0.72];
  fly(from, D * narrow(), focus === from ? eye.yaw : 0.67 + tau * Math.round((eye.yaw - 0.67) / tau), mobile ? Math.max(pitch, 0.75) : pitch, quick);
}

/* ---------- navigation ---------- */
const list = $("#list"), panel = $("article"), labels = $("#labels");
const title = (b) => b.full || b.name;
const chip = (b) =>
  b.thumb !== undefined
    ? `<i style="background:url(maps/thumbs.jpg) ${(b.thumb / 25) * 100}% 0/2600% 100%"></i>`
    : `<i class="${b.group}" style="--c:${b.color}"></i>`;
function tag(b, text = b.name) {
  const l = document.createElement("button");
  l.textContent = text;
  l.className = b.group || "";
  l.hidden = true;
  l.setAttribute("aria-hidden", "true");
  labels.append(l);
  return l;
}
function setLabelVisible(el, show) {
  el.hidden = !show;
  if (show) el.removeAttribute("aria-hidden");
  else el.setAttribute("aria-hidden", "true");
}
const ghostTag = tag({ group: "ghost-tag" }, "");
const compassLabels = ["N", "E", "S", "W"].map((d) => tag({ group: "compass" }, d));
const constLabels = constellations.map((c, i) => {
  const l = tag({ group: "constellation" }, c.name);
  l.onclick = () => selectConstellation(i);
  return l;
});
bodies.forEach((b) => {
  b.label = tag(b);
  b.label.onclick = () => visit(b);
});
const starLabels = stars.map((s, i) => {
  const l = tag({}, s[1]);
  // On screen: go there. At the edge: turn the sky until it comes into view.
  l.onclick = () => turnTo(i, !l.classList.contains("far"));
  l.ring = document.createElement("div");
  l.ring.className = s.world ? "ring alien" : "ring";
  if (s.world) l.classList.add("alien");
  l.ring.hidden = true;
  labels.append(l.ring);
  return l;
});
let turning = null;
function turnToDir(dir, targetFov, onDone) {
  const [yaw, pitch] = heading(dir.clone().negate());
  let dy = yaw - eye.yaw;
  dy -= tau * Math.round(dy / tau);
  eye.vy = eye.vp = 0;
  const turn = Math.hypot(dy, pitch - eye.pitch);
  if (targetFov) fov = targetFov;
  turning = { t: 0, y0: eye.yaw, dy, p0: eye.pitch, dp: pitch - eye.pitch, ms: calm ? 1 : 450 + turn * 420, onDone };
}
function turnTo(i, enter) {
  turnToDir(stars[i].dir, null, () => enter && visitStar(i));
}
function selectConstellation(i) {
  activeConst = i;
  constLabels.forEach((l, k) => l.classList.toggle("active", k === i));
  list.querySelectorAll("[data-const]").forEach((b) => b.classList.toggle("active", +b.dataset.const === i));
  if (i < 0) {
    $("#sky-card").hidden = true;
    constLinesActive.visible = false;
    return;
  }
  const c = constellations[i];
  constLinesActive.geometry.setAttribute("position", new T.Float32BufferAttribute(c.verts, 3));
  constLinesActive.geometry.computeBoundingSphere();
  if (!showConstellations) {
    showConstellations = true;
    skyControls();
  }
  $("#sky-card-meta").textContent = `${c.meaning} · ${c.season}`;
  $("#sky-card-name").textContent = c.name;
  $("#sky-card-tip").textContent = c.tip;
  const starIdx = c.star ? stars.findIndex((s) => s[1] === c.star) : -1;
  const starBtn = $("#sky-card-star");
  if (starIdx >= 0) {
    starBtn.hidden = false;
    starBtn.textContent = `Visit ${c.star} →`;
    starBtn.onclick = () => turnTo(starIdx, true);
  } else starBtn.hidden = true;
  $("#sky-card").hidden = false;
  updateConstCardAlt();
  const targetFov = clamp(c.span * 2.9 + 18, 34, mobile ? 86 : 72);
  turnToDir(c.dir, targetFov);
  sound.chime(0.35 + (i % 7) * 0.09, 0.1);
}
function updateConstCardAlt() {
  const el = $("#sky-card-alt"), rise = $("#sky-card-rise");
  if (activeConst < 0 || !skyHorizon || !skyMode || starFocus >= 0) {
    el.hidden = rise.hidden = true;
    return;
  }
  const c = constellations[activeConst], { alt, compass } = altAzOf(c.dir, time);
  el.hidden = false;
  if (alt >= 0) {
    el.classList.remove("below");
    el.textContent = `Visible now · Look ${compass} · ${Math.round(alt)}° up`;
    rise.hidden = true;
  } else {
    el.classList.add("below");
    el.textContent = `Below your horizon (${Math.round(alt)}°)`;
    rise.hidden = false;
  }
}
// The part of the sky not covered by controls
const clearSky = () => (mobile ? [52, 150, W - 52, H - 275] : [290, 120, W - 110, H - 165]);
function skyMarks(shown) {
  const [l, t, r, b] = clearSky(), placed = [];
  stars.forEach((s, i) => {
    const el = starLabels[i], v = tmp.copy(s.dir).multiplyScalar(20).applyMatrix4(scam.matrixWorldInverse), front = v.z < 0;
    const dx = v.x, dy = -v.y;
    v.applyMatrix4(scam.projectionMatrix);
    const x = ((v.x + 1) * W) / 2, y = ((1 - v.y) * H) / 2;
    const seen = front && x > l - 10 && x < r + 30 && y > t - 15 && y < b + 10;
    el.classList.toggle("far", !seen);
    el.ring.hidden = !seen;
    if (seen) {
      el.ring.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`;
      const h = { star: i, x, y, r: 16, z: 1, l: el, order: i };
      hits.push(h);
      shown.push(h);
      return;
    }
    if (s.world) return; // no arrows for alien worlds: the list turns the sky to them
    // Follow the direction to the star until it meets the edge
    const cx = (l + r) / 2, cy = (t + b) / 2, n = Math.hypot(dx, dy) || 1,
      k = Math.min((r - l) / 2 / Math.max(Math.abs(dx / n), 1e-6), (b - t) / 2 / Math.max(Math.abs(dy / n), 1e-6));
    placed.push({ el, x: cx + (dx / n) * k, y: cy + (dy / n) * k, a: Math.atan2(dy, dx) });
  });
  placed.sort((a, b) => a.y - b.y || a.x - b.x);
  placed.forEach((p, i) => {
    if (!mobile && activeConst >= 0 && p.x > W - 430 && p.y > H - 400) p.x = W - 445;
    const down = p.y < H / 2 ? 1 : -1;
    const onEdgeY = Math.abs(p.y - b) < 30 || Math.abs(p.y - t) < 30;
    for (let n = 0; n < 9 && placed.some((q, j) => j < i && Math.abs(q.x - p.x) < 146 && Math.abs(q.y - p.y) < 30); n++) {
      if (onEdgeY) p.y -= 31 * (p.y > H / 2 ? 1 : -1);
      else p.y += 30 * down;
    }
    p.el.style.setProperty("--a", p.a + "rad");
    p.el.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) translate(${p.x > (l + r) / 2 ? "-80%" : "-20%"},-50%)`;
    setLabelVisible(p.el, true);
  });
}
let worldsFirst = true;
function menu() {
  list.replaceChildren();
  if (skyMode) {
    const cd = document.createElement("details");
    cd.open = true;
    cd.innerHTML = "<summary>Constellations</summary>";
    constellations.forEach((c, i) => {
      const b = document.createElement("button");
      b.dataset.const = i;
      b.classList.toggle("active", i === activeConst);
      b.innerHTML = `<span>${c.name}</span><em>${c.season}</em>`;
      b.onclick = () => selectConstellation(i);
      cd.append(b);
    });
    cd.open = mobile || !worldsFirst;
    const ad = document.createElement("details");
    ad.open = mobile || worldsFirst;
    ad.innerHTML = "<summary>Alien worlds</summary>";
    const sd = document.createElement("details");
    sd.open = mobile;
    sd.innerHTML = "<summary>Bright stars</summary>";
    stars.forEach((s, i) => {
      const b = document.createElement("button");
      b.innerHTML = `<i class="point" style="--c:${s[5]}"></i>${s[1]}`;
      b.onclick = () => turnTo(i, true);
      (s.world ? ad : sd).append(b);
      if (s.world) b.firstChild.style = `--c:${s.world.life || s.world.colors[s.world.style === 4 ? 2 : 0]}`, (b.firstChild.className = "");
    });
    for (const d of [ad, cd, sd]) {
      d.ontoggle = () => {
        if (d.open && !mobile) list.querySelectorAll("details").forEach((o) => o !== d && (o.open = false));
      };
      list.append(d);
    }
    return;
  }
  const groups = [["Planets", [sun, ...planets]], ["Dwarf planets and asteroids", bodies.filter((b) => b.group === "dwarf")], ["Comets and visitors", bodies.filter((b) => b.group === "comet")], ["Spacecraft", bodies.filter((b) => b.group === "craft")]];
  groups.forEach(([name, items], k) => {
    const d = document.createElement("details");
    d.open = !k || mobile;
    d.innerHTML = `<summary>${name}</summary>`;
    for (const b of items) {
      const e = document.createElement("button"), n = kids(b).length;
      e.innerHTML = chip(b) + `<span>${b.name}</span>` + (n ? `<em title="Moons to visit">${n}</em>` : "");
      e.onclick = () => visit(b);
      d.append(e);
    }
    d.ontoggle = () => {
      if (d.open && !mobile) list.querySelectorAll("details").forEach((o) => o !== d && (o.open = false));
    };
    list.append(d);
  });
  const s = document.createElement("button");
  s.id = "surprise";
  s.innerHTML = "<i></i>Surprise me";
  s.onclick = surprise;
  const far = document.createElement("button");
  far.id = "far-worlds";
  far.innerHTML = "<i></i>Alien worlds";
  far.onclick = () => {
    worldsFirst = true;
    switchMap(true);
    const near = stars.findIndex((x) => x.world);
    turnTo(near, true);
  };
  list.append(s, far);
}
let recent = [];
function surprise() {
  const pool = bodies.filter((b) => b.group !== "star" && b.group !== "planet" && !recent.includes(b) && !b.orbit?.hidden);
  const b = pool[Math.floor(Math.random() * pool.length)];
  recent = [b, ...recent].slice(0, 20);
  visit(b);
}
function address() {
  const q = skyMode ? (starFocus >= 0 ? "?star=" + encodeURIComponent(stars[starFocus][1]) : "") : focus && !focus.thrown ? "?planet=" + encodeURIComponent(focus.name) : "";
  history.replaceState(null, "", location.pathname + q);
}
function tips(text) {
  $("#tip").textContent = text || (closeUp() ? "Drag to look around   ·   Scroll or pinch to zoom   ·   Esc to go back" : skyMode ? mobile ? "Tap an arrow to turn toward a star" : "Select a circled star to visit it   ·   Arrows point to more   ·   Drag to look around" : "Drag to orbit   ·   Scroll to zoom   ·   Select a world to fly there");
}
function chrome() {
  const close = closeUp();
  document.body.className = (close ? "close" : "") + (sandbox ? " playing" : "") + (skyMode ? " skies" : "");
  panel.hidden = !close;
  list.hidden = close || !!sandbox;
  $("#modes").hidden = close || skyMode || !!sandbox;
  $("#sky-modes").hidden = !skyMode || close;
  $("#sky-card").hidden = !skyMode || close || activeConst < 0;
  $("#sandbox").hidden = !sandbox || close;
  $("#ruler").hidden = skyMode;
  $("#sky").classList.toggle("active", skyMode);
  $("#play-god").classList.toggle("active", !!sandbox);
  $("#system").classList.toggle("active", !skyMode && !sandbox);
  tips();
  address();
  pace();
}
let stats = "";
function describe(name, kind, copy, link) {
  $("#kind").textContent = kind;
  $("h1").textContent = name;
  $("h1").classList.toggle("long", name.length > 11);
  $("#copy").textContent = copy;
  $("#more").href = link;
  panel.scrollTop = 0;
  panel.classList.remove("arrive");
  void panel.offsetWidth;
  panel.classList.add("arrive");
  stats = "";
}
function compareMeta(b) {
  if (!b) return null;
  if (b.name === "Earth") return { kind: "sphere", label: "Moon", hide: "Moon", radius: 1737.4, map: "maps/moon.jpg", tint: "#d8d0c4" };
  if (b.radius >= 50) return { kind: "sphere", label: "Earth", hide: "Earth", radius: 6371, map: "earth_daymap.jpg", tint: "#72bdff" };
  if (b.radius >= 0.05) return { kind: "peak", label: "Mt. Everest", hide: "Mt. Everest", radius: 4.424, height: 8.848, tint: "#efc990" };
  return { kind: "human", label: "a human", hide: "human", radius: 0.000875, height: 0.00175, tint: "#efc990" };
}
function updateCompareUI() {
  const btn = $("#compare"), note = $("#compare-note");
  if (!focus || skyMode) {
    btn.hidden = note.hidden = true;
    return;
  }
  const m = compareMeta(focus);
  btn.hidden = false;
  btn.classList.toggle("active", compareOn);
  btn.textContent = compareOn ? `Hide ${m.hide}` : `Compare with ${m.label}`;
  if (!compareOn) {
    note.hidden = true;
    return;
  }
  note.hidden = false;
  if (m.kind === "sphere") {
    const ratio = focus.radius / m.radius;
    const vol = ratio ** 3;
    note.textContent =
      ratio >= 1.05
        ? `${focus.name} is ${fmt(ratio, ratio < 10 ? 2 : 1)}× wider than ${m.label}${vol < 2e6 ? ` (~${fmt(vol, 0)}× the volume)` : ""}.`
        : `${focus.name} is ${fmt(ratio, ratio < 0.1 ? 3 : 2)}× ${m.label}’s width (${fmt(1 / ratio, 1)}× smaller).`;
  } else if (m.kind === "peak") {
    const ratio = (focus.radius * 2) / m.height;
    note.textContent = `${focus.name} is ${fmt(focus.radius * 2, 1)} km across — ${fmt(ratio, 2)}× the height of Mount Everest (8.85 km).`;
  } else {
    note.textContent = `${focus.name}’s antenna dish is ${fmt(focus.radius * 2000, 1)} m wide — shown beside a 1.75 m astronaut.`;
  }
}
function updatePhotoUI(b) {
  const fig = $("#photo"), p = b?.photo;
  if (!p) {
    fig.hidden = true;
    return;
  }
  fig.hidden = false;
  const img = $("#photo-img");
  img.src = p.src;
  img.alt = p.title;
  img.style.objectPosition = p.spot ? `${p.spot[0]}% ${p.spot[1]}%` : "center";
  $("#photo-title").textContent = p.title;
  $("#photo-sub").textContent = `${p.date} · Click to inspect`;
  const spot = $("#photo-spot");
  spot.hidden = !p.spot;
  if (p.spot) {
    spot.style.left = p.spot[0] + "%";
    spot.style.top = p.spot[1] + "%";
  }
}
on("#photo-open", () => {
  const p = focus?.photo;
  if (!p) return;
  $("#pb-title").textContent = p.title;
  $("#pb-date").textContent = p.date;
  $("#pb-img").src = p.src;
  $("#pb-img").alt = p.title;
  $("#pb-caption").textContent = p.caption;
  $("#pb-credit").textContent = p.credit;
  const spot = $("#pb-spot"), btn = $("#pb-locate");
  spot.hidden = true;
  btn.classList.remove("active");
  if (p.spot) {
    btn.hidden = false;
    btn.textContent = `Point out ${p.spotLabel || "it"}`;
    spot.style.left = p.spot[0] + "%";
    spot.style.top = p.spot[1] + "%";
    spot.querySelector("i").textContent = p.spotLabel || "";
  } else {
    btn.hidden = true;
  }
  $("#photobox").showModal();
  sound.chime(0.7, 0.08);
});
on("#pb-locate", () => {
  const p = focus?.photo;
  if (!p?.spot) return;
  const spot = $("#pb-spot"), btn = $("#pb-locate");
  const show = spot.hidden;
  spot.hidden = !show;
  btn.classList.toggle("active", show);
  btn.textContent = show ? `Hide ${p.spotLabel || "marker"}` : `Point out ${p.spotLabel || "it"}`;
});
function visit(b, camera) {
  if (skyMode) switchMap(false);
  const from = focus;
  focus = b || null;
  compareOn = false;
  if (b) {
    if (!sandbox && b.group !== "planet" && b.group !== "star" && !b.host && !smalls) toggleSmalls();
    describe(title(b), b.type, b.text, b.group === "planet" || b === sun ? `https://science.nasa.gov/${b.name.toLowerCase()}/` : "https://en.wikipedia.org/wiki/" + (b.link || (b.host ? b.name + "_(moon)" : { Pluto: "Pluto", Ceres: "Ceres_(dwarf_planet)", Vesta: "4_Vesta", Pallas: "2_Pallas", Arrokoth: "486958_Arrokoth", Sedna: "Sedna_(dwarf_planet)" }[b.name] || b.name)));
    $("#more").hidden = !!b.thrown;
    $("#back").textContent = "←  " + (b.host ? b.host.name : sandbox ? "Sandbox" : "Solar system");
    $("#clouds").hidden = !b.under;
    $("#clouds").textContent = b.parting ? "Bring back the clouds" : "Part the clouds";
    $("#send-pulse").hidden = !!sandbox;
    $("#send-pulse").classList.toggle("active", !!(pulse && pulse.origin === b));
    $("#send-pulse").textContent = pulse && pulse.origin === b ? "Stop light pulse" : "Send light pulse";
    updatePhotoUI(b);
    updateCompareUI();
    const family = b.host ? kids(b.host).filter((m) => m !== b) : kids(b);
    $("#moons").replaceChildren();
    if (family.length) {
      const h = document.createElement("h3");
      h.textContent = b.host ? "Nearby moons" : family.length > 1 ? "Moons" : "Moon";
      $("#moons").append(h);
      for (const m of family) {
        const e = document.createElement("button");
        e.innerHTML = chip(m) + m.name;
        e.onclick = () => visit(m);
        $("#moons").append(e);
      }
    }
    sound.chime(clamp(Math.log10(Math.max(b.radius, 0.001) + 1) / 6, 0.1, 0.9), 0.1);
  } else {
    updatePhotoUI(null);
    updateCompareUI();
  }
  chrome();
  camera ? camera(from) : home(false, from);
}
function visitStar(i) {
  const last = starFocus;
  starFocus = i;
  if (i >= 0) {
    const s = stars[i];
    const w = s.world;
    describe(s[1], s[2], s[6], w ? "https://exoplanetarchive.ipac.caltech.edu/overview/" + w.link : "https://simbad.cds.unistra.fr/simbad/sim-id?Ident=HIP+" + s[0]);
    $("#back").textContent = "←  All stars";
    $("#moons").replaceChildren();
    if (w) {
      $("#guess span").textContent = w.guess;
      $("#life").hidden = !w.life;
      // Hop straight to the other worlds
      const h = document.createElement("h3");
      h.textContent = "More alien worlds";
      $("#moons").append(h);
      stars.forEach((o, k) => {
        if (!o.world || k === i) return;
        const b = document.createElement("button");
        b.innerHTML = `<i style="--c:${o.world.life || o.world.colors[o.world.style === 4 ? 2 : 0]}"></i>${o[1]}`;
        b.onclick = () => visitStar(k);
        $("#moons").append(b);
      });
    }
    $("#clouds").hidden = $("#compare").hidden = $("#send-pulse").hidden = $("#compare-note").hidden = $("#photo").hidden = true;
    $("#more").hidden = false;
    sound.chime(0.82, 0.11);
  }
  $("#guess").hidden = !stars[i]?.world;
  if (!stars[i]?.world) $("#life").hidden = true;
  chrome();
  home();
  // Back in the sky, face the star you just left
  if (i < 0 && last >= 0) [eye.yaw, eye.pitch] = heading(stars[last].dir.clone().negate());
}
function goBack() {
  flight = null;
  turning = null;
  if (skyMode) {
    if (starFocus >= 0) return visitStar(-1);
    if (activeConst >= 0) return selectConstellation(-1);
    return;
  }
  if (arming) return arm(null);
  if (focus) visit(focus.host || null);
}
function switchMap(isSky) {
  if (sandbox) leaveSandbox();
  if (skyMode === isSky) {
    if (!isSky) visit(null);
    else if (starFocus >= 0) visitStar(-1);
    else selectConstellation(-1);
    return;
  }
  turning = null;
  skyMode = isSky;
  focus = null;
  compareOn = false;
  starFocus = -1;
  activeConst = -1;
  if (isSky) stopPulse();
  menu();
  skyControls();
  chrome();
  if (!isSky) {
    eye.T.set(0, 0, 0);
    eye.D = 60;
  }
  home();
}
on("#system", () => switchMap(false));
on("#sky", () => switchMap(true));
on("#back", goBack);
on("#life", () => {
  alive = !alive;
  $("#life").textContent = alive ? "Hide the imagined life" : "Imagine life here";
});
on("#about", () => $("#info").showModal());
on("#clouds", () => {
  focus.parting = !focus.parting;
  $("#clouds").textContent = focus.parting ? "Bring back the clouds" : "Part the clouds";
});
on("#compare", () => {
  if (!focus) return;
  compareOn = !compareOn;
  updateCompareUI();
  if (compareOn) {
    const m = compareMeta(focus);
    const compR = m.kind === "sphere" ? m.radius : m.height * 0.55;
    const needD = ((focus.radius + compR * 1.45) / AU) * (W < H ? 6.8 : 5.2);
    if (wantD < needD) wantD = needD;
    sound.chime(0.6, 0.1);
  }
});
function startPulse(origin = sun) {
  if (pulse && pulse.origin === origin) return stopPulse();
  if (sandbox) leaveSandbox();
  arrange();
  pulse = { origin, startPos: origin.pos.clone(), startTime: time, radiusAU: 0, hit: new Set([origin]), lastHit: null };
  // Set time flow so the 1c wavefront glides visibly at the current zoom scale
  auto = false;
  run = true;
  sign = 1;
  live = false;
  rate = eye.D > 4 ? 600 : eye.D > 0.15 ? 60 : 1;
  tickControls();
  $("#pulse").classList.add("active");
  $("#pulse").innerHTML = "Light pulse <b>On</b>";
  if (focus === origin) {
    $("#send-pulse").classList.add("active");
    $("#send-pulse").textContent = "Stop light pulse";
  }
  $("#pulse-bar").hidden = false;
  $("#pulse-text").textContent = `Light pulse from ${origin.name} · 0.0 seconds`;
  sound.pulsePing();
}
function stopPulse() {
  pulse = null;
  pulseGroup.visible = false;
  $("#pulse-bar").hidden = true;
  $("#pulse").classList.remove("active");
  $("#pulse").innerHTML = "Light pulse <b>Send</b>";
  $("#send-pulse").classList.remove("active");
  $("#send-pulse").textContent = "Send light pulse";
}
on("#pulse", () => startPulse(sun));
on("#send-pulse", () => focus && startPulse(focus));
on("#pulse-stop", stopPulse);
on("#sound", () => {
  const onNow = sound.toggle();
  $("#sound").classList.toggle("active", onNow);
  $("#sound").setAttribute("aria-pressed", String(onNow));
});
function skyControls() {
  $("#sky-lines").innerHTML = "Constellations <b>" + (showConstellations ? "On" : "Off") + "</b>";
  $("#sky-lines").classList.toggle("active", showConstellations);
  $("#sky-lines").setAttribute("aria-pressed", String(showConstellations));
  $("#sky-horizon").innerHTML = "Earth’s horizon <b>" + (skyHorizon ? "On" : "Off") + "</b>";
  $("#sky-horizon").classList.toggle("active", skyHorizon);
  $("#sky-horizon").setAttribute("aria-pressed", String(skyHorizon));
  $("#sky-lat").hidden = !skyHorizon;
  updateConstCardAlt();
}
on("#sky-lines", () => {
  showConstellations = !showConstellations;
  if (!showConstellations) selectConstellation(-1);
  skyControls();
});
on("#sky-horizon", () => {
  skyHorizon = !skyHorizon;
  skyControls();
  if (skyHorizon && activeConst < 0) {
    // Orient comfortably facing South above the horizon
    const { zenith, north } = earthBasis(time);
    const viewDir = north.clone().negate().multiplyScalar(0.88).addScaledVector(zenith, 0.48).normalize();
    turnToDir(viewDir);
  }
});
document.querySelectorAll("#sky-lat button[data-lat]").forEach((b) => {
  b.onclick = () => {
    obsLat = +b.dataset.lat;
    document.querySelectorAll("#sky-lat button").forEach((x) => x.classList.toggle("active", x === b));
    updateConstCardAlt();
  };
});
on("#sky-geo", () => {
  if (!navigator.geolocation) return toast("Location isn’t available in this browser.");
  navigator.geolocation.getCurrentPosition(
    (p) => {
      obsLat = p.coords.latitude;
      obsLon = p.coords.longitude;
      document.querySelectorAll("#sky-lat button").forEach((x) => x.classList.toggle("active", x.id === "sky-geo"));
      toast(`Sky set to ${Math.abs(obsLat).toFixed(1)}° ${obsLat >= 0 ? "N" : "S"}`);
      updateConstCardAlt();
    },
    () => toast("Could not read your location — using default latitude."),
  );
});
on("#sky-card-close", () => selectConstellation(-1));
on("#sky-card-rise", () => {
  if (activeConst < 0) return;
  const c = constellations[activeConst];
  // Search forward in 15-minute steps over the next 24 hours for when it rises cleanly
  let bestT = time, bestAlt = -90;
  for (let m = 15; m <= 24 * 60; m += 15) {
    const t = time + m * 60000;
    const { alt } = altAzOf(c.dir, t);
    if (alt > bestAlt) (bestAlt = alt), (bestT = t);
    if (alt >= 22) {
      bestT = t;
      break;
    }
  }
  if (bestAlt < 0) return toast(`${c.name} never rises from ${Math.abs(obsLat).toFixed(0)}° ${obsLat >= 0 ? "N" : "S"}. Try switching hemisphere.`);
  jump(bestT);
  updateConstCardAlt();
  turnToDir(c.dir);
  sound.chime(0.75, 0.12);
});
function modes() {
  $("#scale").innerHTML = "Distance <b>" + (trueScale ? "True" : "Compact") + "</b>";
  $("#scale").setAttribute("aria-pressed", String(trueScale));
  $("#paths").innerHTML = "Orbits <b>" + (paths ? "On" : "Off") + "</b>";
  $("#smalls").innerHTML = "Small worlds <b>" + (smalls ? "On" : "Off") + "</b>";
  document.querySelectorAll("#frames button").forEach((b) => b.classList.toggle("active", b.dataset.frame === frameName));
}
function toggleSmalls() {
  smalls = !smalls;
  modes();
}
function setScale(on) {
  trueScale = on;
  squash.value = +!on;
  arrange();
  modes();
}
on("#scale", () => {
  setScale(!trueScale);
  if (!trueScale) frameName = "home";
  modes();
  if (!focus) {
    flight = null;
    eye.T.copy(hub().view);
    eye.D = clamp(eye.D, 1, 220);
  }
  home(false, focus);
});
on("#paths", () => {
  paths = !paths;
  modes();
});
on("#smalls", toggleSmalls);
document.querySelectorAll("#frames button").forEach(
  (b) =>
    (b.onclick = () => {
      frameName = b.dataset.frame;
      modes();
      home();
    }),
);
on("#home", () => {
  if (!focus) frameName = "home";
  modes();
  home();
});

/* ---------- moments ---------- */
moments.forEach((m) => {
  const b = document.createElement("button"), body = byName[m.at];
  b.innerHTML = `${chip(body)}<span><strong>${m.title}</strong><small>${new Date(m.when).toLocaleDateString("en-US", { timeZone: "UTC", year: "numeric", month: "long", day: "numeric" })}</small>${m.note}</span>`;
  b.onclick = () => {
    $("#moments").close();
    if (sandbox) leaveSandbox();
    if (!trueScale) setScale(true);
    jump(Date.parse(m.when));
    run = true;
    rate = m.rate;
    sign = 1;
    tickControls();
    arrange();
    visit(body, (from) => {
      const toSun = body.pos.clone().negate().normalize();
      let v = toSun;
      if (m.from === "earth") v = byName.Earth.pos.clone().sub(body.pos);
      if (m.from === "behind") v = body.pos.clone().normalize().add(new V(0.12, 0.1, 0.05));
      if (m.from === "above") v = toSun.clone().multiplyScalar(0.5).add(new V(0, 0.9, 0));
      if (m.from === "side") v = new V().crossVectors(toSun, body.orbit3.v).normalize().multiplyScalar(0.8).add(toSun.clone().multiplyScalar(0.35));
      const [y, p] = heading(v);
      fly(from, m.dist * (m.au ? 1 : body.R) * (W < H ? 1.6 : 1), y + (m.from === "sun" ? 0.22 : 0), clamp(p, -1.45, 1.45));
    });
    $("#copy").textContent = m.note;
  };
  $("#moment-list").append(b);
});
on("#moments-open", () => $("#moments").showModal());

/* ---------- sandbox ---------- */
const thrownKinds = {
  planet: { label: "Planet", m: 3e-6, radius: 7600, color: "#6fa8e8", type: "Thrown planet", text: "A rocky world about as massive as Earth. Light enough that the giants barely notice it." },
  giant: { label: "Gas giant", m: 2e-3, radius: 74000, color: "#f0b27c", type: "Thrown gas giant", gas: true, text: "Twice as massive as Jupiter. Give it a few orbits near the others and paths begin to bend." },
  star: { label: "Star", m: 0.6, radius: 400000, color: "#ff9a62", type: "Thrown star", group: "star", text: "An orange dwarf with 60% of the Sun’s mass. Planets now have two masters." },
  hole: { label: "Black hole", m: 10, radius: 30 * 1.0, color: "#ff9b52", type: "Thrown black hole", hole: true, group: "star", text: "Ten times the Sun’s mass inside a sphere 60 km across. The faint ring of light marks where it is. From here on, everything answers to it." },
};
let arming = null, throwing = null, hoverGround = null, thrown = [], gone = new Set();
const dish = $("#throw-tip");
function toast(text) {
  const t = document.createElement("div");
  t.textContent = text;
  $("#toast").append(t);
  setTimeout(() => t.remove(), 6000);
}
function spawnThrown(kind, pos, vel, customM) {
  const k = thrownKinds[kind];
  const m = customM ?? k.m;
  const n = thrown.filter((b) => b.kind === kind).length + 1;
  const b = { ...k, m, kind, name: k.label + (n > 1 ? " " + n : ""), group: k.group || "planet", thrown: true, size: 0.55, gm: m, period: 0, orbit: { kind: "free" } };
  build(b);
  b.track = track(b.color, 0);
  b.label = tag(b);
  b.label.onclick = () => visit(b);
  bodies.push(b);
  thrown.push(b);
  const item = { body: b, m, r: pos.clone(), v: vel.clone(), size: k.hole ? 0.03 : k.group ? 0.015 : Math.max(b.R * 4, 0.0004) };
  sandbox.items.push(item);
  sandbox.pull();
  return item;
}
function applyPreset(name) {
  leaveSandbox();
  enterSandbox();
  if (name === "binary") {
    const sunItem = sandbox.items.find((i) => i.body === sun);
    const m2 = 0.85, sep = 1.65, total = sunItem.m + m2;
    const vOrb = Math.sqrt((GM * total) / sep);
    sunItem.r.set(-sep * (m2 / total), 0, 0);
    sunItem.v.set(0, 0, -vOrb * (m2 / total));
    spawnThrown("star", new V(sep * (sunItem.m / total), 0, 0), new V(0, 0, vOrb * (sunItem.m / total)), m2);
    toast("Twin suns: a companion star joins the Sun in a binary dance.");
    fly(null, 13 * narrow(), 0.67, 0.55);
    sound.launch("star");
  } else if (name === "rogue") {
    spawnThrown("star", new V(-14, 1.4, -10), new V(0.022, -0.0022, 0.012), 0.9);
    toast("A rogue star tears across the solar system.");
    fly(null, 24 * narrow(), 0.67, 0.55);
    sound.launch("star");
  } else if (name === "nosun") {
    $("#sun-slider").value = 0;
    masses();
    spawnShock(sun.pos, "#ffbe73", 4.5, 1600);
    toast("The Sun’s gravity vanished. Every world flies off on a tangent.");
    sound.impact(true);
  } else if (name === "superjove") {
    $("#jove-slider").value = 2;
    masses();
    const j = byName.Jupiter;
    spawnShock(j.pos, "#f0b27c", 3.5, 1400);
    toast("Jupiter is now 100× heavier — enough to ignite as a star.");
    fly(null, 22 * narrow(), 0.67, 0.52);
    sound.launch("giant");
  }
}
function enterSandbox() {
  if (skyMode) switchMap(false);
  stopPulse();
  if (!trueScale) setScale(true);
  arrange();
  const items = [sun, ...planets].map((b) => ({
    body: b, m: b.gm, r: b.pos.clone(), v: b.orbit3 ? b.orbit3.v.clone() : new V(), size: b === sun ? 0.02 : Math.max(b.R * 4, 0.0004),
  }));
  // Zero total momentum, so the system doesn't wander off
  const drift = new V();
  let total = 0;
  items.forEach((i) => (drift.addScaledVector(i.v, i.m), (total += i.m)));
  items.forEach((i) => i.v.addScaledVector(drift, -1 / total));
  const n = debris.n, x = new Float64Array(3 * n), v = new Float64Array(3 * n);
  for (let i = 0; i < n; i++) {
    const a = 2.1 + R() * 1.15, t = R() * tau, tilt = rayleigh(0.09), k = R() * tau, s = Math.sqrt(GM / a) * (1 + bell() * 0.06);
    const p = ecl(a * Math.cos(t), a * Math.sin(t), a * Math.sin(tilt) * Math.sin(t - k)), q = ecl(-s * Math.sin(t), s * Math.cos(t), s * Math.sin(tilt) * Math.cos(t - k));
    p.toArray(x, 3 * i);
    q.toArray(v, 3 * i);
  }
  sandbox = new Sandbox(items, { x, v, n });
  gone.clear();
  debris.visible = true;
  live = false;
  run = true;
  sign = 1;
  rate = 2592000;
  frameName = "home";
  $("#sun-slider").value = 1;
  $("#jove-slider").value = 0;
  masses();
  tickControls();
  const from = focus;
  focus = null;
  chrome();
  home(false, from);
}
function leaveSandbox() {
  arm(null);
  wellMesh.visible = false;
  dropRing.visible = slingshotLine.visible = false;
  thrown.forEach((b) => {
    scene.remove(b.group3, b.track);
    b.label.remove();
    bodies.splice(bodies.indexOf(b), 1);
  });
  thrown = [];
  if (focus?.thrown) focus = null;
  sandbox = null;
  bodies.forEach((b) => (b.asleep = false));
  debris.visible = false;
  sun.pos.set(0, 0, 0);
  live = run = true;
  rate = sign = 1;
  time = Date.now();
  tickControls();
  arrange();
  chrome();
}
function masses() {
  const s = +$("#sun-slider").value, j = 10 ** +$("#jove-slider").value, f = (x) => (x >= 10 ? Math.round(x) : +x.toFixed(2)) + "×";
  $("#sun-mass").textContent = s ? f(s) : "Gone";
  $("#jove-mass").textContent = f(j);
  for (const i of sandbox?.items || []) {
    if (i.body === sun) i.m = Math.max(s, 1e-12);
    if (i.body === byName.Jupiter) i.m = byName.Jupiter.gm * j;
  }
  sandbox?.pull();
}
$("#sun-slider").oninput = $("#jove-slider").oninput = masses;
function arm(kind) {
  arming = kind;
  throwing = null;
  hoverGround = null;
  aim.visible = dropRing.visible = slingshotLine.visible = false;
  canvas.classList.toggle("arming", !!kind);
  document.querySelectorAll("#throw button").forEach((b) => b.classList.toggle("active", b.dataset.kind === kind));
  dish.textContent = kind ? "Tap to drop it into orbit, or drag to throw it." : "Pick something to throw in.";
}
document.querySelectorAll("#throw button").forEach((b) => (b.onclick = () => arm(arming === b.dataset.kind ? null : b.dataset.kind)));
document.querySelectorAll("#presets button").forEach((b) => (b.onclick = () => applyPreset(b.dataset.preset)));
on("#well", () => {
  wellOn = !wellOn;
  $("#well").classList.toggle("active", wellOn);
  $("#well").setAttribute("aria-pressed", String(wellOn));
  $("#well").innerHTML = "Gravity well <b>" + (wellOn ? "On" : "Off") + "</b>";
});
on("#play-god", () => (sandbox ? visit(null) : enterSandbox()));
on("#again", () => {
  leaveSandbox();
  enterSandbox();
});
const ray = new T.Raycaster();
function ground(x, y) {
  ray.setFromCamera(new T.Vector2((x / W) * 2 - 1, 1 - (y / H) * 2), cam);
  const h = -eye.T.y / eye.D - ray.ray.origin.y, t = h / ray.ray.direction.y;
  if (!(t > 0) || t > 60) return null;
  return ray.ray.origin.clone().addScaledVector(ray.ray.direction, t).multiplyScalar(eye.D).add(eye.T);
}
function launchState() {
  const center = sandbox.star(), r = throwing.at.clone().sub(center.r), d = Math.max(r.length(), 0.02), mu = GM * (center.m + thrownKinds[arming].m);
  const circle = new V(r.z, 0, -r.x).normalize().multiplyScalar(Math.sqrt(mu / d));
  const pull = throwing.to.clone().sub(throwing.at);
  const v = throwing.moved ? pull.multiplyScalar(Math.sqrt(mu / d) / (0.45 * d)) : circle;
  return { r, v, mu, center };
}
function launch() {
  const kind = arming, { v, center } = launchState();
  spawnThrown(kind, throwing.at, v.add(center.v));
  sound.launch(kind);
  arm(null);
  if (!run) {
    run = true;
    tickControls();
  }
}

/* ---------- input ---------- */
function magnify(k) {
  if (skyMode && starFocus < 0) {
    fov = clamp(fov / k, 12, 96);
    return;
  }
  const floor = skyMode ? (stars[starFocus].world ? 1.35 : 2.6) : focus ? focus.R * (focus.group === "craft" ? 3.4 : focus.rings === "saturn" ? 1.7 : 1.45) : sun.R * 2;
  if (flight) {
    eye.T.copy((focus || hub()).view);
    flight = null;
  }
  wantD = clamp(wantD / k, floor, skyMode ? 20 : trueScale ? 900 : 260);
}
on("#plus", () => magnify(1.6));
on("#minus", () => magnify(1 / 1.6));
canvas.onwheel = (e) => {
  e.preventDefault();
  if (e.deltaY < 0 && !flight && !skyMode) {
    // Scrolling toward another world takes you there once you're close enough to mean it
    const hit = nearest(e.x, e.y);
    if (hit && hit.b !== (focus || hub()) && hit.r > 7) return visit(hit.b);
  }
  magnify(Math.exp(-clamp(e.deltaY * (e.deltaMode ? 30 : 1), -240, 240) * 0.0022));
};
const fingers = new Map();
let travel = 0;
const gap = () => {
  const [a, b] = [...fingers.values()];
  return Math.hypot(a.x - b.x, a.y - b.y);
};
canvas.onpointerdown = (e) => {
  canvas.setPointerCapture(e.pointerId);
  if (!fingers.size) travel = 0;
  fingers.set(e.pointerId, { x: e.x, y: e.y });
  eye.vy = eye.vp = 0;
  turning = null;
  if (arming && fingers.size === 1) {
    const at = ground(e.x, e.y);
    if (at) throwing = { at, to: at.clone(), x: e.x, y: e.y, moved: false };
  } else throwing = null;
};
canvas.onpointermove = (e) => {
  const old = fingers.get(e.pointerId);
  if (!old) {
    if (sandbox && arming) {
      hoverGround = ground(e.x, e.y);
      canvas.classList.remove("over");
      hover = null;
      return;
    }
    const h = e.pointerType === "mouse" && !arming && nearest(e.x, e.y);
    canvas.classList.toggle("over", !!h);
    hover = h ? h.b : null;
    return;
  }
  const dx = e.x - old.x, dy = e.y - old.y, g = fingers.size === 2 ? gap() : 0;
  fingers.set(e.pointerId, { x: e.x, y: e.y });
  travel += Math.hypot(dx, dy);
  if (g) {
    magnify(gap() / g);
    travel = 100;
  } else if (throwing) {
    const to = ground(e.x, e.y);
    if (to) throwing.to = to;
    throwing.moved = travel > 10;
  } else {
    const k = skyMode && starFocus < 0 ? (0.0052 * fov) / 68 : 0.0052;
    if (flight) (flight.y0 = eye.yaw), (flight.p0 = eye.pitch), (flight.dy = flight.dp = 0);
    eye.yaw -= dx * k;
    eye.pitch = clamp(eye.pitch + dy * k, -1.55, 1.55);
    eye.vy = -dx * k;
    eye.vp = dy * k;
    eye.last = performance.now();
  }
};
let hits = [], hover = null;
function nearest(x, y) {
  return hits.map((h) => ({ ...h, dist: Math.hypot(h.x - x, h.y - y) - h.r })).filter((h) => h.dist < 13).sort((a, b) => a.dist - b.dist || a.z - b.z)[0];
}
canvas.onpointerup = (e) => {
  fingers.delete(e.pointerId);
  if (performance.now() - (eye.last || 0) > 60) eye.vy = eye.vp = 0;
  if (throwing) return launch();
  if (travel < 7) {
    const h = nearest(e.x, e.y);
    if (h && h.star !== undefined) visitStar(h.star);
    else if (h && h.b !== focus) visit(h.b);
  }
};
canvas.onpointercancel = (e) => {
  fingers.delete(e.pointerId);
  throwing = null;
};
canvas.ondblclick = () => closeUp() && magnify(1.6);

function tickControls() {
  $("#play").textContent = run ? "❚❚" : "▶";
  $("#now").classList.toggle("active", live);
  $("#reverse").classList.toggle("active", sign < 0 && run);
  $("#forward").classList.toggle("active", sign > 0 && run && !live);
  $("#speed").value = rate;
}
function toggle() {
  auto = false;
  live = false;
  run = !run;
  tickControls();
}
on("#play", toggle);
on("#now", () => {
  auto = false;
  if (sandbox) leaveSandbox();
  live = run = true;
  rate = sign = 1;
  time = Date.now();
  tickControls();
});
function move(s) {
  auto = false;
  sign = s;
  run = true;
  live = false;
  if (rate === 1) rate = focus?.host || (focus && kids(focus).length) ? 21600 : 604800;
  tickControls();
}
on("#reverse", () => move(-1));
on("#forward", () => move(1));
$("#speed").onchange = (e) => {
  auto = false;
  rate = +e.target.value;
  live = false;
  run = true;
  tickControls();
};
function jump(t) {
  if (!Number.isFinite(t)) return;
  auto = false;
  time = clamp(t, lo, hi);
  live = run = false;
  tickControls();
}
slider.min = lo / DAY;
slider.max = hi / DAY;
slider.oninput = () => {
  if (sandbox) leaveSandbox();
  jump(+slider.value * DAY);
};
on("#stamp", () => {
  $("#date").value = new Date(clamp(time, lo, hi)).toISOString().slice(0, 16);
  $("#datebox").showModal();
});
$("form").onsubmit = (e) => {
  e.preventDefault();
  if (sandbox) leaveSandbox();
  jump(Date.parse($("#date").value + "Z"));
  $("#datebox").close();
};
window.onkeydown = (e) => {
  if ($("dialog[open]") || e.target.matches("input,select")) return;
  if (e.key === "Escape") goBack();
  if (e.key === " " && !e.target.matches("button,summary")) {
    e.preventDefault();
    toggle();
  }
  if (e.key === "+" || e.key === "=") magnify(1.3);
  if (e.key === "-") magnify(1 / 1.3);
};

/* ---------- where things are ---------- */
let arranged = NaN;
function arrange() {
  if (sandbox) {
    for (const i of sandbox.items) {
      i.body.pos.copy(i.r);
      i.body.view.copy(i.r);
    }
  }
  if (arranged !== time || sandbox) {
    for (const b of bodies) {
      if (b === sun || (sandbox && !b.host)) continue;
      const o = orbitOf(b, time);
      if (!o) continue;
      b.orbit3 = o;
      b.asleep = !!o.hidden;
      if (b.host) b.pos.copy(b.host.pos).add(o.r);
      else b.pos.copy(o.r);
    }
    arranged = time;
  }
  for (const b of bodies) {
    if (b.host) b.view.copy(b.host.view).add(b.orbit3.r);
    else if (b !== sun || sandbox) squeeze(b.pos, b.view);
    else b.view.set(0, 0, 0);
  }
}

/* ---------- readouts ---------- */
const fmt = (x, d = 1) => x.toLocaleString("en-US", { maximumFractionDigits: d });
function km(x) {
  return x >= 1e9 ? fmt(x / 1e9, 2) + " billion km" : x >= 1e6 ? fmt(x / 1e6, 1) + " million km" : x >= 100 ? fmt(x, 0) + " km" : x >= 1 ? fmt(x, 1) + " km" : fmt(x * 1000, x < 0.01 ? 1 : 0) + " m";
}
function span(days) {
  return days < 2 ? fmt(days * 24, 1) + " hours" : days < 730 ? fmt(days, days < 100 ? 1 : 0) + " days" : fmt(days / 365.256, days < 36525 ? 1 : 0) + " years";
}
function light(au) {
  const s = au * 499.004784;
  return s < 90 ? fmt(s, s < 10 ? 1 : 0) + " seconds" : s < 5400 ? fmt(s / 60, 1) + " minutes" : fmt(s / 3600, 1) + " hours";
}
const speedOf = (v) => fmt((v.length() * AU) / 86400, 2) + " km/s";
function info() {
  let rows;
  if (skyMode) {
    const s = stars[starFocus], w = s.world;
    rows = w ? [["Distance", "≈ " + fmt(w.ly) + " light-years"], [w.size.includes("mass") ? "Mass" : "Size", w.size], ["Its year", w.year], ["Temperature", w.temp]] : [["Distance", "≈ " + fmt(s[3]) + " light-years"], ["Temperature", "≈ " + fmt(s[4]) + " K"], ["Catalog", "HIP " + s[0]]];
  } else {
    const b = focus, o = b.orbit3;
    if (b === sun) rows = [["Mean diameter", km(b.radius * 2)], ["Surface temperature", "≈ 5,772 K"], ["Age", "4.6 billion years"]];
    else if (b.group === "craft") rows = [["From the Sun", km(b.pos.length() * AU)], ["Signal to Earth", "≈ " + light(b.pos.distanceTo(byName.Earth.pos))], ["Speed", "≈ " + fmt(b.orbit.speed * 4.74047, 1) + " km/s"]];
    else if (b.host) rows = [["Mean diameter", (b.shape ? "≈ " : "") + km(b.radius * 2)], ["From " + b.host.name, km(o.r.length() * AU)], ["Orbital speed", speedOf(o.v)], ["Orbit", span(b.period) + (b.orbit.rate < 0 || b.name === "Phoebe" ? ", backward" : "")]];
    else {
      const item = sandbox?.items.find((i) => i.body === b);
      rows = [["Mean diameter", (b.group === "planet" && !b.thrown ? "" : "≈ ") + km(b.radius * 2)], ["From the Sun", km(b.pos.distanceTo(sun.pos) * AU)]];
      if (item || o) rows.push(["Speed", speedOf(item ? item.v : o.v)]);
      if (item) rows.push(["Mass", item.m > 0.01 ? fmt(item.m, 2) + " Suns" : fmt(item.m / 3.0035e-6, 2) + " Earths"]);
      else rows.push(["Sunlight takes", light(b.pos.length())], ["Orbit", b.period ? (b.group === "planet" ? "" : "≈ ") + span(b.period) : "Never returns"]);
    }
  }
  const s = rows.map(([k, v]) => `<div><span>${k}</span>${v}</div>`).join("");
  if (s !== stats) $("#stats").innerHTML = stats = s;
}
const rulerBar = $("#ruler span"), rulerText = $("#ruler b");
let ruled = "";
function ruler() {
  const per = (eye.D * AU) / lens; // km in one pixel at the target
  let n = 10 ** Math.floor(Math.log10(per * 130));
  for (const k of [5, 2]) if (n * k < per * 130) { n *= k; break; }
  const text = (trueScale ? "" : "≈ ") + km(n) + (n > 3e5 ? " · light takes " + light(n / AU) : "");
  rulerBar.style.width = n / per + "px";
  if (text !== ruled) rulerText.textContent = ruled = text;
}
function resize() {
  W = innerWidth;
  H = innerHeight;
  const was = mobile;
  mobile = W <= 650;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(W, H);
  sm.uniforms.px.value = renderer.getPixelRatio();
  cam.aspect = scam.aspect = W / H;
  if (was !== undefined && was !== mobile) menu();
}
window.onresize = resize;

/* ---------- labels ---------- */
const rank = { star: 0, planet: 1, dwarf: 3, moon: 2, comet: 4, craft: 5 };
function layout(shown) {
  const used = [];
  shown.sort((a, b) => a.order - b.order);
  for (const h of shown) {
    const w = (h.l.wide ||= h.l.textContent.length * 3.5 + 8);
    let ok = false, yy;
    for (const d of h.order < 1.5 ? [h.r + 5, -h.r - 25, h.r + 22] : [h.r + 5, -h.r - 25]) {
      yy = h.y + d;
      if (!used.some((u) => Math.abs(u.x - h.x) < w + u.w && Math.abs(u.y - yy) < 17) && !shown.some((o) => o !== h && o.r > 5 && o.order <= h.order && Math.abs(o.x - h.x) < o.r + w * 0.6 && Math.abs(o.y - yy - 10) < o.r + 6)) {
        ok = true;
        break;
      }
    }
    // Keep names out from under the panels
    if (!mobile && (closeUp() ? h.x - w < W * 0.05 + Math.min(W * 0.32, 372) : sandbox && h.x - w < W * 0.024 + 292)) ok = false;
    if (!skyMode && !mobile && !closeUp() && !sandbox && (h.x - w < 250 || (!skyMode && h.x + w > W - 190 && yy < 330)) && yy > 90) ok = false;
    if (mobile && !closeUp() && yy < (sandbox ? 205 : 185)) ok = false;
    if (yy > H - (mobile ? 150 : 128)) ok = false;
    if (ok && h.x > -40 && h.x < W + 40 && yy > 0 && yy < H) {
      used.push({ x: h.x, y: yy, w });
      h.l.style.transform = `translate(${h.x.toFixed(1)}px,${yy.toFixed(1)}px) translateX(-50%)`;
      setLabelVisible(h.l, true);
    } else setLabelVisible(h.l, false);
  }
}

/* ---------- frame ---------- */
const tmp = new V(), tmp2 = new V(), up = new V(0, 1, 0);
let prior = performance.now(), prevSim = 0;
function steer(dt) {
  const target = skyMode ? null : (focus || hub()).view;
  if (flight) {
    flight.t += dt / flight.ms;
    const k = Math.min(1, flight.t), e = k * k * k * (k * (6 * k - 15) + 10);
    const from = tmp.copy(flight.from.view).add(flight.offset), d = from.distanceTo(target);
    const [a, b, D] = pathBetween(flight.D0, flight.D1, d).at(e);
    if (e < 0.5) eye.T.copy(from).addScaledVector(tmp2.subVectors(target, from), a);
    else eye.T.copy(target).addScaledVector(tmp2.subVectors(from, target), b);
    eye.D = D;
    eye.yaw = flight.y0 + flight.dy * e;
    eye.pitch = flight.p0 + flight.dp * e;
    if (k >= 1) {
      flight = null;
      eye.D = wantD;
    }
  }
  if (turning) {
    const k = Math.min(1, (turning.t += dt / turning.ms)), e = k * k * (3 - 2 * k), { onDone } = turning;
    eye.yaw = turning.y0 + turning.dy * e;
    eye.pitch = turning.p0 + turning.dp * e;
    if (k >= 1) {
      turning = null;
      if (onDone) onDone();
    }
  }
  if (!flight) {
    if (target) eye.T.copy(target);
    eye.D *= (wantD / eye.D) ** (1 - Math.exp(-dt / 110));
    if (!fingers.size && !calm) {
      eye.yaw += eye.vy;
      eye.pitch = clamp(eye.pitch + eye.vp, -1.55, 1.55);
      const f = Math.exp(-dt / 260);
      eye.vy *= f;
      eye.vp *= f;
    }
  }
  const close = closeUp(), sx = close && !mobile ? -0.15 : 0, sy = close && mobile ? 0.17 : close ? 0.02 : 0.02, k = calm ? 1 : 1 - Math.exp(-dt / 350);
  eye.shiftX += (sx - eye.shiftX) * k;
  eye.shiftY += (sy - eye.shiftY) * k;
  cam.position.copy(camDir(eye.yaw, eye.pitch));
  cam.up.copy(up);
  cam.lookAt(0, 0, 0);
  for (const c of [cam, scam]) {
    c.fov += (fov - c.fov) * k;
    c.setViewOffset(W, H, eye.shiftX * W, eye.shiftY * H, W, H);
    c.updateProjectionMatrix();
  }
  scam.quaternion.copy(cam.quaternion);
  cam.updateMatrixWorld();
  scam.updateMatrixWorld();
  lens = H / 2 / Math.tan((cam.fov * rad) / 2);
}
function sizeFor(b, sep, hostPx) {
  // Smallest drawn radius, in pixels
  if (b.host) return clamp((sep - hostPx) * 0.05, 0, 2.6);
  const near = b === focus ? 1 : 0;
  if (!trueScale && (b.group === "planet" || b === sun)) return b.size * (mobile ? 15 : 24) * clamp(Math.sqrt(68 / eye.D), 0.7, 1.5);
  if (b.group === "star") {
    if (b.hole) return 3.4;
    const away = focus && focus !== b ? smooth(eye.D / Math.max(focus.view.distanceTo(b.view), 1e-9), 0.02, 1) : 1;
    return lerp(1.7, mobile ? 7 : 9, away);
  }
  if (b.group === "planet") return (mobile ? 2.2 : 2.6) + b.size * (mobile ? 2.6 : 3.2) * (focus && focus !== b ? 0.6 : 1);
  return near ? 2.6 : 1.7;
}
function drawBody(b, scale, tick, shown) {
  const g = b.group3;
  b.p.subVectors(b.view, eye.T).multiplyScalar(scale);
  const dist = b.p.distanceTo(cam.position), sep = b.host ? (lens * b.orbit3.r.length() * scale) / dist : 0;
  const truePx = (lens * b.R * scale) / dist, minPx = sizeFor(b, sep, b.host ? b.host.px : 0);
  const extra = !b.host && !["planet", "star"].includes(b.group);
  const visible = !(skyMode || b.asleep || (extra && ((!smalls && b !== focus) || sandbox)) || (b.host && b !== focus && minPx <= 0.15 && truePx < 0.4));
  g.visible = visible;
  const px = (b.px = Math.max(truePx, minPx));
  const size = (px * dist) / lens;
  b.inflated = px > truePx * 1.02;
  if (b.track) drawTrack(b, visible, scale, sep);
  if (b.tail) drawTail(b, visible, scale, tick, dist);
  if (!visible) {
    b.jets?.forEach((j) => (j.visible = false));
    return;
  }
  g.position.copy(b.p);
  g.scale.setScalar(size);
  if (b.group === "craft") {
    const back = tmp.copy(byName.Earth.view).sub(b.view).normalize();
    g.quaternion.setFromUnitVectors(up, back);
    if (b === focus) {
      const toSun = tmp2.copy(b.pos).normalize().negate();
      beam.position.copy(b.p).addScaledVector(toSun, 10).addScaledVector(up, 3.5);
      beam.target.position.copy(b.p);
      beam.target.updateMatrixWorld();
      rimBeam.position.copy(b.p).addScaledVector(toSun, -8).addScaledVector(up, -3);
      rimBeam.target.position.copy(b.p);
      rimBeam.target.updateMatrixWorld();
    }
  } else {
    const detail = px < 12 ? 0 : px < 90 ? 1 : 2;
    if (b.shape && px > 3) b.globe.geometry = b.lumpy ||= shapeOf(b, b.u.seed.value);
    else b.globe.geometry = balls[detail];
    if (b.map && !b.u.ready.value && (px > 2.4 || b === focus)) {
      const t = load(b.map);
      if (t.ready) (b.u.surface.value = t), (b.u.ready.value = 1);
    }
    if (b.under) {
      const t = b === focus || b.parting ? load(b.under) : null;
      if (t?.ready) b.u.under.value = t;
      const goal = b.parting && t?.ready ? 1 : 0;
      b.u.part.value += (goal - b.u.part.value) * 0.05;
      b.au.power.value = b.air[2] * (1 - 0.75 * b.u.part.value);
      b.u.kind.value = b.u.part.value > 0.5 ? 2 : 3;
    }
    if (b.group !== "star" && (px > 2.4 || b === focus)) {
      const basis = b.orbit.kind === "free" ? [new V(1, 0, 0), up, new V(0, 0, 1)] : spinOf(b, time, b.host && tmp.copy(b.orbit3.r).negate(), b.host && new V().crossVectors(b.orbit3.r, b.orbit3.v));
      g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(...basis));
      b.u.ringN.value.copy(basis[1]);
    }
    b.u.tick.value = tick;
    b.u.detail.value = smooth(px, 120, 420);
    b.u.speck.value = 1 - smooth(px, 6, 26);
    const sunDist = b.pos.distanceTo(sun.pos);
    b.u.sun.value.subVectors(sun.pos, b.pos).normalize();
    b.u.sunSize.value = sun.R / sunDist;
    b.u.ringO.value.copy(b.p);
    b.u.ringR.value = size;
    if (b.au) {
      b.au.center.value.copy(b.p);
      b.au.R.value = size;
      b.shell.visible = px > 5;
    }
    if (b.ru) {
      b.ru.center.value.copy(b.p);
      b.ru.R.value = size;
      b.ringMesh.visible = px > (b.rings === "saturn" ? 2.5 : 16);
    }
    if (b.halo && b.group === "star" && !b.hole) {
      const wide = clamp(26 * (30 / Math.max(px, 5)) ** 0.5, 14, 60);
      b.flare.scale.setScalar(b.inflated ? wide : lerp(wide, 14, smooth(px, 40, 240)));
      b.flare.material.opacity = lerp(0.5, 0.2, smooth(px, 20, 200));
    }
    let k = 0;
    if (px > 10 && !b.inflated && b.group !== "star")
      for (const m of b.host ? [b.host] : bodies)
        if (k < 4 && (b.host || m.host === b)) {
          tmp.subVectors(m.pos, b.pos);
          const L = b.u.sun.value, t = tmp.dot(L);
          if (t <= 0) continue;
          const miss = Math.sqrt(Math.max(0, tmp.lengthSq() - t * t));
          if (miss > b.R * 1.2 + m.R + t * b.u.sunSize.value) continue;
          b.u.occ.value[k++].set(m.view.x - b.view.x, m.view.y - b.view.y, m.view.z - b.view.z, m.R).multiplyScalar(scale);
          b.u.occ.value[k - 1].x += b.p.x;
          b.u.occ.value[k - 1].y += b.p.y;
          b.u.occ.value[k - 1].z += b.p.z;
        }
    for (; k < 4; k++) b.u.occ.value[k].set(0, 0, 0, 0);
    if (b.jets)
      for (const j of b.jets) {
        j.visible = px > 24;
        j.u.dir.value.copy(j.aim).applyQuaternion(g.quaternion);
        j.u.at.value.copy(b.p).addScaledVector(j.u.dir.value, size * 0.985);
        j.u.len.value = size * 1.15;
        j.u.wide.value = 0.16;
        j.u.root.value = size * 0.012;
        j.u.opacity.value = 0.3;
        j.u.tick.value = tick * 3;
      }
  }
  // Screen position for labels and picking
  tmp.copy(b.p).project(cam);
  if (tmp.z > 1 || tmp.z < -1) return;
  const x = ((tmp.x + 1) * W) / 2, y = ((1 - tmp.y) * H) / 2;
  if (x < -200 || x > W + 200) return;
  b.sx = x;
  b.sy = y;
  b.sz = dist;
  const hit = { b, x, y, r: px, z: dist, l: b.label };
  hits.push(hit);
  const away = b.view.distanceTo(eye.T), root = focus?.host || focus, kin = !focus || b === focus || b === root || b.host === root;
  let want = b !== focus && px < H * 0.45;
  if (extra) want &&= eye.D > (b.group === "craft" ? 40 : b.group === "comet" ? 1.2 : 1.6) && (kin || eye.D > away * 0.2) && (eye.D < away * 7 || b.group !== "comet");
  else if (b.host) want &&= sep > b.host.px + 16 && eye.D < b.orbit3.r.length() * 60;
  else if (!kin && b !== sun) want &&= eye.D > away * 0.02 || px > 3;
  if (focus && b !== focus && focus.sx && dist > focus.sz && Math.hypot(x - focus.sx, y - focus.sy) < focus.px) {
    want = false;
    hits.pop();
  }
  if (b === hover) want = b !== focus;
  if (want) {
    hit.order = b === hover ? -1 : b === root ? 0.5 : rank[b.group] + (b.group === "planet" ? 0.4 - b.size * 0.3 : 0) - (b.host ? Math.min(0.5, b.radius / 6000) : 0);
    shown.push(hit);
  }
}
function drawTrack(b, visible, scale, sep) {
  const t = b.track, u = t.u, item = sandbox && !b.host ? sandbox.items.find((i) => i.body === b) : null;
  let o = b.orbit3, center = null;
  if (item) {
    center = sandbox.star();
    if (center === item) o = null;
    else o = fromState(tmp.subVectors(item.r, center.r).clone(), tmp2.subVectors(item.v, center.v).clone(), GM * (center.m + item.m));
  }
  t.visible = visible && paths && !!o && !!o.A;
  if (!t.visible) return;
  u.A.value.copy(o.A);
  u.B.value.copy(o.B);
  u.E.value = o.E;
  u.hyper.value = +o.hyper;
  u.reach.value = o.hyper ? Math.max(Math.acosh(Math.max(1.01, (b.group === "comet" ? 90 : 400) / (Math.abs(o.a) * o.e))), Math.abs(o.E) + 0.3) : Math.PI;
  u.at.value.copy(b.p);
  u.helio.value.copy(b.pos);
  u.view.value.copy(b.view);
  u.scale.value = scale;
  const main = b.group === "planet", mine = b === focus || b === hover;
  u.px.value = ((main ? 1.5 : 1.25) + (mine ? 0.35 : 0)) / lens;
  let a = main ? 0.62 : b.host ? 0.5 : 0.2;
  if (b.host) a *= smooth(sep, b.host.px + 4, b.host.px + 60) * (1 - smooth(eye.D, o.a * 60, o.a * 160));
  else {
    if (focus && !mine) a *= lerp(0.3, 1, smooth(eye.D / b.view.distanceTo(eye.T), 0.05, 1));
    if (!main) a *= smooth(eye.D, 0.5, 6);
  }
  if (mine) a = Math.max(a, 0.62);
  if (mine && b === focus) a *= lerp(1, 0.25, smooth(b.px, 20, 140));
  if (!trueScale && !b.host) a *= smooth(eye.D, 0.002, 0.05);
  u.opacity.value = a;
  t.visible = a > 0.01;
}
function drawTail(b, visible, scale, tick, dist) {
  const r = b.pos.length(), act = smooth(3.6 / r, 1, 3.4) * b.tail;
  const live = visible && act > 0.004 && (b === focus || eye.D > 1e-3 * b.view.distanceTo(eye.T));
  b.ion.visible = b.dust.visible = b.coma.visible = live;
  if (!live) return;
  const away = tmp.copy(b.pos).normalize(), lag = tmp2.copy(b.orbit3.v).normalize().multiplyScalar(-1);
  const len = (0.12 + 0.5 * act) * scale, near = smooth(eye.D, 1e-6, 2e-3);
  for (const [t, k, bend, wide, op] of [[b.ion, 1, 0.05, 0.05, 0.75], [b.dust, 0.72, 0.42, 0.16, 0.6]]) {
    const u = t.u;
    u.at.value.copy(b.p);
    u.dir.value.copy(away);
    u.bend.value.copy(lag).multiplyScalar(bend);
    u.len.value = len * k;
    u.wide.value = wide;
    u.root.value = 0.002 * scale * Math.sqrt(act);
    u.opacity.value = op * Math.min(1, 0.35 + act) * lerp(0.12, 1, near);
    u.tick.value = tick;
  }
  const size = Math.max(0.03 * scale * Math.sqrt(act), (22 * dist) / lens);
  b.coma.position.copy(b.p);
  b.coma.scale.setScalar(size);
  b.coma.material.opacity = lerp(0.1, 0.9, near);
}
function frame(now) {
  const dt = Math.min(100, Math.max(0, now - prior));
  prior = now;
  if (live) time = Date.now();
  else if (run) {
    if (sandbox) {
      const went = sandbox.step((dt * sign * rate) / DAY, (big, small) => {
        const the = (b, cap) => (b === sun ? (cap ? "The Sun" : "the Sun") : b.thrown ? (cap ? "The " : "the ") + b.name.toLowerCase() : b.name);
        toast(`${the(small.body, 1)} ${big.m > 0.05 ? "fell into" : "crashed into"} ${the(big.body)}.`);
        spawnShock(big.r, big.body.color || "#ffbe73", clamp(0.45 + big.m * 1.4, 0.45, 4.2), 1400);
        sound.impact(big.m > 0.05);
        small.body.asleep = true;
        if (small.body.track) small.body.track.visible = false;
        if (focus === small.body || focus?.host === small.body) visit(big.body);
      });
      time += went * DAY;
      if (time > 8e15 || time < -8e15) run = false;
      const star = sandbox.star();
      for (const i of sandbox.items) {
        if (gone.has(i) || i === star || now - prevSim < 500) continue;
        const r = i.r.distanceTo(star.r);
        if (r > 130 && tmp.subVectors(i.v, star.v).lengthSq() / 2 > (GM * star.m) / r) {
          gone.add(i);
          toast(i.body.name + " has been flung out of the system.");
        }
      }
      if (now - prevSim > 500) prevSim = now;
    } else {
      time += dt * sign * rate;
      if (time > hi || time < lo) jump(time);
    }
  }
  if (sandbox) bodies.forEach((b) => b.host && (b.asleep = b.host.asleep));
  arrange();
  const str = new Date(time).toISOString().slice(0, 19).replace("T", "  ").replace(/^\+0*/, "") + " UTC";
  if (clock.textContent !== str) {
    clock.textContent = str;
    slider.value = time / DAY;
  }
  steer(dt);
  const scale = 1 / eye.D, tick = now / 1000, shown = [], dpr = renderer.getPixelRatio();
  hits = [];
  sun.px = 0;
  for (const b of bodies) {
    setLabelVisible(b.label, false);
    drawBody(b, scale, tick, shown);
  }
  // Light-speed pulse (1c wavefront)
  if (pulse && !skyMode && !sandbox) {
    const rAU = Math.max(0, (time - pulse.startTime) * C_AU_PER_MS);
    pulse.radiusAU = rAU;
    const centerView = pulse.origin === sun ? sun.view : squeeze(pulse.startPos, tmp2);
    const visR = !trueScale && pulse.origin === sun ? squeeze(tmp.set(Math.max(rAU, 1e-6), 0, 0), tmp).length() : rAU;
    pulseGroup.visible = visR > 1e-7;
    pulseGroup.position.subVectors(centerView, eye.T).multiplyScalar(scale);
    pulseGroup.scale.setScalar(visR * scale);
    pulseGroup.vert.quaternion.copy(cam.quaternion);
    pulseGroup.u.opacity.value = clamp(1.05 - smooth(rAU, 120, 260) * 0.65, 0.3, 0.95);
    for (const b of bodies) {
      if (pulse.hit.has(b) || b.asleep) continue;
      if (b.pos.distanceTo(pulse.startPos) <= rAU) {
        pulse.hit.add(b);
        const notable = b.group === "planet" || b === sun || b === byName.Moon || b.group === "craft" || b.name === "Pluto";
        if (notable) {
          pulse.lastHit = b.name;
          spawnShock(b.view, "#f5d48a", Math.max(b.R * 20, eye.D * 0.032), 950);
          sound.chime(clamp(0.88 - Math.log10(Math.max(rAU, 0.01) + 1) * 0.3, 0.15, 0.9), 0.11);
        }
      }
    }
    $("#pulse-text").textContent =
      `Light pulse from ${pulse.origin.name} · ${light(rAU)}` + (pulse.lastHit ? ` · reached ${pulse.lastHit}` : "");
  } else {
    pulseGroup.visible = false;
  }
  // Expanding shockwave rings (Sandbox impacts + Light pulse crossings)
  for (let i = shocks.length - 1; i >= 0; i--) {
    const sh = shocks[i], p = (now - sh.born) / sh.duration;
    if (p >= 1) {
      scene.remove(sh.mesh);
      sh.mesh.material.dispose();
      shocks.splice(i, 1);
      continue;
    }
    const ease = 1 - (1 - p) ** 3;
    sh.mesh.visible = !skyMode;
    sh.mesh.position.subVectors(sh.pos, eye.T).multiplyScalar(scale);
    sh.mesh.scale.setScalar(Math.max(1e-6, sh.maxAU * ease * scale));
    sh.u.opacity.value = (1 - p) ** 1.4;
  }
  // Scale comparison ghost next to focused body
  setLabelVisible(ghostTag, false);
  if (compareOn && focus && !skyMode) {
    const m = compareMeta(focus);
    const focusSize = focus.group3.scale.x;
    const camRight = new V(1, 0, 0).applyQuaternion(cam.quaternion);
    const camUp = new V(0, 1, 0).applyQuaternion(cam.quaternion);
    const ghostR = focusSize * (m.radius / focus.radius);
    const ghostH = m.height ? focusSize * (m.height / focus.radius) : ghostR * 2;
    const drawR = m.kind === "sphere" ? ghostR : ghostH / 2;
    const gap = focusSize + drawR + Math.max(focusSize, drawR) * 0.32;
    ghostGroup.visible = true;
    ghostGroup.position.copy(focus.p).addScaledVector(camRight, gap);
    ghostGroup.sphere.visible = m.kind === "sphere";
    ghostGroup.peak.visible = m.kind === "peak";
    ghostGroup.human.visible = m.kind === "human";
    if (m.kind === "sphere") {
      const tex = load(m.map);
      ghostGroup.u.surface.value = tex.ready ? tex : blank;
      ghostGroup.u.textured.value = tex.ready ? 1 : 0;
      ghostGroup.u.tint.value.copy(raw(m.tint));
      ghostGroup.u.tick.value = tick;
      ghostGroup.sphere.scale.setScalar(ghostR);
      ghostGroup.sphere.rotation.y = tick * 0.14;
      // If ghost is tiny (e.g., Earth next to the Sun), show a crisp golden locator ring
      const ghostPx = (lens * ghostR) / Math.max(ghostGroup.position.distanceTo(cam.position), 1e-6);
      ghostGroup.callout.visible = ghostPx < 8;
      if (ghostGroup.callout.visible) {
        ghostGroup.callout.scale.setScalar((14 * ghostGroup.position.distanceTo(cam.position)) / lens);
        ghostGroup.callout.quaternion.copy(cam.quaternion);
        ghostGroup.callout.rotateX(Math.PI / 2);
      }
    } else if (m.kind === "peak") {
      ghostGroup.peak.scale.setScalar(ghostH);
      ghostGroup.peak.quaternion.copy(cam.quaternion);
      ghostGroup.callout.visible = false;
    } else {
      ghostGroup.human.scale.setScalar(ghostH);
      ghostGroup.human.quaternion.copy(cam.quaternion);
      ghostGroup.callout.visible = false;
    }
    const labelOff = Math.max(drawR, (14 * ghostGroup.position.distanceTo(cam.position)) / lens) * 1.25;
    const belowPos = ghostGroup.position.clone().addScaledVector(camUp, -labelOff);
    tmp.copy(belowPos).project(cam);
    let gx = ((tmp.x + 1) * W) / 2, gy = ((1 - tmp.y) * H) / 2;
    // Flip label above the ghost if it would collide with the bottom-right ruler or zoom controls
    if (gy > H - 205) {
      const abovePos = ghostGroup.position.clone().addScaledVector(camUp, labelOff);
      tmp.copy(abovePos).project(cam);
      gx = ((tmp.x + 1) * W) / 2;
      gy = ((1 - tmp.y) * H) / 2;
    }
    if (tmp.z > -1 && tmp.z < 1) {
      ghostTag.textContent =
        m.kind === "sphere"
          ? `${m.label} (${fmt(focus.radius / m.radius, focus.radius / m.radius < 1 ? 2 : 1)}×)`
          : m.kind === "peak"
            ? "Mt. Everest · 8.85 km"
            : "Human · 1.75 m";
      const safeX = clamp(gx, 90, W - (gy > H - 290 ? 130 : 80));
      const safeY = clamp(gy, 84, H - 150);
      ghostTag.style.transform = `translate(${safeX.toFixed(1)}px,${safeY.toFixed(1)}px) translateX(-50%)`;
      setLabelVisible(ghostTag, gx > -40 && gx < W + 40);
    }
  } else {
    ghostGroup.visible = false;
  }
  const fade = trueScale ? smooth(eye.D, 0.25, 2.2) : smooth(eye.D, 1, 8);
  belts.forEach((m, i) => {
    m.visible = !skyMode && !sandbox && smalls && fade > 0;
    m.u.target.value.copy(eye.T);
    m.u.scale.value = scale;
    m.u.days.value = (time - Date.UTC(2000, 0, 1, 12)) / DAY;
    m.u.px.value = dpr * 1.25;
    m.u.opacity.value = fade * [0.42, 0.3, 0.42][i] * (i < 2 ? 1 - 0.55 * smooth(eye.D, 30, 160) : smooth(eye.D, 6, 40));
  });
  if (sandbox) {
    const a = debris.geometry.attributes.position;
    a.array.set(sandbox.debris.x);
    a.needsUpdate = true;
    debris.visible = !skyMode;
    debris.u.target.value.copy(eye.T);
    debris.u.scale.value = scale;
    debris.u.px.value = dpr;
    // Spacetime gravity well mesh
    wellMesh.visible = !skyMode && wellOn;
    if (wellMesh.visible) {
      const pos = wellMesh.geometry.attributes.position.array;
      const col = wellMesh.geometry.attributes.color.array;
      const base = wellMesh.base;
      const heavy = sandbox.items.filter((it) => it.m > 1e-5);
      for (let i = 0; i < wellMesh.verts; i++) {
        const bx = base[i * 2], bz = base[i * 2 + 1];
        let pot = 0;
        for (const it of heavy) {
          const dx = bx - it.r.x, dz = bz - it.r.z;
          pot += it.m / Math.sqrt(dx * dx + dz * dz + 0.55);
        }
        const dip = Math.min(7.5, pot * 2.4);
        const k = i * 3;
        pos[k] = (bx - eye.T.x) * scale;
        pos[k + 1] = (-dip - eye.T.y) * scale;
        pos[k + 2] = (bz - eye.T.z) * scale;
        const glowT = clamp(dip / 3.8, 0, 1);
        col[k] = lerp(0.36, 0.96, glowT);
        col[k + 1] = lerp(0.52, 0.78, glowT);
        col[k + 2] = lerp(0.78, 0.54, glowT);
      }
      wellMesh.geometry.attributes.position.needsUpdate = true;
      wellMesh.geometry.attributes.color.needsUpdate = true;
    }
    // Armed drop-ring & slingshot preview
    const dropAt = throwing ? throwing.at : arming ? hoverGround : null;
    dropRing.visible = !skyMode && !!dropAt;
    if (dropRing.visible) {
      dropRing.position.subVectors(dropAt, eye.T).multiplyScalar(scale);
      dropRing.scale.setScalar(0.032);
    }
    slingshotLine.visible = !skyMode && !!(throwing && throwing.moved);
    if (slingshotLine.visible) {
      const sp = slingshotLine.geometry.attributes.position.array;
      tmp.subVectors(throwing.at, eye.T).multiplyScalar(scale);
      tmp2.subVectors(throwing.to, eye.T).multiplyScalar(scale);
      sp[0] = tmp.x; sp[1] = tmp.y; sp[2] = tmp.z;
      sp[3] = tmp2.x; sp[4] = tmp2.y; sp[5] = tmp2.z;
      slingshotLine.geometry.attributes.position.needsUpdate = true;
    }
    aim.visible = !!throwing;
    if (throwing) {
      const { r, v, mu, center } = launchState(), o = fromState(r, v, mu), u = aim.u;
      const q = o.hyper ? -o.a * (o.e - 1) : o.a * (1 - o.e);
      const impact = !o.hyper && q < Math.max(center.size * 2.2, 0.06);
      u.color.value.copy(raw(impact ? "#ff6b6b" : o.hyper ? "#7fd4ff" : "#efc990"));
      u.A.value.copy(o.A);
      u.B.value.copy(o.B);
      u.E.value = o.E;
      u.hyper.value = +o.hyper;
      u.reach.value = o.hyper ? Math.max(Math.acosh(Math.max(1.01, 60 / (Math.abs(o.a) * o.e))), Math.abs(o.E) + 0.5) : Math.PI;
      u.at.value.subVectors(tmp.copy(center.r).add(r), eye.T).multiplyScalar(scale);
      u.scale.value = scale;
      u.px.value = 2.1 / lens;
      u.opacity.value = 0.95;
      const period = !o.hyper && o.a > 0 ? tau * Math.sqrt(o.a ** 3 / mu) : 0;
      dish.textContent = impact
        ? `${speedOf(v)} · will plunge into ${center.body === sun ? "the Sun" : center.body.name}`
        : o.hyper
          ? `${speedOf(v)} · will escape`
          : `${speedOf(v)} · orbit ${span(period)}`;
    }
  } else {
    wellMesh.visible = dropRing.visible = slingshotLine.visible = false;
  }
  const star = distantStar;
  const world = skyMode && starFocus >= 0 ? stars[starFocus].world : null;
  drawAlien(world, scale, tick);
  star.group3.visible = skyMode && starFocus >= 0 && !world;
  if (star.group3.visible) {
    const s = scale;
    star.globe.geometry = balls[2];
    star.group3.position.set(0, 0, 0);
    star.group3.scale.setScalar(s);
    star.u.tick.value = tick;
    star.u.detail.value = 1;
    star.u.tint.value.copy(raw(stars[starFocus][5]));
    star.halo.material.color.set(stars[starFocus][5]);
    star.flare.material.color.set(stars[starFocus][5]);
    star.flare.scale.setScalar(17);
    star.flare.material.opacity = 0.25;
  }
  starLabels.forEach((l) => (setLabelVisible(l, false), (l.ring.hidden = true)));
  constLabels.forEach((l) => setLabelVisible(l, false));
  compassLabels.forEach((l) => setLabelVisible(l, false));
  const inSkyOverview = skyMode && starFocus < 0;
  constLinesAll.visible = inSkyOverview && showConstellations;
  constLinesActive.visible = inSkyOverview && showConstellations && activeConst >= 0;
  horizonGroup.visible = inSkyOverview && skyHorizon;
  if (inSkyOverview) {
    skyMarks(shown);
    if (showConstellations) {
      const leftPad = mobile ? 24 : 240, rightPad = mobile ? 24 : 140;
      constellations.forEach((c, i) => {
        const v = tmp.copy(c.dir).multiplyScalar(20).applyMatrix4(scam.matrixWorldInverse);
        if (v.z >= 0) return;
        v.applyMatrix4(scam.projectionMatrix);
        const x = ((v.x + 1) * W) / 2, y = ((1 - v.y) * H) / 2;
        if (x > leftPad && x < W - rightPad && y > 96 && y < H - 140) {
          constLabels[i].style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`;
          setLabelVisible(constLabels[i], true);
        }
      });
    }
    if (skyHorizon) {
      const { zenith, east, north } = earthBasis(time);
      horizonGroup.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(east, zenith, north.clone().negate()));
      const dirs = [north, east, north.clone().negate(), east.clone().negate()];
      dirs.forEach((d, i) => {
        const v = tmp.copy(d).multiplyScalar(19.5).applyMatrix4(scam.matrixWorldInverse);
        if (v.z >= 0) return;
        v.applyMatrix4(scam.projectionMatrix);
        const x = ((v.x + 1) * W) / 2, y = ((1 - v.y) * H) / 2;
        if (x > 30 && x < W - 30 && y > 80 && y < H - 110) {
          compassLabels[i].style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`;
          setLabelVisible(compassLabels[i], true);
        }
      });
      if (activeConst >= 0) updateConstCardAlt();
    }
  }
  layout(shown);
  if (closeUp()) info();
  if (!skyMode) ruler();
  sound.update(eye.D, skyMode, !!sandbox, rate);
  sm.uniforms.power.value = skyMode && starFocus < 0 ? 1.9 : 1.05;
  sm.uniforms.px.value = dpr * (skyMode && starFocus < 0 ? 1.15 : 0.92);
  milky.material.opacity = skyMode && starFocus < 0 ? 1 : 0.8;
  renderer.clear();
  renderer.render(sky, scam);
  renderer.clearDepth();
  renderer.render(scene, cam);
  requestAnimationFrame(frame);
}

/* ---------- begin ---------- */
resize();
menu();
modes();
skyControls();
arrange();
tickControls();
const query = new URLSearchParams(location.search),
  find = (q) => (a) => a.toLowerCase() === (q || "").toLowerCase();
const wantStar = stars.findIndex((s) => find(query.get("star"))(s[1])),
  wantBody = bodies.find((b) => find(query.get("planet"))(b.name));
if (query.has("star")) {
  skyMode = true;
  menu();
  visitStar(wantStar);
} else {
  // Open wide on the whole system, then settle in among the planets
  eye.D = 120 * narrow();
  eye.pitch = 1.0;
  eye.yaw = 0.1;
  wantBody ? visit(wantBody) : (chrome(), home());
}
window.orrery = { visit: (n) => visit(byName[n]), jump, byName, eye, get focus() { return focus; }, get sandbox() { return sandbox; }, setRate: (r) => ((rate = r), (run = !!r), (live = false)), get flying() { return !!flight; } };
requestAnimationFrame(frame);
