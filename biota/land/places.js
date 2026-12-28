// What each place on land looks like: its ground, light, water and plants.
import { V3, hash, noise, small, smooth } from "./common.js?v=1";

// A valley floor with a river through it, rising toward the rim
const valley = ({ river, half, bank, deep, roll, hills, bars = 0 }) => (x, z) => {
  const gap = Math.abs(x - river(z)), b = smooth(half, half + bank, gap), far = smooth(60, 125, Math.hypot(x, z));
  return -deep + b * deep + (noise(x * 0.045, z * 0.045) - 0.5) * roll * b + (noise(x * 0.19 + 7, z * 0.19) - 0.5) * 0.2 + bars * smooth(0.55, 0.75, noise(x * 0.07 + 11, z * 0.05)) * (1 - b) + far * far * hills * (0.4 + noise(x * 0.02, z * 0.02 + 4));
};
const near = small ? 0.42 : 1, few = small ? 0.55 : 1;
const riverA = (z) => 15 + Math.sin(z * 0.045 + 0.3) * 10 + Math.sin(z * 0.017 + 1) * 7;
const riverB = (z) => 24 + Math.sin(z * 0.035 - 0.4) * 9;
const riverC = (z) => 9 + Math.sin(z * 0.03 + 0.5) * 8;

export const PLACES = {
  // Broadleaf river forest. About nine in ten fossil leaves here are from flowering plants.
  "hell-creek": {
    sun: new V3(-0.82, 0.4, -0.3).normalize(), sunColor: "#ffd3a0", sunPower: 4.6, fill: ["#b4cdea", "#6b5e3c", 1.35], exposure: 1.5,
    film: { mist: 0.015, mistColor: "#ffdba4", shade: "#76859c", rich: 1.2, contrast: 0.75 },
    haze: "#aebbc2", fog: 0.0048, sky: { low: "#9fc0dc", high: "#3f78b8", glow: "#ffcf92", cover: 0.55 }, floor: "#5b5f36",
    water: { level: -0.62, color: "#3d4a3c", opacity: 0.84 }, river: riverA,
    ground: valley({ river: riverA, half: 4.5, bank: 9, deep: 1.7, roll: 1.2, hills: 8 }),
    earth: { litter: ".74,.62,.46", moss: ".66,.8,.42", mud: "1.05,.86,.64", green: ".3", bare: ".55", shore: ".05" },
    start: [-7, 25, -0.32, 0.05],
    plants({ scatter, open, gap }) {
      const wood = (x, z) => open(x, z) > 33, edge = (x, z) => open(x, z) > 25, bank = (x, z) => gap(x, z) > 9 && gap(x, z) < 15 && Math.hypot(x + 7, z - 25) > 12;
      return [
        ["beech", [[-25, 13, 19, 1], ...scatter(24 * few, 27, 64, [15, 24], wood, 5.5)], { bend: 0.012, tint: [0.62, 0.6, 0.27], trunk: 0.02 }],
        ["elm", [...scatter(20 * few, 26, 66, [17, 27], wood, 5.5), ...scatter(4, 20, 50, [14, 18], bank, 12)], { bend: 0.012, tint: [0.5, 0.54, 0.25], trunk: 0.02 }],
        ["oak", [[-24, 2, 13, 1.1], [31, 14, 12, 4], ...scatter(8 * few, 30, 62, [12, 17], wood, 12)], { bend: 0.008, tint: [0.6, 0.6, 0.28], trunk: 0.07 }],
        ["maple", scatter(9 * few, 24, 58, [9, 16], edge, 8), { bend: 0.014, tint: [0.44, 0.47, 0.18], trunk: 0.025 }],
        ["spruce", scatter(9 * few, 32, 66, [22, 30], wood, 9), { bend: 0.01, tint: [0.8, 0.88, 0.58], trunk: 0.02 }],
        ["hazel", scatter(26 * few, 20, 56, [2.2, 4.8], edge, 3.4), { bend: 0.03, tint: [0.5, 0.62, 0.26], solid: false }],
        ["groundpalm", scatter(30 * near, 20, 50, [0.9, 1.7], edge, 2.2), { bend: 0.05, tint: [1.15, 1.25, 0.9], solid: false }],
        ["fern2", scatter(90 * near, 15, 50, [0.5, 1.0], edge), { bend: 0.06, tint: [0.8, 0.95, 0.6], solid: false, shadow: !small }],
        ["log", [[-11.5, 11, 0.7, 0.6], [6.5, -13, 0.85, 2.1], [-22, -20, 1, 4]], { bend: 0, solid: false }],
        ["deadtree", [[2.2, 4.5, 2.6, 0.7]], { bend: 0, tint: [0.95, 0.9, 0.82], trunk: 0.2 }],
        ["rock", scatter(14, 9, 40, [0.25, 0.7], () => true, 4).map((s) => [...s, s[2] * 0.3]), { bend: 0, tint: [0.72, 0.68, 0.6], solid: false }],
      ];
    },
    carpets: [
      { kind: "herb", count: 15000, tile: 38, blades: 5, tall: [0.16, 0.5], wide: 0.26, colors: ["#46602a", "#7d8a40"], grow: "float n=fbm(w*.13+3.);return smoothstep(.3,.5,n)*smoothstep(-.35,-.05,y);" },
      { kind: "frond", count: 7000, tile: 52, blades: 6, tall: [0.35, 0.95], wide: 0.17, colors: ["#41602c", "#78853c"], grow: "float n=fbm(w*.09+21.);return smoothstep(.42,.58,n)*smoothstep(-.3,0.,y);" },
      { kind: "blade", count: 5000, tile: 60, blades: 7, tall: [0.5, 1.2], wide: 0.014, arch: 0.35, colors: ["#6f8540", "#a3a862"], grow: "return smoothstep(-.85,-.6,y)*(1.-smoothstep(-.42,-.2,y))*smoothstep(.36,.55,vn(w*.16));" },
    ],
    far: { trees: ["beech", "elm", "spruce"], light: [1.35, 1.35, 1.5], tint: [0.5, 0.52, 0.28], spots: [[250, 16, 25], [260, 18, 28], [50, 24, 32]], open: 0 },
  },

  // A dry, seasonal plain. No grass and no flowers yet, so ferns cover the open ground.
  morrison: {
    sun: new V3(-0.74, 0.36, 0.5).normalize(), sunColor: "#ffcb92", sunPower: 5, fill: ["#c4d4e8", "#a07a52", 2.3], exposure: 0.92,
    haze: "#e3cfae", fog: 0.0052, sky: { low: "#a6c4dc", high: "#3b74b4", glow: "#ffc684", cover: 0.62 }, floor: "#8a6a44",
    water: { level: -0.78, color: "#6d6348", opacity: 0.86 }, river: riverB,
    ground: valley({ river: riverB, half: 5, bank: 14, deep: 1.7, roll: 1.8, hills: 5, bars: 0.55 }),
    earth: { litter: "1.05,.72,.46", moss: ".98,.86,.46", mud: "1.5,1.05,.72", green: ".5", bare: ".42", shore: "-.1" },
    start: [-3, 32, 0.1, 0.04],
    plants({ scatter, open, gap }) {
      const grove = (x, z) => open(x, z) > 30 && noise(x * 0.045 + 2, z * 0.045 + 8) > 0.5, side = (x, z) => gap(x, z) < 20 && gap(x, z) > 13 && Math.hypot(x + 3, z - 32) > 20;
      return [
        ["pine", [...scatter(24 * few, 34, 78, [16, 27], grove, 5), ...scatter(8 * few, 22, 70, [14, 22], side, 7)], { bend: 0.01, tint: [0.98, 1, 0.7], trunk: 0.02 }],
        ["fir", [...scatter(16 * few, 34, 78, [9, 19], grove, 5), ...scatter(8 * few, 24, 70, [7, 14], side, 6)], { bend: 0.01, tint: [0.92, 1, 0.7], trunk: 0.03 }],
        ["maple", scatter(6 * few, 28, 70, [8, 12], side, 9), { bend: 0.014, tint: [1.02, 0.92, 0.42], trunk: 0.025 }],
        ["groundpalm", scatter(56 * near, 10, 60, [0.7, 1.5], (x, z) => noise(x * 0.08, z * 0.08) > 0.55, 2), { bend: 0.04, tint: [1.3, 1.25, 0.8], solid: false }],
        ["deadtree", [[-15, 13, 3.4, 2.2], [13, -9, 2.6, 0.4]], { bend: 0, tint: [1.15, 1.02, 0.86], trunk: 0.2 }],
        ["rock", scatter(26, 9, 60, [0.25, 1.1], () => true, 4).map((s) => [...s, s[2] * 0.3]), { bend: 0, tint: [1.15, 0.86, 0.62], solid: false }],
      ];
    },
    carpets: [
      { kind: "frond", count: 17000, tile: 42, blades: 6, tall: [0.2, 0.62], wide: 0.17, colors: ["#7d7a35", "#b59a4d"], grow: "float n=fbm(w*.08+5.);return smoothstep(.3,.5,n)*smoothstep(-.55,-.1,y);" },
      { kind: "frond", count: 11000, tile: 130, near: 16, blades: 5, tall: [0.5, 1], wide: 0.34, colors: ["#857d38", "#b39a50"], grow: "float n=fbm(w*.08+5.);return smoothstep(.3,.5,n)*smoothstep(-.55,-.1,y);" },
      { kind: "blade", count: 4000, tile: 60, blades: 8, tall: [0.5, 1.3], wide: 0.012, arch: 0.25, colors: ["#6f7f3c", "#97924e"], grow: "return smoothstep(-.95,-.75,y)*(1.-smoothstep(-.5,-.25,y))*smoothstep(.45,.6,vn(w*.13));" },
    ],
    far: { trees: ["pine", "fir"], light: [1.6, 1.5], tint: [0.98, 0.95, 0.62], spots: [[170, 15, 25], [140, 9, 18]], open: 0.5 },
  },

  // Wide river, sandbars and flash floods, with more hunters than plant eaters
  "kem-kem": {
    sun: new V3(-0.8, 0.45, 0.05).normalize(), sunColor: "#ffe0b4", sunPower: 4.7, fill: ["#c6dcec", "#a3906a", 2.3], exposure: 0.9,
    haze: "#e4dcc4", fog: 0.0062, sky: { low: "#a9cbd8", high: "#3f86b4", glow: "#ffdca6", cover: 0.58 }, floor: "#7a7a58",
    water: { level: -0.6, color: "#4c6a5c", opacity: 0.8 }, river: riverC,
    ground: valley({ river: riverC, half: 15, bank: 13, deep: 1.95, roll: 1.1, hills: 4, bars: 1.5 }),
    earth: { litter: "1.5,1.12,.74", moss: "1,.96,.52", mud: "1.95,1.55,1.05", green: ".52", bare: ".34", shore: "-.22" },
    start: [-15, 19, -0.95, 0.03],
    plants({ scatter, open, gap }) {
      const shore = (x, z) => gap(x, z) > 27 && noise(x * 0.05 + 2, z * 0.05) > 0.4, low = (x, z) => gap(x, z) > 23;
      return [
        ["fir", scatter(26 * few, 34, 80, [12, 24], shore, 5), { bend: 0.01, tint: [0.8, 0.88, 0.46], trunk: 0.03 }],
        ["palm", scatter(26 * few, 26, 74, [3.5, 8], shore, 4.5), { bend: 0.03, tint: [0.92, 1.0, 0.66], trunk: 0.06 }],
        ["groundpalm", scatter(80 * near, 14, 60, [0.8, 1.9], low, 1.8), { bend: 0.05, tint: [1.2, 1.3, 0.86], solid: false }],
        ["fern2", scatter(90 * near, 12, 56, [0.5, 1.1], low), { bend: 0.06, tint: [0.92, 1, 0.6], solid: false, shadow: !small }],
        ["deadtree", [[-17, 7, 2.4, 2.6], [22, -17, 3.6, 0.4]], { bend: 0, tint: [1.2, 1.1, 0.96], trunk: 0.2 }],
        ["rock", scatter(12, 9, 50, [0.2, 0.7], () => true, 4).map((s) => [...s, s[2] * 0.3]), { bend: 0, tint: [1.2, 1.0, 0.76], solid: false }],
      ];
    },
    carpets: [
      { kind: "blade", count: 9000, tile: 64, blades: 8, tall: [0.6, 1.6], wide: 0.013, arch: 0.3, colors: ["#64803c", "#a0a057"], grow: "return smoothstep(-.95,-.7,y)*(1.-smoothstep(-.35,-.1,y))*smoothstep(.5,.68,vn(w*.1+4.));" },
      { kind: "frond", count: 10000, tile: 52, blades: 6, tall: [0.28, 0.8], wide: 0.15, colors: ["#5f7a35", "#9aa049"], grow: "float n=fbm(w*.1+15.);return smoothstep(.36,.56,n)*smoothstep(-.3,0.,y);" },
    ],
    far: { trees: ["fir", "palm"], light: [2.3, 1.3], tint: [0.84, 0.95, 0.6], spots: [[210, 14, 24], [120, 5, 9]], open: 0.25 },
  },
};
