// Fish of one species, drawn together. However many there are, each body part is one draw for
// those close to the diver and one, with a lighter mesh, for those further off.
import * as THREE from "./three.js";
import { sunStandIns } from "./oceanPass.js?v=6";
import { measureBody } from "./swimming.js?v=2";

const MOST = 32; // fish per species
const FAR = 9; // body lengths from the diver at which the lighter mesh is enough
const local = new THREE.Matrix4(), base = new THREE.Matrix4(), size = new THREE.Vector3(), where = new THREE.Vector3(), heading = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0);

// Merge vertices that share a cell, a patch of skin and a side of the body.
export function lighten(geometry, cells = 44) {
  const { position, uv, normal } = geometry.attributes, index = geometry.index;
  if (!index || !uv || !normal || index.count < (cells < 20 ? 300 : cells < 44 ? 3000 : 12000)) return null;
  geometry.computeBoundingBox();
  const { min, max } = geometry.boundingBox;
  const patch = cells < 20 ? 3 : 12, cell = Math.max(...max.clone().sub(min).toArray()) / cells;
  const first = new Map(), keep = new Uint32Array(position.count);
  for (let i = 0; i < position.count; i++) {
    const key = [
      Math.floor((position.getX(i) - min.x) / cell), Math.floor((position.getY(i) - min.y) / cell), Math.floor((position.getZ(i) - min.z) / cell),
      Math.floor(uv.getX(i) * patch), Math.floor(uv.getY(i) * patch), normal.getZ(i) > 0,
    ].join();
    if (!first.has(key)) first.set(key, i);
    keep[i] = first.get(key);
  }
  const faces = [];
  for (let i = 0; i < index.count; i += 3) {
    const a = keep[index.getX(i)], b = keep[index.getX(i + 1)], c = keep[index.getX(i + 2)];
    if (a !== b && b !== c && a !== c) faces.push(a, b, c);
  }
  return share(geometry, new THREE.Uint32BufferAttribute(faces, 1));
}

const unshaded = (o) => !!o && (o.userData.noSunShadow || unshaded(o.parent));

// The same vertices under another index, with room for a swimming phase per fish.
function share(geometry, index = geometry.index, phase) {
  const g = new THREE.BufferGeometry();
  for (const [name, attribute] of Object.entries(geometry.attributes)) g.setAttribute(name, attribute);
  g.setIndex(index);
  if (phase) g.setAttribute("aSwimPhase", phase);
  return g;
}

export class School {
  // shapes: a few mounted fish of this species, `length` long, whose fins beat at different times.
  constructor(shapes, length) {
    this.length = length;
    this.shapes = shapes;
    this.group = new THREE.Group();
    const parts = this.parts = shapes.map(({ wrapper }) => {
      const list = [];
      wrapper.traverse((o) => { if (o.isMesh) list.push(o); });
      return list;
    });
    this.body = measureBody({ wrapper: shapes[0].wrapper, length });
    this.sets = [0, 1].map((far) => {
      const phase = new THREE.InstancedBufferAttribute(new Float32Array(MOST), 1).setUsage(THREE.DynamicDrawUsage);
      const meshes = parts[0].map((part) => {
        const light = sunStandIns.get(part.geometry) || lighten(part.geometry);
        if (light) sunStandIns.set(part.geometry, light);
        const { type, parameters: p } = part.geometry;
        const dot = far && type === "SphereGeometry" && new THREE.SphereGeometry(p.radius, 8, 6); // a distant eye
        const geometry = dot ? share(dot, dot.index, phase) : share(part.geometry, far && light ? light.index : undefined, phase);
        if (light && !far) sunStandIns.set(geometry, share(part.geometry, light.index, phase));
        const mesh = new THREE.InstancedMesh(geometry, part.material, MOST);
        mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        mesh.frustumCulled = false;
        mesh.renderOrder = part.renderOrder;
        mesh.userData.noSunShadow = unshaded(part);
        mesh.count = 0;
        this.group.add(mesh);
        return mesh;
      });
      return { phase, meshes, count: 0 };
    });
  }

  // How much room a fish of this length takes up.
  bodyFor(length) {
    const k = length / this.length, { mid, reach, wide, tall } = this.body;
    return { mid: mid * k, reach: reach * k, wide: wide * k, tall: tall * k };
  }

  place(actors, eye, time, dt) {
    for (const shape of this.shapes) {
      shape.animate?.(time + shape.phase, dt, false);
      shape.wrapper.updateMatrixWorld(true);
    }
    for (const set of this.sets) set.count = 0;
    actors.forEach((a, i) => {
      const { wrapper, length } = a;
      const set = this.sets[wrapper.position.distanceTo(eye) > FAR * length ? 1 : 0], n = set.count++;
      base.compose(wrapper.position, wrapper.quaternion, size.setScalar(length / this.length));
      this.parts[i % this.parts.length].forEach((part, k) => {
        set.meshes[k].setMatrixAt(n, local.multiplyMatrices(base, part.matrixWorld));
      });
      set.phase.setX(n, a.phase);
    });
    for (const { phase, meshes, count } of this.sets) {
      phase.needsUpdate = true;
      for (const mesh of meshes) {
        mesh.count = count;
        mesh.visible = count > 0;
        mesh.instanceMatrix.needsUpdate = true;
      }
    }
  }
}

// The rest of the ocean: shoals that pass beyond the reef, out to where the water swallows them.
// They only ever travel their rounds, so a few hundred cost little more than one school.
export class Shoals {
  // kinds: [school, its usual number] for this dive. rand: the dive's own.
  constructor(kinds, { surface, haze = 1, edge, lamp }, rand) {
    this.group = new THREE.Group();
    this.kinds = kinds.map(([school]) => ({ school, fish: [] }));
    if (!kinds.length) return;
    const far = Math.min(23, 16.5 / Math.sqrt(haze)), top = surface - 1.3, weigh = ([school, k]) => Math.sqrt(k) * Math.min(.5, school.length), total = kinds.reduce((n, kind) => n + weigh(kind), 0);
    const pick = () => { let r = rand(0, total); return Math.max(0, kinds.findIndex((kind) => (r -= weigh(kind)) < 0)); };
    // Murky water hides the far ones, so there are more of them, closer.
    const murky = haze > 1 && !lamp, rounds = lamp ? 8 : murky ? 52 : 30, open = edge ? 6 : 0, near = murky ? 7.9 : 8.6, bias = murky ? 1.9 : 1.25;
    for (let i = 0; i < rounds + open; i++) {
      const kind = i < kinds.length ? i : pick(), { school } = this.kinds[kind], usual = kinds[kind][1], adrift = i >= rounds;
      // Big circles around the reef, or small ones in the open water past the drop-off.
      const r = adrift ? rand(2.5, 4.5) : near + (far - near) * ((i * .618) % 1) ** bias * Math.min(1, .3 + 2.6 * school.length), low = r > 11 ? 1.4 : .1;
      const shoal = {
        x: adrift ? edge.x + 8 + rand(0, 3) : 0, z: adrift ? (i - rounds) * 4 - 11 : 0, r,
        y: adrift ? rand(-5.5, Math.min(1.5, top)) : Math.min(top, low + rand(0, 1) ** 1.5 * Math.min(5.5, .28 * r)), at: i * 2.4 + rand(0, .8), turn: i % 3 ? 1 : -1, pace: rand(.28, .5) * (school.length > .3 ? 1.25 : 1),
      };
      const count = Math.round((usual > 3 ? rand(14, 30) : rand(5, 9)) * (school.length > .3 ? .65 : 1)), gap = school.length * 1.5 + .05, spread = Math.cbrt(count) * gap;
      for (let n = 0; n < count; n++) this.kinds[kind].fish.push({
        shoal, along: rand(-1.7, 1.7) * spread, across: rand(-.8, .8) * spread, up: rand(-.6, .6) * spread, size: rand(.8, 1.08), phase: rand(0, 6.3), shape: n % school.parts.length,
      });
    }
    for (const kind of this.kinds) {
      const { school, fish } = kind, phase = new THREE.InstancedBufferAttribute(new Float32Array(fish.map((f) => f.phase)), 1), box = new THREE.Box3(), room = new THREE.Vector3();
      // Eyes and whiskers are lost at this range.
      const worth = school.parts[0].map((part) => box.setFromObject(part).getSize(room).length() > school.length * .3);
      kind.parts = school.parts.map((list) => list.filter((_, k) => worth[k]));
      kind.meshes = kind.parts[0].map((part) => {
        const light = lighten(part.geometry, 9) || sunStandIns.get(part.geometry);
        const mesh = new THREE.InstancedMesh(share(part.geometry, light?.index, phase), part.material, fish.length);
        mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        mesh.frustumCulled = false;
        mesh.renderOrder = part.renderOrder;
        mesh.userData.noSunShadow = true;
        this.group.add(mesh);
        return mesh;
      });
    }
  }

  update(time) {
    for (const { school, fish, parts, meshes } of this.kinds) {
      if (!fish.length) continue;
      fish.forEach((f, i) => {
        const { x, z, r, y, at, turn, pace } = f.shoal, a = at + turn * (time * pace + f.along) / r;
        const out = r + f.across + .25 * Math.sin(time * .31 + f.phase), c = Math.cos(a), s = Math.sin(a);
        where.set(x + c * out, y + f.up + .18 * Math.sin(time * .23 + f.shoal.at) + .07 * Math.sin(time * .6 + f.phase), z + s * out);
        heading.setFromAxisAngle(UP, Math.atan2(-c * turn, -s * turn) + .12 * Math.sin(time * .5 + f.phase));
        base.compose(where, heading, size.setScalar(f.size));
        parts[f.shape].forEach((part, k) => meshes[k].setMatrixAt(i, local.multiplyMatrices(base, part.matrixWorld)));
      });
      for (const mesh of meshes) mesh.instanceMatrix.needsUpdate = true;
    }
  }
}
