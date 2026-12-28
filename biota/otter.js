// The sea otter: a skeleton for a still sculpture, its poses, and its day of dives.
// Otters breathe air, so each one rests on its back at the surface, dives, hunts along the bottom, and comes up again.
import * as THREE from "./three.js";
import { autoRig } from "./land/gait.js?v=3";
import * as SkeletonUtils from "./SkeletonUtils.js";

const rand = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), RAD = Math.PI / 180;
const MIDDLE = [0.1, 0.8, 0.315], LONG = 3.45; // of the sculpture, straightened out

// Joints on the sculpture: where each bone starts, where it ends, how far it reaches.
const J = {
  hips: { at: [-0.49, 0.7, 0], to: [0.13, 0.85, 0], r: 0.36 },
  chest: { parent: "hips", at: [0.13, 0.85, 0], to: [0.8, 1.15, 0], r: 0.36 },
  neck: { parent: "chest", at: [0.8, 1.15, 0], to: [1.12, 1.55, 0], r: 0.26 },
  head: { parent: "neck", at: [1.12, 1.55, 0], to: [1.6, 1.9, 0], r: 0.3 },
  tail1: { parent: "hips", at: [-0.74, 0.44, 0], to: [-1.05, 0.44, 0], r: 0.16 },
  tail2: { parent: "tail1", at: [-1.05, 0.44, 0], to: [-1.2, 0.72, 0], r: 0.13 },
  tail3: { parent: "tail2", at: [-1.2, 0.72, 0], to: [-1.24, 1.06, 0], r: 0.12 },
  tail4: { parent: "tail3", at: [-1.24, 1.06, 0], to: [-1.42, 1.22, 0], r: 0.11 },
  tail5: { parent: "tail4", at: [-1.42, 1.22, 0], to: [-1.62, 1.08, 0], r: 0.11 },
  thighL: { parent: "hips", at: [-0.5, 0.5, 0.25], to: [-0.8, 0.14, 0.27], r: 0.17, side: 1, inner: 0.02 },
  footL: { parent: "thighL", at: [-0.8, 0.14, 0.27], to: [-1.08, -0.24, 0.32], r: 0.13, side: 1, inner: 0.02 },
  thighR: { parent: "hips", at: [-0.42, 0.48, -0.25], to: [-0.56, 0.08, -0.27], r: 0.17, side: -1, inner: 0.02 },
  footR: { parent: "thighR", at: [-0.56, 0.08, -0.27], to: [-0.8, -0.34, -0.32], r: 0.13, side: -1, inner: 0.02 },
  armL: { parent: "chest", at: [0.78, 0.98, 0.22], to: [0.8, 0.72, 0.23], r: 0.13, side: 1, inner: 0.03 },
  pawL: { parent: "armL", at: [0.8, 0.72, 0.23], to: [0.55, 0.53, 0.18], r: 0.12, side: 1, inner: 0.03 },
  armR: { parent: "chest", at: [0.78, 0.98, -0.22], to: [0.8, 0.72, -0.23], r: 0.13, side: -1, inner: 0.03 },
  pawR: { parent: "armR", at: [0.8, 0.72, -0.23], to: [0.55, 0.53, -0.18], r: 0.12, side: -1, inner: 0.03 },
};
// Which way each bone points, in degrees: 0 is ahead, 180 is behind, 270 is toward the belly.
const POSES = {
  swim: { hips: 0, chest: 4, neck: 10, head: 4, tail1: 182, tail2: 182, tail3: 182, tail4: 182, tail5: 182, thigh: 198, foot: 186, arm: 212, paw: 190 },
  hunt: { hips: 2, chest: -4, neck: -8, head: -26, tail1: 178, tail2: 178, tail3: 178, tail4: 178, tail5: 178, thigh: 208, foot: 196, arm: 262, paw: 304 },
  rest: { hips: 0, chest: -7, neck: -20, head: -30, tail1: 184, tail2: 184, tail3: 184, tail4: 184, tail5: 184, thigh: 214, foot: 236, arm: 256, paw: 338 },
};
const REST = Object.fromEntries(Object.entries(J).map(([n, j]) => [n, Math.atan2(j.to[1] - j.at[1], j.to[0] - j.at[0]) / RAD]));
const near = (a, b) => a - Math.round((a - b) / 360) * 360;

// Wet fur: the dark back and belly lifted to brown, with a sheen at grazing angles where air sits in the coat.
const fur = (shader) => {
  shader.fragmentShader = shader.fragmentShader
    .replace("#include <map_fragment>", `#include <map_fragment>
      float pale = smoothstep(.10, .42, dot(diffuseColor.rgb, vec3(.33)));
      diffuseColor.rgb = mix(diffuseColor.rgb * vec3(2.25, 1.8, 1.35) + vec3(.006, .004, .002), diffuseColor.rgb * .92, pale);`)
    .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
      float grazing = pow(1. - saturate(dot(normalize(normal), normalize(vViewPosition))), 3.);
      totalEmissiveRadiance += vec3(.022, .027, .027) * grazing * (1. - .6 * pale);`);
};

let loading;
export const loadOtter = (loadGLB) => (loading ||= loadGLB("models/species/enhydra_lutris.glb").then((gltf) => {
  let mesh;
  gltf.scene.updateMatrixWorld(true);
  gltf.scene.traverse((o) => { if (o.isMesh) mesh = o; });
  // The file packs positions into small integers. Moving bones needs plain numbers.
  const g = new THREE.BufferGeometry(), v = new THREE.Vector3(), turn = new THREE.Matrix3().getNormalMatrix(mesh.matrixWorld);
  for (const [name, size] of [["position", 3], ["normal", 3], ["uv", 2]]) {
    const from = mesh.geometry.attributes[name], out = new Float32Array(from.count * size);
    for (let i = 0; i < from.count; i++) {
      if (name === "uv") { out[i * 2] = from.getX(i); out[i * 2 + 1] = from.getY(i); continue; }
      v.fromBufferAttribute(from, i);
      if (name === "position") { v.applyMatrix4(mesh.matrixWorld); v.z -= MIDDLE[2]; } else v.applyMatrix3(turn).normalize();
      v.toArray(out, i * 3);
    }
    g.setAttribute(name, new THREE.BufferAttribute(out, size));
  }
  g.setIndex(mesh.geometry.index);
  return autoRig(new THREE.Mesh(g, mesh.material), J);
}).catch((e) => { loading = null; throw e; }));

export function mountOtter(actor, template, enhance, options = {}) {
  const body = SkeletonUtils.clone(template), holder = new THREE.Group();
  body.material = template.material.clone();
  Object.assign(body.material, { roughness: 0.58, metalness: 0, envMapIntensity: 1.1 });
  enhance(body.material, { key: "otter", causticStrength: 0.4, grimeStrength: 0, patch: fur, ...options });
  body.frustumCulled = false;
  body.castShadow = true;
  body.position.set(-MIDDLE[0], -MIDDLE[1], 0);
  holder.add(body);
  holder.scale.setScalar(actor.length / LONG);
  actor.wrapper.add(holder);
  const bones = {};
  body.traverse((o) => { if (o.isBone) bones[o.name] = o; });
  bones.tail1.scale.setScalar(0.76); // shorter than a river otter's
  for (const n of ["footL", "footR"]) bones[n].scale.set(1.2, 1.1, 1.75); // broad, webbed hind feet
  const mix = { swim: 1, hunt: 0, rest: 0 }, tilt = {};
  let phase = rand(0, 6), clock;
  actor.pose = (dt, mode = "swim", effort = 1) => {
    phase += dt * (mode === "rest" ? 1.1 : mode === "hunt" ? 3.6 : 3 + 3 * effort);
    const ease = 1 - Math.exp(-dt * 2.6);
    for (const m in mix) mix[m] += ((m === mode ? 1 : 0) - mix[m]) * ease;
    const go = mix.swim * (0.45 + 0.55 * effort) + mix.hunt * 0.5, lazy = mix.rest;
    const wave = (lag) => Math.sin(phase - lag);
    for (const n in J) {
      const kind = n.replace(/[LR]$/, ""), left = n.endsWith("L") ? 1 : -1;
      let a = 0;
      for (const m in mix) a += mix[m] * near(POSES[m][kind], POSES.swim[kind]);
      if (kind === "hips") a += 5 * go * wave(0.4);
      else if (kind === "chest") a -= 4 * go * wave(0.2);
      else if (kind === "head") a += lazy * 5 * Math.sin(phase * 0.31);
      else if (kind === "thigh") a += 15 * go * wave(1.1) + lazy * 3 * Math.sin(phase * 0.5 + left);
      else if (kind === "foot") a += 30 * go * wave(1.9) + lazy * 7 * Math.sin(phase * 0.6 + left);
      else if (kind.startsWith("tail")) a += (3 + 1.5 * +kind[4]) * go * wave(1.4 + 0.35 * +kind[4]);
      // On the bottom the paws feel about in turn. At the surface they rub and hold.
      else if (kind === "arm") a += mix.hunt * 18 * Math.sin(phase * 1.2 + left * 1.57) + lazy * 5 * Math.sin(phase * 1.7);
      else if (kind === "paw") a += mix.hunt * 24 * Math.sin(phase * 1.2 + left * 1.57 - 0.6) + lazy * 9 * Math.sin(phase * 2.3 + left * 0.8);
      tilt[n] = near(a, REST[n]) - REST[n];
    }
    for (const n in J) bones[n].rotation.z = (tilt[n] - (J[n].parent ? tilt[J[n].parent] : 0)) * RAD;
  };
  actor.pose(0);
  actor.animate = (t) => { actor.pose(clamp(t - (clock ?? t), 0, 0.1), "swim", 0.35); clock = t; }; // for the animal's own page
}

// Air caught in the fur streams out as it swims.
class Bubbles {
  constructor(root, enhance) {
    const m = new THREE.MeshStandardMaterial({ color: 0xdff2f0, emissive: 0x4f7f7c, roughness: 0.15 });
    enhance(m, { key: "otter-air", causticStrength: 0, grimeStrength: 0 });
    this.mesh = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), m, 60);
    this.mesh.frustumCulled = false;
    this.all = Array.from({ length: 60 }, () => ({ p: new THREE.Vector3(), age: 9, r: 0 }));
    this.next = 0;
    this.due = 0;
    root.add(this.mesh);
  }
  update(dt, from, rate, top) {
    this.due += dt * rate;
    while (this.due > 1) {
      this.due--;
      const b = this.all[(this.next = (this.next + 1) % 60)];
      b.p.set(from.x + rand(-0.25, 0.25), from.y + rand(-0.06, 0.14), from.z + rand(-0.12, 0.12));
      b.r = rand(0.004, 0.013);
      b.age = 0;
    }
    const M = new THREE.Matrix4();
    this.all.forEach((b, i) => {
      b.age += dt;
      b.p.y += dt * (0.22 + b.r * 9);
      b.p.x += dt * 0.05 * Math.sin(b.age * 7 + i);
      const r = b.age < 4 && b.p.y < top ? b.r * Math.min(1, 4 - b.age) : 0;
      this.mesh.setMatrixAt(i, M.makeScale(r, r, r).setPosition(b.p));
    });
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

// The open way that winds between the kelp, where a diver can see them.
const lane = (z, off = 0) => Math.sin(z * 0.24) * 1.15 + off;
const REST_AT = [[0.75, -4.6], [-0.85, -1.3], [0.7, 1.7], [-0.8, -7.2]];

export function startOtter(a, i, { surface }) {
  const d = (a.dive = { dir: new THREE.Vector3(1, 0, 0), goal: new THREE.Vector3(), roll: 0, berth: i, side: i % 2 ? 1 : -1 });
  const p = a.wrapper.position, [off, z] = REST_AT[i];
  if (!i) { // the first is swimming through the kelp overhead as you arrive
    p.set(-1.7, surface - 2.4, -0.3);
    d.mode = "cruise";
    d.legs = 3;
    d.goal.set(lane(-3.4) + 0.9, surface - 2.9, -3.4);
    d.dir.copy(d.goal).sub(p).normalize();
    a.pace = 0.7;
  } else {
    p.set(lane(z, off), surface - 0.13, z);
    d.mode = "rest";
    d.roll = 1;
    d.until = i * 24;
    d.dir.set(Math.cos(i * 2), 0, Math.sin(i * 2));
  }
  a.yaw = Math.atan2(-d.dir.z, d.dir.x);
}

const HOME = new THREE.Vector3(), push = new THREE.Vector3(), way = new THREE.Vector3();
export function swimOtter(a, dt, { actors, surface, floorAt, perch, time, diver, root, enhance }) {
  const d = a.dive, p = a.wrapper.position, others = actors.filter((o) => o.dive && o !== a);
  const floor = floorAt(p.x, p.z);
  const surfaceNow = () => { // up to a berth nobody has taken
    const free = REST_AT.map((_, i) => i).filter((i) => !others.some((o) => o.dive.berth === i));
    d.berth = free[Math.floor(Math.random() * free.length)];
    const [off, z] = REST_AT[d.berth];
    d.goal.set(lane(z, off), surface + 0.3, z);
    d.mode = "rise";
  };
  const crowded = (x, z) => perch && Math.hypot(x - perch.x, z - perch.z) < 2.8; // the octopus keeps its corner to itself
  if (d.mode === "rest" && time > d.until) {
    // Life happens at the top. Most of the time they only swim to another spot; now and then one goes down to feed.
    if (time > (d.hungry ??= 30 + d.berth * 35) && !others.some((o) => o.dive.mode === "dive" || o.dive.mode === "hunt")) {
      for (let k = 0; k < 12; k++) {
        const z = clamp(p.z + (p.z > -2 ? -1 : 1) * rand(4, 6), -7, 2.4); // well along, so the dive is a slope and not a drop
        d.goal.set(lane(z, rand(-1, 1)), 0, z);
        if (!crowded(d.goal.x, z)) break;
      }
      d.goal.y = floorAt(d.goal.x, d.goal.z) + 0.35;
      d.mode = "dive";
      d.hungry = time + rand(100, 160);
    } else {
      d.mode = "cruise";
      d.legs = 1 + Math.floor(Math.random() * 3);
      d.goal.copy(p);
    }
  } else if (d.mode === "cruise" && p.distanceTo(d.goal) < 0.7) {
    if (d.legs-- > 0) {
      const z = clamp(p.z + (p.z > -2 ? -1 : 1) * rand(2.5, 5), -7.5, 2.4);
      d.goal.set(lane(z, rand(-0.9, 0.9)), surface - rand(0.7, 2.6), z);
    } else surfaceNow();
  } else if (d.mode === "dive" && (Math.hypot(p.x - d.goal.x, p.z - d.goal.z) < 0.6 || p.y < floor + 0.4)) {
    d.mode = "hunt";
    d.until = time + rand(8, 13);
    d.goal.copy(p);
  } else if (d.mode === "hunt" && time > d.until) {
    surfaceNow();
  } else if (d.mode === "hunt") {
    if (Math.hypot(p.x - d.goal.x, p.z - d.goal.z) < 0.4 || time > (d.moveOn || 0)) {
      if (p.z < -5.5) d.side = 1; else if (p.z > 1.6) d.side = -1; else if (Math.random() < 0.25) d.side *= -1;
      for (let k = 0; k < 8; k++) {
        const z = p.z + d.side * rand(0.8, 1.7);
        d.goal.set(lane(z, rand(-1.2, 1.2)), 0, z);
        if (!crowded(d.goal.x, z)) break;
      }
      d.moveOn = time + 7;
    }
    d.goal.y = floorAt(p.x + d.dir.x * 0.6, p.z + d.dir.z * 0.6) + 0.26 + 0.05 * Math.sin(time * 0.9);
  } else if (d.mode === "rise" && p.y > surface - 0.2) {
    d.mode = "rest";
    d.until = time + rand(28, 50);
  }
  const resting = d.mode === "rest", hunting = d.mode === "hunt", speed = { dive: 1.0, rise: 0.95, cruise: 0.7, hunt: 0.32, rest: 0.03 }[d.mode];
  if (resting) way.set(d.dir.x, 0, d.dir.z).normalize();
  else {
    way.copy(d.goal).sub(p);
    if (hunting) way.y *= 1.5;
    way.normalize();
    // Room for the diver and for each other
    for (const [at, room] of [[diver, 1.7], ...others.map((o) => [o.wrapper.position, 1.5]), ...(perch && !resting && p.y < floor + 2.5 ? [[HOME.set(perch.x, p.y, perch.z), 2.4]] : [])]) {
      const gap = push.copy(p).sub(at).length();
      if (gap < room) way.addScaledVector(push.normalize(), 2 * (room - gap));
    }
    way.normalize();
    way.y = hunting ? clamp(way.y, -0.4, 0.4) : clamp(way.y, -0.86, 0.86);
  }
  d.dir.lerp(way, 1 - Math.exp(-dt * (hunting ? 1.5 : 1.9))).normalize();
  a.pace += (speed - a.pace) * (1 - Math.exp(-dt * 1.8));
  a.vel.copy(d.dir).multiplyScalar(a.pace);
  p.addScaledVector(a.vel, dt);
  if (p.y < floor + 0.2) p.y += (floor + 0.2 - p.y) * (1 - Math.exp(-dt * 5));
  // On reaching the air it rolls onto its back and lies there, belly to the sky.
  d.roll += ((resting ? 1 : 0) - d.roll) * (1 - Math.exp(-dt * 1.7));
  if (resting) p.y += (surface - 0.13 + 0.03 * Math.sin(time * 1.1 + a.phase) - p.y) * (1 - Math.exp(-dt * 2));
  // Turn no faster than a body can, even when it points almost straight up or down.
  const turn = Math.atan2(-d.dir.z, d.dir.x) - a.yaw;
  a.yaw += clamp(Math.atan2(Math.sin(turn), Math.cos(turn)), -2.2 * dt, 2.2 * dt);
  a.wrapper.rotation.set(Math.PI * d.roll, a.yaw, Math.asin(clamp(d.dir.y, -1, 1)) * (1 - d.roll) - (hunting ? 0.12 : 0), "YZX");
  if (!a.ready) return;
  a.pose(dt, resting ? "rest" : hunting ? "hunt" : "swim", 1);
  d.bubbles ||= new Bubbles(root, enhance);
  d.bubbles.update(dt, p, { dive: 13, rise: 8, cruise: 4, hunt: 2.5, rest: 0 }[d.mode], surface);
}

// How low an otter can pass over each spot: the highest rock or sand within half its length.
export function otterFloor(rocks, sandAt, rockTops, perch) {
  const n = 80, step = 0.25, start = -10, top = rockTops(rocks, n, step, start, start), grid = new Float32Array(n * n);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = start + i * step, z = start + j * step;
    let y = sandAt(x, z);
    for (let v = -2; v <= 2; v++) for (let u = -2; u <= 2; u++) y = Math.max(y, top[clamp(j + v, 0, n - 1) * n + clamp(i + u, 0, n - 1)]);
    if (perch) y += 0.75 * Math.exp(-((x - perch.x) ** 2 + (z - perch.z) ** 2) / (perch.r * perch.r * 1.6)); // over the octopus
    grid[j * n + i] = y;
  }
  return (x, z) => {
    const u = clamp((x - start) / step, 0, n - 1.001), v = clamp((z - start) / step, 0, n - 1.001), i = Math.floor(u), j = Math.floor(v), f = u - i, g = v - j;
    return (grid[j * n + i] * (1 - f) + grid[j * n + i + 1] * f) * (1 - g) + (grid[j * n + n + i] * (1 - f) + grid[j * n + n + i + 1] * f) * g;
  };
}
