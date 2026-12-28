import * as THREE from "./three.js";

// Octopuses modelled as one continuous skin. A smooth distance field fuses
// mantle, neck, eye mounds, web and arm roots; eight spline arms grow from it.
//
// The motion borrows ideas Pixar has described for its octopus work: a bend that
// starts at the body and rolls down to the tip, suckers that plant, hold and
// peel away, and flesh that arrives a little after the muscle that moves it.

const { lerp, clamp, smoothstep } = THREE.MathUtils;
const TAU = Math.PI * 2;
const ARMS = 8, RINGS = 60, SIDES = 20, CUPS = 30;
const WEB_ROWS = 11, WEB_COLS = 12, WEB = 0.34; // the web runs a third of the way down each arm
const angles = Array.from({ length: ARMS }, (_, i) => ((i + 0.5) / ARMS) * TAU);
const ORIGIN = 0.07; // arm crown centre, forward of the wrapper origin
const ROOT = 0.13; // arms start this far out, inside the crown
const armRadius = (f) => 0.104 * Math.pow(1 - f, 1.18) + 0.0035;
const armLength = (i, reach) => (1.36 + 0.13 * Math.cos(angles[i]) + 0.07 * Math.sin(i * 4.1)) * reach;

// --------------------------------------------------------------------------
// Body: distance field polygonised once with surface nets
// --------------------------------------------------------------------------
function ellipsoid(x, y, z, rx, ry, rz) {
  const a = Math.hypot(x / rx, y / ry, z / rz);
  const b = Math.hypot(x / (rx * rx), y / (ry * ry), z / (rz * rz));
  return b < 1e-6 ? -Math.min(rx, ry, rz) : (a * (a - 1)) / b;
}
function capsule(x, y, z, a, b, ra, rb) {
  const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
  const px = x - a[0], py = y - a[1], pz = z - a[2];
  const t = clamp((px * dx + py * dy + pz * dz) / (dx * dx + dy * dy + dz * dz), 0, 1);
  return Math.hypot(px - dx * t, py - dy * t, pz - dz * t) - lerp(ra, rb, t);
}
function blend(a, b, k) {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
}

function field(x, y, z) {
  const side = Math.abs(z);
  // mantle leans back and sags towards the rear
  const c = 0.93, s = 0.36, mx = x + 0.27, my = y - 0.29;
  let d = ellipsoid(mx * c - my * s, mx * s + my * c, z, 0.33, 0.2 + 0.04 * smoothstep(-mx, -0.1, 0.25), 0.225);
  d = blend(d, capsule(x, y, z, [-0.06, 0.25, 0], [0.09, 0.17, 0], 0.135, 0.15), 0.11);
  d = blend(d, ellipsoid(x - 0.1, y - 0.285, side - 0.088, 0.088, 0.088, 0.07), 0.07);
  d = blend(d, ellipsoid(x - 0.08, y - 0.345, side - 0.105, 0.05, 0.047, 0.042), 0.045);
  d = blend(d, capsule(x, y, side, [0.05, 0.37, 0.105], [0.03, 0.425, 0.115], 0.014, 0.004), 0.03);
  d = blend(d, ellipsoid(x - ORIGIN, y - 0.085, z, 0.2, 0.09, 0.2), 0.1);
  let arms = 1;
  const a = Math.atan2(z, x - ORIGIN);
  const n = Math.round(a / (TAU / ARMS) - 0.5);
  for (let i = n - 1; i <= n + 1; i++) {
    const t = (i + 0.5) * (TAU / ARMS), ct = Math.cos(t), st = Math.sin(t);
    arms = blend(arms, capsule(x, y, z, [ORIGIN + ct * ROOT, 0.085, st * ROOT],
      [ORIGIN + ct * 0.235, 0.062, st * 0.235], 0.088, 0.05), 0.13);
  }
  d = blend(d, arms, 0.09);
  // siphon
  return blend(d, capsule(x, y, z, [-0.08, 0.17, 0.12], [0.0, 0.13, 0.225], 0.045, 0.026), 0.04);
}

// The same noise the skin shader uses, so folds in the flesh line up with their colour.
const fract = (a) => a - Math.floor(a);
const hash = (x, y, z) => { x = fract(x * .3183099 + .1) * 17; y = fract(y * .3183099 + .1) * 17; z = fract(z * .3183099 + .1) * 17; return fract(x * y * z * (x + y + z)); };
function noise(x, y, z) {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), e = (t) => t * t * (3 - 2 * t), u = e(x - i), v = e(y - j), w = e(z - k);
  const row = (b, c) => lerp(hash(i, j + b, k + c), hash(i + 1, j + b, k + c), u);
  return lerp(lerp(row(0, 0), row(1, 0), v), lerp(row(0, 1), row(1, 1), v), w);
}
// How far the skin stands out at a resting point: loose folds on the mantle, wrinkles, raised papillae.
function relief(x, y, z, up, depth) {
  const mantle = smoothstep(-x, -0.02, 0.2) * smoothstep(y, 0.12, 0.24);
  const fold = noise(x * 5 + 2, y * 13 + 2, z * 13 + 2) - .5, wrinkle = noise(x * 21 + 4, y * 21 + 4, z * 21 + 4) - .5;
  const papilla = smoothstep(noise(x * 15 + 6, y * 15 + 6, z * 15 + 6), .7, .9) * smoothstep(up, -.1, .5);
  return depth * (fold * lerp(.018, .04, mantle) + wrinkle * .016 + papilla * .011);
}
// Smooth normals for a grid of points, `cols` to a row. A ring closes on itself.
function gridNormals(pos, nor, rows, cols, ring) {
  for (let s = 0, w = 0; s < rows; s++) for (let k = 0; k < cols; k++, w += 3) {
    const a = 3 * (Math.max(0, s - 1) * cols + k), b = 3 * (Math.min(rows - 1, s + 1) * cols + k);
    const c = 3 * (s * cols + (k ? k - 1 : ring ? cols - 2 : 0)), d = 3 * (s * cols + (k < cols - 1 ? k + 1 : ring ? 1 : k));
    const sx = pos[b] - pos[a], sy = pos[b + 1] - pos[a + 1], sz = pos[b + 2] - pos[a + 2], kx = pos[d] - pos[c], ky = pos[d + 1] - pos[c + 1], kz = pos[d + 2] - pos[c + 2];
    const x = ky * sz - kz * sy, y = kz * sx - kx * sz, z = kx * sy - ky * sx, l = Math.hypot(x, y, z) || 1;
    nor[w] = x / l; nor[w + 1] = y / l; nor[w + 2] = z / l;
  }
}

const FAR = 0.06;
function polygonise() {
  const h = matchMedia("(pointer: coarse)").matches ? 0.0205 : 0.0158, lo = [-0.68, -0.1, -0.5], n = [1.24, 0.76, 1.01].map((l) => Math.ceil(l / h));
  const at = (i, j, k) => i + n[0] * (j + n[1] * k);
  const v = new Float32Array(n[0] * n[1] * n[2]);
  const sample = (i, j, k) => field(lo[0] + i * h, lo[1] + j * h, lo[2] + k * h);
  // Blocks far from the skin only need to know which side they are on.
  const B = 4;
  for (let k = 0; k < n[2]; k += B) for (let j = 0; j < n[1]; j += B) for (let i = 0; i < n[0]; i += B) {
    const middle = sample(i + 1.5, j + 1.5, k + 1.5), near = Math.abs(middle) < FAR;
    for (let c = k; c < Math.min(k + B, n[2]); c++) for (let b = j; b < Math.min(j + B, n[1]); b++)
      for (let a = i; a < Math.min(i + B, n[0]); a++) v[at(a, b, c)] = near ? sample(a, b, c) : middle;
  }
  const id = new Int32Array(v.length).fill(-1), rest = [], index = [];
  const edges = [];
  for (let a = 0; a < 8; a++) for (let b = 1; b < 8; b <<= 1) if (!(a & b)) edges.push([a, a | b]);
  for (let k = 0; k < n[2] - 1; k++) for (let j = 0; j < n[1] - 1; j++) for (let i = 0; i < n[0] - 1; i++) {
    let x = 0, y = 0, z = 0, hits = 0;
    const corner = (m) => v[at(i + (m & 1), j + ((m >> 1) & 1), k + (m >> 2))];
    const q0 = at(i, j, k), inside = v[q0] < 0, up = n[0], over = n[0] * n[1];
    if (v[q0 + 1] < 0 === inside && v[q0 + up] < 0 === inside && v[q0 + up + 1] < 0 === inside && v[q0 + over] < 0 === inside
      && v[q0 + over + 1] < 0 === inside && v[q0 + over + up] < 0 === inside && v[q0 + over + up + 1] < 0 === inside) continue;
    for (const [a, b] of edges) {
      const p = corner(a), q = corner(b);
      if (p < 0 === q < 0) continue;
      const t = p / (p - q);
      x += lerp(a & 1, b & 1, t); y += lerp((a >> 1) & 1, (b >> 1) & 1, t); z += lerp(a >> 2, b >> 2, t);
      hits++;
    }
    if (!hits) continue;
    id[at(i, j, k)] = rest.length / 3;
    rest.push(lo[0] + (i + x / hits) * h, lo[1] + (j + y / hits) * h, lo[2] + (k + z / hits) * h);
  }
  const step = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  for (let k = 1; k < n[2] - 1; k++) for (let j = 1; j < n[1] - 1; j++) for (let i = 1; i < n[0] - 1; i++) {
    const p = v[at(i, j, k)];
    for (let d = 0; d < 3; d++) {
      const q = v[at(i + step[d][0], j + step[d][1], k + step[d][2])];
      if (p < 0 === q < 0) continue;
      const u = step[(d + 1) % 3], w = step[(d + 2) % 3];
      const cell = (a, b) => id[at(i - a * u[0] - b * w[0], j - a * u[1] - b * w[1], k - a * u[2] - b * w[2])];
      const A = cell(0, 0), B = cell(1, 0), C = cell(1, 1), D = cell(0, 1);
      if (p < 0) index.push(A, B, C, A, C, D);
      else index.push(A, C, B, A, D, C);
    }
  }
  const normal = [], shade = [];
  const e = 0.006;
  for (let i = 0; i < rest.length; i += 3) {
    const [x, y, z] = [rest[i], rest[i + 1], rest[i + 2]];
    const g = [field(x + e, y, z) - field(x - e, y, z), field(x, y + e, z) - field(x, y - e, z), field(x, y, z + e) - field(x, y, z - e)];
    const l = Math.hypot(...g) || 1;
    normal.push(g[0] / l, g[1] / l, g[2] / l);
    // Creases see less of the light: how much nearer the flesh is than it would be over open skin
    let open = 1;
    for (const [far, much] of [[.03, .5], [.075, .45], [.15, .4]]) open -= much * clamp(1 - field(x + g[0] / l * far, y + g[1] / l * far, z + g[2] / l * far) / far, 0, 1);
    shade.push(clamp(open, .22, 1) * lerp(.45, 1, smoothstep(y, -.01, .12)));
  }
  return { rest, normal, shade, index };
}

let bodyShape, hide;

// The slow parts, done ahead of the dive that needs them.
export function prepareOctopus() {
  if (!hide) {
    hide = new THREE.TextureLoader().load("skins/octopus-skin.webp?v=1");
    hide.colorSpace = THREE.SRGBColorSpace;
    hide.wrapS = hide.wrapT = THREE.RepeatWrapping;
    hide.anisotropy = 8;
  }
  bodyShape ||= polygonise();
}

// --------------------------------------------------------------------------
// Skin: photographed hide projected in rest space so it travels with the flesh
// --------------------------------------------------------------------------
// How each species wears the same hide. `tint` runs after the day octopus's own
// colouring; `reach` is arm length and `form` reshapes the resting body.
const LOOKS = {
  dayOctopus: { reach: 1, wrinkle: .0036, depth: .9, tint: "" },
  giantPacificOctopus: {
    reach: 1.16, wrinkle: .0034, depth: 1.1, cups: 0xa8705f, iris: ["#d9a86a", "#8c4a28", "#4a1a10", "#220a06"],
    // a heavy, baggy mantle
    form(p) { const rear = smoothstep(-p.x, .05, .4); p.x -= rear * .05; p.y += (p.y - .2) * rear * .16; p.z *= 1 + rear * .14; },
    tint: `
      float grain = dot(coarse, vec3(.34)) * .62 + dot(fine, vec3(.34)) * .38;
      // folds run along the mantle and down the arms, darker in the creases
      float fold = oNoise(vRest * vec3(5., 13., 13.) + 2.), pores = oNoise(vRest * 46.);
      hideCol = mix(vec3(.085, .010, .008), vec3(.46, .066, .032), smoothstep(.06, .66, mix(.33, grain, .75) + (fold - .5) * .4));
      hideCol = mix(hideCol, vec3(.52, .17, .10), smoothstep(.58, .9, cloud) * .5);
      hideCol *= .88 + .18 * smoothstep(.25, .7, pores);
      hideCol = mix(hideCol, vec3(.56, .25, .16), smoothstep(.7, .92, oNoise(vRest * 15. + 6.)) * .3 * smoothstep(0., .6, vRestN.y));
      hideCol = mix(hideCol, vec3(.50, .24, .19), smoothstep(-.1, -.7, vRestN.y) * .6);`,
  },
  blueRingOctopus: {
    reach: .74, wrinkle: .003, depth: .5, iris: ["#f0d79a", "#b88a3a", "#5a3a18", "#20140a"],
    // the mantle tapers to a small point
    form(p) { const rear = smoothstep(-p.x, .22, .56); p.x -= rear * rear * .13; const w = 1 - .42 * rear * rear; p.z *= w; p.y = .21 + (p.y - .21) * w;
      const out = Math.hypot(p.x - ORIGIN, p.z), short = out > .2 && p.y < .16 ? (.2 + (out - .2) * .45) / out : 1;
      p.x = ORIGIN + (p.x - ORIGIN) * short; p.z *= short; },
    tint: `
      float grain = dot(coarse, vec3(.34)) * .5 + dot(fine, vec3(.34)) * .5;
      hideCol = mix(vec3(.32, .15, .05), vec3(.76, .47, .20), smoothstep(.12, .6, grain + (cloud - .5) * .35));
      hideCol = mix(hideCol, vec3(.74, .62, .42), smoothstep(-.1, -.7, vRestN.y) * .7);
      vec3 ring = ringAt(vRest * 7.4);
      float px = foot * 7.4 + .015;
      float blot = 1. - smoothstep(ring.y + .09 - px, ring.y + .09 + px, ring.x);
      float line = smoothstep(.05 + px, .012, abs(ring.x - ring.y + .02)) * min(1., .07 / px);
      float pulse = .72 + .28 * sin(uBioTime * 1.7 + ring.z * 6.);
      hideCol = mix(hideCol, vec3(.17, .095, .035), blot * .86);
      hideCol = mix(hideCol, hideCol * 1.6, (1. - smoothstep(ring.y * .3, ring.y * .62, ring.x)) * .5);
      gBlue = line * pulse;
      hideCol = mix(hideCol, vec3(.02, .16, .55), line * .9);`,
    // spots scattered through the flesh: distance, size and phase of the nearest
    extra: `float gBlue;
      vec3 ringAt(vec3 p){ vec3 c = floor(p), best = vec3(9., 0., 0.);
        for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) for (int k = -1; k <= 1; k++) {
          vec3 g = c + vec3(float(i), float(j), float(k));
          vec3 o = .22 + .56 * vec3(oHash(g + .5), oHash(g + 17.3), oHash(g + 41.7));
          float d = length(p - g - o), size = .30 + .10 * oHash(g + 71.1);
          if (d - size < best.x - best.y) best = vec3(d, size, oHash(g + 93.9));
        } return best; }`,
    glow: "totalEmissiveRadiance += vec3(.0, .035, .15) * gBlue;",
  },
};

const skinShader = (look) => (shader) => {
  shader.uniforms.uHide = { value: hide };
  shader.vertexShader = "attribute float aShade; varying float vShade; attribute vec3 aRest; attribute vec3 aRestN; varying vec3 vRest; varying vec3 vRestN;\n" +
    shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vRest = aRest; vRestN = aRestN; vShade = aShade;");
  shader.fragmentShader = `
    uniform sampler2D uHide; varying float vShade; varying vec3 vRest; varying vec3 vRestN;
    float oHash(vec3 p){ p = fract(p * .3183099 + .1) * 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
    float oNoise(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
      return mix(mix(mix(oHash(i), oHash(i + vec3(1,0,0)), f.x), mix(oHash(i + vec3(0,1,0)), oHash(i + vec3(1,1,0)), f.x), f.y),
        mix(mix(oHash(i + vec3(0,0,1)), oHash(i + vec3(1,0,1)), f.x), mix(oHash(i + vec3(0,1,1)), oHash(i + vec3(1,1,1)), f.x), f.y), f.z); }
    vec3 hideAt(vec3 p){ vec3 w = pow(abs(normalize(vRestN)), vec3(4.)); w /= w.x + w.y + w.z;
      return texture2D(uHide, p.zy).rgb * w.x + texture2D(uHide, p.xz).rgb * w.y + texture2D(uHide, p.xy).rgb * w.z; }
    float gHide;
    float relief(vec3 p, float calm){ float patchy = .45 + 1.1 * smoothstep(.3, .75, oNoise(p * 7. + 11.)); return patchy * (dot(hideAt(p * 2.6), vec3(.45)) + dot(hideAt(p * 6.1 + .37), vec3(.3)) + pow(oNoise(p * 34.), 3.) * .5 * calm); }
    ${look.extra || ""}
  ` + shader.fragmentShader
    .replace("#include <map_fragment>", `
      float foot = max(length(dFdx(vRest)), length(dFdy(vRest))); // skin covered by one pixel
      vec3 coarse = hideAt(vRest * 2.6), fine = hideAt(vRest * 6.1 + .37);
      gHide = dot(coarse, vec3(.45)) + dot(fine, vec3(.3));
      vec3 hideCol = coarse * mix(vec3(1.), fine / .42, .5);
      hideCol = mix(vec3(dot(hideCol, vec3(.3, .55, .15))), hideCol, .55) * vec3(.46, .53, .50); // chocolate, not brick
      float cloud = oNoise(vRest * 4.3 + vec3(uBioTime * .06, 0., 0.));
      float blotch = oNoise(vRest * 9. + 3.);
      // chromatophores: dark patches drift, pale leucophore spots stay put
      hideCol *= mix(vec3(.50, .40, .38), vec3(1.18, 1.06, .98), smoothstep(.3, .66, cloud * .65 + blotch * .35));
      float spot = smoothstep(.62, .86, oNoise(vRest * 23. + 9.) + .12 * (gHide - .3)) * smoothstep(-.1, .5, vRestN.y);
      hideCol = mix(hideCol, vec3(.60, .52, .42), spot * .34);
      float under = smoothstep(-.15, -.75, vRestN.y);
      hideCol = mix(hideCol, vec3(.46, .40, .38), under * .7);
      ${look.tint}
      // deep creases go dark and warm, not grey
      diffuseColor.rgb *= hideCol * pow(vec3(vShade), vec3(.85, 1.15, 1.15));`)
    .replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
      roughnessFactor = mix(.5, .68, smoothstep(.3, .7, oNoise(vRest * 19. + 1.)));`)
    .replace("#include <opaque_fragment>", `{ // light that enters the flesh leaves again near its edges
        vec3 flesh = normalize(vNormal), up = normalize((viewMatrix * vec4(.2, 1., -.15, 0.)).xyz);
        float rim = 1. - abs(dot(flesh, normalize(vViewPosition))), toward = dot(flesh, up);
        // the light wraps round soft skin and fades slowly, instead of stopping at a line
        outgoingLight *= mix(.42, 1.1, smoothstep(-.7, .85, toward)) * (1. - .34 * rim * rim);
        // a warm glow where it passes from light into shadow, and at thin edges
        float turn = smoothstep(-.55, .05, toward) * (1. - smoothstep(.05, .65, toward));
        outgoingLight += diffuseColor.rgb * vec3(1.3, .62, .5) * (.26 * turn + .4 * pow(rim, 4.)) * vShade;
      }
      #include <opaque_fragment>`)
    .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
      { // wrinkles and papillae from the same photograph
        vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition);
        vec3 rx = dFdx(vRest), ry = dFdy(vRest);
        // relief finer than a pixel only sparkles, and depth is measured on the animal's own scale
        float calm = 1. - smoothstep(.006, .022, foot);
        float deep = ${look.wrinkle.toFixed(4)} * mix(.4, 1., calm) * min(1., (length(dpx) + length(dpy)) / (length(rx) + length(ry) + 1e-6));
        float here = relief(vRest, calm);
        vec3 r1 = cross(dpy, normal), r2 = cross(normal, dpx);
        float det = dot(dpx, r1);
        vec3 g = sign(det) * ((relief(vRest + rx, calm) - here) * r1 + (relief(vRest + ry, calm) - here) * r2) * deep;
        normal = normalize(abs(det) * normal - g);
      }`)
    .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>\n${look.glow || ""}`);
};

function eyeTexture(tones = ["#e0b565", "#a9722f", "#4a2415", "#241009"]) {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  const iris = g.createRadialGradient(64, 64, 8, 64, 64, 62);
  iris.addColorStop(0, tones[0]);
  iris.addColorStop(0.5, tones[1]);
  iris.addColorStop(0.85, tones[2]);
  iris.addColorStop(1, tones[3]);
  g.fillStyle = iris;
  g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 90; i++) {
    const a = (i / 90) * TAU;
    g.strokeStyle = i % 2 ? "rgba(40,16,6,.3)" : "rgba(255,220,150,.22)";
    g.beginPath(); g.moveTo(64 + Math.cos(a) * 18, 64 + Math.sin(a) * 18);
    g.lineTo(64 + Math.cos(a) * 52, 64 + Math.sin(a) * 52); g.stroke();
  }
  g.fillStyle = "#030303";
  g.beginPath(); g.ellipse(64, 63, 36, 9, 0, 0, TAU); g.fill();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function buildOctopus(sp) {
  prepareOctopus();
  const root = new THREE.Group();
  const v = sp.visual, look = LOOKS[sp.id] || LOOKS.dayOctopus;
  const skin = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.62, metalness: 0, envMapIntensity: 0.7 });
  // Read by enhanceProcedural in diveScene.js, which owns the water shading.
  skin.userData.water = { key: `octopus-hide-${sp.id}`, patch: skinShader(look), causticStrength: 0.26, scaleStrength: 0, isDenticle: false };

  const bodyGeo = new THREE.BufferGeometry();
  const rest = new Float32Array(bodyShape.rest);
  let flex = rest;
  bodyGeo.setAttribute("position", new THREE.BufferAttribute(rest.slice(), 3));
  bodyGeo.setAttribute("normal", new THREE.Float32BufferAttribute(bodyShape.normal, 3));
  bodyGeo.setAttribute("aRest", new THREE.BufferAttribute(rest, 3));
  bodyGeo.setAttribute("aRestN", new THREE.Float32BufferAttribute(bodyShape.normal, 3));
  bodyGeo.setIndex(bodyShape.index);
  const formed = (p) => { look.form?.(p); return p; };
  if (look.form) {
    const p = new THREE.Vector3();
    for (let i = 0; i < rest.length; i += 3) formed(p.fromArray(rest, i)).toArray(rest, i);
    bodyGeo.attributes.position.array.set(rest);
    bodyGeo.computeVertexNormals();
    bodyGeo.attributes.aRestN.array.set(bodyGeo.attributes.normal.array);
  }
  bodyGeo.setAttribute("aShade", new THREE.Float32BufferAttribute(bodyShape.shade, 1));
  { // folds and papillae stand out from the resting shape; the colour keeps to the smooth one
    const n = bodyGeo.attributes.normal, out = new Float32Array(rest.length);
    for (let i = 0; i < rest.length; i += 3) {
      const near = Math.hypot(rest[i] - .09, rest[i + 1] - .35, Math.abs(rest[i + 2]) - .115); // smooth round the eyes
      const d = relief(rest[i], rest[i + 1], rest[i + 2], n.array[i + 1], look.depth) * smoothstep(near, .04, .1);
      for (let k = 0; k < 3; k++) out[i + k] = rest[i + k] + n.array[i + k] * d;
    }
    flex = out;
    bodyGeo.attributes.position.array.set(out);
    bodyGeo.computeVertexNormals();
  }
  const body = new THREE.Mesh(bodyGeo, skin);
  body.frustumCulled = false;
  root.add(body);
  const bodyPos = bodyGeo.attributes.position;

  const eyes = [];
  const eyeGeo = new THREE.SphereGeometry(0.044, 28, 20);
  const ep = eyeGeo.attributes.position;
  for (let i = 0; i < ep.count; i++) eyeGeo.attributes.uv.setXY(i, 0.5 + ep.getX(i) / 0.088, 0.5 + ep.getY(i) / 0.088);
  const eyeMat = new THREE.MeshPhysicalMaterial({ map: eyeTexture(look.iris), roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05 });
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(eyeGeo, eyeMat);
    eye.position.set(0.093, 0.349, side * 0.119);
    eye.rotation.set(side * -0.12, side > 0 ? 0.3 : Math.PI - 0.3, 0);
    root.add(eye);
    eyes.push([eye, eye.position.clone()]);
  }

  // ---- arms ----
  const cups = new THREE.InstancedMesh(
    new THREE.LatheGeometry([[0, 0.25], [0.45, 0.3], [0.7, 0.62], [0.92, 0.7], [1, 0.45], [0.8, 0], [0.5, -0.5]]
      .map(([x, y]) => new THREE.Vector2(x, y)), 12),
    new THREE.MeshStandardMaterial({ color: look.cups || 0x9c7a6a, roughness: 0.55, side: THREE.DoubleSide }),
    ARMS * CUPS * 2);
  cups.frustumCulled = false;
  root.add(cups);

  const arms = angles.map((angle, i) => {
    const count = RINGS * (SIDES + 1);
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3), nor = new Float32Array(count * 3);
    const aRest = new Float32Array(count * 3), aRestN = new Float32Array(count * 3), shade = new Float32Array(count), stand = new Float32Array(count), index = [];
    const length = armLength(i, look.reach), ca = Math.cos(angle), sa = Math.sin(angle);
    for (let s = 0, q = 0; s < RINGS; s++) for (let k = 0; k <= SIDES; k++, q += 3) {
      const f = s / (RINGS - 1), t = (k / SIDES) * TAU, r = armRadius(f);
      const out = ROOT + f * length, across = Math.cos(t), up = Math.sin(t);
      // unrolled arm laid along its own bearing: continuous with the body's rest space
      aRest.set([ORIGIN + ca * out - sa * across * r, 0.06 + up * r, sa * out + ca * across * r], q);
      aRestN.set([-sa * across, up, ca * across], q);
      shade[q / 3] = lerp(.36, 1, smoothstep(up, -.75, .45)) * lerp(.72, 1, smoothstep(f, .02, .2));
      const seam = 3 * s * (SIDES + 1); // the last point of a ring is the first again
      stand[q / 3] = k === SIDES ? stand[seam / 3] : relief(aRest[q], aRest[q + 1], aRest[q + 2], up, look.depth) * Math.min(1, r / .05) * smoothstep(up, -.6, .1);
      if (s < RINGS - 1 && k < SIDES) {
        const a = s * (SIDES + 1) + k, b = a + SIDES + 1;
        index.push(a, a + 1, b, a + 1, b + 1, b);
      }
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
    geo.setAttribute("aRest", new THREE.BufferAttribute(aRest, 3));
    geo.setAttribute("aRestN", new THREE.BufferAttribute(aRestN, 3));
    geo.setAttribute("aShade", new THREE.BufferAttribute(shade, 1));
    geo.setIndex(index);
    const mesh = new THREE.Mesh(geo, skin);
    mesh.frustumCulled = false;
    root.add(mesh);
    return {
      angle, length, geo, pos, nor, stand,
      // neighbours never step together
      offset: ((i * 3) % ARMS) / ARMS,
      twist: i % 2 ? 1 : -1,
      spine: Array.from({ length: RINGS }, () => new THREE.Vector3()),
      up: Array.from({ length: RINGS }, () => new THREE.Vector3(0, 1, 0)), // away from whatever it lies on
      held: Array.from({ length: RINGS }, () => new THREE.Vector3()), // world-space, for drag
      grip: new Float32Array(RINGS), wide: new Float32Array(RINGS), tall: new Float32Array(RINGS),
    };
  });

  // ---- web: skin stretched between neighbouring arms, with a top, a thick rim and an underside ----
  const webs = arms.map((arm, i) => {
    const mate = arms[(i + 1) % ARMS], rows = WEB_ROWS * 2 + 3, cols = WEB_COLS + 1, count = rows * cols;
    const geo = new THREE.BufferGeometry(), pos = new Float32Array(count * 3), nor = new Float32Array(count * 3), cells = [], index = [];
    const aRest = new Float32Array(count * 3), aRestN = new Float32Array(count * 3), shade = new Float32Array(count);
    for (let q = 0, w = 0; q < rows; q++) for (let k = 0; k < cols; k++, w++) {
      const face = q <= WEB_ROWS ? 1 : q === WEB_ROWS + 1 ? 0 : -1, along = Math.min(q, rows - 1 - q, WEB_ROWS) / WEB_ROWS, u = k / WEB_COLS;
      const slack = Math.sin(u * Math.PI), f = along * WEB * (1 - .5 * slack ** .75) + (face ? 0 : .004);
      const out = (l) => ROOT + f * l, x = lerp(Math.cos(arm.angle) * out(arm.length), Math.cos(mate.angle) * out(mate.length), u), z = lerp(Math.sin(arm.angle) * out(arm.length), Math.sin(mate.angle) * out(mate.length), u);
      cells.push({ f, u, slack, along, face, fold: noise(x * 11 + 40, i * 3.3, z * 11) - .5 });
      aRest.set([ORIGIN + x, .06 + face * .01, z], w * 3);
      aRestN.set([0, face || .3, 0], w * 3);
      shade[w] = face < 0 ? .3 : lerp(.55, .95, along) * lerp(.7, 1, slack);
      if (q < rows - 1 && k < cols - 1) index.push(w, w + 1, w + cols, w + 1, w + cols + 1, w + cols);
    }
    for (const [name, data, n] of [["position", pos, 3], ["normal", nor, 3], ["aRest", aRest, 3], ["aRestN", aRestN, 3], ["aShade", shade, 1]]) geo.setAttribute(name, new THREE.BufferAttribute(data, n));
    geo.setIndex(index);
    const mesh = new THREE.Mesh(geo, skin);
    mesh.frustumCulled = false;
    root.add(mesh);
    return { arm, mate, geo, pos, nor, cells, rows, cols };
  });

  const size = 0.86 * (v.scale || 1);
  root.scale.setScalar(size);

  const tan = new THREE.Vector3(), right = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), nrm = new THREE.Vector3();
  const goal = new THREE.Vector3(), prevGoal = new THREE.Vector3(), centre = new THREE.Vector3();
  const matrix = new THREE.Matrix4(), scale = new THREE.Vector3(), q = new THREE.Quaternion(), basis = new THREE.Matrix4();
  const last = new THREE.Vector3(), velocity = new THREE.Vector3(), sag = new THREE.Vector3(), sagV = new THREE.Vector3(), late = new THREE.Vector3(), lateV = new THREE.Vector3();
  const bodyNor = bodyGeo.attributes.normal, faces = new Uint32Array(bodyShape.index);
  let squash = 0, squashV = 0, beatNo = 0, prop = 0;
  let started = false, gait = 0, stir = 0;

  const animate = (t, dt, paused, floor = null) => {
    if (paused) return;
    dt = clamp(dt || 0.016, 0.001, 0.05);
    const yaw = floor ? floor.yaw : 0, cy = Math.cos(yaw), sy = Math.sin(yaw);
    const px = floor ? floor.pos.x : 0, py = floor ? floor.pos.y : 0, pz = floor ? floor.pos.z : 0;
    const unit = floor ? floor.scale : size;
    const toWorld = (p, o) => o.set(px + (p.x * cy + p.z * sy) * unit, py + p.y * unit, pz + (-p.x * sy + p.z * cy) * unit);
    const toLocal = (p, o) => { const x = (p.x - px) / unit, z = (p.z - pz) / unit; return o.set(x * cy - z * sy, (p.y - py) / unit, x * sy + z * cy); };

    // The surface under a point of the body, and the gentler skin over it that arms follow, both in body units
    const feel = (at) => (x, z) => (at(px + (x * cy + z * sy) * unit, pz + (z * cy - x * sy) * unit) - py) / unit;
    const solid = floor && feel(floor.groundAt), over = floor ? feel(floor.overAt) : () => -0.14;

    // How fast the ground slips past, in body units along the body axes
    if (Math.hypot(px - last.x, py - last.y, pz - last.z) > 0.6 * unit) started = false; // set down somewhere new
    if (!started) last.set(px, py, pz);
    goal.set((px - last.x) / dt / unit, 0, (pz - last.z) / dt / unit).clampLength(0, 0.6);
    last.set(px, py, pz);
    velocity.lerp(goal, 1 - Math.exp(-dt * 2.2));
    const vx = velocity.x * cy - velocity.z * sy, vz = velocity.x * sy + velocity.z * cy;
    const speed = Math.hypot(vx, vz);
    const cadence = 0.15 + speed * 0.42;
    gait += dt * cadence;
    stir += dt;

    // Mantle hangs from the neck on a soft spring, so it trails every change of pace
    sagV.x += (-vx * 0.42 + 0.03 * Math.sin(stir * 0.83) - sag.x) * 22 * dt - sagV.x * 2.2 * dt;
    sagV.z += (-vz * 0.42 + 0.035 * Math.sin(stir * 0.61 + 1) - sag.z) * 22 * dt - sagV.z * 2.2 * dt;
    sag.addScaledVector(sagV, dt).clampLength(0, 0.15);
    // and its far end answers later still, so the whole bag wobbles rather than swings
    lateV.addScaledVector(goal.subVectors(sag, late), 34 * dt).multiplyScalar(1 - 1.9 * dt);
    late.addScaledVector(lateV, dt).clampLength(0, 0.2);
    // Now and then it slumps onto its arms and quivers back up
    const beat = (stir % 5.3) / 5.3, slump = 0.05 * smoothstep(beat, 0, 0.05) * (1 - smoothstep(beat, 0.16, 0.2));
    squashV += (slump + 0.035 * Math.sin(gait * TAU * 2) * Math.min(1, speed * 5) - squash) * 60 * dt - squashV * 2.6 * dt;
    squash = clamp(squash + squashV * dt, -0.12, 0.2);

    // Breath: slow fill, quicker squeeze through the siphon
    const b = (t * 0.34) % 1, fill = b < 0.64 ? smoothstep(b, 0, 0.64) : 1 - smoothstep(b, 0.64, 1);
    const heave = 0.012 * Math.sin(gait * TAU * 2) * Math.min(1, speed * 5) + 0.008 * Math.sin(t * 0.7);
    const hang = 0.026 * Math.sin(t * 0.9) + 0.02 + 0.5 * Math.hypot(late.x, late.z) ** 1.5, roll = 0.016 * Math.sin(t * 0.8 + 1), press = squash + 0.03 * (1 - fill);
    // A rock behind the head props the mantle up
    let rise = 0;
    if (floor) for (let i = 1; i < 5; i++) for (let k = -1; k < 2; k++) rise = Math.max(rise, solid(-0.13 * i + sag.x, k * 0.13 + sag.z) + 0.03 - 0.05 * i);
    prop = started ? lerp(prop, Math.min(rise, 0.5), 1 - Math.exp(-dt * 5)) : rise;
    const flesh = (x, y, z, o) => {
      const rear = smoothstep(-x, 0.0, 0.45), crown = smoothstep(y, 0.08, 0.24);
      const ripple = rear * (0.03 * Math.sin(t * 1.7 + x * 11 + y * 6) + 0.022 * Math.sin(t * 2.6 - x * 17 + z * 9));
      const swell = rear * (0.21 * fill - 0.09) + ripple;
      const lean = rear * rear, low = smoothstep(-y, -0.28, -0.08) * rear;
      // soft and full of water: what it loses in height it gains in width
      const spread = 1 + press * 0.62 * crown + 0.13 * low;
      return o.set(
        (x - 0.04) * spread + 0.04 + (x + 0.05) * swell * 0.35 + lerp(sag.x, late.x, lean) * rear,
        0.08 + (y - 0.08) * (1 - press * crown) + (y - 0.22) * swell * 0.9 + heave * crown - lean * hang + prop * rear,
        z * (1 + swell) * spread + lerp(sag.z, late.z, lean) * rear + lean * roll);
    };
    for (let i = 0; i < bodyPos.count; i++) {
      flesh(flex[i * 3], flex[i * 3 + 1], flex[i * 3 + 2], goal);
      if (floor && goal.y < 0.3 + prop) goal.y = Math.max(goal.y, solid(goal.x, goal.z) + 0.006); // soft flesh flattens on rock
      const k = i * 3, to = bodyPos.array;
      to[k] = goal.x; to[k + 1] = goal.y; to[k + 2] = goal.z;
    }
    bodyPos.needsUpdate = true;
    if ((beatNo ^= 1)) { // light the shape it is in now; every other frame is enough
      const p = bodyPos.array, n = bodyNor.array;
      n.fill(0);
      for (let i = 0; i < faces.length; i += 3) {
        const a = faces[i] * 3, b = faces[i + 1] * 3, c = faces[i + 2] * 3;
        const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], wx = p[c] - p[a], wy = p[c + 1] - p[a + 1], wz = p[c + 2] - p[a + 2];
        const x = (uy * wz - uz * wy) * 1e4, y = (uz * wx - ux * wz) * 1e4, z = (ux * wy - uy * wx) * 1e4;
        n[a] += x; n[a + 1] += y; n[a + 2] += z; n[b] += x; n[b + 1] += y; n[b + 2] += z; n[c] += x; n[c + 1] += y; n[c + 2] += z;
      }
      bodyNor.needsUpdate = true;
    }
    for (const [eye, at] of eyes) {
      flesh(at.x, at.y, at.z, eye.position);
      const blink = Math.max(0, Math.sin(t * 0.37 + 2) - 0.985) * 66;
      eye.scale.y = 1 - 0.75 * clamp(blink, 0, 1);
    }

    let cup = 0;
    arms.forEach((arm, n) => {
      const phase = (gait + arm.offset) % 1;
      const reachy = 0.5 + 0.5 * Math.sin(stir * 0.31 + n * 2.3);
      const step = arm.length / (RINGS - 1);
      const ca = Math.cos(arm.angle), sa = Math.sin(arm.angle);
      const stride = Math.min(0.42, (speed * 0.6) / cadence); // long enough that planted cups don't skate
      const target = (f, o) => {
        // Every point runs the same step a little later than the one above it:
        // hold the ground for 60% of the cycle, then peel, roll forward and plant.
        const p = (phase - f * 0.34 + 1) % 1;
        const swing = p > 0.6 ? (p - 0.6) / 0.4 : 0;
        const carry = p > 0.6 ? -0.5 + smoothstep(swing, 0, 1) : 0.5 - p / 0.6;
        const roll = Math.sin(swing * Math.PI) ** 2;
        const free = smoothstep(f, 0.08, 0.5);
        const sway = (0.2 * Math.sin(stir * 0.62 + n * 1.7 - f * 4.2) + 0.1 * Math.sin(stir * 1.07 + n - f * 7)) * free;
        const a = arm.angle + sway + 0.24 * arm.twist * f * f;
        const out = ROOT + f * arm.length * (0.9 + 0.05 * Math.sin(stir * 0.5 + n));
        const pull = stride * carry * free / (speed + 1e-4);
        o.set(ORIGIN + Math.cos(a) * out + vx * pull, 0, Math.sin(a) * out + vz * pull);
        return (roll * (0.05 + 0.13 * Math.min(1, speed * 4 + reachy * 0.5)) * free) * (1 - 0.35 * f);
      };
      const course = new THREE.Vector3();
      target(0, prevGoal);
      for (let s = 0; s < RINGS; s++) {
        const f = s / (RINGS - 1), radius = armRadius(f), here = arm.spine[s];
        const lift = target(f, goal);
        if (!s) centre.set(ORIGIN + ca * ROOT, 0.085, sa * ROOT);
        else {
          tan.subVectors(goal, prevGoal);
          // Tips wind into a loose spiral and unfurl as the arm explores
          const curl = Math.max(0, (f - 0.56) / 0.44);
          const wind = arm.twist * curl ** 1.7 * (1.1 + 3.6 * (1 - reachy)) + 0.35 * curl * Math.sin(stir * 1.4 + n * 2 - f * 9);
          const az = Math.atan2(tan.z, tan.x) + wind;
          // Going up or down a slope uses arm that would otherwise reach further out
          const dx = Math.cos(az) * step, dz = Math.sin(az) * step, along = step / Math.hypot(step, over(centre.x + dx, centre.z + dz) - over(centre.x, centre.z));
          centre.x += dx * along;
          centre.z += dz * along;
        }
        course.copy(goal);
        const ground = over(centre.x, centre.z);
        const curlLift = 0.1 * reachy * smoothstep(f, 0.7, 1) ** 2;
        const contact = 1 - smoothstep(lift + curlLift, 0.004, 0.045);
        const settle = smoothstep(f, 0, 0.3);
        const tall = radius * (1 - 0.36 * contact * settle);
        // Lie square to the slope while gripping it
        const face = arm.up[s], e = Math.max(0.035, radius), hold = settle * contact;
        nrm.set((over(centre.x - e, centre.z) - over(centre.x + e, centre.z)) / (2 * e) * hold, 1, (over(centre.x, centre.z - e) - over(centre.x, centre.z + e)) / (2 * e) * hold).normalize();
        if (started) face.lerp(nrm, 1 - Math.exp(-dt * 9)).normalize(); else face.copy(nrm);
        const sit = tall * 0.86 / face.y;
        const y = lerp(0.085, ground + sit + 0.004 + lift + curlLift, settle);
        goal.set(centre.x, Math.max(y, ground + sit), centre.z);
        // Drag: the tip answers later than the root, more loosely when it is off the ground
        toWorld(goal, tan);
        if (!started) arm.held[s].copy(tan);
        const rate = lerp(40, lerp(5, 9, contact), smoothstep(f, 0.03, 0.75));
        arm.held[s].lerp(tan, 1 - Math.exp(-dt * rate));
        toLocal(arm.held[s], here);
        if (floor) here.y = Math.max(here.y, over(here.x, here.z) + sit * 0.96);
        arm.grip[s] = contact * settle;
        arm.tall[s] = tall;
        arm.wide[s] = radius * (1 + 0.36 * contact * settle);
        prevGoal.copy(course);
      }

      // Skin the tube
      for (let s = 0, w = 0; s < RINGS; s++) {
        const here = arm.spine[s];
        tan.subVectors(arm.spine[Math.min(RINGS - 1, s + 1)], arm.spine[Math.max(0, s - 1)]).normalize();
        right.crossVectors(tan, arm.up[s]);
        if (right.lengthSq() < 1e-6) right.set(-sa, 0, ca);
        right.normalize();
        nrm.crossVectors(right, tan).normalize();
        // muscle bunches and slackens in slow waves toward the tip
        const along = s / (RINGS - 1), flexed = (.1 * Math.sin(along * 24 - stir * 1.5 + n * 1.9) + .05 * Math.sin(along * 41 - stir * 2.3 + n)) * smoothstep(along, .08, .25);
        for (let k = 0; k <= SIDES; k++, w += 3) {
          const a = (k / SIDES) * TAU, c = Math.cos(a), d = Math.sin(a);
          const st = arm.stand[w / 3] + flexed * arm.tall[s], x = -c * (arm.wide[s] + st), y = d * (arm.tall[s] * (d < 0 ? 0.74 : 1.06) + (d > 0 ? st : 0));
          arm.pos[w] = here.x + right.x * x + nrm.x * y;
          arm.pos[w + 2] = here.z + right.z * x + nrm.z * y;
          arm.pos[w + 1] = here.y + right.y * x + nrm.y * y;
          if (floor) arm.pos[w + 1] = Math.max(arm.pos[w + 1], solid(arm.pos[w], arm.pos[w + 2]) + 0.003);
        }
      }
      gridNormals(arm.pos, arm.nor, RINGS, SIDES + 1, true);
      arm.geo.attributes.position.needsUpdate = true;
      arm.geo.attributes.normal.needsUpdate = true;

      // Two rows of cups: flattened and spread while gripping, stretched as they let go
      for (let c = 0; c < CUPS; c++) {
        const f = 0.12 + 0.84 * (c / CUPS) ** 0.92, s = f * (RINGS - 1), i = Math.floor(s);
        const a = arm.spine[i], e = arm.spine[Math.min(RINGS - 1, i + 1)];
        tan.subVectors(e, a).normalize();
        right.crossVectors(tan, arm.up[i]).normalize();
        nrm.crossVectors(right, tan).normalize();
        basis.makeBasis(tan, goal.copy(nrm).negate(), right);
        q.setFromRotationMatrix(basis);
        const grip = arm.grip[i], r = armRadius(f) * 0.36;
        const peel = 1 - Math.abs(grip * 2 - 1);
        for (const side of [-1, 1]) {
          centre.lerpVectors(a, e, s - i)
            .addScaledVector(right, side * arm.wide[i] * 0.44)
            .addScaledVector(nrm, -arm.tall[i] * 0.6);
          scale.set(r * (1 + 0.16 * grip), r * (0.95 - 0.35 * grip + 0.6 * peel), r * (1 + 0.16 * grip));
          cups.setMatrixAt(cup++, matrix.compose(centre, q, scale));
        }
      }
    });
    cups.instanceMatrix.needsUpdate = true;

    const along = (arm, f, o) => { const s = f * (RINGS - 1), i = Math.min(RINGS - 2, Math.floor(s)); return o.lerpVectors(arm.spine[i], arm.spine[i + 1], s - i); };
    webs.forEach((web, n) => {
      web.cells.forEach((c, i) => {
        along(web.arm, c.f, tan); along(web.mate, c.f, right);
        goal.lerpVectors(tan, right, c.u);
        // hangs between the arms, and lifts a little with each breath
        goal.y += c.slack * c.along * (-.045 + .045 * fill - .3 * squash + .05 * c.fold + .014 * Math.sin(stir * .9 + n * 2 + c.u * 5)) + .012 * Math.sin(c.u * 19 + n) * c.along * c.slack;
        if (floor) goal.y = Math.max(goal.y, over(goal.x, goal.z) + .026);
        goal.y += c.face * lerp(.02, .009, c.along);
        web.pos[i * 3] = goal.x; web.pos[i * 3 + 1] = goal.y; web.pos[i * 3 + 2] = goal.z;
      });
      gridNormals(web.pos, web.nor, web.rows, web.cols, false);
      web.geo.attributes.position.needsUpdate = web.geo.attributes.normal.needsUpdate = true;
    });
    started = true;
  };

  root.userData.armSpines = arms.map((arm) => arm.spine);
  animate(0, 0.016, false, null);
  started = false;
  return { group: root, animate };
}
