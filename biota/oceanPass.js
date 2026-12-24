// Frame pass for every underwater view. The scene is drawn in linear light, sunbeams are
// marched through the water up to whatever each pixel shows, then one tone map finishes the frame.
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

// Half resolution. Red holds beam light, green the distance it was marched to.
const beamFragment = /* glsl */ `
varying vec2 vUv;
uniform sampler2D uNoise;
uniform mat4 uCamera;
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
  gl_FragColor = vec4(sum * stride * forward, seen, 0.0, 1.0);
}
`;

const finalFragment = /* glsl */ `
varying vec2 vUv;
uniform sampler2D uColor, uBeams;
uniform vec3 uBeamColor;
uniform float uStrength;
${readDepth}
void main() {
  vec3 col = texture2D(uColor, vUv).rgb;
  float seen = length(viewPoint(vUv, texture2D(uDepth, vUv).r));

  // Average the 4x4 tile, ignoring samples that belong to something nearer or further away.
  ivec2 last = textureSize(uBeams, 0) - 1;
  ivec2 base = ivec2(floor(vUv * vec2(last + 1) - 1.5));
  float sum = 0.0, weight = 0.0;
  for (int y = 0; y < 4; y++) for (int x = 0; x < 4; x++) {
    vec2 s = texelFetch(uBeams, clamp(base + ivec2(x, y), ivec2(0), last), 0).rg;
    float w = 1.0 / (0.02 + abs(s.g - seen) / seen);
    sum += s.r * w;
    weight += w;
  }
  gl_FragColor = vec4(col + uBeamColor * uStrength * (sum / weight), 1.0);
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
    const shared = { uDepth: { value: color.depthTexture }, uUnproject: { value: null } };
    const material = (fragmentShader, uniforms, defines = {}) => new THREE.ShaderMaterial({
      vertexShader, fragmentShader, defines, uniforms: { ...shared, ...uniforms }, depthTest: false, depthWrite: false,
    });
    const phone = matchMedia("(pointer: coarse)").matches;
    this.beamMat = material(beamFragment, {
      uNoise: { value: noiseTexture() }, uCamera: { value: null }, uSunDir: { value: null }, uTime: { value: 0 },
    }, { STEPS: phone ? 10 : 18 });
    this.finalMat = material(finalFragment, {
      uColor: { value: color.texture }, uBeams: { value: this.beams.texture }, uBeamColor: { value: null }, uStrength: { value: 0.085 },
    });
  }

  draw(renderer, material, target) {
    this.quad.material = material;
    renderer.setRenderTarget(target);
    renderer.render(this.quad, this.camera);
  }

  render(renderer, stage, camera) {
    // Without float targets, fall back to drawing the scene directly with no beams.
    if (!renderer.extensions.has("EXT_color_buffer_float")) return renderer.render(stage.scene, camera);
    const { x, y } = renderer.getDrawingBufferSize(this.size);
    this.color.setSize(x, y);
    this.beams.setSize(Math.ceil(x / 2), Math.ceil(y / 2));

    renderer.setRenderTarget(this.color);
    renderer.render(stage.scene, camera);

    const beam = this.beamMat.uniforms;
    beam.uUnproject.value = this.finalMat.uniforms.uUnproject.value = camera.projectionMatrixInverse;
    beam.uCamera.value = camera.matrixWorld;
    beam.uSunDir.value = stage.sunDir;
    beam.uTime.value = stage.time;
    this.finalMat.uniforms.uBeamColor.value = stage.beamColor;
    this.draw(renderer, this.beamMat, this.beams);
    this.draw(renderer, this.finalMat, null);
  }
}

let pass; // shared by the dive and the specimen viewer
export function renderOcean(renderer, stage, camera) {
  pass ||= new OceanPass();
  pass.render(renderer, stage, camera);
}
