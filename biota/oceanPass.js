// Frame pass for every underwater view. The scene is drawn in linear light, sunbeams are
// marched through the water up to whatever each pixel shows, creases are darkened, bright
// water blooms, and one grade and tone map finish the frame.
import * as THREE from "./three.js";

const SURFACE_Y = 3.85; // height of the water surface in OceanStage

const vertexShader = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

// Distance along the view ray to the surface drawn at a pixel.
const readDepth = /* glsl */ `
uniform sampler2D uDepth;
uniform mat4 uUnproject;
vec3 viewPoint(vec2 uv, float depth) {
  vec4 p = uUnproject * vec4(vec3(uv, depth) * 2.0 - 1.0, 1.0);
  return p.xyz / p.w;
}
`;

// Half resolution. Red holds beam light, green the distance it was marched to, blue occlusion.
const beamFragment = /* glsl */ `
varying vec2 vUv;
uniform sampler2D uNoise;
uniform mat4 uCamera;
uniform vec2 uFocal;
uniform vec3 uSunDir;
uniform float uTime;
${readDepth}
const float REACH = 17.0;

// Shafts keep one cross-section along the sun direction, so index them by where they enter.
float shaft(vec3 p) {
  vec2 q = p.xz + uSunDir.xz / uSunDir.y * (${SURFACE_Y.toFixed(2)} - p.y);
  float wide = texture2D(uNoise, q * 0.038 + uTime * vec2(0.0016, -0.0011)).r;
  float fine = texture2D(uNoise, q * 0.092 - uTime * vec2(0.0021, 0.0027)).g;
  return pow(smoothstep(0.47, 0.76, wide * 0.5 + fine * 0.5), 1.8);
}

// Contact darkening: how much nearby geometry rises above the surface at a pixel.
float occlusion(vec3 p, float spin) {
  vec2 px = 1.0 / vec2(textureSize(uDepth, 0));
  // Use the flatter neighbour on each axis so silhouettes do not bend the normal.
  vec3 r = viewPoint(vUv + vec2(2.0 * px.x, 0.0), texture2D(uDepth, vUv + vec2(2.0 * px.x, 0.0)).r) - p;
  vec3 l = p - viewPoint(vUv - vec2(2.0 * px.x, 0.0), texture2D(uDepth, vUv - vec2(2.0 * px.x, 0.0)).r);
  vec3 u = viewPoint(vUv + vec2(0.0, 2.0 * px.y), texture2D(uDepth, vUv + vec2(0.0, 2.0 * px.y)).r) - p;
  vec3 d = p - viewPoint(vUv - vec2(0.0, 2.0 * px.y), texture2D(uDepth, vUv - vec2(0.0, 2.0 * px.y)).r);
  vec3 n = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(u.z) < abs(d.z) ? u : d));
  const float RADIUS = 0.42;
  vec2 reach = min(RADIUS * 0.5 * uFocal / -p.z, vec2(0.16));
  float sum = 0.0;
  for (int i = 0; i < TAPS; i++) {
    float k = (float(i) + 0.5) / float(TAPS), a = (float(i) + spin) * 2.39996 + spin * 6.2832;
    vec2 uv = vUv + reach * k * vec2(cos(a), sin(a));
    vec3 v = viewPoint(uv, texture2D(uDepth, uv).r) - p;
    float vv = dot(v, v);
    sum += max(0.0, dot(v, n) - 0.012 + 0.0025 * p.z) / (vv + 0.004) * RADIUS * max(0.0, 1.0 - vv / (RADIUS * RADIUS));
  }
  return max(0.0, 1.0 - sum * 2.4 / float(TAPS));
}

void main() {
  vec3 toPoint = viewPoint(vUv, texture2D(uDepth, vUv).r);
  float seen = length(toPoint);
  vec3 dir = mat3(uCamera) * (toPoint / seen);
  vec3 eye = uCamera[3].xyz;
  float end = min(seen, REACH);
  if (dir.y > 0.001) end = min(end, max(0.0, (${SURFACE_Y.toFixed(2)} - eye.y) / dir.y));

  // Stagger the samples in a 4x4 tile. The final pass averages the tile away.
  ivec2 c = ivec2(gl_FragCoord.xy) & 3;
  int bayer = ((c.x ^ c.y) & 1) * 8 + (c.y & 1) * 4 + (((c.x ^ c.y) >> 1) & 1) * 2 + (c.y >> 1);
  float stride = end / float(STEPS), sum = 0.0;
  for (int i = 0; i < STEPS; i++) {
    float t = (float(i) + (float(bayer) + 0.5) / 16.0) * stride;
    vec3 p = eye + dir * t;
    float below = ${SURFACE_Y.toFixed(2)} - p.y;
    sum += shaft(p) * exp(-0.24 * below - 0.075 * t) * smoothstep(0.4, 2.6, t);
  }
  float forward = 0.6 + 0.8 * pow(max(dot(dir, uSunDir), 0.0), 2.0);
  gl_FragColor = vec4(sum * stride * forward, seen, seen < 24.0 ? occlusion(toPoint, (float(bayer) + 0.5) / 16.0) : 1.0, 1.0);
}
`;

// Bright parts of the frame, shrunk, then blurred along one axis at a time.
const brightFragment = /* glsl */ `
varying vec2 vUv;
uniform sampler2D uFrom;
uniform vec2 uStep;
void main() {
  vec3 sum = vec3(0.0);
  for (int i = 0; i < 4; i++) {
    vec3 c = min(texture2D(uFrom, vUv + uStep * (vec2(i & 1, i >> 1) * 2.0 - 1.0)).rgb, vec3(4.0));
    float l = max(max(c.r, c.g), c.b);
    sum += c * smoothstep(0.45, 1.3, l);
  }
  gl_FragColor = vec4(sum * 0.25, 1.0);
}
`;
const blurFragment = /* glsl */ `
varying vec2 vUv;
uniform sampler2D uFrom;
uniform vec2 uStep;
void main() {
  vec3 sum = vec3(0.0);
  float weight = 0.0;
  for (int i = -5; i <= 5; i++) {
    float w = exp(-float(i * i) / 9.0);
    sum += texture2D(uFrom, vUv + uStep * float(i)).rgb * w;
    weight += w;
  }
  gl_FragColor = vec4(sum / weight, 1.0);
}
`;

const finalFragment = /* glsl */ `
varying vec2 vUv;
uniform sampler2D uColor, uBeams, uBloom;
uniform vec3 uBeamColor;
uniform float uStrength;
${readDepth}
void main() {
  vec3 col = texture2D(uColor, vUv).rgb;
  float seen = length(viewPoint(vUv, texture2D(uDepth, vUv).r));

  // Average the 4x4 tile, ignoring samples that belong to something nearer or further away.
  ivec2 last = textureSize(uBeams, 0) - 1;
  ivec2 base = ivec2(floor(vUv * vec2(last + 1) - 1.5));
  float sum = 0.0, weight = 0.0, open = 0.0;
  for (int y = 0; y < 4; y++) for (int x = 0; x < 4; x++) {
    vec3 s = texelFetch(uBeams, clamp(base + ivec2(x, y), ivec2(0), last), 0).rgb;
    float w = 1.0 / (0.02 + abs(s.g - seen) / seen);
    sum += s.r * w;
    open += s.b * w;
    weight += w;
  }
  // Haze lies in front of creases, so they fade with distance.
  col *= mix(1.0, open / weight, 0.85 * exp(-0.0068 * seen * seen));
  col += uBeamColor * uStrength * (sum / weight);
  col += texture2D(uBloom, vUv).rgb * 0.22;
  // One grade for the whole frame.
  col = max(vec3(0.0), mix(vec3(dot(col, vec3(0.2126, 0.7152, 0.0722))), col, 1.12));
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  // Hide banding in the smooth water gradients.
  gl_FragColor.rgb += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
}
`;

// Tiling value noise, two independent channels.
function noiseTexture(size = 256) {
  const data = new Uint8Array(size * size * 4);
  const lattice = (x, y, n, seed) => {
    const h = Math.sin(((x + n) % n) * 127.1 + ((y + n) % n) * 311.7 + seed * 74.7) * 43758.5453;
    return h - Math.floor(h);
  };
  const noise = (u, v, n, seed) => {
    const x = Math.floor(u * n), y = Math.floor(v * n);
    let fx = u * n - x, fy = v * n - y;
    fx *= fx * (3 - 2 * fx);
    fy *= fy * (3 - 2 * fy);
    const top = lattice(x, y, n, seed) * (1 - fx) + lattice(x + 1, y, n, seed) * fx;
    const base = lattice(x, y + 1, n, seed) * (1 - fx) + lattice(x + 1, y + 1, n, seed) * fx;
    return top * (1 - fy) + base * fy;
  };
  for (let j = 0; j < size; j++)
    for (let i = 0; i < size; i++)
      for (let k = 0; k < 2; k++) {
        const u = i / size, v = j / size;
        data[(j * size + i) * 4 + k] = 255 * (noise(u, v, 16, k + 1) * 0.68 + noise(u, v, 32, k + 5) * 0.32);
      }
  const t = new THREE.DataTexture(data, size, size);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.minFilter = t.magFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
}

class OceanPass {
  constructor() {
    this.size = new THREE.Vector2();
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const triangle = new THREE.BufferGeometry();
    triangle.setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    this.quad = new THREE.Mesh(triangle);
    this.quad.frustumCulled = false;

    const color = this.color = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
    color.depthTexture = new THREE.DepthTexture(1, 1);
    this.beams = new THREE.WebGLRenderTarget(1, 1, {
      type: THREE.HalfFloatType, depthBuffer: false,
      minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter,
    });
    const small = () => new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, depthBuffer: false });
    this.bright = small();
    this.bloom = [small(), small()];
    const shared = { uDepth: { value: color.depthTexture }, uUnproject: { value: null } };
    const material = (fragmentShader, uniforms, defines = {}) => new THREE.ShaderMaterial({
      vertexShader, fragmentShader, defines, uniforms: { ...shared, ...uniforms }, depthTest: false, depthWrite: false,
    });
    const phone = matchMedia("(pointer: coarse)").matches;
    this.beamMat = material(beamFragment, {
      uNoise: { value: noiseTexture() }, uCamera: { value: null }, uSunDir: { value: null }, uTime: { value: 0 },
      uFocal: { value: new THREE.Vector2() },
    }, { STEPS: phone ? 10 : 18, TAPS: phone ? 6 : 10 });
    const filter = () => ({ uFrom: { value: null }, uStep: { value: new THREE.Vector2() } });
    this.brightMat = material(brightFragment, filter());
    this.blurMat = material(blurFragment, filter());
    this.finalMat = material(finalFragment, {
      uColor: { value: color.texture }, uBeams: { value: this.beams.texture }, uBloom: { value: this.bloom[1].texture }, uBeamColor: { value: null }, uStrength: { value: 0.085 },
    });
  }

  draw(renderer, material, target) {
    this.quad.material = material;
    renderer.setRenderTarget(target);
    renderer.render(this.quad, this.camera);
  }

  filter(renderer, material, from, target, x, y) {
    material.uniforms.uFrom.value = from.texture;
    material.uniforms.uStep.value.set(x / from.width, y / from.height);
    this.draw(renderer, material, target);
  }

  render(renderer, stage, camera) {
    // Without float targets, fall back to drawing the scene directly with no beams.
    if (!renderer.extensions.has("EXT_color_buffer_float")) return renderer.render(stage.scene, camera);
    const { x, y } = renderer.getDrawingBufferSize(this.size);
    this.color.setSize(x, y);
    this.beams.setSize(Math.ceil(x / 2), Math.ceil(y / 2));
    // Bloom keeps the same spread on every screen, whatever its pixel density.
    const h = 180, w = Math.round(h * x / y);
    this.bright.setSize(Math.ceil(x / 4), Math.ceil(y / 4));
    for (const t of this.bloom) t.setSize(w, h);

    renderer.setRenderTarget(this.color);
    renderer.render(stage.scene, camera);

    const beam = this.beamMat.uniforms;
    beam.uUnproject.value = this.finalMat.uniforms.uUnproject.value = camera.projectionMatrixInverse;
    beam.uCamera.value = camera.matrixWorld;
    beam.uSunDir.value = stage.sunDir;
    beam.uTime.value = stage.time;
    const lens = camera.projectionMatrix.elements;
    beam.uFocal.value.set(lens[0], lens[5]);
    this.finalMat.uniforms.uBeamColor.value = stage.beamColor;
    this.draw(renderer, this.beamMat, this.beams);
    this.filter(renderer, this.brightMat, this.color, this.bright, 1, 1);
    this.filter(renderer, this.blurMat, this.bright, this.bloom[0], this.bright.width / w, 0);
    this.filter(renderer, this.blurMat, this.bloom[0], this.bloom[1], 0, 1);
    this.draw(renderer, this.finalMat, null);
  }
}

let pass; // shared by the dive and the specimen viewer
export function renderOcean(renderer, stage, camera) {
  pass ||= new OceanPass();
  pass.render(renderer, stage, camera);
}
