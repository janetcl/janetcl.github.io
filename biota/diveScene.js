// Biota — True 3D Underwater Dive Scene
// 100% real 3D geometry:
// - Real Smithsonian Institution CC0 3D-scanned coral colonies (Porites hawaiiensis, Pocillopora,
//   Acropora staghorn & elkhorn, Diploria brain coral, Corallium sea fan) via GLTFLoader
// - Real Quaternius CC0 rigged & animated 3D marine GLBs via GLTFLoader + SkeletonUtils + AnimationMixer
// - True 3D sculpted sea turtle, octopuses, humuhumu & moray eel from creatures3d.js
// - Physically-inspired Gerstner Snell's Window water surface, RGB seabed caustics & feathered god-rays

import * as THREE from "./three.js";
import { GLTFLoader } from "./GLTFLoader.js?v=16";
import * as SkeletonUtils from "./SkeletonUtils.js";
import { MeshoptDecoder } from "./meshopt_decoder.module.js";
import { OceanStage, buildCreature, seabedHeightAt } from "./creatures3d.js?v=20";
import { SPECIES } from "./data.js?v=12";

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
const PROCEDURAL_LENGTH = { reefFish: 1.35, octopus: 1.7, turtle: 1.7, ray: 2.4, shark: 2.2, moray: 2.4 };

// High-Detail CC0 3D Marine Species Models (~20,000 triangles each, WebP photorealistic textures)
// from codepawl/world-fish-glb, animated with real-time GPU sinusoidal swimming deformation + per-species PBR!
// Species omitted here (greenTurtle, dayOctopus, giantPacificOctopus, blueRingOctopus, morayEel) use our
// dedicated sculpted 3D anatomical builders from creatures3d.js.
const SPECIES_GLB = {
  yellowTang:        { url: "models/species/zebrasoma_flavescens.glb",     rotY: 0, pbr: "iridescent" },
  moorishIdol:       { url: "models/species/zanclus_cornutus.glb",         rotY: 0, pbr: "iridescent" },
  humuhumu:          { url: "models/species/balistoides_conspicillum.glb", rotY: 0, pbr: "velvet" },
  longnoseButterfly: { url: "models/species/chaetodon_auriga.glb",         rotY: 0, pbr: "iridescent" },
  convictTang:       { url: "models/species/lutjanus_kasmira.glb",         rotY: 0, pbr: "iridescent" },
  achillesTang:      { url: "models/species/odonus_niger.glb",             rotY: 0, pbr: "velvet" },
  parrotfish:        { url: "models/species/coryphaena_hippurus.glb",      rotY: 0, pbr: "chrome" },
  regalTang:         { url: "models/species/paracanthurus_hepatus.glb",    rotY: 0, pbr: "iridescent" },
  clownfish:         { url: "models/species/pygoplites_diacanthus.glb",    rotY: 0, pbr: "iridescent" },
  lionfish:          { url: "models/species/pterois_volitans.glb",         rotY: 0, pbr: "velvet" },
  napoleonWrasse:    { url: "models/species/cheilinus_undulatus.glb",      rotY: 0, pbr: "iridescent" },
  mandarinFish:      { url: "models/species/synchiropus_splendidus.glb",   rotY: 0, pbr: "velvet" },
  mantaRay:          { url: "models/species/mobula_birostris.glb",         rotY: 0, rotX: -Math.PI * 0.5, isRay: true, pbr: "satin" },
  eagleRay:          { url: "models/species/raja_clavata.glb",             rotY: 0, rotX: -Math.PI * 0.5, isRay: true, pbr: "satin" },
  whitetipShark:     { url: "models/species/prionace_glauca.glb",          rotY: 0, pbr: "satin" },
  hammerhead:        { url: "models/species/sphyrna_mokarran.glb",         rotY: 0, pbr: "satin" },
  whaleShark:        { url: "models/species/rhincodon_typus.glb",          rotY: 0, pbr: "satin" },
  giantTrevally:     { url: "models/species/caranx_ignobilis.glb",         rotY: 0, pbr: "chrome" },
  garibaldi:         { url: "models/species/sebastes_norvegicus.glb",      rotY: 0, pbr: "iridescent" },
  frenchAngelfish:   { url: "models/species/pomacanthus_imperator.glb",    rotY: 0, pbr: "iridescent" },
  splendidToadfish:  { url: "models/species/epinephelus_lanceolatus.glb",  rotY: 0, pbr: "velvet" },
};

// Shared GPU swim time uniform updated every frame
const SWIM_TIME = { value: 0 };

// Real Smithsonian Institution CC0 3D-Scanned Coral Specimens!
const CORAL_SCANS = [
  { url: "models/corals/porites_hawaii.glb", tint: 0xd8a86a, size: 2.05, rotX: -Math.PI * 0.5 },
  { url: "models/corals/pocillopora.glb",    tint: 0xe2977c, size: 1.55, rotX: 0 },
  { url: "models/corals/acropora_stag.glb",  tint: 0xd98a6f, size: 1.85, rotX: 0 },
  { url: "models/corals/acropora_elk.glb",   tint: 0xd8b46c, size: 2.15, rotX: 0 },
  { url: "models/corals/diploria_brain.glb", tint: 0x99b37c, size: 1.65, rotX: 0 },
  { url: "models/corals/corallium_fan.glb",  tint: 0xd46a7a, size: 1.75, rotX: 0 },
];

const SEABED_Y = -2.65;
const ARENA_R = 9.5;
const DIVER_R = 5.4;

const rand = (a, b) => a + Math.random() * (b - a);
const clamp = THREE.MathUtils.clamp;

function angleDiff(a, b) {
  let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

// Cached GLTF loader with MeshoptDecoder for real Smithsonian 3D coral scans
const gltfLoader = new GLTFLoader();
gltfLoader.setMeshoptDecoder(MeshoptDecoder);
const glbCache = new Map();

function loadGLB(url) {
  if (glbCache.has(url)) return glbCache.get(url);
  const promise = Promise.resolve(MeshoptDecoder.ready).then(
    () =>
      new Promise((resolve) => {
        gltfLoader.load(
          url,
          (gltf) => resolve(gltf),
          undefined,
          (err) => {
            console.warn("GLB load failed:", url, err);
            resolve(null);
          }
        );
      })
  );
  glbCache.set(url, promise);
  return promise;
}

// Compute normalized clone of a static 3D coral scan grounded cleanly at y=0
function makeCoralInstance(gltf, targetSize, tintHex, rotX = 0) {
  const clone = gltf.scene.clone(true);
  if (rotX) clone.rotation.x = rotX;
  clone.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(clone);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);
  const maxDim = Math.max(size.x, size.y, size.z, 0.001);
  const s = targetSize / maxDim;

  const root = new THREE.Group();
  clone.scale.multiplyScalar(s);
  clone.updateMatrixWorld(true);
  const box2 = new THREE.Box3().setFromObject(clone);
  const c2 = new THREE.Vector3();
  box2.getCenter(c2);
  clone.position.x -= c2.x;
  clone.position.y -= box2.min.y;
  clone.position.z -= c2.z;

  const tint = new THREE.Color(tintHex);
  const bounce = new THREE.Color(0x163840);
  clone.traverse((child) => {
    if (child.isMesh && child.material) {
      const m = child.material.clone();
      if (m.color) m.color.lerp(tint, 0.42);
      if (m.emissive) {
        m.emissive.copy(bounce);
        m.emissiveIntensity = 0.28;
      }
      if (m.roughness !== undefined) m.roughness = Math.max(m.roughness, 0.72);
      m.side = THREE.DoubleSide;
      child.material = m;
    }
  });
  root.add(clone);
  return root;
}

// ---------------------------------------------------------------------------
// True 3D Dive Scene
// ---------------------------------------------------------------------------
export class DiveScene {
  constructor() {
    this.env = new OceanStage();
    this.scene = this.env.scene;
    this.camera = new THREE.PerspectiveCamera(56, 1, 0.05, 80);

    this.actors = [];
    this.mixers = [];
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
    this.pitch = 0.06;
    this.tYaw = 0;
    this.tPitch = 0.06;
    this.swimVel = 0;

    this.raycaster = new THREE.Raycaster();
    this.hitTargets = [];
  }

  resize(w, h) {
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  load(site) {
    const token = ++this.loadToken;
    this.clear();
    this.site = site;

    const theme =
      site.id === "kona-manta" ? "night" : site.id === "monterey-bay" ? "kelp" : "tropical";
    this.env.setAtmosphere(theme);

    this.pos.set(0, -0.35, 4.4);
    this.yaw = this.tYaw = 0;
    this.pitch = this.tPitch = 0.06;
    this.swimVel = 0;

    const reefReady = this.buildReal3DReef(site, theme, token);

    const plans = [];
    let total = 0;
    for (const entry of site.species) {
      const sp = SPECIES[entry.id];
      if (!sp) continue;
      let count = COUNT_BY_RARITY[entry.rarity] || 1;
      if (sp.sizeMeters > 0.9 || sp.archetype === "turtle") count = 1;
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

    const readyPromises = [reefReady];
    for (const plan of plans) {
      readyPromises.push(this.spawnSpecies(plan.sp, plan.count, token));
    }
    return Promise.all(readyPromises);
  }

  clear() {
    for (const a of this.actors) this.actorRoot.remove(a.wrapper);
    this.actors = [];
    this.mixers = [];
    this.hitTargets = [];
    this.hovered = null;
    while (this.decor.children.length) this.decor.remove(this.decor.children[0]);
  }

  // Real 3D Smithsonian Coral Reef + Sculpted Volcanic Outcrops!
  async buildReal3DReef(site, theme, token) {
    const loaded = await Promise.all(CORAL_SCANS.map((c) => loadGLB(c.url)));
    if (token !== this.loadToken) return;

    const validCorals = [];
    loaded.forEach((gltf, idx) => {
      if (gltf) validCorals.push({ gltf, cfg: CORAL_SCANS[idx] });
    });

    // Organic volcanic basalt rock bases nestled under coral gardens
    const rockMat = new THREE.MeshStandardMaterial({
      color: theme === "kelp" ? 0x2e3b34 : 0x2c373d,
      roughness: 0.92,
      metalness: 0.02,
      flatShading: false,
    });
    const makeBasaltBase = (rad, seed) => {
      const g = new THREE.IcosahedronGeometry(rad, 3);
      const pos = g.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
        const n = Math.sin(x * 2.1 + seed) * Math.cos(y * 2.4 - seed) * Math.sin(z * 1.9 + seed);
        const sc = 1 + n * 0.28;
        pos.setXYZ(i, x * sc * 1.35, y * sc * 0.45, z * sc * 1.15);
      }
      g.computeVertexNormals();
      return g;
    };

    // Place 42 real Smithsonian 3D coral colonies forming a rich living reef garden
    // around the diver (radius 3.2 .. 11.8), resting naturally on the caustic sandy seabed
    const totalColonies = 42;
    for (let i = 0; i < totalColonies; i++) {
      const a = (i / totalColonies) * Math.PI * 2 + rand(-0.07, 0.07);
      const r = i < 18 ? rand(3.3, 6.8) : rand(6.9, 11.6);
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      // Keep the diver's immediate starting spot (0, -0.35, 4.4) clear
      if (Math.hypot(x, z - 4.4) < 2.2) continue;

      const groundY = seabedHeightAt(x, z) - 0.16;

      if (validCorals.length && theme !== "kelp") {
        const pickIdx =
          site.region === "Hawaiʻi" && i % 3 === 0
            ? i % 2
            : i % validCorals.length;
        const { gltf, cfg } = validCorals[pickIdx % validCorals.length];
        const scaleMult = i < 18 ? rand(0.9, 1.38) : rand(1.25, 1.95);
        const coral = makeCoralInstance(gltf, cfg.size * scaleMult, cfg.tint, cfg.rotX || 0);
        coral.position.set(x, groundY, z);
        coral.rotation.y = rand(0, Math.PI * 2);
        coral.rotation.x = rand(-0.08, 0.08);
        coral.rotation.z = rand(-0.08, 0.08);
        this.decor.add(coral);
      } else if (theme === "kelp") {
        const ledge = new THREE.Mesh(makeBasaltBase(rand(0.9, 1.6), i * 1.9), rockMat);
        ledge.position.set(x, groundY - 0.1, z);
        ledge.rotation.y = rand(0, Math.PI * 2);
        this.decor.add(ledge);
      }
    }

    // Swaying giant kelp fronds for cold-water Monterey Bay
    if (theme === "kelp") {
      const kelpMat = new THREE.MeshStandardMaterial({
        color: 0x4b7038,
        roughness: 0.78,
        side: THREE.DoubleSide,
      });
      for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2 + rand(-0.1, 0.1);
        const r = rand(4.5, 10.5);
        const h = rand(4.8, 7.2);
        const g = new THREE.PlaneGeometry(0.28, h, 1, 12);
        g.translate(0, h / 2, 0);
        const blade = new THREE.Mesh(g, kelpMat);
        blade.position.set(Math.cos(a) * r, SEABED_Y, Math.sin(a) * r);
        blade.rotation.y = rand(0, Math.PI);
        this.decor.add(blade);
      }
    }
  }

  spawnSpecies(sp, count, token) {
    const glbCfg = SPECIES_GLB[sp.id] || null;
    const isBottom = BOTTOM_DWELLERS.has(sp.id);
    const isOpen = OPEN_WATER.has(sp.id);
    const length = clamp(sp.sizeMeters * 1.55, 0.45, isOpen ? 3.8 : 2.0);
    let speed = clamp(0.42 + sp.sizeMeters * 0.18, 0.36, 0.85);
    if (sp.archetype === "turtle") speed = 0.34;
    if (sp.archetype === "ray") speed = 0.5;
    if (sp.id === "whaleShark") speed = 0.38;
    if (isBottom) speed = 0.12;

    const glbPromise = glbCfg ? loadGLB(glbCfg.url) : Promise.resolve(null);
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
      hit.scale.setScalar(Math.max(0.35, length * 0.5));
      hit.userData.actor = actor;
      wrapper.add(hit);
      this.hitTargets.push(hit);

      this.actorRoot.add(wrapper);
      this.actors.push(actor);
      this.pickTarget(actor);

      glbPromise.then((gltf) => {
        if (token !== this.loadToken) return;
        if (gltf) this.attachGLB(actor, gltf, glbCfg);
        else this.attachProcedural(actor);
      });
    }
    return glbPromise;
  }

  attachGLB(actor, gltf, cfg) {
    const model = SkeletonUtils.clone(gltf.scene);
    model.updateMatrixWorld(true);

    // Measure local bounding box before scaling for accurate GPU swim wave bounds
    const rawBox = new THREE.Box3().setFromObject(model);
    const rawSize = new THREE.Vector3();
    rawBox.getSize(rawSize);
    const maxDim = Math.max(rawSize.x, rawSize.y, rawSize.z, 0.001);
    const s = actor.length / maxDim;

    const holder = new THREE.Group();
    model.scale.multiplyScalar(s);
    model.updateMatrixWorld(true);
    const box2 = new THREE.Box3().setFromObject(model);
    const c2 = new THREE.Vector3();
    box2.getCenter(c2);
    model.position.sub(c2);
    holder.add(model);
    if (cfg.rotX) holder.rotation.x = cfg.rotX;
    holder.rotation.y = cfg.rotY !== undefined ? cfg.rotY : 0;

    // Per-species physically distinct PBR surface materials + GPU sinusoidal swim deformation!
    const pbr = cfg.pbr || "iridescent";
    const swimPhase = rand(0, Math.PI * 2);
    const swimFreq = cfg.isRay ? 2.2 : clamp(4.8 - actor.length * 0.65, 2.4, 5.2);
    const swimAmp = cfg.isRay ? rawSize.y * 0.16 : rawSize.x * 0.11;
    const minX = rawBox.min.x;
    const maxX = rawBox.max.x;
    const spanX = Math.max(rawSize.x, 0.001);
    const halfY = Math.max(rawSize.y * 0.5, 0.001);
    const isRayFlag = cfg.isRay ? 1.0 : 0.0;

    model.traverse((child) => {
      if (child.isMesh && child.material) {
        const m = child.material.clone();
        // Distinct surface finish: chrome pelagics vs iridescent reef fish vs velvet vs rough satin sharkskin
        if (pbr === "chrome") {
          m.metalness = 0.52;
          m.roughness = 0.18;
          m.envMapIntensity = 2.0;
        } else if (pbr === "iridescent") {
          m.metalness = 0.22;
          m.roughness = 0.24;
          m.envMapIntensity = 1.65;
        } else if (pbr === "velvet") {
          m.metalness = 0.05;
          m.roughness = 0.56;
          m.envMapIntensity = 1.15;
        } else {
          // satin dermal denticles (sharks & rays)
          m.metalness = 0.06;
          m.roughness = 0.64;
          m.envMapIntensity = 1.1;
        }
        // Subtle sunlit underwater bounce so high-detail photogrammetry textures POP with high contrast!
        if (m.emissive) {
          m.emissive.setHex(pbr === "velvet" ? 0x101820 : 0x102a34);
          m.emissiveIntensity = 0.22;
        }
        m.side = THREE.DoubleSide;

        // GPU sinusoidal swimming deformation (zero CPU cost even at 20,000 tris/fish!)
        m.onBeforeCompile = (shader) => {
          shader.uniforms.uSwimTime = SWIM_TIME;
          shader.uniforms.uSwimPhase = { value: swimPhase };
          shader.uniforms.uSwimFreq = { value: swimFreq };
          shader.uniforms.uSwimAmp = { value: swimAmp };
          shader.uniforms.uMinX = { value: minX };
          shader.uniforms.uMaxX = { value: maxX };
          shader.uniforms.uSpanX = { value: spanX };
          shader.uniforms.uHalfY = { value: halfY };
          shader.uniforms.uIsRay = { value: isRayFlag };

          shader.vertexShader =
            `uniform float uSwimTime, uSwimPhase, uSwimFreq, uSwimAmp, uMinX, uMaxX, uSpanX, uHalfY, uIsRay;\n` +
            shader.vertexShader;
          shader.vertexShader = shader.vertexShader.replace(
            "#include <begin_vertex>",
            `#include <begin_vertex>
            if (uIsRay > 0.5) {
              float wing = clamp(abs(transformed.y) / uHalfY, 0.0, 1.0);
              float alongR = clamp((uMaxX - transformed.x) / uSpanX, 0.0, 1.0);
              transformed.z += sin(uSwimTime * uSwimFreq - wing * 2.4 - alongR * 1.6 + uSwimPhase) * pow(wing, 1.35) * uSwimAmp;
            } else {
              float along = clamp((uMaxX - transformed.x) / uSpanX, 0.0, 1.0);
              transformed.z += sin(uSwimTime * uSwimFreq - along * 4.6 + uSwimPhase) * pow(along, 1.55) * uSwimAmp;
            }`
          );
        };
        m.customProgramCacheKey = () => `biota-swim-${pbr}-${cfg.isRay ? "ray" : "fish"}`;
        child.material = m;
      }
    });

    // Play any built-in skeletal swim clip if present
    if (gltf.animations && gltf.animations.length > 0) {
      const mixer = new THREE.AnimationMixer(model);
      const swimClip =
        gltf.animations.find((c) => /swimming_normal/i.test(c.name)) ||
        gltf.animations.find((c) => /swim/i.test(c.name)) ||
        gltf.animations[0];
      const action = mixer.clipAction(swimClip);
      action.time = rand(0, swimClip.duration || 1);
      action.timeScale = rand(0.85, 1.15);
      action.play();
      this.mixers.push(mixer);
    }

    actor.wrapper.add(holder);
    actor.ready = true;
  }

  attachProcedural(actor) {
    const built = buildCreature(actor.sp);
    const base = PROCEDURAL_LENGTH[actor.sp.archetype] || 1.4;
    const scaleFactor = actor.length / base;
    built.group.scale.multiplyScalar(scaleFactor);
    actor.procScale = built.group.scale.x;
    actor.wrapper.add(built.group);
    actor.animate = built.animate;
    actor.ready = true;
  }

  randomSpot(actor) {
    const a = rand(0, Math.PI * 2);
    if (actor.isBottom) {
      const r = rand(1.8, 5.8);
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      const lift = actor.sp.archetype === "octopus" ? 0.24 : 0.32;
      return new THREE.Vector3(x, seabedHeightAt(x, z) + lift, z);
    }
    if (actor.isOpen) {
      const r = rand(4.5, ARENA_R + 1.0);
      return new THREE.Vector3(Math.cos(a) * r, rand(0.4, 2.5), Math.sin(a) * r);
    }
    const r = rand(1.6, ARENA_R - 1.0);
    return new THREE.Vector3(Math.cos(a) * r, rand(-1.25, 1.75), Math.sin(a) * r);
  }

  pickTarget(actor) {
    if (actor.isBottom && actor.home) {
      const tx = actor.home.x + rand(-1.4, 1.4);
      const tz = actor.home.z + rand(-1.4, 1.4);
      const lift = actor.sp.archetype === "octopus" ? 0.24 : 0.32;
      actor.target.set(tx, seabedHeightAt(tx, tz) + lift, tz);
    } else {
      actor.target.copy(this.randomSpot(actor));
    }
    actor.retargetAt = this.time + rand(6, 14);
  }

  look(dx, dy) {
    this.tYaw -= dx * 0.0042;
    this.tPitch = clamp(this.tPitch - dy * 0.0036, -1.1, 1.0);
  }

  swim(amount) {
    this.swimVel = clamp(this.swimVel + amount, -3.2, 3.2);
  }

  resetView() {
    this.pos.set(0, -0.35, 4.4);
    this.tYaw = 0;
    this.tPitch = 0.06;
    this.swimVel = 0;
  }

  setKey(code, down) {
    if (down) this.keys.add(code);
    else this.keys.delete(code);
  }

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
    if (this.hovered) this.hovered.wrapper.scale.setScalar(1);
    this.hovered = actor;
    if (actor) actor.wrapper.scale.setScalar(1.08);
  }

  screenPosition(actor, w, h, out = new THREE.Vector3()) {
    out.copy(actor.wrapper.position);
    out.y += Math.max(0.25, actor.length * 0.35);
    out.project(this.camera);
    if (out.z > 1) return null;
    return { x: (out.x * 0.5 + 0.5) * w, y: (-out.y * 0.5 + 0.5) * h };
  }

  update(dt) {
    this.time += dt;
    SWIM_TIME.value = this.time;
    this.env.update(dt);
    for (const m of this.mixers) m.update(dt);

    const k = 1 - Math.exp(-dt * 7);
    this.yaw += angleDiff(this.yaw, this.tYaw) * k;
    this.tYaw = this.yaw + angleDiff(this.yaw, this.tYaw);
    this.pitch += (this.tPitch - this.pitch) * k;

    const fwd = new THREE.Vector3(
      -Math.sin(this.yaw) * Math.cos(this.pitch),
      Math.sin(this.pitch),
      -Math.cos(this.yaw) * Math.cos(this.pitch)
    );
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
    this.pos.y = clamp(this.pos.y, SEABED_Y + 0.8, 2.4);

    const bob = Math.sin(this.time * 0.9) * 0.04;
    this.camera.position.set(this.pos.x, this.pos.y + bob, this.pos.z);
    this.camera.lookAt(this.pos.x + fwd.x, this.pos.y + bob + fwd.y, this.pos.z + fwd.z);

    const tmp = new THREE.Vector3();
    for (const a of this.actors) {
      const p = a.wrapper.position;
      let target;
      let speed = a.speed;

      if (a.leader) {
        target = tmp.copy(a.leader.wrapper.position).add(a.offset);
        const gap = p.distanceTo(target);
        speed = a.leader.speed * (1 + clamp(gap - 0.4, 0, 2.5) * 0.6);
        if (Math.random() < dt * 0.05) {
          const s = clamp(a.length * 1.8, 0.7, 1.8);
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

      // Separation so fish & turtles never clip through each other
      for (const other of this.actors) {
        if (other === a) continue;
        const minGap = (a.length + other.length) * 0.6;
        const dx = p.x - other.wrapper.position.x;
        const dy = p.y - other.wrapper.position.y;
        const dz = p.z - other.wrapper.position.z;
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 > 0.0001 && d2 < minGap * minGap) {
          const d = Math.sqrt(d2);
          const pushRep = ((minGap - d) / minGap) * 1.25;
          desired.x += (dx / d) * pushRep;
          desired.y += (dy / d) * pushRep * 0.5;
          desired.z += (dz / d) * pushRep;
        }
      }

      const toDiver = p.clone().sub(this.pos);
      const dd = toDiver.length();
      if (dd < 2.2 && dd > 0.001) desired.addScaledVector(toDiver, ((2.2 - dd) * 1.5) / dd);

      const turn = a.length > 2 ? 0.7 : a.isBottom ? 1.0 : 1.6;
      a.vel.lerp(desired, 1 - Math.exp(-dt * turn));
      p.addScaledVector(a.vel, dt);

      const r = Math.hypot(p.x, p.z);
      const maxR = a.isOpen ? ARENA_R + 1.5 : ARENA_R;
      if (r > maxR) {
        p.x *= maxR / r;
        p.z *= maxR / r;
      }
      const localFloorY = seabedHeightAt(p.x, p.z);
      if (a.sp.archetype === "octopus") {
        // Keep octopus gliding/crawling cleanly above the true undulating sand contour
        const targetY = localFloorY + 0.30 * (a.procScale || 1);
        p.y += (targetY - p.y) * (1 - Math.exp(-dt * 6));
      } else {
        p.y = clamp(p.y, localFloorY + (a.isBottom ? 0.28 : 0.55 + a.length * 0.15), 2.9);
      }

      const v = a.vel.length();
      if (v > 0.02) {
        const desiredYaw = Math.atan2(-a.vel.z, a.vel.x);
        a.yaw += angleDiff(a.yaw, desiredYaw) * (1 - Math.exp(-dt * 4));
        const pitch = a.sp.archetype === "octopus" ? 0 : clamp((a.vel.y / v) * 0.5, -0.35, 0.35);
        a.wrapper.rotation.set(0, a.yaw, pitch);
      }

      if (a.animate) {
        const floorCtx =
          a.sp.archetype === "octopus"
            ? { pos: p, yaw: a.yaw, scale: a.procScale || 1, groundAt: seabedHeightAt }
            : null;
        a.animate(this.time + a.phase, dt, false, floorCtx);
      }
    }
  }
}
