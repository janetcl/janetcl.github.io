// Soaring. A flier four meters across is held up by moving air, so it circles in rising air to climb, sets its
// wings and slides across to the next column, and beats them only in short bursts when it needs to.
import * as THREE from "../three.js";
import { V3, clamp, smooth, wrap, tau } from "./common.js?v=1";

const G = 9.81, X = new V3(1, 0, 0), Y = new V3(0, 1, 0), Z = new V3(0, 0, 1), ease = (x) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
// Columns of rising air: x, z, radius of the circles flown in it, and how low and high it is worth using
const COLUMNS = [[-5, -7, 23, 13, 34], [44, -58, 30, 34, 52], [-64, -40, 30, 34, 52]];

export class Flier {
  // frame: the group whose axes are head +x, up +y; bones: wing chains from the shoulder out, neck, jaw and legs
  constructor(frame, { wings, neck, jaw, legs }, i) {
    this.i = i;
    this.frame = frame;
    frame.updateMatrixWorld(true);
    const all = [], fq = frame.getWorldQuaternion(new THREE.Quaternion()).invert(), v = new V3();
    frame.traverse((o) => o.isBone && all.push(o));
    const take = (n) => {
      const bone = all.find((o) => o.name.startsWith(n + "_")), Q = fq.clone().multiply(bone.parent.getWorldQuaternion(new THREE.Quaternion()));
      return { bone, rest: bone.quaternion.clone(), Q, Qi: Q.clone().invert() };
    };
    this.wings = wings.map((names) => { const bones = names.map(take); return { bones, side: Math.sign(frame.worldToLocal(bones[bones.length - 1].bone.getWorldPosition(v)).z) }; });
    this.neck = neck.map(take);
    this.jaw = take(jaw);
    this.legs = legs.map(take);
    const a = i * 2.3;
    this.column = i % 3 === 2 ? 1 : 0;
    const [x, z, r, low, high] = COLUMNS[this.column];
    this.pos = new V3(x + Math.cos(a) * r, low + 3 + ((i * 6.5) % (high - low - 6)), z + Math.sin(a) * r);
    this.yaw = Math.atan2(Math.cos(a), Math.sin(a)); // everyone in a column turns the same way
    this.bank = 0.4;
    this.speed = 10.5;
    this.climb = 0;
    this.power = 0;
    this.phase = i * 0.37;
    this.rest = 2 + i * 2.5;
    this.beats = 0;
    this.time = i * 7;
    this.stay = 24 + i * 17;
  }
  pose(b, x = 0, y = 0, z = 0) {
    const [q, t] = this.q || (this.q = [new THREE.Quaternion(), new THREE.Quaternion()]);
    q.setFromAxisAngle(Z, z).premultiply(t.setFromAxisAngle(Y, y)).premultiply(t.setFromAxisAngle(X, x));
    b.bone.quaternion.copy(b.Qi).multiply(q).multiply(b.Q).multiply(b.rest);
  }
  fly(dt, others) {
    const p = this.pos;
    this.time += dt;
    this.stay -= dt;
    let [cx, cz, r, low, high] = COLUMNS[this.column];
    const dx = p.x - cx, dz = p.z - cz, d = Math.hypot(dx, dz) || 1, circling = d < r * 1.7;
    // High enough and long enough here: slide across to other air
    if (circling && this.stay < 0 && p.y > Math.max(low, 34)) {
      this.column = (this.column + 1 + (this.i % 2)) % COLUMNS.length;
      this.stay = 34 + ((this.i * 13) % 20);
      this.course = null;
    }
    // Hold the circle, or head for the edge of the next one so it joins turning the right way
    let want, base = 0;
    if (circling) {
      want = Math.atan2(dx, dz) + clamp((d - r) / r, -1, 1) * 1.3;
      base = Math.atan((this.speed * this.speed) / (G * r));
    } else {
      const lead = Math.asin(clamp(r / d, -1, 1));
      want = Math.atan2(dz, -dx) - lead;
    }
    // Room for each other: well apart in height or not close at all
    let lift = 0, side = 0;
    for (const o of others) {
      if (o === this) continue;
      const ex = p.x - o.pos.x, ey = p.y - o.pos.y, ez = p.z - o.pos.z, flat = Math.hypot(ex, ez);
      if (flat > 16 || Math.abs(ey) > 6) continue;
      const near = (1 - flat / 16) * (1 - Math.abs(ey) / 6), up = ey || this.i - o.i;
      lift += Math.sign(up) * near * 2.6;
      side += Math.sign(Math.cos(this.yaw) * ez + Math.sin(this.yaw) * ex || 1) * near * -0.5;
    }
    const target = clamp(base + wrap(want - this.yaw) * 1.1 + side, -0.62, 0.62);
    this.bank += clamp((target - this.bank) * 1.6, -0.7, 0.7) * dt;
    // A banked wing turns at a rate set by its speed. There is no other way to turn.
    this.yaw = wrap(this.yaw + ((G * Math.tan(this.bank)) / this.speed) * dt);

    // Strong lift in the column, sinking air between. Too low, and it has to work.
    const room = circling ? (p.y > high ? -0.9 : p.y < low ? 1.1 : this.stay < 0 ? 1.3 : 0.55 * Math.sin(this.time * 0.05 + this.i * 2)) : p.y < 33 ? 0.7 : -0.75;
    this.rest -= dt;
    if (this.beats <= 0 && this.rest < 0) { this.beats = 4 + Math.floor(Math.random() * 5); this.rest = 99; }
    if (this.beats <= 0 && !circling && p.y < 33) { this.beats = 5; this.rest = 99; }
    const beating = this.beats > 0;
    this.power += ((beating ? 1 : 0) - this.power) * (1 - Math.exp(-dt * 3.2));
    if (beating || this.power > 0.04) {
      const was = this.phase;
      this.phase += dt * (1.25 + 0.55 * this.power);
      if (Math.floor(this.phase) > Math.floor(was) && beating && --this.beats <= 0) this.rest = 6 + Math.random() * 11;
    }
    this.climb += (room + this.power * 0.9 + lift - this.climb) * (1 - Math.exp(-dt * 0.9));
    this.speed += ((circling ? 10.5 : 13) - this.climb * 0.35 - this.speed) * (1 - Math.exp(-dt * 0.5));
    p.x += Math.cos(this.yaw) * this.speed * dt;
    p.z -= Math.sin(this.yaw) * this.speed * dt;
    p.y += this.climb * dt;
    this.move(dt);
  }
  move(dt) {
    const f = this.phase % 1, w = this.power, down = f < 0.55;
    // Shoulder: a strong, slightly slower downstroke and a quick folded recovery
    const beat = (k) => { k = ((k % 1) + 1) % 1; return k < 0.55 ? Math.cos((k / 0.55) * Math.PI) : -Math.cos(((k - 0.55) / 0.45) * Math.PI); };
    const fold = down ? 0 : Math.sin(((f - 0.55) / 0.45) * Math.PI), air = Math.sin(this.time * 1.7) * 0.02 + Math.sin(this.time * 2.9 + 1) * 0.012;
    for (const { bones, side } of this.wings) {
      const inner = side * this.bank * 0.06; // the wings trim against the roll
      const up = 0.1 + air + inner + w * (0.1 + 0.52 * beat(f)), n = bones.length;
      bones.forEach((b, k) => {
        const late = beat(f - 0.05 * k), out = k / (n - 1);
        if (k === 0) return this.pose(b, -side * up * 0.7, 0, 0.03 + w * (down ? -0.1 : 0.14) * Math.sin(((down ? f / 0.55 : (f - 0.55) / 0.45)) * Math.PI));
        const bend = k === 1 ? up * 0.3 : w * (0.1 * late - 0.16 * fold * out) + 0.035 * out + air * 0.6;
        const sweep = k === 2 ? w * 0.3 * fold : k === 3 ? w * -0.12 * fold + 0.03 : w * 0.1 * fold;
        this.pose(b, -side * bend, -side * sweep, w * (down ? -0.05 : 0.06) * out);
      });
    }
    // The head stays level and looks into the turn while the body heaves
    const heave = w * beat(f + 0.25), look = clamp(this.bank * 0.35, -0.2, 0.2);
    this.frame.position.y = heave * 0.07;
    this.neck.forEach((b, k) => this.pose(b, 0, look / this.neck.length, (-heave * 0.05 + 0.05 * Math.sin(this.time * 0.6)) / this.neck.length + (k ? -0.06 : -0.1)));
    this.pose(this.jaw, 0, 0, 0.44);
    this.legs.forEach((b, k) => this.pose(b, 0, 0, -0.04 * heave + Math.sin(this.time * 1.3 + k) * 0.03));
  }
  // Nose up in a climb, and a little always, to hold its weight
  tilt(out) { return out.set(-this.bank, this.yaw, Math.atan2(this.climb, this.speed) + 0.05, "YZX"); }
}
