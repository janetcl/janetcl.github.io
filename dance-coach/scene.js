// The demo's studio: a dark room, one soft light and one dancer.
// Light comes from the upper left, so every form is darker on its lower right.
import { DEMO, poseAt } from './demo.js';
import { beatAt } from './beats.js';

const rooms = new WeakMap(); // canvas -> { key, room, figure }
const LIGHT = ['196,34,58', '214,72,92']; // verse, chorus
const surface = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });

let man = false;
/** The dancer matches the coach's voice. */
export const setCoach = (male) => { man = Boolean(male); };

export function drawScene(canvas, t, part = 'full') {
  const w = canvas.clientWidth, h = canvas.clientHeight, dpr = Math.min(2.5, window.devicePixelRatio || 1);
  if (!w || !h) return;
  const W = Math.round(w * dpr), H = Math.round(h * dpr);
  const beat = beatAt(DEMO, t), chorus = beat >= DEMO.sections[0].count * 8 ? 1 : 0;
  const key = `${W}x${H}x${chorus}`;
  let r = rooms.get(canvas);
  if (r?.key !== key) {
    canvas.width = W; canvas.height = H;
    r = { key, room: surface(W, H), figure: surface(W, H) };
    paintRoom(r.room.getContext('2d'), w, h, dpr, LIGHT[chorus]);
    rooms.set(canvas, r);
  }
  const c = canvas.getContext('2d');
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.drawImage(r.room, 0, 0);
  c.setTransform(dpr, 0, 0, dpr, 0, 0);

  const floor = h * 0.87, U = h * 0.255, pose = poseAt(t), x = w / 2 + pose[2] * U;
  const f = beat - Math.floor(beat), n = ((Math.floor(beat) % 8) + 8) % 8, glow = beat < 0 ? 0.45 : Math.exp(-3.2 * f);
  // Beams take turns; both hit on counts 1 and 5.
  const both = n % 4 === 0;
  beam(c, w * 0.12, x, floor, w, h, 0.05 + (both || n % 2 ? 0.16 : 0.03) * glow);
  beam(c, w * 0.88, x, floor, w, h, 0.05 + (both || !(n % 2) ? 0.16 : 0.03) * glow);
  const pool = c.createRadialGradient(0, 0, 0, 0, 0, U * 1.9);
  pool.addColorStop(0, `rgba(255,226,220,${0.2 + 0.2 * glow})`); pool.addColorStop(1, 'rgba(255,160,140,0)');
  c.save(); c.translate(x, floor); c.scale(1, 0.2); c.fillStyle = pool; c.beginPath(); c.arc(0, 0, U * 1.9, 0, 7); c.fill(); c.restore();

  const g = r.figure.getContext('2d');
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.setTransform(dpr, 0, 0, dpr, 0, 0);
  dancer(g, w / 2, floor, U, pose, poseAt(t - 0.11), part);
  // Polished floor: the figure again, upside down and fading.
  c.save(); c.globalAlpha = 0.2; c.translate(0, floor * 2 + U * 0.02); c.scale(1, -1); c.drawImage(r.figure, 0, 0, w, h); c.restore();
  c.fillStyle = 'rgba(4,1,2,.6)'; c.beginPath(); c.ellipse(x + U * 0.12, floor + U * 0.02, U * 0.8, U * 0.07, 0, 0, 7); c.fill();
  c.drawImage(r.figure, 0, 0, w, h);
}

/** A seamless backdrop: no walls or props, just a glow behind the dancer that fades into the page. */
function paintRoom(c, w, h, dpr, tint) {
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.fillStyle = '#0c0809'; c.fillRect(0, 0, w, h);
  const glow = c.createRadialGradient(w / 2, h * 0.5, 0, w / 2, h * 0.5, h * 0.72);
  glow.addColorStop(0, `rgba(${tint},.62)`); glow.addColorStop(0.45, `rgba(${tint},.24)`); glow.addColorStop(1, `rgba(${tint},0)`);
  c.fillStyle = glow; c.fillRect(0, 0, w, h);
  const floor = c.createLinearGradient(0, h * 0.74, 0, h);
  floor.addColorStop(0, 'rgba(12,8,9,0)'); floor.addColorStop(0.35, 'rgba(12,8,9,.55)'); floor.addColorStop(1, '#0c0809');
  c.fillStyle = floor; c.fillRect(0, h * 0.74, w, h * 0.26);
}

/** Four nested cones, so the edge of the light falls off instead of stopping. */
function beam(c, from, x, floor, w, h, a) {
  const s = c.createLinearGradient(from, 0, x, floor);
  s.addColorStop(0, `rgba(255,226,205,${a * 0.42})`); s.addColorStop(0.85, 'rgba(255,190,170,.01)'); s.addColorStop(1, 'rgba(255,190,170,0)');
  c.fillStyle = s;
  for (const k of [1, 0.78, 0.56, 0.34]) { c.beginPath(); c.moveTo(from - 9 * k, 0); c.lineTo(from + 9 * k, 0); c.lineTo(x + h * 0.32 * k, floor); c.lineTo(x - h * 0.32 * k, floor); c.fill(); }
}

const SKIN = ['#6b3a2c', '#8f5440', '#b97c62'], TOP = ['#b9b0ae', '#ece6e3', '#ffffff'], PANTS = ['#0a0708', '#191416', '#4a3f43'], SHOE = ['#a49b99', '#ece6e3', '#ffffff'];
const DIM = ['#2c1318', '#3a1a20', '#46222a'];

function dancer(c, cx, floor, U, pose, past, part) {
  const [ra, la, hip, rf, lf, low] = pose;
  const hy = floor - U * (1.24 - low), hx = cx + hip * U * 0.8, nx = hx - hip * U * 0.15, sy = hy - U * 0.86;
  const lit = (p, tones) => (part === 'full' || part === p ? tones : DIM);
  // Round limb: shadow tone, main tone pushed to the light, then a thin lit edge.
  const limb = (pts, w0, w1, [dark, main, edge]) => {
    const pass = (color, k, off) => {
      c.fillStyle = color;
      for (let i = 0; i < pts.length - 1; i++) {
        const [a, b] = [pts[i], pts[i + 1]], n = pts.length - 1, r0 = ((w0 + (w1 - w0) * (i / n)) / 2) * k, r1 = ((w0 + (w1 - w0) * ((i + 1) / n)) / 2) * k;
        const an = Math.atan2(b[1] - a[1], b[0] - a[0]), ox = -off * w0, oy = -off * w0 * 0.6;
        c.beginPath(); c.arc(a[0] + ox, a[1] + oy, r0, an + Math.PI / 2, an - Math.PI / 2); c.arc(b[0] + ox, b[1] + oy, r1, an - Math.PI / 2, an + Math.PI / 2); c.closePath(); c.fill();
      }
    };
    pass(dark, 1, 0); pass(main, 0.8, 0.09); pass(edge, 0.16, 0.27);
  };
  const leg = (sx, fx) => {
    const L = 0.65 * U, ay = floor - U * 0.1, dx = fx - sx, dy = ay - hy, d = Math.min(L * 1.995, Math.hypot(dx, dy)), a = Math.atan2(dy, dx), b = Math.acos(d / 2 / L) * (fx >= sx ? -1 : 1);
    return [[sx, hy], [sx + Math.cos(a + b) * L, hy + Math.sin(a + b) * L], [fx, ay]];
  };
  const R = Math.PI / 180;
  const arm = (side, [u, f]) => {
    const sx = nx + side * U * (man ? 0.3 : 0.25), y = sy + U * 0.07, ex = sx + side * Math.sin(u * R) * U * 0.46, ey = y + Math.cos(u * R) * U * 0.46;
    return [[sx, y], [ex, ey], [ex + side * Math.sin(f * R) * U * 0.44, ey + Math.cos(f * R) * U * 0.44]];
  };
  // A curly puff, tied up high. It trails the hips by a tenth of a second.
  const hyx = nx, head = sy - U * 0.33, lag = (past[2] - hip) * U, squash = Math.max(-0.05, Math.min(0.05, (past[5] - low) * 0.5));
  const hair = lit('none', ['#0d0708', '#241719', '#46312f']);
  if (!man) {
  const px = hyx + lag * 0.3, py = head - U * (0.335 + squash);
  const curls = (color, reach, size, ox, oy, from = 0, to = 14) => {
    c.fillStyle = color;
    for (let i = from; i < to; i++) { const a = (i / 14) * Math.PI * 2, k = 1 + 0.07 * Math.sin(i * 2.4); c.beginPath(); c.arc(px + ox + Math.cos(a) * U * reach * 1.12 * k, py + oy + Math.sin(a) * U * reach * k, U * size, 0, 7); c.fill(); }
  };
  curls(hair[0], 0.17, 0.068, 0, 0);
  c.beginPath(); c.ellipse(px, py, U * 0.2, U * 0.18, 0, 0, 7); c.fill();
  curls(hair[1], 0.125, 0.062, -U * 0.02, -U * 0.02);
  c.beginPath(); c.ellipse(px - U * 0.02, py - U * 0.02, U * 0.14, U * 0.13, 0, 0, 7); c.fill();
  // A few curls catch the light.
  c.strokeStyle = hair[2]; c.lineWidth = U * 0.013; c.lineCap = 'round';
  for (const [x, y, r, a] of [[-0.13, -0.07, 0.04, 3.3], [-0.05, -0.13, 0.042, 3.9], [0.05, -0.1, 0.038, 4.1], [-0.07, -0.02, 0.036, 3.4], [0.03, 0, 0.036, 3.7], [0.12, -0.03, 0.034, 4.2], [-0.15, 0.04, 0.032, 3.1]]) { c.beginPath(); c.arc(px + x * U, py + y * U, r * U, a, a + 1.9); c.stroke(); }
  }

  for (const [side, fx] of [[-1, lf], [1, rf]]) {
    const p = leg(hx + side * U * 0.12, cx + fx * U), a = p[2], tone = lit('feet', PANTS), shoe = lit('feet', SHOE), dir = Math.sign(fx) || side;
    c.fillStyle = shoe[0]; c.beginPath(); c.roundRect(a[0] - U * 0.11 + (dir > 0 ? 0 : -U * 0.09), floor - U * 0.055, U * 0.31, U * 0.055, U * 0.02); c.fill();
    c.fillStyle = shoe[1]; c.beginPath(); c.ellipse(a[0] + dir * U * 0.045, floor - U * 0.055, U * 0.15, U * 0.095, 0, Math.PI, 0); c.fill();
    limb(p, U * 0.27, U * 0.19, tone);
  }
  // Torso: shoulders to waist, midriff, then waistband.
  const skin = lit('none', SKIN), top = lit('none', TOP), wy = hy - U * (man ? 0.06 : 0.27), sw = man ? 0.33 : 0.27, ww = man ? 0.225 : 0.19;
  limb([[(nx + hx) / 2, wy - U * 0.1], [hx, hy - U * 0.2]], U * 0.31, U * 0.33, skin);
  const body = (color, k, ox) => { c.fillStyle = color; c.beginPath(); c.moveTo(nx - U * sw * k + ox, sy + U * 0.03); c.quadraticCurveTo(nx + ox, sy - U * 0.07, nx + U * sw * k + ox, sy + U * 0.03); c.quadraticCurveTo(nx + U * sw * k + ox, sy + U * 0.3, (nx + hx) / 2 + U * ww * k + ox, wy); c.quadraticCurveTo((nx + hx) / 2 + ox, wy + U * 0.05, (nx + hx) / 2 - U * ww * k + ox, wy); c.quadraticCurveTo(nx - U * sw * k + ox, sy + U * 0.3, nx - U * sw * k + ox, sy + U * 0.03); c.fill(); };
  const shirt = () => { body(top[0], 1, 0); body(top[1], 0.84, -U * 0.035); };
  if (!man) shirt();
  const [pd, pm, pe] = lit('feet', PANTS);
  const hips = (color, k, ox) => { c.fillStyle = color; c.beginPath(); c.moveTo(hx - U * 0.175 * k + ox, hy - U * 0.17); c.lineTo(hx + U * 0.175 * k + ox, hy - U * 0.17); c.quadraticCurveTo(hx + U * 0.29 * k + ox, hy - U * 0.02, hx + U * 0.2 * k + ox, hy + U * 0.08); c.quadraticCurveTo(hx + ox, hy + U * 0.17, hx - U * 0.2 * k + ox, hy + U * 0.08); c.quadraticCurveTo(hx - U * 0.29 * k + ox, hy - U * 0.02, hx - U * 0.175 * k + ox, hy - U * 0.17); c.fill(); };
  hips(pd, 1, 0); hips(pm, 0.84, -U * 0.025);
  c.fillStyle = pe; c.beginPath(); c.roundRect(hx - U * 0.18, hy - U * 0.195, U * 0.36, U * 0.055, U * 0.02); c.fill();
  if (man) shirt(); // worn over the waistband

  limb([[nx, sy + U * 0.02], [nx, sy - U * 0.13]], U * (man ? 0.19 : 0.15), U * (man ? 0.18 : 0.14), skin);
  const oval = (color, x, y, rx, ry) => { c.fillStyle = color; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); };
  oval(skin[0], nx, head, U * 0.175, U * 0.215); oval(skin[1], nx - U * 0.018, head - U * 0.005, U * 0.152, U * 0.198);
  // Hair swept up off the face to the tie, with ears showing.
  oval(skin[0], nx - U * 0.17, head + U * 0.03, U * 0.026, U * 0.045); oval(skin[0], nx + U * 0.17, head + U * 0.03, U * 0.026, U * 0.045);
  if (man) {
    // Short curls on top, faded at the sides.
    c.fillStyle = hair[0]; c.beginPath(); c.ellipse(nx, head - U * 0.04, U * 0.18, U * 0.19, 0, Math.PI, 0); c.quadraticCurveTo(nx + U * 0.155, head - U * 0.1, nx + U * 0.12, head - U * 0.125); c.lineTo(nx - U * 0.13, head - U * 0.125); c.quadraticCurveTo(nx - U * 0.16, head - U * 0.1, nx - U * 0.18, head - U * 0.04); c.fill();
    c.fillStyle = hair[1]; for (let k = 0; k < 9; k++) { const a = Math.PI * (1.12 + 0.095 * k); c.beginPath(); c.arc(nx + Math.cos(a) * U * 0.135, head - U * 0.105 + Math.sin(a) * U * 0.115, U * 0.052, 0, 7); c.fill(); }
    c.beginPath(); c.ellipse(nx, head - U * 0.155, U * 0.13, U * 0.075, 0, 0, 7); c.fill();
    c.strokeStyle = hair[2]; c.lineWidth = U * 0.012; for (const [x, y] of [[-0.09, -0.17], [-0.03, -0.205], [0.035, -0.18], [0.09, -0.2]]) { c.beginPath(); c.arc(nx + x * U, head + y * U, U * 0.03, 3.5, 5.3); c.stroke(); }
  } else {
  c.fillStyle = hair[1]; c.beginPath(); c.moveTo(nx - U * 0.176, head - U * 0.0); c.bezierCurveTo(nx - U * 0.19, head - U * 0.17, nx - U * 0.1, head - U * 0.235, nx, head - U * 0.235); c.bezierCurveTo(nx + U * 0.1, head - U * 0.235, nx + U * 0.19, head - U * 0.17, nx + U * 0.176, head); c.bezierCurveTo(nx + U * 0.15, head - U * 0.1, nx + U * 0.08, head - U * 0.135, nx, head - U * 0.135); c.bezierCurveTo(nx - U * 0.08, head - U * 0.135, nx - U * 0.15, head - U * 0.1, nx - U * 0.176, head); c.fill();
  c.strokeStyle = TOP[1]; if (part !== 'full') c.strokeStyle = DIM[2];
  c.lineWidth = U * 0.032; c.beginPath(); c.moveTo(nx - U * 0.085, head - U * 0.212); c.quadraticCurveTo(nx, head - U * 0.238, nx + U * 0.085, head - U * 0.212); c.stroke();
  }
  for (const [s, a] of [[-1, la], [1, ra]]) {
    const p = arm(s, a), sk = lit('arms', SKIN), sl = lit('arms', TOP);
    limb(p, U * (man ? 0.17 : 0.145), U * (man ? 0.11 : 0.095), sk);
    limb([p[0], [p[0][0] + (p[1][0] - p[0][0]) * 0.5, p[0][1] + (p[1][1] - p[0][1]) * 0.5]], U * (man ? 0.22 : 0.19), U * (man ? 0.21 : 0.18), sl);
    const an = Math.atan2(p[2][1] - p[1][1], p[2][0] - p[1][0]);
    limb([p[2], [p[2][0] + Math.cos(an) * U * 0.08, p[2][1] + Math.sin(an) * U * 0.08]], U * 0.125, U * 0.095, sk);
  }
}
