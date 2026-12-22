// Biota — Dive scene: an underwater bay you can swim around in.
// Each species listed for a site swims as a painted cut-out (keyed from a magenta
// background in the browser) or, if no painting exists yet, as a procedural 3D model.
// Abundant species school; rare ones show up alone. Bottom dwellers stay near the sand.

import * as THREE from "./three.js";
import { OceanStage, buildCreature } from "./creatures3d.js";
import { SPECIES, SPECIES_SPRITES } from "./data.js";

const COUNT_BY_RARITY = { abundant: 4, common: 2, uncommon: 1, rare: 1, seasonal: 1 };
const BOTTOM_DWELLERS = new Set([
  "dayOctopus",
  "giantPacificOctopus",
  "blueRingOctopus",
  "morayEel",
  "splendidToadfish",
  "mandarinFish",
]);
const OPEN_WATER = new Set(["mantaRay", "eagleRay", "whaleShark", "hammerhead"]);
// Approximate length (scene units) of each procedural archetype before scaling.
const PROCEDURAL_LENGTH = { reefFish: 1.35, octopus: 1.7, turtle: 1.7, ray: 2.4, shark: 2.2, moray: 2.4 };

const SEABED_Y = -2.35;
const ARENA_R = 9.5;
const DIVER_R = 5.4;

const rand = (a, b) => a + Math.random() * (b - a);
const clamp = THREE.MathUtils.clamp;

function angleDiff(a, b) {
  let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

// ---------------------------------------------------------------------------
// Magenta keying -> transparent cut-out texture (cached per URL)
// ---------------------------------------------------------------------------
const cutoutCache = new Map();

function keyOutMagenta(img) {
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(img, 0, 0);
  const id = ctx.getImageData(0, 0, w, h);
  const d = id.data;
  const n = w * h;
  const bg = new Uint8Array(n);

  const looksBg = (p) => {
    const i = p * 4;
    const r = d[i], g = d[i + 1], b = d[i + 2];
    return r > 140 && b > 140 && g < 125 && Math.abs(r - b) < 90;
  };

  // Flood fill from the border so magenta-ish colors inside the animal survive.
  const stack = new Int32Array(n);
  let sp = 0;
  const push = (p) => {
    if (!bg[p] && looksBg(p)) {
      bg[p] = 1;
      stack[sp++] = p;
    }
  };
  for (let x = 0; x < w; x++) {
    push(x);
    push((h - 1) * w + x);
  }
  for (let y = 0; y < h; y++) {
    push(y * w);
    push(y * w + w - 1);
  }
  while (sp > 0) {
    const p = stack[--sp];
    const x = p % w;
    if (x > 0) push(p - 1);
    if (x < w - 1) push(p + 1);
    if (p >= w) push(p - w);
    if (p < n - w) push(p + w);
  }

  // Enclosed pockets of pure background (e.g. between fin rays).
  for (let p = 0; p < n; p++) {
    if (bg[p]) continue;
    const i = p * 4;
    if (d[i] > 200 && d[i + 2] > 200 && d[i + 1] < 80) bg[p] = 1;
  }

  // Erode one pixel of pink fringe along the edge.
  const fringe = [];
  for (let p = 0; p < n; p++) {
    if (bg[p]) continue;
    const x = p % w;
    const nearBg =
      (x > 0 && bg[p - 1]) || (x < w - 1 && bg[p + 1]) || (p >= w && bg[p - w]) || (p < n - w && bg[p + w]);
    if (!nearBg) continue;
    const i = p * 4;
    if (Math.min(d[i], d[i + 2]) - d[i + 1] > 12) fringe.push(p);
  }
  for (const p of fringe) bg[p] = 1;

  let minX = w, minY = h, maxX = 0, maxY = 0;
  for (let p = 0; p < n; p++) {
    const i = p * 4;
    if (bg[p]) {
      // Neutral watery color so filtering doesn't bleed magenta into edges.
      d[i] = 70;
      d[i + 1] = 100;
      d[i + 2] = 110;
      d[i + 3] = 0;
      continue;
    }
    // Despill translucent fins that let the magenta show through.
    const m = Math.min(d[i], d[i + 2]) - d[i + 1];
    if (m > 28) {
      const k = (m - 28) * 0.95;
      d[i] = Math.max(0, d[i] - k);
      d[i + 2] = Math.max(0, d[i + 2] - k);
    }
    const x = p % w;
    const y = (p - x) / w;
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  // Edge color dilation: bleed opaque creature colors 3px outward into transparent border
  // so bilinear filtering near dorsal/ventral 3D seams never samples empty transparent pixels!
  for (let pass = 0; pass < 3; pass++) {
    const copy = new Uint8ClampedArray(d);
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const p = y * w + x;
        const i = p * 4;
        if (copy[i + 3] > 0) continue;
        let rSum = 0, gSum = 0, bSum = 0, cnt = 0;
        const nbs = [p - 1, p + 1, p - w, p + w];
        for (const np of nbs) {
          const ni = np * 4;
          if (copy[ni + 3] > 120) {
            rSum += copy[ni];
            gSum += copy[ni + 1];
            bSum += copy[ni + 2];
            cnt++;
          }
        }
        if (cnt > 0) {
          d[i] = Math.round(rSum / cnt);
          d[i + 1] = Math.round(gSum / cnt);
          d[i + 2] = Math.round(bSum / cnt);
        }
      }
    }
  }
  ctx.putImageData(id, 0, 0);

  if (maxX <= minX || maxY <= minY) return null;
  const pad = 4;
  minX = Math.max(0, minX - pad);
  minY = Math.max(0, minY - pad);
  maxX = Math.min(w - 1, maxX + pad);
  maxY = Math.min(h - 1, maxY + pad);
  const cw = maxX - minX + 1;
  const ch = maxY - minY + 1;
  const out = document.createElement("canvas");
  out.width = cw;
  out.height = ch;
  const octx = out.getContext("2d", { willReadFrequently: true });
  octx.drawImage(c, minX, minY, cw, ch, 0, 0, cw, ch);

  // Build a smooth 56x38 thickness heightfield that reaches z=0 INSIDE the opaque rim
  // so the right and left shells stitch into a watertight 3D dorsal/ventral ridge with zero gap!
  const gw = 56, gh = 38;
  const small = document.createElement("canvas");
  small.width = gw;
  small.height = gh;
  const sctx = small.getContext("2d", { willReadFrequently: true });
  sctx.drawImage(out, 0, 0, gw, gh);
  const sd = sctx.getImageData(0, 0, gw, gh).data;

  const mask = new Float32Array(gw * gh);
  for (let i = 0; i < gw * gh; i++) {
    mask[i] = sd[i * 4 + 3] > 180 ? 1.0 : 0.0;
  }

  // Approximate Euclidean distance-to-edge via fast multi-pass Chamfer distance transform
  const dist = new Float32Array(gw * gh);
  const INF = 1e5;
  for (let i = 0; i < gw * gh; i++) dist[i] = mask[i] > 0.5 ? INF : 0;
  for (let y = 0; y < gh; y++) {
    for (let x = 0; x < gw; x++) {
      const idx = y * gw + x;
      if (dist[idx] === 0) continue;
      let m = dist[idx];
      if (x > 0) m = Math.min(m, dist[idx - 1] + 1);
      if (y > 0) m = Math.min(m, dist[idx - gw] + 1);
      if (x > 0 && y > 0) m = Math.min(m, dist[idx - gw - 1] + 1.414);
      if (x < gw - 1 && y > 0) m = Math.min(m, dist[idx - gw + 1] + 1.414);
      dist[idx] = m;
    }
  }
  for (let y = gh - 1; y >= 0; y--) {
    for (let x = gw - 1; x >= 0; x--) {
      const idx = y * gw + x;
      if (dist[idx] === 0) continue;
      let m = dist[idx];
      if (x < gw - 1) m = Math.min(m, dist[idx + 1] + 1);
      if (y < gh - 1) m = Math.min(m, dist[idx + gw] + 1);
      if (x < gw - 1 && y < gh - 1) m = Math.min(m, dist[idx + gw + 1] + 1.414);
      if (x > 0 && y < gh - 1) m = Math.min(m, dist[idx + gw - 1] + 1.414);
      dist[idx] = m;
    }
  }

  let maxD = 1;
  for (let i = 0; i < gw * gh; i++) if (dist[i] < INF && dist[i] > maxD) maxD = dist[i];

  // Pull thickness to 0 right at the 1px inner opaque rim so top & bottom meet cleanly inside opaque texture!
  const thick = new Float32Array(gw * gh);
  for (let i = 0; i < gw * gh; i++) {
    const raw = dist[i] < INF ? Math.max(0, dist[i] - 1.0) / Math.max(1, maxD - 1.0) : 0;
    thick[i] = Math.pow(Math.min(1, raw), 0.58);
  }
  const tmp = new Float32Array(gw * gh);
  for (let pass = 0; pass < 2; pass++) {
    for (let y = 0; y < gh; y++) {
      for (let x = 0; x < gw; x++) {
        let sum = 0, cnt = 0;
        for (let dy = -1; dy <= 1; dy++) {
          const yy = y + dy;
          if (yy < 0 || yy >= gh) continue;
          for (let dx = -1; dx <= 1; dx++) {
            const xx = x + dx;
            if (xx < 0 || xx >= gw) continue;
            sum += thick[yy * gw + xx];
            cnt++;
          }
        }
        tmp[y * gw + x] = dist[y * gw + x] > 1.05 ? sum / cnt : 0;
      }
    }
    thick.set(tmp);
  }

  return { canvas: out, aspect: cw / ch, thick, mask, gw, gh };
}

function loadCutout(url) {
  if (cutoutCache.has(url)) return cutoutCache.get(url);
  const promise = new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        const res = keyOutMagenta(img);
        if (!res) return resolve(null);
        const tex = new THREE.CanvasTexture(res.canvas);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        resolve({ texture: tex, aspect: res.aspect, thick: res.thick, mask: res.mask, gw: res.gw, gh: res.gh });
      } catch (err) {
        console.warn("Cut-out failed for", url, err);
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });
  cutoutCache.set(url, promise);
  return promise;
}

// Build a watertight double-sided 3D sculpted volume from a creature's painted silhouette!
function createVolumetricSpriteGeo(L, h, thick, mask, gw, gh, thicknessRatio = 0.28) {
  const segX = gw - 1;
  const segY = gh - 1;
  const maxHalfZ = Math.min(L, h) * thicknessRatio;

  const positions = [];
  const uvs = [];
  const indices = [];

  for (let s = 0; s < 2; s++) {
    const sign = s === 0 ? 1 : -1;
    const baseVertex = s * gw * gh;

    for (let iy = 0; iy < gh; iy++) {
      const v = 1 - iy / segY;
      const py = (v - 0.5) * h;
      for (let ix = 0; ix < gw; ix++) {
        const u = ix / segX;
        const px = (u - 0.5) * L;
        const pz = sign * thick[iy * gw + ix] * maxHalfZ;
        positions.push(px, py, pz);
        uvs.push(u, v);
      }
    }

    for (let iy = 0; iy < segY; iy++) {
      for (let ix = 0; ix < segX; ix++) {
        const a = baseVertex + iy * gw + ix;
        const b = a + 1;
        const c = a + gw;
        const d = c + 1;
        // Include any quad that touches the opaque silhouette so rim triangles close seamlessly at z=0!
        const mSum =
          mask[iy * gw + ix] +
          mask[iy * gw + ix + 1] +
          mask[(iy + 1) * gw + ix] +
          mask[(iy + 1) * gw + ix + 1];
        if (mSum <= 0) continue;
        if (sign > 0) {
          indices.push(a, c, b, b, c, d);
        } else {
          indices.push(a, b, c, b, d, c);
        }
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

// ---------------------------------------------------------------------------
// Paper-puppet sprite material: a painted card that bends as the fish swims
// ---------------------------------------------------------------------------
const spriteVertex = /* glsl */ `
#include <fog_pars_vertex>
uniform float uTime;
uniform float uSpeed;
uniform float uAmp;
uniform float uPhase;
uniform float uTopDown;
varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
void main() {
  vUv = uv;
  vec3 p = position;
  if (uTopDown < 0.5) {
    float tail = 1.0 - uv.x;
    float w = sin(uTime * uSpeed + uPhase - uv.x * 5.0);
    p.z += w * uAmp * pow(tail, 1.7);
    p.x -= abs(w) * uAmp * 0.16 * pow(tail, 2.0);
  } else {
    float wing = abs(uv.y - 0.5) * 2.0;
    p.z += sin(uTime * uSpeed + uPhase - uv.x * 2.2) * uAmp * pow(wing, 1.6);
  }
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  vec4 mvPosition = viewMatrix * wp;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}
`;

const spriteFragment = /* glsl */ `
#include <fog_pars_fragment>
uniform sampler2D uMap;
uniform float uHover;
uniform float uTime;
varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;

float causticRipple(vec2 p, float t) {
  float a = sin(p.x * 3.1 + t * 1.4 + sin(p.y * 2.3 - t * 0.9));
  float b = sin(p.y * 3.7 - t * 1.1 + cos(p.x * 2.9 + t * 1.2));
  return pow(max(0.0, 0.5 + 0.5 * a * b), 3.2);
}

void main() {
  vec4 c = texture2D(uMap, vUv);
  if (c.a < 0.45) discard;
  vec3 col = c.rgb;

  // 3D directional underwater sun shading + wet marine specular sheen across the inflated 3D body!
  vec3 n = normalize(vWorldNormal);
  if (!gl_FrontFacing) n = -n;
  vec3 sun = normalize(vec3(0.28, 0.88, -0.38));
  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  float ndl = max(dot(n, sun), 0.0);
  float shade = 0.72 + 0.34 * ndl;
  float wetSpec = pow(max(dot(n, normalize(sun + viewDir)), 0.0), 32.0) * 0.18;
  float fresnel = pow(1.0 - max(dot(n, viewDir), 0.0), 3.0) * 0.16;
  col = col * shade + vec3(0.55, 0.96, 1.0) * (wetSpec + fresnel);

  // Live sunlit water caustics dancing across the upward-facing curved back!
  float upMask = smoothstep(-0.15, 0.75, n.y);
  float caust = causticRipple(vWorldPos.xz * 0.95 + vWorldPos.y * 0.35, uTime);
  col += vec3(0.45, 0.95, 0.98) * caust * upMask * 0.32;

  // Subtle Beer-Lambert underwater spectral tinting with distance
  float dist = length(vWorldPos - cameraPosition);
  vec3 waterAbsorb = exp(-dist * vec3(0.095, 0.032, 0.018));
  col *= mix(vec3(1.0), waterAbsorb, 0.55);

  col = mix(col, col * 1.16 + vec3(0.05, 0.08, 0.09), uHover);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
  #include <fog_fragment>
}
`;

function makeSpriteMaterial(texture, topDown) {
  return new THREE.ShaderMaterial({
    vertexShader: spriteVertex,
    fragmentShader: spriteFragment,
    side: THREE.DoubleSide,
    fog: true,
    uniforms: THREE.UniformsUtils.merge([
      THREE.UniformsLib.fog,
      {
        uMap: { value: null },
        uTime: { value: 0 },
        uSpeed: { value: 6 },
        uAmp: { value: 0.05 },
        uPhase: { value: 0 },
        uTopDown: { value: topDown ? 1 : 0 },
        uHover: { value: 0 },
      },
    ]),
  });
}

// ---------------------------------------------------------------------------
// Dive scene
// ---------------------------------------------------------------------------
export class DiveScene {
  constructor() {
    this.env = new OceanStage();
    this.scene = this.env.scene;
    this.camera = new THREE.PerspectiveCamera(56, 1, 0.05, 80);

    this.actors = [];
    this.decor = new THREE.Group();
    this.scene.add(this.decor);
    this.actorRoot = new THREE.Group();
    this.scene.add(this.actorRoot);

    this.time = 0;
    this.loadToken = 0;
    this.hovered = null;
    this.keys = new Set();

    // Diver camera
    this.pos = new THREE.Vector3(0, -0.35, 4.4);
    this.yaw = 0;
    this.pitch = 0.08;
    this.tYaw = 0;
    this.tPitch = 0.08;
    this.swimVel = 0;

    this.raycaster = new THREE.Raycaster();
    this.hitTargets = [];
  }

  resize(w, h) {
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  // ---- loading ----
  load(site) {
    const token = ++this.loadToken;
    this.clear();
    this.site = site;

    const theme =
      site.id === "kona-manta" ? "night" : site.id === "monterey-bay" ? "kelp" : "tropical";
    this.env.setAtmosphere(theme);
    this.buildDecor(site, theme);

    this.pos.set(0, -0.35, 4.4);
    this.yaw = this.tYaw = 0;
    this.pitch = this.tPitch = 0.08;
    this.swimVel = 0;

    const plans = [];
    let total = 0;
    for (const entry of site.species) {
      const sp = SPECIES[entry.id];
      if (!sp) continue;
      let count = COUNT_BY_RARITY[entry.rarity] || 1;
      if (sp.sizeMeters > 0.9 || sp.archetype === "turtle") count = Math.min(count, 1);
      if (BOTTOM_DWELLERS.has(sp.id)) count = 1;
      plans.push({ sp, count, rarity: entry.rarity });
      total += count;
    }
    const BUDGET = 22;
    while (total > BUDGET) {
      const biggest = plans.reduce((a, b) => (b.count > a.count ? b : a));
      biggest.count--;
      total--;
    }

    const readyPromises = [];
    for (const plan of plans) {
      readyPromises.push(this.spawnSpecies(plan.sp, plan.count, token));
    }
    return Promise.all(readyPromises);
  }

  clear() {
    for (const a of this.actors) this.actorRoot.remove(a.wrapper);
    this.actors = [];
    this.hitTargets = [];
    this.hovered = null;
    while (this.decor.children.length) this.decor.remove(this.decor.children[0]);
  }

  buildDecor(site, theme) {
    // Rich, natural, textured 3D reef & rock environment framing the open swim channel!
    // Uses organic noise-displaced volcanic basalt, grooved brain corals, branching antler corals,
    // translucent painted sea fans, and gently swaying sea grass / kelp — all receiving real underwater lighting.
    this.swayProps = [];

    // Procedural porous volcanic basalt & mossy reef rock texture
    const makeRockTex = (baseHex, mossHex) => {
      const c = document.createElement("canvas");
      c.width = 256;
      c.height = 256;
      const ctx = c.getContext("2d");
      ctx.fillStyle = baseHex;
      ctx.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 600; i++) {
        const x = (i * 97.3) % 256;
        const y = (i * 53.7) % 256;
        const r = 1.5 + (i % 7);
        ctx.fillStyle = i % 3 === 0 ? mossHex : i % 2 === 0 ? "rgba(0,0,0,0.28)" : "rgba(255,255,255,0.08)";
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      return tex;
    };

    // Procedural grooved brain-coral texture
    const makeCoralTex = (baseHex, grooveHex) => {
      const c = document.createElement("canvas");
      c.width = 256;
      c.height = 256;
      const ctx = c.getContext("2d");
      ctx.fillStyle = baseHex;
      ctx.fillRect(0, 0, 256, 256);
      ctx.strokeStyle = grooveHex;
      ctx.lineWidth = 4;
      for (let y = 8; y < 256; y += 16) {
        ctx.beginPath();
        for (let x = 0; x <= 256; x += 8) {
          const yy = y + Math.sin(x * 0.08 + y * 0.2) * 5;
          if (x === 0) ctx.moveTo(x, yy);
          else ctx.lineTo(x, yy);
        }
        ctx.stroke();
      }
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      return tex;
    };

    // Procedural delicate gorgonian sea-fan cutout texture
    const makeSeaFanTex = (colHex) => {
      const c = document.createElement("canvas");
      c.width = 256;
      c.height = 256;
      const ctx = c.getContext("2d");
      ctx.clearRect(0, 0, 256, 256);
      ctx.strokeStyle = colHex;
      ctx.lineCap = "round";
      const branch = (x, y, len, ang, depth, width) => {
        if (depth <= 0 || len < 6) return;
        const nx = x + Math.cos(ang) * len;
        const ny = y + Math.sin(ang) * len;
        ctx.lineWidth = width;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(nx, ny);
        ctx.stroke();
        branch(nx, ny, len * 0.76, ang - 0.34, depth - 1, width * 0.72);
        branch(nx, ny, len * 0.76, ang + 0.34, depth - 1, width * 0.72);
        if (depth > 2) branch(nx, ny, len * 0.68, ang + 0.04, depth - 2, width * 0.65);
      };
      branch(128, 248, 56, -Math.PI / 2, 5, 8);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };

    // Organic noise-displaced volcanic boulder geometry (never flat geometric spheres!)
    const makeOrganicRockGeo = (radius, seed) => {
      const g = new THREE.IcosahedronGeometry(radius, 3);
      const pos = g.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
        const n1 = Math.sin(x * 2.3 + seed) * Math.cos(y * 2.1 - seed) * Math.sin(z * 2.5 + seed * 0.7);
        const n2 = Math.sin(x * 5.7 - seed) * Math.cos(z * 5.1 + seed) * 0.35;
        const scale = 1 + n1 * 0.24 + n2 * 0.12;
        const flatTop = y > 0 ? 0.76 : 0.62;
        pos.setXYZ(i, x * scale * 1.25, y * scale * flatTop, z * scale * 1.1);
      }
      g.computeVertexNormals();
      return g;
    };

    // Sculpted natural branching staghorn / finger coral cluster
    const addBranchingCoral = (parent, x, y, z, mat, scale = 1) => {
      const grp = new THREE.Group();
      grp.position.set(x, y, z);
      const branches = 7;
      for (let b = 0; b < branches; b++) {
        const a = (b / branches) * Math.PI * 2 + rand(-0.2, 0.2);
        const tilt = rand(0.22, 0.62);
        const len = rand(0.45, 0.85) * scale;
        const curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(Math.cos(a) * len * 0.45, len * 0.55, Math.sin(a) * len * 0.45),
          new THREE.Vector3(Math.cos(a) * len * tilt, len, Math.sin(a) * len * tilt),
        ]);
        const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 8, 0.036 * scale, 7, false), mat);
        grp.add(tube);
        // Sub-fork
        const forkStart = curve.getPoint(0.55);
        const fCurve = new THREE.CatmullRomCurve3([
          forkStart,
          forkStart.clone().add(new THREE.Vector3(Math.cos(a + 0.55) * 0.22 * scale, 0.28 * scale, Math.sin(a + 0.55) * 0.22 * scale)),
        ]);
        grp.add(new THREE.Mesh(new THREE.TubeGeometry(fCurve, 5, 0.024 * scale, 6, false), mat));
      }
      parent.add(grp);
    };

    const rockTex = makeRockTex(theme === "kelp" ? "#3b4238" : "#3a3e42", theme === "kelp" ? "#566b42" : "#5e6b4f");
    const rockMat = new THREE.MeshStandardMaterial({
      map: rockTex,
      bumpMap: rockTex,
      bumpScale: 0.06,
      roughness: 0.92,
      metalness: 0.02,
    });

    const coralMats = [
      new THREE.MeshStandardMaterial({ map: makeCoralTex("#c99d68", "#7d5b34"), roughness: 0.82 }), // Hawaiian finger/lobe coral
      new THREE.MeshStandardMaterial({ map: makeCoralTex("#b8725a", "#6e3c2d"), roughness: 0.8 }),  // Terracotta reef coral
      new THREE.MeshStandardMaterial({ map: makeCoralTex("#8ca374", "#4f613d"), roughness: 0.85 }), // Sage lobe coral
      new THREE.MeshStandardMaterial({ map: makeCoralTex("#a8869c", "#634658"), roughness: 0.82 }), // Muted mauve coral
    ];

    const fanMats = [
      new THREE.MeshStandardMaterial({ map: makeSeaFanTex("#d46a4e"), transparent: true, alphaTest: 0.2, side: THREE.DoubleSide, roughness: 0.7 }),
      new THREE.MeshStandardMaterial({ map: makeSeaFanTex("#d9a44c"), transparent: true, alphaTest: 0.2, side: THREE.DoubleSide, roughness: 0.7 }),
      new THREE.MeshStandardMaterial({ map: makeSeaFanTex("#9d6ba8"), transparent: true, alphaTest: 0.2, side: THREE.DoubleSide, roughness: 0.7 }),
    ];

    // Ring of realistic layered volcanic rock ledges & coral gardens around the open swim cove (radius 4.6 .. 11.5)
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2 + rand(-0.12, 0.12);
      const r = i < 12 ? rand(4.8, 7.6) : rand(8.0, 12.2);
      const rad = i < 12 ? rand(0.65, 1.35) : rand(1.2, 2.2);
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;

      const rock = new THREE.Mesh(makeOrganicRockGeo(rad, i * 1.73), rockMat);
      rock.position.set(x, SEABED_Y + rad * 0.18, z);
      rock.rotation.y = rand(0, Math.PI * 2);
      this.decor.add(rock);

      // Crown reef rocks with natural corals, table plates, and swaying sea fans!
      if (theme !== "kelp" && i < 16) {
        const cMat = coralMats[i % coralMats.length];
        if (i % 3 === 0) {
          // Layered tabletop plate coral
          for (let p = 0; p < 2; p++) {
            const plate = new THREE.Mesh(new THREE.CylinderGeometry(rad * (0.65 - p * 0.18), rad * 0.25, 0.12, 16), cMat);
            plate.position.set(x + rand(-0.25, 0.25), SEABED_Y + rad * 0.58 + p * 0.24, z + rand(-0.25, 0.25));
            plate.rotation.set(rand(-0.12, 0.12), rand(0, 6), rand(-0.12, 0.12));
            this.decor.add(plate);
          }
        } else if (i % 3 === 1) {
          addBranchingCoral(this.decor, x, SEABED_Y + rad * 0.52, z, cMat, rand(0.85, 1.25));
        } else {
          // Grooved brain coral dome nestled on the rock
          const brain = new THREE.Mesh(makeOrganicRockGeo(rad * 0.46, i * 3.1), cMat);
          brain.position.set(x + rand(-0.2, 0.2), SEABED_Y + rad * 0.52, z + rand(-0.2, 0.2));
          this.decor.add(brain);
        }

        // Translucent swaying gorgonian sea fan
        if (i % 2 === 0) {
          const fanSize = rand(0.75, 1.3);
          const fGeo = new THREE.PlaneGeometry(fanSize, fanSize);
          fGeo.translate(0, fanSize * 0.48, 0);
          const fan = new THREE.Mesh(fGeo, fanMats[i % fanMats.length]);
          fan.position.set(x + rand(-0.35, 0.35), SEABED_Y + rad * 0.52, z + rand(-0.35, 0.35));
          fan.rotation.y = a + Math.PI * 0.5 + rand(-0.4, 0.4);
          fan.userData = { baseRotZ: rand(-0.1, 0.1), phase: i * 0.9 };
          this.decor.add(fan);
          this.swayProps.push(fan);
        }
      }
    }

    // Swaying kelp forest stalks for cold-water Monterey Bay
    if (theme === "kelp") {
      const kelpMat = new THREE.MeshStandardMaterial({
        color: 0x5f7d3a,
        roughness: 0.78,
        side: THREE.DoubleSide,
      });
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2 + rand(-0.15, 0.15);
        const r = rand(4.8, 10.5);
        const h = rand(4.5, 7.0);
        const g = new THREE.PlaneGeometry(0.32, h, 1, 10);
        g.translate(0, h / 2, 0);
        const blade = new THREE.Mesh(g, kelpMat);
        blade.position.set(Math.cos(a) * r, SEABED_Y, Math.sin(a) * r);
        blade.rotation.y = rand(0, Math.PI);
        blade.userData = { baseRotZ: 0, phase: i * 0.7 };
        this.decor.add(blade);
        this.swayProps.push(blade);
      }
    }
  }

  spawnSpecies(sp, count, token) {
    const sprite = SPECIES_SPRITES[sp.id];
    const spriteUrl = typeof sprite === "string" ? sprite : sprite?.url;
    const topDown = typeof sprite === "object" && sprite?.topDown;

    const isBottom = BOTTOM_DWELLERS.has(sp.id);
    const isOpen = OPEN_WATER.has(sp.id);
    const length = clamp(sp.sizeMeters * 1.55, 0.45, isOpen ? 3.8 : 2.0);
    let speed = clamp(0.42 + sp.sizeMeters * 0.18, 0.36, 0.85);
    if (sp.archetype === "turtle") speed = 0.34;
    if (sp.archetype === "ray") speed = 0.5;
    if (sp.id === "whaleShark") speed = 0.38;
    if (isBottom) speed = 0.12;

    const spritePromise = spriteUrl ? loadCutout(spriteUrl) : Promise.resolve(null);
    const school = [];
    for (let i = 0; i < count; i++) {
      const wrapper = new THREE.Group();
      const actor = {
        sp,
        wrapper,
        length,
        speed: speed * rand(0.85, 1.15),
        isBottom,
        isOpen,
        vel: new THREE.Vector3(),
        target: new THREE.Vector3(),
        yaw: rand(0, Math.PI * 2),
        phase: rand(0, 10),
        retargetAt: 0,
        leader: null,
        offset: null,
        home: null,
        mat: null,
        animate: null,
        ready: false,
      };

      const start = this.randomSpot(actor);
      wrapper.position.copy(start);
      actor.home = start.clone();
      actor.vel.set(Math.cos(actor.yaw), 0, -Math.sin(actor.yaw)).multiplyScalar(actor.speed * 0.5);

      if (i > 0 && count >= 3 && !isBottom && sp.sizeMeters < 0.9) {
        actor.leader = school[0];
        const spread = clamp(length * 2.1, 0.8, 1.9);
        actor.offset = new THREE.Vector3(rand(-spread, spread), rand(-0.55, 0.55), rand(-spread, spread));
        wrapper.position.copy(school[0].wrapper.position).add(actor.offset);
      }
      school.push(actor);

      const hit = new THREE.Mesh(
        new THREE.SphereGeometry(1, 8, 6),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hit.scale.setScalar(Math.max(0.32, length * 0.45));
      hit.userData.actor = actor;
      wrapper.add(hit);
      this.hitTargets.push(hit);

      this.actorRoot.add(wrapper);
      this.actors.push(actor);
      this.pickTarget(actor);

      spritePromise.then((res) => {
        if (token !== this.loadToken) return;
        if (res) this.attachSprite(actor, res, topDown);
        else this.attachProcedural(actor);
      });
    }
    return spritePromise;
  }

  attachSprite(actor, { texture, aspect, thick, mask, gw, gh }, topDown) {
    const L = actor.length;
    const h = L / aspect;
    const sp = actor.sp;
    const thicknessRatio =
      topDown ? 0.10 :
      sp.archetype === "turtle" ? 0.34 :
      sp.archetype === "octopus" ? 0.36 :
      sp.archetype === "shark" ? 0.30 :
      sp.id === "parrotfish" || sp.id === "napoleonWrasse" || sp.id === "humuhumu" ? 0.28 :
      0.22;

    const geo = createVolumetricSpriteGeo(L, h, thick, mask, gw, gh, thicknessRatio);
    const mat = makeSpriteMaterial(texture, topDown);
    mat.uniforms.uMap.value = texture;
    mat.uniforms.uPhase.value = actor.phase;
    if (sp.archetype === "turtle") {
      mat.uniforms.uSpeed.value = 2.2;
      mat.uniforms.uAmp.value = 0.025 * L;
    } else if (sp.archetype === "octopus") {
      mat.uniforms.uSpeed.value = 2.6;
      mat.uniforms.uAmp.value = 0.09 * L;
    } else if (topDown) {
      mat.uniforms.uSpeed.value = 2.0;
      mat.uniforms.uAmp.value = 0.12 * L;
    } else {
      mat.uniforms.uSpeed.value = 7.5 / Math.sqrt(Math.max(L, 0.4));
      mat.uniforms.uAmp.value = 0.07 * L;
    }
    const mesh = new THREE.Mesh(geo, mat);
    if (topDown) mesh.rotation.x = -Math.PI / 2;
    actor.wrapper.add(mesh);
    actor.mat = mat;
    actor.ready = true;
  }

  attachProcedural(actor) {
    const built = buildCreature(actor.sp);
    const base = PROCEDURAL_LENGTH[actor.sp.archetype] || 1.4;
    built.group.scale.multiplyScalar(actor.length / base);
    actor.wrapper.add(built.group);
    actor.animate = built.animate;
    actor.ready = true;
  }

  randomSpot(actor) {
    const a = rand(0, Math.PI * 2);
    if (actor.isBottom) {
      const r = rand(1.6, 6.5);
      return new THREE.Vector3(Math.cos(a) * r, SEABED_Y + 0.35 + rand(0, 0.15), Math.sin(a) * r);
    }
    if (actor.isOpen) {
      const r = rand(4.5, ARENA_R + 1.5);
      return new THREE.Vector3(Math.cos(a) * r, rand(0.3, 2.6), Math.sin(a) * r);
    }
    const r = rand(1.4, ARENA_R - 0.8);
    return new THREE.Vector3(Math.cos(a) * r, rand(-1.75, 1.7), Math.sin(a) * r);
  }

  pickTarget(actor) {
    if (actor.isBottom && actor.home) {
      // Potter around near home turf.
      actor.target.set(
        actor.home.x + rand(-1.4, 1.4),
        SEABED_Y + 0.35 + rand(0, 0.15),
        actor.home.z + rand(-1.4, 1.4)
      );
    } else {
      actor.target.copy(this.randomSpot(actor));
    }
    actor.retargetAt = this.time + rand(6, 14);
  }

  // ---- camera controls ----
  look(dx, dy) {
    this.tYaw -= dx * 0.0042;
    this.tPitch = clamp(this.tPitch - dy * 0.0036, -1.1, 1.0);
  }

  swim(amount) {
    this.swimVel = clamp(this.swimVel + amount, -3.2, 3.2);
  }

  resetView() {
    this.pos.set(0, -0.2, 4.2);
    this.tYaw = 0;
    this.tPitch = -0.05;
    this.swimVel = 0;
  }

  setKey(code, down) {
    if (down) this.keys.add(code);
    else this.keys.delete(code);
  }

  // Turn toward the nearest individual of a species and drift a little closer.
  focusSpecies(speciesId) {
    let best = null;
    let bestD = Infinity;
    for (const a of this.actors) {
      if (a.sp.id !== speciesId) continue;
      const d = a.wrapper.position.distanceTo(this.pos);
      if (d < bestD) {
        bestD = d;
        best = a;
      }
    }
    if (!best) return null;
    const to = best.wrapper.position.clone().sub(this.pos);
    this.tYaw = this.yaw + angleDiff(this.yaw, Math.atan2(-to.x, -to.z));
    this.tPitch = clamp(Math.atan2(to.y, Math.hypot(to.x, to.z)), -1.0, 0.9);
    if (bestD > 3.5) this.swimVel = Math.min(2.2, (bestD - 2.5) * 0.6);
    return best;
  }

  // ---- picking ----
  pick(ndc) {
    this.raycaster.setFromCamera(ndc, this.camera);
    const hits = this.raycaster.intersectObjects(this.hitTargets, false);
    for (const h of hits) {
      const a = h.object.userData.actor;
      if (a && a.ready) return a;
    }
    return null;
  }

  setHovered(actor) {
    if (this.hovered === actor) return;
    if (this.hovered) {
      if (this.hovered.mat) this.hovered.mat.uniforms.uHover.value = 0;
      this.hovered.wrapper.scale.setScalar(1);
    }
    this.hovered = actor;
    if (actor) {
      if (actor.mat) actor.mat.uniforms.uHover.value = 1;
      actor.wrapper.scale.setScalar(1.08);
    }
  }

  screenPosition(actor, w, h, out = new THREE.Vector3()) {
    out.copy(actor.wrapper.position);
    out.y += Math.max(0.25, actor.length * 0.32);
    out.project(this.camera);
    if (out.z > 1) return null;
    return { x: (out.x * 0.5 + 0.5) * w, y: (-out.y * 0.5 + 0.5) * h };
  }

  // Species currently on screen and reasonably close (used for passive spotting).
  visibleSpecies(maxDist = 6) {
    const seen = new Set();
    const v = new THREE.Vector3();
    for (const a of this.actors) {
      if (!a.ready) continue;
      const d = a.wrapper.position.distanceTo(this.pos);
      if (d > maxDist + a.length) continue;
      v.copy(a.wrapper.position).project(this.camera);
      if (v.z < 1 && Math.abs(v.x) < 0.7 && Math.abs(v.y) < 0.7) seen.add(a.sp.id);
    }
    return seen;
  }

  // ---- per-frame ----
  update(dt) {
    this.time += dt;
    this.env.update(dt);

    // Gentle surge sway on reef sea fans & kelp stalks
    if (this.swayProps) {
      for (const prop of this.swayProps) {
        prop.rotation.z = prop.userData.baseRotZ + Math.sin(this.time * 1.15 + prop.userData.phase) * 0.09;
      }
    }

    // Camera: smooth look + swimming with momentum
    const k = 1 - Math.exp(-dt * 7);
    this.yaw += angleDiff(this.yaw, this.tYaw) * k;
    this.tYaw = this.yaw + angleDiff(this.yaw, this.tYaw);
    this.pitch += (this.tPitch - this.pitch) * k;

    const fwd = new THREE.Vector3(-Math.sin(this.yaw) * Math.cos(this.pitch), Math.sin(this.pitch), -Math.cos(this.yaw) * Math.cos(this.pitch));
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));

    let push = 0;
    let strafe = 0;
    if (this.keys.has("KeyW") || this.keys.has("ArrowUp")) push += 1;
    if (this.keys.has("KeyS") || this.keys.has("ArrowDown")) push -= 1;
    if (this.keys.has("KeyA") || this.keys.has("ArrowLeft")) strafe -= 1;
    if (this.keys.has("KeyD") || this.keys.has("ArrowRight")) strafe += 1;
    if (push) this.swimVel = clamp(this.swimVel + push * dt * 4, -2.4, 2.4);

    this.pos.addScaledVector(fwd, this.swimVel * dt);
    this.pos.addScaledVector(right, strafe * 1.6 * dt);
    this.swimVel *= Math.exp(-dt * 1.6);

    const flatR = Math.hypot(this.pos.x, this.pos.z);
    if (flatR > DIVER_R) {
      this.pos.x *= DIVER_R / flatR;
      this.pos.z *= DIVER_R / flatR;
    }
    this.pos.y = clamp(this.pos.y, SEABED_Y + 0.6, 2.4);

    const bob = Math.sin(this.time * 0.9) * 0.04;
    this.camera.position.set(this.pos.x, this.pos.y + bob, this.pos.z);
    this.camera.lookAt(this.pos.x + fwd.x, this.pos.y + bob + fwd.y, this.pos.z + fwd.z);

    // Creatures
    const tmp = new THREE.Vector3();
    for (const a of this.actors) {
      const p = a.wrapper.position;
      let target;
      let speed = a.speed;

      if (a.leader) {
        target = tmp.copy(a.leader.wrapper.position).add(a.offset);
        const gap = p.distanceTo(target);
        speed = a.leader.speed * (1 + clamp(gap - 0.4, 0, 2.5) * 0.6);
        // Followers occasionally shuffle position in the school.
        if (Math.random() < dt * 0.05) {
          const s = clamp(a.length * 1.6, 0.6, 1.6);
          a.offset.set(rand(-s, s), rand(-0.45, 0.45), rand(-s, s));
        }
      } else {
        if (p.distanceTo(a.target) < 0.8 || this.time > a.retargetAt) this.pickTarget(a);
        target = a.target;
      }

      const desired = tmp.copy(target).sub(p);
      const dist = desired.length();
      if (dist > 0.001) desired.multiplyScalar(speed / dist);
      if (a.leader && dist < 0.3) desired.multiplyScalar(dist / 0.3);

      // Gentle separation so fish and turtles don't clip through each other
      for (const other of this.actors) {
        if (other === a) continue;
        const minGap = (a.length + other.length) * 0.55;
        const dx = p.x - other.wrapper.position.x;
        const dy = p.y - other.wrapper.position.y;
        const dz = p.z - other.wrapper.position.z;
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 > 0.0001 && d2 < minGap * minGap) {
          const d = Math.sqrt(d2);
          const push = ((minGap - d) / minGap) * 1.25;
          desired.x += (dx / d) * push;
          desired.y += (dy / d) * push * 0.5;
          desired.z += (dz / d) * push;
        }
      }

      // Shy away from the diver a little.
      const toDiver = p.clone().sub(this.pos);
      const dd = toDiver.length();
      if (dd < 2.2 && dd > 0.001) desired.addScaledVector(toDiver, (2.2 - dd) * 1.5 / dd);

      const turn = a.length > 2 ? 0.7 : a.isBottom ? 1.0 : 1.6;
      a.vel.lerp(desired, 1 - Math.exp(-dt * turn));
      p.addScaledVector(a.vel, dt);

      // Stay in the bay
      const r = Math.hypot(p.x, p.z);
      const maxR = a.isOpen ? ARENA_R + 2 : ARENA_R;
      if (r > maxR) {
        p.x *= maxR / r;
        p.z *= maxR / r;
      }
      p.y = clamp(p.y, SEABED_Y + 0.3 + (a.isBottom ? 0 : a.length * 0.15), 3.0);

      // Face the direction of travel
      const v = a.vel.length();
      if (v > 0.02) {
        const desiredYaw = Math.atan2(-a.vel.z, a.vel.x);
        a.yaw += angleDiff(a.yaw, desiredYaw) * (1 - Math.exp(-dt * 4));
        const pitch = clamp((a.vel.y / v) * 0.6, -0.4, 0.4);
        a.wrapper.rotation.set(0, a.yaw, pitch);
      }

      if (a.mat) a.mat.uniforms.uTime.value = this.time;
      if (a.animate) a.animate(this.time + a.phase, dt, false);
    }
  }
}
