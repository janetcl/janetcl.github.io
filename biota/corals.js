// A coral garden grown from rules: every colony about one unit across, standing on the origin.
// aCoral holds how close a point is to a growing tip, and how open it is to the light.
import * as THREE from "./three.js";

const TAU = Math.PI * 2, GOLD = 2.39996;
const hash = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
function noise(x, y, z) {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), e = (t) => t * t * (3 - 2 * t), u = e(x - i), v = e(y - j), w = e(z - k), mix = (a, b, t) => a + (b - a) * t;
  const at = (a, b, c) => hash(i + a, j + b, k + c);
  return mix(mix(mix(at(0, 0, 0), at(1, 0, 0), u), mix(at(0, 1, 0), at(1, 1, 0), u), v), mix(mix(at(0, 0, 1), at(1, 0, 1), u), mix(at(0, 1, 1), at(1, 1, 1), u), v), w);
}

class Shape {
  constructor() { this.pos = []; this.life = []; this.index = []; }
  point(x, y, z, tip, open) { this.pos.push(x, y, z); this.life.push(tip, open); return this.pos.length / 3 - 1; }
  // A branch along `path` ([x, y, z, radius]), closed by a round tip. life(t) gives [tip, open].
  tube(path, sides, life) {
    const a = new THREE.Vector3(), d = new THREE.Vector3(), u = new THREE.Vector3(), w = new THREE.Vector3(), n = path.length;
    const end = path[n - 1], before = path[n - 2];
    d.set(end[0] - before[0], end[1] - before[1], end[2] - before[2]).normalize();
    const r = end[3], cap = (k, s) => [end[0] + d.x * r * k, end[1] + d.y * r * k, end[2] + d.z * r * k, r * s];
    const rings = sides > 5 ? [...path, cap(.6, .78), cap(.95, .34)] : [...path, cap(.7, .66)], first = this.pos.length / 3;
    u.set(d.y, -d.x, .31).cross(d).normalize();
    rings.forEach((p, i) => {
      const q = rings[Math.min(rings.length - 1, i + 1)], o = rings[Math.max(0, i - 1)];
      d.set(q[0] - o[0], q[1] - o[1], q[2] - o[2]).normalize();
      u.addScaledVector(d, -u.dot(d)).normalize(); w.crossVectors(d, u);
      const [tip, open] = life(Math.min(1, i / (n - 1)));
      for (let k = 0; k < sides; k++) {
        a.copy(u).multiplyScalar(Math.cos(k / sides * TAU)).addScaledVector(w, Math.sin(k / sides * TAU));
        this.point(p[0] + a.x * p[3], p[1] + a.y * p[3], p[2] + a.z * p[3], tip, open);
        if (i) { const c = first + i * sides, e = (k + 1) % sides; this.index.push(c - sides + k, c - sides + e, c + k, c - sides + e, c + e, c + k); }
      }
    });
    const c = this.pos.length / 3 - sides, top = this.point(end[0] + d.x * r * 1.05, end[1] + d.y * r * 1.05, end[2] + d.z * r * 1.05, ...life(1));
    for (let k = 0; k < sides; k++) this.index.push(c + k, c + (k + 1) % sides, top);
  }
  // A grid of points; at(u, v) gives [x, y, z, tip, open].
  sheet(cols, rows, at) {
    const first = this.pos.length / 3;
    for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols; i++) {
      this.point(...at(i / cols, j / rows));
      if (i && j) { const q = first + j * (cols + 1) + i; this.index.push(q - cols - 2, q - cols - 1, q - 1, q - cols - 1, q, q - 1); }
    }
  }
  done() {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute("aCoral", new THREE.Float32BufferAttribute(this.life, 2));
    g.setIndex(this.index);
    g.computeVertexNormals();
    return g;
  }
}

// Antler thickets: branches fork outward and turn up toward the light.
function staghorn(seed, fine) {
  const s = new Shape(), sides = fine ? 8 : 5;
  const grow = (x, y, z, a, rise, long, thick, deep, id) => {
    const steps = fine ? 5 : 3, path = [[x, y, z, thick]], kids = [];
    let up = rise, turn = a;
    for (let i = 1; i <= steps; i++) {
      up += (1.25 - up) * .16 + (hash(id, i, seed) - .5) * .28; turn += (hash(id, i, seed + 3) - .5) * .42;
      x += Math.cos(turn) * Math.cos(up) * long / steps; y += Math.sin(up) * long / steps; z += Math.sin(turn) * Math.cos(up) * long / steps;
      path.push([x, y, z, thick * (1 - .42 * i / steps)]);
      if (deep && i >= 1 && i < steps) kids.push([x, y, z, turn, up, i]);
    }
    const last = deep === 0;
    s.tube(path, sides, (t) => [Math.max(0, t - .45) / .55 * (last ? 1 : .75), Math.min(1, .25 + y * .9 + t * .35)]);
    kids.forEach(([kx, ky, kz, kt, ku, i]) => {
      if (hash(id, i, seed + 9) < .22) return;
      const side = i % 2 ? 1 : -1;
      grow(kx, ky, kz, kt + side * (.65 + .5 * hash(id, i, 4)), ku - .25 + .5 * hash(id, i, 5), long * (.52 + .2 * hash(id, i, 6)), thick * .74, deep - 1, id * 7 + i);
    });
  };
  for (let n = 0; n < 9; n++) grow(.05 * Math.cos(n * GOLD), -.06, .05 * Math.sin(n * GOLD), n * GOLD + seed, .35 + .85 * hash(n, 1, seed), .42 + .16 * hash(n, 2, seed), .034, fine ? 2 : 1, n + 11);
  return s.done();
}

// Cushions of upright fingers over a dome.
function bush(seed, fine) {
  const s = new Shape(), many = fine ? 110 : 46, sides = fine ? 6 : 4;
  for (let n = 0; n < many; n++) {
    const k = Math.sqrt((n + .5) / many), a = n * GOLD + .4 * hash(n, 1, seed), lean = k * 1.05, long = (.30 + .13 * hash(n, 2, seed)) * (1 - .25 * k), wide = (fine ? .025 : .038) * (.8 + .5 * hash(n, 3, seed));
    const x = Math.cos(a) * k * .24, z = Math.sin(a) * k * .24, dx = Math.cos(a) * Math.sin(lean), dz = Math.sin(a) * Math.sin(lean), dy = Math.cos(lean);
    const wob = (i) => .02 * (hash(n, i, seed + 5) - .5), path = [];
    for (let i = 0; i <= (fine ? 3 : 2); i++) { const t = i / (fine ? 3 : 2); path.push([x + dx * long * t + wob(i), -.03 + dy * long * t + .05 * t * t, z + dz * long * t + wob(i + 7), wide * (1.15 - .35 * t)]); }
    s.tube(path, sides, (t) => [t ** 3, .12 + .88 * t ** 1.4]);
    if (fine && n % 2) {
      const t = .55, b = a + 2.2 * (hash(n, 6, seed) - .5), o = [x + dx * long * t, dy * long * t, z + dz * long * t];
      s.tube([[...o, wide * .8], [o[0] + Math.cos(b) * .05, o[1] + .05, o[2] + Math.sin(b) * .05, wide * .75], [o[0] + Math.cos(b) * .065, o[1] + .12, o[2] + Math.sin(b) * .065, wide * .6]], 5, (u) => [u ** 3, .3 + .7 * u]);
    }
  }
  return s.done();
}

// Tables: ribs fused into a wide plate on a stem, bristling with short branchlets above.
function table(seed, fine) {
  const s = new Shape(), high = .24 + .1 * hash(seed, 1, 1), cols = fine ? 72 : 36;
  const edge = (a) => .5 * (.78 + .44 * noise(Math.cos(a) * 1.6 + seed, Math.sin(a) * 1.6, 2) + .07 * Math.sin(a * 13 + seed) * noise(Math.cos(a) * 4, Math.sin(a) * 4, seed));
  const top = (r, a) => high + .16 * r * r + .035 * (noise(Math.cos(a) * r * 8 + seed, Math.sin(a) * r * 8, 5) - .5);
  s.sheet(cols, 8, (u, v) => { const a = u * TAU, r = v * edge(a); return [Math.cos(a) * r, top(r, a), -Math.sin(a) * r, v ** 6 * .8, .45 + .3 * v]; });
  s.sheet(cols, 9, (u, v) => { // the shaded underside runs into the stem
    const a = u * TAU, e = edge(a), r = v < .55 ? e * (1 - v / .55) ** .9 + .055 * (v / .55) : .055 + .06 * ((v - .55) / .45) ** 2;
    const rib = .008 * Math.sin(a * 26), y = v < .55 ? top(e * (1 - v / .55), a) - .03 * Math.min(1, v * 9) ** .5 - .16 * (v / .55) ** 3 : THREE.MathUtils.lerp(high - .18, -.08, (v - .55) / .45);
    return [Math.cos(a) * r, y + rib * (1 - v), -Math.sin(a) * r, Math.max(0, 1 - v * 9) * .45, .10 + .25 * (1 - v)];
  });
  const many = fine ? 1150 : 280;
  for (let n = 0; n < many; n++) {
    const a = n * GOLD, k = Math.sqrt((n + .5) / many), r = k * edge(-a) * .985, tall = (.028 + .03 * hash(n, 2, seed)) * (1.1 - .4 * k), wide = (fine ? .0072 : .0125) * (.8 + .5 * hash(n, 3, seed));
    const x = Math.cos(a) * r, z = Math.sin(a) * r, y = top(r, -a) - .006, lx = Math.cos(a) * .035 * k ** 3 + .012 * (hash(n, 4, seed) - .5), lz = Math.sin(a) * .035 * k ** 3 + .012 * (hash(n, 5, seed) - .5);
    s.tube([[x, y, z, wide * 1.2], [x + lx, y + tall, z + lz, wide * .8]], 5, (t) => [t, .4 + .6 * t]);
  }
  return s.done();
}

// Boulders of living coral, lobed and swollen.
function boulder(seed, fine) {
  const s = new Shape(), c = fine ? 76 : 32;
  s.sheet(c, c / 2, (u, v) => {
    const a = -(u % 1) * TAU, b = v * Math.PI * .62, x = Math.cos(a) * Math.sin(b), y = Math.cos(b), z = -Math.sin(a) * Math.sin(b);
    let near = 9, second = 9;
    for (let n = 0; n < 38; n++) { // swellings meet in creases
      const q = 1 - 1.5 * (n + .5) / 38, r = Math.sqrt(1 - q * q), t = n * GOLD + seed, d = Math.hypot(x - r * Math.cos(t), y - q, z - r * Math.sin(t)) * (.85 + .3 * hash(n, seed, 1));
      if (d < near) [near, second] = [d, near]; else if (d < second) second = d;
    }
    const crease = Math.min(1, (second - near) * 6), R = .43 * (1 + .52 * (noise(x * 1.5 + seed, y * 1.5, z * 1.5) - .5) + .12 * (noise(x * 5 + seed, y * 5, z * 5) - .5) + .10 * crease ** .7 - .06);
    return [x * R, y * R * .82 + .06, z * R, 0, (.42 + .58 * crease) * (.45 + .55 * Math.min(1, y + .5))];
  });
  return s.done();
}

// Whorls of thin curling leaves, like an open cabbage.
function cabbage(seed, fine) {
  const s = new Shape();
  for (let n = 0; n < 9; n++) {
    const face = n * GOLD + seed, wide = 1.15 + .7 * hash(n, 1, seed), long = .26 + .26 * (n / 9) + .06 * hash(n, 2, seed), rise = 1.15 - .85 * (n / 9), wave = 1.6 + 1.6 * hash(n, 3, seed);
    const leaf = (off) => (u, v) => {
      const a = face + (u - .5) * wide * (1 + .5 * v), ruffle = v * v * (.045 * Math.sin(u * wave * TAU + n) + .012 * Math.sin(u * 19 + n * 3)), l = long * v * (1 - .16 * (2 * u - 1) ** 4), out = .03 + l * Math.cos(rise * (1 - .45 * v));
      return [Math.cos(a) * (out + off), l * Math.sin(rise * (1 - .3 * v)) + ruffle - .02 + (off ? -.008 : 0), Math.sin(a) * (out + off), v ** 9, .10 + .85 * v - (off ? .3 * v : 0)];
    };
    s.sheet(fine ? 26 : 12, fine ? 11 : 5, leaf(0));
    s.sheet(fine ? 26 : 12, fine ? 11 : 5, leaf(.013));
  }
  return s.done();
}

// Soft tree coral: a pale watery trunk whose branches end in clouds of bright polyps.
function softTree(seed, fine) {
  const s = new Shape(), v = new THREE.Vector3();
  s.tube([[0, -.05, 0, .075], [.02, .2, .01, .06], [.03 * Math.sin(seed), .45, .02, .05], [.05 * Math.sin(seed), .68, .03, .03]], fine ? 12 : 7, (t) => [0, .5 + .4 * t]);
  const limbs = fine ? 20 : 12;
  for (let n = 0; n < limbs; n++) {
    const t = .3 + .68 * n / limbs, a = n * GOLD + seed, long = (.34 - .2 * (t - .3)) * (.75 + .5 * hash(n, 1, seed)), base = [.05 * Math.sin(seed) * t, t * .68, .03 * t];
    const ex = base[0] + Math.cos(a) * long, ey = base[1] + long * (.25 + .5 * t), ez = base[2] + Math.sin(a) * long;
    s.tube([[...base, .026], [(base[0] + ex) / 2, (base[1] + ey) / 2 + .03, (base[2] + ez) / 2, .02], [ex, ey, ez, .012]], fine ? 6 : 4, (u) => [.15 * u, .6 + .3 * u]);
    const many = fine ? 24 : 9;
    for (let k = 0; k < many; k++) {
      const q = 1 - 1.7 * (k + .5) / many, r = Math.sqrt(1 - q * q), size = .062 * (.7 + .6 * hash(n, k, seed)), b = k * GOLD + n, dot = (fine ? .017 : .028) * (.7 + .7 * hash(k, n, seed));
      v.set(r * Math.cos(b), q, r * Math.sin(b));
      const c = [ex + v.x * size, ey + v.y * size, ez + v.z * size], tip = .7 + .3 * hash(k, 2, n), open = .55 + .45 * (q * .5 + .5), first = s.point(c[0], c[1] + dot, c[2], tip, open), ring = (up, turn, lit) => { for (let m = 0; m < 5; m++) s.point(c[0] + Math.cos((m + turn) * TAU / 5) * dot * .89, c[1] + up * dot, c[2] + Math.sin((m + turn) * TAU / 5) * dot * .89, tip, open * lit); };
      if (fine) { // round beads
        ring(.45, 0, .9); ring(-.45, .5, .65); s.point(c[0], c[1] - dot, c[2], tip, open * .5);
        for (let m = 0; m < 5; m++) { const e = (m + 1) % 5, o = first + 1, u = first + 6; s.index.push(first, o + e, o + m, o + m, o + e, u + m, o + e, u + e, u + m, first + 11, u + m, u + e); }
        continue;
      }
      ring(0, 0, .8);
      s.point(c[0], c[1] - dot, c[2], tip, open * .5);
      for (let m = 0; m < 5; m++) { const o = first + 1 + m, e = first + 1 + (m + 1) % 5; s.index.push(first, e, o, first + 6, o, e); }
    }
  }
  return s.done();
}

// Feather star: arms arching from one foot, each fringed on both sides. aCoral.x < 0 marks the fringe.
function featherStar(seed) {
  const s = new Shape();
  for (let n = 0; n < 22; n++) {
    const a = n * GOLD + seed, long = .42 + .14 * hash(n, 1, seed), rise = .75 + .6 * hash(n, 2, seed), curl = 1.2 + 1.4 * hash(n, 3, seed), ca = Math.cos(a), sa = Math.sin(a);
    let out = .02, y = .03; const spine = [];
    for (let i = 0; i <= 14; i++) { const u = i / 14, t = rise + .5 * u - curl * u * u * u; spine.push([out, y, t]); out += Math.cos(t) * long / 14; y += Math.sin(t) * long / 14; }
    for (const side of [-1, 1]) s.sheet(1, 14, (u, w) => {
      const [o, h, t] = spine[Math.round(w * 14)], wide = u * side * .062 * Math.sin(Math.min(1, w * 5 + .1) * Math.PI / 2) * (1 - .75 * w * w);
      return [ca * o - sa * wide - ca * Math.sin(t) * Math.abs(wide) * -.35, h + Math.cos(t) * Math.abs(wide) * .35, sa * o + ca * wide, -(u + 1e-3) - Math.round(w * 14) * 4, .4 + .6 * w];
    });
  }
  return s.done();
}

// Anemone: a skirted disc under a crowd of soft fingers.
function anemone(seed, fine) {
  const s = new Shape(), many = fine ? 190 : 80;
  s.sheet(22, 5, (u, v) => { const a = u * TAU, r = (.10 + .3 * v) * (1 + .12 * v * Math.sin(a * 5 + seed)); return [Math.cos(a) * r, .02 + .10 * v - .05 * v ** 4, -Math.sin(a) * r, 0, .25]; });
  for (let n = 0; n < many; n++) {
    const k = Math.sqrt((n + .5) / many), a = n * GOLD, r = k * .38, long = .15 + .07 * hash(n, 1, seed), b = a + 1.5 * (hash(n, 2, seed) - .5), lean = .04 + .12 * k, x = Math.cos(a) * r, z = Math.sin(a) * r, y = .06 + .03 * k;
    s.tube([[x, y, z, .013], [x + Math.cos(b) * lean * .35, y + long * .5, z + Math.sin(b) * lean * .35, .0125], [x + Math.cos(b) * lean, y + long, z + Math.sin(b) * lean, .013]], fine ? 6 : 4, (t) => [t ** 5, .15 + .85 * t]);
  }
  return s.done();
}

// Giant clam: two deeply fluted shells agape, the mantle spilling over their zigzag lips. aCoral.x = 1 on the mantle.
function clam(seed, fine) {
  const s = new Shape(), cols = fine ? 64 : 32;
  for (const side of [-1, 1]) {
    const shell = (u, v) => {
      const t = u * 2 - 1, fold = Math.cos(t * Math.PI * 4.5) * (1 - .5 * t * t), high = .46 * (1 - .62 * Math.abs(t) ** 2.8);
      return [t * (.2 + .3 * v ** .6), v * (high + .055 * fold * v) - .06, side * (.21 * Math.sin(v * Math.PI * .62) * (1 - .55 * t ** 4) + (.034 * fold + .005 * Math.sin(v * 44)) * v)];
    };
    s.sheet(cols, fine ? 22 : 8, (u, v) => [...shell(u, v), 0, .2 + .7 * v]);
    s.sheet(cols, fine ? 10 : 5, (u, w) => { // from over the lip down to the slit
      const [x, y, z] = shell(u, 1), out = Math.sin(Math.min(1, w * 2.4) * Math.PI), ripple = .012 * Math.sin(u * 60 + seed) * (1 - w), ends = 1 - (u * 2 - 1) ** 6;
      return [x * (1 - .06 * w), y + (.03 * Math.sin(w * Math.PI) - .10 * w * w) * ends + ripple, side * (Math.abs(z) * (1 - w) ** .8 + .028 * out * ends + .012), 1, .95 - .5 * w ** 3];
    });
  }
  return s.done();
}

// Leather coral: a fleshy folded cap on a smooth stalk.
function leather(seed, fine) {
  const s = new Shape(), rim = (a) => .40 * (1 + .14 * Math.sin(a * 2 + seed) + .10 * Math.sin(a * 5 + seed * 2));
  const cap = (a, v) => { const r = rim(a) * v, fold = v * v * (.040 * Math.sin(a * 5 + seed) + .026 * Math.sin(a * 9 + seed * 3) + .03 * (noise(Math.cos(a) * 2 + seed, Math.sin(a) * 2, 1) - .5)); return [Math.cos(a) * (r + fold * .4), .27 + .10 * Math.sin(v * 1.9) - .07 * v ** 6 + fold, -Math.sin(a) * (r + fold * .4)]; };
  s.sheet(fine ? 84 : 40, fine ? 14 : 7, (u, v) => [...cap(u * TAU, v), 0, .62 + .38 * v]);
  s.sheet(fine ? 84 : 40, 9, (u, v) => {
    const a = u * TAU, [x, y, z] = cap(a, Math.max(.25, v < .25 ? 1 + .045 * Math.sin(v * 4 * Math.PI) : 1 - (v - .25) * 2.1)), k = .085 * Math.min(1, v * 4) ** .7;
    return v < .6 ? [x, y - k, z, 0, .55 - .35 * v] : [x * (.9 + .5 * (v - .6)), THREE.MathUtils.lerp(y - k, -.06, (v - .6) / .4), z * (.9 + .5 * (v - .6)), 0, .4];
  });
  return s.done();
}

// Barrel sponge: a deep, ragged-ribbed cup.
function barrel(seed, fine) {
  const s = new Shape(), line = new THREE.SplineCurve([[.17, -.06], [.27, .12], [.36, .38], [.38, .62], [.34, .86], [.30, .97], [.265, .95], [.23, .8], [.17, .55], [.01, .45]].map(([r, y]) => new THREE.Vector2(r, y))), p = new THREE.Vector2();
  s.sheet(fine ? 132 : 60, fine ? 34 : 16, (u, v) => {
    const a = u * TAU, inside = Math.max(0, Math.min(1, (v - .56) * 12)), ca = Math.cos(a), sa = Math.sin(a);
    line.getPoint(v, p);
    const rib = Math.abs(Math.sin(a * 9 + 1.3 * noise(ca * 2 + seed, p.y * 4, sa * 2))) ** .7 * (.35 + noise(ca * 5, p.y * 6 + seed, sa * 5)), r = p.x * (1 + (1 - inside) * (.17 * rib - .06) + .22 * (noise(ca * 1.5 + seed, p.y * 2, sa * 1.5) - .5));
    return [ca * r, p.y + .05 * (noise(ca * 3 + seed, 1, sa * 3) - .5) * v, -sa * r, .5 * Math.max(0, 1 - Math.abs(v - .56) * 14), inside ? .5 - .45 * inside : .3 + .7 * Math.min(1, rib)];
  });
  return s.done();
}

// Tube sponges: a cluster of open, lumpy chimneys that curve up from one fleshy root.
function tubes(seed, fine) {
  const s = new Shape(), many = 6 + Math.floor(hash(seed, 1, 1) * 4), sides = fine ? 24 : 12, rows = fine ? 26 : 13, lip = .66;
  for (let n = 0; n < many; n++) {
    const a = n * GOLD + seed, tall = (1 - .62 * n / many) * (.8 + .35 * hash(n, 2, seed)), wide = .058 + .026 * hash(n, 3, seed), lean = .10 + .30 * hash(n, 4, seed), root = n ? .085 : 0, bow = .07 * (hash(n, 5, seed) - .5);
    s.sheet(sides, rows, (u, v) => { // up the outside, over a rounded lip and down into the dark
      const out = Math.min(1, v / lip), past = Math.max(0, v - lip) / (1 - lip), up = past ? 1 - .7 * past * past : out, t = u * TAU, roll = Math.min(1, past * 5);
      const way = root + lean * tall * Math.sin(up * 1.5) * .8, side = bow * Math.sin(up * 3.1) * 2, x0 = Math.cos(a) * way - Math.sin(a) * side, z0 = Math.sin(a) * way + Math.cos(a) * side;
      const lump = 1 + .55 * (noise(Math.cos(t) * 1.5 + n * 3, up * 6 + seed, Math.sin(t) * 1.5) - .5) + .22 * (noise(Math.cos(t) * 4 + n, up * 17, Math.sin(t) * 4 + seed) - .5);
      const r = wide * (1.02 - .34 * up + .36 * up * up) * lump * (past ? 1 - .36 * Math.sin(roll * 1.57) - .2 * past : 1);
      return [x0 + Math.cos(t) * r, up * tall - .06 + (past ? .014 * Math.sin(roll * 3.14) : 0) + .03 * Math.cos(t * 2 + n) * up * wide * 8, z0 - Math.sin(t) * r, Math.max(0, 1 - Math.abs(v - lip) * 9) * .9, past ? .75 * (1 - past) ** 2.5 : .38 + .62 * up];
    });
  }
  return s.done();
}

// Sea rods: a stout stem forking again and again into whips that all bend upward.
function rods(seed, fine) {
  const s = new Shape(), sides = fine ? 7 : 4;
  const grow = (x, y, z, a, out, level, r) => {
    const last = level === 3, long = last ? .42 + .28 * hash(x * 9, z * 9, seed) : .13, steps = fine ? (last ? 7 : 4) : (last ? 4 : 2), path = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps, w = out * (1 - (1 - t) ** 2) * (last ? .13 : .1), b = a + (last ? .7 * (noise(x * 8 + t * 2, seed, z * 8) - .5) : 0);
      path.push([x + Math.cos(b) * w, y + long * t * (.55 + .45 * t), z + Math.sin(b) * w, r * (1 - .22 * t)]);
    }
    s.tube(path, sides, (t) => last ? [t ** 6 * .6, .45 + .55 * t] : [0, .35 + .1 * level]);
    if (last) return;
    const end = path.at(-1), kids = level ? 2 + (hash(x * 7, level, z * 7 + seed) > .5) : 4;
    for (let k = 0; k < kids; k++) grow(end[0], end[1] - .012, end[2], level ? a + (k - (kids - 1) / 2) * 1.05 + .4 * (hash(k, level, a) - .5) : k * TAU / 4 + seed, level === 2 ? .9 : 1.1, level + 1, r * .8);
  };
  grow(0, -.06, 0, seed, .1, 0, .026);
  return s.done();
}

// Elephant ear sponge: thick ruffled lobes standing out from the wall.
function ear(seed, fine) {
  const s = new Shape();
  for (let n = 0; n < 2; n++) {
    const face = n * .55 + seed, size = .5 - .12 * n, base = [-Math.sin(face) * .13 * n, 0, Math.cos(face) * .13 * n], cf = Math.cos(face), sf = Math.sin(face);
    s.sheet(fine ? 48 : 22, fine ? 22 : 10, (u, v) => { // front out to the rim, then back down behind
      const back = v > .5, w = back ? 2 - 2 * v : 2 * v, a = (u - .5) * 4.2, r = size * w * (1 + .09 * Math.sin(a * 3.5 + seed + n) + .34 * (noise(a * 2.4 + n * 5, seed, 2) - .5)) * (1 - .18 * Math.abs(u * 2 - 1) ** 3);
      const x = Math.sin(a) * r, y = Math.cos(a) * r * .92 + .06, thick = .032 * Math.sqrt(Math.max(0, 1 - w ** 6)) + .003, bend = .05 * w * w + .06 * Math.sin(a * 3 + seed) * w * w, d = bend + (back ? -thick : thick);
      return [base[0] + x * cf - d * sf, y, base[2] + x * sf + d * cf, w ** 12 * .7, (.45 + .55 * w) * (back ? .75 : 1)];
    });
  }
  return s.done();
}

// Rope sponge: knobbly cords wandering out and sagging.
function rope(seed, fine) {
  const s = new Shape(), steps = fine ? 14 : 7;
  for (let n = 0; n < 8; n++) {
    let x = .07 * Math.cos(n * 5), y = 0, z = .07 * Math.sin(n * 5), a = n * GOLD + seed, up = 1.25 - .8 * hash(n, 1, seed); const long = .55 + .5 * hash(n, 2, seed), path = [];
    for (let i = 0; i <= steps; i++) {
      path.push([x, y - .03, z, (.024 - .008 * i / steps) * (.8 + .45 * noise(i * 1.7, n, seed))]);
      a += 1.5 * (hash(n, i, seed + 2) - .5); up += 1.1 * (hash(n, i, seed + 5) - .54);
      x += Math.cos(a) * Math.cos(up) * long / steps; y += Math.sin(up) * long / steps; z += Math.sin(a) * Math.cos(up) * long / steps;
    }
    s.tube(path, fine ? 8 : 5, (t) => [t ** 8 * .5, .4 + .6 * t]);
  }
  return s.done();
}

export const SHAPES = { tubes, rods, ear, rope, barrel, clam, leather, staghorn, bush, table, boulder, brain: boulder, cabbage, softTree, featherStar, anemone };

const SKIN = {
  // polyps per metre, height of their cups, how pale the growing tips are
  staghorn: { polyps: 62, cup: .0030, pale: .55 }, bush: { polyps: 66, cup: .0028, pale: .45 }, table: { polyps: 80, cup: .0018, pale: .42 },
  boulder: { polyps: 74, cup: .0022, pale: 0 }, brain: { maze: 1, pale: 0 }, cabbage: { ridges: 1, pale: .6 },
  softTree: { soft: 1, move: .05 }, featherStar: { fringe: 1, move: .06 },
  tubes: { pores: 60, pale: .3 }, ear: { pores: 40, pale: .25 }, rope: { pores: 70, pale: .15 }, rods: { polyps: 130, cup: .0014, pale: .3, move: .07 },
  barrel: { pores: 46, pale: .4 }, clam: { clam: 1 }, leather: { polyps: 150, cup: .0012, move: .02 }, anemone: { soft: 1, move: .11, pale: .55 },
};
export const coralSkin = (kind, tips = [.62, .56, .50]) => (shader) => {
  const { polyps = 0, pores = 0, ridges = 0, cup = 0, pale = 0, maze = 0, soft = 0, fringe = 0, move = 0, clam = 0 } = SKIN[kind];
  shader.vertexShader = "attribute vec2 aCoral; varying vec2 vCoral;\n" + shader.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
    vCoral = aCoral;
    ${move ? `{ float give = position.y * position.y * 2.2 + 0.25 * position.y, when = uBioTime * 0.75 - instanceMatrix[3].x * 0.4 - instanceMatrix[3].z * 0.3;
      transformed.x += ${move.toFixed(3)} * give * (sin(when) + 0.35 * sin(when * 2.3 + position.x * 9.0)) * 1.6;
      transformed.z += ${move.toFixed(3)} * give * (sin(when * 0.8 + 1.0) + 0.35 * sin(when * 1.9 + position.z * 9.0)); }` : ""}`);
  shader.fragmentShader = /* glsl */ `varying vec2 vCoral;
    vec2 polypAt(vec3 p) {
      vec3 base = floor(p - 0.5); vec2 best = vec2(9.0, 0.0);
      for (int i = 0; i < 8; i++) {
        vec3 c = base + vec3(i & 1, (i >> 1) & 1, i >> 2);
        float d = distance(p, c + 0.5 + 0.4 * (vec3(bioHash3(c), bioHash3(c + 17.3), bioHash3(c + 41.7)) - 0.5));
        if (d < best.x) best = vec2(d, bioHash3(c + 7.1));
      }
      return best;
    }
  ` + shader.fragmentShader.replace("#include <normal_fragment_maps>", /* glsl */ `#include <normal_fragment_maps>
    {
      vec3 at = vBioWorldPos;
      float px = max(length(dFdx(at)), length(dFdy(at))), tip = clamp(vCoral.x, 0.0, 1.0), open = clamp(vCoral.y, 0.0, 1.0);
      ${fringe ? `float lane = floor(-vCoral.x / 4.0 + 0.001), out1 = clamp(-vCoral.x - 4.0 * floor(-vCoral.x / 4.0), 0.0, 1.0); tip = out1;` : ""}
      vec3 col = diffuseColor.rgb;
      float mottle = bioNoise3(at * 5.0), fine = bioNoise3(at * 34.0), h = 0.0, rough = 0.78;
      col *= 0.72 + 0.35 * mottle + 0.22 * fine;
      col = mix(col, col * vec3(0.80, 0.95, 0.72), smoothstep(0.45, 0.8, bioNoise3(at * 2.2 + 8.0)) * 0.6);
      ${polyps ? `{
        float see = 1.0 - smoothstep(${(.16 / polyps).toFixed(5)}, ${(.5 / polyps).toFixed(5)}, px);
        if (see > 0.01) {
          vec2 p = polypAt(at * ${polyps.toFixed(1)});
          float rim = smoothstep(0.50, 0.32, p.x) * smoothstep(0.08, 0.26, p.x), mouth = smoothstep(0.20, 0.08, p.x);
          col *= mix(1.0, 0.62 + 0.75 * rim - 0.18 * mouth + 0.18 * p.y, see * 0.85);
          h += rim * ${cup.toFixed(4)} * see;
        }
      }` : ""}
      ${ridges ? `{ // growth rings and fine ribs fanning out to a pale lip
        float see = 1.0 - smoothstep(0.004, 0.012, px), out1 = open + 0.05 * (mottle - 0.5), ring = 0.5 + 0.5 * sin(out1 * 62.0 + 2.5 * fine), grow = bioNoise3(at * 60.0);
        col *= (0.52 + 0.30 * smoothstep(0.15, 0.95, open)) * mix(1.0, 0.72 + 0.42 * ring + 0.2 * (grow - 0.5), 0.35 + 0.65 * see);
        h += (0.0028 * ring + 0.0022 * grow) * see;
      }` : ""}
      ${pores ? `{
        float see = 1.0 - smoothstep(${(.16 / pores).toFixed(5)}, ${(.5 / pores).toFixed(5)}, px), hole = smoothstep(0.26, 0.10, polypAt(at * ${pores.toFixed(1)}).x), rag = bioNoise3(at * 15.0) * 0.6 + fine * 0.4;
        col *= (0.55 + 0.85 * rag) * (1.0 - 0.6 * hole * see);
        h += 0.012 * rag - 0.004 * hole * see;
      }` : ""}
      ${maze ? `{
        float see = 1.0 - smoothstep(0.003, 0.008, px), field = bioNoise3(at * 21.0) + 0.6 * bioNoise3(at * 43.0 + 4.0), wall = abs(fract(field * 3.6) * 2.0 - 1.0);
        float ridge = smoothstep(0.25, 0.75, wall);
        col = mix(col, mix(col * vec3(0.46, 0.60, 0.36), col * (0.95 + 0.3 * fine), ridge), 0.12 + 0.75 * see);
        h += ridge * 0.0045 * see;
      }` : ""}
      ${clam ? `{ // chalky ribbed shell under turf; the mantle is velvet with bright marbling and eye spots
        float band = bioNoise3(vec3(vBioLocalPos.x * 3.0, vBioLocalPos.y * 46.0, 2.0));
        vec3 shell = mix(vec3(0.13, 0.12, 0.085), vec3(0.46, 0.43, 0.36), 0.35 * band + 0.65 * fine) * mix(vec3(1.0), vec3(0.62, 0.66, 0.42), smoothstep(0.4, 0.7, mottle));
        vec3 q = vBioLocalPos + 0.02 * vec3(bioNoise3(vBioLocalPos * 30.0), bioNoise3(vBioLocalPos * 30.0 + 9.0), 0.0);
        float marble = bioNoise3(q * 38.0) * 0.6 + bioNoise3(q * 90.0) * 0.4, vein = 1.0 - smoothstep(0.0, 0.07, abs(marble - 0.5)), spot = smoothstep(0.22, 0.10, polypAt(vBioLocalPos * 46.0).x);
        vec3 velvet = mix(vec3(0.050, 0.040, 0.022), col * 0.75, smoothstep(0.30, 0.62, marble)) + 0.35 * vein * mix(col, vec3(0.16, 0.30, 0.26), 0.6) + 0.45 * spot * vec3(0.10, 0.30, 0.34);
        col = mix(shell, velvet, step(0.5, tip));
        h += (1.0 - tip) * band * 0.006;
        rough = mix(0.85, 0.42, tip);
      }` : ""}
      ${soft ? `float grain = bioNoise3(at * 160.0);
        col = mix(mix(vec3(0.52, 0.42, 0.40), col, ${kind === "anemone" ? "0.75" : "0.28"}), col * (0.75 + 0.6 * grain), smoothstep(0.08, 0.5, ${kind === "anemone" ? "1.0" : "tip"}));
        rough = 0.5;` : ""}
      ${fringe ? `float comb = abs(fract(vBioLocalPos.y * 38.0 + length(vBioLocalPos.xz) * 38.0) - 0.5) * 2.0;
        if (out1 > 0.13 && comb > 0.62 - 0.2 * out1 && px < 0.012) discard;
        col *= mix(0.55, 1.35, smoothstep(0.1, 1.0, out1)) * mix(1.0, 0.4, step(0.5, fract(vBioLocalPos.y * 9.0)) * 0.5);` : ""}
      ${pale ? `col = mix(col, mix(col * 1.6, vec3(${tips.map((t) => t.toFixed(3)).join(", ")}), 0.55), smoothstep(0.35, 1.0, tip) * ${pale.toFixed(2)});` : ""}
      // Where light never reaches, live tissue gives way to brown turf.
      col = mix(vec3(0.030, 0.026, 0.016), col, smoothstep(0.02, 0.42, open + 0.2 * (mottle - 0.5)));
      // Uneven growth, algae film and silt keep any colony from being one clean colour.
      float film = smoothstep(0.42, 0.72, bioNoise3(at * 3.1 + 40.0) * 0.6 + fine * 0.4);
      col = mix(col, vec3(0.115, 0.100, 0.060) * (0.6 + 0.8 * fine), film * 0.38 * (1.0 - 0.6 * tip));
      diffuseColor.rgb = col * (0.26 + 0.74 * open);
      roughnessFactor = rough;
      vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx);
      float det = dot(sx, r1) * faceDirection;
      if (h > 0.0) normal = normalize(mix(normal, normalize(abs(det) * normal - sign(det) * (dFdx(h) * r1 + dFdy(h) * r2)), 0.85));
    }`).replace("#include <opaque_fragment>", `{ // flesh lets some light through
      float edge = 1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition)));
      outgoingLight += diffuseColor.rgb * (${soft || fringe ? "0.06 + 0.26" : kind === "cabbage" ? "0.03 + 0.08" : "0.03 + 0.12"} * edge * edge) * vec3(1.05, 0.95, 0.9);
    }
    #include <opaque_fragment>`);
};
