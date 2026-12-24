import * as THREE from "./three.js";

// Rays skinned with licensed field photographs, one of the back and one of the belly, both
// flattened onto the outline below (see skins/CREDITS.md). Units are shares of the wingspan:
// x runs forward from mid-body and z out along the right wing. A skin covers `deep` spans of x from `front` back.
const KINDS = {
  mantaRay: {
    front: .22, deep: .48047,
    lead: [[0, .205], [.05, .203], [.09, .195], [.115, .178], [.135, .15], [.155, .11], [.19, .092], [.25, .07], [.32, .035], [.4, -.02], [.46, -.075], [.5, -.125]],
    trail: [[0, -.25], [.03, -.245], [.06, -.225], [.12, -.2], [.2, -.155], [.3, -.112], [.4, -.098], [.46, -.108], [.5, -.127]],
    // Half thickness along the span, above and below, and how far the lips part.
    above: [[0, .05], [.06, .046], [.12, .034], [.2, .017], [.32, .0085], [.5, .0015]],
    below: [[0, .04], [.08, .038], [.13, .028], [.2, .014], [.32, .007], [.5, .0012]],
    lips: { half: .112, up: .016, down: .024 },
    tail: { from: -.236, length: .46, thick: .0062 }, beat: 1.6,
    eye: [.157, -.001, .1295, .0085], fin: [-.186, .012, 1],
  },
  eagleRay: {
    front: .3, deep: .6,
    lead: [[0, .288], [.02, .282], [.04, .274], [.06, .258], [.075, .235], [.09, .2], [.105, .19], [.13, .182], [.17, .172], [.22, .16], [.28, .145], [.34, .128], [.4, .108], [.45, .084], [.48, .062], [.5, .04]],
    trail: [[0, -.275], [.02, -.278], [.04, -.285], [.06, -.285], [.075, -.272], [.09, -.245], [.105, -.23], [.13, -.222], [.17, -.2], [.22, -.165], [.28, -.115], [.34, -.066], [.4, -.023], [.45, .003], [.48, .018], [.5, .033]],
    above: [[0, .056], [.03, .053], [.06, .044], [.085, .034], [.13, .025], [.2, .0155], [.32, .008], [.5, .0015]],
    below: [[0, .036], [.05, .032], [.085, .026], [.13, .02], [.2, .012], [.32, .0065], [.5, .0012]],
    tail: { from: -.225, length: 1.25, thick: .0085 }, beat: 2.1,
    eye: [.212, .004, .083, .0085], fin: [-.235, .014, .7],
  },
};
KINDS.atlanticRay = KINDS.eagleRay;

// Smooth curve through [x, y] points that never overshoots them.
function through(points) {
  const n = points.length, slope = [], m = [];
  for (let i = 0; i < n - 1; i++) slope.push((points[i + 1][1] - points[i][1]) / (points[i + 1][0] - points[i][0]));
  for (let i = 0; i < n; i++) {
    const a = slope[i - 1], b = slope[i];
    m.push(i === 0 ? b * (points[0][0] === 0 ? 0 : 1) : i === n - 1 ? a : a * b <= 0 ? 0 : 2 * a * b / (a + b));
  }
  return (x) => {
    let i = 0;
    while (i < n - 2 && x > points[i + 1][0]) i++;
    const h = points[i + 1][0] - points[i][0], u = Math.min(1, Math.max(0, (x - points[i][0]) / h)), v = 1 - u;
    return points[i][1] * v * v * (1 + 2 * u) + points[i + 1][1] * u * u * (3 - 2 * u) + h * u * v * (v * m[i] - u * m[i + 1]);
  };
}

const skins = new Map();
function skinOf(id) {
  if (!skins.has(id)) {
    let done;
    const ready = new Promise((resolve) => { done = resolve; });
    const back = new THREE.TextureLoader().load(`skins/${id}.webp?v=1`, () => { belly.needsUpdate = true; done(); }, undefined, done);
    back.colorSpace = THREE.SRGBColorSpace;
    back.anisotropy = 8;
    back.repeat.set(1, 0.5);
    back.offset.set(0, 0.5);
    const belly = back.clone();
    belly.offset.set(0, 0);
    skins.set(id, { back, belly, ready });
  }
  return skins.get(id);
}
export const hasRaySkin = (id) => id in KINDS;
export const loadRaySkin = (id) => skinOf(id).ready;

const { lerp, clamp, smoothstep } = THREE.MathUtils;

// Triangles over a grid of points, (rows + 1) by (cols + 1).
export function sheet(rows, cols, at, flip) {
  const p = [], uv = [], tone = [], index = [];
  for (let i = 0; i <= rows; i++) for (let j = 0; j <= cols; j++) {
    const { pos, tex = [0, 0], shade } = at(i / rows, j / cols, i, j);
    p.push(...pos); uv.push(...tex);
    if (shade) tone.push(...shade);
    if (i < rows && j < cols) {
      const a = i * (cols + 1) + j, b = a + cols + 1;
      if (flip) index.push(a, b, a + 1, a + 1, b, b + 1); else index.push(a, a + 1, b, a + 1, b + 1, b);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  if (tone.length) g.setAttribute("color", new THREE.Float32BufferAttribute(tone, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

export function buildPhotoRay(sp) {
  const kind = KINDS[sp.id], { back, belly } = skinOf(sp.id), span = sp.visual.wingspan;
  const lead = through(kind.lead), trail = through(kind.trail), above = through(kind.above), below = through(kind.below);
  const { half, up, down } = kind.lips || { half: 0, up: 0, down: 0 };
  const root = new THREE.Group();
  root.scale.setScalar(span);

  const skin = { roughness: .62, envMapIntensity: .5 };
  const backMat = new THREE.MeshStandardMaterial({ map: back, bumpMap: back, bumpScale: .4, ...skin });
  const bellyMat = new THREE.MeshStandardMaterial({ map: belly, bumpMap: belly, bumpScale: 1.2, ...skin });
  const tinted = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, ...skin });

  // How far the mouth stands open at this distance from the middle.
  const gape = (a) => half ? Math.sqrt(Math.max(0, 1 - (a / half) ** 2)) : 0;
  const ACROSS = 84, ALONG = 26;
  // More points over the head, where the outline turns quickly.
  const spanAt = (i) => { const w = i / ACROSS * 2 - 1, a = Math.abs(w); return Math.sign(w) * (a * .62 + .38 * a ** 2.4) / 2; };
  const face = (under) => (_, v, i) => {
    const z = spanAt(i), a = Math.abs(z), front = lead(a), rear = trail(a), t = v ** 1.5, x = lerp(front, rear, t);
    const thick = (under ? below : above)(a), lip = (under ? down : up) * gape(a);
    // Fullest over the shoulders, then easing down to the trailing edge.
    const hump = Math.sin(Math.PI * t ** .52) ** .8 * thick;
    const y = hump + lip * (1 - smoothstep(t, 0, .5)) + .0006;
    return { pos: [x, under ? -y : y, z], tex: [z + .5, 1 - (kind.front - x) / kind.deep] };
  };
  const top = sheet(ACROSS, ALONG, face(false)), under = sheet(ACROSS, ALONG, face(true), true);
  // Inside the open mouth: pale lips, then dark.
  const throat = sheet(24, 10, (u, v) => {
    const z = (u * 2 - 1) * half * .995, a = Math.abs(z), g = gape(a), deep = Math.sin(Math.PI * v) ** .6;
    const pale = .75 * (1 - smoothstep(deep, .1, .62));
    return { pos: [lead(a) - .085 * g * deep, lerp(up * g + .0006, -down * g - .0006, v), z * (1 - .12 * deep)], shade: [.015 + pale, .017 + pale, .02 + pale] };
  });
  // The paddles either side of the mouth, unrolled to steer plankton in: dark outside, pale within.
  const paddle = (side) => {
    const spine = new THREE.CatmullRomCurve3([[.166, -.004, .121], [.2, -.012, .131], [.25, -.026, .127], [.29, -.042, .102], [.31, -.054, .068]].map(([x, y, z]) => new THREE.Vector3(x, y, z * side)));
    const c = new THREE.Vector3(), along = new THREE.Vector3(), wide = new THREE.Vector3(), out = new THREE.Vector3();
    const width = through([[0, .021], [.2, .017], [.45, .021], [.75, .025], [.92, .018], [1, .002]]);
    return sheet(22, 14, (u, v) => {
      spine.getPoint(u, c); spine.getTangent(u, along);
      // The blade starts upright at the cheek and turns to face down and inward.
      const turn = lerp(.15, .95, smoothstep(u, 0, .7));
      wide.set(0, Math.cos(turn), -Math.sin(turn) * side).addScaledVector(along, -(Math.cos(turn) * along.y - Math.sin(turn) * side * along.z)).normalize();
      out.crossVectors(along, wide).multiplyScalar(side); // away from the mouth
      const q = v * Math.PI * 2, w = width(u);
      const pos = c.clone().addScaledVector(wide, Math.cos(q) * w).addScaledVector(out, Math.sin(q) * (.0035 + .006 * (1 - u) ** 3));
      const inner = smoothstep(-Math.sin(q), -.1, .35) * (1 - .25 * smoothstep(u, .5, 1));
      return { pos: pos.toArray(), shade: [lerp(.013, .72, inner), lerp(.014, .74, inner), lerp(.018, .72, inner)] };
    });
  };
  const limb = (points, tall, thin, rings = 26, tone = () => [.012, .013, .016]) => {
    const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
    const c = new THREE.Vector3(), along = new THREE.Vector3(), out = new THREE.Vector3(), upward = new THREE.Vector3();
    return sheet(rings, 9, (u, v) => {
      curve.getPoint(u, c); curve.getTangent(u, along);
      out.set(0, 1, 0).cross(along).normalize(); upward.crossVectors(along, out);
      const q = v * Math.PI * 2;
      return { pos: c.clone().addScaledVector(upward, Math.cos(q) * tall(u)).addScaledVector(out, Math.sin(q) * thin(u)).toArray(), shade: tone(u) };
    });
  };

  const add = (g, m) => { const mesh = new THREE.Mesh(g, m); root.add(mesh); return mesh; };
  const wings = [add(top, backMat), add(under, bellyMat)];
  if (half) add(throat, tinted);
  for (const side of [-1, 1]) {
    if (half) add(paddle(side), tinted);
    const eye = add(new THREE.SphereGeometry(kind.eye[3], 16, 12), new THREE.MeshStandardMaterial({ color: 0x050608, roughness: .1, envMapIntensity: 1.2 }));
    eye.position.set(kind.eye[0], kind.eye[1], side * kind.eye[2]);
    eye.scale.z = .7;
    // Pelvic fins at the root of the tail. An eagle ray's are part of its outline.
    if (half) add(limb([[-.215, -.004, side * .012], [-.245, -.006, side * .024], [-.272, -.007, side * .03]], (u) => .003 * (1 - u) + .0006, (u) => .013 * Math.sqrt(1 - u ** 3) + .0004, 8, () => [.09, .092, .096]), tinted);
  }
  const { from, length, thick } = kind.tail;
  const tail = add(limb([[from + .03, .004, 0], [from - length * .3, .002, 0], [from - length * .7, 0, 0], [from - length, 0, 0]], (u) => thick * (1 - u) ** .8 + .0009, (u) => thick * (1 - u) ** .8 + .0009, 40), tinted);
  // A small fin rides the root of the tail.
  const [finX, finY, big] = kind.fin;
  add(sheet(8, 6, (u, v) => ({ pos: [finX - (.034 * u + .03 * v ** .8) * big, finY + (.034 * v * Math.sin(Math.PI * (.12 + .8 * u)) ** .6 - .008 * u) * big, 0], shade: [.013, .014, .017] })), tinted);

  const flex = wings.map((mesh) => [mesh.geometry, mesh.geometry.attributes.position.array.slice()]);
  const tailRest = tail.geometry.attributes.position.array.slice();
  const animate = (t, dt, paused) => {
    if (paused) return;
    const beat = t * kind.beat;
    for (const [g, rest] of flex) {
      const at = g.attributes.position;
      for (let i = 0; i < at.count; i++) {
        const x = rest[i * 3], y = rest[i * 3 + 1], z = rest[i * 3 + 2], a = Math.max(0, (Math.abs(z) - .1) / .4);
        // The stroke starts at the shoulder and reaches the tip and trailing edge later.
        const swing = beat - a * 1.25 + x * 2.4, reach = a ** 1.45;
        at.setXYZ(i, x - .02 * reach * Math.cos(swing), y + .15 * reach * Math.sin(swing) + .035 * a * a, z * (1 - .09 * a * a * Math.abs(Math.sin(beat - a))));
      }
      at.needsUpdate = true;
      g.computeVertexNormals();
    }
    // Light carries on around the edge from back to belly.
    const [n, m] = wings.map((mesh) => mesh.geometry.attributes.normal), row = ALONG + 1;
    for (let i = 0; i <= ACROSS; i++) for (const j of Math.abs(spanAt(i)) < half ? [ALONG] : [0, ALONG]) {
      const k = i * row + j, x = n.getX(k) + m.getX(k), y = (n.getY(k) + m.getY(k)) * .5, z = n.getZ(k) + m.getZ(k), s = 1 / (Math.hypot(x, y, z) || 1);
      n.setXYZ(k, x * s, y * s + .35, z * s); m.setXYZ(k, x * s, y * s - .35, z * s);
    }
    const p = tail.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const along = Math.max(0, from - tailRest[i * 3]) / length;
      p.setXYZ(i, tailRest[i * 3], tailRest[i * 3 + 1] - Math.sin(beat - along * 2.4) * .03 * along, tailRest[i * 3 + 2] + Math.sin(t * .6 - along * 2) * .035 * along);
    }
    p.needsUpdate = true;
    root.position.y = -Math.sin(beat - .4) * .016 * span;
  };
  animate(1, 0, false);
  return { group: root, animate };
}
