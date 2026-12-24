// The demo's studio: a lit room, a sprung floor and one dancer.
// Light comes from the upper left, so every form is darker on its lower right.
import { DEMO, poseAt } from './demo.js';
import { beatAt } from './beats.js';

const rooms = new WeakMap(); // canvas -> { key, room, figure }
const LIGHT = [['#ff5a4d', '#e2142f'], ['#ff8a5c', '#f0286a']]; // verse, chorus
const surface = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });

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
  beam(c, w * 0.12, x, floor, w, h, 0.16 + (both || n % 2 ? 0.3 : 0.06) * glow);
  beam(c, w * 0.88, x, floor, w, h, 0.16 + (both || !(n % 2) ? 0.3 : 0.06) * glow);
  const pool = c.createRadialGradient(0, 0, 0, 0, 0, U * 1.9);
  pool.addColorStop(0, `rgba(255,214,190,${0.42 + 0.3 * glow})`); pool.addColorStop(1, 'rgba(255,160,140,0)');
  c.save(); c.translate(x, floor); c.scale(1, 0.2); c.fillStyle = pool; c.beginPath(); c.arc(0, 0, U * 1.9, 0, 7); c.fill(); c.restore();

  const g = r.figure.getContext('2d');
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.setTransform(dpr, 0, 0, dpr, 0, 0);
  dancer(g, w / 2, floor, U, pose, poseAt(t - 0.11), part);
  // Polished floor: the figure again, upside down and fading.
  c.save(); c.globalAlpha = 0.2; c.translate(0, floor * 2 + U * 0.02); c.scale(1, -1); c.drawImage(r.figure, 0, 0, w, h); c.restore();
  c.fillStyle = 'rgba(40,2,14,.5)'; c.beginPath(); c.ellipse(x + U * 0.12, floor + U * 0.02, U * 0.8, U * 0.07, 0, 0, 7); c.fill();
  c.drawImage(r.figure, 0, 0, w, h);
}

function paintRoom(c, w, h, dpr, [hot, base]) {
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  const back = h * 0.7, mid = w / 2;
  const wall = c.createRadialGradient(mid, h * 0.42, h * 0.05, mid, h * 0.45, Math.max(w * 0.62, h * 0.75));
  wall.addColorStop(0, hot); wall.addColorStop(0.5, base); wall.addColorStop(1, '#5d0720');
  c.fillStyle = wall; c.fillRect(0, 0, w, back);
  // Mirror panels: pale diagonal sheens between dark seams.
  const pw = Math.max(84, w / Math.round(w / 130));
  for (let x = mid % pw - pw; x < w; x += pw) {
    const s = c.createLinearGradient(x, h * 0.1, x + pw, back);
    s.addColorStop(0.18, 'rgba(255,225,215,0)'); s.addColorStop(0.36, 'rgba(255,225,215,.13)'); s.addColorStop(0.4, 'rgba(255,225,215,.03)'); s.addColorStop(0.55, 'rgba(255,225,215,.08)'); s.addColorStop(0.58, 'rgba(255,225,215,0)');
    c.fillStyle = s; c.fillRect(x + 1, h * 0.1, pw - 2, back - h * 0.1);
    c.fillStyle = 'rgba(60,2,20,.35)'; c.fillRect(x, h * 0.1, 1.5, back - h * 0.1);
  }
  const top = c.createLinearGradient(0, 0, 0, h * 0.2);
  top.addColorStop(0, '#3a0619'); top.addColorStop(1, 'rgba(58,6,25,0)');
  c.fillStyle = top; c.fillRect(0, 0, w, h * 0.2);
  // Barre
  c.fillStyle = 'rgba(50,2,16,.4)'; c.fillRect(0, h * 0.535 + 5, w, 4);
  const bar = c.createLinearGradient(0, h * 0.53, 0, h * 0.53 + 6);
  bar.addColorStop(0, '#ffd2b0'); bar.addColorStop(1, '#a2432f');
  c.fillStyle = bar; c.fillRect(0, h * 0.53, w, 5);
  // Floor boards running to one vanishing point
  const fl = c.createLinearGradient(0, back, 0, h);
  fl.addColorStop(0, '#7a0f26'); fl.addColorStop(0.35, '#9c1a2c'); fl.addColorStop(1, '#4a0719');
  c.fillStyle = fl; c.fillRect(0, back, w, h - back);
  c.save(); c.beginPath(); c.rect(0, back, w, h - back); c.clip();
  const vy = h * 0.3;
  for (let i = -26; i <= 26; i++) {
    const at = (y) => mid + i * 34 * ((y - vy) / (h - vy)) * (h / 300);
    c.strokeStyle = i % 2 ? 'rgba(48,2,15,.4)' : 'rgba(255,190,160,.12)'; c.lineWidth = 1.2;
    c.beginPath(); c.moveTo(at(back), back); c.lineTo(at(h), h); c.stroke();
  }
  c.restore();
  c.fillStyle = '#4a0719'; c.fillRect(0, back - 5, w, 6);
}

/** Four nested cones, so the edge of the light falls off instead of stopping. */
function beam(c, from, x, floor, w, h, a) {
  const s = c.createLinearGradient(from, 0, x, floor);
  s.addColorStop(0, `rgba(255,226,205,${a * 0.42})`); s.addColorStop(0.85, 'rgba(255,190,170,.01)'); s.addColorStop(1, 'rgba(255,190,170,0)');
  c.fillStyle = s;
  for (const k of [1, 0.78, 0.56, 0.34]) { c.beginPath(); c.moveTo(from - 9 * k, 0); c.lineTo(from + 9 * k, 0); c.lineTo(x + h * 0.32 * k, floor); c.lineTo(x - h * 0.32 * k, floor); c.fill(); }
}

const SKIN = ['#6d3325', '#9a563c', '#c98360'], TOP = ['#d4588a', '#ffb3cf', '#ffe3ee'], PANTS = ['#1c0310', '#3d0b27', '#6b2146'], SHOE = ['#c9a9a6', '#fff6f0', '#ffffff'];
const DIM = ['#6a0a20', '#7d0f28', '#8d1932'];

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
    const sx = nx + side * U * 0.25, y = sy + U * 0.07, ex = sx + side * Math.sin(u * R) * U * 0.46, ey = y + Math.cos(u * R) * U * 0.46;
    return [[sx, y], [ex, ey], [ex + side * Math.sin(f * R) * U * 0.44, ey + Math.cos(f * R) * U * 0.44]];
  };
  // Ponytail trails the hips by a tenth of a second.
  const hyx = nx, head = sy - U * 0.33, lag = (past[2] - hip) * U * 1.3, hair = lit('none', ['#14020b', '#2b0a1a', '#54203a']);
  const tail = [...Array(9).keys()].map((i) => { const k = i / 8, q = 1 - k; return [q * q * (hyx + U * 0.06) + 2 * q * k * (hyx + U * 0.4 + lag * 0.4) + k * k * (hyx + U * 0.27 + lag * 1.2), q * q * (head - U * 0.2) + 2 * q * k * (head - U * 0.3) + k * k * (head + U * 0.2 - Math.abs(lag) * 0.4)]; });
  limb(tail, U * 0.15, U * 0.05, [hair[0], hair[1], hair[1]]);

  for (const [side, fx] of [[-1, lf], [1, rf]]) {
    const p = leg(hx + side * U * 0.12, cx + fx * U), a = p[2], tone = lit('feet', PANTS), shoe = lit('feet', SHOE), dir = Math.sign(fx) || side;
    c.fillStyle = shoe[0]; c.beginPath(); c.roundRect(a[0] - U * 0.11 + (dir > 0 ? 0 : -U * 0.09), floor - U * 0.055, U * 0.31, U * 0.055, U * 0.02); c.fill();
    c.fillStyle = shoe[1]; c.beginPath(); c.ellipse(a[0] + dir * U * 0.045, floor - U * 0.055, U * 0.15, U * 0.095, 0, Math.PI, 0); c.fill();
    limb(p, U * 0.27, U * 0.19, tone);
  }
  // Torso: shoulders to waist, midriff, then waistband.
  const skin = lit('none', SKIN), top = lit('none', TOP), wy = hy - U * 0.27;
  limb([[(nx + hx) / 2, wy - U * 0.1], [hx, hy - U * 0.2]], U * 0.31, U * 0.33, skin);
  const body = (color, k, ox) => { c.fillStyle = color; c.beginPath(); c.moveTo(nx - U * 0.27 * k + ox, sy + U * 0.03); c.quadraticCurveTo(nx + ox, sy - U * 0.07, nx + U * 0.27 * k + ox, sy + U * 0.03); c.quadraticCurveTo(nx + U * 0.27 * k + ox, sy + U * 0.3, (nx + hx) / 2 + U * 0.19 * k + ox, wy); c.quadraticCurveTo((nx + hx) / 2 + ox, wy + U * 0.05, (nx + hx) / 2 - U * 0.19 * k + ox, wy); c.quadraticCurveTo(nx - U * 0.27 * k + ox, sy + U * 0.3, nx - U * 0.27 * k + ox, sy + U * 0.03); c.fill(); };
  body(top[0], 1, 0); body(top[1], 0.84, -U * 0.035);
  const [pd, pm, pe] = lit('feet', PANTS);
  const hips = (color, k, ox) => { c.fillStyle = color; c.beginPath(); c.moveTo(hx - U * 0.175 * k + ox, hy - U * 0.17); c.lineTo(hx + U * 0.175 * k + ox, hy - U * 0.17); c.quadraticCurveTo(hx + U * 0.29 * k + ox, hy - U * 0.02, hx + U * 0.2 * k + ox, hy + U * 0.08); c.quadraticCurveTo(hx + ox, hy + U * 0.17, hx - U * 0.2 * k + ox, hy + U * 0.08); c.quadraticCurveTo(hx - U * 0.29 * k + ox, hy - U * 0.02, hx - U * 0.175 * k + ox, hy - U * 0.17); c.fill(); };
  hips(pd, 1, 0); hips(pm, 0.84, -U * 0.025);
  c.fillStyle = pe; c.beginPath(); c.roundRect(hx - U * 0.18, hy - U * 0.195, U * 0.36, U * 0.055, U * 0.02); c.fill();

  limb([[nx, sy + U * 0.02], [nx, sy - U * 0.13]], U * 0.15, U * 0.14, skin);
  const oval = (color, x, y, rx, ry) => { c.fillStyle = color; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); };
  oval(skin[0], nx, head, U * 0.175, U * 0.215); oval(skin[1], nx - U * 0.018, head - U * 0.005, U * 0.152, U * 0.198);
  c.fillStyle = hair[1]; c.beginPath(); c.ellipse(nx, head - U * 0.05, U * 0.19, U * 0.185, 0, Math.PI * 0.97, Math.PI * 2.03); c.quadraticCurveTo(nx + U * 0.06, head - U * 0.13, nx - U * 0.03, head - U * 0.125); c.quadraticCurveTo(nx - U * 0.14, head - U * 0.11, nx - U * 0.19, head - U * 0.02); c.fill();
  c.strokeStyle = hair[2]; c.lineWidth = U * 0.022; c.lineCap = 'round'; c.beginPath(); c.arc(nx, head - U * 0.05, U * 0.145, Math.PI * 1.15, Math.PI * 1.5); c.stroke();
  if (part === 'full') {
    oval('#2a0a12', nx - U * 0.065, head + U * 0.01, U * 0.017, U * 0.024); oval('#2a0a12', nx + U * 0.055, head + U * 0.01, U * 0.017, U * 0.024);
    c.fillStyle = '#fff3ec'; c.beginPath(); c.arc(nx - U * 0.005, head + U * 0.075, U * 0.055, 0.12 * Math.PI, 0.88 * Math.PI); c.fill();
    c.strokeStyle = '#ffcf7a'; c.lineWidth = U * 0.018; for (const s of [-1, 1]) { c.beginPath(); c.arc(nx + s * U * 0.175, head + U * 0.09, U * 0.045, 0, 7); c.stroke(); }
  }
  for (const [s, a] of [[-1, la], [1, ra]]) {
    const p = arm(s, a), sk = lit('arms', SKIN), sl = lit('arms', TOP);
    limb(p, U * 0.145, U * 0.095, sk);
    limb([p[0], [p[0][0] + (p[1][0] - p[0][0]) * 0.5, p[0][1] + (p[1][1] - p[0][1]) * 0.5]], U * 0.19, U * 0.18, sl);
    const an = Math.atan2(p[2][1] - p[1][1], p[2][0] - p[1][0]);
    limb([p[2], [p[2][0] + Math.cos(an) * U * 0.08, p[2][1] + Math.sin(an) * U * 0.08]], U * 0.125, U * 0.095, sk);
  }
}
