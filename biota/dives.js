// What each dive site is like: how deep it sits, how the reef is shaped, what grows on it and
// the colour of its water. The builders below make the parts that only some sites have.
import * as THREE from "./three.js";
import { seabedHeightAt, rimAt } from "./creatures3d.js?v=60";

// base / canopy: coral scans (see CORAL_SCANS) for the massive foundations and what grows on them.
// relief, width: height of the reef and half the width of the sand channel through it.
// surface: height of the water's surface over the diver's world (the sand is near -2.85).
// edge: a drop-off on the right at x, falling `drop` metres. rise: a reef wall on the left.
// A long `run` makes a slope of it. face: what grows on the cliff, if not the canopy corals.
// tint: how much colour the corals keep, 0 to 1.
export const PLACES = {
  // Shallow lava shelf inside a breakwater.
  "kahaluu-bay": { base: [0], canopy: [1], relief: .66, width: 2.7, stone: 0x64594e, gravel: .17, rounded: true, absorb: .42 },
  // Flooded tuff cone: pale sand pockets between low, scattered heads.
  "hanauma-bay": { base: [0], canopy: [1], relief: .6, width: 2.7, stone: 0xb49d78, gravel: .02, absorb: .42, surface: 4.2,
    water: [0x40d8c1, 0x086e82, 0xeadbb4], opening: ["parrotfish", "convictTang"] },
  // A shelf carpeted in finger and lobe coral that falls away into deep blue.
  "kealakekua-bay": { base: [0], canopy: [0, 1], relief: 1.05, width: 1.9, stone: 0x625b50, gravel: .2, surface: 5.4, haze: .8, carpet: 26,
    edge: { x: 4.4, drop: 11, run: 1.6 }, water: [0x269bc9, 0x084773, 0xaba290], opening: ["yellowTang", "longnoseButterfly"] },
  // Inside the crescent: sand, basalt boulders and coral, sloping to the crater mouth.
  "molokini-crater": { base: [0], canopy: [1], relief: .85, width: 2.5, stone: 0x766155, gravel: .19, surface: 7, haze: .5, boulders: 9,
    edge: { x: 3.4, drop: 7, run: 7.5 }, water: [0x3eabcf, 0x063969, 0x968d82], opening: ["durgon", "millet"] },
  // Rocky, uneven bottom after dark, lit from a crate of lights on the sea floor.
  "kona-manta": { base: [0], canopy: [1], relief: .5, width: 3.9, stone: 0x554d4a, gravel: .3, surface: 6.5, sunlit: .07, haze: 1.1, boulders: 15, lamp: true,
    water: [0x0f2644, 0x071328, 0x738199], opening: ["snapper"] },
  // Current-fed slopes crowded with hard coral, sea fans and barrel sponges.
  "raja-ampat": { base: [], canopy: [], relief: 1.0, width: 1.95, stone: 0xb99f75, gravel: .1, surface: 6, shade: .8, blocks: 40, crust: [0x8a7a8a, 0x8f8a62, 0xa8826c], coat: "reef", garden: 1, fans: 16, barrels: 4, tint: .6,
    water: [0x5cdda5, 0x096b71, 0xc9bda1], opening: ["batfish", "clownTrigger"] },
  // Bommies on bright sand, capped with plate and staghorn coral.
  "great-barrier-reef": { base: [], canopy: [], relief: 1.05, width: 2.3, stone: 0xcfba93, gravel: .02, surface: 5.4, shade: .7, blocks: 34, crust: [0xa39a8a, 0x9a9468, 0xa88f78], coat: "reef", fans: 5, tint: .6,
    garden: { // thickets of blue-tipped staghorn and broad tables, few soft corals
      tips: [.42, .48, .74],
      staghorn: { count: 260, sizes: [.55, 1.3], tight: .42, patches: 1, tints: [0x9c8048, 0x74809c, 0x9a8a5c, 0x8a7f92, 0xa67e4c] },
      table: { count: 60, sizes: [.7, 1.65], tints: [0x8f7d4e, 0x7c8a6c, 0x8a6f52, 0x7f7a96] },
      boulder: { count: 70, sizes: [.4, 1.35], tints: [0x9c8a5c, 0x858052, 0x94765c, 0x8a7f88] },
      bush: { count: 300, tints: [0xc88a90, 0xb8924e, 0x8d96b4, 0xa39a62, 0xb890b4] },
      cabbage: { count: 44, tints: [0x9c8e4a, 0x80905c, 0x9a7056] },
      softTree: { count: 40 }, featherStar: { count: 40 }, anemone: { count: 22 }, leather: { count: 46 }, clam: { count: 13 },
    },
    water: [0x3fd2cd, 0x065673, 0xefdda7], opening: ["regalTang", "batfish"] },
  // A low outer reef on white sand beside a channel to the open ocean.
  "maldives-ari": { base: [], canopy: [], relief: .8, width: 2.7, stone: 0xdac7a8, gravel: -.02, surface: 7, shade: .7, blocks: 28, crust: [0xa8a094, 0x9c9874, 0xa8937e], coat: "reef", fans: 6, tint: .5,
    garden: { // tables above all, on white sand
      tips: [.60, .52, .70],
      table: { count: 90, sizes: [.6, 1.6], tight: .5, tints: [0x94805a, 0x8a8f78, 0x9c7a5c, 0x857c92] },
      staghorn: { count: 110, patches: 1, tints: [0xa88a58, 0x8a86a0, 0x9c9868] },
      boulder: { count: 90, sizes: [.3, 1.2], tints: [0xa08c62, 0x8a8660, 0x9a7a62, 0x93858f] },
      bush: { count: 260, tints: [0xc8929a, 0xbc9a5e, 0x989cb4, 0xb494b4] }, brain: { count: 40 }, cabbage: { count: 24 },
      softTree: { count: 60, tints: [0x9a5ab0, 0xd8708a, 0x6a6fc0] }, featherStar: { count: 50 }, anemone: { count: 34, tints: [0xa8925a, 0xa0709a, 0x8aa070] }, clam: { count: 7, sizes: [.3, .55] },
    },
    edge: { x: 4, drop: 7.5, run: 6.5 }, water: [0x5fe4db, 0x066580, 0xfff5d8], opening: ["redtooth", "moorishIdol"] },
  // A deep plateau of low coral ending at a sheer wall, where the current brings the hunters.
  "palau-blue-corner": { base: [], canopy: [], relief: .62, width: 1.9, stone: 0xb5a993, gravel: .2, surface: 13, haze: .7, shade: .8, blocks: 40, crust: [0x8f8894, 0x8c8a68, 0x9a806c], coat: "reef", fans: 34, tint: .45,
    garden: { // current-swept: low, tough corals on top, fans and soft corals over the lip
      table: { count: 26, sizes: [.4, .9] }, staghorn: { count: 60, sizes: [.35, .7] },
      boulder: { count: 110, sizes: [.25, .8] }, brain: { count: 70, sizes: [.25, .6] }, bush: { count: 420, sizes: [.2, .5], tints: [0xb8747c, 0xa8864a, 0x8087a4, 0x8c9266, 0xa8664c] },
      cabbage: { count: 60, sizes: [.35, .8] }, leather: { count: 60, sizes: [.3, .7] }, softTree: { count: 180, tints: [0xc04a78, 0xd8843a, 0x8a4ab0, 0xd8c060] },
      featherStar: { count: 80 }, anemone: { count: 14 }, barrel: { count: 6, sizes: [.4, .8] },
    },
    edge: { x: 2.9, drop: 14, run: .9 }, water: [0x298fca, 0x083667, 0x99958d], opening: ["napoleonWrasse", "moorishIdol"] },
  // A narrow ledge on the side of a sea mount: reef wall above, abyss below.
  "sipadan": { base: [], canopy: [], relief: .9, width: 1.8, stone: 0xbcab84, gravel: .06, surface: 7.5, haze: 1.05, absorb: .8, shade: .95, mute: .2, blocks: 30, crust: [0x8c8490, 0x8a8c62, 0x9c8068], coat: "reef", fans: 44, tint: .55,
    garden: { // plates stacked down the wall among fans, soft corals and barrel sponges
      cabbage: { count: 130, sizes: [.3, .75], tints: [0x7a6a3e, 0x5c6a48, 0x785640, 0x64584e] },
      table: { count: 40, sizes: [.6, 1.4] }, boulder: { count: 90, sizes: [.3, .95] }, brain: { count: 40 }, staghorn: { count: 70 },
      bush: { count: 380, tints: [0x9c7a74, 0x9a8258, 0x7a8294, 0x868a66, 0x94694e, 0x8c7c8c] }, softTree: { count: 170, sizes: [.25, .7], tints: [0xb04050, 0xa85238, 0x84446e, 0xb07c48, 0x942f3a] }, leather: { count: 40 }, featherStar: { count: 90 }, anemone: { count: 14 }, barrel: { count: 11 },
    },
    edge: { x: 2.7, drop: 14, run: .8 }, rise: { x: -4.4, top: 4.2 }, water: [0x31c7bf, 0x084e68, 0xc1b698], opening: ["batfish", "moorishIdol"] },
  // Bare volcanic blocks on a shelf, then nothing but blue.
  "galapagos-darwin": { base: [], canopy: [], relief: 1.5, width: 1.7, stone: 0xa89684, gravel: .35, surface: 11, haze: 1.5, absorb: 1, shade: 1, silt: 2, sunlit: .9, blocks: 44, crust: [0x8d877a, 0x6d6a4c, 0x7a6257], coat: "lava",
    understory: 520, weeds: [0x3b3316, 0x4a3a1c, 0x5b3a35], barnacles: 260, urchins: 46,
    edge: { x: 3.1, drop: 13, run: 1.1 }, water: [0x438e99, 0x103b4d, 0x6f685a], opening: ["king", "yellowtail"] },
  // Coral buttresses hung with sponges and fans, with white sand between.
  "cozumel-palancar": { base: [], canopy: [], relief: 1.1, width: 1.8, stone: 0xb9a184, gravel: .0, surface: 10, haze: .75, shade: .85, mute: .12, blocks: 34, crust: [0x8c7c70, 0x8a8260, 0xa07a5c], coat: "reef", fans: 84, purple: true, tint: .8,
    garden: { // the Caribbean: sponges, sea rods and purple fans over mounds of star and brain coral
      table: { count: 0 }, staghorn: { count: 0 }, softTree: { count: 0 }, featherStar: { count: 12, tints: [0xb08a2a, 0x4a4238] },
      barrel: { count: 11, sizes: [.5, 1.3], tints: [0x94583e, 0x86604a, 0xa06a50] }, tubes: { count: 110, sizes: [.35, 1], tints: [0xa8883c, 0x80587e, 0x9c7440, 0x706484] },
      ear: { count: 46, sizes: [.35, .8], tints: [0xc0602a, 0xa8502c, 0xb8783c] }, rope: { count: 110, sizes: [.35, .85], tints: [0x9c2c2a, 0x7c3c64, 0x8c5c34, 0xb04c28] }, rods: { count: 130, sizes: [.55, 1.15], tints: [0x8c7450, 0x7a5a80, 0x968458, 0x6e6448] },
      boulder: { count: 110, sizes: [.3, 1.15], tints: [0x86744a, 0x747050, 0x8c6c4c, 0x7c7254] }, brain: { count: 70, sizes: [.3, .85], tints: [0x8c7a44, 0x74784e, 0x90724a] },
      cabbage: { count: 120, sizes: [.25, .65], tints: [0x86683a, 0x74603c, 0x707246] }, bush: { count: 260, tints: [0x9c8444, 0x867c58, 0xa07448, 0x887488] }, anemone: { count: 14, tints: [0x8a8a6a, 0x8a6a7c] },
    },
    edge: { x: 3, drop: 13, run: 1 }, rise: { x: -4.4, top: 4.6 }, water: [0x57daf3, 0x0e4782, 0xe5ddbf], opening: ["frenchAngelfish", "grunt"] },
  // Granite reef under a canopy of giant kelp.
  "monterey-bay": { base: [], canopy: [], relief: 1.25, width: 1.7, stone: 0x8d8574, gravel: .3, surface: 7.5, haze: 1.1, blocks: 42, kelp: 40, understory: 420, crust: [0xa8606b, 0x9a5a2e, 0xb5485a],
    opening: ["garibaldi", "blacksmith"] },
  // A sunlit wall of coral dropping straight into sapphire water.
  "ras-mohammed": { base: [], canopy: [], relief: .95, width: 1.8, stone: 0xd6ac86, gravel: .06, surface: 8, haze: .6, shade: .75, blocks: 30, crust: [0x9c8a8c, 0xa08c62, 0xb08468], coat: "reef", fans: 26, tint: .65,
    garden: { // walls ablaze with soft coral
      softTree: { count: 420, sizes: [.28, .95], tight: .42, tints: [0xe03a5a, 0xf06a3a, 0xc83a90, 0xf08a6a, 0xa83aa0, 0xe8a03a] },
      table: { count: 40, sizes: [.6, 1.4], tints: [0x9a8450, 0x8c7a8c, 0x9c7048] }, staghorn: { count: 80, tints: [0xb8883c, 0xa87850, 0x8c80a0] },
      boulder: { count: 80, sizes: [.3, 1] }, brain: { count: 50 }, bush: { count: 340, tints: [0xc87a88, 0xc0883c, 0xb8664c, 0xa07ab0] },
      cabbage: { count: 60, tints: [0xb08a3c, 0x9c7a48, 0x8c8a58] }, leather: { count: 40 }, featherStar: { count: 60 }, anemone: { count: 26, tints: [0xb0985a, 0xb07a8a, 0x90a86a] }, clam: { count: 5, sizes: [.25, .45] },
    },
    edge: { x: 2.8, drop: 14, run: .8 }, rise: { x: -4.4, top: 5 }, water: [0x45c9e3, 0x0d4980, 0xe1b688], opening: ["anthias", "batfish"] },
};

const growth = [0x9a5148, 0x8a7a3c, 0x76506e, 0xa8743a, 0x55694c].map((c) => new THREE.Color(c));
const rand = (a, b) => a + Math.random() * (b - a);
const hash = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
function noise(x, y, z) {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z);
  const s = (t) => t * t * (3 - 2 * t), u = s(x - i), v = s(y - j), w = s(z - k), mix = (a, b, t) => a + (b - a) * t;
  const at = (a, b, c) => hash(i + a, j + b, k + c);
  return mix(mix(mix(at(0, 0, 0), at(1, 0, 0), u), mix(at(0, 1, 0), at(1, 1, 0), u), v),
    mix(mix(at(0, 0, 1), at(1, 0, 1), u), mix(at(0, 1, 1), at(1, 1, 1), u), v), w);
}

// A weathered block: a sphere cut by random planes, with worn corners and pits.
// crust: colours of what grows on it, in patches.
export function makeBlock(rad, seed, crust) {
  const slices = rad > 1.5 ? 64 : rad > .7 ? 44 : 26, g = new THREE.SphereGeometry(1, slices, slices / 2);
  const { position: pos, uv } = g.attributes, cuts = [], colors = new Float32Array(pos.count * 3);
  for (let i = 0; i < 15; i++) {
    const y = 1 - 2 * (i + .5) / 15, a = i * 2.39996 + seed * 1.7, r = Math.sqrt(1 - y * y);
    cuts.push([r * Math.cos(a), y, r * Math.sin(a), .6 + .38 * hash(i, seed, 3)]);
  }
  const repeat = Math.max(1, Math.round(rad * 2.2)), paint = crust?.map((c) => new THREE.Color(c)), col = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    let sum = 0;
    for (const [a, b, c, h] of cuts) sum += Math.max(0, (a * x + b * y + c * z) / h) ** 14;
    const big = noise(x * 2.1 + seed, y * 2.1, z * 2.1) - .5, fine = noise(x * 6 * Math.sqrt(rad) + seed, y * 6 * Math.sqrt(rad), z * 6 * Math.sqrt(rad)) - .5;
    const r = rad * (sum ** (-1 / 14)) * (1 + .3 * big + .17 * fine);
    pos.setXYZ(i, 1.25 * r * x, .66 * r * y, 1.1 * r * z);
    uv.setXY(i, uv.getX(i) * repeat + seed, uv.getY(i) * repeat * .5);
    const age = .66 + .24 * y + .3 * fine + .16 * big;
    col.setRGB(age, age * 1.03, age * .93);
    if (paint) {
      const patch = noise(x * 2.6 * rad + seed * 3, y * 2.6 * rad, z * 2.6 * rad), kind = Math.floor(noise(x * 1.3 * rad, y * 1.3 * rad + seed, z * 1.3 * rad) * 2.99);
      const much = Math.max(0, Math.min(1, (patch - .42) * 5)) * .8;
      col.lerp(paint[kind].clone().multiplyScalar(1.5 * age), much);
    }
    colors.set([col.r, col.g, col.b], i * 3);
  }
  g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  g.computeVertexNormals();
  joinSeam(g, slices);
  return g;
}

// The sphere's first and last columns meet, as do all points at each pole.
export function joinSeam(g, slices) {
  const normals = g.attributes.normal, avg = new THREE.Vector3(), other = new THREE.Vector3(), rows = slices / 2;
  for (let j = 0; j <= rows; j++) {
    const i = j * (slices + 1);
    avg.fromBufferAttribute(normals, i).add(other.fromBufferAttribute(normals, i + slices)).normalize();
    if (j === 0 || j === rows) {
      avg.set(0, j === 0 ? 1 : -1, 0);
      for (let k = 1; k < slices; k++) normals.setXYZ(i + k, 0, avg.y, 0);
    }
    for (const k of [i, i + slices]) normals.setXYZ(k, avg.x, avg.y, avg.z);
  }
}

// A cliff facing +x. Each row runs along z; `lineAt(z, t)` gives where the plain cliff stands
// and how high, for t from 0 at the top to 1 at the foot.
export function makeCliff(lineAt, z0, z1, rough = 1) {
  const nz = 150, nt = 72, count = (nz + 1) * (nt + 1), pos = new Float32Array(count * 3), uv = new Float32Array(count * 2), colors = new Float32Array(count * 3), index = [];
  for (let j = 0, k = 0; j <= nt; j++) for (let i = 0; i <= nz; i++, k++) {
    const z = z0 + (z1 - z0) * i / nz, t = j / nt, [x, y] = lineAt(z, t);
    const loose = Math.min(1, t * 13); // hold the top edge to the reef it belongs to
    const buttress = noise(z * .42, y * .16, 3), ledges = noise(z * .3, y * 1.25, 9), lumps = noise(z * 1.5, y * 1.6, 5), pits = noise(z * 5, y * 5, 1);
    const out = (1.5 * buttress + .62 * ledges * ledges + .5 * lumps + .16 * pits) * rough * loose;
    pos.set([x + out, y + .25 * (lumps - .5) * loose, z + .3 * (ledges - .5) * loose], k * 3);
    uv.set([z * .42, (y - x) * .42], k * 2);
    const age = .55 + .6 * buttress + .45 * lumps + .55 * pits;
    // Encrusting life covers much of the rock in patches.
    const patch = Math.max(0, Math.min(1, (noise(z * 1.3, y * 1.3, 21) - .4) * 6)) * .85, kind = growth[Math.floor(noise(z * .55, y * .55, 33) * (growth.length - .01))];
    colors.set([age * (1 - patch) + patch * kind.r * 4.4 * age, (age * (1 - patch) + patch * kind.g * 4.4 * age) * .99, (age * (1 - patch) + patch * kind.b * 4.4 * age) * .92], k * 3);
    if (i < nz && j < nt) { const a = k, b = k + 1, c = k + nz + 1, d = c + 1; index.push(a, b, c, b, d, c); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  // A place on the face, with the way it faces.
  g.userData.spot = (z, t) => {
    const i = Math.round((z - z0) / (z1 - z0) * nz), k = Math.round(t * nt) * (nz + 1) + Math.max(0, Math.min(nz, i));
    return [new THREE.Vector3().fromBufferAttribute(g.attributes.position, k), new THREE.Vector3().fromBufferAttribute(g.attributes.normal, k)];
  };
  return g;
}

// The wall under the rim of the shelf, standing just clear of the sand that falls behind it.
export const dropCliff = ({ drop, run }) => makeCliff((z, t) => {
  const rim = rimAt(z), top = seabedHeightAt(rim - .2, z);
  if (t < .05) return [rim - .4 + t * 9, top - .06 + t];
  // Follow the falling sand down, a hand's width in front of it.
  const fall = ((t - .05) / .95) ** 1.2;
  return [rim + .08 + run * (.5 - Math.sin(Math.asin(1 - 2 * fall) / 3)), top - .03 - fall * drop];
}, -15, 13);

export const riseCliff = ({ x, top }) => makeCliff((z, t) => {
  const foot = seabedHeightAt(x + .8, z) - .4, line = x + .5 * Math.sin(z * .4 + 2);
  if (t < .12) return [line - 3 * (1 - t / .12), top + .5 * Math.sin(z * .5)];
  return [line, top + .5 * Math.sin(z * .5) + (foot - top) * (t - .12) / .88];
}, -14, 11, .8);

// Barrel and tube sponges, turned on a lathe and fluted.
export function makeSponge(kind, height, seed) {
  const flutes = kind === "barrel" ? 22 : 0, rim = kind === "barrel" ? .36 : .13;
  const outline = kind === "barrel"
    ? [[.2, 0], [.3, .12], [.38, .35], [.41, .6], [.38, .86], [.34, 1], [.29, .99], [.25, .84], [.2, .6], [.02, .5]]
    : [[.08, 0], [.095, .2], [.1, .5], [.12, .8], [.13, .95], [.12, 1], [.095, .985], [.08, .9], [.07, .7], [.01, .55]];
  const curve = new THREE.SplineCurve(outline.map(([r, y]) => new THREE.Vector2(r, y)));
  const g = new THREE.LatheGeometry(curve.getPoints(30), kind === "barrel" ? 110 : 18), p = g.attributes.position, colors = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), r = Math.hypot(x, z), inside = i % 31 > 17;
    const rib = flutes && !inside ? 1 + .17 * Math.abs(Math.sin(a * flutes / 2 + .5 * Math.sin(y * 7 + seed))) * (.3 + noise(Math.cos(a) * 5 + seed, y * 4, Math.sin(a) * 5) * 1.4) + .22 * (noise(Math.cos(a) * 1.6 + seed, y * 2, Math.sin(a) * 1.6) - .5) : 1 + .16 * (noise(x * 9 + seed, y * 5, z * 9) - .5);
    const lean = flutes ? 0 : .16 * Math.sin(seed) * y * y;
    p.setXYZ(i, (x * rib + lean) * height, y * height, z * rib * height);
    const shade = inside ? .16 : (.5 + (rib - 1) * 3.2) * (.55 + .45 * Math.min(1, y * 3)) * (r > rim * .9 && y > .93 ? 1.15 : 1);
    colors.set([shade, shade, shade], i * 3);
  }
  g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  g.computeVertexNormals();
  return g;
}

// One giant kelp: several stipes from one holdfast, hung with blades on gas floats, spreading
// into a canopy where they meet the surface. aHang is where a part is attached, plus its own
// phase; uv.x runs along a blade from its float, and stays below zero on stipes and floats.
// Blades are solid: two faces and a rounded edge, thickest near the float. detail 2: beside the diver's
// path, 1: further off, 0: the distant forest, flat, keeping the outline with a fraction of the triangles.
export function makeKelp(height, seed, detail = 2) {
  const far = !detail, pos = [], colors = [], uvs = [], hang = [], facing = [], index = [], v = new THREE.Vector3(), col = new THREE.Color();
  const Y = new THREE.Vector3(0, 1, 0), dir = new THREE.Vector3(), flat = new THREE.Vector3(), side = new THREE.Vector3(), face = new THREE.Vector3(), q = new THREE.Vector3(), root = new THREE.Vector3();
  let phase = 0;
  const point = (p, a = -1, across = 0) => { pos.push(p.x, p.y, p.z); colors.push(col.r, col.g, col.b); uvs.push(a, across); hang.push(root.x, root.y, root.z, phase); facing.push(a > 0 ? face.x : 0, a > 0 ? face.y : 0, a > 0 ? face.z : 0); return pos.length / 3 - 1; };
  const stipes = far ? 4 : 6 + seed % 3;
  for (let s = 0; s < stipes; s++) {
    const a = s / stipes * 6.283 + seed, out = .12 + .3 * hash(s, seed, 1), stop = s % 3 === 2 ? .5 + .35 * hash(s, seed, 2) : 1, trail = stop === 1 ? 1.4 + 2 * hash(s, seed, 4) : 0;
    const at = (t) => { // metres along the stipe
      const up = Math.min(t, height * stop), run = Math.max(0, t - height * stop), f = up / height, turn = .55 * (1 - Math.exp(-run * 2));
      return new THREE.Vector3(Math.cos(a) * (.05 + out * Math.sqrt(f)) + .16 * Math.sin(f * 5 + a) + run * Math.cos(a * .5 + turn), up - .02 * run, Math.sin(a) * (.05 + out * Math.sqrt(f)) + .16 * Math.cos(f * 4 + a * 2) + run * Math.sin(a * .5 + turn));
    };
    const total = height * stop + trail, steps = Math.round(total * (far ? 1.2 : 3.5));
    phase = 0;
    for (let j = 0; j <= steps; j++) {
      const p = at(total * j / steps), thick = .015 - .006 * j / steps, sides = [4, 5, 7][detail];
      root.copy(p);
      col.setRGB(.17, .115, .022);
      for (let k = 0; k < sides; k++) {
        const b = k / sides * 6.2832, n = point(v.set(p.x + thick * Math.cos(b), p.y, p.z + thick * Math.sin(b)));
        if (j) { const m = n - k + (k + 1) % sides; index.push(n - sides, n, m - sides, n, m, m - sides); }
      }
    }
    for (let t = .45 + .2 * hash(s, seed, 6), n = 0; t < total; t += (t > height ? .1 : .16 + .07 * hash(n, s, seed)) * (far ? 1.7 : 1), n++) {
      const p = root.copy(at(t)), b = n * 2.4 + a, tone = hash(n, s, 10), young = t < 1.4 ? .6 : 1;
      phase = hash(n, s, 11) * 6.283;
      const long = (.38 + .34 * hash(n, s, 7)) * young, wide = (.034 + .024 * hash(n, s, 8)) * (far ? 1.5 : 1) * (.6 + .4 * young);
      // Blades fan out around the stipe but all stream down-current.
      flat.set(Math.cos(b) * .62 + .8, 0, Math.sin(b) * .8 + .15).normalize();
      const rise = t > height ? -.12 : .75 - .7 * hash(n, s, 9), fall = 1.1 + .9 * hash(n, s, 12), roll = (hash(n, s, 13) - .5) * 1.9;
      col.setRGB(.20 + .13 * tone, .135 + .075 * tone, .018 + .018 * tone);
      const bulb = .055 + .02 * tone;
      // the float
      dir.copy(flat).multiplyScalar(Math.cos(rise)).addScaledVector(Y, Math.sin(rise));
      side.crossVectors(dir, Y).normalize(); face.crossVectors(side, dir);
      const round = detail === 2 ? 6 : 4;
      if (!far) for (const [j, [r, along]] of (detail === 2 ? [[.004, 0], [.0125, .28], [.0185, .6], [.015, .88], [.006, 1.08]] : [[.004, 0], [.018, .58], [.006, 1.08]]).entries()) for (let k = 0; k < round; k++) {
        const c = k / round * 6.2832, m = point(v.copy(p).addScaledVector(dir, bulb * along).addScaledVector(side, r * Math.cos(c)).addScaledVector(face, r * Math.sin(c)));
        if (j) { const w = m - k + (k + 1) % round; index.push(m - round, m, w - round, m, w, w - round); }
      }
      // the blade bends over under its own weight, twisting a little on the way
      const SEG = [3, 5, 9][detail], first = pos.length / 3;
      q.copy(p).addScaledVector(dir, bulb);
      for (let j = 0; j <= SEG; j++) {
        const u = j / SEG, lean = rise - fall * u;
        dir.copy(flat).multiplyScalar(Math.cos(lean)).addScaledVector(Y, Math.sin(lean));
        if (j) q.addScaledVector(dir, long / SEG);
        side.crossVectors(flat, Y).normalize(); face.crossVectors(side, dir); // from the heading, so it holds even where the blade hangs past straight down
        const turn = roll * (.35 + .65 * u) + .3 * Math.sin(u * 5 + phase), w = wide * Math.sin(Math.PI * Math.min(1, .05 + .95 * u) ** .56) ** .8 + .0015;
        side.multiplyScalar(Math.cos(turn)).addScaledVector(face, Math.sin(turn)); face.crossVectors(side, dir);
        // cupped along the middle, with a ruffled margin
        const rise1 = (e) => e * e * (.2 * w + .28 * w * Math.sin(u * 11 + phase + e * 1.3));
        if (far) {
          for (const e of [-1, 0, 1]) point(v.copy(q).addScaledVector(side, e * w).addScaledVector(face, rise1(e)), Math.max(u, .001), e);
          if (j) for (const e of [0, 1]) { const k = first + j * 3 + e; index.push(k - 3, k - 2, k, k, k - 2, k + 1); }
        } else {
          const body = Math.min(.0062 - .0036 * u, w * .8), ring = detail === 2 ? [[-1, 0], [-.6, .9], [.6, .9], [1, 0], [.6, -.8], [-.6, -.8]] : [[-1, 0], [0, 1], [1, 0], [0, -.8]], R = ring.length;
          ring.forEach(([e, up]) => point(v.copy(q).addScaledVector(side, e * w).addScaledVector(face, rise1(e) + up * body), Math.max(u, .001), e));
          if (j) for (let k = 0; k < R; k++) { const n = first + j * R + k, m = first + j * R + (k + 1) % R; index.push(n - R, m - R, n, n, m - R, m); }
        }
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  g.setAttribute("aHang", new THREE.Float32BufferAttribute(hang, 4));
  g.setAttribute("aFacing", new THREE.Float32BufferAttribute(facing, 3)); // the way a blade faces, the same for both of its sides
  g.setIndex(index);
  g.computeVertexNormals();
  // Where a blade comes to a point its faces can cancel out. Give those points a direction anyway.
  const n = g.attributes.normal;
  for (let i = 0; i < n.count; i++) if (n.getX(i) ** 2 + n.getY(i) ** 2 + n.getZ(i) ** 2 < .25) n.setXYZ(i, facing[i * 3], facing[i * 3 + 1] || .1, facing[i * 3 + 2]);
  return g;
}

// Kelp in a swell. The stipes lean with each surge, more the higher they reach. Every blade hangs
// from its float, so its tip arrives late, swings wide and ripples as the water runs along it.
// Blades are thin enough for the sun to shine through them.
export const kelpLife = (reach) => (shader) => {
  shader.vertexShader = `attribute vec4 aHang; attribute vec3 aFacing; varying vec2 vLeaf; varying float vLeafSeed;
    vec3 surge(float up, float t) {
      float bend = clamp(up / ${reach.toFixed(2)}, 0.0, 1.0);
      bend = bend * (0.35 + 0.65 * bend);
      t -= up * 0.16;
      return bend * vec3(0.62 * sin(t) + 0.2 * sin(t * 2.3 + 1.0) + 0.25, 0.0, 0.3 * sin(t * 0.77 + 1.0) + 0.1 * sin(t * 1.9));
    }
  ` + shader.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
    vLeaf = uv; vLeafSeed = aHang.w;
    float when = uBioTime * 0.62 - instanceMatrix[3].x * 0.33 - instanceMatrix[3].z * 0.21;
    vec3 stem = surge(aHang.y, when);
    float leaf = max(uv.x, 0.0);
    vec3 arm = transformed - aHang.xyz;
    if (leaf > 0.0) {
      float span = length(arm), late = 0.35 + leaf * 1.25;
      // the water still to be caught up with, and a ripple that travels out to the tip
      vec3 pull = (surge(aHang.y, when - late) - stem) * 1.1;
      pull.y += 0.10 * sin(when * 1.7 + aHang.w) * leaf;
      float run = uBioTime * (1.5 + 0.35 * sin(aHang.w * 3.0)) - leaf * 6.5 + aHang.w;
      pull += aFacing * 0.055 * leaf * sin(run) + vec3(0.0, 0.03 * leaf * sin(run * 0.7 + 1.0), 0.05 * leaf * cos(run * 0.6));
      // never stronger than the blade itself, and nothing at the float, so it curves instead of folding
      pull *= 2.0 * leaf;
      arm = normalize(arm / span + pull / (1.0 + length(pull))) * span;
    }
    transformed = aHang.xyz + stem + arm;
    transformed.y -= 0.12 * dot(stem.xz, stem.xz);`);
  shader.fragmentShader = `varying vec2 vLeaf; varying float vLeafSeed;
    float kHash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
    float kNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(kHash(i), kHash(i + vec2(1, 0)), f.x), mix(kHash(i + vec2(0, 1)), kHash(i + vec2(1, 1)), f.x), f.y); }
    vec2 leafAt; float leafNear;
    float furrow(vec2 p, float near) { p.y += 1.1 * kNoise(p * vec2(0.9, 0.5)); return mix(0.5, kNoise(p) * 0.65 + kNoise(p * 2.3 + 5.0) * 0.35, near); }
  ` + shader.fragmentShader
    .replace("#include <color_fragment>", `#include <color_fragment>
      float onLeaf = step(0.0, vLeaf.x), crinkle = 0.5, thick = 1.0;
      diffuseColor.rgb *= mix(0.6, 1.0, onLeaf);
      if (onLeaf > 0.5) {
        // furrows run the length of the blade and wander into each other
        leafAt = vec2(vLeaf.x * 7.0, vLeaf.y * 4.2) + vLeafSeed * 7.0;
        leafNear = 1.0 - smoothstep(0.25, 1.1, length(fwidth(leafAt)));
        crinkle = furrow(leafAt, leafNear);
        float blotch = kNoise(vec2(vLeaf.x * 3.0, vLeaf.y) + vLeafSeed * 3.0);
        // fleshy down the middle, thinner toward the margin, so more light gets through there
        thick = 0.8 + 0.5 * crinkle + 0.45 * (1.0 - min(vLeaf.y * vLeaf.y, 1.0)) * (1.0 - 0.6 * clamp(vLeaf.x, 0.0, 1.0));
        diffuseColor.rgb *= 0.5 * (0.62 + 0.76 * crinkle) * mix(vec3(0.72, 0.68, 0.7), vec3(1.16, 1.14, 1.0), blotch);
        // pale base, worn brown tip
        diffuseColor.rgb = mix(diffuseColor.rgb * vec3(1.25, 1.3, 1.1), diffuseColor.rgb, smoothstep(0.0, 0.2, vLeaf.x));
        diffuseColor.rgb *= mix(vec3(1.0), vec3(0.72, 0.56, 0.5), smoothstep(0.78, 1.0, vLeaf.x + 0.2 * (blotch - 0.5)));
      }`)
    .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
      if (onLeaf > 0.5 && leafNear > 0.02) {
        vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition), r1 = cross(dpy, normal), r2 = cross(normal, dpx);
        float det = dot(dpx, r1);
        vec3 bent = abs(det) * normal - sign(det) * ((furrow(leafAt + dFdx(leafAt), leafNear) - crinkle) * r1 + (furrow(leafAt + dFdy(leafAt), leafNear) - crinkle) * r2) * 0.011;
        // seen edge-on there is nothing to measure the slope by
        if (dot(bent, normal) > 0.25 * length(bent) && abs(det) > 1e-12) normal = normalize(bent);
      }`)
    .replace("#include <opaque_fragment>", `
      {
        vec3 sun = normalize((viewMatrix * vec4(0.25, 1.0, -0.3, 0.0)).xyz), eye = normalize(vViewPosition), leafN = normalize(vNormal);
        float lit = dot(leafN, sun), seen = dot(leafN, eye);
        // What comes through: sun on the far face, and the bright water beyond when looking up. The
        // more blade it crosses the redder and dimmer it gets, so margins go gold and the middle amber.
        float through = smoothstep(0.12, -0.25, lit * sign(seen) * smoothstep(0.0, 0.2, abs(seen)));
        float path = thick / clamp(abs(seen), 0.45, 1.0);
        float glow = abs(lit) * through + 0.35 * smoothstep(-0.1, 0.9, -dot(eye, (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz)) + 0.8 * pow(max(dot(-eye, sun), 0.0), 3.0);
        float shaft = 0.35 + 0.65 * smoothstep(0.5, 7.0, vBioWorldPos.y);
        outgoingLight += onLeaf * glow * shaft * exp(-path * vec3(1.0, 1.28, 3.2)) * vec3(1.45, 1.4, 0.8) * (0.7 + 0.6 * crinkle);
      }
      #include <opaque_fragment>`);
};

// Seaweed of the rocks below the kelp, one unit tall. kind 0: wide, ruffled red blades. 1: long brown
// straps, crimped at the edges. 2: finely branched red plumes, drawn on curved cards.
let plume;
export function makeTuft(kind) {
  const pos = [], leaf = [], uvs = [], index = [], seed = kind * 5 + 1;
  const [blades, rows, cols] = [[13, 9, 4], [20, 9, 2], [13, 4, 2]][kind];
  for (let b = 0; b < blades; b++) {
    const r = (k) => hash(b, seed, k), a = b * 2.39996 + r(9) * .7, high = [.45, .5, .55][kind] + .5 * r(1), lean = .1 + .75 * (b / blades) * (.5 + .7 * r(2)), wide = [.05 + .085 * r(3) ** 1.5, .012 + .016 * r(3), .2 + .1 * r(3)][kind];
    const c = Math.cos(a), s = Math.sin(a), first = pos.length / 3, twist = (r(4) - .5) * (kind === 1 ? 5 : 2), ripple = r(5) * 6.3, veer = (r(6) - .5) * (kind === 1 ? 1.3 : .7), foot = .05 * r(7);
    for (let i = 0; i <= rows; i++) {
      const u = i / rows, out = foot + lean * u ** 1.5, rise = high * (u - (.14 + .5 * lean) * u ** 2.6), turn = twist * u;
      // A narrow holdfast, widest past the middle, ending in a ragged round tip.
      const w = wide * (kind === 2 ? 1 : kind ? Math.min(1, .3 + u * 3) * (1 - u ** 2.2) ** .7 : (.08 + 1.9 * u) * (1 - u ** 2.6) ** .62);
      for (let k = 0; k <= cols; k++) {
        const v = k / cols * 2 - 1, edge = v * v, wave = Math.sin(u * (kind ? 15 : 13) + ripple + (v > 0 ? 2.1 : 0));
        const ruff = kind === 2 ? .05 * Math.sin(u * 5 + v * 2 + ripple) : edge * wave * (kind ? .012 : .045) * Math.min(1, u * 4), cup = kind === 2 ? -.05 * edge : (kind ? .008 : .045) * edge;
        const ragged = kind === 2 ? 1 : 1 + .22 * edge * Math.sin(u * 21 + v * 5 + ripple), x = v * w * ragged, side = x * Math.cos(turn) + veer * u * u * .5, fold = x * Math.sin(turn) + ruff + cup;
        pos.push(c * (out + fold) - s * side, rise + .3 * ruff + (kind ? 0 : -.03 * edge * u), s * (out + fold) + c * side);
        leaf.push(u, v, r(8), wide / high);
        uvs.push(k / cols, u);
        if (i && k) { const q = first + i * (cols + 1) + k; index.push(q - cols - 2, q - cols - 1, q - 1, q - 1, q - cols - 1, q); }
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  g.setAttribute("aLeaf", new THREE.Float32BufferAttribute(leaf, 4));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

export function plumePicture() {
  if (plume) return plume;
  const c = document.createElement("canvas"), k = c.getContext("2d");
  c.width = c.height = 512;
  k.lineCap = "round";
  const branch = (x, y, a, len, w, deep) => {
    const steps = deep ? 7 : 15, side = [];
    for (let i = 0; i < steps; i++) {
      const u = i / steps, bend = a + .1 * Math.sin(i * .9 + x) , nx = x + Math.cos(bend) * len / steps, ny = y - Math.sin(bend) * len / steps, tone = 120 + 34 * deep + 40 * u;
      k.strokeStyle = `rgb(${tone},${tone},${tone})`;
      k.lineWidth = Math.max(2.2, w * (1 - .75 * u));
      k.beginPath(); k.moveTo(x, y); k.lineTo(nx, ny); k.stroke();
      [x, y] = [nx, ny];
      if (deep < 2 && i > (deep ? 0 : 1)) side.push([x, y, bend, u, i]);
    }
    for (const [sx, sy, bend, u, i] of side) for (const turn of deep ? [i % 2 ? 1 : -1] : [1, -1])
      branch(sx, sy, bend + turn * (.75 + .2 * hash(i, sx, 3)), len * (deep ? .3 : .42 * Math.sin(.5 + 2.3 * u)) * (.8 + .4 * hash(i, sy, turn)), w * .55, deep + 1);
  };
  branch(256, 508, 1.57, 470, 9, 0);
  plume = new THREE.CanvasTexture(c);
  plume.colorSpace = THREE.SRGBColorSpace;
  plume.anisotropy = 4;
  return plume;
}

// How that seaweed moves and takes the light: thin blades glow with the sun behind them, hold
// darker blotches and veins, and pale toward a worn rim. The heart of a clump stays in shade.
export const weedLife = (kind) => (shader) => {
  shader.vertexShader = "attribute vec4 aLeaf; varying vec4 vWeed; varying float vPlant;\n" + shader.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
    vWeed = aLeaf; vPlant = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9, 78.2))) * 4375.5);
    float when = uBioTime * 0.62 - instanceMatrix[3].x * 0.33 - instanceMatrix[3].z * 0.21 - aLeaf.x * 0.9, give = aLeaf.x * aLeaf.x;
    transformed.x += 0.17 * give * (sin(when) + 0.3 * sin(when * 2.3 + aLeaf.z * 6.0));
    transformed.z += 0.10 * give * sin(when * 0.8 + 1.0 + aLeaf.z * 2.0);
    transformed += normal * 0.022 * aLeaf.x * sin(uBioTime * 1.5 - aLeaf.x * 7.0 + aLeaf.z * 20.0);`);
  shader.fragmentShader = `varying vec4 vWeed; varying float vPlant;
    float wHash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
    float wNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(wHash(i), wHash(i + vec2(1, 0)), f.x), mix(wHash(i + vec2(0, 1)), wHash(i + vec2(1, 1)), f.x), f.y); }
  ` + shader.fragmentShader
    .replace("#include <color_fragment>", `#include <color_fragment>
      vec2 weedAt = vec2(vWeed.x, vWeed.y * vWeed.w) * 9.0 + vWeed.z * 31.0;
      float mottle = wNoise(weedAt), bump = wNoise(weedAt * 6.0), rim = smoothstep(0.55, 1.0, abs(vWeed.y));
      diffuseColor.rgb *= (0.35 + 0.75 * mottle + 0.5 * bump) * mix(0.3, 1.1, smoothstep(0.0, 0.55, vWeed.x)) * (0.75 + 0.5 * vWeed.z);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.5, 1.7, 1.2), vPlant * 0.5);
      ${kind === 2 ? "" : `diffuseColor.rgb *= 1.0 + 0.5 * rim - ${kind ? "0.35" : "0.12"} * (1.0 - smoothstep(0.0, 0.22, abs(vWeed.y)));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.20, 0.13, 0.07), 0.45 * smoothstep(0.72, 1.0, vWeed.x + 0.25 * (mottle - 0.5)) * rim);`}`)
    .replace("#include <opaque_fragment>", `
      {
        vec3 sun = normalize((viewMatrix * vec4(0.25, 1.0, -0.3, 0.0)).xyz), eye = normalize(vViewPosition), leafN = normalize(vNormal);
        float lit = dot(leafN, sun), seen = dot(leafN, eye);
        float through = smoothstep(0.15, -0.3, lit * sign(seen) * smoothstep(0.0, 0.2, abs(seen)));
        outgoingLight += (0.3 + 0.7 * abs(lit)) * (0.25 + 0.75 * through) * smoothstep(0.1, 0.8, vWeed.x) * (0.6 + 0.8 * mottle) * ${kind === 1 ? "0.9" : "1.1"} * diffuseColor.rgb * vec3(1.15, 0.95, 0.7);
      }
      #include <opaque_fragment>`);
};

// The body of a plate coral one unit across: a stalk that flares into a wide shallow dish.
export function makePlate(high, seed) {
  const outline = [[.05, 0], [.06, .35], [.09, .62], [.2, .82], [.38, .95], [.5, 1.04], [.5, 1.07], [.36, 1.02], [.18, .97], [0, .95]];
  const g = new THREE.LatheGeometry(new THREE.SplineCurve(outline.map(([r, y]) => new THREE.Vector2(r, y))).getPoints(36), 56), p = g.attributes.position, colors = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), r = Math.hypot(x, z), lobe = 1 + r * 1.1 * (noise(Math.cos(a) * 1.7 + seed, Math.sin(a) * 1.7, 2) - .5) + .1 * r * Math.sin(a * 11 + seed) * noise(Math.cos(a) * 3, Math.sin(a) * 3, seed);
    p.setXYZ(i, x * lobe, y * high + .1 * r * (noise(x * 5 + seed, z * 5, 1) - .5), z * lobe);
    const shade = (.45 + .4 * noise(x * 26, z * 26, seed)) * (r > .44 ? 1.45 : 1) * (y < .8 ? .7 : 1);
    colors.set([shade, shade, shade], i * 3);
  }
  // Short branches crowd the upper face, paler at their tips.
  const pos = [...p.array], tone = [...colors], index = [...g.index.array];
  for (let n = 0; n < 620; n++) {
    const r = .47 * Math.sqrt((n + .5) / 620), a = n * 2.39996, lobe = 1 + r * 1.1 * (noise(Math.cos(a) * 1.7 + seed, Math.sin(a) * 1.7, 2) - .5);
    const x = Math.cos(a) * r * lobe, z = Math.sin(a) * r * lobe, y = high * (.95 + .32 * r * r) + .1 * r * (noise(Math.cos(a) * r * 5 + seed, Math.sin(a) * r * 5, 1) - .5) - .004;
    const tall = .035 + .035 * hash(n, seed, 5), wide = .009 + .005 * hash(n, seed, 6), lean = [.03 * (hash(n, 1, seed) - .5) + x * .05, .03 * (hash(n, 2, seed) - .5) + z * .05], first = pos.length / 3;
    for (let k = 0; k < 5; k++) for (const top of [0, 1]) {
      const b = k * 1.2566, w = wide * (top ? .6 : 1), shade = top ? 1.25 : .42;
      pos.push(x + Math.cos(b) * w + lean[0] * top, y + tall * top, z + Math.sin(b) * w + lean[1] * top);
      tone.push(shade, shade, shade);
      const i = first + k * 2, j = first + (k + 1) % 5 * 2;
      if (top) index.push(i, i + 1, j, j, i + 1, j + 1);
    }
    index.push(first + 1, first + 5, first + 3, first + 1, first + 7, first + 5, first + 1, first + 9, first + 7);
  }
  const all = new THREE.BufferGeometry();
  all.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  all.setAttribute("color", new THREE.Float32BufferAttribute(tone, 3));
  all.setIndex(index);
  all.computeVertexNormals();
  return all;
}

// A sea fan: branches in one plane, joined into lace, one unit tall.
let lace;
export function makeFan() {
  const g = new THREE.PlaneGeometry(1.1, 1.05, 14, 14).translate(0, .5, 0), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i);
    p.setZ(i, .16 * x * x + .07 * Math.sin(y * 4 + x * 3) * y);
  }
  g.computeVertexNormals();
  if (!lace) {
    const c = document.createElement("canvas"), S = c.width = c.height = 1024, k = c.getContext("2d"), tips = [];
    k.lineCap = "round";
    const grow = (x, y, a, w, len, deep) => {
      if (deep > 9 || w < 1.1) return;
      const bend = a + (Math.sin(x * .031 + y * .017 + deep) * .16), u = x + Math.cos(bend) * len, v = y - Math.sin(bend) * len;
      const shade = 150 + 11 * deep;
      k.strokeStyle = `rgb(${shade},${shade},${shade})`;
      k.lineWidth = w;
      k.beginPath(); k.moveTo(x, y); k.lineTo(u, v); k.stroke();
      tips.push([u, v]);
      const split = .3 + .12 * hash(deep, x, y);
      grow(u, v, bend + split * (.5 + hash(x, deep, 1)), w * .74, len * .93, deep + 1);
      grow(u, v, bend - split * (.5 + hash(y, deep, 2)), w * .74, len * .93, deep + 1);
    };
    for (const a of [.55, 1.05, 1.57, 2.1, 2.6]) grow(S / 2, S * .97, a, 19, 84, 0);
    // Cross links close the gaps between neighbouring branches.
    k.strokeStyle = "rgb(215,215,215)";
    k.lineWidth = 2;
    for (let i = 0; i < tips.length; i++) for (let j = i + 1; j < Math.min(tips.length, i + 260); j += 5) {
      const [x, y] = tips[i], [u, v] = tips[j], far = Math.hypot(x - u, y - v);
      if (far > 8 && far < 24) { k.beginPath(); k.moveTo(x, y); k.lineTo(u, v); k.stroke(); }
    }
    lace = new THREE.CanvasTexture(c);
    lace.colorSpace = THREE.SRGBColorSpace;
    lace.anisotropy = 4;
  }
  return [g, new THREE.MeshStandardMaterial({ map: lace, alphaTest: .35, side: THREE.DoubleSide, roughness: .9 })];
}

// Let long plants move with the swell. `reach` is the height at which they swing furthest.
export const sway = (reach, amount) => (shader) => {
  shader.vertexShader = shader.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
    float bend = clamp(position.y / ${reach.toFixed(2)}, 0.0, 1.0);
    float when = uBioTime * 0.55 - instanceMatrix[3].x * 0.35 - instanceMatrix[3].z * 0.22;
    transformed.x += ${amount.toFixed(3)} * bend * bend * (sin(when) + 0.35 * sin(when * 2.3 + position.y * 1.2));
    transformed.z += ${(amount * .6).toFixed(3)} * bend * bend * sin(when * 0.8 + 1.0);
    transformed.y -= ${(amount * .12).toFixed(3)} * bend * (1.0 + sin(when));
    transformed += normal * 0.012 * sin(uBioTime * 1.6 + position.y * 9.0 + position.x * 7.0) * bend;`);
};

// The night dive's lights, set in a crate on the sea floor and shining up through the plankton.
export function makeLamp(enhance) {
  const group = new THREE.Group();
  const box = new THREE.MeshStandardMaterial({ color: 0x5a5f63, roughness: .6 });
  enhance(box, { key: "crate", causticStrength: 0, grimeStrength: .5 });
  const bar = new THREE.BoxGeometry(.72, .035, .035);
  for (const y of [.05, .26]) for (let k = 0; k < 4; k++) {
    const m = new THREE.Mesh(bar, box);
    m.position.set(k < 2 ? 0 : (k * 2 - 5) * .345, y, k < 2 ? (k * 2 - 1) * .345 : 0);
    m.rotation.y = k < 2 ? 0 : Math.PI / 2;
    group.add(m);
  }
  const lens = new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 5.4, 5.6), fog: false }), body = new THREE.CylinderGeometry(.06, .05, .24, 14), face = new THREE.CircleGeometry(.052, 16).rotateX(-Math.PI / 2);
  for (let i = 0; i < 6; i++) {
    const a = i / 5 * 6.283, r = i < 5 ? .2 : 0, tube = new THREE.Mesh(body, box), glow = new THREE.Mesh(face, lens);
    tube.position.set(Math.cos(a) * r, .17, Math.sin(a) * r);
    glow.position.set(tube.position.x, .295, tube.position.z);
    group.add(tube, glow);
  }
  // Plankton gathers in the light.
  const n = 1500, p = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const h = Math.pow(Math.random(), .8) * 6, r = Math.sqrt(Math.random()) * (.35 + h * .34), a = Math.random() * 6.283;
    p.set([Math.cos(a) * r, .3 + h, Math.sin(a) * r], i * 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(p, 3));
  const c = document.createElement("canvas");
  c.width = c.height = 32;
  const x = c.getContext("2d"), fade = x.createRadialGradient(16, 16, 0, 16, 16, 15);
  fade.addColorStop(0, "#fff"); fade.addColorStop(1, "#fff0");
  x.fillStyle = fade; x.fillRect(0, 0, 32, 32);
  const motes = new THREE.Points(g, new THREE.PointsMaterial({ map: new THREE.CanvasTexture(c), color: 0xcfeaff, size: .032, transparent: true, opacity: .5, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  motes.renderOrder = 1;
  motes.onBeforeRender = () => { motes.rotation.y = performance.now() * .00003; };
  motes.userData.noSunShadow = true;
  group.add(motes);
  return group;
}

// Rock in cold, green water is hidden under what grows on it: pink coralline crust, turf where light
// falls, orange sponge on the steep sides and carpets of strawberry anemones.
const rockLife = (coat) => (shader) => {
  shader.fragmentShader = /* glsl */ `
    const mat3 askew = mat3(0.36, 0.48, -0.8, -0.8, 0.6, 0.0, 0.48, 0.64, 0.6); // hides the rows of the crowd
    // Distance to the nearest of a jittered crowd, and its number.
    vec2 crowd(vec3 p) {
      vec3 base = floor(p - 0.5);
      vec2 best = vec2(9.0, 0.0);
      for (int i = 0; i < 8; i++) {
        vec3 c = base + vec3(i & 1, (i >> 1) & 1, i >> 2);
        vec3 at = c + 0.5 + 0.36 * (vec3(bioHash3(c), bioHash3(c + 17.3), bioHash3(c + 41.7)) - 0.5);
        float d = distance(p, at);
        if (d < best.x) best = vec2(d, bioHash3(c + 7.1));
      }
      return best;
    }
  ` + shader.fragmentShader.replace("#include <normal_fragment_maps>", /* glsl */ `#include <normal_fragment_maps>
    {
      vec3 at = vBioWorldPos, up = normalize(vBioWorldNormal), side = pow(abs(up), vec3(4.0));
      side /= side.x + side.y + side.z;
      vec3 stone = texture2D(map, at.zy * 0.5).rgb * side.x + texture2D(map, at.xz * 0.5).rgb * side.y + texture2D(map, at.xy * 0.5).rgb * side.z;
      float near = 1.0 - smoothstep(7.0, 13.0, length(vViewPosition));
      float vein = clamp(sqrt(dot(stone, vec3(0.33)) / 0.013), 0.35, 1.9);
      // Detail finer than a pixel is left out rather than allowed to crawl.
      float dot1 = max(length(dFdx(at)), length(dFdy(at)));
      float mid = bioNoise3(at * 6.0), fine = mix(0.5, bioNoise3(at * 27.0), 1.0 - smoothstep(0.012, 0.03, dot1)), grit = mix(0.5, bioNoise3(at * 80.0), 1.0 - smoothstep(0.003, 0.009, dot1));
      float broad = bioNoise3(at * 1.6) * 0.65 + bioNoise3(at * 3.7) * 0.35 + 0.22 * (mid - 0.5) + 0.1 * (fine - 0.5);
      vec3 col = mix(vec3(0.052, 0.047, 0.04), vec3(0.12, 0.105, 0.085), fine) * vein;
      float h = 0.02 * mid + 0.006 * fine * vein + 0.0008 * grit, rough = 0.9;

${coat}
      // Creases stay dark and bare.
      diffuseColor.rgb = col * (0.62 + 0.6 * smoothstep(0.2, 1.1, vColor.g));
      roughnessFactor = rough;
      vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx);
      float det = dot(sx, r1) * faceDirection;
      vec3 bend = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
      normal = normalize(mix(normal, normalize(abs(det) * normal - bend), 0.35 + 0.65 * near));
    }`);
};
export const livingRock = rockLife(/* glsl */ `
      float crust = smoothstep(0.36, 0.42, broad), lip = crust * (1.0 - smoothstep(0.42, 0.47, broad));
      vec3 pink = mix(vec3(0.15, 0.02, 0.045), vec3(0.30, 0.075, 0.095), mid * 0.6 + fine * 0.4) + vec3(0.13, 0.075, 0.08) * lip;
      col = mix(col, pink * (0.75 + 0.5 * grit), crust * 0.92);
      h += crust * (0.007 + 0.006 * fine);

      float turf = smoothstep(0.3, 0.85, up.y) * smoothstep(0.50, 0.64, bioNoise3(at * 2.2 + 9.0) + 0.25 * (fine - 0.5));
      col = mix(col, mix(vec3(0.022, 0.016, 0.006), vec3(0.12, 0.08, 0.022), fine * 0.6 + grit * 0.4), turf * 0.85);
      h += turf * (0.012 * fine + 0.003 * grit);

      float sponge = smoothstep(0.62, 0.65, bioNoise3(at * 2.7 + 31.0) + 0.12 * (mid - 0.5)) * smoothstep(0.85, 0.45, up.y);
      vec2 pore = crowd(at * 16.0);
      vec3 orange = mix(vec3(0.46, 0.085, 0.008), vec3(0.46, 0.20, 0.014), step(0.55, bioNoise3(at * 0.9 + 5.0)));
      col = mix(col, orange * (0.75 + 0.4 * fine) * mix(1.0, smoothstep(0.08, 0.2, pore.x), near), sponge);
      h += sponge * (0.026 + 0.012 * smoothstep(0.05, 0.25, pore.x));

      float carpet = smoothstep(0.585, 0.62, bioNoise3(at * 1.9 + 57.0) + 0.1 * (fine - 0.5)) * (1.0 - sponge) * (1.0 - 0.8 * turf);
      vec2 polyp = crowd(at * 21.0);
      float body = carpet * smoothstep(0.47, 0.40, polyp.x);
      vec3 berry = mix(vec3(0.36, 0.016, 0.04), vec3(0.50, 0.075, 0.10), polyp.y);
      // Pale-tipped tentacles ring each one.
      berry = mix(berry, vec3(0.60, 0.36, 0.35), smoothstep(0.24, 0.33, polyp.x) * smoothstep(0.35, 0.7, grit) * 0.6);
      col = mix(col, mix(vec3(0.24, 0.03, 0.045), berry * smoothstep(-0.03, 0.09, polyp.x), near), mix(carpet * 0.8, body, near));
      col *= 1.0 - 0.45 * near * carpet * (1.0 - body);
      h += body * 0.030 * (1.0 - polyp.x * polyp.x * 4.0);
      rough = mix(rough, 0.45, body);

`);

// Bare lava swept by surge and current: dark stone under a film of brown turf, silt lying wherever it can
// settle, crowds of barnacles, old white scars where others broke away, and little that is bright.
export const lavaRock = rockLife(/* glsl */ `
      col = mix(vec3(0.036, 0.034, 0.033), vec3(0.125, 0.116, 0.104), fine) * vein;
      float stain = bioNoise3(at * vec3(2.6, 0.45, 2.6) + 13.0);
      col *= 0.7 + 0.6 * stain;

      float turf = smoothstep(0.34, 0.60, broad + 0.16 * (up.y - 0.2)) * (0.55 + 0.45 * mid);
      vec3 brown = mix(vec3(0.040, 0.034, 0.012), vec3(0.150, 0.110, 0.040), fine * 0.6 + grit * 0.4);
      brown = mix(brown, vec3(0.050, 0.060, 0.026), smoothstep(0.45, 0.7, bioNoise3(at * 1.1 + 3.0)));
      col = mix(col, brown, turf * 0.88);
      h += turf * (0.010 * fine + 0.004 * grit);

      float pinkish = smoothstep(0.54, 0.61, bioNoise3(at * 2.9 + 71.0) + 0.14 * (fine - 0.5)) * smoothstep(0.9, 0.3, up.y);
      col = mix(col, mix(vec3(0.12, 0.040, 0.055), vec3(0.24, 0.10, 0.115), fine) * (0.7 + 0.6 * grit), pinkish * 0.75);
      h += pinkish * 0.004;

      // Barnacles: ribbed cones with a dark mouth, packed where the current is strongest.
      float many = smoothstep(0.50, 0.60, bioNoise3(at * 1.35 + 57.0) + 0.16 * (mid - 0.5));
      vec2 shell = crowd(askew * at * 15.0);
      float wide = 0.30 + 0.17 * shell.y, cone = many * smoothstep(wide, wide - 0.05, shell.x), mouth = smoothstep(0.13, 0.08, shell.x);
      float ribs = 0.72 + 0.4 * bioNoise3(at * 150.0);
      vec3 chalk = mix(vec3(0.17, 0.145, 0.125), vec3(0.33, 0.29, 0.26), shell.y) * ribs * smoothstep(-0.1, 0.30, shell.x);
      chalk = mix(chalk, vec3(0.012), mouth);
      chalk = mix(chalk, brown * 1.3, 0.55 * smoothstep(0.45, 0.65, fine)); // overgrown in places
      vec3 far = mix(col, vec3(0.135, 0.120, 0.103), 0.55);
      col = mix(col, mix(far, mix(col * 0.55, chalk, smoothstep(wide, wide - 0.05, shell.x)), near), many);
      h += cone * near * 0.026 * (1.0 - mouth) * smoothstep(wide, 0.12, shell.x);
      float scar = smoothstep(0.05, 0.02, abs(shell.x - wide * 0.85)) * (1.0 - many) * step(0.84, shell.y) * near;
      col = mix(col, vec3(0.20, 0.18, 0.16), scar * 0.6);

      // Cup corals hide from the light under overhangs.
      float cups = smoothstep(0.60, 0.64, bioNoise3(at * 2.3 + 31.0) + 0.10 * (mid - 0.5)) * smoothstep(0.25, -0.15, up.y);
      vec2 cup = crowd(askew * at * 19.0);
      col = mix(col, vec3(0.34, 0.105, 0.012) * (0.45 + 1.2 * smoothstep(0.08, 0.30, cup.x)), cups * smoothstep(0.46, 0.38, cup.x));

      // Silt lies on whatever faces up.
      float dust = smoothstep(0.35, 0.95, up.y) * smoothstep(0.30, 0.62, 0.55 * bioNoise3(at * 3.1 + 4.0) + 0.45 * fine);
      col = mix(col, vec3(0.150, 0.132, 0.098) * (0.7 + 0.6 * grit), dust * 0.45);
      rough = 0.95;

`);

// Tropical limestone is alive all over: mauve and rose coralline crust, green turf, sponge in thin bright
// sheets, and patches of small polyps between.
export const reefRock = rockLife(/* glsl */ `
      near *= 1.0 - smoothstep(0.0045, 0.0085, dot1);
      col = mix(vec3(0.10, 0.088, 0.066), vec3(0.24, 0.215, 0.165), fine) * mix(1.0, vein, 0.5);

      float turf = smoothstep(0.40, 0.58, broad + 0.10 * up.y);
      col = mix(col, mix(vec3(0.050, 0.050, 0.018), vec3(0.155, 0.135, 0.050), fine * 0.6 + grit * 0.4), turf * 0.85);
      h += turf * (0.010 * fine + 0.003 * grit);

      float spread = bioNoise3(at * 2.4 + 71.0) + 0.30 * (mid - 0.5) + 0.22 * (fine - 0.5), crust = smoothstep(0.47, 0.57, spread), lip = crust * (1.0 - smoothstep(0.55, 0.62, spread));
      vec3 rose = (0.6 + 0.8 * mid) * mix(vec3(0.135, 0.062, 0.095), vec3(0.24, 0.115, 0.125), bioNoise3(at * 1.1 + 4.0)) * (0.65 + 0.7 * fine);
      col = mix(col, rose + vec3(0.10, 0.08, 0.085) * lip, crust * 0.85);
      h += crust * 0.006;

      float sheet = bioNoise3(at * 4.4 + 31.0) + 0.20 * (mid - 0.5) + 0.14 * (fine - 0.5), sponge = smoothstep(0.71, 0.735, sheet);
      vec2 pore = crowd(askew * at * 26.0);
      float hue = bioNoise3(at * 0.8 + 5.0);
      vec3 bright = hue < 0.46 ? vec3(0.22, 0.095, 0.030) : hue < 0.55 ? vec3(0.19, 0.150, 0.055) : vec3(0.14, 0.036, 0.036);
      col = mix(col, bright * (0.55 + 0.7 * fine) * mix(1.0, smoothstep(0.06, 0.2, pore.x), near), sponge * 0.85);
      h += sponge * 0.010;

      float colony = smoothstep(0.57, 0.61, bioNoise3(at * 2.9 + 57.0) + 0.22 * (mid - 0.5)) * (1.0 - sponge);
      vec2 polyp = crowd(askew * at * 34.0);
      vec3 star = mix(vec3(0.085, 0.13, 0.060), vec3(0.20, 0.15, 0.075), bioNoise3(at * 0.9 + 21.0));
      col = mix(col, star * mix(1.0, 0.5 + 1.3 * smoothstep(0.46, 0.30, polyp.x) - 0.7 * smoothstep(0.18, 0.08, polyp.x), near), colony * 0.9);
      h += colony * near * 0.006 * smoothstep(0.46, 0.25, polyp.x);

      float dust = smoothstep(0.6, 1.0, up.y) * smoothstep(0.42, 0.66, bioNoise3(at * 3.7 + 14.0));
      col = mix(col, vec3(0.30, 0.27, 0.19), dust * 0.35);

`);

// A clump of barnacles, and a pencil urchin, for the edges of rocks that shading alone leaves smooth.
export function makeBarnacles() {
  const pos = [], colors = [], index = [], sides = 9;
  for (let n = 0; n < 15; n++) {
    const a = n * 2.39996, out = .098 * Math.sqrt(n) * (.85 + .3 * hash(n, 1, 2)), big = .055 + .05 * hash(n, 5, 1), tall = big * (.75 + .5 * hash(n, 3, 7)), lx = Math.cos(a) * out * .6, lz = Math.sin(a) * out * .6, tone = .13 + .13 * hash(n, 8, 8);
    [[1.12, -.35, .35], [.9, .3, .8], [.62, .8, 1.05], [.5, 1, 1.15], [.36, .92, .4], [.1, .3, .05]].forEach(([r, y, light], ring) => {
      for (let k = 0; k <= sides; k++) {
        const t = k / sides * Math.PI * 2, rib = 1 + (ring < 4 ? .13 * Math.sin(k * 2.1 + n) : 0);
        pos.push(Math.cos(a) * out + Math.cos(t) * big * r * rib + lx * y * tall * 3, y * tall, Math.sin(a) * out + Math.sin(t) * big * r * rib + lz * y * tall * 3);
        const c = light * tone; colors.push(c, c * .93, c * .86);
        if (ring && k) { const q = pos.length / 3 - 1; index.push(q - sides - 2, q - 1, q - sides - 1, q - sides - 1, q - 1, q); }
      }
    });
  }
  return solid(pos, colors, index);
}
export function makeUrchin() {
  const pos = [], colors = [], index = [], v = new THREE.Vector3(), s = new THREE.Vector3(), t = new THREE.Vector3();
  const body = new THREE.SphereGeometry(.3, 14, 9), p = body.attributes.position;
  for (let i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i) * .75 + .16, p.getZ(i)); colors.push(.10, .07, .06); }
  index.push(...body.index.array);
  for (let n = 0; n < 46; n++) {
    const y = 1 - 1.35 * (n + .5) / 46, r = Math.sqrt(1 - y * y), a = n * 2.39996, long = .5 + .3 * hash(n, 2, 2), first = pos.length / 3;
    v.set(r * Math.cos(a), y, r * Math.sin(a)); s.set(-Math.sin(a), 0, Math.cos(a)); t.crossVectors(v, s);
    [[.25, .032], [.45, .05], [.9, .044], [1, .022]].forEach(([u, w], ring) => {
      for (let k = 0; k < 6; k++) {
        const c = Math.cos(k * Math.PI / 3) * w, d = Math.sin(k * Math.PI / 3) * w, e = .25 + long * u;
        pos.push(v.x * e + s.x * c + t.x * d, v.y * e * .85 + .16 + s.y * c + t.y * d, v.z * e + s.z * c + t.z * d);
        const shade = .16 + .3 * u + .12 * hash(n, 9, ring); colors.push(shade * .6, shade * .4, shade * .3);
        if (ring) { const q = first + ring * 6 + k, o = first + ring * 6 + (k + 1) % 6; index.push(q - 6, o - 6, q, o - 6, o, q); }
      }
    });
  }
  return solid(pos, colors, index);
}
function solid(pos, colors, index) {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}
