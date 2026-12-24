import { population } from "./populations.js?v=3";
import { ANIMAL_GRADE } from "./photoFish.js?v=2";
import { loadReefFish, mountReefFish } from "./reefFish.js?v=5";
// Biota — True 3D Underwater Dive Scene
// 100% real 3D geometry:
// - Real Smithsonian Institution CC0 3D-scanned coral colonies (Porites hawaiiensis, Pocillopora,
//   Acropora staghorn & elkhorn, Diploria brain coral, Corallium sea fan) via GLTFLoader
// - Real Quaternius CC0 rigged & animated 3D marine GLBs via GLTFLoader + SkeletonUtils + AnimationMixer
// - True 3D sculpted sea turtle, octopuses, humuhumu & moray eel from creatures3d.js
// - Physically-inspired Gerstner Snell's Window water surface, RGB seabed caustics & feathered god-rays

import * as THREE from "./three.js";
import { GLTFLoader } from "./GLTFLoader.js?v=16";
import * as SkeletonUtils from "./SkeletonUtils.js";
import { MeshoptDecoder } from "./meshopt_decoder.module.js";
import {
  bedMap, OceanStage,
  buildCreature,
  seabedHeightAt,
  seabedNormalAt,
  makeOctopusSkinTextures,
} from "./creatures3d.js?v=34";
import { SPECIES } from "./data.js?v=15";

const BOTTOM_DWELLERS = new Set([
  "dayOctopus",
  "giantPacificOctopus",
  "blueRingOctopus",
  "morayEel",
  "splendidToadfish",
  "mandarinFish",
]);
const OPEN_WATER = new Set(["mantaRay", "eagleRay", "whaleShark", "hammerhead"]);
const PROCEDURAL_LENGTH = { reefFish: 1.35, octopus: 1.7, turtle: 1.7, ray: 2.4, shark: 2.2, moray: 2.4 };

// High-Detail CC0/CC-BY 3D Marine Species Models (~20,000–32,000 triangles each, WebP photorealistic textures)
// from codepawl/world-fish-glb & DigitalLife3D/Objaverse-clean, animated with real-time GPU swim deformation
// (or built-in skeletal 'Swim Cycle' clips) + 3D overlapping scales + projected caustics + backlit SSS!
const SPECIES_GLB = {
  yellowTang:          { url: "models/species/zebrasoma_flavescens.glb",     rotY: 0, pbr: "iridescent", tint: 0xfff7ca },
  moorishIdol:         { url: "models/species/zanclus_cornutus.glb",         rotY: 0, pbr: "iridescent" },
  longnoseButterfly:   { url: "models/species/chaetodon_auriga.glb",         rotY: 0, pbr: "iridescent" },
  regalTang:           { url: "models/species/paracanthurus_hepatus.glb",    rotY: 0, pbr: "iridescent" },
  clownfish:           { url: "models/species/bluemesh_clownfish.glb",       rotY: Math.PI * 0.5, pbr: "iridescent", noGpuSwim: true },
  lionfish:            { url: "models/species/pterois_volitans.glb",         rotY: 0, pbr: "velvet" },
  napoleonWrasse:      { url: "models/species/cheilinus_undulatus.glb",      rotY: 0, pbr: "iridescent" },
  mandarinFish:        { url: "models/species/synchiropus_splendidus.glb",   rotY: 0, pbr: "velvet" },
  hammerhead:          { url: "models/species/sphyrna_mokarran.glb",         rotY: 0, pbr: "satin" },
  whaleShark:          { url: "models/species/rhincodon_typus.glb",          rotY: 0, pbr: "satin" },
  giantTrevally:       { url: "models/species/caranx_ignobilis.glb",         rotY: 0, pbr: "chrome" },
  greenTurtle:         { url: "models/species/digital_life_turtle.glb",      rotY: Math.PI * 0.5, pbr: "turtle", noGpuSwim: true },
};

// Shared GPU underwater uniforms updated every frame (drives swimming, projected caustics & unified fog!)
const SWIM_TIME = { value: 0 };
const UNDERWATER_SUN = { value: new THREE.Vector3(0.32, 0.90, -0.30).normalize() };
const UNDERWATER_FOG = { value: new THREE.Color(0x094766) };
const UNDERWATER_SAND = { value: new THREE.Color(0xc9bfa2) };

// Snorkel-depth bays keep the warm light that deeper sites lose.
const REEF_BALANCE = { value: new THREE.Vector3(1, 1, 1) };
const REEF_ABSORB = { value: 0.78 };
const SHALLOW = new Set(["kahaluu-bay", "hanauma-bay"]);

// Studio Underwater Shader Injector:
// 1. Procedural 3D overlapping ctenoid fish scales (or shark dermal denticles) perturbing normal + roughness
// 2. Projected moving organic fluid caustics washing across every coral colony & creature back
// 3. Backlit Subsurface Scattering (SSS) glow on translucent fins, body edges & coral tips
// 4. Organic reef biofilm/sediment grime + coral-base sand blending + soft grazing edge-veil
// 5. Unified Beer-Lambert spectral underwater fog so every creature & coral lives in the SAME water medium!
// 6. Optional GPU sinusoidal swimming / octopus breathing deformation
function enhanceUnderwaterMaterial(mat, opts = {}) {
  const {
    key = "base",
    scaleStrength = 0.0,
    scaleFreq = 26.0,
    isDenticle = false,
    iridStrength = 0.0,
    causticStrength = 0.42,
    sssStrength = 0.24,
    sssColor = new THREE.Color(0x52e8dc),
    grimeStrength = 0.16,
    baseSiltY = -999.0,
    swim = null,
    // Pigment grading: white balance, saturation and how fast water strips colour.
    balance = null,
    vibrance = 1,
    absorb = null,
    haze = 1, // strength of distance fog
    patch = null, // extra shader work that runs before the water is applied
  } = opts;

  // Spectral fog is applied in linear light before the display transform.
  mat.fog = false;
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uBioTime = opts.clock || SWIM_TIME;
    shader.uniforms.uBioSun = UNDERWATER_SUN;
    shader.uniforms.uBioFog = UNDERWATER_FOG;
    shader.uniforms.uBioSand = UNDERWATER_SAND;
    shader.uniforms.uScaleStrength = { value: scaleStrength };
    shader.uniforms.uScaleFreq = { value: scaleFreq };
    shader.uniforms.uIsDenticle = { value: isDenticle === "octopus" ? 2.0 : isDenticle ? 1.0 : 0.0 };
    shader.uniforms.uIridStrength = { value: iridStrength };
    shader.uniforms.uCausticStrength = { value: causticStrength };
    shader.uniforms.uSssStrength = { value: sssStrength };
    shader.uniforms.uSssColor = { value: sssColor };
    shader.uniforms.uGrimeStrength = { value: grimeStrength };
    shader.uniforms.uBaseSiltY = { value: baseSiltY };
    shader.uniforms.uBalance = balance ? { value: new THREE.Vector3(...balance) } : REEF_BALANCE;
    shader.uniforms.uHaze = { value: haze };
    shader.uniforms.uVibrance = { value: vibrance };
    shader.uniforms.uAbsorb = absorb === null ? REEF_ABSORB : { value: absorb };

    let vertHeader = `
      uniform float uBioTime;
      varying vec3 vBioWorldPos;
      varying vec3 vBioWorldNormal;
      varying vec3 vBioLocalPos;
      varying float vBioBodyMask;
    `;
    if (swim) {
      shader.uniforms.uFinWave = {value:swim.finWave || 0};
      shader.uniforms.uWave = { value: swim.wave || 4.6 };
      shader.uniforms.uSwimPhase = { value: swim.phase };
      shader.uniforms.uSwimFreq = { value: swim.freq };
      shader.uniforms.uSwimAmp = { value: swim.amp };
      shader.uniforms.uMaxX = { value: swim.maxX };
      shader.uniforms.uSpanX = { value: swim.spanX };
      shader.uniforms.uHalfY = { value: swim.halfY };
      shader.uniforms.uSwimMode = { value: swim.isOcto ? 2.0 : swim.isRay ? 1.0 : 0.0 };
      vertHeader += `
        uniform float uFinWave, uWave, uSwimPhase, uSwimFreq, uSwimAmp, uMaxX, uSpanX, uHalfY, uSwimMode;
      `;
    }

    shader.vertexShader = vertHeader + shader.vertexShader;

    if (swim) {
      shader.vertexShader = shader.vertexShader.replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        if (uSwimMode > 1.5) {
          // Organic octopus mantle respiration + gentle horizontal tentacle-tip creep (NEVER dips below floor!)
          float rad = length(transformed.xy) / max(uSpanX * 0.5, 0.001);
          float breath = sin(uBioTime * 1.45 + uSwimPhase) * 0.032 * smoothstep(0.65, 0.05, rad);
          transformed.z -= breath * uSpanX * 0.25;
          float tipWave = sin(uBioTime * 1.85 - rad * 4.2 + atan(transformed.y, transformed.x) * 2.0 + uSwimPhase);
          transformed.xy += normalize(transformed.xy + vec2(0.0001)) * tipWave * pow(clamp(rad, 0.0, 1.0), 1.6) * uSwimAmp;
        } else if (uSwimMode > 0.5) {
          float wing = clamp(abs(transformed.y) / uHalfY, 0.0, 1.0);
          float alongR = clamp((uMaxX - transformed.x) / uSpanX, 0.0, 1.0);
          transformed.z += sin(uBioTime * uSwimFreq - wing * 2.4 - alongR * 1.6 + uSwimPhase) * pow(wing, 1.35) * uSwimAmp;
        } else {
          float along = clamp((uMaxX - transformed.x) / uSpanX, 0.0, 1.0);
          float stroke = uBioTime*uSwimFreq+uSwimPhase;
          float glide = .76 + .24*sin(stroke*.33);
          transformed.z += uFinWave*smoothstep(.09,.19,abs(position.y))*sin(2.3*stroke-10.*along);
          transformed.z += glide*sin(stroke - along * uWave) * pow(max(0., (along - .18) / .82), 1.65) * uSwimAmp;
        }`
      );
    }

    shader.vertexShader = shader.vertexShader.replace(
      "#include <worldpos_vertex>",
      `#include <worldpos_vertex>
      vec4 bioWp = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        bioWp = instanceMatrix * bioWp;
      #endif
      bioWp = modelMatrix * bioWp;
      vBioWorldPos = bioWp.xyz;
      vBioWorldNormal = normalize(mat3(modelMatrix) * objectNormal);
      vBioLocalPos = position;
      ${swim && !swim.isRay && !swim.isOcto ? "vBioBodyMask = smoothstep(0.18, 0.34, clamp((uMaxX - position.x) / uSpanX, 0.0, 1.0));" : "vBioBodyMask = 1.0;"}`
    );

    const fragHeader = `
      uniform float uBioTime, uScaleStrength, uScaleFreq, uIsDenticle, uIridStrength, uCausticStrength, uSssStrength, uGrimeStrength, uBaseSiltY, uVibrance, uAbsorb, uHaze;
      uniform vec3 uBalance, uBioSun, uSssColor, uBioFog, uBioSand;
      varying vec3 vBioWorldPos;
      varying vec3 vBioWorldNormal;
      varying vec3 vBioLocalPos;
      varying float vBioBodyMask;

      float bioHash3(vec3 p) {
        p = fract(p * 0.3183099 + 0.1);
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }
      float bioNoise3(vec3 x) {
        vec3 i = floor(x), f = fract(x);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(mix(bioHash3(i + vec3(0,0,0)), bioHash3(i + vec3(1,0,0)), f.x),
              mix(bioHash3(i + vec3(0,1,0)), bioHash3(i + vec3(1,1,0)), f.x), f.y),
          mix(mix(bioHash3(i + vec3(0,0,1)), bioHash3(i + vec3(1,0,1)), f.x),
              mix(bioHash3(i + vec3(0,1,1)), bioHash3(i + vec3(1,1,1)), f.x), f.y), f.z);
      }

      // Fast 3-octave organic fluid wave-interference caustics projected from the sunlit surface
      float bioFluidCaustic(vec2 uv, float t) {
        vec2 p = mod(uv * 6.2831853, 6.2831853) - 250.0;
        vec2 i = p;
        float c = 1.0;
        float inten = 0.0056;
        for (int n = 0; n < 3; n++) {
          float tn = t * (1.0 - (2.8 / float(n + 1)));
          i = p + vec2(cos(tn - i.x) + sin(tn + i.y), sin(tn - i.y) + cos(tn + i.x));
          c += 1.0 / length(vec2(p.x / (sin(i.x + tn) / inten), p.y / (cos(i.y + tn) / inten)));
        }
        c /= 3.0;
        c = 1.15 - pow(c, 1.35);
        return clamp(pow(abs(c), 7.0), 0.0, 1.4);
      }

      // Procedural 3D overlapping ctenoid fish scales (or fine shark dermal denticles) in object space!
      vec3 bioScaleNormal(vec3 lp, float freq, float isDent) {
        if (isDent > 0.5) {
          float g1 = sin(lp.x * freq * 3.2) * cos(lp.y * freq * 3.2);
          float g2 = cos(lp.x * freq * 3.2 + lp.z * freq * 2.4);
          return vec3(g1, g2, 0.0) * 0.25;
        }
        vec2 uv = vec2(lp.x * freq * 0.85, lp.y * freq);
        float row = floor(uv.y);
        uv.x += mod(row, 2.0) * 0.5;
        vec2 f = fract(uv) - vec2(0.5, 0.5);
        float d = length(f * vec2(1.05, 1.25));
        float dome = smoothstep(0.62, 0.08, d);
        float rim = smoothstep(0.56, 0.44, d) - smoothstep(0.44, 0.30, d);
        return vec3(f.x * dome + f.x * rim * 1.4, f.y * dome + f.y * rim * 1.4, rim);
      }
    `;

    // Translucent fins cover a share of each pixel's samples. Dither hides the steps between shares.
    if (mat.alphaToCoverage && !mat.alphaTest) shader.fragmentShader = shader.fragmentShader.replace(
      "#include <alphatest_fragment>",
      `if (diffuseColor.a < 0.03) discard;
      diffuseColor.a += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) * 0.25;`
    );
    if (patch) patch(shader);
    shader.fragmentShader = fragHeader + shader.fragmentShader;

    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <normal_fragment_maps>",
      `#include <normal_fragment_maps>
      float bioScaleRim = 0.0;
      if (uScaleStrength > 0.001) {
        vec3 sc = bioScaleNormal(vBioLocalPos, uScaleFreq, uIsDenticle);
        float resolved = 1.0 - smoothstep(.28, .85, length(fwidth(vBioLocalPos.xy) * uScaleFreq));
        normal = normalize(normal + resolved * vec3(sc.x, sc.y, 0.0) * (uScaleStrength * vBioBodyMask));
        bioScaleRim = clamp(sc.z, 0.0, 1.0) * vBioBodyMask * resolved;
      }`
    );

    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <tonemapping_fragment>",
      `
      vec3 bioN = normalize(vBioWorldNormal);
      vec3 bioV = normalize(cameraPosition - vBioWorldPos);
      vec3 bioL = normalize(uBioSun);
      float bioDist = length(vBioWorldPos - cameraPosition);
      float bioNdv = clamp(abs(dot(bioN, bioV)), 0.0, 1.0);

      // 1. Organic reef grime, algae mottling & sandy seafloor silt (breaks sterile CG cleanliness!)
      if (uGrimeStrength > 0.001) {
        float grit = bioNoise3(vBioWorldPos * 3.4) * 0.65 + bioNoise3(vBioWorldPos * 11.5) * 0.35;
        vec3 algaeTint = mix(vec3(0.16, 0.24, 0.20), uBioSand * 0.68, smoothstep(0.35, 0.85, bioN.y));
        gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * (0.72 + grit * 0.48), uGrimeStrength * 0.65);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, algaeTint, smoothstep(0.55, 0.92, grit) * uGrimeStrength * 0.32);
      }

      // 1b. Procedural 3D chromatophore mottling for matte octopus skin (works regardless of GLB UVs!)
      if (uIsDenticle > 1.5) {
        float m1 = bioNoise3(vBioLocalPos * 12.0);
        float m2 = bioNoise3(vBioLocalPos * 43.0 + 4.2);
        vec3 darkSpot = gl_FragColor.rgb * 0.42;
        vec3 warmSpot = gl_FragColor.rgb * vec3(1.6, 1.35, 1.04) + vec3(.085,.045,.018);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, darkSpot, smoothstep(0.40, 0.68, m1) * 0.90);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, warmSpot, smoothstep(0.56, 0.78, m2) * 0.85);
      }

      // 2. Coral-base sandy sediment transition (locks corals seamlessly into the seafloor!)
      if (uBaseSiltY > -500.0) {
        float siltMask = 1.0 - smoothstep(uBaseSiltY, uBaseSiltY + 0.38, vBioWorldPos.y);
        gl_FragColor.rgb = gl_FragColor.rgb * (1.0 - siltMask * 0.65) + uBioSand * siltMask * 0.022;
      }

      // 3. Projected sunlit fluid caustics washing over upward-facing coral ridges & fish backs!
      if (uCausticStrength > 0.001) {
        float upMask = smoothstep(-0.08, 0.72, bioN.y);
        float distFade = exp(-bioDist * 0.068);
        vec2 cUv = vBioWorldPos.xz * 0.16 + vec2(uBioTime * 0.012, -uBioTime * 0.009);
        float cVal = bioFluidCaustic(cUv, uBioTime * 0.45);
        gl_FragColor.rgb += vec3(0.58, 0.96, 1.0) * cVal * upMask * distFade * uCausticStrength;
      }

      // 4. Backlit Subsurface Scattering (SSS) glow on translucent fins, body edges & coral tips!
      if (uSssStrength > 0.001) {
        float fresnel = pow(1.0 - bioNdv, 2.2);
        float backSun = pow(clamp(dot(bioV, -bioL), 0.0, 1.0), 2.4) * 0.70 + 0.30;
        gl_FragColor.rgb += uSssColor * fresnel * backSun * uSssStrength;
      }

      // 5. Individual 3D fish-scale iridescent rim glints catching underwater sunlight!
      if (uIridStrength > 0.001) {
        vec3 iridTint = mix(vec3(0.35, 0.95, 0.92), vec3(0.95, 0.72, 1.0), smoothstep(0.15, 0.75, bioNdv));
        gl_FragColor.rgb += iridTint * (0.28 + 0.72 * bioScaleRim) * pow(1.0 - bioNdv, 2.2) * uIridStrength;
      }

      // 6. Soft grazing-edge underwater scatter veil (softens harsh cutout edges into the water!)
      float edgeVeil = pow(1.0 - bioNdv, 3.0) * 0.24;
      gl_FragColor.rgb = mix(gl_FragColor.rgb, uBioFog * 1.25, edgeVeil * 0.5);

      gl_FragColor.rgb *= uBalance;
      gl_FragColor.rgb = max(vec3(0.0), mix(vec3(dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722))), gl_FragColor.rgb, uVibrance));

      // 7. Unified Beer-Lambert spectral underwater absorption + distance fog (matches seabedFragment 1:1!)
      vec3 bioAbsorb = exp(-bioDist * vec3(0.105, 0.042, 0.018));
      float bioFogFactor = clamp(exp(-0.005 * uHaze * bioDist * bioDist), 0.0, 1.0);
      gl_FragColor.rgb = mix(uBioFog, gl_FragColor.rgb * mix(vec3(1.0), bioAbsorb, uAbsorb), bioFogFactor);

      #include <tonemapping_fragment>`
    );
  };
  mat.customProgramCacheKey = () =>
    `biota-uw3-${key}-${mat.alphaToCoverage && !mat.alphaTest ? "veil" : ""}-${swim ? (swim.isOcto ? "octo" : swim.isRay ? "ray" : "fish") : "static"}`;
}

// Water shading for sculpted animals. A material can carry its own settings in userData.water.
function enhanceProcedural(group, sp, extra) {
  const isOcto = sp.archetype === "octopus";
  const patched = new WeakSet();
  group.traverse((child) => {
    const mat = child.material;
    if (!child.isMesh || !mat || patched.has(mat) || !(mat.isMeshStandardMaterial || mat.isMeshPhysicalMaterial)) return;
    patched.add(mat);
    enhanceUnderwaterMaterial(mat, {
      ...ANIMAL_GRADE,
      key: `proc-${sp.archetype}`,
      isDenticle: isOcto && mat.bumpMap ? "octopus" : false,
      scaleStrength: sp.archetype === "reefFish" && mat.bumpMap ? 0.20 : 0,
      scaleFreq: 32,
      grimeStrength: 0,
      causticStrength: isOcto ? 0.28 : 0.34,
      sssStrength: isOcto ? 0.085 : 0.09,
      sssColor: new THREE.Color(isOcto ? 0xc26e5a : 0x76e8d2),
      ...mat.userData.water,
      ...extra,
    });
  });
}

// Real Smithsonian Institution CC0 3D-Scanned Coral Specimens!
const CORAL_SCANS = [
  { url: "models/corals/porites_hawaii.glb", tint: 0xffb967, size: 2.05, rotX: -Math.PI * 0.5 },
  { url: "models/corals/pocillopora.glb",    tint: 0xff8d65, size: 1.55, rotX: 0 },
  { url: "models/corals/acropora_stag.glb",  tint: 0xd98a6f, size: 1.85, rotX: 0 },
  { url: "models/corals/acropora_elk.glb",   tint: 0xd8b46c, size: 2.15, rotX: 0 },
  { url: "models/corals/diploria_brain.glb", tint: 0xe2b787, size: 1.65, rotX: 0 },
  { url: "models/corals/corallium_fan.glb",  tint: 0xd46a7a, size: 1.75, rotX: 0 },
];

const SEABED_Y = -2.65;
const ARENA_R = 9.5;
const DIVER_R = 5.4;

const rand = (a, b) => a + Math.random() * (b - a);
const clamp = THREE.MathUtils.clamp;

function angleDiff(a, b) {
  let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

// Cached GLTF loader with MeshoptDecoder for real Smithsonian 3D coral scans
const gltfLoader = new GLTFLoader();
gltfLoader.setMeshoptDecoder(MeshoptDecoder);
const glbCache = new Map();

function loadGLB(url) {
  if (glbCache.has(url)) return glbCache.get(url);
  const promise = Promise.resolve(MeshoptDecoder.ready).then(
    () =>
      new Promise((resolve) => {
        gltfLoader.load(
          url,
          (gltf) => resolve(gltf),
          undefined,
          (err) => {
            console.warn("GLB load failed:", url, err);
            resolve(null);
          }
        );
      })
  );
  glbCache.set(url, promise);
  return promise;
}

// Compute normalized clone of a static 3D coral scan grounded cleanly at y=0
// The far mesh shares the scan's vertex buffers, UVs and material.
const farMeshes = new WeakMap();
// The elkhorn scan includes a rectangular museum mount below the colony.
// Remove its faces from both index buffers without altering the original GLB.
function trimElkhornMount(geometry) {
  const position = geometry.attributes.position;
  geometry.computeBoundingBox();
  const { min, max } = geometry.boundingBox;
  const cutoff = min.y + (max.y - min.y) * 0.195;
  const indices = geometry.index.array;
  const kept = [];
  for (let i = 0; i < indices.length; i += 3) {
    if (position.getY(indices[i]) > cutoff &&
        position.getY(indices[i + 1]) > cutoff &&
        position.getY(indices[i + 2]) > cutoff) {
      kept.push(indices[i], indices[i + 1], indices[i + 2]);
    }
  }
  geometry.setIndex(kept);
}

async function loadCoral({ url }) {
  const gltf = await loadGLB(url);
  if (!gltf) return null;
  try {
    const response = await fetch(url + ".lod");
    if (!response.ok) return gltf;
    const indices = new Uint16Array(await response.arrayBuffer());
    gltf.scene.traverse(({ geometry }) => {
      if (!geometry || farMeshes.has(geometry)) return;
      const far = new THREE.BufferGeometry();
      for (const [name, attr] of Object.entries(geometry.attributes)) far.setAttribute(name, attr);
      far.setIndex(new THREE.BufferAttribute(indices, 1));
      if (url.endsWith("acropora_elk.glb")) {
        trimElkhornMount(geometry);
        trimElkhornMount(far);
      }
      farMeshes.set(geometry, far);
    });
  } catch (error) {
    console.warn("Using full coral scan", url, error);
  }
  return gltf;
}

function makeCoralInstance(gltf, targetSize, tintHex, rotX = 0, baseSiltY = -2.2) {
  const clone = gltf.scene.clone(true);
  if (rotX) clone.rotation.x = rotX;
  clone.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(clone);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);
  const maxDim = Math.max(size.x, size.y, size.z, 0.001);
  const s = targetSize / maxDim;

  const root = new THREE.Group();
  clone.scale.multiplyScalar(s);
  clone.updateMatrixWorld(true);
  const box2 = new THREE.Box3().setFromObject(clone);
  const c2 = new THREE.Vector3();
  const sz2 = new THREE.Vector3();
  box2.getCenter(c2);
  box2.getSize(sz2);
  clone.position.x -= c2.x;
  clone.position.y -= box2.min.y;
  clone.position.z -= c2.z;

  const tint = new THREE.Color(tintHex);
  const bounce = new THREE.Color(0x163840);
  clone.traverse((child) => {
    if (child.isMesh && child.material) {
      const m = child.material.clone();
      if (m.color) m.color.multiply(tint).multiplyScalar(1.55);
      if (m.emissive) {
        m.emissive.copy(bounce);
        m.emissiveIntensity = 0.20;
      }
      if (m.roughness !== undefined) m.roughness = Math.max(m.roughness, 0.78);
      m.side = THREE.DoubleSide;
      // Projected moving fluid caustics + reef biofilm grime + coral-base sand silt + unified underwater fog!
      enhanceUnderwaterMaterial(m, {
        key: "coral",
        causticStrength: 0.46,
        sssStrength: 0.14,
        sssColor: new THREE.Color(tintHex).lerp(new THREE.Color(0x7ff5ea), 0.42),
        grimeStrength: 0.52,
        baseSiltY,
      });
      child.material = m;
    }
  });

  const far = clone.clone(true);
  far.traverse(child => {
    if (child.isMesh) child.geometry = farMeshes.get(child.geometry) || child.geometry;
  });
  const lod = new THREE.LOD();
  lod.addLevel(clone, 0);
  lod.addLevel(far, Math.max(2, targetSize * 2.6), 0.1);
  root.add(lod);
  root.userData.radius = Math.max(sz2.x, sz2.z) * 0.46;
  root.userData.height = sz2.y;
  return root;
}

// ---------------------------------------------------------------------------
// True 3D Dive Scene
// ---------------------------------------------------------------------------
export class DiveScene {
  constructor() {
    this.env = new OceanStage();
    this.scene = this.env.scene;
    this.camera = new THREE.PerspectiveCamera(56, 1, 0.05, 80);

    this.actors = [];
    this.mixers = [];
    this.obstacles = [];
    this.decor = new THREE.Group();
    this.scene.add(this.decor);
    this.shadowPoint = new THREE.Vector3();
    this.actorRoot = new THREE.Group();
    this.scene.add(this.actorRoot);

    this.time = 0;
    this.loadToken = 0;
    this.hovered = null;
    this.keys = new Set();

    // Diver camera
    this.pos = new THREE.Vector3(0, -0.35, 4.4);
    this.yaw = 0;
    this.pitch = 0.06;
    this.tYaw = 0;
    this.tPitch = 0.06;
    this.swimVel = 0;

    this.raycaster = new THREE.Raycaster();
    this.hitTargets = [];
  }

  resize(w, h) {
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  render(renderer) {
    this.env.render(renderer, this.camera);
  }

  load(site) {
    const token = ++this.loadToken;
    this.clear();
    this.site = site;

    const theme =
      site.id === "kona-manta" ? "night" : site.id === "monterey-bay" ? "kelp" : "tropical";
    this.env.setAtmosphere(theme);
    const shallow = SHALLOW.has(site.id);
    REEF_BALANCE.value.set(...(shallow ? [1.42, 1.06, 0.88] : [1, 1, 1]));
    REEF_ABSORB.value = shallow ? 0.42 : 0.78;
    // Match the water column to the lagoon, wall or exposed channel.
    const palette = {
      "hanauma-bay":[0x40d8c1,0x086e82,0xeadbb4], "kealakekua-bay":[0x269bc9,0x084773,0xaba290],
      "molokini-crater":[0x3eabcf,0x063969,0x968d82], "raja-ampat":[0x5cdda5,0x096b71,0xc9bda1],
      "great-barrier-reef":[0x3fd2cd,0x065673,0xefdda7], "maldives-ari":[0x5fe4db,0x066580,0xfff5d8],
      "palau-blue-corner":[0x298fca,0x083667,0x99958d], "sipadan":[0x31c7bf,0x084e68,0xc1b698],
      "galapagos-darwin":[0x438e99,0x103b4d,0x807969], "cozumel-palancar":[0x57daf3,0x0e4782,0xe5ddbf],
      "ras-mohammed":[0x45c9e3,0x0d4980,0xe1b688]
    }[site.id];
    if (palette) {
      const [sky,water,sand]=palette;
      this.env.domeMat.uniforms.uTopColor.value.setHex(sky);
      this.env.waterSurfMat.uniforms.uTopColor.value.setHex(sky);
      this.env.domeMat.uniforms.uMidColor.value.setHex(water);
      this.scene.fog.color.setHex(water);
      this.env.seabedMat.uniforms.uFogColor.value.setHex(water);
      this.env.seabedMat.uniforms.uSandColor.value.setHex(sand);
    }
    if (this.env.seabedMat?.uniforms?.uFogColor) {
      UNDERWATER_FOG.value.copy(this.env.seabedMat.uniforms.uFogColor.value);
    }
    if (this.env.seabedMat?.uniforms?.uSandColor) {
      UNDERWATER_SAND.value.copy(this.env.seabedMat.uniforms.uSandColor.value);
    }

    this.pos.set(0, -0.35, 4.4);
    this.yaw = this.tYaw = 0;
    this.pitch = this.tPitch = 0.06;
    this.swimVel = 0;

    // Octopuses hold to rock and rubble beside a den, not open sand.
    this.perch = null;
    if (site.species.some(({ id }) => SPECIES[id].archetype === "octopus")) {
      const z = -1.35, x = Math.sin(z * 0.24) * 1.15 + 1.12;
      this.perch = { x, z, r: 0.82, grid: null };
    }
    const reefReady = this.buildReal3DReef(site, theme, token);

    const plans = population(site, SPECIES);
    const readyPromises = [reefReady];
    for (const plan of plans) {
      readyPromises.push(this.spawnSpecies(plan.sp, plan.count, token));
    }
    return Promise.all(readyPromises);
  }

  clear() {
    for (const a of this.actors) this.actorRoot.remove(a.wrapper);
    this.actors = [];
    this.mixers = [];
    this.obstacles = [];
    this.hitTargets = [];
    this.hovered = null;
    while (this.decor.children.length) this.decor.remove(this.decor.children[0]);
  }

  // Real 3D Smithsonian Coral Reef + Sculpted Volcanic Outcrops!
  async buildReal3DReef(site, theme, token) {
    const bed = this.env.bedContext;
    bed.clearRect(0, 0, 512, 512);
    this.env.seabedMat.uniforms.uContact.value.needsUpdate = true;
    // Growth forms, mound height, sand channel half-width, exposed side, rock tint, rubble.
    // A wall is represented by a high shelf on the left opening into blue water.
    const [forms,relief,width,wall,stone,gravel] = {
      "kahaluu-bay":       [[0,1],.66,2.7,false,0x64594e,.17],
      "hanauma-bay":      [[0,1],.58,2.3,false,0xb49d78,.08],
      "kealakekua-bay":   [[0,1],1.12,2.5,false,0x625b50,.14],
      "molokini-crater":  [[0,1],.85,2.6,true,0x766155,.19],
      "kona-manta":       [[0,1],.53,3.6,false,0x554d4a,.22],
      "raja-ampat":       [[0,1,2],1.18,2.55,false,0xb99f75,.1],
      "great-barrier-reef":[[0,1,2],.96,2.8,false,0xcfba93,.12],
      "maldives-ari":     [[0,1,2],.73,3.2,false,0xdac7a8,.04],
      "palau-blue-corner":[[0,1,2],1.05,2.45,true,0xb5a993,.16],
      "sipadan":          [[0,1,2],1.2,2.7,true,0xbcab84,.09],
      "galapagos-darwin": [[],1.48,3,true,0x514e4b,.29],
      "cozumel-palancar": [[4,2],1.27,2.9,false,0xdebfa1,.06],
      "monterey-bay":     [[],.89,3,false,0x817765,.18],
      "ras-mohammed":     [[0,1,2],1.14,2.5,true,0xd6ac86,.14],
    }[site.id];
    const floorUniforms=this.env.seabedMat.uniforms;
    floorUniforms.uGravelBias.value=gravel;
    floorUniforms.uRockTint.value.setHex(stone);
    const loaded=await Promise.all(forms.map(i=>loadCoral(CORAL_SCANS[i])));
    if(token!==this.loadToken)return;
    const validCorals=new Map();
    loaded.forEach((g,i)=>{if(g)validCorals.set(forms[i],{gltf:g,cfg:CORAL_SCANS[forms[i]]});});

    // Organic volcanic basalt rock bases nestled under coral gardens
    const rockMat = new THREE.MeshStandardMaterial({
      color: theme === "kelp" ? 0x2e3b34 : 0x2c373d,
      roughness: 0.92,
      metalness: 0.02,
      flatShading: false,
    });
    rockMat.map=bedMap("dark_rock_diff",true);
    rockMat.normalMap=bedMap("dark_rock_nor_gl");
    rockMat.normalScale.setScalar(.9);
    rockMat.color.setHex(stone).lerp(new THREE.Color(0xd6cdbd),.48).multiplyScalar(1.7);
    rockMat.vertexColors=true;
    enhanceUnderwaterMaterial(rockMat,{key:"reef-rock",grimeStrength:.67,causticStrength:.38});
    const makeBasaltBase = (rad,seed) => {
      // Indexed rings share normals. Keep erosion in normalized coordinates so
      // large outcrops have the same broad, rounded contours as smaller ledges.
      const slices=rad>1.5?48:32;
      const g=new THREE.SphereGeometry(1,slices,slices/2);
      const {position:pos,uv}=g.attributes;
      const colors=new Float32Array(pos.count*3);
      const repeat=Math.max(1,Math.round(rad*2.2));
      for(let i=0;i<pos.count;i++){
        const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
        const bed=Math.sin(3*x+seed)*Math.cos(2.6*z-seed)*Math.sin(2*y+.6*seed);
        const pits=Math.sin(6*x+seed)*Math.cos(5*y+z)*Math.sin(6*z-seed);
        const sc=rad*(1+.19*bed+.052*pits);
        const height=.43*y*(1.16-.16*y*y)+.048*bed+.019*pits;
        pos.setXYZ(i,1.35*sc*x+rad*.08*y,sc*height,1.15*sc*z);
        uv.setXY(i,uv.getX(i)*repeat+seed,uv.getY(i)*repeat*.43);
        const age=.72+.21*y+.1*bed+.06*pits;
        colors.set([age,age+.05,age*.92],3*i);
      }
      g.setAttribute("color",new THREE.BufferAttribute(colors,3));
      g.computeVertexNormals();
      const normals=g.attributes.normal,avg=new THREE.Vector3(),other=new THREE.Vector3();
      for(let j=0;j<=slices/2;j++){
        const i=j*(slices+1);
        avg.fromBufferAttribute(normals,i).add(other.fromBufferAttribute(normals,i+slices)).normalize();
        if(j===0||j===slices/2){
          avg.set(0,j===0?1:-1,0);
          for(let k=1;k<slices;k++)normals.setXYZ(i+k,0,avg.y,0);
        }
        for(const k of [i,i+slices])normals.setXYZ(k,avg.x,avg.y,avg.z);
      }
      return g;
    };

    function shadeRock(x,z,rad) {
      const u=256+16*x,v=256+16*z,r=rad*23;
      const gradient=bed.createRadialGradient(u,v,0,u,v,r);
      gradient.addColorStop(0,"#000e");
      gradient.addColorStop(.55,"#0009");
      gradient.addColorStop(1,"#0000");
      bed.fillStyle=gradient;
      bed.fillRect(u-r,v-r,r*2,r*2);
    }
    // Break the horizon with uneven outcrops and leave gaps for open water.
    for(let i=0;i<32;i++){
      const angle=2*Math.PI*i/32;
      const x=Math.cos(angle)*rand(12,15),z=Math.sin(angle)*rand(12,15);
      if(wall && x>-4)continue;
      const rad=rand(1.8,3.4);
      const rock=new THREE.Mesh(makeBasaltBase(rad,i+.3),rockMat);
      rock.position.set(x,seabedHeightAt(x,z)-.25,z);
      rock.scale.y=relief*(wall?rand(2.7,4.6):rand(.55,2.25));
      rock.rotation.y=angle;
      this.decor.add(rock);
      shadeRock(x,z,rad);
    }
    const stones=new THREE.InstancedMesh(makeBasaltBase(1,3),rockMat,180);
    const pose=new THREE.Object3D();
    for(let i=0;i<stones.count;i++){
      const z=rand(-10,8),x=Math.sin(z*.24)*1.15+(i%2?1:-1)*rand(width*.53,width*1.36);
      const r=.035+Math.pow(Math.random(),3)*gravel*1.6;
      pose.position.set(x,seabedHeightAt(x,z)-r*.09,z);
      pose.rotation.set(rand(-.15,.15),rand(0,6),0);
      pose.scale.set(r,r*rand(.5,1.4),r*rand(.5,1.4));
      pose.updateMatrix();stones.setMatrixAt(i,pose.matrix);
      shadeRock(x,z,r);
    }
    this.decor.add(stones);

    if (this.perch) this.buildPerch(makeBasaltBase, rockMat, shadeRock);

    const placeCoral = (x, yOffset, z, targetSize, scanIdx, tilt = 0.08, addObstacle = true) => {
      const { gltf, cfg } = validCorals.get(scanIdx) || validCorals.values().next().value;
      const footR = targetSize * 0.34;
      const minSandY = Math.min(
        seabedHeightAt(x, z),
        seabedHeightAt(x + footR, z),
        seabedHeightAt(x - footR, z),
        seabedHeightAt(x, z + footR),
        seabedHeightAt(x, z - footR)
      );
      const centerSandY = seabedHeightAt(x, z);
      const y = minSandY - targetSize * 0.22 + yOffset;

      const coral = makeCoralInstance(gltf, targetSize, new THREE.Color(cfg.tint).lerp(new THREE.Color(0xbab490),rand(.14,.58)).getHex(), cfg.rotX || 0, centerSandY);
      coral.position.set(x, y, z);
      coral.rotation.y = rand(0, Math.PI * 2);
      coral.rotation.x = rand(-tilt, tilt);
      coral.rotation.z = rand(-tilt, tilt);
      this.decor.add(coral);

      if (addObstacle) {
        // Interlock the scans with buried, uneven limestone shelves.
        const ledge = new THREE.Mesh(makeBasaltBase(targetSize*.39, x+z), rockMat);
        ledge.position.set(x, centerSandY - targetSize*.067, z);
        ledge.rotation.y = coral.rotation.y;
        ledge.scale.y = rand(1.05, 1.55);
        this.decor.add(ledge);
        const px = 256 + (x - 0.07 * targetSize) * 16;
        const py = 256 + (z + 0.095 * targetSize) * 16;
        const radius = targetSize * 14;
        const shade = bed.createRadialGradient(px, py, 0, px, py, radius);
        shade.addColorStop(0, "rgba(0,0,0,.95)");
        shade.addColorStop(0.51, "rgba(0,0,0,.87)");
        shade.addColorStop(1, "transparent");
        bed.fillStyle = shade;
        bed.fillRect(px-radius, py-radius, radius*2, radius*2);
        coral.updateMatrixWorld(true);
        const box = new THREE.Box3().setFromObject(coral);
        const center = new THREE.Vector3();
        const size = new THREE.Vector3();
        box.getCenter(center);
        box.getSize(size);
        this.obstacles.push({
          box,
          center,
          x: center.x,
          y: center.y,
          z: center.z,
          r: Math.max(size.x, size.y, size.z) * 0.54,
        });
      }
      return y + (coral.userData.height || targetSize * 0.65);
    };

    if (validCorals.size) {
      const pickBase=()=>forms[0];
      const pickCanopy=k=>forms.length===2?forms[1]:k%3===0?1:2;
      // Build a multi-layered terraced reef mound (massive fused base + branching canopy on top + side sea fan)
      const buildReefMound = (cx, cz, scale, k, faceDirX) => {
        if (Math.hypot(cx, cz - 4.4) < 2.2) return;
        // Layer 1: Primary massive boulder/lobe coral foundation locked deep into sand
        scale *= relief;
        const baseSize = scale * rand(1.95, 2.55);
        const topY = placeCoral(cx, 0, cz, baseSize, pickBase(k), 0.05, true);
        const sandY = seabedHeightAt(cx, cz);
        const moundH = Math.max(0.45, topY - sandY);

        // Layer 1b: 2 interlocking shoulder boulders fused tightly against the primary base (continuous reef shelf!)
        for (let s = 0; s < 2; s++) {
          const ang = (s === 0 ? 0.8 : -1.1) + rand(-0.4, 0.4);
          const ox = cx - faceDirX * Math.cos(ang) * baseSize * 0.44;
          const oz = cz + Math.sin(ang) * baseSize * 0.44;
          if (Math.hypot(ox, oz - 4.4) < 2.0) continue;
          placeCoral(ox, 0, oz, baseSize * rand(0.68, 0.88), pickBase(k + s + 1), 0.07, true);
        }

        // Layer 2: Sunlit upper canopy — branching cauliflower / elkhorn / staghorn growing ON TOP of the boulder crest!
        const canopyCount = scale > 1.05 ? 3 : 1;
        for (let c = 0; c < canopyCount; c++) {
          const ca = (c / canopyCount) * Math.PI * 2 + rand(-0.4, 0.4);
          const cr = baseSize * rand(0.10, 0.28);
          const tx = cx + Math.cos(ca) * cr;
          const tz = cz + Math.sin(ca) * cr;
          const canopySize = scale * rand(0.85, 1.38);
          // Elevated onto the upper shelf of the boulder mound so corals form true 3D terraced tiers!
          placeCoral(tx, moundH * rand(0.59, 0.79), tz, canopySize, pickCanopy(k + c), 0.14, false);
        }

      };

      // A. Left & Right Winding Reef Ridges (framing a natural sunlit sandy swim channel from foreground to deep reef!)
      let mIdx = 0;
      const ridgeZSteps = [2.6, 0.4, -1.8, -4.0, -6.2, -8.4];
      for (let i = 0; i < ridgeZSteps.length; i++) {
        const z = ridgeZSteps[i] + rand(-0.35, 0.35);
        // Gentle S-curve sandy channel down the center
        const channelCenterX = Math.sin(z * 0.24) * 1.15;
        const channelHalfW = width + (i > 3 ? 0.6 : 0) + rand(-0.25, 0.35);

        // Left ridge wall (inner tier + higher outer terrace behind it)
        const lx1 = channelCenterX - channelHalfW;
        buildReefMound(lx1, z, i < 2 ? 0.92 : 1.12, mIdx++, 1);
        if (i % 2 === 0) {
          buildReefMound(lx1 - rand(2.1, 3.1), z - 0.6, 1.32, mIdx++, 1);
        }

        // Right ridge wall (inner tier + higher outer terrace behind it)
        if(wall && i>0) continue;
        const rx1 = channelCenterX + channelHalfW;
        buildReefMound(rx1, z + rand(-0.4, 0.4), i < 2 ? 0.92 : 1.12, mIdx++, -1);
        if (i % 2 === 1) {
          buildReefMound(rx1 + rand(2.1, 3.1), z - 0.6, 1.32, mIdx++, -1);
        }
      }

      // B. Sweeping Back-Reef Slope & Terraced Amphitheater behind the channel (z = -9.5 .. -11.5)
      for (let i = -3; i <= (wall?-2:3); i++) {
        const bx = i * 2.4 + rand(-0.4, 0.4);
        const bz = -9.8 - Math.abs(i) * 0.45 + rand(-0.4, 0.4);
        buildReefMound(bx, bz, 1.28, mIdx++, i > 0 ? -1 : 1);
      }

      // C. Behind-the-diver reef rim so turning 360° reveals continuous living reef all around
      for (let i = -2; i <= 2; i++) {
        const bx = i * 2.8 + rand(-0.4, 0.4);
        const bz = 8.4 + Math.abs(i) * 0.45 + rand(-0.4, 0.4);
        buildReefMound(bx, bz, 1.15, mIdx++, i > 0 ? -1 : 1);
      }

      // D. Low seagrass / reef macroalgae tufts tucked along the sandy channel edges (near the reef bases!)
      const turfMat = new THREE.MeshStandardMaterial({
        color: 0x355c3c,
        roughness: 0.9,
        side: THREE.DoubleSide,
      });
      enhanceUnderwaterMaterial(turfMat, {
        key: "algae-turf",
        causticStrength: 0.32,
        sssStrength: 0.15,
        sssColor: new THREE.Color(0x66b874),
        grimeStrength: 0.35,
      });
      for (let t = 0; t < 42; t++) {
        const tz = rand(-9.5, 6.5);
        const side = t % 2 === 0 ? -1 : 1;
        const channelCenterX = Math.sin(tz * 0.24) * 1.15;
        const tx = channelCenterX + side * rand(1.6, 3.2);
        const ty = seabedHeightAt(tx, tz) - 0.04;
        const tuft = new THREE.Group();
        for (let b = 0; b < 4; b++) {
          const h = rand(0.045, 0.135);
          const g = new THREE.PlaneGeometry(0.046, h, 1, 5);
          g.translate(0, h * 0.5, 0);
          const vertices = g.attributes.position;
          const bend = rand(0.08, 0.23);
          for (let i = 0; i < vertices.count; i++) {
            const f = vertices.getY(i) / h;
            vertices.setX(i, vertices.getX(i) * (1 - f*f) + bend*f*f);
          }
          g.computeVertexNormals();
          const blade = new THREE.Mesh(g, turfMat);
          blade.rotation.y = (b / 4) * Math.PI + rand(-0.2, 0.2);
          blade.rotation.z = rand(-0.28, 0.28);
          tuft.add(blade);
        }
        tuft.position.set(tx, ty, tz);
        this.decor.add(tuft);
      }
    } else {
      for (let i = 0; i < 28; i++) {
        const a = (i / 28) * Math.PI * 2 + rand(-0.1, 0.1);
        const r = rand(3.2, 10.5);
        const x = Math.cos(a) * r;
        const z = Math.sin(a) * r;
        if (Math.hypot(x, z - 4.4) < 2.2) continue;
        const sandY = seabedHeightAt(x, z);
        const rad = rand(0.9, 1.7);
        shadeRock(x,z,rad);
        const ledge = new THREE.Mesh(makeBasaltBase(rad, i * 1.9), rockMat);
        if (site.id === "galapagos-darwin") ledge.scale.y=rand(1.6,3.7);
        ledge.position.set(x, sandY - 0.18, z);
        ledge.rotation.y = rand(0, Math.PI * 2);
        this.decor.add(ledge);
        ledge.updateMatrixWorld(true);
        const box = new THREE.Box3().setFromObject(ledge);
        const center = new THREE.Vector3();
        box.getCenter(center);
        this.obstacles.push({ box, center, x: center.x, y: center.y, z: center.z, r: rad });
      }
    }

    // Re-push any already-spawned fish cleanly outside the newly built coral AABBs!
    const closest = new THREE.Vector3();
    for (const a of this.actors) {
      if (a.isBottom) continue;
      for (const obs of this.obstacles) {
        obs.box.clampPoint(a.wrapper.position, closest);
        const d = a.wrapper.position.distanceTo(closest);
        const minClear = a.length * 0.6 + 0.3;
        if (d < minClear) {
          a.wrapper.position.y = Math.max(a.wrapper.position.y, obs.box.max.y + minClear);
        }
      }
    }

    // Swaying giant kelp fronds for cold-water Monterey Bay
    if (theme === "kelp") {
      const kelpMat = new THREE.MeshStandardMaterial({
        color: 0x4b7038,
        roughness: 0.78,
        side: THREE.DoubleSide,
      });
      for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2 + rand(-0.1, 0.1);
        const r = rand(4.5, 10.5);
        const h = rand(4.8, 7.2);
        // A sinuous stipe and alternating tapering blades in one mesh.
        const verts=[], indices=[];
        function strip(sample) {
          const base=verts.length/3;
          for(let j=0;j<=16;j++){
            const [x,y,z,w]=sample(j/16);
            verts.push(x-w,y,z,x+w,y,z+.35*w);
            const k=base+j*2;
            if(j)indices.push(k-2,k-1,k,k,k-1,k+1);
          }
        }
        const stem=t=>.3*Math.sin(t*5+a)+.4*t;
        strip(t=>[stem(t),t*h,0,.023]);
        for(let j=1;j<22;j++){
          const t=j/23, dir=j%2?1:-1, len=rand(.38,1.1);
          strip(u=>[stem(t)+dir*len*(.53*u+.075*Math.sin(6*u)),h*t+u*len,
            .17*Math.sin(u*5+j)*u,.086*Math.pow(Math.sin(u*Math.PI),.75)]);
        }
        const g=new THREE.BufferGeometry();
        g.setAttribute("position",new THREE.Float32BufferAttribute(verts,3));
        g.setIndex(indices);
        g.computeVertexNormals();
        const blade = new THREE.Mesh(g, kelpMat);
        blade.position.set(Math.cos(a) * r, seabedHeightAt(Math.cos(a)*r,Math.sin(a)*r)-.12, Math.sin(a) * r);
        const anchor=new THREE.Mesh(makeBasaltBase(.54,i),rockMat);
        anchor.position.copy(blade.position);
        this.decor.add(anchor);
        shadeRock(anchor.position.x,anchor.position.z,.54);
        blade.rotation.y = rand(0, Math.PI);
        this.decor.add(blade);
      }
    }
  }

  // A lava ledge with den boulders on its reef side and a midden of shells below.
  buildPerch(makeRock, rockMat, shade) {
    const { x, z, r } = this.perch, bed = this.env.seabedMat.uniforms;
    const mat = rockMat.clone();
    enhanceUnderwaterMaterial(mat, {
      key: "octopus-perch", grimeStrength: 0.67, causticStrength: 0.38,
      // the same soft contact shadow the sand receives
      patch(shader) {
        shader.uniforms.uOctopus = bed.uOctopus;
        shader.uniforms.uArms = bed.uArms;
        shader.fragmentShader = "uniform vec3 uOctopus; uniform vec2 uArms[8];\n" + shader.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
          vec2 oq = (vBioWorldPos.xz - uOctopus.xy) / uOctopus.z;
          float oShade = .62 * exp(-dot(oq, oq) * 7.);
          if (dot(oq, oq) < 4.) for (int i = 0; i < 8; i++) {
            vec2 arm = (uArms[i] - uOctopus.xy) / uOctopus.z;
            float t = clamp(dot(oq, arm) / max(dot(arm, arm), .001), 0., 1.);
            vec2 d = oq - arm * t;
            oShade = max(oShade, .5 * exp(-dot(d, d) * (60. + t * 90.)) * (1. - .55 * t));
          }
          diffuseColor.rgb *= 1. - oShade;`);
      },
    });
    const rocks = [];
    const add = (px, pz, rad, seed, tall, sink) => {
      const rock = new THREE.Mesh(makeRock(rad, seed), mat);
      rock.position.set(px, seabedHeightAt(px, pz) - sink * rad, pz);
      rock.rotation.y = seed;
      rock.scale.y = tall;
      this.decor.add(rock);
      shade(px, pz, rad * 1.1);
      rock.updateMatrixWorld(true);
      rocks.push(rock);
    };
    add(x, z, r, 1.7, 1.15, 0.05);
    // den: boulders leaning together behind the ledge
    add(x + r * 1.15, z - r * 0.75, r * 0.52, 4.2, 1.9, 0);
    add(x + r * 1.3, z + r * 0.35, r * 0.46, 2.4, 1.7, 0);
    for (let i = 0; i < 9; i++) {
      const a = 2 + i * 0.42, d = r * rand(1.35, 1.75);
      add(x + Math.cos(a) * d, z + Math.sin(a) * d, r * rand(0.09, 0.2), i * 1.3, rand(0.8, 1.5), 0.1);
    }
    // Sample the finished surface so the arms can feel their way over it.
    const n = 48, size = r * 4.4, x0 = x - size / 2, z0 = z - size / 2, grid = new Float32Array(n * n);
    const ray = new THREE.Raycaster(new THREE.Vector3(), new THREE.Vector3(0, -1, 0));
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const px = x0 + (i / (n - 1)) * size, pz = z0 + (j / (n - 1)) * size;
      ray.ray.origin.set(px, 4, pz);
      const hit = ray.intersectObjects(rocks, false)[0];
      grid[j * n + i] = Math.max(seabedHeightAt(px, pz), hit ? hit.point.y : -99);
    }
    Object.assign(this.perch, { grid, n, size, x0, z0 });
    // Shells and crab leftovers outside the den
    const shell = new THREE.SphereGeometry(1, 12, 5, 0, Math.PI * 2, 0, Math.PI * 0.42);
    const bits = new THREE.InstancedMesh(shell, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6, side: THREE.DoubleSide }), 18);
    enhanceUnderwaterMaterial(bits.material, { key: "midden", causticStrength: 0.2, sssStrength: 0, grimeStrength: 0.4 });
    const pose = new THREE.Object3D(), tint = new THREE.Color();
    for (let i = 0; i < bits.count; i++) {
      const a = rand(1.5, 2.7), d = r * rand(1.15, 1.7), px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d, s = rand(0.016, 0.042);
      pose.position.set(px, this.groundAt(px, pz) - s * 0.25, pz);
      pose.rotation.set(rand(-0.5, 0.5) + (i % 3 ? 0 : Math.PI), rand(0, 6), rand(-0.5, 0.5));
      pose.scale.set(s, s * 0.8, s * rand(0.7, 1));
      pose.updateMatrix();
      bits.setMatrixAt(i, pose.matrix);
      bits.setColorAt(i, tint.set([0x8f8471, 0x75654f, 0x6b4636, 0x9c9484][i % 4]));
    }
    this.decor.add(bits);
    this.obstacles.push({
      perch: true, box: new THREE.Box3().setFromObject(rocks[0]),
      x, y: seabedHeightAt(x, z), z, r,
    });
  }

  // Sand, or the octopus ledge where there is one.
  groundAt(x, z) {
    const g = this.perch, sand = seabedHeightAt(x, z);
    if (!g?.grid) return sand;
    const u = ((x - g.x0) / g.size) * (g.n - 1), v = ((z - g.z0) / g.size) * (g.n - 1);
    const i = Math.floor(u), j = Math.floor(v);
    if (i < 0 || j < 0 || i >= g.n - 1 || j >= g.n - 1) return sand;
    const at = (a, b) => g.grid[(j + b) * g.n + i + a], fu = u - i, fv = v - j;
    return Math.max(sand, (at(0, 0) * (1 - fu) + at(1, 0) * fu) * (1 - fv) + (at(0, 1) * (1 - fu) + at(1, 1) * fu) * fv);
  }

  // Foraging routes stay in the sandy channel or skirt the reef shoulders.
  reefTarget(sp) {
    const z=rand(-7,4), channel=1.15*Math.sin(.24*z);
    const sand=sp.id==="goatfish";
    const x=channel+(sand?rand(-.85,.85):(Math.random()<.5?-1:1)*rand(.95,1.7));
    return new THREE.Vector3(x,seabedHeightAt(x,z)+(sand?.21:rand(.8,1.5)),z);
  }

  spawnSpecies(sp, count, token) {
    const glbCfg = sp.id==="indianLion" ? SPECIES_GLB.lionfish : sp.model ? {url: "models/species/" + sp.model + ".glb", pbr:"velvet"} : SPECIES_GLB[sp.id];
    const isBottom = BOTTOM_DWELLERS.has(sp.id);
    const isOpen = OPEN_WATER.has(sp.id);
    const length = clamp(sp.sizeMeters * 1.55, 0.45, isOpen ? 3.8 : 2.0);
    let speed = clamp(0.42 + sp.sizeMeters * 0.18, 0.36, 0.85);
    if (sp.archetype === "turtle") speed = 0.34;
    if (sp.archetype === "ray") speed = 0.5;
    if (sp.id === "whaleShark") speed = 0.38;
    if (isBottom) speed = 0.12;

    const reefFish = loadReefFish(sp.id);
    const inBay=this.site.id==="kahaluu-bay";
    const sandFeeder=inBay && sp.id==="goatfish";
    const nearReef=inBay && ["fourspot","longnoseButterfly","threadfin","puffer","saddle"].includes(sp.id);
    if(inBay) speed=({goatfish:.28,puffer:.245,threadfin:.31,fourspot:.32,longnoseButterfly:.34,
      chromis:.5,hawaiianSergeant:.54,snapper:.57,saddle:.46,durgon:.4})[sp.id]??speed;
    const modelPromise = reefFish || (glbCfg ? loadGLB(glbCfg.url) : Promise.resolve(null));
    const school = [];

    for (let i = 0; i < count; i++) {
      const wrapper = new THREE.Group();
      const actor = {
        sp,
        wrapper,
        length,
        sandFeeder, nearReef,
        speed: speed * rand(0.85, 1.15),
        isBottom,
        isOpen,
        vel: new THREE.Vector3(),
        target: new THREE.Vector3(),
        yaw: rand(0, Math.PI * 2),
        bank: 0, pitch: 0, turnRate: 0,
        phase: rand(0, 10),
        retargetAt: 0,
        leader: null,
        offset: null,
        home: null,
        animate: null,
        ready: false,
      };

      wrapper.rotation.y = actor.yaw;
      const start = sandFeeder || nearReef ? this.reefTarget(sp) : this.randomSpot(actor);
      wrapper.position.copy(start);
      actor.home = start.clone();
      actor.vel.set(Math.cos(actor.yaw), 0, -Math.sin(actor.yaw)).multiplyScalar(actor.speed * 0.5);

      if (i > 0 && count >= 3 && !isBottom && sp.sizeMeters < 0.9) {
        actor.leader = school[0];
        const spread = clamp(length * 2.1, 0.8, 1.9);
        actor.offset = new THREE.Vector3();
        // Stagger followers in depth and start them moving with the school.
        const angle = i * 2.4;
        actor.offset.set(Math.cos(angle)*spread, .38*Math.sin(angle*2), Math.sin(angle)*spread);
        actor.yaw = school[0].yaw;
        wrapper.rotation.y = actor.yaw;
        actor.vel.copy(school[0].vel);
        actor.nextOffset = actor.offset.clone();
        wrapper.position.copy(school[0].wrapper.position).add(actor.offset);
      }
      // Start the bay dive with two fish crossing the open channel at
      // different depths. Leave the rest of the population randomized.
      const crossing = this.site.id === "kahaluu-bay" && i === 0 &&
        (sp.id === "parrotfish" || sp.id === "humuhumu");
      if (crossing) {
        const near = sp.id === "parrotfish";
        wrapper.position.set(near ? -.88 : .94, near ? -.24 : .23, near ? 2.0 : 1.15);
        actor.yaw = near ? .16 : Math.PI - .19;
        wrapper.rotation.y = actor.yaw;
        actor.vel.set(Math.cos(actor.yaw),0,-Math.sin(actor.yaw)).multiplyScalar(actor.speed);
      }
      school.push(actor);

      const hit = new THREE.Mesh(
        new THREE.SphereGeometry(1, 8, 6),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hit.scale.setScalar(Math.max(0.35, length * 0.5));
      hit.userData.actor = actor;
      wrapper.add(hit);
      this.hitTargets.push(hit);

      this.actorRoot.add(wrapper);
      this.actors.push(actor);
      this.pickTarget(actor);
      if (crossing) actor.target.set(-wrapper.position.x*1.7, wrapper.position.y+.12, .35);

      modelPromise.then((model) => {
        if (token !== this.loadToken) return;
        if (reefFish && model) mountReefFish(actor, model, enhanceUnderwaterMaterial);
        else if (model) this.attachGLB(actor, model, glbCfg);
        else this.attachProcedural(actor);
      });
    }
    return modelPromise;
  }

  attachGLB(actor, gltf, cfg) {
    const model = SkeletonUtils.clone(gltf.scene);

    // For multi-prop sculpts (like octopus_sculpt.glb), keep ONLY the octopus body + suckers meshes!
    if (cfg.octoKeep) {
      const keep = new Set(cfg.octoKeep);
      const toRemove = [];
      model.traverse((child) => {
        if (child.isMesh) {
          const mName = child.material?.name || "";
          if (!keep.has(mName)) toRemove.push(child);
        }
      });
      for (const node of toRemove) node.parent?.remove(node);
    }

    model.updateMatrixWorld(true);

    // Measure local bounding box before scaling for accurate GPU swim wave bounds
    const rawBox = new THREE.Box3().setFromObject(model);
    const rawSize = new THREE.Vector3();
    rawBox.getSize(rawSize);
    const maxDim = Math.max(rawSize.x, rawSize.y, rawSize.z, 0.001);
    const s = actor.length / maxDim;

    const holder = new THREE.Group();
    if (cfg.rotX) model.rotation.x = cfg.rotX;
    model.scale.multiplyScalar(s);
    model.updateMatrixWorld(true);
    const box2 = new THREE.Box3().setFromObject(model);
    const c2 = new THREE.Vector3();
    box2.getCenter(c2);
    // Ground octopuses cleanly at y = 0 (bottom of tentacles resting right on seabed!)
    if (cfg.pbr === "octopus") {
      model.position.set(-c2.x, -box2.min.y, -c2.z);
    } else {
      model.position.sub(c2);
    }
    holder.add(model);
    holder.rotation.y = cfg.rotY !== undefined ? cfg.rotY : 0;

    // Per-species physically distinct PBR surface materials + 3D overlapping scale normal relief + GPU swim + caustics + SSS + unified underwater fog!
    const pbr = cfg.pbr || "iridescent";
    const hasAnim = gltf.animations && gltf.animations.length > 0;
    const swimParams =
      cfg.noGpuSwim || hasAnim
        ? null
        : pbr === "octopus"
          ? {
              phase: rand(0, Math.PI * 2),
              freq: 1.5,
              amp: rawSize.x * 0.025,
              maxX: rawBox.max.x,
              spanX: Math.max(rawSize.x, 0.001),
              halfY: Math.max(rawSize.y * 0.5, 0.001),
              isOcto: true,
            }
          : {
              phase: rand(0, Math.PI * 2),
              freq: cfg.isRay ? 2.1 : clamp(4.2 - actor.length * 0.55, 2.2, 4.6),
              amp: cfg.isRay ? rawSize.y * 0.15 : rawSize.x * 0.095,
              maxX: rawBox.max.x,
              spanX: Math.max(rawSize.x, 0.001),
              halfY: Math.max(rawSize.y * 0.5, 0.001),
              isRay: !!cfg.isRay,
            };
    const scaleFreq = clamp(28.0 / Math.max(rawSize.x, 0.25), 14.0, 52.0);
    const octoTex = pbr === "octopus" ? makeOctopusSkinTextures(actor.sp.visual) : null;

    model.traverse((child) => {
      if (child.isMesh && child.material) {
        const m = child.material.clone();
        if (pbr === "octopus") {
          const isBody = (m.name || "") === "04___Default";
          m.metalness = 0.0;
          m.roughness = isBody ? 0.88 : 0.78;
          m.envMapIntensity = 0.72;
          if (isBody) {
            if (octoTex) {
              m.map = octoTex.map;
              m.bumpMap = octoTex.bumpMap;
              m.bumpScale = 0.045;
            }
            if (m.color) m.color.setHex(cfg.octoTint || 0x9a4a32);
          } else if (m.color) {
            m.color.setHex(0xe4d2be);
          }
        } else if (pbr === "turtle") {
          m.metalness = 0.0;
          m.roughness = 0.55;
          if(m.map && !m.normalMap){m.bumpMap=m.map;m.bumpScale=.0012;}
          m.envMapIntensity = 1.15;
        } else if (pbr === "chrome") {
          m.metalness = 0.48;
          m.roughness = 0.20;
          m.envMapIntensity = 1.85;
        } else if (pbr === "iridescent") {
          m.metalness = 0.20;
          m.roughness = 0.26;
          m.envMapIntensity = 1.5;
        } else if (pbr === "velvet") {
          m.metalness = 0.05;
          m.roughness = actor.sp.id==="snapper"?.39:actor.sp.id==="threadfin"?.48:.58;
          m.envMapIntensity = 1.1;
        } else {
          m.metalness = 0.06;
          m.roughness = 0.66;
          m.envMapIntensity = 1.05;
        }
        if (m.emissive && pbr !== "octopus") {
          m.emissive.setHex(pbr === "velvet" ? 0x0c161e : 0x0c242c);
          m.emissiveIntensity = 0.14;
        }
        if (cfg.tint && m.color) m.color.setHex(cfg.tint);
        // CRITICAL FIX: Override glTF alphaMode:'BLEND' (transparent:true, depthWrite:false) with crisp alphaTest!
        // Prevents opposite-side eyes & backfaces from bleeding through the head when fish spin!
        if (m.transparent && pbr !== "octopus") {
          m.transparent = false;
          m.depthWrite = true;
          m.alphaTest = 0.16;
          m.alphaToCoverage = true;
        }
        m.side = THREE.DoubleSide;

        const isFishScale = pbr === "chrome" || pbr === "iridescent" || pbr === "velvet" || pbr === "satin";
        // The shader reads mesh-local positions. Quantized GLBs carry their
        // physical scale on the node, so scene bounds distort the tail wave.
        let localSwim = swimParams;
        if (swimParams && child.geometry.attributes._fin && !cfg.isRay) {
          child.geometry.computeBoundingBox();
          const { min, max } = child.geometry.boundingBox;
          const spanX = max.x - min.x;
          localSwim = { ...swimParams, maxX: max.x, spanX, amp: spanX * 0.082 };
        }
        enhanceUnderwaterMaterial(m, {
          ...ANIMAL_GRADE,
          clock: actor.clock,
          key: `fish-${pbr}`,
          scaleStrength: !isFishScale ? 0.0 : pbr === "satin" ? 0.26 : actor.sp.id==="puffer" ? .047 : actor.sp.id==="threadfin" ? .105 : actor.sp.id==="snapper" ? .16 : pbr === "velvet" ? 0.26 : 0.36,
          scaleFreq: child.geometry.attributes._fin ? 20 : scaleFreq,
          isDenticle: pbr === "octopus" ? "octopus" : pbr === "satin",
          iridStrength: pbr === "chrome" ? 0.34 : pbr === "iridescent" ? 0.26 : 0.0,
          causticStrength: pbr === "octopus" ? 0.36 : 0.42,
          sssStrength: pbr === "octopus" ? 0.12 : pbr === "satin" || pbr === "turtle" ? 0.16 : 0.28,
          sssColor: new THREE.Color(pbr === "octopus" ? 0xc26e5a : pbr === "velvet" ? 0x62d9e8 : 0x7ef7e6),
          grimeStrength: pbr === "octopus" || pbr === "turtle" ? 0.12 : 0.04,
          swim: localSwim,
        });
        child.material = m;
      }
    });

    // Play any built-in skeletal swim clip if present
    if (gltf.animations && gltf.animations.length > 0) {
      const mixer = new THREE.AnimationMixer(model);
      const swimClip =
        gltf.animations.find((c) => /swimming_normal/i.test(c.name)) ||
        gltf.animations.find((c) => /swim/i.test(c.name)) ||
        gltf.animations[0];
      const action = mixer.clipAction(swimClip);
      action.time = rand(0, swimClip.duration || 1);
      action.timeScale = rand(0.85, 1.15);
      action.play();
      this.mixers.push(mixer);
    }

    actor.wrapper.add(holder);
    actor.ready = true;
  }

  attachProcedural(actor) {
    const built = buildCreature(actor.sp);
    const base = PROCEDURAL_LENGTH[actor.sp.archetype] || 1.4;
    const scaleFactor = actor.length / base;
    built.group.scale.multiplyScalar(scaleFactor);
    actor.procScale = built.group.scale.x;

    enhanceProcedural(built.group, actor.sp);
    actor.wrapper.add(built.group);
    actor.animate = built.animate;
    actor.ready = true;
  }

  // Anywhere on the ledge, favouring its open side.
  perchSpot(actor) {
    const { x, z, r } = this.perch, a = rand(1.2, 4.6), d = r * rand(0.05, 0.5);
    const px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d;
    return new THREE.Vector3(px, this.groundAt(px, pz) + 0.14 * (actor.procScale || 0.68), pz);
  }

  randomSpot(actor) {
    const a = rand(0, Math.PI * 2);
    if (this.perch && actor.sp.archetype === "octopus") return this.perchSpot(actor);
    if (actor.isBottom) {
      const z = actor.sp.id === "morayEel" ? rand(-5.8, -3.8) : rand(-2.4, -.65);
      const x = Math.sin(z * 0.24) * 1.15 + Math.cos(a) * 0.85;
      const lift = actor.sp.archetype === "octopus" ? 0.14 * (actor.procScale || 0.68) : 0.32;
      return new THREE.Vector3(x, seabedHeightAt(x, z) + lift, z);
    }
    if (actor.isOpen) {
      const r = rand(4.5, ARENA_R + 1.0);
      return new THREE.Vector3(Math.cos(a) * r, rand(0.4, 2.5), Math.sin(a) * r);
    }
    const r = rand(1.6, ARENA_R - 1.0);
    return new THREE.Vector3(Math.cos(a) * r, rand(-1.25, 1.75), Math.sin(a) * r);
  }

  pickTarget(actor) {
    if(actor.sandFeeder || (actor.nearReef && Math.random()<.75)){
      actor.target.copy(this.reefTarget(actor.sp));
    } else if (this.perch && actor.sp.archetype === "octopus") {
      actor.target.copy(this.perchSpot(actor));
    } else if (actor.isBottom && actor.home) {
      const tx = actor.home.x + rand(-0.65, 0.65);
      const tz = actor.home.z + rand(-0.65, 0.65);
      const lift = actor.sp.archetype === "octopus" ? 0.14 * (actor.procScale || 0.68) : 0.32;
      actor.target.set(tx, seabedHeightAt(tx, tz) + lift, tz);
    } else {
      actor.target.copy(this.randomSpot(actor));
    }
    actor.retargetAt = this.time + rand(6, 14);
  }

  look(dx, dy) {
    this.tYaw -= dx * 0.0042;
    this.tPitch = clamp(this.tPitch - dy * 0.0036, -1.1, 1.0);
  }

  swim(amount) {
    this.swimVel = clamp(this.swimVel + amount, -3.2, 3.2);
  }

  resetView() {
    this.pos.set(0, -0.35, 4.4);
    this.tYaw = 0;
    this.tPitch = 0.06;
    this.swimVel = 0;
  }

  setKey(code, down) {
    if (down) this.keys.add(code);
    else this.keys.delete(code);
  }

  focusSpecies(speciesId) {
    let best = null;
    let bestD = Infinity;
    for (const a of this.actors) {
      if (a.sp.id !== speciesId) continue;
      const d = a.wrapper.position.distanceTo(this.pos);
      if (d < bestD) {
        bestD = d;
        best = a;
      }
    }
    if (!best) return null;
    const to = best.wrapper.position.clone().sub(this.pos);
    this.tYaw = this.yaw + angleDiff(this.yaw, Math.atan2(-to.x, -to.z));
    this.tPitch = clamp(Math.atan2(to.y, Math.hypot(to.x, to.z)), -1.0, 0.9);
    if (bestD > 3.5) this.swimVel = Math.min(2.2, (bestD - 2.5) * 0.6);
    return best;
  }

  pick(ndc) {
    this.raycaster.setFromCamera(ndc, this.camera);
    const hits = this.raycaster.intersectObjects(this.hitTargets, false);
    for (const h of hits) {
      const a = h.object.userData.actor;
      if (a && a.ready) return a;
    }
    return null;
  }

  setHovered(actor) {
    this.hovered = actor;
  }

  screenPosition(actor, w, h, out = new THREE.Vector3()) {
    out.copy(actor.wrapper.position);
    out.y += Math.max(0.25, actor.length * 0.35);
    out.project(this.camera);
    if (out.z > 1) return null;
    return { x: (out.x * 0.5 + 0.5) * w, y: (-out.y * 0.5 + 0.5) * h };
  }

  update(dt) {
    this.time += dt;
    SWIM_TIME.value = this.time;
    this.env.update(dt);
    const bed = this.env.seabedMat.uniforms;
    bed.uOctopus.value.set(100, 100, 1);
    for (const m of this.mixers) m.update(dt);

    const k = 1 - Math.exp(-dt * 7);
    this.yaw += angleDiff(this.yaw, this.tYaw) * k;
    this.tYaw = this.yaw + angleDiff(this.yaw, this.tYaw);
    this.pitch += (this.tPitch - this.pitch) * k;

    const fwd = new THREE.Vector3(
      -Math.sin(this.yaw) * Math.cos(this.pitch),
      Math.sin(this.pitch),
      -Math.cos(this.yaw) * Math.cos(this.pitch)
    );
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));

    let push = 0;
    let strafe = 0;
    if (this.keys.has("KeyW") || this.keys.has("ArrowUp")) push += 1;
    if (this.keys.has("KeyS") || this.keys.has("ArrowDown")) push -= 1;
    if (this.keys.has("KeyA") || this.keys.has("ArrowLeft")) strafe -= 1;
    if (this.keys.has("KeyD") || this.keys.has("ArrowRight")) strafe += 1;
    if (push) this.swimVel = clamp(this.swimVel + push * dt * 4, -2.4, 2.4);

    this.pos.addScaledVector(fwd, this.swimVel * dt);
    this.pos.addScaledVector(right, strafe * 1.6 * dt);
    this.swimVel *= Math.exp(-dt * 1.6);

    const flatR = Math.hypot(this.pos.x, this.pos.z);
    if (flatR > DIVER_R) {
      this.pos.x *= DIVER_R / flatR;
      this.pos.z *= DIVER_R / flatR;
    }
    this.pos.y = clamp(this.pos.y, SEABED_Y + 0.8, 2.4);

    const bob = Math.sin(this.time * 0.9) * 0.04;
    this.camera.position.set(this.pos.x, this.pos.y + bob, this.pos.z);
    this.camera.lookAt(this.pos.x + fwd.x, this.pos.y + bob + fwd.y, this.pos.z + fwd.z);

    const tmp = new THREE.Vector3();
    for (const a of this.actors) {
      const p = a.wrapper.position;
      let target;
      let speed = a.speed;

      if (a.leader) {
        a.offset.lerp(a.nextOffset, 1 - Math.exp(-dt*.65));
        target = tmp.copy(a.leader.wrapper.position).add(a.offset);
        const gap = p.distanceTo(target);
        speed = a.leader.speed * (1 + clamp(gap - 0.4, 0, 2.5) * 0.6);
        if (Math.random() < dt * 0.05) {
          const s = clamp(a.length * 1.8, 0.7, 1.8);
          a.nextOffset.set(rand(-s, s), rand(-0.45, 0.45), rand(-s, s));
        }
      } else {
        if (p.distanceTo(a.target) < (a.isBottom ? .12 : .8) || this.time > a.retargetAt) this.pickTarget(a);
        target = a.target;
      }

      const desired = tmp.copy(target).sub(p);
      // Reef fish cruise predominantly horizontally rather than zooming vertically like aircraft!
      if (!a.isBottom) desired.y *= 0.45;
      const dist = desired.length();
      if (dist > 0.001) desired.multiplyScalar(speed / dist);
      // Slow down and dip the chin periodically as the barbels approach sand.
      const clearance=p.y-seabedHeightAt(p.x,p.z);
      const probe=a.sandFeeder ? Math.pow(.5+.5*Math.sin(this.time*1.36+a.phase),3)*
        clamp((.45-clearance)*5,0,1) : 0;
      if(a.sandFeeder){
        desired.multiplyScalar(1-.76*probe);
        desired.y=clamp((.245-.072*probe-clearance)*2,-.26,.26);
      }
      if (a.leader) {
        desired.multiplyScalar(Math.min(1, dist / 1.1));
        desired.addScaledVector(a.leader.vel, .78);
      }

      // Separation so fish & turtles never clip through each other
      for (const other of this.actors) {
        if (other === a) continue;
        const minGap = (a.length + other.length) * 0.58;
        const dx = p.x - other.wrapper.position.x;
        const dy = p.y - other.wrapper.position.y;
        const dz = p.z - other.wrapper.position.z;
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 > 0.0001 && d2 < minGap * minGap) {
          const d = Math.sqrt(d2);
          const pushRep = ((minGap - d) / minGap) * 0.85;
          desired.x += (dx / d) * pushRep;
          desired.y += (dy / d) * pushRep * 0.4;
          desired.z += (dz / d) * pushRep;
        }
      }

      // Predictive AABB coral obstacle steering: fish see corals AHEAD and smoothly arc AROUND or OVER them!
      const closest = new THREE.Vector3();
      const velDir = a.vel.lengthSq() > 1e-4 ? a.vel.clone().normalize() : new THREE.Vector3(Math.cos(a.yaw), 0, -Math.sin(a.yaw));
      const lookAhead = p.clone().addScaledVector(velDir, a.length * 1.15 + 0.85);
      const avoidMargin = a.length * 0.72 + 0.45;

      for (const obs of this.obstacles) {
        if (obs.perch && a.isBottom) continue;
        obs.box.clampPoint(lookAhead, closest);
        const dAhead = lookAhead.distanceTo(closest);
        if (dAhead < avoidMargin) {
          const out = lookAhead.clone().sub(closest);
          if (out.lengthSq() < 1e-6) out.set(p.x - obs.x, 0.5, p.z - obs.z);
          out.normalize();
          // Add tangential horizontal detour around the coral + gentle lift over low corals
          const sideSign = (p.x - obs.x) * (-velDir.z) + (p.z - obs.z) * velDir.x >= 0 ? 1 : -1;
          const tangX = -out.z * sideSign;
          const tangZ = out.x * sideSign;
          const urgency = Math.pow((avoidMargin - dAhead) / avoidMargin, 1.2) * 3.4;
          desired.x += (out.x * 0.65 + tangX * 0.75) * urgency;
          desired.z += (out.z * 0.65 + tangZ * 0.75) * urgency;
          if (!a.isBottom) desired.y += Math.max(0.2, out.y) * urgency * 0.55;
        }
      }

      // Gentle personal-space glide around the diver (fish stay calm and curious instead of rocketing away!)
      const toDiver = p.clone().sub(this.pos);
      const dd = toDiver.length();
      if (dd < 1.25 && dd > 0.001) desired.addScaledVector(toDiver, ((1.25 - dd) * 0.32) / dd);

      const turn = a.length > 2 ? 0.75 : a.isBottom ? 1.0 : 1.75;
      // Dense obstacle clusters must not multiply the cruising speed.
      desired.clampLength(0, speed * 1.25);
      a.vel.lerp(desired, 1 - Math.exp(-dt * turn));
      const before = p.clone();
      p.addScaledVector(a.vel, dt);

      // Hard Exact-AABB Collision Resolution: guarantees NO fish can EVER penetrate any coral polygon!
      const hardMargin = a.length * 0.54 + 0.18;
      for (const obs of this.obstacles) {
        if (obs.perch && a.isBottom) continue;
        obs.box.clampPoint(p, closest);
        const dx = p.x - closest.x;
        const dy = p.y - closest.y;
        const dz = p.z - closest.z;
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 < hardMargin * hardMargin) {
          let nx, ny, nz, pushOut;
          if (d2 > 1e-6) {
            const d = Math.sqrt(d2);
            nx = dx / d; ny = dy / d; nz = dz / d;
            pushOut = hardMargin - d;
          } else {
            // Inside box center — push straight up and out
            const ox = p.x - obs.x, oz = p.z - obs.z;
            const olen = Math.hypot(ox, oz) || 1;
            nx = (ox / olen) * 0.6; ny = 0.8; nz = (oz / olen) * 0.6;
            pushOut = hardMargin;
          }
          p.x += nx * pushOut;
          p.y += ny * pushOut;
          p.z += nz * pushOut;
          // Slide velocity cleanly along the outside tangent (remove inward velocity component!)
          const vn = a.vel.x * nx + a.vel.y * ny + a.vel.z * nz;
          if (vn < 0) {
            a.vel.x -= nx * vn * 1.15;
            a.vel.y -= ny * vn * 1.15;
            a.vel.z -= nz * vn * 1.15;
          }
        }
      }

      const r = Math.hypot(p.x, p.z);
      const maxR = a.isOpen ? ARENA_R + 1.5 : ARENA_R;
      if (r > maxR) {
        p.x *= maxR / r;
        p.z *= maxR / r;
      }
      const perched = this.perch && a.sp.archetype === "octopus";
      const localFloorY = perched ? this.groundAt(p.x, p.z) : seabedHeightAt(p.x, p.z);
      if (a.sp.archetype === "octopus") {
        // Keep the 17k-tri matte papillated octopus gliding right over the undulating sand contour!
        const targetY = localFloorY + 0.14 * (a.procScale || 1);
        p.y += (targetY - p.y) * (1 - Math.exp(-dt * 8));
      } else {
        p.y = a.isBottom
          ? clamp(p.y, localFloorY + 0.32, localFloorY + 0.58)
          : clamp(p.y, localFloorY + (a.sandFeeder?.155:.65 + a.length * 0.18), 2.85);
      }

      // Bound the combined correction from overlapping obstacle boxes.
      p.sub(before).clampLength(0, dt * (speed * 1.45 + .12)).add(before);
      const v = a.vel.length();
      if (v > 0.015) {
        const desiredYaw = Math.atan2(-a.vel.z, a.vel.x);
        const yawStep = angleDiff(a.yaw, desiredYaw);
        const limit = a.isBottom ? .85 : a.length > 1 ? 1.25 : 2.15;
        const rate = clamp(yawStep * 3, -limit, limit);
        a.turnRate += (rate - a.turnRate) * (1 - Math.exp(-dt*6));
        a.yaw += a.turnRate * dt;

        if (a.sp.archetype === "octopus") {
          // Align octopus body naturally to the exact seabed slope normal!
          // (on the ledge the body stays level and the arms take up the slope)
          const slopeN = perched ? new THREE.Vector3(0, 1, 0) : seabedNormalAt(p.x, p.z);
          const upQ = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), slopeN);
          const yawQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), a.yaw);
          a.wrapper.quaternion.slerp(upQ.multiply(yawQ), 1 - Math.exp(-dt * 5));
        } else {
          const pitch = clamp((a.vel.y / v) * 0.28, -0.20, 0.20) - probe*.36;
          // Natural aerodynamic/hydrodynamic body roll banking gently into turns!
          const damp = 1 - Math.exp(-dt * 4.5);
          a.bank += (-a.turnRate * .10 - a.bank) * damp;
          a.pitch += (pitch - a.pitch) * damp;
          a.wrapper.rotation.set(a.bank, a.yaw, a.pitch, "YZX");
        }
      }

      if (a.animate) {
        const floorCtx =
          a.sp.archetype === "octopus"
            ? { pos: p, yaw: a.yaw, scale: a.procScale || 1, groundAt: perched ? (x, z) => this.groundAt(x, z) : seabedHeightAt }
            : null;
        a.animate(this.time + a.phase, dt, false, floorCtx);
        const animal = a.wrapper.children.find(c => c.userData.armSpines);
        if (animal) {
          bed.uOctopus.value.set(p.x, p.z, a.procScale);
          animal.updateWorldMatrix(true, false);
          animal.userData.armSpines.forEach((spine, i) => {
            const point = this.shadowPoint.copy(spine[Math.floor(spine.length*.76)]).applyMatrix4(animal.matrixWorld);
            bed.uArms.value[i].set(point.x, point.z);
          });
        }
      }
    }
  }
}

// The viewer frames animals from further back, so its water is kept clear.
const CLEAR = { absorb: 0, haze: 0.12 };

// Use the same meshes for the specimen viewer, with an independent pause clock.
export function showSpecimen(stage, sp, site) {
  stage.loadSpecies(sp, site);
  const original = stage.activeCreature;
  const reef=loadReefFish(sp.id);
  const cfg=sp.id==="indianLion"?SPECIES_GLB.lionfish:sp.model?{url:"models/species/"+sp.model+".glb",pbr:"velvet"}:SPECIES_GLB[sp.id];
  if(!reef && !cfg) {
    if(sp.archetype==="octopus") enhanceProcedural(original.group, sp, CLEAR);
    return;
  }
  const mixers=[];
  (reef || loadGLB(cfg.url)).then(template=>{
    if(!template || stage.activeCreature!==original)return;
    const clock={value:0};
    const actor={wrapper:new THREE.Group(),length:1.65,speed:.48,phase:0,clock,sp};
    if(reef) mountReefFish(actor,template,(material,options)=>enhanceUnderwaterMaterial(material,{...options,clock,...CLEAR}));
    else DiveScene.prototype.attachGLB.call({mixers},actor,template,cfg);
    stage.specimenMount.remove(original.group);
    stage.specimenMount.add(actor.wrapper);
    stage.activeCreature = {
      group: actor.wrapper,
      animate(t, dt, paused) {
        if (!paused) clock.value += dt * (stage.playTimer > 0 ? 1.65 : 1);
        actor.animate?.(clock.value);
        if(!paused) for(const mixer of mixers)mixer.update(dt);
        actor.wrapper.rotation.y = .04 * Math.sin(clock.value * .52);
        actor.wrapper.position.y = .045 * Math.sin(clock.value * 1.2);
      }
    };
  });
}
