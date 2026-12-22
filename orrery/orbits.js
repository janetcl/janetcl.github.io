// Where everything is. Positions are JS doubles in AU, y pointing to ecliptic north.
import { Vector3 as V } from "./three.js";
import { fitted } from "./moon-orbits.js";
const A = window.Astronomy;
export const AU = 149597870.7,
  DAY = 86400000,
  GM = 2.9591220828559e-4, // AU³/day², the Sun
  rad = Math.PI / 180,
  tau = 2 * Math.PI,
  J2000 = Date.UTC(2000, 0, 1, 12);

const X = new V(1, 0, 0);
// J2000 equatorial → scene, and J2000 ecliptic → scene
export const eq = (v) => new V(v.x, v.z, -v.y).applyAxisAngle(X, -23.4392911 * rad);
export const ecl = (x, y, z) => new V(x, z, -y);
export const poleOf = (ra, dec) =>
  eq({ x: Math.cos(dec * rad) * Math.cos(ra * rad), y: Math.cos(dec * rad) * Math.sin(ra * rad), z: Math.sin(dec * rad) });

// An orbit is { r, v, A, B, E, hyper }: the path is A·cosE + B·sinE around its focus
// (cosh and sinh when hyperbolic), and the body sits at anomaly E.
export function fromState(r, v, mu) {
  const h = new V().crossVectors(r, v),
    d = r.length(),
    ev = new V().crossVectors(v, h).divideScalar(mu).addScaledVector(r, -1 / d);
  let e = ev.length();
  if (Math.abs(e - 1) < 1e-5) e = 1 - 1e-5;
  const P = e > 1e-6 ? ev.normalize() : r.clone().normalize(),
    Q = new V().crossVectors(h, P).normalize();
  let a = 1 / (2 / d - v.lengthSq() / mu);
  if (e > 1 !== a < 0) a = -a;
  const x = r.dot(P),
    y = r.dot(Q);
  return place(P, Q, a, e, e > 1 ? Math.asinh(y / (-a * Math.sqrt(e * e - 1))) : Math.atan2(y / (a * Math.sqrt(1 - e * e)), x / a + e), r, v);
}
function place(P, Q, a, e, E, r, v) {
  const hyper = e > 1;
  return {
    A: P.clone().multiplyScalar(a),
    B: Q.clone().multiplyScalar(hyper ? -a * Math.sqrt(e * e - 1) : a * Math.sqrt(1 - e * e)),
    E, e, a, hyper, r, v,
  };
}
export function kepler(M, e) {
  if (e > 1) {
    let H = Math.asinh(M / e);
    for (let i = 0; i < 40; i++) {
      const d = (e * Math.sinh(H) - H - M) / (e * Math.cosh(H) - 1);
      H -= d;
      if (Math.abs(d) < 1e-13) break;
    }
    return H;
  }
  M -= tau * Math.round(M / tau);
  let lo = -Math.PI, hi = Math.PI, E = M + 0.85 * e * Math.sign(M);
  for (let i = 0; i < 60; i++) {
    const f = E - e * Math.sin(E) - M;
    f > 0 ? (hi = E) : (lo = E);
    let next = E - f / (1 - e * Math.cos(E));
    if (!(next > lo && next < hi)) next = (lo + hi) / 2;
    if (Math.abs(next - E) < 1e-14) return next;
    E = next;
  }
  return E;
}
function fromAnomaly(P, Q, a, e, M, n) {
  const E = kepler(M, e), hyper = e > 1;
  const c = hyper ? Math.cosh(E) : Math.cos(E), s = hyper ? Math.sinh(E) : Math.sin(E),
    b = hyper ? -a * Math.sqrt(e * e - 1) : a * Math.sqrt(1 - e * e),
    rate = n / (hyper ? e * c - 1 : 1 - e * c);
  const r = new V().addScaledVector(P, a * (c - e)).addScaledVector(Q, b * s),
    v = new V().addScaledVector(P, (hyper ? a * s : -a * s) * rate).addScaledVector(Q, b * c * rate);
  return place(P, Q, a, e, E, r, v);
}

// Each body's fixed orbital frame, computed once
function frame(body) {
  const o = body.orbit;
  if (o.frame) return o.frame;
  if (o.kind === "kepler") {
    const [i, N, w] = [o.i, o.node, o.peri].map((x) => x * rad),
      c = Math.cos, s = Math.sin;
    const a = o.q / (1 - o.e);
    return (o.frame = {
      P: ecl(c(N) * c(w) - s(N) * s(w) * c(i), s(N) * c(w) + c(N) * s(w) * c(i), s(w) * s(i)),
      Q: ecl(-c(N) * s(w) - s(N) * c(w) * c(i), -s(N) * s(w) + c(N) * c(w) * c(i), c(w) * s(i)),
      a, e: o.e, n: Math.sqrt(GM / Math.abs(a) ** 3),
    });
  }
  let pole, x, L, n, a, k = 0, h = 0;
  if (o.kind === "fit") {
    const f = fitted[body.name];
    [a, n, L, k, h] = f;
    pole = eq({ x: f[5], y: f[6], z: f[7] }).normalize();
  } else if (o.kind === "iau") {
    a = o.a;
    pole = poleOf(o.ra, o.dec);
    L = (o.w0 + 180) * rad;
    n = o.rate * rad;
  } else {
    a = o.a;
    pole = ecl(Math.sin(o.node * rad) * Math.sin(o.i * rad), -Math.cos(o.node * rad) * Math.sin(o.i * rad), Math.cos(o.i * rad));
    L = o.L;
    n = tau / o.P;
    k = o.e;
  }
  // The reference direction is the ascending node on the J2000 equator
  x = eq({ x: 0, y: 0, z: 1 }).cross(pole).normalize();
  let y = new V().crossVectors(pole, x);
  if (n < 0) {
    // Retrograde: mirror the angle so motion is always toward +Q
    n = -n;
    L = -L;
    y.negate();
  }
  const w = Math.atan2(h, k);
  return (o.frame = {
    P: x.clone().multiplyScalar(Math.cos(w)).addScaledVector(y, Math.sin(w)),
    Q: y.clone().multiplyScalar(Math.cos(w)).addScaledVector(x, -Math.sin(w)),
    a: a / AU, e: Math.hypot(k, h), n, M0: L - w,
  });
}

let joveAt, jove;
const stateOf = (s) => [eq({ x: s.x, y: s.y, z: s.z }), eq({ x: s.vx, y: s.vy, z: s.vz })];
export function orbitOf(body, ms) {
  const o = body.orbit, date = new Date(ms);
  switch (o.kind) {
    case "vsop":
      return body.name === "Sun" ? null : fromState(...stateOf(A.HelioState(body.name, date)), GM * (1 + body.gm));
    case "luna":
      return fromState(...stateOf(A.GeoMoonState(date)), GM * (3.0035e-6 + 3.694e-8));
    case "jove":
      if (joveAt !== ms) (jove = A.JupiterMoons(date)), (joveAt = ms);
      return fromState(...stateOf(jove[o.key]), GM * 9.5479e-4);
    case "drift": {
      const u = ecl(Math.cos(o.lat * rad) * Math.cos(o.lon * rad), Math.cos(o.lat * rad) * Math.sin(o.lon * rad), Math.sin(o.lat * rad));
      const r = Math.max(5, o.r + (o.speed * (ms - Date.UTC(2026, 11, 22))) / (365.25 * DAY));
      return { r: u.clone().multiplyScalar(r), v: u.multiplyScalar(o.speed / 365.25), hidden: ms < o.from };
    }
    case "kepler": {
      const f = frame(body);
      return fromAnomaly(f.P, f.Q, f.a, f.e, (f.n * (ms - o.tp)) / DAY, f.n);
    }
    default: {
      const f = frame(body);
      return fromAnomaly(f.P, f.Q, f.a, f.e, f.M0 + (f.n * (ms - J2000)) / DAY, f.n);
    }
  }
}

// Rotation axis and prime meridian → [x, y, z] basis vectors in scene space
export function spinOf(body, ms, parentDir, normal) {
  const date = new Date(ms);
  if (body.orbit.kind === "vsop" || body.name === "Moon") {
    const rot = A.RotationAxis(body.name, date), up = eq(rot.north).normalize();
    let node;
    if (body.name === "Earth") {
      const h = A.SiderealTime(date) * 15 * rad;
      node = eq(A.RotateVector(A.Rotation_EQD_EQJ(date), new A.Vector(Math.cos(h), Math.sin(h), 0, new A.AstroTime(date)))).normalize();
    } else
      node = eq({ x: 0, y: 0, z: 1 }).cross(up).normalize().applyAxisAngle(up, rot.spin * rad);
    return [node, up, new V().crossVectors(node, up)];
  }
  if (body.parent && !body.tumble && !body.spinHours) {
    // Tidally locked: longitude zero faces the planet
    const x = parentDir.clone().normalize(), up = normal.clone().normalize();
    if (body.orbit.rate < 0) up.negate();
    return [x, up, new V().crossVectors(x, up)];
  }
  const up = body.pole ? poleOf(...body.pole) : new V(0.25, 1, 0.12).normalize(),
    turns = ((ms - J2000) / 3600000 / (body.spinHours || 13.7)) % 1,
    x = new V(0, 0, 1).cross(up).normalize().applyAxisAngle(up, turns * tau);
  if (body.tumble) {
    const t = (((ms - J2000) / 3600000 / 31.3) % 1) * tau;
    up.applyAxisAngle(X, t);
    x.applyAxisAngle(X, t);
  }
  return [x, up, new V().crossVectors(x, up)];
}
