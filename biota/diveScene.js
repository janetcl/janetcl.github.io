// Biota — Dive scene: an underwater bay you can swim around in.
// Each species listed for a site swims as a painted cut-out (keyed from a magenta
// background in the browser) or, if no painting exists yet, as a procedural 3D model.
// Abundant species school; rare ones show up alone. Bottom dwellers stay near the sand.

import * as THREE from "./three.js";
import { OceanStage, buildCreature } from "./creatures3d.js";
import { SPECIES, SPECIES_SPRITES } from "./data.js";

const COUNT_BY_RARITY = { abundant: 7, common: 4, uncommon: 2, rare: 1, seasonal: 1 };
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
const ARENA_R = 8.0;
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
  out.getContext("2d").drawImage(c, minX, minY, cw, ch, 0, 0, cw, ch);
  return { canvas: out, aspect: cw / ch };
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
        resolve({ texture: tex, aspect: res.aspect });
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
void main() {
  vUv = uv;
  vec3 p = position;
  if (uTopDown < 0.5) {
    // Head is on the right (uv.x = 1), so the bend grows toward the tail.
    float tail = 1.0 - uv.x;
    float w = sin(uTime * uSpeed + uPhase - uv.x * 5.0);
    p.z += w * uAmp * pow(tail, 1.7);
    p.x -= abs(w) * uAmp * 0.18 * pow(tail, 2.0);
  } else {
    // Top-down rays: flap the wingtips.
    float wing = abs(uv.y - 0.5) * 2.0;
    p.z += sin(uTime * uSpeed + uPhase - uv.x * 2.2) * uAmp * pow(wing, 1.6);
  }
  vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}
`;

const spriteFragment = /* glsl */ `
#include <fog_pars_fragment>
uniform sampler2D uMap;
uniform float uHover;
varying vec2 vUv;
void main() {
  vec4 c = texture2D(uMap, vUv);
  if (c.a < 0.5) discard;
  vec3 col = c.rgb;
  col = mix(col, col * 1.18 + vec3(0.05, 0.04, 0.0), uHover);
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
    this.pos = new THREE.Vector3(0, -0.2, 4.2);
    this.yaw = 0;
    this.pitch = -0.05;
    this.tYaw = 0;
    this.tPitch = -0.05;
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

    this.pos.set(0, -0.2, 4.2);
    this.yaw = this.tYaw = 0;
    this.pitch = this.tPitch = -0.05;
    this.swimVel = 0;

    const plans = [];
    let total = 0;
    for (const entry of site.species) {
      const sp = SPECIES[entry.id];
      if (!sp) continue;
      let count = COUNT_BY_RARITY[entry.rarity] || 1;
      if (sp.sizeMeters > 1.2) count = Math.min(count, entry.rarity === "abundant" ? 3 : 2);
      if (BOTTOM_DWELLERS.has(sp.id)) count = Math.min(count, 2);
      plans.push({ sp, count, rarity: entry.rarity });
      total += count;
    }
    // Keep things smooth: trim the biggest schools first if we're over budget.
    const BUDGET = 36;
    while (total > BUDGET) {
      const biggest = plans.reduce((a, b) => (b.count > a.count ? b : a));
      biggest.count--;
      total--;
    }

    for (const plan of plans) {
      this.spawnSpecies(plan.sp, plan.count, token);
    }
  }

  clear() {
    for (const a of this.actors) this.actorRoot.remove(a.wrapper);
    this.actors = [];
    this.hitTargets = [];
    this.hovered = null;
    while (this.decor.children.length) this.decor.remove(this.decor.children[0]);
  }

  buildDecor(site, theme) {
    if (site.region === "Hawaiʻi") {
      // Dark lava boulders and finger coral, like Kahaluʻu's basalt shelf.
      const lava = new THREE.MeshStandardMaterial({ color: 0x2f2b2b, roughness: 0.95, flatShading: true });
      const finger = new THREE.MeshStandardMaterial({ color: 0xc9a77a, roughness: 0.8 });
      const lobe = new THREE.MeshStandardMaterial({ color: 0x9fae7c, roughness: 0.85 });
      for (let i = 0; i < 22; i++) {
        const a = rand(0, Math.PI * 2);
        const r = rand(2.2, 9);
        const s = rand(0.35, 1.1);
        const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), lava);
        rock.position.set(Math.cos(a) * r, SEABED_Y + s * 0.35, Math.sin(a) * r);
        rock.rotation.set(rand(0, 3), rand(0, 3), rand(0, 3));
        rock.scale.set(1.3, 0.7, 1.1);
        this.decor.add(rock);
        if (i % 2 === 0) {
          const head = new THREE.Mesh(new THREE.SphereGeometry(s * 0.45, 12, 8), lobe);
          head.position.copy(rock.position).add(new THREE.Vector3(0, s * 0.45, 0));
          head.scale.set(1, 0.6, 1);
          this.decor.add(head);
        } else {
          for (let k = 0; k < 6; k++) {
            const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, rand(0.2, 0.45), 3, 6), finger);
            f.position.copy(rock.position).add(new THREE.Vector3(rand(-0.3, 0.3), s * 0.55, rand(-0.3, 0.3)));
            f.rotation.set(rand(-0.3, 0.3), 0, rand(-0.3, 0.3));
            this.decor.add(f);
          }
        }
      }
    } else if (theme === "kelp") {
      const kelpMat = new THREE.MeshStandardMaterial({ color: 0x7a8f3a, roughness: 0.7, side: THREE.DoubleSide });
      for (let i = 0; i < 26; i++) {
        const a = rand(0, Math.PI * 2);
        const r = rand(2.5, 10);
        const h = rand(5, 8);
        const g = new THREE.PlaneGeometry(0.5, h, 1, 12);
        g.translate(0, h / 2, 0);
        const blade = new THREE.Mesh(g, kelpMat);
        blade.position.set(Math.cos(a) * r, SEABED_Y, Math.sin(a) * r);
        blade.rotation.y = rand(0, Math.PI);
        this.decor.add(blade);
      }
    }
  }

  spawnSpecies(sp, count, token) {
    const sprite = SPECIES_SPRITES[sp.id];
    const spriteUrl = typeof sprite === "string" ? sprite : sprite?.url;
    const topDown = typeof sprite === "object" && sprite?.topDown;

    const isBottom = BOTTOM_DWELLERS.has(sp.id);
    const isOpen = OPEN_WATER.has(sp.id);
    const length = clamp(sp.sizeMeters * 2.0, 0.42, isOpen ? 5.0 : 3.2);
    let speed = clamp(0.45 + sp.sizeMeters * 0.22, 0.4, 1.0);
    if (sp.archetype === "turtle") speed = 0.38;
    if (sp.archetype === "ray") speed = 0.55;
    if (sp.id === "whaleShark") speed = 0.42;
    if (isBottom) speed = 0.14;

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

      // Starting position
      const start = this.randomSpot(actor);
      wrapper.position.copy(start);
      actor.home = start.clone();
      actor.vel.set(Math.cos(actor.yaw), 0, -Math.sin(actor.yaw)).multiplyScalar(actor.speed * 0.5);

      // School behaviour for small, plentiful swimmers
      if (i > 0 && count >= 3 && !isBottom && sp.sizeMeters < 1.0) {
        actor.leader = school[0];
        const spread = clamp(length * 1.6, 0.6, 1.6);
        actor.offset = new THREE.Vector3(rand(-spread, spread), rand(-0.45, 0.45), rand(-spread, spread));
        wrapper.position.copy(school[0].wrapper.position).add(actor.offset);
      }
      school.push(actor);

      // Invisible hit sphere for hover/click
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

      if (spriteUrl) {
        loadCutout(spriteUrl).then((res) => {
          if (token !== this.loadToken) return;
          if (res) this.attachSprite(actor, res, topDown);
          else this.attachProcedural(actor);
        });
      } else {
        this.attachProcedural(actor);
      }
    }
  }

  attachSprite(actor, { texture, aspect }, topDown) {
    const L = actor.length;
    const h = L / aspect;
    const geo = new THREE.PlaneGeometry(L, h, 24, 6);
    const mat = makeSpriteMaterial(texture, topDown);
    mat.uniforms.uMap.value = texture;
    mat.uniforms.uPhase.value = actor.phase;
    const sp = actor.sp;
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

      // Shy away from the diver a little.
      const toDiver = p.clone().sub(this.pos);
      const dd = toDiver.length();
      if (dd < 1.3 && dd > 0.001) desired.addScaledVector(toDiver, (1.3 - dd) * 1.4 / dd);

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
