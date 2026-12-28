// Skeletons and walking for land animals.
// Every model is brought to one frame first: head toward +x, up +y, feet at y 0, in meters.
// Feet are placed by solving the leg, so a planted foot stays put however fast the animal goes.
import * as THREE from "../three.js";

const Z = new THREE.Vector3(0, 0, 1), Y = new THREE.Vector3(0, 1, 0);
const smooth = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
const turn = (p, a) => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
const angle = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]);
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

// Builds a skinned mesh for a plain sculpture from joint positions.
// joints: name -> { at: [x, y, z], parent, to: [x, y, z] (where the bone ends), r: reach, side: -1 | 1 for limbs, limb: which leg or arm }
// cut: below this height each separate piece of the mesh belongs to one limb, so skin never stretches between two legs
export function autoRig(mesh, joints, cut = 0) {
  const names = Object.keys(joints), bones = names.map((n) => Object.assign(new THREE.Bone(), { name: n }));
  names.forEach((n, i) => {
    const j = joints[n], p = j.parent ? joints[j.parent].at : [0, 0, 0];
    bones[i].position.set(j.at[0] - p[0], j.at[1] - p[1], j.at[2] - p[2]);
    if (j.parent) bones[names.indexOf(j.parent)].add(bones[i]);
  });
  const g = mesh.geometry, pos = g.attributes.position, count = pos.count, si = new Uint16Array(count * 4), sw = new Float32Array(count * 4);
  const a = new THREE.Vector3(), b = new THREE.Vector3(), v = new THREE.Vector3(), segs = names.map((n) => ({ a: new THREE.Vector3(...joints[n].at), b: new THREE.Vector3(...joints[n].to), ...joints[n] }));
  const reach = (s, i) => {
    v.fromBufferAttribute(pos, i);
    a.subVectors(s.b, s.a);
    const t = Math.min(1, Math.max(0, b.subVectors(v, s.a).dot(a) / a.lengthSq()));
    return b.copy(s.a).addScaledVector(a, t).distanceTo(v) / s.r;
  };
  const owner = cut ? limbPieces(g, segs, cut, reach) : null;
  for (let i = 0; i < count; i++) {
    v.fromBufferAttribute(pos, i);
    const w = segs.map((s) => {
      const mine = owner?.[i];
      if (s.side && !(mine && mine === s.limb) && v.z * s.side < s.inner) return 0;
      if (s.under && v.y > s.under) return 0;
      const other = mine && s.limb && mine !== s.limb ? 1 - smooth((cut - v.y) / (cut * 0.2)) : 1;
      return other / (0.003 + reach(s, i) ** 5);
    });
    const best = w.map((x, k) => [x, k]).sort((p, q) => q[0] - p[0]).slice(0, 4), sum = best.reduce((s, x) => s + x[0], 0) || 1;
    best.forEach(([x, k], n) => { si[i * 4 + n] = k; sw[i * 4 + n] = x / sum; });
  }
  g.setAttribute("skinIndex", new THREE.BufferAttribute(si, 4));
  g.setAttribute("skinWeight", new THREE.BufferAttribute(sw, 4));
  const skinned = new THREE.SkinnedMesh(g, mesh.material);
  skinned.add(bones[0]);
  skinned.updateMatrixWorld(true);
  skinned.bind(new THREE.Skeleton(bones));
  return skinned;
}

// Which limb each point below the cut belongs to, by following the surface
function limbPieces(g, segs, cut, reach) {
  const pos = g.attributes.position, n = pos.count, up = new Int32Array(n), at = new Map(), low = (i) => pos.getY(i) < cut;
  const root = (i) => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; };
  for (let i = 0; i < n; i++) {
    const k = [pos.getX(i), pos.getY(i), pos.getZ(i)].map((x) => Math.round(x * 400)).join();
    if (!at.has(k)) at.set(k, i);
    up[i] = at.get(k);
  }
  for (let t = 0; t < g.index.count; t += 3) {
    const [p, q, s] = [0, 1, 2].map((k) => g.index.getX(t + k));
    for (const [x, y] of [[p, q], [q, s], [s, p]]) if (low(x) && low(y)) up[root(x)] = root(y);
  }
  const sums = new Map(), limbs = [...new Set(segs.map((s) => s.limb).filter(Boolean))];
  for (let i = 0; i < n; i++) if (low(i)) {
    const k = root(i), e = sums.get(k) || sums.set(k, limbs.map(() => 0)).get(k);
    limbs.forEach((l, j) => (e[j] += Math.min(4, ...segs.filter((s) => s.limb === l).map((s) => reach(s, i)))));
  }
  const best = new Map([...sums].map(([k, e]) => [k, limbs[e.indexOf(Math.min(...e))]]));
  return Array.from({ length: n }, (_, i) => (low(i) ? best.get(root(i)) : null));
}

export class Walker {
  // frame: the group whose axes are the common frame; spec: see lands.js
  constructor(frame, spec) {
    this.frame = frame;
    this.spec = spec;
    this.phase = Math.random();
    this.amount = 0;
    this.time = Math.random() * 50;
    this.jaw = 0;
    this.graze = 0;
    this.lift = 0;
    frame.updateMatrixWorld(true);
    const inv = frame.matrixWorld.clone().invert(), all = [];
    frame.traverse((o) => o.isBone && all.push(o));
    const find = (n) => {
      const bone = all.find((o) => o.name === n || o.name.startsWith(n + "_"));
      if (!bone) throw new Error("No bone " + n);
      return bone;
    };
    const fq = frame.getWorldQuaternion(new THREE.Quaternion()).invert();
    this.bones = new Map();
    const take = (n) => {
      const bone = find(n);
      if (!this.bones.has(bone)) {
        const Q = fq.clone().multiply(bone.parent.getWorldQuaternion(new THREE.Quaternion()));
        this.bones.set(bone, { bone, rest: bone.quaternion.clone(), Q, Qi: Q.clone().invert(), at: bone.getWorldPosition(new THREE.Vector3()).applyMatrix4(inv) });
      }
      return this.bones.get(bone);
    };
    this.legs = spec.legs.map((l) => {
      const j = l.bones.map(take), p = j.map((x) => [x.at.x, x.at.y]), [H, K, A, F] = p;
      const set = l.set || {};
      return { ...l, j, H, K, A, F, rest: [set.x ?? F[0], set.y ?? F[1]], flat: set.turn || 0, l1: Math.hypot(K[0] - H[0], K[1] - H[1]), l2: Math.hypot(A[0] - K[0], A[1] - K[1]), a1: angle(H, K), a2: angle(K, A), bend: l.bend || Math.sign((K[0] - H[0]) * (A[1] - H[1]) - (K[1] - H[1]) * (A[0] - H[0])) || 1, home: (set.x ?? F[0]) + (l.home || 0) };
    });
    this.tail = (spec.tail || []).map(take);
    this.neck = (spec.neck || []).map(take);
    this.head = spec.head && take(spec.head);
    this.jawBone = spec.jaw && take(spec.jaw);
    this.breath = (spec.chest || []).map(take);
  }

  pose(b, z, y = 0) {
    const q = this.q || (this.q = [new THREE.Quaternion(), new THREE.Quaternion()]);
    q[0].setFromAxisAngle(Z, z);
    if (y) q[0].premultiply(q[1].setFromAxisAngle(Y, y));
    b.bone.quaternion.copy(b.Qi).multiply(q[0]).multiply(b.Q).multiply(b.rest);
  }

  // moved: meters covered since the last frame; bend: how hard it is turning, -1 to 1
  update(dt, moved, bend = 0) {
    const s = this.spec, going = moved / Math.max(dt, 1e-4);
    this.time += dt;
    this.amount += (Math.min(1, going / (s.speed * 0.45)) - this.amount) * (1 - Math.exp(-dt * 4));
    const run = s.run ? smooth((going - s.speed * 1.4) / (s.run - s.speed * 1.4)) : 0;
    this.running = (this.running || 0) + (run - (this.running || 0)) * (1 - Math.exp(-dt * 5));
    const stride = s.stride * (1 + this.running * (s.reach || 1)), duty = s.duty - this.running * 0.24;
    this.phase = (this.phase + moved / stride) % 1;
    const p = this.phase, m = this.amount, two = s.legs.length === 2, beat = Math.cos(p * Math.PI * 4);
    const bob = m * s.bob * beat - m * s.bob * 1.3 + Math.sin(this.time * 1.3) * s.bob * 0.12;
    this.frame.position.y = bob;
    this.frame.rotation.x = m * (s.roll || 0.02) * Math.sin(p * Math.PI * 2);

    for (const l of this.legs) {
      const u = (p + l.phase) % 1, span = stride * duty;
      let x, y = 0, toe = 0, heel = 0;
      if (u < duty) {
        x = span * (0.5 - u / duty);
        heel = -smooth((u / duty - 0.68) / 0.32) * 0.5;
      } else {
        const k = (u - duty) / (1 - duty);
        x = span * (smooth(k) - 0.5);
        y = Math.sin(Math.PI * Math.min(1, k * 1.08)) * s.step * (1 + this.running * 0.6);
        toe = -Math.sin(Math.PI * Math.min(1, k * 1.25)) * (l.curl ?? 0.8);
        heel = -(1 - smooth(k * 1.6)) * 0.5 - Math.sin(Math.PI * k) * 0.35 + smooth((k - 0.7) / 0.3) * 0.1;
      }
      const F = [l.rest[0] + (l.home - l.rest[0] + x) * m, l.rest[1] + (y + Math.max(0, -heel) * s.step * 0.16) * m - bob], d3 = l.flat + heel * (l.heel ?? 0.8) * m;
      const off = turn([l.A[0] - l.F[0], l.A[1] - l.F[1]], d3), A = [F[0] + off[0], F[1] + off[1]];
      const dx = A[0] - l.H[0], dy = A[1] - l.H[1], far = (l.l1 + l.l2) * 0.998, D = Math.min(far, Math.max(Math.abs(l.l1 - l.l2) * 1.05, Math.hypot(dx, dy))), base = Math.atan2(dy, dx);
      const at = Math.acos(Math.min(1, Math.max(-1, (l.l1 * l.l1 + D * D - l.l2 * l.l2) / (2 * l.l1 * D))));
      const a1 = base - l.bend * at, K = [l.H[0] + Math.cos(a1) * l.l1, l.H[1] + Math.sin(a1) * l.l1];
      const a2 = angle(K, [l.H[0] + Math.cos(base) * D, l.H[1] + Math.sin(base) * D]);
      const d1 = wrap(a1 - l.a1), d2 = wrap(a2 - l.a2);
      this.pose(l.j[0], d1);
      this.pose(l.j[1], wrap(d2 - d1));
      this.pose(l.j[2], wrap(d3 - d2));
      this.pose(l.j[3], l.flat + toe * m - d3);
    }

    const sway = Math.sin(p * Math.PI * 2), slow = Math.sin(this.time * 0.7);
    this.tail.forEach((b, i) => {
      const k = i / this.tail.length;
      this.pose(b, (s.droop || 0) + Math.sin(this.time * 0.9 - k * 2) * 0.012 + beat * m * 0.012, (Math.sin(p * Math.PI * 2 - k * 2.4) * m * 0.075 + Math.sin(this.time * 0.8 - k * 2.6) * 0.05 * (1 - m * 0.6) - bend * 0.12) * (s.swish || 1));
    });
    const down = this.graze * (s.graze || 0) - (s.carry || 0) * (1 - this.graze), n = this.neck.length;
    this.neck.forEach((b) => this.pose(b, (-down - beat * m * 0.025 + Math.sin(this.time * 1.1) * 0.01 + this.lift) / n, (bend * 0.5 + (this.look || 0) + slow * 0.05) / n));
    if (this.head) this.pose(this.head, down * (s.nod ?? 0.3) + beat * m * 0.02 - this.lift * 0.3, (this.look || 0) * 0.4 + sway * m * 0.02);
    if (this.jawBone) this.pose(this.jawBone, (s.shut || 0) * (1 - this.jaw) + Math.sin(this.time * 1.2) * 0.012);
  }

  // Back to the pose the model came in, for handing over to a ready-made clip
  capture() {
    return [...this.bones.values()].map((b) => b.bone.quaternion.clone());
  }
}
