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
    haze: "#aebbc2", fog: 0.0048, sky: { low: "#9fc0dc", high: "#3f78b8", glow: "#ffcf92", cover: 0.5, ridge: [0.13, 0.5], land: "#5f7480" }, floor: "#5b5f36",
    water: { level: -0.62, color: "#3d4a3c", opacity: 0.84 }, river: riverA,
    ground: valley({ river: riverA, half: 4.5, bank: 9, deep: 1.7, roll: 1.2, hills: 8 }),
    earth: { litter: ".74,.62,.46", moss: ".66,.8,.42", mud: "1.0,.8,.58", green: ".3", bare: ".55", shore: ".05" },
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
        ["groundpalm", scatter(30 * near, 20, 50, [0.9, 1.7], edge, 2.2), { bend: 0.05, tint: [1.9, 2.1, 1.3], solid: false }],
        ["fern2", scatter(90 * near, 15, 50, [0.5, 1.0], edge), { bend: 0.06, tint: [0.8, 0.95, 0.6], solid: false, shadow: !small }],
        ["log", [[-11.5, 11, 0.7, 0.6], [6.5, -13, 0.85, 2.1], [-22, -20, 1, 4]], { bend: 0, solid: false }],
        ["deadtree", [[2.2, 4.5, 2.6, 0.7]], { bend: 0, tint: [0.95, 0.9, 0.82], trunk: 0.2 }],
        ["rock", scatter(14, 9, 40, [0.25, 0.7], () => true, 4).map((s) => [...s, s[2] * 0.3]), { bend: 0, tint: [0.42, 0.42, 0.38], solid: false }],
      ];
    },
    carpets: [
      { kind: "herb", count: 15000, tile: 38, blades: 6, tall: [0.12, 0.36], wide: 0.17, colors: ["#46602a", "#7d8a40"], grow: "float n=fbm(w*.13+3.);return smoothstep(.3,.5,n)*smoothstep(-.35,-.05,y);" },
      { kind: "frond", count: 9000, tile: 52, blades: 9, tall: [0.35, 1.05], wide: 0.1, colors: ["#3f6128", "#7f8f3c"], grow: "float n=fbm(w*.09+21.);return smoothstep(.42,.58,n)*smoothstep(-.3,0.,y);" },
      { kind: "blade", count: 5000, tile: 60, blades: 7, tall: [0.5, 1.2], wide: 0.014, arch: 0.35, colors: ["#6f8540", "#a3a862"], grow: "return smoothstep(-.85,-.6,y)*(1.-smoothstep(-.42,-.2,y))*smoothstep(.36,.55,vn(w*.16));" },
    ],
    far: { trees: ["beech", "elm", "spruce"], light: [1.35, 1.35, 1.5], tint: [0.5, 0.52, 0.28], spots: [[250, 16, 25], [260, 18, 28], [50, 24, 32]], open: 0 },
  },

  // A dry, seasonal plain. No grass and no flowers yet, so ferns cover the open ground.
  morrison: {
    sun: new V3(-0.74, 0.36, 0.5).normalize(), sunColor: "#ffc78a", sunPower: 5.2, fill: ["#b9cdea", "#8a6a48", 1.3], exposure: 1.4,
    film: { mist: 0.011, mistColor: "#ffd2a0", shade: "#7d86a0", rich: 1.16, contrast: 0.75 },
    haze: "#c9bfb0", fog: 0.0046, sky: { low: "#a4c0d8", high: "#3a70b0", glow: "#ffc07c", cover: 0.52, ridge: [0.16, 0.35], land: "#7a7488" }, floor: "#8a6a44",
    water: { level: -0.78, color: "#4c4632", opacity: 0.86 }, river: riverB,
    ground: valley({ river: riverB, half: 5, bank: 14, deep: 1.7, roll: 1.8, hills: 5, bars: 0.55 }),
    earth: { litter: ".78,.68,.54", moss: ".74,.78,.46", mud: "1.12,.86,.64", green: ".42", bare: ".5", shore: "-.1" },
    start: [-3, 32, 0.1, 0.04],
    plants({ scatter, open, gap }) {
      const grove = (x, z) => open(x, z) > 30 && noise(x * 0.045 + 2, z * 0.045 + 8) > 0.6, side = (x, z) => gap(x, z) < 20 && gap(x, z) > 13 && Math.hypot(x + 3, z - 32) > 20;
      return [
        ["pine", [...scatter(24 * few, 34, 78, [16, 27], grove, 5), ...scatter(8 * few, 22, 70, [14, 22], side, 7)], { bend: 0.01, tint: [0.72, 0.74, 0.44], trunk: 0.02 }],
        ["fir", [...scatter(16 * few, 34, 78, [9, 19], grove, 5), ...scatter(8 * few, 24, 70, [7, 14], side, 6)], { bend: 0.01, tint: [0.66, 0.74, 0.44], trunk: 0.03 }],
        ["fern2", scatter(70 * near, 12, 56, [0.6, 1.3], (x, z) => gap(x, z) < 26 && gap(x, z) > 10), { bend: 0.06, tint: [0.92, 0.9, 0.52], solid: false, shadow: !small }],
        ["log", [[4, 19, 0.7, 2.4], [-21, -9, 0.9, 0.8]], { bend: 0, tint: [1.5, 1.35, 1.15], solid: false }],
        ["groundpalm", scatter(56 * near, 10, 60, [0.7, 1.5], (x, z) => noise(x * 0.08, z * 0.08) > 0.55, 2), { bend: 0.04, tint: [2.1, 2.1, 1.2], solid: false }],
        ["deadtree", [[-15, 13, 3.4, 2.2], [13, -9, 2.6, 0.4]], { bend: 0, tint: [1.15, 1.02, 0.86], trunk: 0.2 }],
        ["rock", scatter(26, 9, 60, [0.25, 1.1], () => true, 4).map((s) => [...s, s[2] * 0.3]), { bend: 0, tint: [0.62, 0.5, 0.4], solid: false }],
      ];
    },
    carpets: [
      { kind: "frond", count: 17000, tile: 44, blades: 9, tall: [0.2, 0.85], wide: 0.1, colors: ["#5d7034", "#a4944c"], grow: "float n=fbm(w*.08+5.),m=vn(w*.31+2.);return smoothstep(.36,.6,n+(m-.5)*.3)*(.55+.6*m)*smoothstep(-.55,-.1,y);" },
      { kind: "herb", count: 9000, tile: 34, blades: 5, tall: [0.06, 0.2], wide: 0.3, colors: ["#6b7238", "#a08a4e"], grow: "return smoothstep(.34,.52,fbm(w*.17+30.))*smoothstep(-.5,-.15,y);" },
      { kind: "frond", count: 11000, tile: 130, near: 17, blades: 5, tall: [0.4, 1], wide: 0.24, colors: ["#66733a", "#a4944c"], grow: "float n=fbm(w*.08+5.);return smoothstep(.4,.6,n)*smoothstep(-.55,-.1,y);" },
      { kind: "blade", count: 4000, tile: 60, blades: 8, tall: [0.5, 1.3], wide: 0.012, arch: 0.25, colors: ["#6f7f3c", "#97924e"], grow: "return smoothstep(-.95,-.75,y)*(1.-smoothstep(-.5,-.25,y))*smoothstep(.45,.6,vn(w*.13));" },
    ],
    far: { trees: ["pine", "fir"], light: [1.35, 1.35], tint: [0.6, 0.62, 0.4], spots: [[170, 15, 25], [140, 9, 18]], open: 0.58 },
  },

  // Wide river, sandbars and flash floods, with more hunters than plant eaters
  "kem-kem": {
    sun: new V3(-0.8, 0.45, 0.05).normalize(), sunColor: "#ffe0b4", sunPower: 4.8, fill: ["#bcd4ea", "#8f7c58", 1.35], exposure: 1.4,
    film: { mist: 0.0065, mistColor: "#ffe2b4", shade: "#7c8a9c", rich: 1.16, contrast: 0.75 },
    haze: "#c3c9c2", fog: 0.0058, sky: { low: "#a9cbd8", high: "#3f86b4", glow: "#ffdca6", cover: 0.48 }, floor: "#7a7a58",
    water: { level: -0.6, color: "#4a5238", opacity: 0.86 }, river: riverC,
    ground: valley({ river: riverC, half: 15, bank: 13, deep: 1.95, roll: 1.1, hills: 4, bars: 1.5 }),
    earth: { litter: ".95,.84,.66", moss: ".7,.8,.45", mud: "1.6,1.24,.84", green: ".52", bare: ".34", shore: "-.22" },
    start: [-15, 19, -0.95, 0.03],
    plants({ scatter, open, gap }) {
      const shore = (x, z) => gap(x, z) > 27 && noise(x * 0.05 + 2, z * 0.05) > 0.4, low = (x, z) => gap(x, z) > 23;
      return [
        ["fir", scatter(26 * few, 34, 80, [12, 24], shore, 5), { bend: 0.01, tint: [0.62, 0.7, 0.36], trunk: 0.03 }],
        ["palm", scatter(34 * few, 22, 74, [3.5, 9], shore, 4), { bend: 0.03, tint: [0.8, 0.88, 0.5], trunk: 0.06 }],
        ["groundpalm", scatter(80 * near, 14, 60, [0.8, 1.9], low, 1.8), { bend: 0.05, tint: [1.9, 2.1, 1.2], solid: false }],
        ["fern2", scatter(90 * near, 12, 56, [0.5, 1.1], low), { bend: 0.06, tint: [0.92, 1, 0.6], solid: false, shadow: !small }],
        ["deadtree", [[-17, 7, 2.4, 2.6], [22, -17, 3.6, 0.4]], { bend: 0, tint: [1.2, 1.1, 0.96], trunk: 0.2 }],
        ["rock", scatter(12, 9, 50, [0.2, 0.7], () => true, 4).map((s) => [...s, s[2] * 0.3]), { bend: 0, tint: [0.6, 0.52, 0.42], solid: false }],
      ];
    },
    carpets: [
      { kind: "blade", count: 12000, tile: 64, blades: 8, tall: [0.6, 1.7], wide: 0.013, arch: 0.3, colors: ["#64803c", "#a0a057"], grow: "return smoothstep(-.95,-.7,y)*(1.-smoothstep(-.35,-.1,y))*smoothstep(.36,.56,vn(w*.1+4.));" },
      { kind: "frond", count: 13000, tile: 52, blades: 9, tall: [0.28, 1.0], wide: 0.1, colors: ["#4d6f2e", "#8e9a44"], grow: "float n=fbm(w*.1+15.),m=vn(w*.3);return smoothstep(.27,.46,n+(m-.5)*.25)*(.6+.55*m)*smoothstep(-.42,-.12,y);" },
      { kind: "herb", count: 9000, tile: 34, blades: 5, tall: [0.08, 0.26], wide: 0.3, colors: ["#5c7434", "#97934a"], grow: "return smoothstep(.36,.54,fbm(w*.15+30.))*smoothstep(-.4,-.1,y);" },
    ],
    far: { trees: ["fir", "palm"], light: [1.7, 1.2], tint: [0.56, 0.64, 0.38], spots: [[210, 14, 24], [120, 5, 9]], open: 0.25 },
  },
};
