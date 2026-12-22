// High-detail procedural 3D spacecraft models (Voyager 1/2 + New Horizons) with space reflections.
import * as T from "./three.js";

const tau = Math.PI * 2;
const V = T.Vector3;

function makeCanvas(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"), w, h);
  const tex = new T.CanvasTexture(c);
  tex.anisotropy = 8;
  return tex;
}

// Crinkled Kapton gold MLI thermal blanket bump + albedo texture
function foilTextures() {
  const bump = makeCanvas(512, 512, (x, w, h) => {
    x.fillStyle = "#808080";
    x.fillRect(0, 0, w, h);
    // Faceted crinkle triangles for authentic Kapton foil specular breakup
    let s = 137;
    const rnd = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
    for (let i = 0; i < 650; i++) {
      const cx = rnd() * w, cy = rnd() * h, r = 10 + rnd() * 34;
      const g = x.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
      const a = 70 + Math.floor(rnd() * 145), b = 55 + Math.floor(rnd() * 145);
      g.addColorStop(0, `rgb(${a},${a},${a})`);
      g.addColorStop(1, `rgb(${b},${b},${b})`);
      x.fillStyle = g;
      x.beginPath();
      const sides = 3 + Math.floor(rnd() * 3);
      for (let k = 0; k < sides; k++) {
        const ang = (k / sides) * tau + rnd() * 0.7;
        const px = cx + Math.cos(ang) * r * (0.6 + rnd() * 0.6);
        const py = cy + Math.sin(ang) * r * (0.6 + rnd() * 0.6);
        k ? x.lineTo(px, py) : x.moveTo(px, py);
      }
      x.closePath();
      x.fill();
    }
    // Crisp seam folds
    x.strokeStyle = "rgba(30,30,30,0.45)";
    x.lineWidth = 2;
    for (let i = 0; i < 14; i++) {
      x.beginPath();
      x.moveTo(rnd() * w, 0);
      x.lineTo(rnd() * w, h);
      x.stroke();
    }
  });
  bump.wrapS = bump.wrapT = T.RepeatWrapping;
  bump.repeat.set(2, 2);

  const color = makeCanvas(256, 256, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#e7be62");
    g.addColorStop(0.5, "#c99232");
    g.addColorStop(1, "#f0ca72");
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
    let s = 42;
    const rnd = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
    for (let i = 0; i < 180; i++) {
      x.fillStyle = rnd() > 0.5 ? "rgba(255,236,170,0.12)" : "rgba(120,72,18,0.14)";
      x.beginPath();
      x.arc(rnd() * w, rnd() * h, 6 + rnd() * 22, 0, tau);
      x.fill();
    }
  });
  color.colorSpace = T.SRGBColorSpace;
  color.wrapS = color.wrapT = T.RepeatWrapping;
  return { bump, color };
}

// White thermal-paint dish panel seams (radial gores + concentric stiffener bands)
function dishTexture() {
  const t = makeCanvas(512, 512, (x, w, h) => {
    const g = x.createRadialGradient(w / 2, h / 2, 18, w / 2, h / 2, w / 2);
    g.addColorStop(0, "#d8d4cb");
    g.addColorStop(0.25, "#eeece6");
    g.addColorStop(0.86, "#e5e3dc");
    g.addColorStop(1, "#c8c5bc");
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
    x.strokeStyle = "rgba(85,92,104,0.22)";
    x.lineWidth = 1.5;
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * tau;
      x.beginPath();
      x.moveTo(w / 2 + Math.cos(a) * 26, h / 2 + Math.sin(a) * 26);
      x.lineTo(w / 2 + Math.cos(a) * (w / 2), h / 2 + Math.sin(a) * (h / 2));
      x.stroke();
    }
    for (const r of [68, 138, 206, 244]) {
      x.beginPath();
      x.arc(w / 2, h / 2, r, 0, tau);
      x.stroke();
    }
  });
  t.colorSpace = T.SRGBColorSpace;
  return t;
}

// The Voyager Golden Record cover (etched pulsar map, disc, hydrogen diagram)
function goldenRecordTexture() {
  const t = makeCanvas(256, 256, (x, w, h) => {
    const cx = w / 2, cy = h / 2;
    const g = x.createRadialGradient(cx - 28, cy - 30, 8, cx, cy, 124);
    g.addColorStop(0, "#fff2bd");
    g.addColorStop(0.45, "#e6b94c");
    g.addColorStop(0.88, "#bd8928");
    g.addColorStop(1, "#7d5514");
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);

    x.strokeStyle = "rgba(74, 48, 8, 0.72)";
    x.lineWidth = 2;
    // Outer rim & disc icon (upper-left)
    x.beginPath(); x.arc(cx, cy, 114, 0, tau); x.stroke();
    x.beginPath(); x.arc(cx - 42, cy - 38, 30, 0, tau); x.stroke();
    x.beginPath(); x.arc(cx - 42, cy - 38, 10, 0, tau); x.stroke();
    // Pulsar map (lower-left starburst)
    const px = cx - 44, py = cy + 40;
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * tau + 0.15, len = 18 + ((i * 19) % 30);
      x.beginPath();
      x.moveTo(px, py);
      x.lineTo(px + Math.cos(a) * len, py + Math.sin(a) * len);
      x.stroke();
    }
    // Waveform + TV frame (upper-right)
    x.strokeRect(cx + 14, cy - 60, 56, 36);
    x.beginPath(); x.arc(cx + 42, cy - 42, 12, 0, tau); x.stroke();
    // Hydrogen hyperfine transition (lower-right)
    x.beginPath(); x.arc(cx + 22, cy + 44, 13, 0, tau); x.stroke();
    x.beginPath(); x.arc(cx + 60, cy + 44, 13, 0, tau); x.stroke();
    x.beginPath(); x.moveTo(cx + 35, cy + 44); x.lineTo(cx + 47, cy + 44); x.stroke();
  });
  t.colorSpace = T.SRGBColorSpace;
  return t;
}

// Procedural space environment reflection map so metallic gold/titanium glint realistically
export function probeEnv(renderer) {
  const pmrem = new T.PMREMGenerator(renderer);
  const envScene = new T.Scene();
  envScene.background = new T.Color(0x060b16);
  const addLamp = (color, pos, r) => {
    const m = new T.Mesh(new T.SphereGeometry(r, 16, 12), new T.MeshBasicMaterial({ color }));
    m.position.set(...pos);
    envScene.add(m);
  };
  // Bright solar highlight + soft warm bounce + cool celestial nebula fill
  addLamp(0xfff5e0, [8, 7, 6], 2.4);
  addLamp(0xffe1a8, [4, -4, 7], 1.6);
  addLamp(0x6d98df, [-9, 4, -6], 4.2);
  addLamp(0x36527d, [0, -10, -4], 5.0);
  const tex = pmrem.fromScene(envScene, 0.04).texture;
  pmrem.dispose();
  return tex;
}

let sharedMats = null;
function mats(envMap) {
  if (sharedMats) return sharedMats;
  const foil = foilTextures();
  const dishTex = dishTexture();
  const recTex = goldenRecordTexture();
  sharedMats = {
    dish: new T.MeshStandardMaterial({
      map: dishTex,
      roughness: 0.42,
      metalness: 0.14,
      side: T.DoubleSide,
      envMap,
      envMapIntensity: 0.85,
    }),
    dishBack: new T.MeshStandardMaterial({
      color: 0xd4d2cc,
      roughness: 0.52,
      metalness: 0.25,
      envMap,
      envMapIntensity: 0.9,
    }),
    goldFoil: new T.MeshStandardMaterial({
      map: foil.color,
      bumpMap: foil.bump,
      bumpScale: 0.035,
      roughness: 0.34,
      metalness: 0.86,
      envMap,
      envMapIntensity: 1.45,
    }),
    darkBlanket: new T.MeshStandardMaterial({
      color: 0x262a33,
      bumpMap: foil.bump,
      bumpScale: 0.025,
      roughness: 0.56,
      metalness: 0.42,
      envMap,
      envMapIntensity: 1.0,
    }),
    titanium: new T.MeshStandardMaterial({
      color: 0x3b414d,
      roughness: 0.38,
      metalness: 0.78,
      envMap,
      envMapIntensity: 1.25,
    }),
    aluminum: new T.MeshStandardMaterial({
      color: 0xd8dce2,
      roughness: 0.28,
      metalness: 0.84,
      envMap,
      envMapIntensity: 1.3,
    }),
    rtgBody: new T.MeshStandardMaterial({
      color: 0x242730,
      emissive: 0x2a1005,
      emissiveIntensity: 0.55,
      roughness: 0.45,
      metalness: 0.72,
      envMap,
      envMapIntensity: 1.15,
    }),
    optic: new T.MeshStandardMaterial({
      color: 0x162b4d,
      emissive: 0x0b1f3f,
      emissiveIntensity: 0.6,
      roughness: 0.08,
      metalness: 0.95,
      envMap,
      envMapIntensity: 1.8,
    }),
    record: new T.MeshStandardMaterial({
      map: recTex,
      roughness: 0.22,
      metalness: 0.92,
      envMap,
      envMapIntensity: 1.7,
    }),
  };
  return sharedMats;
}

// Helper: strut between two 3D points
function strut(parent, a, b, radius, mat) {
  const len = a.distanceTo(b);
  if (len < 1e-5) return;
  const m = new T.Mesh(new T.CylinderGeometry(radius, radius, len, 6), mat);
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new V(0, 1, 0), b.clone().sub(a).normalize());
  parent.add(m);
}

// Open triangular lattice truss boom (much richer silhouette than a solid rod)
function trussBoom(parent, from, to, width, bays, mat) {
  const dir = to.clone().sub(from), len = dir.length();
  dir.normalize();
  const ref = Math.abs(dir.y) < 0.9 ? new V(0, 1, 0) : new V(1, 0, 0);
  const u = new V().crossVectors(dir, ref).normalize();
  const v = new V().crossVectors(dir, u).normalize();
  const corners = [0, 1, 2].map((k) => {
    const a = (k / 3) * tau;
    return u.clone().multiplyScalar(Math.cos(a) * width).addScaledVector(v, Math.sin(a) * width);
  });
  // Three longitudinal longerons
  for (const c of corners) strut(parent, from.clone().add(c), to.clone().add(c), width * 0.13, mat);
  // Cross-bracing bays
  for (let i = 0; i <= bays; i++) {
    const base = from.clone().addScaledVector(dir, (i / bays) * len);
    const next = i < bays ? from.clone().addScaledVector(dir, ((i + 1) / bays) * len) : null;
    for (let k = 0; k < 3; k++) {
      const p1 = base.clone().add(corners[k]);
      const p2 = base.clone().add(corners[(k + 1) % 3]);
      strut(parent, p1, p2, width * 0.085, mat);
      if (next) strut(parent, p1, next.clone().add(corners[(k + 1) % 3]), width * 0.075, mat);
    }
  }
}

export function buildProbe(name, envMap) {
  const M = mats(envMap);
  const g = new T.Group();
  const add = (geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
    const m = new T.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    g.add(m);
    return m;
  };

  // ---------- 1. 3.7m High-Gain Parabolic Dish (+Y faces Earth/Sun) ----------
  const dishPts = [...Array(24)].map((_, i) => {
    const t = i / 23;
    return new T.Vector2(0.06 + t * 0.94, t * t * 0.27);
  });
  const dishGeo = new T.LatheGeometry(dishPts, 64);
  // Planar top-down UVs so radial dish texture aligns cleanly
  const dp = dishGeo.attributes.position, duv = dishGeo.attributes.uv;
  for (let i = 0; i < dp.count; i++) {
    duv.setXY(i, dp.getX(i) * 0.5 + 0.5, dp.getZ(i) * 0.5 + 0.5);
  }
  add(dishGeo, M.dish, 0, 0.12, 0);

  // Rolled outer rim torus + inner backing stiffener rings
  add(new T.TorusGeometry(0.995, 0.016, 12, 64), M.aluminum, 0, 0.39, 0, Math.PI / 2);
  add(new T.TorusGeometry(0.62, 0.011, 8, 48), M.dishBack, 0, 0.215, 0, Math.PI / 2);
  add(new T.TorusGeometry(0.35, 0.012, 8, 36), M.dishBack, 0, 0.145, 0, Math.PI / 2);

  // 12 radial structural ribs visible on the underside of the dish
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * tau;
    const p0 = new V(Math.cos(a) * 0.26, 0.125, Math.sin(a) * 0.26);
    const p1 = new V(Math.cos(a) * 0.62, 0.205, Math.sin(a) * 0.62);
    const p2 = new V(Math.cos(a) * 0.97, 0.375, Math.sin(a) * 0.97);
    strut(g, p0, p1, 0.0085, M.dishBack);
    strut(g, p1, p2, 0.007, M.dishBack);
  }

  // Central feed horn + Cassegrain sub-reflector & tripod struts
  add(new T.CylinderGeometry(0.055, 0.08, 0.09, 20), M.goldFoil, 0, 0.155, 0);
  add(new T.CylinderGeometry(0.095, 0.135, 0.085, 24), M.titanium, 0, 0.58, 0);
  add(new T.CylinderGeometry(0.145, 0.145, 0.022, 24), M.aluminum, 0, 0.54, 0);
  add(new T.CylinderGeometry(0.04, 0.06, 0.05, 16), M.goldFoil, 0, 0.64, 0);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * tau + 0.25;
    strut(g, new V(Math.cos(a) * 0.72, 0.265, Math.sin(a) * 0.72), new V(Math.cos(a) * 0.09, 0.555, Math.sin(a) * 0.09), 0.012, M.aluminum);
    add(new T.BoxGeometry(0.045, 0.03, 0.045), M.titanium, Math.cos(a) * 0.72, 0.26, Math.sin(a) * 0.72, 0, -a);
  }

  // ---------- 2. Decagonal Main Bus (10 bays + thermal foil + Golden Record) ----------
  const isNH = name === "New Horizons";
  if (isNH) {
    // New Horizons: gold-wrapped triangular "grand piano" bus
    add(new T.CylinderGeometry(0.54, 0.54, 0.26, 3), M.goldFoil, 0, -0.04, 0, 0, 0.4);
    add(new T.CylinderGeometry(0.28, 0.36, 0.14, 10), M.darkBlanket, 0, 0.09, 0);
    // Single large finned RTG sticking out one side
    const rtgPos = new V(0.95, -0.08, 0.06);
    strut(g, new V(0.35, -0.06, 0.02), rtgPos, 0.032, M.titanium);
    add(new T.CylinderGeometry(0.11, 0.12, 0.58, 16), M.rtgBody, 1.05, -0.09, 0.06, 0, 0, Math.PI / 2);
    for (let f = 0; f < 6; f++) {
      const a = (f / 6) * tau;
      add(new T.BoxGeometry(0.52, 0.012, 0.09), M.rtgBody, 1.05, -0.09 + Math.sin(a) * 0.135, 0.06 + Math.cos(a) * 0.135, a, 0, 0);
    }
    return g;
  }

  // Voyager 1 & 2: iconic 10-sided decagonal bus with dark thermal blanket + gold foil bays
  add(new T.CylinderGeometry(0.47, 0.47, 0.24, 10), M.darkBlanket, 0, -0.05, 0);
  // Top and bottom gold-foil structural trim rings
  add(new T.CylinderGeometry(0.49, 0.49, 0.036, 10), M.goldFoil, 0, 0.065, 0);
  add(new T.CylinderGeometry(0.49, 0.49, 0.036, 10), M.goldFoil, 0, -0.165, 0);
  // Central spherical hydrazine propellant tank nestled inside the bus underside
  add(new T.SphereGeometry(0.24, 24, 16), M.goldFoil, 0, -0.13, 0);
  // 10 electronics bays & thermal louvers around the decagon faces
  for (let i = 0; i < 10; i++) {
    const a = ((i + 0.5) / 10) * tau;
    const rx = Math.cos(a) * 0.455, rz = Math.sin(a) * 0.455;
    add(new T.BoxGeometry(0.055, 0.17, 0.22), i % 3 === 0 ? M.goldFoil : M.titanium, rx, -0.05, rz, 0, -a, 0);
    // Struts connecting bus top ring to underside of the parabolic dish
    strut(g, new V(Math.cos(a) * 0.44, 0.07, Math.sin(a) * 0.44), new V(Math.cos(a) * 0.49, 0.18, Math.sin(a) * 0.49), 0.011, M.aluminum);
  }
  // THE GOLDEN RECORD mounted prominently on bay #1 of the decagonal bus!
  {
    const a = (1.5 / 10) * tau;
    const rec = new T.Mesh(new T.CylinderGeometry(0.088, 0.088, 0.016, 32), M.record);
    rec.position.set(Math.cos(a) * 0.49, -0.05, Math.sin(a) * 0.49);
    rec.quaternion.setFromUnitVectors(new V(0, 1, 0), new V(Math.cos(a), 0, Math.sin(a)));
    g.add(rec);
  }

  // ---------- 3. Three Stacked Finned MHW-RTGs on Boom ----------
  trussBoom(g, new V(0.44, -0.08, 0.04), new V(1.05, -0.16, 0.11), 0.05, 5, M.titanium);
  const rtgDir = new V(0.98, -0.16, 0.11).normalize();
  const rtgGroup = new T.Group();
  rtgGroup.position.set(1.05, -0.16, 0.11);
  rtgGroup.quaternion.setFromUnitVectors(new V(1, 0, 0), rtgDir);
  for (let i = 0; i < 3; i++) {
    const x = 0.18 + i * 0.33;
    const cyl = new T.Mesh(new T.CylinderGeometry(0.095, 0.095, 0.28, 16), M.rtgBody);
    cyl.position.set(x, 0, 0);
    cyl.rotation.z = Math.PI / 2;
    rtgGroup.add(cyl);
    // Gold end-caps between RTG modules
    const cap = new T.Mesh(new T.CylinderGeometry(0.102, 0.102, 0.025, 16), M.goldFoil);
    cap.position.set(x - 0.15, 0, 0);
    cap.rotation.z = Math.PI / 2;
    rtgGroup.add(cap);
    // 8 radiating heat-rejection fins per RTG
    for (let f = 0; f < 8; f++) {
      const a = (f / 8) * tau;
      const fin = new T.Mesh(new T.BoxGeometry(0.25, 0.008, 0.065), M.rtgBody);
      fin.position.set(x, Math.sin(a) * 0.118, Math.cos(a) * 0.118);
      fin.rotation.x = a;
      rtgGroup.add(fin);
    }
  }
  g.add(rtgGroup);

  // ---------- 4. Science Boom & Imaging Scan Platform (Pale Blue Dot cameras!) ----------
  const sciEnd = new V(-0.22, -0.12, -1.42);
  trussBoom(g, new V(-0.08, -0.08, -0.45), sciEnd, 0.048, 7, M.aluminum);
  const plat = new T.Group();
  plat.position.copy(sciEnd);
  plat.rotation.set(0.18, -0.35, 0);
  // Main scan platform instrument housing
  plat.add(new T.Mesh(new T.BoxGeometry(0.24, 0.18, 0.24), M.goldFoil));
  // Wide-angle & narrow-angle ISS camera barrels with sapphire optics
  for (const [cx, cy, r, len] of [[-0.08, 0.11, 0.042, 0.17], [0.06, 0.12, 0.056, 0.24]]) {
    const barrel = new T.Mesh(new T.CylinderGeometry(r, r * 0.9, len, 18), M.titanium);
    barrel.position.set(cx, cy, -0.05);
    barrel.rotation.x = Math.PI / 2;
    plat.add(barrel);
    const lens = new T.Mesh(new T.CylinderGeometry(r * 0.78, r * 0.78, 0.02, 18), M.optic);
    lens.position.set(cx, cy, -0.05 - len / 2);
    lens.rotation.x = Math.PI / 2;
    plat.add(lens);
  }
  // IRIS infrared spectrometer mini-dish mounted on the scan platform
  const iris = new T.Mesh(new T.CylinderGeometry(0.11, 0.06, 0.08, 20), M.aluminum);
  iris.position.set(0.16, -0.02, -0.06);
  iris.rotation.x = Math.PI / 2;
  plat.add(iris);
  // Cosmic ray / plasma detector cylinder mid-boom
  add(new T.CylinderGeometry(0.065, 0.065, 0.14, 14), M.goldFoil, -0.15, -0.02, -0.88, 0.4, 0, 0.5);
  g.add(plat);

  // ---------- 5. 13m Lattice Magnetometer Truss Boom ----------
  const magStart = new V(-0.44, -0.06, 0.1);
  const magEnd = new V(-3.85, -0.16, 0.95);
  trussBoom(g, magStart, magEnd, 0.036, 22, M.aluminum);
  // Mid-boom & tip triaxial magnetometer sensor pods
  const magMid = magStart.clone().lerp(magEnd, 0.58);
  add(new T.CylinderGeometry(0.048, 0.048, 0.12, 12), M.goldFoil, magMid.x, magMid.y, magMid.z, 0, 0.24, Math.PI / 2);
  add(new T.CylinderGeometry(0.052, 0.044, 0.16, 12), M.goldFoil, magEnd.x, magEnd.y, magEnd.z, 0, 0.24, Math.PI / 2);

  // ---------- 6. Iconic V-Shaped 10m PRA / PWS Whip Antennas ----------
  strut(g, new V(0.32, -0.14, -0.28), new V(2.45, -1.35, -1.85), 0.0085, M.aluminum);
  strut(g, new V(0.18, -0.14, -0.38), new V(0.95, -2.45, -1.75), 0.0085, M.aluminum);

  return g;
}
