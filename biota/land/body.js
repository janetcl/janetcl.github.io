// How much room an animal takes up, and how it finds its way round the others.
// A body is a row of circles from nose to tail, measured from the model, so long necks and tails count too.
import { V3, clamp, wrap } from "./common.js?v=1";

// root: the resting model, head toward +x, in meters. Returns [distance ahead of the middle, half width] pairs.
export function measure(root, length, slices = 9) {
  const wide = Array.from({ length: slices }, () => []), v = new V3();
  root.updateMatrixWorld(true);
  root.traverse((o) => {
    if (!o.isMesh) return;
    for (let i = 0; i < o.geometry.attributes.position.count; i += 2) {
      o.getVertexPosition(i, v).applyMatrix4(o.matrixWorld);
      wide[clamp(Math.floor((v.x / length + 0.5) * slices), 0, slices - 1)].push(Math.abs(v.z));
    }
  });
  return wide.map((w, i) => [((i + 0.5) / slices - 0.5) * length, Math.max(w.sort((a, b) => a - b)[Math.floor(w.length * 0.97)] || 0, (length / slices) * 0.5) + length * 0.008]);
}

// The body's circles in the world: x, z, radius
export function footprint(a, x = a.pos.x, z = a.pos.z, yaw = a.yaw, out = []) {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  a.body.forEach(([d, r], i) => { const o = out[i] || (out[i] = [0, 0, 0]); o[0] = x + c * d * a.size; o[1] = z - s * d * a.size; o[2] = r * a.size; });
  return out;
}

// Deepest overlap of two rows of circles, or null
function overlap(p, q) {
  let best = null, deep = 0;
  for (const m of p) for (const n of q) {
    const dx = m[0] - n[0], dz = m[1] - n[1], r = m[2] + n[2], dd = dx * dx + dz * dz;
    if (dd >= r * r) continue;
    const d = Math.sqrt(dd) || 0.01;
    if (r - d > deep) { deep = r - d; best = [deep, dx / d, dz / d, m, n]; }
  }
  return best;
}

// Push one body out of a contact. at: the circle that was hit. Being hit off-center turns it as well.
function shove(a, nx, nz, by, at) {
  const ax = at[0] - a.pos.x, az = at[1] - a.pos.z, L = a.sp.length;
  a.pos.x += nx * by;
  a.pos.z += nz * by;
  a.yaw += clamp(((az * nx - ax * nz) * by * 5) / (L * L), -0.03, 0.03);
}

// Bodies never share the same ground. trunks: [x, z, radius]
export function keepApart(animals, trunks, rounds = 3) {
  let worst = 0;
  for (let k = 0; k < rounds; k++) {
    for (const a of animals) a.room = footprint(a, undefined, undefined, undefined, a.room);
    for (let i = 0; i < animals.length; i++) {
      const a = animals[i];
      for (let j = i + 1; j < animals.length; j++) {
        const b = animals[j], far = (a.sp.length + b.sp.length) * 0.56;
        if (Math.abs(a.pos.x - b.pos.x) > far || Math.abs(a.pos.z - b.pos.z) > far) continue;
        const hit = overlap(a.room, b.room);
        if (!hit) continue;
        const [deep, nx, nz, m, n] = hit, ma = a.sp.length ** 3, mb = b.sp.length ** 3, share = clamp(mb / (ma + mb), 0.08, 0.92);
        worst = Math.max(worst, deep);
        shove(a, nx, nz, deep * share, m);
        shove(b, -nx, -nz, deep * (1 - share), n);
        a.room = footprint(a, undefined, undefined, undefined, a.room);
        b.room = footprint(b, undefined, undefined, undefined, b.room);
      }
      for (const t of trunks) {
        if (Math.abs(a.pos.x - t[0]) > a.sp.length * 0.6 + t[2] || Math.abs(a.pos.z - t[1]) > a.sp.length * 0.6 + t[2]) continue;
        const hit = overlap(a.room, [t]);
        if (hit) { shove(a, hit[1], hit[2], hit[0], hit[3]); a.room = footprint(a, undefined, undefined, undefined, a.room); }
      }
    }
  }
  return worst;
}

const OFFSETS = [0, 0.25, -0.25, 0.5, -0.5, 0.85, -0.85, 1.25, -1.25, 1.8, -1.8, 2.6, -2.6];
// Imagine walking each way for a while, everyone else keeping their course, and take the clearest that still leads there.
// turn: how fast it can turn. Returns the heading to hold and how much of its speed to use.
export function findWay(a, aim, speed, turn, animals, trunks, visitor, wet) {
  const L = a.sp.length, reach = L * 0.9 + speed * 4, STEPS = 6, step = reach / Math.max(speed, 0.4) / STEPS, margin = 0.5 + L * 0.06, mine = a.trial || (a.trial = []);
  const near = animals.filter((o) => o !== a && Math.hypot(o.pos.x - a.pos.x, o.pos.z - a.pos.z) < reach + (L + o.sp.length) * 0.6 + o.speed * 5);
  const poles = trunks.filter((t) => Math.hypot(t[0] - a.pos.x, t[1] - a.pos.z) < reach + L * 0.6 + t[2]);
  let best = null;
  for (const off of OFFSETS) {
    let x = a.pos.x, z = a.pos.z, yaw = a.yaw, cost = Math.abs(off) * 0.9 + Math.abs(wrap(aim + off - (a.course ?? aim))) * 0.25, first = STEPS + 1;
    for (let i = 1; i <= STEPS; i++) {
      yaw += clamp(wrap(aim + off - yaw), -turn * step, turn * step);
      x += Math.cos(yaw) * speed * step;
      z -= Math.sin(yaw) * speed * step;
      footprint(a, x, z, yaw, mine);
      let clear = margin;
      for (const o of near) {
        const t = i * step, ox = Math.cos(o.yaw) * o.speed * t, oz = -Math.sin(o.yaw) * o.speed * t;
        for (const m of mine) for (const n of o.room || (o.room = footprint(o))) clear = Math.min(clear, Math.hypot(m[0] - n[0] - ox, m[1] - n[1] - oz) - m[2] - n[2]);
      }
      for (const n of poles) for (const m of mine) clear = Math.min(clear, Math.hypot(m[0] - n[0], m[1] - n[1]) - m[2] - n[2]);
      for (const m of mine) clear = Math.min(clear, Math.hypot(m[0] - visitor.x, m[1] - visitor.z) - m[2] - 1.4);
      const nose = mine[mine.length - 1];
      if (wet(nose[0], nose[1])) clear = Math.min(clear, -1);
      if (clear < 0) { cost += (7 * (STEPS + 1 - i)) / STEPS + Math.min(3, -clear); first = Math.min(first, i); }
      else cost += (1 - clear / margin) * 0.8;
    }
    if (!best || cost < best.cost) best = { cost, dir: aim + off, first };
    if (cost < 0.05) break;
  }
  a.course = best.dir;
  return { dir: best.dir, ease: best.first > STEPS ? 1 : best.first <= 1 ? 0 : 0.25 + (0.6 * (best.first - 1)) / STEPS };
}
