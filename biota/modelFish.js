// The ready-made fish models come as one mesh whose _fin attribute names each vertex: 0 skin, 1 a fin on the
// midline, 4 a side fin (with its distance from the hinge in y), 6 an eye. Here they are taken apart so that
// skin, eyes and fins can each be given their own material, and the rays of every fin are laid along the
// streaks in its picture. Models are two units long, nose at +x.
import * as THREE from "./three.js";

const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const RAY = 0.031; // from one ray to the next
const done = new WeakMap();

function readPicture(image) {
  const c = document.createElement("canvas");
  c.width = image.width; c.height = image.height;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.drawImage(image, 0, 0);
  return g.getImageData(0, 0, c.width, c.height);
}

// Pieces of fin that share no triangle
function pieces(index, count) {
  const up = new Int32Array(count).map((_, i) => i), root = (i) => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; };
  for (let t = 0; t < index.length; t += 3) for (const k of [1, 2]) up[root(index[t + k])] = root(index[t]);
  const sets = new Map();
  for (const i of new Set(index)) { const r = root(i); sets.has(r) ? sets.get(r).push(i) : sets.set(r, [i]); }
  return [...sets.values()];
}

// Backward lean of the rays in one piece: how far astern they run for each step outward
function leanOf(piece, position, uv, photo, below) {
  const span = (get) => piece.reduce(([a, b], i) => [Math.min(a, get(i)), Math.max(b, get(i))], [9, -9]);
  const [u0, u1] = span((i) => uv.getX(i)), [v0, v1] = span((i) => uv.getY(i)), [x0, x1] = span((i) => position.getX(i)), [y0, y1] = span((i) => position.getY(i));
  // Which way the picture lies on the fin
  let ux = 0, vy = 0;
  for (const i of piece) { ux += (uv.getX(i) - (u0 + u1) / 2) * (position.getX(i) - (x0 + x1) / 2); vy += (uv.getY(i) - (v0 + v1) / 2) * (position.getY(i) - (y0 + y1) / 2); }
  const { data, width: W, height: H } = photo, at = (x, y) => (y * W + x) * 4, kx = (Math.sign(ux) * (u1 - u0) * W) / (x1 - x0 || 1), ky = (Math.sign(vy) * (v1 - v0) * H) / (y1 - y0 || 1);
  let a = 0, b = 0, sum = 0;
  for (let y = Math.ceil(v0 * H) + 3; y < v1 * H - 3; y++) for (let x = Math.ceil(u0 * W) + 3; x < u1 * W - 3; x++) {
    if ([at(x - 3, y), at(x + 3, y), at(x, y - 3), at(x, y + 3)].some((k) => data[k + 3] < 200)) continue;
    const gx = (data[at(x + 1, y) + 1] - data[at(x - 1, y) + 1]) * kx, gy = (data[at(x, y + 1) + 1] - data[at(x, y - 1) + 1]) * ky;
    a += gx * gx - gy * gy; b += 2 * gx * gy; sum += gx * gx + gy * gy;
  }
  const sure = sum ? (Math.hypot(a, b) / sum) ** 2 : 0, slope = Math.tan(Math.atan2(b, a) / 2) * (below ? -1 : 1);
  const seen = Number.isFinite(slope) ? clamp(slope, 0.25, 1.6) : 0.7;
  return (seen * sure + 0.7 * 0.15) / (sure + 0.15);
}

// Some fins came with hairline scraps along the back, which show only as dots.
function isScrap(piece, uv, photo) {
  const { data, width: W, height: H } = photo, us = piece.map((i) => uv.getX(i) * W), vs = piece.map((i) => uv.getY(i) * H), solid = (x, y) => data[(y * W + x) * 4 + 3] > 128;
  for (let y = Math.ceil(Math.min(...vs)) + 3; y < Math.max(...vs) - 3; y++) for (let x = Math.ceil(Math.min(...us)) + 3; x < Math.max(...us) - 3; x++) {
    if (solid(x, y) && solid(x - 3, y) && solid(x + 3, y) && solid(x, y - 3) && solid(x, y + 3)) return false;
  }
  return true;
}

export function takeApart(geometry, image) {
  if (done.has(geometry)) return done.get(geometry);
  const { position, uv, _fin: kind } = geometry.attributes, index = geometry.index, lists = { skin: [], eyes: [], fins: [] };
  for (let t = 0; t < index.count; t += 3) {
    const k = Math.round(kind.getX(index.getX(t)));
    (k === 0 ? lists.skin : k === 6 ? lists.eyes : lists.fins).push(index.getX(t), index.getX(t + 1), index.getX(t + 2));
  }
  // Outline of the solid body, nose to tail
  const N = 64, top = new Float32Array(N).fill(-9), base = new Float32Array(N).fill(9);
  let tail = 9, nose = -9;
  for (const i of new Set(lists.skin)) { tail = Math.min(tail, position.getX(i)); nose = Math.max(nose, position.getX(i)); }
  const bin = (x) => clamp(Math.round(((x - tail) / (nose - tail)) * (N - 1)), 0, N - 1);
  for (const i of new Set(lists.skin)) { const b = bin(position.getX(i)), y = position.getY(i); top[b] = Math.max(top[b], y); base[b] = Math.min(base[b], y); }
  for (let b = 1; b < N; b++) if (top[b] < base[b]) { top[b] = top[b - 1]; base[b] = base[b - 1]; }
  for (let b = N - 2; b >= 0; b--) if (top[b] < base[b]) { top[b] = top[b + 1]; base[b] = base[b + 1]; }

  const photo = readPicture(image), rays = new Float32Array(position.count * 2), swing = new Float32Array(position.count);
  const stalk = [Math.min(...[1, 2, 3].map((b) => top[b])), Math.max(...[1, 2, 3].map((b) => base[b]))], hub = [tail + Math.max(0.06, (stalk[0] - stalk[1]) * 0.75), (stalk[0] + stalk[1]) / 2];
  let shade = null;
  const scraps = new Set(), place = new Float32Array(position.count * 3);
  for (let i = 0; i < position.count; i++) for (let k = 0; k < 3; k++) place[i * 3 + k] = position.getComponent(i, k);
  for (const piece of pieces(lists.fins, position.count)) {
    if (isScrap(piece, uv, photo)) { for (const i of piece) scraps.add(i); continue; }
    const mid = [0, 1, 2].map((k) => piece.reduce((s, i) => s + position.getComponent(i, k), 0) / piece.length);
    if (Math.round(kind.getX(piece[0])) !== 1) {
      const side = Math.sign(mid[2]) || 1, held = piece.filter((i) => kind.getY(i) < 0.12);
      const hinge = [0, 1].map((k) => held.reduce((s, i) => s + position.getComponent(i, k), 0) / (held.length || 1)), lie = Math.atan2(mid[1] - hinge[1], mid[0] - hinge[0]);
      // Rays spread from a point a little ahead of the hinge.
      const from = [hinge[0] - 0.05 * Math.cos(lie), hinge[1] - 0.05 * Math.sin(lie)];
      let far = 0;
      for (const i of piece) {
        const x = position.getX(i) - from[0], y = position.getY(i) - from[1], turn = Math.atan2(y, x) - lie, r = Math.hypot(x, y);
        rays.set([Math.atan2(Math.sin(turn), Math.cos(turn)) * 13, r / 2], i * 2);
        swing[i] = side * kind.getY(i);
        far = Math.max(far, r);
      }
      shade = [...hinge, lie, far];
      continue;
    }
    const isTail = mid[0] < tail + 0.02, below = mid[1] < (top[bin(mid[0])] + base[bin(mid[0])]) / 2, lean = isTail ? 0 : leanOf(piece, position, uv, photo, below);
    for (const i of piece) {
      const x = position.getX(i), y = position.getY(i), b = bin(x), high = Math.max(0, below ? base[b] - y : y - top[b]);
      // The tail laps over the piece in front, whose picture fades at the cut.
      if (isTail) place[i * 3] += 0.012;
      if (isTail) rays.set([(Math.atan2(y - hub[1], hub[0] - x) * 0.42) / RAY, Math.max(0, tail - x) / 2], i * 2);
      else rays.set([(x + (below ? -y : y) * lean) / RAY / Math.hypot(1, lean), high / 2], i * 2);
    }
  }
  lists.fins = lists.fins.filter((_, k) => !scraps.has(lists.fins[k - (k % 3)]));
  const part = (list, extra = {}) => {
    const g = new THREE.BufferGeometry();
    for (const [name, attribute] of Object.entries(geometry.attributes)) if (name[0] !== "_") g.setAttribute(name, attribute);
    for (const [name, [data, size]] of Object.entries(extra)) g.setAttribute(name, new THREE.BufferAttribute(data, size));
    g.setIndex(list);
    return g;
  };
  const parts = { skin: part(lists.skin), eyes: part(lists.eyes), fins: part(lists.fins, { position: [place, 3], aRay: [rays, 2], aSwing: [swing, 1] }), tail: [tail, hub[1]], shade };
  done.set(geometry, parts);
  return parts;
}
