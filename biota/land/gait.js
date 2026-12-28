// Skeletons and walking for land animals.
// Every model is brought to one frame first: head toward +x, up +y, feet at y 0, in meters.
// Feet are placed by solving the leg, so a planted foot stays put however fast the animal goes.
import * as THREE from "../three.js";

const X = new THREE.Vector3(1, 0, 0), Z = new THREE.Vector3(0, 0, 1), Y = new THREE.Vector3(0, 1, 0);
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
    // On four legs the forefoot lands a quarter step after the hind foot on its own side, as in elephants
    for (const l of this.legs) l.z = l.j[3].at.z;
    if (this.legs.length === 4) for (const l of this.legs.slice(2)) l.phase = Math.sign(l.z) === Math.sign(this.legs[0].z) ? 0.75 : 0.25;
    this.half = Math.max(...this.legs.map((l) => Math.hypot(l.home, l.z)));
    this.shift = Math.abs(this.legs[0].z) * (this.legs.length === 2 ? 0.3 : 0.12);
    this.tail = (spec.tail || []).map(take);
    this.neck = (spec.neck || []).map(take);
    this.head = spec.head && take(spec.head);
    this.jawBone = spec.jaw && take(spec.jaw);
    this.breath = (spec.chest || []).map(take);
  }

  pose(b, z, y = 0, x = 0) {
    const q = this.q || (this.q = [new THREE.Quaternion(), new THREE.Quaternion()]);
    q[0].setFromAxisAngle(Z, z);
    if (y) q[0].premultiply(q[1].setFromAxisAngle(Y, y));
    if (x) q[0].premultiply(q[1].setFromAxisAngle(X, x));
    b.bone.quaternion.copy(b.Qi).multiply(q[0]).multiply(b.Q).multiply(b.rest);
  }
  // body: { speed, spin } in m/s and rad/s; ground(x, z): height there; bend: how hard it is turning, -1 to 1.
  // The animal's wrapper must already stand where the body is. Feet hold the spot they landed on and step to where
  // the body is going to be, so walking, turning, stopping and slopes all come from the same rule.
  update(dt, { speed, spin }, ground, bend = 0) {
    const s = this.spec, wrapper = this.frame.parent, size = wrapper.scale.x, at = wrapper.position, yaw = wrapper.rotation.y, walk = s.speed * size;
    this.time += dt;
    const pace = Math.hypot(speed, spin * this.half * size);
    this.amount += (Math.min(1, pace / (walk * 0.45)) - this.amount) * (1 - Math.exp(-dt * 4));
    const run = s.run ? smooth((speed / size - s.speed * 1.4) / (s.run - s.speed * 1.4)) : 0;
    this.running = (this.running || 0) + (run - (this.running || 0)) * (1 - Math.exp(-dt * 5));
    // Slower steps are shorter as well as less frequent
    const stride = s.stride * size * Math.min(1.25, Math.max(0.5, Math.sqrt(pace / walk))) * (1 + this.running * (s.reach || 1)), duty = s.duty - this.running * 0.24, idle = pace < walk * 0.06;
    const usual = s.stride / s.speed, T = Math.min(usual * 1.7, stride / Math.max(pace, 1e-3)), swing = (1 - duty) * T;
    if (!idle || this.astray) this.phase = (this.phase + dt / (idle ? usual * 1.2 : T)) % 1;
    const p = this.phase, m = this.amount, beat = Math.cos((p - duty / 2) * Math.PI * 4) * (1 - 2 * this.running);
    // Walking vaults over a stiff leg, so the body is highest mid-step. Running sinks there instead.
    this.sag = this.sag || 0;
    const lead = Math.sign(this.legs[0].z), bob = m * s.bob * beat - m * s.bob * 1.3 + Math.sin(this.time * 1.3) * s.bob * 0.12 - this.sag;
    this.frame.position.y = bob;
    this.frame.position.z = lead * m * this.shift * Math.cos((p - duty / 2) * Math.PI * 2);
    this.frame.rotation.x = -lead * m * (s.roll || 0.02) * Math.cos((p - duty / 2) * Math.PI * 2);
    wrapper.updateMatrix();
    this.frame.updateMatrix();
    const inv = (this.inv || (this.inv = new THREE.Matrix4())).multiplyMatrices(wrapper.matrix, this.frame.matrix).invert(), spot = this.spot || (this.spot = new THREE.Vector3());
    const reach = (l, x, z, ang) => { const nx = (l.rest[0] + (l.home - l.rest[0]) * m) * size, nz = l.z * size, c = Math.cos(ang), d = Math.sin(ang); return [x + c * nx + d * nz, z - d * nx + c * nz]; };
    let need = 0;
    this.astray = false;
    for (const l of this.legs) {
      const u = (p + l.phase) % 1, here = reach(l, at.x, at.z, yaw);
      if (!l.at) l.at = [here[0], ground(...here), here[1]];
      if (u < duty) l.gone = false;
      if (l.k === null || l.k === undefined) {
        const off = Math.hypot(l.at[0] - here[0], l.at[2] - here[1]);
        if (off > s.stride * size * 0.1) this.astray = true;
        if (off > (s.stride * size * (1 + this.running * (s.reach || 1))) * 1.1) { l.at = [here[0], ground(...here), here[1]]; } // carried off, by a shove or a cut
        else if ((u >= duty && !l.gone && (!idle || off > s.stride * size * 0.06)) || off > stride * 0.72) {
          l.k = 0;
          l.gone = true;
          l.from = [...l.at];
          l.heel0 = l.now || 0;
        }
      }
      let toe = 0, heel = 0, raise = 0;
      if (l.k !== null && l.k !== undefined) {
        l.k = Math.min(1, l.k + dt / Math.max(0.12, swing));
        const k = l.k, ahead = idle ? 0 : Math.min((1 - k) * swing + (duty * T) / 2, (stride * 0.9) / Math.max(pace, 1e-3)), mid = yaw + (spin * ahead) / 2, to = reach(l, at.x + Math.cos(mid) * speed * ahead, at.z - Math.sin(mid) * speed * ahead, yaw + spin * ahead), e = smooth(k), g = ground(...to), size1 = Math.min(1, Math.hypot(to[0] - l.from[0], to[1] - l.from[2]) / (stride * 0.45));
        raise = Math.sin(Math.PI * Math.min(1, k * 1.08)) * s.step * size * (1 + this.running * 0.6) * (0.35 + 0.65 * size1);
        l.at = [l.from[0] + (to[0] - l.from[0]) * e, l.from[1] + (g - l.from[1]) * e + raise, l.from[2] + (to[1] - l.from[2]) * e];
        toe = -Math.sin(Math.PI * Math.min(1, k * 1.25)) * (l.curl ?? 0.8) * (0.4 + 0.6 * size1);
        heel = l.heel0 * (1 - smooth(k * 1.6)) + (-Math.sin(Math.PI * k) * 0.35 + smooth((k - 0.7) / 0.3) * 0.1 * (1 - smooth((k - 0.9) / 0.1))) * size1;
        if (k >= 1) { l.at[1] = g; l.k = null; }
      }
      spot.set(l.at[0], l.at[1], l.at[2]).applyMatrix4(inv);
      if (l.k === null || l.k === undefined) heel = -smooth(((l.rest[0] + (l.home - l.rest[0]) * m - spot.x) / ((stride / size) * duty) - 0.18) / 0.32) * 0.5 * m;
      l.now = heel;
      const F = [spot.x, spot.y + l.rest[1] + Math.max(0, -heel) * s.step * 0.16], d3 = l.flat + heel * (l.heel ?? 0.8);
      const off = turn([l.A[0] - l.F[0], l.A[1] - l.F[1]], d3), dx = F[0] + off[0] - l.H[0], down = Math.max(0.05, l.H[1] - F[1] - off[1]), dz = spot.z - l.j[0].at.z, dz0 = l.z - l.j[0].at.z, down0 = l.H[1] - l.F[1];
      // Swing the whole leg out or in at the hip, then solve it in its own plane
      const roll = Math.atan2(dz, down) - Math.atan2(dz0, down0), dy = -Math.sqrt(Math.max(0.0025, down * down + dz * dz - dz0 * dz0));
      const far = (l.l1 + l.l2) * 0.995;
      if (!raise && Math.abs(dx) < far) need = Math.max(need, -dy - Math.sqrt(far * far - dx * dx));
      const D = Math.min(far, Math.max(Math.abs(l.l1 - l.l2) * 1.05, Math.hypot(dx, dy))), base = Math.atan2(dy, dx);
      const bent = Math.acos(Math.min(1, Math.max(-1, (l.l1 * l.l1 + D * D - l.l2 * l.l2) / (2 * l.l1 * D))));
      const a1 = base - l.bend * bent, K = [l.H[0] + Math.cos(a1) * l.l1, l.H[1] + Math.sin(a1) * l.l1];
      const a2 = angle(K, [l.H[0] + Math.cos(base) * D, l.H[1] + Math.sin(base) * D]);
      const d1 = wrap(a1 - l.a1), d2 = wrap(a2 - l.a2);
      this.pose(l.j[0], d1, 0, -Math.max(-0.5, Math.min(0.5, roll)));
      this.pose(l.j[1], wrap(d2 - d1));
      this.pose(l.j[2], wrap(d3 - d2));
      this.pose(l.j[3], l.flat + toe - d3);
    }
    // Crouch a little when a foot stands lower than the leg can reach
    this.sag = Math.max(0, Math.min(this.legs[0].l1 * 0.35, this.sag + Math.max(-dt * 0.15, Math.min(dt * 1.2, need > 0.002 ? need : -this.sag * dt * 0.8))));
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
