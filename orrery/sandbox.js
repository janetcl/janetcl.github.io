// A small gravity simulator: kick–drift–kick steps, everything pulls on everything,
// plus massless debris that only feels the pull.
import { Vector3 as V } from "./three.js";
import { GM } from "./orbits.js";

export class Sandbox {
  constructor(entries, debris) {
    this.items = entries; // { body, m, r, v, size }
    this.debris = debris; // { x: Float64Array(3n), v: Float64Array(3n), n }
    this.days = 0;
    this.pull();
  }
  star() {
    return this.items.reduce((a, b) => (b.m > a.m ? b : a));
  }
  pull() {
    const L = this.items;
    for (const a of L) (a.f ||= new V()).set(0, 0, 0);
    this.pace = Infinity;
    for (let i = 0; i < L.length; i++)
      for (let j = i + 1; j < L.length; j++) {
        const a = L[i], b = L[j];
        const x = b.r.x - a.r.x, y = b.r.y - a.r.y, z = b.r.z - a.r.z,
          d2 = x * x + y * y + z * z + 1e-12, d = Math.sqrt(d2), k = GM / (d2 * d);
        a.f.x += x * k * b.m; a.f.y += y * k * b.m; a.f.z += z * k * b.m;
        b.f.x -= x * k * a.m; b.f.y -= y * k * a.m; b.f.z -= z * k * a.m;
        const pace = Math.sqrt((d2 * d) / (GM * (a.m + b.m + 1e-9)));
        if (pace < this.pace) this.pace = pace;
      }
  }
  kickDebris(h, heavy) {
    const { x, v, n } = this.debris;
    for (let i = 0; i < 3 * n; i += 3) {
      let ax = 0, ay = 0, az = 0;
      for (const b of heavy) {
        const X = b.r.x - x[i], Y = b.r.y - x[i + 1], Z = b.r.z - x[i + 2],
          d2 = X * X + Y * Y + Z * Z + 1e-5, k = (GM * b.m) / (d2 * Math.sqrt(d2));
        ax += X * k; ay += Y * k; az += Z * k;
      }
      v[i] += ax * h; v[i + 1] += ay * h; v[i + 2] += az * h;
    }
  }
  // Advance by `days`; returns the days actually covered (heavy scenes slow down instead of cheating)
  step(days, onMerge) {
    let left = Math.abs(days), sign = Math.sign(days), done = 0;
    for (let k = 0; k < 160 && left > 1e-9; k++) {
      const h = Math.min(left, Math.max(0.004, 0.035 * this.pace)), dt = h * sign;
      const heavy = this.items.filter((b) => b.m > 1e-4);
      if (this.debris) this.kickDebris(dt / 2, heavy);
      for (const b of this.items) {
        b.v.addScaledVector(b.f, dt / 2);
        b.r.addScaledVector(b.v, dt);
      }
      if (this.debris) {
        const { x, v, n } = this.debris;
        for (let i = 0; i < 3 * n; i++) x[i] += v[i] * dt;
      }
      this.pull();
      for (const b of this.items) b.v.addScaledVector(b.f, dt / 2);
      if (this.debris) this.kickDebris(dt / 2, heavy);
      this.merge(onMerge);
      left -= h;
      done += h;
    }
    this.days += done * sign;
    return done * sign;
  }
  merge(tell) {
    const L = this.items;
    for (let i = 0; i < L.length; i++)
      for (let j = L.length - 1; j > i; j--) {
        if (L[i].r.distanceTo(L[j].r) > L[i].size + L[j].size) continue;
        const [big, small] = L[i].m >= L[j].m ? [L[i], L[j]] : [L[j], L[i]], m = big.m + small.m;
        big.r.multiplyScalar(big.m / m).addScaledVector(small.r, small.m / m);
        big.v.multiplyScalar(big.m / m).addScaledVector(small.v, small.m / m);
        big.m = m;
        L.splice(L.indexOf(small), 1);
        this.pull();
        tell(big, small);
        return;
      }
  }
}
