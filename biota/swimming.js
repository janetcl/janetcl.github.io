// How the animals move. Each one pushes forward along its own heading and can only turn so
// fast. It looks ahead, steers around bodies and coral, and a last pass keeps bodies apart.
import * as THREE from "./three.js";

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const LOOK_AHEAD = 2.6; // seconds
const ROOM = 1.18; // bodies keep slightly more space than they fill

// A body is a flat capsule along the heading: half length, half width and half height, with
// its middle set `mid` ahead of the pivot (a ray's tail puts it behind). Fin tips are left out.
export function measureBody(actor) {
  const { wrapper, length } = actor;
  const toLocal = new THREE.Matrix4(), m = new THREE.Matrix4(), v = new THREE.Vector3();
  const side = [], tall = [];
  let front = -Infinity, back = Infinity;
  wrapper.updateMatrixWorld(true);
  toLocal.copy(wrapper.matrixWorld).invert();
  wrapper.traverse((o) => {
    const at = o.isMesh && !o.userData.actor && o.geometry.attributes.position;
    if (!at) return;
    m.multiplyMatrices(toLocal, o.matrixWorld);
    const step = Math.max(1, Math.floor(at.count / 400));
    for (let i = 0; i < at.count; i += step) {
      if (o.isSkinnedMesh) o.getVertexPosition(i, v);
      else v.fromBufferAttribute(at, i);
      v.applyMatrix4(m);
      front = Math.max(front, v.x);
      back = Math.min(back, v.x);
      side.push(Math.abs(v.z));
      tall.push(Math.abs(v.y));
    }
  });
  if (!side.length) return defaultBody(length);
  const most = (list) => list.sort((a, b) => a - b)[Math.floor(list.length * 0.92)];
  const half = (front - back) / 2, wide = clamp(most(side), length * 0.05, half * 0.6);
  return { mid: (front + back) / 2, reach: half - wide, wide, tall: Math.max(most(tall), length * 0.06) };
}

export const defaultBody = (length) => ({ mid: 0, reach: length * 0.4, wide: length * 0.1, tall: length * 0.2 });

// Places in a school, spread like seeds on a sunflower so no two coincide.
export function schoolSlot(i, length) {
  const r = 0.74 * length * Math.sqrt(i), a = i * 2.39996;
  return new THREE.Vector3(Math.cos(a) * r, 0.42 * length * Math.sin(i * 1.9), Math.sin(a) * r);
}

// Offset between the nearest points of two bodies, as { x, y, z } from b to a, with
// k < 1 when they overlap. `ax`.. are the positions to test.
const near = { x: 0, y: 0, z: 0, k: 9 };
function bodyGap(a, ax, ay, az, b, bx, by, bz) {
  const A = a.body, B = b.body;
  const uc = Math.cos(a.yaw), us = -Math.sin(a.yaw), vc = Math.cos(b.yaw), vs = -Math.sin(b.yaw);
  const rx = ax + uc * A.mid - bx - vc * B.mid, rz = az + us * A.mid - bz - vs * B.mid;
  const dot = uc * vc + us * vs, u = uc * rx + us * rz, v = vc * rx + vs * rz;
  const den = 1 - dot * dot;
  let s = den > 1e-4 ? clamp((dot * v - u) / den, -A.reach, A.reach) : clamp(-u, -A.reach, A.reach);
  const t = clamp(dot * s + v, -B.reach, B.reach);
  s = clamp(dot * t - u, -A.reach, A.reach);
  near.x = rx + uc * s - vc * t;
  near.y = ay - by;
  near.z = rz + us * s - vs * t;
  near.k = Math.hypot(Math.hypot(near.x, near.z) / ((A.wide + B.wide) * ROOM), near.y / ((A.tall + B.tall) * ROOM));
  return near;
}

const want = new THREE.Vector3(), probe = new THREE.Vector3(), onBox = new THREE.Vector3();

// Turn a goal direction into this frame's heading, climb and speed.
// goal: where to go (not normalised). cruise: wanted speed.
export function steer(a, goal, cruise, dt, { actors, obstacles, diver, limit }) {
  const p = a.wrapper.position, size = a.length;
  const fx = Math.cos(a.yaw), fz = -Math.sin(a.yaw);
  want.copy(goal);
  if (want.lengthSq() > 1e-6) want.normalize();
  else want.set(fx, 0, fz);
  let danger = 0;

  // Other animals: where will both be at their closest, and is that too close?
  for (const b of actors) {
    if (b === a) continue;
    const bp = b.wrapper.position;
    const dx = p.x - bp.x, dy = p.y - bp.y, dz = p.z - bp.z;
    const reach = a.body.reach + b.body.reach + a.body.wide + b.body.wide;
    if (dx * dx + dy * dy + dz * dz > (reach + 2.6) ** 2) continue;
    const vx = a.vel.x - b.vel.x, vy = a.vel.y - b.vel.y, vz = a.vel.z - b.vel.z;
    const vv = vx * vx + vy * vy + vz * vz;
    const soonest = vv > 1e-5 ? clamp(-(dx * vx + dy * vy + dz * vz) / vv, 0, LOOK_AHEAD) : 0;
    let worst = 0, wx = 0, wy = 0, wz = 0;
    for (const t of [0, soonest * 0.5, soonest]) {
      const g = bodyGap(a, p.x + a.vel.x * t, p.y + a.vel.y * t, p.z + a.vel.z * t,
        b, bp.x + b.vel.x * t, bp.y + b.vel.y * t, bp.z + b.vel.z * t);
      const press = clamp(2.3 - g.k, 0, 1.5) / 1.5 * (1 - 0.6 * t / LOOK_AHEAD);
      if (press > worst) { worst = press; wx = g.x; wy = g.y; wz = g.z; }
    }
    if (!worst) continue;
    // Small animals give way to large ones; matched ones share the work.
    const yields = clamp(b.length / size, 0.35, 1.6);
    const flat = Math.hypot(wx, wz);
    if (flat < 0.03) { wx = -fz; wz = fx; } else { wx /= flat; wz /= flat; }
    const force = worst * worst * 2.6 * yields;
    want.x += wx * force;
    want.z += wz * force;
    want.y += (wy >= 0 ? 1 : -1) * force * 0.35;
    danger = Math.max(danger, worst * (dx * fx + dz * fz < 0 ? 1 : 0));
  }

  // Coral and rock: test points along the path and bend towards the open side.
  for (const obs of obstacles) {
    if ((obs.perch && a.isBottom) || obs.box.distanceToPoint(p) > a.body.reach + a.body.wide + 1.9 + size * 0.12) continue;
    let worst = 0;
    for (const t of [0.5, 1, 1.8]) {
      probe.set(p.x + fx * (a.body.reach + t * 0.75), p.y + a.vel.y * t, p.z + fz * (a.body.reach + t * 0.75));
      obs.box.clampPoint(probe, onBox);
      const room = a.body.wide + 0.28 + size * 0.12;
      worst = Math.max(worst, (1 - onBox.distanceTo(probe) / room) * (1.15 - t * 0.3));
    }
    if (worst <= 0) continue;
    const cx = obs.x - p.x, cz = obs.z - p.z;
    const side = fx * cz - fz * cx > 0 ? 1 : -1; // which side the obstacle is on
    want.x += (fz * side) * worst * 3;
    want.z += (-fx * side) * worst * 3;
    if (!a.isBottom && !a.sandFeeder) want.y += p.y > obs.box.min.y + 0.35 * (obs.box.max.y - obs.box.min.y) ? worst * 1.6 : worst * 0.5;
    danger = Math.max(danger, worst * 0.8);
  }

  // Ease back from the edge of the reef and give the diver room.
  const r = Math.hypot(p.x, p.z);
  if (r > limit - 1.6) {
    const pull = (r - limit + 1.6) * 1.1;
    want.x -= (p.x / r) * pull;
    want.z -= (p.z / r) * pull;
  }
  const ex = p.x + fx * a.body.reach - diver.x, ey = p.y - diver.y, ez = p.z + fz * a.body.reach - diver.z;
  const near = Math.hypot(ex, ey, ez), space = 0.45 + size * 0.75;
  if (near < space && near > 0.01) {
    const push = ((space - near) / space) * 3;
    want.x += (ex / near) * push;
    want.z += (ez / near) * push;
  }

  // Turning circle: wide for big animals, tighter when something is in the way.
  const agile = a.isBottom ? 0.45 : clamp(1.05 / Math.sqrt(size), 0.42, 1.5);
  const most = agile * (1 + 0.7 * clamp(danger, 0, 1));
  const flat = Math.hypot(want.x, want.z);
  const off = flat > 0.05 ? wrap(Math.atan2(-want.z, want.x) - a.yaw) : 0;
  a.turnRate += (clamp(off * 1.7, -most, most) - a.turnRate) * (1 - Math.exp(-dt * 5));
  a.yaw += a.turnRate * dt;

  const steep = a.sandFeeder ? 0.5 : 0.42;
  const climb = clamp(Math.atan2(want.y, Math.max(flat, 0.35)), -steep, steep);
  a.climb += (climb - a.climb) * (1 - Math.exp(-dt * 2.2));

  // Slow into tight turns and behind traffic; a body has to keep moving to steer.
  const pace = cruise * (1 - 0.3 * clamp(Math.abs(off) / 2, 0, 1)) * (1 - 0.35 * clamp(danger, 0, 1));
  a.pace += (pace - a.pace) * (1 - Math.exp(-dt * 1.8));
  const level = Math.cos(a.climb) * a.pace;
  a.vel.set(Math.cos(a.yaw) * level, Math.sin(a.climb) * a.pace, -Math.sin(a.yaw) * level);
  p.addScaledVector(a.vel, dt);
}

// Whatever steering missed: move overlapping bodies apart by the shortest way, and out of coral.
export function keepApart(actors, obstacles, dt, time) {
  for (const a of actors) a.nudge.set(0, 0, 0);
  for (let round = 0; round < 3; round++) {
    for (let i = 0; i < actors.length; i++) for (let j = i + 1; j < actors.length; j++) {
      const a = actors[i], b = actors[j], p = a.wrapper.position, q = b.wrapper.position;
      const reach = a.body.reach + b.body.reach + (a.body.wide + b.body.wide) * ROOM + Math.abs(a.body.mid) + Math.abs(b.body.mid);
      if (Math.abs(p.x - q.x) > reach || Math.abs(p.z - q.z) > reach) continue;
      const g = bodyGap(a, p.x, p.y, p.z, b, q.x, q.y, q.z);
      if (g.k >= 1) continue;
      const W = (a.body.wide + b.body.wide) * ROOM, H = (a.body.tall + b.body.tall) * ROOM;
      let x = g.x / (W * W), y = g.y / (H * H), z = g.z / (W * W);
      if (Math.abs(x) + Math.abs(z) < 1e-5) y = (g.y >= 0 ? 1 : -1) / H;
      else { const k = Math.max(g.k, 1e-3); x /= k; y /= k; z /= k; }
      const scale = (1 - g.k) / (x * x + y * y + z * z);
      // The lighter animal moves more. A walking octopus holds its ground.
      const wa = a.sp.archetype === "octopus" ? 0 : 1 / a.length ** 2, wb = b.sp.archetype === "octopus" ? 0 : 1 / b.length ** 2;
      if (!(wa + wb)) continue;
      move(a, x, y, z, (scale * wa) / (wa + wb), dt, time);
      move(b, x, y, z, (-scale * wb) / (wa + wb), dt, time);
    }
    for (const a of actors) {
      if (a.sp.archetype === "octopus") continue;
      const p = a.wrapper.position, room = a.body.wide + 0.08;
      for (const obs of obstacles) {
        if ((obs.perch && a.isBottom) || obs.box.distanceToPoint(p) > Math.abs(a.body.mid) + a.body.reach + room) continue;
        for (let k = -1; k <= 1; k++) {
          const along = a.body.mid + a.body.reach * k;
          probe.set(p.x + Math.cos(a.yaw) * along, p.y, p.z - Math.sin(a.yaw) * along);
          obs.box.clampPoint(probe, onBox);
          const d = onBox.distanceTo(probe);
          if (d >= room) continue;
          if (d > 1e-4) move(a, (probe.x - onBox.x) / d, (probe.y - onBox.y) / d, (probe.z - onBox.z) / d, room - d, dt, time);
          else {
            // Inside: leave by the nearest face, sides or top.
            const { min, max } = obs.box;
            const outs = [[probe.x - min.x, -1, 0, 0], [max.x - probe.x, 1, 0, 0], [probe.z - min.z, 0, 0, -1], [max.z - probe.z, 0, 0, 1], [max.y - probe.y, 0, 1, 0]];
            const [depth, x, y, z] = outs.reduce((m, o) => (o[0] < m[0] ? o : m));
            move(a, x, y, z, depth + room, dt, time);
          }
        }
      }
    }
  }
}

// Corrections glide rather than jump, except while a dive is still being set out.
function move(a, x, y, z, by, dt, time) {
  const most = time - a.bornAt < 1.5 ? Infinity : 0.9 * dt, p = a.wrapper.position;
  p.sub(a.nudge);
  a.nudge.x += x * by; a.nudge.y += y * by; a.nudge.z += z * by;
  a.nudge.clampLength(0, most);
  p.add(a.nudge);
}
