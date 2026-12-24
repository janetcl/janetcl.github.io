import * as THREE from "./three.js";
import { sheet } from "./rays.js?v=1";

// The splendid toadfish: no side-on photograph of one out of its burrow exists to skin it with,
// so the body, markings and fins are modelled from field photographs (see skins/CREDITS.md).
// The body is lofted from the line of the mouth (u = 0) to the tail (u = 1); v runs around it from the back.
const { lerp, clamp, smoothstep } = THREE.MathUtils;
//             u     x    half width, above, below
const BODY = [[0, .600, .150, 0, 0], [.012, .618, .158, .013, .014], [.032, .622, .168, .034, .036], [.055, .604, .180, .044, .054], [.085, .565, .194, .070, .064],
  [.135, .490, .212, .112, .080], [.22, .340, .232, .138, .092], [.32, .170, .212, .138, .096], [.45, -.050, .150, .124, .090], [.6, -.270, .100, .104, .076],
  [.75, -.460, .064, .080, .062], [.9, -.610, .034, .056, .046], [1, -.690, .015, .042, .036]];
const EYE = [.135, .085];
const TAU = Math.PI * 2;

function section(u) {
  let i = 0;
  while (i < BODY.length - 2 && BODY[i + 1][0] < u) i++;
  const p = BODY[Math.max(0, i - 1)], a = BODY[i], b = BODY[i + 1], q = BODY[Math.min(BODY.length - 1, i + 2)];
  const h = b[0] - a[0], t = clamp((u - a[0]) / h, 0, 1), t2 = t * t, t3 = t2 * t;
  // Limited slopes, so the lips keep their roll without overshooting.
  const slope = (l, m, r, k) => { const s = (m[k] - l[k]) / (m[0] - l[0] || 1), e = (r[k] - m[k]) / (r[0] - m[0] || 1); return l === m ? e : m === r ? s : s * e <= 0 ? 0 : 2 * s * e / (s + e); };
  return [1, 2, 3, 4].map((k) => (2 * t3 - 3 * t2 + 1) * a[k] + (t3 - 2 * t2 + t) * h * slope(p, a, b, k) + (3 * t2 - 2 * t3) * b[k] + (t3 - t2) * h * slope(a, b, q, k));
}

function skinAt(u, v) {
  const [x, w, up, down] = section(u), a = v * TAU, c = Math.cos(a), s = Math.sin(a);
  const z = w * Math.sign(s) * Math.abs(s) ** .82, face = 1 - smoothstep(u, 0, .21);
  // The jaw is a wide arc that droops at its corners.
  const p = [x - 5.2 * z * z * face, (c > 0 ? up * c ** .85 : -down * (-c) ** .72) - 2.6 * z * z * (1 - smoothstep(u, 0, .13)) + .008 * face, z];
  const side = Math.min(v, 1 - v), brow = Math.exp(-(((u - EYE[0]) / .034) ** 2 + ((side - EYE[1]) / .042) ** 2));
  p[1] += .024 * brow;
  return p;
}

let skin, fins;
function textures() {
  if (skin) return;
  skin = new THREE.TextureLoader().load("skins/splendidToadfish.webp");
  skin.colorSpace = THREE.SRGBColorSpace; skin.anisotropy = 8; skin.wrapT = THREE.RepeatWrapping;
  // Fin, from its root (left) to its edge (right): rayed grey, a black band, then yellow.
  const c = document.createElement("canvas"); c.width = 256; c.height = 512;
  const g = c.getContext("2d"), shade = g.createLinearGradient(0, 0, 256, 0);
  for (const [at, tint] of [[0, "#4a4956"], [.35, "#5b5a68"], [.5, "#3a3945"], [.58, "#0b0a10"], [.68, "#0b0a10"], [.72, "#b8930a"], [.86, "#e3bd12"], [1, "#efd23c"]]) shade.addColorStop(at, tint);
  g.fillStyle = shade; g.fillRect(0, 0, 256, 512);
  for (let y = 4; y < 512; y += 16) {
    const wave = Math.sin(y * .05) * 3;
    g.fillStyle = "rgba(205,205,222,.34)"; g.fillRect(0, y + wave, 150, 3);
    g.fillStyle = "rgba(8,7,12,.36)"; g.fillRect(0, y + 8 + wave, 170, 4);
    g.fillStyle = "rgba(255,240,150,.4)"; g.fillRect(180, y + wave, 76, 2.5);
    g.fillStyle = "rgba(96,70,0,.26)"; g.fillRect(180, y + 8 + wave, 76, 4);
  }
  fins = new THREE.CanvasTexture(c);
  fins.colorSpace = THREE.SRGBColorSpace; fins.anisotropy = 8; fins.wrapT = THREE.RepeatWrapping;
}

export function buildToadfish() {
  textures();
  const root = new THREE.Group(), moving = [];
  const matte = { roughness: .72, envMapIntensity: .4 };
  const skinMat = new THREE.MeshStandardMaterial({ map: skin, ...matte });
  const finMat = new THREE.MeshStandardMaterial({ map: fins, side: THREE.DoubleSide, ...matte });
  const whisker = new THREE.MeshStandardMaterial({ vertexColors: true, ...matte });
  const add = (g, m, parent = root) => { const mesh = new THREE.Mesh(g, m); parent.add(mesh); return mesh; };
  const bends = (mesh) => { moving.push([mesh.geometry, mesh.geometry.attributes.position.array.slice()]); return mesh; };

  const AROUND = 72, ALONG = 84;
  const body = sheet(ALONG, AROUND, (i, j) => { const u = i ** 1.35; return { pos: skinAt(u, j), tex: [u, 1 - j] }; }, true);
  const n = body.attributes.normal;
  for (let i = 0; i <= ALONG; i++) { // one surface across the seam along the back
    const a = i * (AROUND + 1), b = a + AROUND, v = new THREE.Vector3(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), 0).normalize();
    n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z);
  }
  bends(add(body, skinMat));

  // Long, low fins above and below run back to a rounded tail.
  const ribbon = (from, to, v, tall, sign) => bends(add(sheet(56, 5, (i, j) => {
    const u = lerp(from, to, i), [x, y, z] = skinAt(u, v), h = tall * Math.min(1, i / .1) ** .6 * (1 - .35 * smoothstep(i, .8, 1));
    return { pos: [x - j * .035, y - sign * .012 + sign * (h + .012 + .004 * Math.sin(i * 95)) * j, z + .010 * j * Math.sin(i * 34)], tex: [.5 + .5 * j, i * 3] };
  }), finMat));
  ribbon(.36, .985, 0, .088, 1);
  ribbon(.56, .985, .5, .062, -1);
  bends(add(sheet(20, 8, (i, j) => {
    const a = lerp(-1.25, 1.25, i), r = lerp(.012, .165 - .02 * Math.abs(i - .5), j);
    return { pos: [-.672 - Math.cos(a) * r, .003 + Math.sin(a) * (r * .72 + .02 * (1 - j)), .006 * j * Math.sin(i * 30)], tex: [j, i * 1.4] };
  }), finMat));

  // Broad pectorals stand out behind the head; small pelvics prop up the throat.
  const paddles = [];
  for (const side of [-1, 1]) {
    const fan = (reach, open, parent) => add(sheet(28, 8, (i, j) => {
      const a = lerp(-open, open, i), r = reach * lerp(.12, 1 + .025 * Math.sin(i * 60), j) * (1 - .1 * Math.abs(i * 2 - 1) ** 3);
      return { pos: [-.35 * r * Math.cos(a), Math.sin(a) * r, side * (Math.cos(a) * r + .012 * j * Math.sin(i * 44))], tex: [j, i * 2.4] };
    }), finMat, parent);
    const arm = new THREE.Group(), [x, y, z] = skinAt(.36, side > 0 ? .29 : .71);
    arm.position.set(x, y, z * .93); arm.userData.side = side; root.add(arm); paddles.push(arm);
    fan(.2, 1.2, arm);
    const prop = new THREE.Group(); prop.position.set(.27, -.085, side * .1); prop.rotation.x = side * .35; root.add(prop);
    fan(.085, .6, prop);

    // Eye: a bronze iris in a dark socket.
    const [ex, ey, ez] = skinAt(EYE[0], side > 0 ? EYE[1] : 1 - EYE[1]);
    const eye = new THREE.Group(); eye.position.set(ex, ey - .013, ez); eye.lookAt(ex + .55, ey + .42, ez + side * .62); root.add(eye);
    const ball = add(new THREE.SphereGeometry(.0275, 32, 24), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .14, envMapIntensity: 1 }), eye);
    const at = ball.geometry.attributes.position, tones = [];
    for (let i = 0; i < at.count; i++) {
      const off = Math.acos(clamp(at.getZ(i) / .0275, -1, 1)), turn = Math.atan2(at.getY(i), at.getX(i));
      tones.push(...(off < .42 ? [.004, .004, .006] : off < .82 ? [.30, .17, .075] : Math.sin(turn * 11) > 0 ? [.40, .37, .34] : [.02, .018, .024]));
    }
    ball.geometry.setAttribute("color", new THREE.Float32BufferAttribute(tones, 3));
  }

  // A beard of fleshy barbels along the lower jaw, with longer ones at the corners of the mouth.
  const barbel = (u, v, long, thick, lift = 0) => {
    const [x, y, z] = skinAt(u, v), out = new THREE.Vector3(.75 - Math.abs(z) * 2.2, -.42 + lift, z * 5.2).normalize();
    const base = new THREE.Vector3(x, y, z).addScaledVector(out, -.012), curl = Math.sin(v * 91) * .22;
    const tip = base.clone().addScaledVector(out, long).add(new THREE.Vector3(0, long * (.24 + curl * .5), long * curl));
    const mid = base.clone().addScaledVector(out, long * .55);
    const curve = new THREE.QuadraticBezierCurve3(base, mid, tip), c = new THREE.Vector3(), t = new THREE.Vector3(), p = new THREE.Vector3(), q = new THREE.Vector3();
    add(sheet(12, 7, (i, j) => {
      curve.getPoint(i, c); curve.getTangent(i, t);
      p.set(0, 1, 0).cross(t).normalize(); q.crossVectors(t, p);
      const a = j * TAU, r = thick * (1 - i) ** .8 + .0007;
      return { pos: c.clone().addScaledVector(p, Math.cos(a) * r * .75).addScaledVector(q, Math.sin(a) * r).toArray(), shade: [lerp(.13, .24, i), lerp(.115, .20, i), lerp(.16, .31, i)] };
    }), whisker);
  };
  for (let k = 0; k < 17; k++) {
    const s = k / 8 - 1, a = Math.abs(s);
    barbel(.052 + .012 * (k % 2), .5 + s * .225, lerp(.085, .125, a) * (k % 2 ? .75 : 1), .0088);
  }
  for (const side of [-1, 1]) {
    const v = (a) => side > 0 ? a : 1 - a;
    barbel(.045, v(.245), .19, .013, .3); barbel(.06, v(.225), .1, .008, .62);
    barbel(.2, v(.31), .06, .007, .2); barbel(.29, v(.3), .05, .006, .2);
  }

  const animate = (time, dt, paused) => {
    if (paused) return;
    for (const arm of paddles) {
      const s = arm.userData.side;
      arm.rotation.set(s * .08 * Math.sin(time * .9 + s), s * (.12 * Math.sin(time * 1.3 + s) - .15), 0);
    }
    // The head rests on the sand while the tail sways slowly.
    for (const [g, rest] of moving) {
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const back = Math.max(0, .1 - rest[i * 3]);
        p.setZ(i, rest[i * 3 + 2] + back * back * (.24 * Math.sin(time * .8 - back * 2.2) + .16));
      }
      p.needsUpdate = true;
    }
  };
  for (const [g] of moving) if (g !== body) g.computeVertexNormals();
  animate(1, 0, false);
  return { group: root, animate };
}
