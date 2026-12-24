import * as THREE from "./three.js";
import { sunStandIns } from "./oceanPass.js?v=6";

// Animals skinned with licensed field photographs (see skins/CREDITS.md).
// Each skin stacks the levelled side view over its silhouette. Stations are
// [x, dorsal, ventral] in skin pixels, nose to the right, and trace the solid
// body only: whatever the silhouette holds beyond them is fin membrane.
// girth: half-thickness in pixels. eye: x, y, pupil radius. pec: x, y, length.
const fish = {
  achillesTang: { girth: 74, eye: [888, 238, 14], pec: [795, 375, 120], fin: 0x2b2638, tail: [4.6, 0.055],
    body: [[200,285,345],[265,272,348],[330,205,385],[400,150,425],[500,100,458],[600,78,470],[700,85,474],[800,118,462],[880,165,428],[930,215,408],[965,280,395],[990,345,388],[1004,372,380]] },
  chromis: { girth: 82, eye: [950, 274, 12], pec: [770, 330, 150], fin: 0x8d7a72, tail: [6.4, 0.06],
    body: [[215,160,275],[270,150,285],[340,110,330],[420,75,378],[520,48,420],[620,30,445],[700,28,450],[780,45,445],[850,85,425],[910,140,392],[960,205,355],[995,262,335],[1005,300,318]] },
  convictTang: { girth: 74, eye: [913, 188, 11], pec: [795, 330, 140], fin: 0xdfe3c4, tail: [5.2, 0.055],
    body: [[200,232,305],[250,228,308],[310,190,345],[400,120,385],[500,85,425],[600,65,440],[700,55,440],[800,62,410],[870,95,365],[920,150,335],[960,215,315],[990,255,305],[1006,272,290]] },
  durgon: { girth: 84, eye: [800, 92, 9], pec: [770, 195, 90], fin: 0x232a3c, tail: [2.9, 0.035], undulate: 0.022,
    body: [[200,168,245],[260,165,240],[320,140,248],[400,100,275],[480,72,305],[560,50,312],[660,30,318],[760,25,310],[850,48,290],[920,80,255],[970,115,222],[1000,145,195],[1008,162,178]] },
  fourspot: { girth: 62, eye: [858, 290, 13], pec: [745, 350, 150], fin: 0xffd84a, tail: [5, 0.04],
    body: [[165,305,368],[200,285,375],[240,215,400],[320,120,440],[420,65,470],[520,40,482],[620,38,470],[700,55,455],[780,110,440],[850,170,410],[900,220,380],[950,262,352],[985,285,330],[1005,300,318]] },
  goatfish: { girth: 66, eye: [900, 198, 15], pec: [785, 245, 130], fin: 0xf6e7a0, tail: [5, 0.075], barbels: [945, 283],
    body: [[190,225,300],[250,215,302],[330,198,306],[420,150,318],[520,122,326],[620,108,328],[720,98,325],[820,110,312],[900,135,298],[950,165,285],[985,200,268],[1005,232,248]] },
  hawaiianSergeant: { girth: 80, eye: [915, 272, 14], pec: [755, 355, 170], fin: 0xeef0dc, tail: [6, 0.06],
    body: [[205,225,335],[260,205,345],[330,130,390],[420,90,440],[520,65,465],[620,52,472],[720,62,468],[800,95,445],[870,140,410],[930,195,365],[975,245,325],[1005,275,300]] },
  humuhumu: { girth: 84, eye: [797, 120, 12], pec: [735, 275, 95], fin: 0xd8d2c4, tail: [3.1, 0.03], undulate: 0.024,
    body: [[205,180,268],[280,165,300],[360,115,330],[450,75,345],[550,50,358],[650,38,365],[740,42,355],[820,85,325],[900,112,285],[960,135,248],[995,155,215],[1006,165,190]] },
  longnoseButterfly: { girth: 58, eye: [768, 293, 14], pec: [640, 365, 130], fin: 0xeaf4f4, tail: [5.4, 0.035],
    body: [[130,258,325],[160,250,335],[210,150,430],[280,90,455],[380,70,460],[500,75,452],[600,90,440],[680,120,420],[740,190,392],[790,255,360],[840,272,335],[900,282,320],[960,288,312],[1005,292,306]] },
  millet: { girth: 60, eye: [905, 308, 14], pec: [800, 335, 130], fin: 0xffe36a, tail: [5.5, 0.04],
    body: [[135,260,338],[200,262,343],[260,180,390],[330,95,440],[420,55,480],[540,35,498],[660,32,497],[760,45,480],[840,85,440],[900,135,390],[940,200,350],[975,250,310],[1005,280,288]] },
  moorishIdol: { girth: 50, eye: [878, 158, 11], pec: [835, 235, 95], fin: 0xe8f0f2, tail: [4.2, 0.05],
    body: [[430,195,245],[470,190,270],[520,150,345],[600,90,400],[680,70,420],[760,80,415],[820,100,395],[870,140,360],[905,190,310],[930,222,282],[965,240,272],[1003,246,256]] },
  parrotfish: { girth: 98, eye: [886, 166, 8], pec: [755, 245, 130], fin: 0xd79a92, tail: [3.7, 0.05],
    body: [[210,170,275],[270,165,290],[340,125,300],[430,75,312],[540,38,318],[650,28,320],[750,38,315],[840,75,298],[910,115,275],[960,150,250],[995,180,230],[1006,205,215]] },
  saddle: { girth: 66, eye: [912, 154, 8], pec: [780, 205, 120], fin: 0x5b86c8, tail: [3.4, 0.045],
    body: [[190,102,188],[300,98,205],[400,75,225],[500,55,237],[600,45,242],[700,43,244],[790,50,242],[860,70,232],[920,95,215],[970,130,192],[1005,160,172]] },
  yellowTang: { girth: 70, eye: [866, 201, 15], pec: [835, 372, 135], fin: 0xffdf3a, tail: [4.8, 0.045],
    body: [[215,295,402],[250,290,395],[310,220,440],[400,150,490],[500,95,520],[600,60,532],[700,50,525],[780,75,490],[840,130,440],[885,190,392],[920,248,362],[960,282,345],[995,300,330],[1006,312,320]] },
};

const WIDTH = 1024;
const UNIT = 990; // skin pixels per body length
const { lerp, clamp, smoothstep } = THREE.MathUtils;
const cache = new Map();

export function loadPhotoAnimal(id) {
  const build = id === "greenTurtle" ? loadTurtle : fish[id] && loadFish;
  if (!build) return null;
  if (!cache.has(id)) {
    cache.set(id, build(id).catch((error) => {
      console.warn("Photo skin unavailable", id, error);
      return null;
    }));
  }
  return cache.get(id);
}

const loadSkin = (file, v = 1) => new THREE.TextureLoader().loadAsync(`skins/${file}?v=${v}`);

// One horizontal band of a stacked skin, counted from the top.
function band(texture, index, count, color) {
  const t = texture.clone();
  t.repeat.set(1, 1 / count);
  t.offset.set(0, (count - 1 - index) / count);
  t.colorSpace = color ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
}

function stationAt(rows, x) {
  const i = clamp(rows.findIndex((r) => r[0] >= x), 1, rows.length - 1);
  const a = rows[i - 1], b = rows[i];
  const before = rows[i - 2] || a, after = rows[i + 1] || b;
  const span = b[0] - a[0];
  const u = clamp((x - a[0]) / span, 0, 1), v = 1 - u;
  return [1, 2].map((k) => {
    const left = (span * (b[k] - before[k])) / (b[0] - before[0]);
    const right = (span * (after[k] - a[k])) / (after[0] - a[0]);
    return a[k] * v * v * (1 + 2 * u) + b[k] * u * u * (3 - 2 * u) + u * v * (v * left - u * right);
  });
}

function surface(nx, ny, place) {
  const position = [], uv = [], index = [];
  for (let i = 0; i <= nx; i++)
    for (let j = 0; j <= ny; j++) {
      const [p, t] = place(i / nx, j / ny);
      position.push(...p);
      uv.push(...t);
      if (i < nx && j < ny) {
        const a = i * (ny + 1) + j, b = a + ny + 1;
        index.push(a, a + 1, b, b, a + 1, b + 1);
      }
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  // Every other row and column is plenty for a shadow.
  if (nx % 2 === 0 && ny % 2 === 0 && nx * ny > 2000) {
    const few = [], row = ny + 1;
    for (let i = 0; i < nx; i += 2) for (let j = 0; j < ny; j += 2) {
      const a = i * row + j, b = a + 2 * row;
      few.push(a, a + 2, b, b, a + 2, b + 2);
    }
    const coarse = new THREE.BufferGeometry();
    for (const [name, attribute] of Object.entries(g.attributes)) coarse.setAttribute(name, attribute);
    coarse.setIndex(few);
    sunStandIns.set(g, coarse);
  }
  return g;
}

// A pale ray pattern shared by every beating pectoral fin.
let rays;
function rayTexture() {
  if (rays) return rays;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  const fade = g.createLinearGradient(0, 0, 128, 0);
  fade.addColorStop(0, "rgba(255,255,255,.8)");
  fade.addColorStop(0.7, "rgba(255,255,255,.34)");
  fade.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = fade;
  g.fillRect(0, 0, 128, 128);
  g.strokeStyle = fade;
  g.lineWidth = 2;
  for (let y = 4; y < 128; y += 8) {
    g.beginPath(); g.moveTo(0, y); g.lineTo(128, y); g.stroke();
  }
  rays = new THREE.CanvasTexture(c);
  rays.colorSpace = THREE.SRGBColorSpace;
  return rays;
}

const cornea = new THREE.MeshPhysicalMaterial({
  color: 0x050607, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.3,
});
const glint = new THREE.MeshBasicMaterial({ color: 0xf4fdff });
function eyeball(radius, side) {
  const eye = new THREE.Group();
  eye.userData.noSunShadow = true;
  const lens = new THREE.Mesh(new THREE.SphereGeometry(radius, 20, 14), cornea);
  lens.scale.z = 0.45;
  const spark = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.17, 8, 6), glint);
  spark.position.set(radius * 0.3, radius * 0.38, side * radius * 0.4);
  eye.add(lens, spark);
  return eye;
}

async function loadFish(id) {
  const spec = fish[id];
  const skin = await loadSkin(id + ".webp");
  const height = skin.image.height / 2;
  const rows = spec.body;
  const deepest = Math.max(...rows.map((r) => r[2] - r[1]));
  const middle = stationAt(rows, 600).reduce((a, b) => a + b) / 2;
  const first = rows[0][0], last = rows.at(-1)[0];
  const point = (x, y, z) => [(x - WIDTH / 2) / UNIT, (middle - y) / UNIT, z / UNIT];
  const girthAt = (x) => {
    const [top, base] = stationAt(rows, x);
    return spec.girth * Math.pow(Math.max(0, base - top) / deepest, 0.72) *
      lerp(0.35, 1, smoothstep(x, first, first + 230));
  };
  const flankAt = (x, y) => {
    const [top, base] = stationAt(rows, x);
    return girthAt(x) * Math.sqrt(Math.max(0, 1 - ((2 * y - top - base) / (base - top)) ** 2));
  };

  const map = band(skin, 0, 2, true), alphaMap = band(skin, 1, 2, false);
  const bodyMat = new THREE.MeshStandardMaterial({ map, bumpMap: map, bumpScale: 0.0007, roughness: 0.5, metalness: 0, envMapIntensity: 0.5 });
  // Median fins are cut out and write depth. The sheer pectorals blend, in the fixed order OceanStage sets.
  const finMat = new THREE.MeshStandardMaterial({
    map, alphaMap, alphaTest: 0.3, alphaToCoverage: true, roughness: 0.6, envMapIntensity: 0.55, side: THREE.DoubleSide,
  });
  const pecMat = new THREE.MeshStandardMaterial({
    map: rayTexture(), color: spec.fin, transparent: true, opacity: 0.45, roughness: 0.5,
    side: THREE.DoubleSide, depthWrite: false,
  });

  const body = surface(110, 48, (u, v) => {
    const x = lerp(first, last, u);
    const [top, base] = stationAt(rows, x);
    const a = v * 2 * Math.PI;
    const nose = Math.min(1, Math.sqrt(70 * (1 - u))), stalk = Math.min(1, Math.sqrt(16 * u));
    const y = (top + base) / 2 - Math.cos(a) * (base - top) * 0.5 * nose;
    return [point(x, y, Math.sin(a) * girthAt(x) * nose * stalk), [x / WIDTH, 1 - y / height]];
  });
  // Turn the rim's normals sideways so the flank shades continuously into the fins.
  const normal = body.attributes.normal, n = new THREE.Vector3();
  for (let i = 0; i < normal.count; i++) {
    const across = Math.sin(((i % 49) / 48) * 2 * Math.PI);
    n.fromBufferAttribute(normal, i).lerp(new THREE.Vector3(0, 0.1, Math.sign(across) || 1), 0.8 - 0.55 * Math.abs(across)).normalize();
    normal.setXYZ(i, n.x, n.y, n.z);
  }
  // The median plane carries the tail and unpaired fins, rippling away from the body.
  const fins = surface(120, 44, (u, v) => {
    const x = lerp(5, WIDTH - 5, u), y = lerp(5, height - 5, v); // stay clear of the band seam
    const [top, base] = stationAt(rows, clamp(x, first, last));
    const reach = Math.max(0, top - y, y - base, (first - x) * 0.6);
    return [point(x, y, reach * 0.07 * Math.sin(x * 0.045 + y * 0.012)), [x / WIDTH, 1 - y / height]];
  });

  const parts = [[body, bodyMat], [fins, finMat]].map(([g, m]) => new THREE.Mesh(g, m));
  const pecs = [];
  for (const side of [-1, 1]) {
    const eye = eyeball(spec.eye[2] / UNIT, side);
    eye.position.fromArray(point(spec.eye[0], spec.eye[1], side * (flankAt(spec.eye[0], spec.eye[1]) + 0.5)));
    parts.push(eye);

    const [px, py, reach] = spec.pec;
    const fan = surface(10, 12, (u, v) => {
      const a = (v - 0.62) * 1.25, r = (u * reach * (0.82 + 0.18 * Math.sin(v * Math.PI))) / UNIT;
      return [[-Math.cos(a) * r, -Math.sin(a) * r - ((v - 0.5) * 16) / UNIT, side * 0.012 * Math.sin(u * 2.4)], [u, v]];
    });
    const pec = new THREE.Mesh(fan, pecMat);
    pec.position.fromArray(point(px, py, side * (flankAt(px, py) + 1)));
    pec.userData.pectoral = side;
    pecs.push(pec);

    if (spec.barbels) {
      const [bx, by] = spec.barbels;
      const curve = new THREE.CatmullRomCurve3([[0, 0, 3], [-14, 26, 9], [-42, 46, 13]].map(([x, y, z]) =>
        new THREE.Vector3().fromArray(point(bx + x, by + y - 12, side * z))));
      parts.push(new THREE.Mesh(new THREE.TubeGeometry(curve, 14, 0.0032, 6),
        new THREE.MeshStandardMaterial({ color: 0xf1e3cf, roughness: 0.5 })));
    }
  }
  return { photo: true, spec, bodyMat, finMat, pecMat, parts, pecs };
}

// Green turtle: a photograph from directly above, raised by a relief map (tools/turtle_relief.py).
// Relief channels: height above the centreline, depth below it, carapace mask.
async function loadTurtle() {
  const [skin, relief] = await Promise.all([loadSkin("greenTurtle.webp", 3), loadSkin("greenTurtle-height.png", 3)]);
  const height = skin.image.height / 3;
  const canvas = document.createElement("canvas");
  const w = (canvas.width = relief.image.width), h = (canvas.height = relief.image.height);
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(relief.image, 0, 0);
  const data = ctx.getImageData(0, 0, w, h).data;
  const cell = (i, j, k) => data[(clamp(j, 0, h - 1) * w + clamp(i, 0, w - 1)) * 4 + k] / 255;
  const relief3 = (px, py, k) => {
    const x = (px / WIDTH) * w - 0.5, y = (py / height) * h - 0.5, i = Math.floor(x), j = Math.floor(y);
    return lerp(lerp(cell(i, j, k), cell(i + 1, j, k), x - i), lerp(cell(i, j + 1, k), cell(i + 1, j + 1, k), x - i), y - j);
  };
  const MID = 497;
  // Neck and shoulders leave the body below the rim of the shell. The head lifts back up.
  const sag = (x, y) => {
    const dy = Math.abs(y - MID), free = 1 - relief3(x, y, 2);
    const root = dy < 110 && x > 700 ? 1 - smoothstep(x, 850, 960) : x > 500 ? 1 - smoothstep(dy, 200, 400) : smoothstep(x, 20, 200);
    // The rim of the shell curls down over the skin beneath it.
    const rim = (1 - free) * (1 - smoothstep(relief3(x, y, 0) * 0.2, 0.004, 0.075));
    return -0.024 * free * root - 0.032 * rim;
  };
  const sheet = (channel, flip) => {
    const g = surface(150, 146, (u, v) => {
      const x = lerp(5, WIDTH - 5, u), y = lerp(5, height - 5, v);
      return [[(x - WIDTH / 2) / UNIT, sag(x, y) + relief3(x, y, channel) * (flip ? -0.2 : 0.2), (y - MID) / UNIT], [x / WIDTH, 1 - y / height]];
    });
    if (flip) {
      const index = g.index.array;
      for (let i = 0; i < index.length; i += 3) [index[i], index[i + 1]] = [index[i + 1], index[i]];
      g.computeVertexNormals();
    }
    return g;
  };
  const alphaMap = band(skin, 2, 3, false);
  const material = (index) => {
    const map = band(skin, index, 3, true);
    return new THREE.MeshStandardMaterial({ map, alphaMap, alphaTest: 0.5, alphaToCoverage: true, bumpMap: map, bumpScale: 0.0016, roughness: 0.74, metalness: 0, envMapIntensity: 0.5 });
  };
  const topMat = material(0), underMat = material(1);
  underMat.color.setRGB(1.12, 0.96, 0.9);
  const parts = [], sheets = [[sheet(0), topMat], [sheet(1, true), underMat]];
  // Limb vertices only: [index, pivot side, reach beyond the joint, chord offset, fore/hind]
  const limbs = [];
  const p = sheets[0][0].attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) * UNIT + WIDTH / 2, dy = p.getZ(i) * UNIT;
    const free = 1 - smoothstep(relief3(x, dy + MID, 2), 0.05, 0.9);
    const fore = x > 590 && x < 880 && Math.abs(dy) > 150, hind = x < 200 && Math.abs(dy) > 75;
    if (!free || !(fore || hind)) continue;
    const reach = fore ? Math.max(0, Math.abs(dy) - 165) : Math.max(0, 165 - x);
    limbs.push([i, Math.sign(dy), (reach / UNIT) * free, (x - 720) / UNIT, fore]);
  }
  for (const side of [-1, 1]) {
    const eye = eyeball(12 / UNIT, side);
    const y = 553 + side * 35;
    eye.position.set((958 - WIDTH / 2) / UNIT, sag(958, y) + relief3(958, y, 0) * 0.2 - 0.002, (y - MID) / UNIT);
    parts.push(eye);
  }
  return { photo: true, turtle: true, topMat, underMat, sheets, limbs, parts };
}

export function mountPhotoAnimal(actor, template, enhance) {
  const group = new THREE.Group();
  group.scale.setScalar(actor.length);
  actor.wrapper.add(group);
  for (const part of template.parts) group.add(part.clone());
  if (template.turtle) mountTurtle(actor, template, enhance, group);
  else mountFish(actor, template, enhance, group);
  actor.ready = true;
}

function mountFish(actor, { spec, bodyMat, finMat, pecMat, pecs }, enhance, group) {
  const [rate, amp] = spec.tail;
  const swim = {
    phase: actor.phase, freq: rate * (0.94 + 0.1 * actor.speed), amp, wave: 4.6,
    maxX: 0.5, spanX: 1, halfY: 0.25,
  };
  const body = bodyMat.clone(), fin = finMat.clone(), pec = pecMat.clone();
  enhance(body, { key: "photo-skin", swim, scaleStrength: 0.045, scaleFreq: 54,
    causticStrength: 0.2, grimeStrength: 0 });
  enhance(fin, { key: "photo-fin", swim: { ...swim, finWave: spec.undulate || 0.005 }, causticStrength: 0.12, grimeStrength: 0 });
  enhance(pec, { key: "photo-pec", causticStrength: 0.08, grimeStrength: 0 });
  for (const child of group.children) {
    if (child.material === bodyMat) child.material = body;
    if (child.material === finMat) child.material = fin;
  }
  const paddles = pecs.map((p) => {
    const m = p.clone();
    m.material = pec;
    group.add(m);
    return m;
  });
  const row = rate * 1.35;
  actor.animate = (t) => {
    for (const p of paddles) {
      const side = p.userData.pectoral;
      p.rotation.y = side * (0.42 + 0.32 * Math.sin(t * row + 0.3 * Math.sin(1.7 * t) + side * 0.2));
      p.rotation.x = side * 0.12 * Math.cos(t * row);
    }
  };
}

function mountTurtle(actor, { topMat, underMat, sheets, limbs }, enhance, group) {
  const moving = sheets.map(([geometry, base], i) => {
    const material = base.clone();
    enhance(material, { key: "photo-turtle", causticStrength: i ? 0 : 0.34, grimeStrength: 0 });
    const g = geometry.clone();
    group.add(new THREE.Mesh(g, material));
    return [g.attributes.position, geometry.attributes.position];
  });
  actor.animate = (t) => {
    // Long power stroke, quicker recovery, with the blade feathering a quarter beat behind.
    const phase = t * 1.35, feather = Math.cos(phase);
    const stroke = (lag) => Math.sin(phase - lag + 0.35 * Math.sin(phase - lag));
    const paddle = Math.sin(phase * 0.5);
    for (const [out, rest] of moving) {
      for (const [i, side, reach, chord, fore] of limbs) {
        const x = rest.getX(i), y = rest.getY(i), z = rest.getZ(i);
        if (fore) {
          const bend = (0.02 + 0.56 * stroke(reach * 3.2)) * (0.7 + reach);
          out.setXYZ(i, x - reach * (0.28 + 0.2 * feather),
            y + Math.sin(bend) * reach + chord * feather * Math.min(1, reach * 5) * 0.4,
            z - side * (1 - Math.cos(bend)) * reach);
        } else out.setXYZ(i, x, y + reach * 0.35 * paddle * side - reach * 0.15, z);
      }
      out.needsUpdate = true;
    }
  };
}
