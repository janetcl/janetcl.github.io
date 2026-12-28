// Places on land, and who lives there. Same shape as a dive site where the two overlap.
const N = Math.PI / 2;
// Skeletons for sculptures, read off the model at its own size ("fit").
// spine: name, from, to, reach, parent (the one before it unless given). Each limb: five points from hip to toe tip.
function skeleton(spine, limbs) {
  const rig = {}, legs = [], v = (p) => [p[0], p[1], p[2] || 0];
  let before;
  for (const [n, a, b, r, parent = before] of spine) { rig[n] = { at: v(a), to: v(b), r, parent, limb: n.startsWith("arm") && n }; before = n; }
  for (const { name, parent, pts: p, z: [z0, z1], r, ...gait } of limbs) {
    const side = Math.sign(z1), z = [z0, (z0 + z1 * 2) / 3, z1, z1, z1], bones = [0, 1, 2, 3].map((i) => name + i);
    bones.forEach((b, i) => (rig[b] = { at: [...p[i], z[i]], to: [...p[i + 1], z[i + 1]], r: r[i], parent: i ? bones[i - 1] : parent, side, limb: name, inner: 0.02, under: [p[0][1] + r[0] * 0.4, (p[0][1] + p[1][1]) / 2 + r[1] * 0.6, p[1][1], p[2][1]][i] }));
    legs.push({ bones, ...gait });
  }
  return { rig, legs, fit: true };
}
const biped = (l, r, more = {}) => [{ bones: l, phase: 0, ...more }, { bones: r, phase: 0.5, ...more }];

const wing = (side) => ["", "001", "002", "003", "004", "005"].map((n) => "Bone001_" + side + n);
const wings = { wings: [wing("L"), wing("R")], neck: ["Bone002", "Bone003", "Bone004"], jaw: "Bone006", legs: ["Bone_L002", "Bone_R002"] };

export const LAND_SPECIES = {
  tyrannosaurus: {
    id: "tyrannosaurus", name: "Tyrannosaurus rex", shortName: "T. rex", scientific: "Tyrannosaurus rex", color: "#8a5a3c",
    model: "trex", yaw: N, length: 12, count: 1, radius: 3.2, speed: 1.28, stride: 3.5, duty: 0.62, step: 0.55, bob: 0.06, roll: 0.025, shut: 0.4, graze: 0.12, swish: 0.8, home: [-10, -20], range: 17, bold: true, face: [-0.9],
    rig: {
      hip: { at: [0, 2.95, 0], to: [1.3, 2.9, 0], r: 1.05 },
      chest: { at: [1.3, 2.9, 0], to: [2.9, 2.85, 0], r: 1.05, parent: "hip" },
      neck1: { at: [2.9, 2.9, 0], to: [3.5, 3.0, 0], r: 0.7, parent: "chest" },
      neck2: { at: [3.5, 3.0, 0], to: [4.1, 3.2, 0], r: 0.62, parent: "neck1" },
      head: { at: [4.1, 3.2, 0], to: [5.95, 3.25, 0], r: 0.62, parent: "neck2" },
      jaw: { at: [4.35, 2.75, 0], to: [5.35, 2.0, 0], r: 0.36, parent: "head" },
      tail1: { at: [-1, 3.15, 0], to: [-2.2, 3.3, 0], r: 0.8, parent: "hip" },
      tail2: { at: [-2.2, 3.3, 0], to: [-3.4, 3.52, 0], r: 0.6, parent: "tail1" },
      tail3: { at: [-3.4, 3.52, 0], to: [-4.7, 3.75, 0], r: 0.5, parent: "tail2" },
      tail4: { at: [-4.7, 3.75, 0], to: [-6, 3.9, 0], r: 0.4, parent: "tail3" },
      hipL: { at: [0, 2.75, 0.8], to: [0.42, 1.65, 1.0], r: 0.62, parent: "hip", side: 1, inner: 0.3 },
      kneeL: { at: [0.42, 1.65, 1.0], to: [-0.72, 0.78, 1.0], r: 0.4, parent: "hipL", side: 1, inner: 0.3, under: 2.1 },
      ankleL: { at: [-0.72, 0.78, 1.0], to: [-0.3, 0.2, 1.0], r: 0.34, parent: "kneeL", side: 1, inner: 0.3, under: 1.3 },
      toesL: { at: [-0.3, 0.18, 1.0], to: [0.4, 0.08, 1.0], r: 0.34, parent: "ankleL", side: 1, inner: 0.3, under: 0.6 },
      hipR: { at: [0.1, 2.75, -0.8], to: [1.0, 1.75, -1.0], r: 0.62, parent: "hip", side: -1, inner: 0.3 },
      kneeR: { at: [1.0, 1.75, -1.0], to: [0.68, 0.78, -1.0], r: 0.4, parent: "hipR", side: -1, inner: 0.3, under: 2.1 },
      ankleR: { at: [0.68, 0.78, -1.0], to: [1.05, 0.2, -1.0], r: 0.34, parent: "kneeR", side: -1, inner: 0.3, under: 1.3 },
      toesR: { at: [1.05, 0.18, -1.0], to: [1.8, 0.08, -1.0], r: 0.34, parent: "ankleR", side: -1, inner: 0.3, under: 0.6 },
    },
    legs: [{ bones: ["hipL", "kneeL", "ankleL", "toesL"], phase: 0, home: 0.6 }, { bones: ["hipR", "kneeR", "ankleR", "toesR"], phase: 0.5, home: -0.7 }],
    tail: ["tail1", "tail2", "tail3", "tail4"], neck: ["neck1", "neck2"], head: "head", jaw: "jaw",
    size: "About 12 m long", share: "24% of the large dinosaurs found here",
    note: "It strolled. The sway of its tail suggests a walking pace near 4.6 km/h, about the same as yours.",
    source: ["Van Bijlert and others, 2021", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8059583"],
    guess: "Color is a guess. So is the bare skin.",
  },
  triceratops: {
    id: "triceratops", name: "Triceratops", shortName: "Triceratops", scientific: "Triceratops horridus", color: "#6d6a4b",
    model: "triceratops",  yaw: -N, length: 8, count: 4, radius: 2.4, speed: 0.95, stride: 1.75, duty: 0.7, step: 0.24, bob: 0.025, graze: 0.32, nod: -0.05, home: [-9, -4], range: 15, herd: 7, face: [-0.5, 0.2, -2.6, -0.3],
    legs: [
      { bones: ["Bone032", "Bone033", "Bone034", "Bone035"], phase: 0, curl: 0.35, heel: 0.35 },
      { bones: ["Bone022", "Bone023", "Bone024", "Bone025"], phase: 0.5, curl: 0.35, heel: 0.35 },
      { bones: ["Bone027", "Bone028", "Bone029", "Bone030"], phase: 0.25, curl: 0.35, heel: 0.3 },
      { bones: ["Bone017", "Bone018", "Bone019", "Bone020"], phase: 0.75, curl: 0.35, heel: 0.3 },
    ],
    tail: ["Bone005", "Bone006", "Bone007", "Bone008", "Bone009", "Bone010", "Bone011", "Bone012"], neck: ["Bone003"],
    size: "About 8 m long", share: "40% of the large dinosaurs found here",
    note: "The most common big dinosaur in these rocks: 72 of the 180 or so counted over ten summers of digging.",
    source: ["Horner and others, 2011", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3036655"],
    guess: "Nobody knows if they lived in herds. Finding several together is rare.",
  },
  ankylosaurus: {
    id: "ankylosaurus", name: "Ankylosaurus", shortName: "Ankylosaurus", scientific: "Ankylosaurus magniventris", color: "#7b5a3a",
    model: "ankylosaurus", yaw: N, length: 7, count: 1, radius: 2, speed: 0.6, stride: 1.05, duty: 0.72, step: 0.13, bob: 0.012, graze: 0.2, nod: 0.05, swish: 1.7, home: [4, 8], range: 10, face: [-2.7],
    rig: {
      hip: { at: [0.3, 1.55, 0], to: [1.2, 1.7, 0], r: 0.8 },
      chest: { at: [1.2, 1.7, 0], to: [2.2, 1.6, 0], r: 0.8, parent: "hip" },
      neck: { at: [2.2, 1.55, 0], to: [2.7, 1.5, 0], r: 0.5, parent: "chest" },
      head: { at: [2.7, 1.5, 0], to: [3.45, 1.2, 0], r: 0.45, parent: "neck" },
      tail1: { at: [-0.6, 1.5, 0], to: [-1.3, 1.45, 0], r: 0.5, parent: "hip" },
      tail2: { at: [-1.3, 1.45, 0], to: [-2, 1.42, 0], r: 0.36, parent: "tail1" },
      tail3: { at: [-2, 1.42, 0], to: [-2.7, 1.44, 0], r: 0.3, parent: "tail2" },
      tail4: { at: [-2.7, 1.45, 0], to: [-3.4, 1.5, 0], r: 0.35, parent: "tail3" },
      hipL: { at: [0.55, 1.3, 0.5], to: [0.72, 0.85, 0.54], r: 0.3, parent: "hip", side: 1, inner: 0.15, under: 1.35 },
      kneeL: { at: [0.72, 0.85, 0.54], to: [0.55, 0.38, 0.54], r: 0.24, parent: "hipL", side: 1, inner: 0.15, under: 1.1 },
      ankleL: { at: [0.55, 0.38, 0.54], to: [0.66, 0.13, 0.54], r: 0.24, parent: "kneeL", side: 1, inner: 0.15, under: 0.8 },
      toesL: { at: [0.66, 0.12, 0.54], to: [0.9, 0.05, 0.54], r: 0.22, parent: "ankleL", side: 1, inner: 0.15, under: 0.3 },
      hipR: { at: [0.55, 1.3, -0.5], to: [0.72, 0.85, -0.54], r: 0.3, parent: "hip", side: -1, inner: 0.15, under: 1.35 },
      kneeR: { at: [0.72, 0.85, -0.54], to: [0.55, 0.38, -0.54], r: 0.24, parent: "hipR", side: -1, inner: 0.15, under: 1.1 },
      ankleR: { at: [0.55, 0.38, -0.54], to: [0.66, 0.13, -0.54], r: 0.24, parent: "kneeR", side: -1, inner: 0.15, under: 0.8 },
      toesR: { at: [0.66, 0.12, -0.54], to: [0.9, 0.05, -0.54], r: 0.22, parent: "ankleR", side: -1, inner: 0.15, under: 0.3 },
      armL: { at: [1.75, 1.25, 0.5], to: [1.62, 0.75, 0.54], r: 0.3, parent: "chest", side: 1, inner: 0.15, under: 1.35 },
      elbowL: { at: [1.62, 0.75, 0.54], to: [1.7, 0.3, 0.54], r: 0.24, parent: "armL", side: 1, inner: 0.15, under: 1.0 },
      wristL: { at: [1.7, 0.3, 0.54], to: [1.78, 0.12, 0.54], r: 0.24, parent: "elbowL", side: 1, inner: 0.15, under: 0.6 },
      handL: { at: [1.78, 0.11, 0.54], to: [2.02, 0.05, 0.54], r: 0.22, parent: "wristL", side: 1, inner: 0.15, under: 0.3 },
      armR: { at: [1.75, 1.25, -0.5], to: [1.62, 0.75, -0.54], r: 0.3, parent: "chest", side: -1, inner: 0.15, under: 1.35 },
      elbowR: { at: [1.62, 0.75, -0.54], to: [1.7, 0.3, -0.54], r: 0.24, parent: "armR", side: -1, inner: 0.15, under: 1.0 },
      wristR: { at: [1.7, 0.3, -0.54], to: [1.78, 0.12, -0.54], r: 0.24, parent: "elbowR", side: -1, inner: 0.15, under: 0.6 },
      handR: { at: [1.78, 0.11, -0.54], to: [2.02, 0.05, -0.54], r: 0.22, parent: "wristR", side: -1, inner: 0.15, under: 0.3 },
    },
    legs: [
      { bones: ["hipL", "kneeL", "ankleL", "toesL"], phase: 0, curl: 0.3, heel: 0.3 },
      { bones: ["hipR", "kneeR", "ankleR", "toesR"], phase: 0.5, curl: 0.3, heel: 0.3 },
      { bones: ["armL", "elbowL", "wristL", "handL"], phase: 0.25, curl: 0.3, heel: 0.3 },
      { bones: ["armR", "elbowR", "wristR", "handR"], phase: 0.75, curl: 0.3, heel: 0.3 },
    ],
    tail: ["tail1", "tail2", "tail3", "tail4"], neck: ["neck"], head: "head",
    size: "6 to 8 m long", share: "Rare",
    note: "Armor from neck to tail, ending in a club of solid bone. The biggest ones may have reached 8 meters.",
    source: ["Arbour and Mallon, 2017", "https://facetsjournal.com/doi/10.1139/facets-2017-0063"],
    guess: "The spikes here are taller than the low plates found so far.",
  },
  pachycephalosaurus: {
    id: "pachycephalosaurus", name: "Pachycephalosaurus", shortName: "Pachycephalosaurus", scientific: "Pachycephalosaurus wyomingensis", color: "#a07a5c",
    model: "pachycephalosaurus", yaw: N, length: 4, count: 2, radius: 1.3, speed: 1.1, stride: 1.5, duty: 0.6, step: 0.2, bob: 0.03, graze: 0.4, home: [-19, 14], range: 9, herd: 4, face: [-0.9, 2.4], display: true, clipRest: true,
    legs: biped(["Bone017", "Bone018", "Bone019", "Bone020"], ["Bone012", "Bone013", "Bone014", "Bone015"]),
    tail: ["Bone001", "Bone002", "Bone003", "Bone004", "Bone005"], neck: ["Bone009"], head: "Bone010",
    size: "About 4 m long here", share: "Rare",
    note: "Across dome-headed dinosaurs, 22% of domes carry healed-over injuries, mostly near the top. That fits butting heads.",
    source: ["Peterson and others, 2013", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3712952"],
    guess: "Not everyone agrees. Some think the dome was for show.",
  },
  ornithomimid: {
    id: "ornithomimid", name: "Ostrich mimic", shortName: "Ostrich mimic", scientific: "Ornithomimidae", color: "#b89a78",
    model: "struthiomimus", yaw: N, length: 4.3, count: 6, radius: 0.9, speed: 1.4, run: 7, reach: 1.7, stride: 1.75, duty: 0.58, step: 0.3, bob: 0.035, graze: 0.7, home: [-20, -2], range: 20, herd: 5, shy: 9,
    legs: biped(["UpperLegL001R", "LowerLegL001R", "LegL001R", "FootL001R"], ["UpperLegL", "LowerLegL", "LegL", "FootL"]),
    tail: ["Tail01", "Tail02", "Tail03", "Tail04", "Tail05", "Tail06", "Tail07", "Tail08"], neck: ["Neck0", "Neck1", "Neck2"], head: "Head",
    size: "About 4 m long", share: "Uncommon",
    note: "Long legs, a small beak and no teeth. Walk up to them slowly, or they’ll run.",
    source: ["Horner and others, 2011", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3036655"],
    guess: "Relatives had feathers, so these probably did too. This one is shown without.",
  },
  infernodrakon: {
    id: "infernodrakon", name: "Infernodrakon", shortName: "Infernodrakon", scientific: "Infernodrakon hastacollis", color: "#a5505a",
    model: "quetzalcoatlus", yaw: N, length: 4.1, span: true, count: 3, radius: 1, flies: true, ...wings,
    size: "3 to 4 m across the wings", share: "One neck bone, so far",
    note: "A flying reptile, not a dinosaur. Its single neck bone was filed under Quetzalcoatlus until 2025, when it got its own name.",
    source: ["Thomas and others, 2025", "https://www.sci.news/paleontology/infernodrakon-hastacollis-13755.html"],
    guess: "Everything except that bone is borrowed from its relatives.",
  },

  // ---------- Morrison Formation ----------
  brontosaurus: {
    id: "brontosaurus", name: "Brontosaurus", shortName: "Brontosaurus", scientific: "Brontosaurus excelsus", color: "#8b7458",
    model: "brontosaurus", cut: 1.4, yaw: 0, length: 21, count: 2, radius: 4.4, speed: 0.95, stride: 2.2, duty: 0.74, step: 0.4, bob: 0.04, roll: 0.02, graze: 0.34, nod: 0.12, carry: 0.16, swish: 1.1, home: [-9, -9], range: 24, herd: 14, face: [-0.35, -0.6],
    hide: { back: "#5b4a3a", side: "#8a7257", belly: "#b9a280", tall: 3.2, scale: 1.4 },
    ...skeleton([
      ["hip", [0.4, 2.3], [1.2, 2.35], 0.75], ["chest", [1.2, 2.35], [2.3, 2.2], 0.75],
      ["neck1", [2.5, 2.4], [3.4, 2.75], 0.42], ["neck2", [3.4, 2.75], [4.3, 2.95], 0.36], ["neck3", [4.3, 2.95], [5.3, 3.1], 0.3], ["neck4", [5.3, 3.1], [6.3, 3.25], 0.28], ["head", [6.4, 3.25], [7.1, 2.95], 0.25],
      ["tail1", [-0.4, 2.3], [-1.6, 2.4], 0.45, "hip"], ["tail2", [-1.6, 2.4], [-2.8, 2.7], 0.32], ["tail3", [-2.8, 2.7], [-4, 2.97], 0.25], ["tail4", [-4, 2.97], [-5.2, 3.25], 0.2], ["tail5", [-5.2, 3.25], [-6.4, 3.52], 0.2],
    ], [
      { name: "hl", parent: "hip", pts: [[0.42, 1.95], [0.42, 1.1], [0.15, 0.4], [0.2, 0.14], [0.42, 0.06]], z: [0.45, 0.65], r: [0.4, 0.3, 0.24, 0.24], phase: 0, curl: 0.3, heel: 0.3, bend: -1, set: { x: 0.35 } },
      { name: "hr", parent: "hip", pts: [[0.85, 1.95], [1.15, 1.1], [1.27, 0.4], [1.32, 0.14], [1.54, 0.06]], z: [-0.45, -0.6], r: [0.4, 0.28, 0.22, 0.24], phase: 0.5, curl: 0.3, heel: 0.3, bend: -1, set: { x: 0.55 } },
      { name: "fl", parent: "chest", pts: [[1.75, 1.7], [1.55, 0.95], [1.78, 0.36], [1.85, 0.14], [2.05, 0.06]], z: [0.55, 0.75], r: [0.36, 0.26, 0.22, 0.22], phase: 0.25, curl: 0.3, heel: 0.3, set: { x: 2.2, y: 0.12 } },
      { name: "fr", parent: "chest", pts: [[2.1, 1.7], [1.92, 0.95], [1.97, 0.36], [2.0, 0.14], [2.18, 0.06]], z: [-0.5, -0.56], r: [0.36, 0.26, 0.2, 0.22], phase: 0.75, curl: 0.3, heel: 0.3, set: { x: 2.2, y: 0.12 } },
    ]),
    tail: ["tail1", "tail2", "tail3", "tail4", "tail5"], neck: ["neck1", "neck2", "neck3", "neck4"], head: "head",
    size: "About 21 m long", share: "Named in 1879",
    note: "Folded into Apatosaurus for more than a century. A detailed 2015 comparison gave it its own name back.",
    source: ["Tschopp and others, 2015", "https://peerj.com/articles/857/"],
    guess: "Some researchers still count it as Apatosaurus. Color is a guess.",
  },
  stegosaurus: {
    id: "stegosaurus", name: "Stegosaurus", shortName: "Stegosaurus", scientific: "Stegosaurus stenops", color: "#77754c",
    model: "stegosaurus", cut: 0.58, yaw: 0, length: 6.5, count: 3, radius: 1.8, speed: 0.75, stride: 1.35, duty: 0.72, step: 0.17, bob: 0.018, graze: 0.3, nod: 0.02, swish: 1.6, home: [3, 13], range: 14, herd: 7, face: [2.7, -0.5, 0.4],
    ...skeleton([
      ["hip", [-0.6, 1.5], [0.4, 1.55], 0.65], ["chest", [0.4, 1.55], [1.3, 1.35], 0.6], ["neck", [1.5, 1.35], [2.5, 1.28], 0.34], ["head", [2.6, 1.28], [3.4, 1.1], 0.28],
      ["tail1", [-1.1, 1.6], [-1.8, 1.55], 0.42, "hip"], ["tail2", [-1.8, 1.55], [-2.5, 1.5], 0.3], ["tail3", [-2.5, 1.5], [-3.4, 1.55], 0.25],
    ], [
      { name: "hl", parent: "hip", pts: [[-0.45, 1.25], [-0.32, 0.7], [-0.52, 0.27], [-0.44, 0.11], [-0.22, 0.05]], z: [0.45, 0.55], r: [0.32, 0.24, 0.2, 0.2], phase: 0, curl: 0.3, heel: 0.3 },
      { name: "hr", parent: "hip", pts: [[-0.45, 1.25], [-0.32, 0.7], [-0.52, 0.27], [-0.44, 0.11], [-0.22, 0.05]], z: [-0.45, -0.55], r: [0.32, 0.24, 0.2, 0.2], phase: 0.5, curl: 0.3, heel: 0.3 },
      { name: "fl", parent: "chest", pts: [[1.02, 1.05], [0.82, 0.6], [0.96, 0.24], [1.05, 0.1], [1.23, 0.05]], z: [0.45, 0.5], r: [0.3, 0.22, 0.18, 0.18], phase: 0.25, curl: 0.3, heel: 0.3 },
      { name: "fr", parent: "chest", pts: [[1.02, 1.05], [0.82, 0.6], [0.96, 0.24], [1.05, 0.1], [1.23, 0.05]], z: [-0.45, -0.5], r: [0.3, 0.22, 0.18, 0.18], phase: 0.75, curl: 0.3, heel: 0.3 },
    ]),
    tail: ["tail1", "tail2", "tail3"], neck: ["neck"], head: "head",
    size: "About 6.5 m long", share: "Common",
    note: "The spiked tail was a real weapon. One Allosaurus tail bone has a hole that a Stegosaurus spike fits, and the bone had begun to heal.",
    source: ["Smithsonian Magazine, on Carpenter and others, 2005", "https://www.smithsonianmag.com/science-nature/watch-out-for-that-thagomizer-98891562/"], guess: "The real plates were set in two staggered rows. Here they stand in pairs.",
  },
  allosaurus: {
    id: "allosaurus", name: "Allosaurus", shortName: "Allosaurus", scientific: "Allosaurus fragilis", color: "#8d7769",
    model: "allosaurus", cut: 0.98, yaw: 0, length: 8.5, count: 1, radius: 2, speed: 1.25, stride: 2.6, duty: 0.62, step: 0.4, bob: 0.045, roll: 0.025, shut: 0.34, graze: 0.12, home: [-24, 4], range: 20, bold: true, face: [-0.5],
    ...skeleton([
      ["hip", [-0.3, 2.1], [0.7, 2.0], 0.6], ["chest", [0.7, 2.0], [1.6, 1.95], 0.52], ["neck1", [1.65, 1.95], [2.3, 2.2], 0.38], ["neck2", [2.3, 2.2], [2.95, 2.35], 0.36], ["head", [3.0, 2.32], [4.1, 2.2], 0.32], ["jaw", [3.2, 1.95], [3.9, 1.62], 0.17],
      ["tail1", [-1, 2.05], [-1.9, 2.1], 0.46, "hip"], ["tail2", [-1.9, 2.1], [-2.8, 2.2], 0.32], ["tail3", [-2.8, 2.2], [-4.2, 2.62], 0.22],
      ["armL", [1.2, 1.3, 0.62], [2.3, 1.18, 0.6], 0.2, "chest"], ["armR", [1.2, 1.3, -0.62], [2.3, 1.18, -0.6], 0.2, "chest"],
    ], [
      { name: "hl", parent: "hip", pts: [[-0.45, 1.75], [-0.4, 1.02], [-1.52, 0.55], [-1.35, 0.13], [-0.6, 0.06]], z: [0.35, 0.55], r: [0.45, 0.26, 0.18, 0.2], phase: 0, set: { x: -0.8 } },
      { name: "hr", parent: "hip", pts: [[-0.15, 1.72], [0.25, 1.1], [-0.48, 0.55], [-0.32, 0.13], [0.42, 0.06]], z: [-0.35, -0.55], r: [0.45, 0.26, 0.18, 0.2], phase: 0.5, set: { x: -0.35 } },
    ]),
    tail: ["tail1", "tail2", "tail3"], neck: ["neck1", "neck2"], head: "head", jaw: "jaw",
    size: "About 8.5 m long", share: "The most common big hunter here",
    note: "In one Colorado quarry, 29% of 2,368 bones carry bite marks from big meat eaters. Some of the bitten bones were Allosaurus.",
    source: ["Drumheller and others, 2020", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7252595"],
    guess: "Color is a guess. The bites were probably scavenging, not fights.",
  },
  ceratosaurus: {
    id: "ceratosaurus", name: "Ceratosaurus", shortName: "Ceratosaurus", scientific: "Ceratosaurus nasicornis", color: "#5f6b42",
    model: "ceratosaurus", cut: 0.62, yaw: 0, length: 6, count: 1, radius: 1.4, speed: 1.15, stride: 1.9, duty: 0.6, step: 0.28, bob: 0.03, graze: 0.12, home: [-17, 21], range: 11, face: [-0.6],
    ...skeleton([
      ["hip", [0.4, 1.42], [1.1, 1.42], 0.4], ["chest", [1.1, 1.42], [1.8, 1.42], 0.36], ["neck", [1.85, 1.45], [2.35, 1.47], 0.3], ["head", [2.4, 1.47], [3, 1.4], 0.24],
      ["tail1", [0.1, 1.42], [-0.7, 1.42], 0.36, "hip"], ["tail2", [-0.7, 1.42], [-1.5, 1.43], 0.27], ["tail3", [-1.5, 1.43], [-2.2, 1.4], 0.2], ["tail4", [-2.2, 1.4], [-3, 1.22], 0.16],
    ], [
      { name: "hl", parent: "hip", pts: [[0.75, 1.25], [0.95, 0.78], [0.54, 0.42], [0.6, 0.1], [1.0, 0.05]], z: [0.3, 0.42], r: [0.28, 0.17, 0.12, 0.16], phase: 0 },
      { name: "hr", parent: "hip", pts: [[0.75, 1.25], [0.95, 0.78], [0.54, 0.42], [0.6, 0.1], [1.0, 0.05]], z: [-0.3, -0.42], r: [0.28, 0.17, 0.12, 0.16], phase: 0.5 },
    ]),
    tail: ["tail1", "tail2", "tail3", "tail4"], neck: ["neck"], head: "head",
    size: "About 6 m long", share: "Rare",
    note: "A blade of bone on its nose and a horn over each eye. It hunted the same ground as Allosaurus, but far fewer have been found.",
    source: ["National Park Service", "https://www.nps.gov/places/ceratosaurus.htm"],
    guess: "What the horns were for is unknown. Color is a guess.",
  },

  // ---------- Kem Kem ----------
  spinosaurus: {
    id: "spinosaurus", name: "Spinosaurus", shortName: "Spinosaurus", scientific: "Spinosaurus aegyptiacus", color: "#7c6146",
    model: "spinosaurus", cut: 1.35, yaw: 0, length: 14, count: 2, radius: 2.8, speed: 0.95, stride: 2.7, duty: 0.66, step: 0.4, bob: 0.04, roll: 0.02, shut: 0.2, graze: 0.3, nod: 0.05, swish: 1.5, home: [8, 4], range: 22, herd: 15, wades: 1.25, bold: true, face: [2.5, -0.6],
    ...skeleton([
      ["hip", [0.1, 2.7], [1.3, 2.7], 0.95], ["chest", [1.3, 2.7], [2.6, 2.75], 0.85], ["neck1", [2.7, 2.85], [3.6, 3.2], 0.55], ["neck2", [3.6, 3.2], [4.6, 3.35], 0.5], ["head", [4.7, 3.35], [6.9, 3.3], 0.45], ["jaw", [5.3, 2.8], [6.7, 2.62], 0.24],
      ["tail1", [-1, 2.65], [-2.3, 2.6], 0.75, "hip"], ["tail2", [-2.3, 2.6], [-3.6, 2.8], 0.65], ["tail3", [-3.6, 2.8], [-5, 3], 0.62], ["tail4", [-5, 3], [-6.8, 3.15, -0.6], 0.65],
      ["armL", [2.45, 1.85, 0.6], [2.4, 0.6, 0.52], 0.3, "chest"], ["armR", [2.3, 1.85, -0.6], [2.25, 0.6, -0.42], 0.3, "chest"],
    ], [
      { name: "hl", parent: "hip", pts: [[-0.1, 2.2], [0.1, 1.4], [-0.98, 0.82], [-0.72, 0.16], [0.05, 0.1]], z: [0.45, 0.42], r: [0.55, 0.36, 0.28, 0.32], phase: 0, set: { x: -0.3 } },
      { name: "hr", parent: "hip", pts: [[0.55, 2.15], [1.12, 1.45], [0.84, 0.74], [1.15, 0.15], [2.05, 0.1]], z: [-0.45, -0.68], r: [0.55, 0.36, 0.28, 0.32], phase: 0.5, set: { x: 0.5 } },
    ]),
    tail: ["tail1", "tail2", "tail3", "tail4"], neck: ["neck1", "neck2"], head: "head", jaw: "jaw",
    size: "About 14 m long", share: "Mostly teeth, few skeletons", note: "Its tail was a tall paddle. Tested on a robot in water, the shape pushed far better than other hunting dinosaurs’ tails.",
    source: ["Ibrahim and others, 2020", "https://www.nature.com/articles/s41586-020-2190-3"],
    guess: "How well it swam is still argued over. Here it wades.",
  },
  carcharodontosaurus: {
    id: "carcharodontosaurus", name: "Carcharodontosaurus", shortName: "Carcharodontosaurus", scientific: "Carcharodontosaurus saharicus", color: "#a08058",
    model: "allosaurus", cut: 0.98, tint: "#ffd2a0", yaw: 0, length: 12, count: 1, radius: 2.7, speed: 1.3, stride: 3.5, duty: 0.62, step: 0.5, bob: 0.055, roll: 0.025, shut: 0.34, graze: 0.12, home: [-24, -14], range: 13, bold: true, face: [-0.6],
    ...skeleton([
      ["hip", [-0.3, 2.1], [0.7, 2.0], 0.6], ["chest", [0.7, 2.0], [1.6, 1.95], 0.52], ["neck1", [1.65, 1.95], [2.3, 2.2], 0.38], ["neck2", [2.3, 2.2], [2.95, 2.35], 0.36], ["head", [3.0, 2.32], [4.1, 2.2], 0.32], ["jaw", [3.2, 1.95], [3.9, 1.62], 0.17],
      ["tail1", [-1, 2.05], [-1.9, 2.1], 0.46, "hip"], ["tail2", [-1.9, 2.1], [-2.8, 2.2], 0.32], ["tail3", [-2.8, 2.2], [-4.2, 2.62], 0.22],
      ["armL", [1.2, 1.3, 0.62], [2.3, 1.18, 0.6], 0.2, "chest"], ["armR", [1.2, 1.3, -0.62], [2.3, 1.18, -0.6], 0.2, "chest"],
    ], [
      { name: "hl", parent: "hip", pts: [[-0.45, 1.75], [-0.4, 1.02], [-1.52, 0.55], [-1.35, 0.13], [-0.6, 0.06]], z: [0.35, 0.55], r: [0.45, 0.26, 0.18, 0.2], phase: 0, set: { x: -0.8 } },
      { name: "hr", parent: "hip", pts: [[-0.15, 1.72], [0.25, 1.1], [-0.48, 0.55], [-0.32, 0.13], [0.42, 0.06]], z: [-0.35, -0.55], r: [0.45, 0.26, 0.18, 0.2], phase: 0.5, set: { x: -0.35 } },
    ]),
    tail: ["tail1", "tail2", "tail3"], neck: ["neck1", "neck2"], head: "head", jaw: "jaw",
    size: "About 12 m long", share: "One of four big hunters here",
    note: "At least four large meat-eating dinosaurs come from these layers, and very few plant eaters. Why is still an open question.",
    source: ["Ibrahim and others, 2020", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7188693"],
    guess: "Shown with the body of Allosaurus, a distant relative. The real skull was longer.",
  },
  alanqa: {
    id: "alanqa", name: "Alanqa", shortName: "Alanqa", scientific: "Alanqa saharica", color: "#a5505a",
    model: "quetzalcoatlus", yaw: N, length: 4, span: true, count: 4, radius: 1, flies: true, ...wings,
    size: "3 to 4 m across the wings", share: "A few pieces of jaw",
    note: "A flying reptile. One large neck bone suggests a few reached 6 m across.",
    source: ["Ibrahim and others, 2010", "https://pmc.ncbi.nlm.nih.gov/articles/PMC2877115"],
    guess: "Everything except the jaws is borrowed from its relatives.",
  },
};

// lat, lon: where the place sat on the Earth of its time (PALEOMAP model, GPlates Web Service). earth: that Earth, from
// the PaleoDEM closest in age. Hell Creek is about 66 million years old and its map is the one for 65.
export const LANDS = [
  {
    id: "hell-creek", short: "Hell Creek", name: "Hell Creek", region: "Montana, 66 million years ago", lat: 53.5, lon: -82.4, earth: "earth_65ma.webp", color: "#e0a45c",
    depth: "Late Cretaceous", temp: "warm, wet river plain",
    vibe: "A forested river plain, not long before the asteroid. Everyone here is known from the same layers of rock in eastern Montana.",
    species: ["tyrannosaurus", "triceratops", "ankylosaurus", "pachycephalosaurus", "ornithomimid", "infernodrakon"].map((id) => ({ id })),
  },
  {
    id: "morrison", short: "Morrison", name: "Morrison plain", region: "Colorado and Utah, 150 million years ago", lat: 36.2, lon: -60.6, earth: "earth_150ma.webp", color: "#d98a4e",
    depth: "Late Jurassic", temp: "dry, seasonal plain",
    vibe: "Open country with ferns where grass would grow today, and conifers along the rivers. Everyone here is known from the Morrison Formation.",
    species: ["brontosaurus", "stegosaurus", "allosaurus", "ceratosaurus"].map((id) => ({ id })),
  },
  {
    id: "kem-kem", short: "Kem Kem", name: "Kem Kem", region: "Morocco, 95 million years ago", lat: 18.3, lon: -5.0, earth: "earth_95ma.webp", color: "#62b0a0",
    depth: "Mid-Cretaceous", temp: "hot river delta",
    vibe: "Wide rivers, sandbars and an unusual number of large hunters. Everyone here is known from the Kem Kem rocks of eastern Morocco.",
    species: ["spinosaurus", "carcharodontosaurus", "alanqa"].map((id) => ({ id })),
  },
];
