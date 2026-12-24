// Demo routine. Poses are given per count and seen as in a mirror: the coach's
// "right" is the right side of the screen. Units: 1 = torso length.
import { parseOutline } from './routine.js';

const outline = `# Verse
Step touch: Step right, touch. Step left, touch. Arms swing low, away from the step.
Reach and pull: Right hand reaches up on one, pull it down on two. Left hand on three, down on four. Then repeat.
Side lunge: Lunge right with both arms out wide on one, back to centre on three. Then lunge left on five, centre on seven.
Hands up, hands down: Both hands up on one, hold two. Down on three, hold four. Up, down, up, down to finish.

# Chorus
Punch it out: Right arm punches across on one, left on two. Double time feeling: right, left, all the way to eight.
Big wave: Arms float from the left side, over the top, to the right for four. Then bring them back for four.
Bounce and point: Bounce low for two, then point high right on three and four. Bounce again, point high left on seven.
Finish: Step wide right, step wide left, arms cross on five, open on six, and hit the final pose on seven.`;

export const DEMO = { source: { type: 'demo' }, title: 'Demo routine', bpm: 104, firstBeat: 60 / 104 * 8, ...parseOutline(outline) };

// Arm = [upper angle, forearm angle] in degrees: 0 down, 90 out to that side, 180 up.
// Pose: r arm, l arm, hip x, right foot x, left foot x, crouch
const IDLE = [[18, 40], [18, 40], 0, 0.32, -0.32, 0.06];
const pose = (r, l, hip = 0, rf = 0.32, lf = -0.32, low = 0.06) => [r, l, hip, rf, lf, low];
const UP = [165, 178], DOWN = [15, 10], OUT = [90, 90], IN = [40, 130];
const MOVES = [
  [pose([25, 20], [60, 40], 0.3, 0.7, -0.2), pose([25, 20], [40, 30], 0.42, 0.62, 0.3, 0.14), pose([60, 40], [25, 20], -0.3, 0.2, -0.7), pose([40, 30], [25, 20], -0.42, -0.3, -0.62, 0.14)],
  [pose(UP, DOWN, 0.12), pose(IN, DOWN, 0, 0.32, -0.32, 0.16), pose(DOWN, UP, -0.12), pose(DOWN, IN, 0, 0.32, -0.32, 0.16)],
  [pose(OUT, OUT, 0.35, 0.95, -0.4, 0.26), pose(OUT, OUT, 0.4, 0.95, -0.4, 0.32), IDLE, IDLE, pose(OUT, OUT, -0.35, 0.4, -0.95, 0.26), pose(OUT, OUT, -0.4, 0.4, -0.95, 0.32), IDLE, IDLE],
  [pose(UP, UP, 0), pose(UP, UP, 0), pose(DOWN, DOWN, 0, 0.32, -0.32, 0.22), pose(DOWN, DOWN, 0, 0.32, -0.32, 0.22), pose(UP, UP), pose(DOWN, DOWN, 0, 0.32, -0.32, 0.22), pose(UP, UP), pose(DOWN, DOWN, 0, 0.32, -0.32, 0.22)],
  [pose([80, -90], IN, -0.1, 0.42, -0.42, 0.16), pose(IN, [80, -90], 0.1, 0.42, -0.42, 0.16)],
  [pose([-60, -70], [95, 95], -0.25, 0.42, -0.42, 0.1), pose([-150, -160], [140, 140], -0.1, 0.42, -0.42), pose([140, 140], [-150, -160], 0.1, 0.42, -0.42), pose([95, 95], [-60, -70], 0.25, 0.42, -0.42, 0.1), pose([95, 95], [-60, -70], 0.25, 0.42, -0.42, 0.1), pose([140, 140], [-150, -160], 0.1, 0.42, -0.42), pose([-150, -160], [140, 140], -0.1, 0.42, -0.42), pose([-60, -70], [95, 95], -0.25, 0.42, -0.42, 0.1)],
  [pose(IN, IN, 0, 0.42, -0.42, 0.3), pose(IN, IN, 0, 0.42, -0.42, 0.18), pose([140, 142], [30, 100], 0.22, 0.6, -0.35), pose([140, 142], [30, 100], 0.22, 0.6, -0.35), pose(IN, IN, 0, 0.42, -0.42, 0.3), pose(IN, IN, 0, 0.42, -0.42, 0.18), pose([30, 100], [140, 142], -0.22, 0.35, -0.6), pose([30, 100], [140, 142], -0.22, 0.35, -0.6)],
  [pose(DOWN, DOWN, 0.2, 0.85, -0.3, 0.1), pose(DOWN, DOWN, 0.2, 0.85, -0.3, 0.1), pose(DOWN, DOWN, 0, 0.75, -0.75, 0.2), pose(DOWN, DOWN, 0, 0.75, -0.75, 0.2), pose([25, -95], [25, -95], 0, 0.75, -0.75, 0.22), pose(OUT, OUT, 0, 0.75, -0.75, 0.2), pose([140, 142], [40, 130], 0.3, 0.95, -0.4, 0.24), pose([140, 142], [40, 130], 0.3, 0.95, -0.4, 0.24)],
];

const at = (b) => { if (b < 0 || b >= MOVES.length * 8) return IDLE; const m = MOVES[Math.floor(b / 8)]; return m[(b % 8) % m.length]; };
const mix = (a, b, k) => (Array.isArray(a) ? a.map((x, i) => mix(x, b[i], k)) : a + (b - a) * k);

export function poseAt(t) {
  const beat = ((t - DEMO.firstBeat) * DEMO.bpm) / 60, b = Math.floor(beat), f = beat - b;
  // Hold the shape on the count, travel late, land exactly on the next one.
  const k = f < 0.45 ? 0 : (f - 0.45) / 0.55, e = k * k * (3 - 2 * k);
  const p = mix(at(b), at(b + 1), e);
  p[5] += 0.05 * Math.sin(Math.PI * f); // small groove between counts
  return p;
}

export function drawDancer(canvas, t, part = 'full') {
  const w = canvas.clientWidth, h = canvas.clientHeight, dpr = Math.min(3, window.devicePixelRatio || 1);
  if (!w || !h) return;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
  const c = canvas.getContext('2d');
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  const U = h * 0.27, floor = h * 0.9, cx = w / 2;
  c.fillStyle = '#d9142b'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#ee3346'; c.beginPath(); c.ellipse(cx, floor, Math.min(w * 0.46, h * 0.95), h * 0.42, 0, Math.PI, 0); c.fill();
  c.fillStyle = '#a70a20'; c.fillRect(0, floor - h * 0.02, w, h);
  const [ra, la, hip, rf, lf, low] = poseAt(t);
  c.fillStyle = '#7d0517'; c.beginPath(); c.ellipse(cx + hip * U, floor + h * 0.025, U * 0.95, h * 0.022, 0, 0, 7); c.fill();
  const hy = floor - U * (1.22 - low), hx = cx + hip * U * 0.8, nx = hx - hip * U * 0.15, sy = hy - U * 0.9;
  const leg = (sx, fx) => {
    const L = 0.64 * U, dx = fx - sx, dy = floor - U * 0.05 - hy, d = Math.min(L * 1.995, Math.hypot(dx, dy)), a = Math.atan2(dy, dx);
    const bend = Math.acos(d / 2 / L) * (fx >= sx ? -1 : 1);
    return [[sx, hy], [sx + Math.cos(a + bend) * L, hy + Math.sin(a + bend) * L], [fx, floor - U * 0.05]];
  };
  const arm = (side, [u, f]) => {
    const sx = nx + side * U * 0.27, r = Math.PI / 180, ex = sx + side * Math.sin(u * r) * U * 0.5, ey = sy + U * 0.06 + Math.cos(u * r) * U * 0.5;
    return [[sx, sy + U * 0.06], [ex, ey], [ex + side * Math.sin(f * r) * U * 0.48, ey + Math.cos(f * r) * U * 0.48]];
  };
  const limb = (pts, width, color) => { c.strokeStyle = color; c.lineWidth = width; c.lineCap = c.lineJoin = 'round'; c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))); c.stroke(); };
  // Flat colour, not transparency: overlapping limbs would show their joins.
  let lit = true;
  const alpha = (on) => { lit = on; }, ink = (color) => (lit ? color : '#b5172c');
  alpha(part !== 'arms');
  for (const [sx, fx] of [[-0.13, lf], [0.13, rf]]) {
    const p = leg(hx + sx * U, cx + fx * U);
    limb(p, U * 0.2, ink('#3a0620'));
    limb([[p[2][0] - U * 0.04, p[2][1]], [p[2][0] + Math.sign(fx) * U * 0.14, p[2][1]]], U * 0.13, ink('#fff'));
  }
  alpha(part === 'full');
  limb([[nx - U * 0.17, sy + U * 0.12], [nx + U * 0.17, sy + U * 0.12], [hx + U * 0.1, hy], [hx - U * 0.1, hy], [nx - U * 0.17, sy + U * 0.12]], U * 0.22, ink('#ffb8d2'));
  c.fillStyle = ink('#ffb8d2'); c.fillRect(Math.min(nx, hx) - U * 0.14, sy + U * 0.1, U * 0.28, hy - sy - U * 0.1);
  alpha(part !== 'feet');
  for (const [s, a] of [[-1, la], [1, ra]]) { const p = arm(s, a); limb(p, U * 0.155, ink('#ffb8d2')); limb([p[1], p[2]], U * 0.125, ink('#8a4a34')); c.fillStyle = ink('#8a4a34'); c.beginPath(); c.arc(...p[2], U * 0.095, 0, 7); c.fill(); }
  alpha(part === 'full');
  limb([[nx, sy], [nx, sy - U * 0.12]], U * 0.15, ink('#8a4a34'));
  c.fillStyle = ink('#8a4a34'); c.beginPath(); c.arc(nx, sy - U * 0.3, U * 0.2, 0, 7); c.fill();
  c.fillStyle = ink('#2a0515'); c.beginPath(); c.arc(nx, sy - U * 0.34, U * 0.215, Math.PI * 0.98, Math.PI * 2.02); c.fill();
  c.beginPath(); c.arc(nx, sy - U * 0.58, U * 0.1, 0, 7); c.fill();
}
