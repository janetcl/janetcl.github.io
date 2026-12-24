// Fish of one species, drawn together. However many there are, each body part is one draw for
// those close to the diver and one, with a lighter mesh, for those further off.
import * as THREE from "./three.js";
import { sunStandIns } from "./oceanPass.js?v=6";
import { measureBody } from "./swimming.js?v=2";

const MOST = 32; // fish per species
const FAR = 9; // body lengths from the diver at which the lighter mesh is enough
const local = new THREE.Matrix4(), base = new THREE.Matrix4(), size = new THREE.Vector3();

// Merge vertices that share a cell, a patch of skin and a side of the body.
export function lighten(geometry, cells = 44) {
  const { position, uv, normal } = geometry.attributes, index = geometry.index;
  if (!index || !uv || !normal || index.count < (cells < 44 ? 3000 : 12000)) return null;
  geometry.computeBoundingBox();
  const { min, max } = geometry.boundingBox;
  const cell = Math.max(...max.clone().sub(min).toArray()) / cells;
  const first = new Map(), keep = new Uint32Array(position.count);
  for (let i = 0; i < position.count; i++) {
    const key = [
      Math.floor((position.getX(i) - min.x) / cell), Math.floor((position.getY(i) - min.y) / cell), Math.floor((position.getZ(i) - min.z) / cell),
      Math.floor(uv.getX(i) * 12), Math.floor(uv.getY(i) * 12), normal.getZ(i) > 0,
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
