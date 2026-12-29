import { population } from "./populations.js?v=7";
import { hasRaySkin, loadRaySkin } from "./rays.js?v=1";
import { loadReefFish, mountReefFish } from "./reefFish.js?v=17";
// Biota — True 3D Underwater Dive Scene
// 100% real 3D geometry:
// - Real Smithsonian Institution CC0 3D-scanned coral colonies (Porites hawaiiensis, Pocillopora,
//   Acropora staghorn & elkhorn, Diploria brain coral, Corallium sea fan) via GLTFLoader
// - Real Quaternius CC0 rigged & animated 3D marine GLBs via GLTFLoader + SkeletonUtils + AnimationMixer
// - True 3D sculpted sea turtle, octopuses, humuhumu & moray eel from creatures3d.js
// - Physically-inspired Gerstner Snell's Window water surface, RGB seabed caustics & feathered god-rays

import * as THREE from "./three.js";
import { defaultBody, keepApart, measureBody, schoolSlot, steer } from "./swimming.js?v=2";
import { PLACES, makeBlock, joinSeam, dropCliff, riseCliff, makeSponge, makeKelp, kelpLife, makeTuft, plumePicture, weedLife, makePlate, makeFan, makeLamp, sway, livingRock, lavaRock, reefRock, makeBarnacles, makeUrchin } from "./dives.js?v=15";
import { School, Shoals, lighten } from "./schools.js?v=4";
import { rockTops } from "./sandDrifts.js?v=3";
import { SHAPES, coralSkin } from "./corals.js?v=5";
import { feelGround } from "./footing.js?v=1";
import { loadOtter, mountOtter, otterFloor, startOtter, swimOtter } from "./otter.js?v=4";
import { prepareOctopus } from "./octopus.js?v=7";
import { GLTFLoader } from "./GLTFLoader.js?v=16";
import * as SkeletonUtils from "./SkeletonUtils.js";
import { MeshoptDecoder } from "./meshopt_decoder.module.js";
import {
  bedMap, OceanStage,
  buildCreature,
  seabedHeightAt,
  rimAt,
  makeOctopusSkinTextures,
} from "./creatures3d.js?v=60";
import { oceanWater, sandShading } from "./shaders.js?v=30";
import { finRays, glowThrough, wetSkin } from "./photoFish.js?v=14";
import { takeApart } from "./modelFish.js?v=1";
import { SPECIES } from "./data.js?v=19";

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
// Scales from head to tail on the scanned and sculpted fish. Puffers, boxfish and mandarinfish have none.
const SCALE_ROWS = { lionfish: 62, indianLion: 62, threadfin: 34, snapper: 52, barracuda: 74, batfish: 50, emperor: 60, regalAngel: 52, redtooth: 34, clownTrigger: 32 };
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
const UNDERWATER_SAND = { value: new THREE.Color(0xc9bfa2) };

// The scene lights are blue-green. This returns pigments to how they read up close,
// identically for animals, coral and rock. Distance then strips colour in throughWater.
const LIGHT_BALANCE = { value: new THREE.Vector3(1.36, 0.92, 0.80) };
let SAND; // and those of its sea floor
let WATER; // uniforms of the dive's OceanStage

// Studio Underwater Shader Injector:
// 1. Procedural 3D overlapping ctenoid fish scales (or shark dermal denticles) perturbing normal + roughness
// 2. Projected moving organic fluid caustics washing across every coral colony & creature back
// 4. Organic reef biofilm/sediment grime + coral-base sand blending
// 5. The shared water column (oceanWater in shaders.js)
// 6. Optional GPU sinusoidal swimming / octopus breathing deformation
// Scales overlap like roof tiles: each round plate lies over the ones behind it. Its free edge
// stands up, shades the next plate, and every plate is tilted a little differently, so they glint in turn.
const scaleShader = /* glsl */ `
varying vec3 vScale, vScaleTail, vScaleDown;
uniform vec4 uScales;
void layScales(inout vec3 n, inout vec3 color, inout float rough) {
  vec2 q = vScale.xy;
  float grain = max(length(dFdx(q)), length(dFdy(q)));
  float seen = vScale.z * (1.0 - smoothstep(0.2, 0.62, grain));
  if (seen < 0.01) return;
  // Columns stand half a scale apart. The foremost plate that reaches this point is on top.
  float first = ceil((q.x - 0.5) * 2.0), column = first;
  vec2 d = vec2(0.3, 0.0), c = q;
  for (int k = 0; k < 3; k++) {
    float i = first + float(k), off = 0.5 * mod(i, 2.0);
    vec2 at = vec2(0.5 * i, floor(q.y - off + 0.5) + off);
    if (dot(q - at, q - at) < 0.25) { d = q - at; c = at; column = i; break; }
  }
  // Distance behind the free edges of the plates lying over this one.
  float off = 0.5 * mod(column - 1.0, 2.0);
  float gap = min(length(q - vec2(0.5 * column - 0.5, floor(q.y - off + 0.5) + off)), length(q - c + vec2(1.0, 0.0))) - 0.5;
  float shadow = 1.0 - smoothstep(0.0, 0.3, max(gap, 0.0));
  float rim = 1.0 - smoothstep(0.0, 0.2, 0.5 - length(d));
  // Skin and slime bury the plates more in some places than in others.
  vec2 worn = sin(q * vec2(0.83, 0.61) + 1.7 * sin(q.yx * vec2(0.37, 0.49)));
  seen *= 0.68 + 0.32 * worn.x * worn.y;
  vec2 luck = fract(sin(vec2(dot(c, vec2(127.1, 311.7)), dot(c, vec2(269.5, 183.3)))) * 43758.5453);

  vec2 slope = vec2(0.3, -0.35 * d.y) - normalize(d + 1e-4) * rim * rim * 0.95;
  // Fine growth ridges fan out to the edge.
  float fan = atan(d.y, d.x + 0.55);
  slope.y += 0.05 * cos(fan * 46.0) * smoothstep(0.1, 0.4, length(d)) * (1.0 - smoothstep(0.03, 0.11, grain));
  slope += (luck - 0.5) * 0.24 * uScales.y;

  vec3 tail = normalize(vScaleTail - n * dot(vScaleTail, n) + 1e-5), side = cross(n, tail);
  if (dot(side, vScaleDown) < 0.0) side = -side;
  n = normalize(n - (tail * slope.x + side * slope.y) * uScales.x * seen);
  color *= 1.0 + seen * ((luck.x - 0.5) * 0.09 - 0.42 * shadow * uScales.x + 0.05 * rim);
  rough = mix(rough, clamp(rough - 0.06 * uScales.y + 0.1 * shadow, 0.16, 1.0), seen);
}
`;

function enhanceUnderwaterMaterial(mat, opts = {}) {
  const {
    key = "base",
    scaleStrength = 0.0,
    scaleFreq = 26.0,
    isDenticle = false,
    causticStrength = 0.42,
    grimeStrength = 0.16,
    settle = null, // for reef pieces: how high sand climbs them, as { sand, height, onRock }
    swim = null,
    absorb = null, // the specimen viewer overrides the water with its own
    haze = null,
    scales = null, // overlapping scales: { depth, glint }, laid by an aScale attribute or, given { across, thick }, along the model's own axes
    patch = null, // extra shader work that runs before the water is applied
  } = opts;

  // Spectral fog is applied in linear light before the display transform.
  mat.fog = false;
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uBioTime = opts.clock || SWIM_TIME;
    shader.uniforms.uBioSand = UNDERWATER_SAND;
    Object.assign(shader.uniforms, WATER, { uBalance: LIGHT_BALANCE });
    if (absorb !== null) shader.uniforms.uWaterAbsorb = { value: absorb };
    if (haze !== null) shader.uniforms.uWaterHaze = { value: haze };
    shader.uniforms.uScaleStrength = { value: scaleStrength };
    shader.uniforms.uScaleFreq = { value: scaleFreq };
    shader.uniforms.uIsDenticle = { value: isDenticle === "octopus" ? 2.0 : isDenticle ? 1.0 : 0.0 };
    shader.uniforms.uCausticStrength = { value: causticStrength };
    shader.uniforms.uGrimeStrength = { value: grimeStrength };
    if (settle) Object.assign(shader.uniforms, SAND, { uSettle: { value: settle.height }, uOnRock: { value: settle.onRock ? 1 : 0 } });

    if (scales) {
      shader.uniforms.uScales = { value: new THREE.Vector4(scales.depth, scales.glint ?? 1, scales.across || 0, scales.thick || 1) };
      shader.uniforms.uScaleSpan = { value: new THREE.Vector2(scales.from || 0, scales.span || 1) };
    }

    let vertHeader = `
      ${scales ? `${scales.across ? "" : "attribute vec3 aScale;"}
      uniform vec4 uScales;
      uniform vec2 uScaleSpan;
      varying vec3 vScale, vScaleTail, vScaleDown;` : ""}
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
        #ifdef USE_INSTANCING
          attribute float aSwimPhase;
          #define uSwimPhase aSwimPhase
        #else
          uniform float uSwimPhase;
        #endif
        uniform float uFinWave, uWave, uSwimFreq, uSwimAmp, uMaxX, uSpanX, uHalfY, uSwimMode;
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
      vec3 bioNormal = objectNormal;
      #ifdef USE_INSTANCING
        bioNormal = mat3(instanceMatrix) * bioNormal;
      #endif
      vBioWorldNormal = normalize(mat3(modelMatrix) * bioNormal);
      vBioLocalPos = position;
      ${scales ? `
      ${scales.across ? `// Skip the thin fins, and thin out over the face.
      float back = (uScaleSpan.x - position.x) / uScaleSpan.y;
      vScale = vec3(vec2(-position.x, -position.y) * uScales.z, smoothstep(0.5, 1.4, abs(position.z) / uScales.w) * mix(0.25, 1.0, smoothstep(0.2, 0.32, back)));` : "vScale = aScale;"}
      vScaleTail = vec3(-1.0, 0.0, 0.0);
      vScaleDown = vec3(0.0, -1.0, 0.0);
      #ifdef USE_INSTANCING
        vScaleTail = mat3(instanceMatrix) * vScaleTail;
        vScaleDown = mat3(instanceMatrix) * vScaleDown;
      #endif
      vScaleTail = normalMatrix * vScaleTail;
      vScaleDown = normalMatrix * vScaleDown;` : ""}
      ${swim && !swim.isRay && !swim.isOcto ? "vBioBodyMask = smoothstep(0.18, 0.34, clamp((uMaxX - position.x) / uSpanX, 0.0, 1.0));" : "vBioBodyMask = 1.0;"}`
    );

    const fragHeader = `
      uniform float uBioTime, uScaleStrength, uScaleFreq, uIsDenticle, uCausticStrength, uGrimeStrength;
      uniform vec3 uBalance, uBioSand;
      ${oceanWater}
      varying vec3 vBioWorldPos;
      varying vec3 vBioWorldNormal;
      varying vec3 vBioLocalPos;
      varying float vBioBodyMask;
      ${scales ? scaleShader : ""}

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
      ${settle ? `uniform float uSettle, uOnRock;\n${sandShading}` : ""}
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
      if (uScaleStrength > 0.001) {
        vec3 sc = bioScaleNormal(vBioLocalPos, uScaleFreq, uIsDenticle);
        float resolved = 1.0 - smoothstep(.28, .85, length(fwidth(vBioLocalPos.xy) * uScaleFreq));
        normal = normalize(normal + resolved * vec3(sc.x, sc.y, 0.0) * (uScaleStrength * vBioBodyMask));
      }
      ${scales ? "layScales(normal, diffuseColor.rgb, roughnessFactor);" : ""}`
    );

    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <tonemapping_fragment>",
      `
      vec3 bioN = normalize(vBioWorldNormal);
      float bioDist = length(vBioWorldPos - cameraPosition);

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

      // 3. Projected sunlit fluid caustics washing over upward-facing coral ridges & fish backs!
      if (uCausticStrength > 0.001) {
        float upMask = smoothstep(-0.08, 0.72, bioN.y);
        float distFade = exp(-bioDist * 0.068);
        vec2 cUv = vBioWorldPos.xz * 0.16 + vec2(uBioTime * 0.012, -uBioTime * 0.009);
        float cVal = bioFluidCaustic(cUv, uBioTime * 0.45);
        gl_FragColor.rgb += vec3(0.58, 0.96, 1.0) * cVal * upMask * distFade * uCausticStrength * uSunlit;
      }

      gl_FragColor.rgb += diffuseColor.rgb * lampOn(vBioWorldPos, bioN);
      gl_FragColor.rgb *= uBalance;
      ${settle ? `
      // Sand laps up the foot of rock and coral in an uneven line, and lies on low ledges.
      vec4 bed = groundAt(vBioWorldPos.xz);
      float above = vBioWorldPos.y - bed.r;
      vec3 face = inverseTransformDirection(normalize(vNormal), viewMatrix); // true for stretched rocks too
      // Light comes down through the water, so it thins round the sides of a rock and toward its foot.
      float skylit = mix(0.24, 1.12, smoothstep(-0.75, 0.85, face.y)) * mix(0.48, 1.0, max(smoothstep(-0.05, 0.75, above), smoothstep(0.6, 1.0, face.y)));
      gl_FragColor.rgb *= mix(1.0, skylit, uReefShade);
      float grain = bioNoise3(vBioWorldPos * 6.0) * 0.6 + bioNoise3(vBioWorldPos * 21.0) * 0.4;
      // Living coral stops short of the rock. Its foot is bare and overgrown.
      float foot = uOnRock * (1.0 - smoothstep(0.02, 0.07 + 0.22 * grain, vBioWorldPos.y - bed.g));
      float light = dot(gl_FragColor.rgb, vec3(0.3, 0.5, 0.2));
      gl_FragColor.rgb = mix(gl_FragColor.rgb, light * vec3(0.42, 0.40, 0.30), foot * 0.85);
      float sandy = 1.0 - smoothstep(-0.01, (0.02 + 0.26 * grain * grain) * uSettle, above);
      float ledge = smoothstep(0.80, 0.98, face.y) * smoothstep(0.46, 0.72, bioNoise3(vBioWorldPos * 2.3) * 0.6 + grain * 0.4);
      sandy = max(sandy, ledge * (1.0 - smoothstep(0.1, 1.1, above)) * 0.5 * uSettle);
      // Break the edge into grains.
      float fine = bioNoise3(vBioWorldPos * 85.0) * 0.6 + bioNoise3(vBioWorldPos * 190.0) * 0.4;
      sandy = clamp(sandy + (fine - 0.5) * 1.3 * (1.0 - abs(2.0 * sandy - 1.0)), 0.0, 1.0);
      // Unroll the sand down the slope so steep faces don't smear it.
      float lean = length(face.xz);
      vec2 lie = vBioWorldPos.xz - face.xz / max(lean, 0.05) * smoothstep(0.45, 0.8, lean) * min(above, 0.35);
      if (sandy > 0.004) gl_FragColor.rgb = mix(gl_FragColor.rgb, sandLit(lie, normalize(vec3(0.0, 1.0, 0.0) + face * 0.5), uBioTime), sandy);
      ` : ""}
      gl_FragColor.rgb = throughWater(gl_FragColor.rgb, vBioWorldPos);

      #include <tonemapping_fragment>`
    );
  };
  mat.customProgramCacheKey = () =>
    `biota-uw5-${key}-${scales ? (scales.across ? "plated" : "scaled") : ""}-${mat.alphaToCoverage && !mat.alphaTest ? "veil" : ""}-${swim ? (swim.isOcto ? "octo" : swim.isRay ? "ray" : "fish") : "static"}`;
}

// Skin, eyes and fins of a ready-made fish, finished like the ones made from photographs.
function dressModelFish(mesh, actor, swimParams, rows, cfg) {
  const { skin, eyes, fins, tail, shade } = takeApart(mesh.geometry, mesh.material.map.image), map = mesh.material.map, id = actor.sp.id;
  const swim = swimParams && { ...swimParams, maxX: 1, spanX: 2, amp: 0.164 }, clock = actor.clock, row = (swimParams?.freq || 3) * 1.35;
  const wet = new THREE.MeshPhysicalMaterial({ map, roughness: 0.56, envMapIntensity: 0.8, clearcoat: 0.42, clearcoatRoughness: 0.28 });
  if (cfg.tint) wet.color.setHex(cfg.tint);
  const shades = [new THREE.Vector4(...(shade || [0, 0, 0, 0])), new THREE.Vector4()];
  enhanceUnderwaterMaterial(wet, {
    clock, key: "model-skin", swim, causticStrength: 0.24, grimeStrength: 0, scaleStrength: rows ? 0 : id === "puffer" ? 0.047 : 0.09, scaleFreq: 20,
    scales: rows && { depth: 0.42, across: rows / 2, thick: 0.028, from: 1, span: 2 }, patch: (shader) => wetSkin(shader, shades),
  });
  const lens = new THREE.MeshPhysicalMaterial({ map, roughness: 0.3, envMapIntensity: 0.8, clearcoat: 1, clearcoatRoughness: 0.05 });
  enhanceUnderwaterMaterial(lens, { clock, key: "model-eye", swim, causticStrength: 0, grimeStrength: 0 });
  const web = new THREE.MeshStandardMaterial({ map, transparent: true, forceSinglePass: true, roughness: 0.42, envMapIntensity: 0.6, side: THREE.DoubleSide });
  enhanceUnderwaterMaterial(web, {
    clock, key: "model-fin", swim: swim && { ...swim, finWave: 0.01 }, causticStrength: 0.12, grimeStrength: 0,
    patch(shader) {
      finRays(shader, 0.4, 2);
      glowThrough(shader, tail);
      // Side fins beat about their hinges, the skin between the rays trailing behind.
      shader.uniforms.uRow = { value: row };
      shader.vertexShader = "attribute float aSwing;\nuniform float uRow;\n" + shader.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
        transformed.z += aSwing * (0.05 + 0.055 * sin(uBioTime * uRow - 1.3 * abs(aSwing) + sign(aSwing) * 0.35));`);
    },
  });
  mesh.geometry = skin;
  mesh.material = wet;
  const eye = new THREE.Mesh(eyes, lens);
  eye.userData.noSunShadow = true;
  mesh.add(eye, new THREE.Mesh(fins, web));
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
      key: `proc-${sp.archetype}`,
      isDenticle: isOcto && mat.bumpMap ? "octopus" : false,
      scaleStrength: sp.archetype === "reefFish" && mat.bumpMap ? 0.20 : 0,
      scaleFreq: 32,
      grimeStrength: 0,
      causticStrength: isOcto ? 0.28 : 0.34,
      swim: child.userData.swim,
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

// Growth forms, mound height, sand channel half-width, exposed side, rock tint, rubble.
// How living colonies of each kind are coloured where the water is clear enough to show it.
const LIVING = [[0xe0b45c, 0xb8a05a, 0xa98c6e], [0xe88f86, 0xd77fa0, 0xe2b06a], [0xc79a5a, 0x8f86c9, 0x7fa39a, 0xd9b07a], null, [0xc2ab5a, 0x9c9a58, 0xb48a55]];
const FANS = [0x7c4668, 0x93607c, 0xc8503f, 0xd98a3c, 0xb8445c]; // the first two are the Caribbean's
const coarse = new WeakMap();
function coarseCoral(geometry) {
  if (!coarse.has(geometry)) coarse.set(geometry, lighten(geometry, 20) || geometry);
  return coarse.get(geometry);
}
const coralsAt = ({ base, canopy }) => [...new Set([...base, ...canopy])];

const grown = new Map();
function gardenShape(kind, seed, fine) {
  const key = kind + seed + fine;
  if (!grown.has(key)) grown.set(key, SHAPES[kind](seed * 3.7 + 1.3 + (kind === "brain" ? 5 : 0), fine));
  return grown.get(key);
}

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

// How much to resize a model so its real measurement is right: wingspan for rays, arm span for
// octopuses, nose to tail for the rest.
function lifeSize(model, { sp, length }) {
  const size = new THREE.Box3().setFromObject(model, true).getSize(new THREE.Vector3());
  const span = sp.archetype === "ray" ? size.z : sp.archetype === "octopus" ? Math.max(size.x, size.z) : size.x;
  return span > 0.01 ? clamp(length / span, 0.4, 2.5) : 1;
}

// Small fish are drawn a species at a time, by schools.js.
// Animals that mill in a ring: centre x and z, radius, and the heights the ring spans.
const ORBITS = {
  "sipadan": { barracuda: [3.9, -4.6, 1.9, -1.2, 3.2], giantTrevally: [5.2, 2.4, 2, -.4, 2.4] },
  "palau-blue-corner": { giantTrevally: [4.8, -2.8, 2.3, -.3, 2.2] },
  "galapagos-darwin": { hammerhead: [6.2, -5, 3.6, -1.6, 4] },
};
const drawnTogether = (sp, count) =>
  sp.archetype !== "otter" && !BOTTOM_DWELLERS.has(sp.id) &&
  (count > 1 || (sp.sizeMeters < 0.9 && !["octopus", "turtle", "ray"].includes(sp.archetype)));

const modelConfig = (sp) => sp.id === "indianLion" ? SPECIES_GLB.lionfish
  : sp.model ? { url: "models/species/" + sp.model + ".glb", pbr: "velvet" } : SPECIES_GLB[sp.id];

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

const corals = new Map();
function loadCoral({ url }) {
  if (!corals.has(url)) corals.set(url, fetchCoral(url));
  return corals.get(url);
}

async function fetchCoral(url) {
  const lod = fetch(url + ".lod");
  lod.catch(() => {});
  const gltf = await loadGLB(url);
  if (!gltf) return null;
  try {
    const response = await lod;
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

function makeCoralInstance(gltf, targetSize, tintHex, rotX = 0) {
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
        grimeStrength: 0.52,
        settle: { height: 0.8, onRock: true },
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
    WATER = this.env.water;
    const { uTime, ...sand } = this.env.seabedMat.uniforms;
    SAND = sand;
    this.scene = this.env.scene;
    this.camera = new THREE.PerspectiveCamera(56, 1, 0.05, 80);

    this.actors = [];
    this.mixers = [];
    this.obstacles = [];
    this.modest = matchMedia("(pointer: coarse)").matches; // phones get the coarser corals
    this.decor = new THREE.Group();
    this.scene.add(this.decor);
    this.actorRoot = new THREE.Group();
    this.schoolCache = new Map();
    this.schools = []; // [school, its fish] in this dive
    this.scene.add(this.actorRoot);
    // What casts sun shadows. Raise reefVersion whenever the reef changes.
    this.env.casters = { reef: this.decor, animals: this.actorRoot, reefVersion: 0 };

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

  // Fetch and build what a dive needs while its page is being read, so diving in is quick.
  prepare(site, renderer) {
    if (this.prepared !== site.id) {
      this.prepared = site.id;
      bedMap("dark_rock_diff", true);
      bedMap("dark_rock_nor_gl");
      for (const form of coralsAt(PLACES[site.id])) loadCoral(CORAL_SCANS[form]);
      for (const { sp, count } of population(site, SPECIES)) {
        const config = modelConfig(sp);
        const model = loadReefFish(sp.id) || (config ? loadGLB(config.url) : hasRaySkin(sp.id) ? loadRaySkin(sp.id).then(() => null) : Promise.resolve(null));
        if (drawnTogether(sp, count)) model.then((m) => this.schoolOf(sp, m));
        if (sp.archetype === "octopus") prepareOctopus();
        if (sp.archetype === "otter") loadOtter(loadGLB);
      }
    }
    return this.env.warm(renderer, this.camera);
  }

  load(site) {
    const token = ++this.loadToken;
    this.clear();
    this.site = site;

    const theme =
      site.id === "kona-manta" ? "night" : site.id === "monterey-bay" ? "kelp" : "tropical";
    this.env.setAtmosphere(theme);
    const place = this.place = PLACES[site.id];
    this.env.setPlace(place);
    this.env.water.uLamp.value.set(0, -50, 0, 0);
    this.env.water.uWaterAbsorb.value = place.absorb || 0.72;
    if (place.water) {
      const [sky, water, sand] = place.water;
      this.env.domeMat.uniforms.uTopColor.value.setHex(sky);
      this.env.waterSurfMat.uniforms.uTopColor.value.setHex(sky);
      this.env.domeMat.uniforms.uMidColor.value.setHex(water);
      this.scene.fog.color.setHex(water);
      this.env.seabedMat.uniforms.uSandColor.value.setHex(sand);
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
    const reefReady = this.buildReal3DReef(site, theme, token).then(() => { this.env.casters.reefVersion++; });

    const plans = population(site, SPECIES);
    const readyPromises = [reefReady];
    for (const plan of plans) {
      readyPromises.push(this.spawnSpecies(plan.sp, plan.count, token));
    }
    return Promise.all(readyPromises).then((done) => {
      if (token !== this.loadToken) return done;
      const usual = new Map(plans.map(({ sp, count }) => [sp.id, count]));
      const kinds = this.schools.filter(([, fish]) => !fish[0].sandFeeder && !fish[0].nearReef && fish[0].sp.sizeMeters > .1 && fish[0].sp.archetype !== "turtle" && fish[0].sp.sizeMeters < 1.5)
        .map(([school, fish]) => [school, usual.get(fish[0].sp.id)]).sort((p, q) => q[1] - p[1]).slice(0, 7);
      this.shoals = new Shoals(kinds, { ...place, surface: this.env.surfaceY }, rand);
      this.shoals.update(this.time);
      this.actorRoot.add(this.shoals.group);
      this.settleOctopus();
      return done;
    });
  }

  clear() {
    this.otterFloor = this.rocks = null;
    for (const a of this.actors) {
      this.actorRoot.remove(a.wrapper);
      if (a.dive?.bubbles) this.actorRoot.remove(a.dive.bubbles.mesh);
    }
    for (const [school] of this.schools) this.actorRoot.remove(school.group);
    this.schools = [];
    if (this.shoals) this.actorRoot.remove(this.shoals.group);
    this.shoals = null;
    this.actors = [];
    this.mixers = [];
    this.obstacles = [];
    this.hitTargets = [];
    this.hovered = null;
    while (this.decor.children.length) this.decor.remove(this.decor.children[0]);
    this.env.casters.reefVersion++;
    this.env.clearSand();
  }

  // Real 3D Smithsonian Coral Reef + Sculpted Volcanic Outcrops!
  async buildReal3DReef(site, theme, token) {
    const bed = this.env.bedContext;
    bed.clearRect(0, 0, 512, 512);
    this.env.seabedMat.uniforms.uContact.value.needsUpdate = true;
    const place = PLACES[site.id], { relief, width, stone, gravel, edge, rise } = place, forms = coralsAt(place);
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
    const coat = place.crust && { lava: ["lava-rock", lavaRock], reef: ["limestone", reefRock] }[place.coat] || place.crust && ["living-rock", livingRock];
    rockMat.map=bedMap("dark_rock_diff",true);
    rockMat.normalMap=bedMap("dark_rock_nor_gl");
    rockMat.normalScale.setScalar(.9);
    rockMat.color.setHex(stone).lerp(new THREE.Color(0xc6cdc8),.5).multiplyScalar(3.1);
    rockMat.vertexColors=true;
    enhanceUnderwaterMaterial(rockMat,{key:coat?coat[0]:"reef-rock",patch:coat&&coat[1],grimeStrength:place.crust?0:.67,causticStrength:.38,settle:{height:1}});
    const stoneMat=rockMat.clone();
    enhanceUnderwaterMaterial(stoneMat,{key:coat?coat[0]:"reef-rock",patch:coat&&coat[1],grimeStrength:place.crust?0:.67,causticStrength:.38,settle:{height:.35}});
    const makeBasaltBase = (rad,seed) => {
      if (!place.rounded) return makeBlock(rad, seed, place.crust);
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
      joinSeam(g, slices);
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
      if ((edge && x > edge.x - 2.5) || (rise && x < rise.x + 1)) continue;
      const rad=rand(1.8,3.4);
      const rock=new THREE.Mesh(makeBasaltBase(rad,i+.3),rockMat);
      rock.position.set(x,seabedHeightAt(x,z)-.25,z);
      rock.scale.y=relief*rand(.55,2.25);
      rock.rotation.y=angle;
      this.decor.add(rock);
      shadeRock(x,z,rad);
    }
    const stones=new THREE.InstancedMesh(makeBasaltBase(place.rounded ? 1 : 0.6,3),stoneMat,edge?330:180);
    const pose=new THREE.Object3D();
    for(let i=0;i<stones.count;i++){
      const lip=i>=180, z=rand(-10,8),x=lip?rimAt(z)+rand(-.75,.3):Math.sin(z*.24)*1.15+(i%2?1:-1)*rand(width*.53,width*1.36);
      const r=lip?rand(.05,.4)**1.4:(.035+Math.pow(Math.random(),3)*Math.max(gravel,.05)*1.6)/(place.rounded?1:.6);
      pose.position.set(x,seabedHeightAt(x,z)-r*.09,z);
      pose.rotation.set(rand(-.15,.15),rand(0,6),0);
      pose.scale.set(r,r*rand(.5,1.4),r*rand(.5,1.4));
      pose.updateMatrix();stones.setMatrixAt(i,pose.matrix);
      shadeRock(x,z,r);
    }
    this.decor.add(stones);

    // The faces of the reef: a cliff below the rim, a wall above the ledge.
    const cliffMat = rockMat.clone();
    cliffMat.color.multiplyScalar(1.7); // faces that see little sun still catch light from the water
    cliffMat.side = THREE.DoubleSide;
    enhanceUnderwaterMaterial(cliffMat, { key: place.coat ? coat[0] : "reef-rock", patch: place.coat && coat[1], grimeStrength: place.coat ? 0 : .67, causticStrength: .38, settle: { height: .25 } });
    const cliffs = [];
    if (edge?.run < 3) cliffs.push(dropCliff(edge));
    if (rise) cliffs.push(riseCliff(rise));
    for (const g of cliffs) this.decor.add(new THREE.Mesh(g, cliffMat));
    if (rise) for (let z = -12; z < 10; z += 4) {
      const box = new THREE.Box3(new THREE.Vector3(rise.x - 4, -6, z), new THREE.Vector3(rise.x + 1.5, 12, z + 4));
      this.obstacles.push({ box, center: box.getCenter(new THREE.Vector3()), x: rise.x, y: 0, z: z + 2, r: 2 });
    }
    // Open blocks lying on the shelf, largest towards the sides.
    const layBlock = (x, z, rad, tall) => {
      const block = new THREE.Mesh(makeBasaltBase(rad, x * 3.1 + z), rockMat);
      block.position.set(x, seabedHeightAt(x, z) - rad * .1, z);
      block.rotation.set(rand(-.16, .16), rand(0, 6), rand(-.16, .16));
      block.scale.y = tall;
      this.decor.add(block);
      shadeRock(x, z, rad);
      if (rad < .45) return;
      block.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(block).expandByScalar(-.12 * rad), center = box.getCenter(new THREE.Vector3());
      this.obstacles.push({ box, center, x: center.x, y: center.y, z: center.z, r: rad });
    };
    for (let i = 0; i < (place.boulders || 0); i++) {
      const z = rand(-9, 2.5), side = i % 2 ? 1 : -1, x = Math.sin(z * .24) * 1.15 + side * rand(width * .75, width * 1.6);
      if (!edge || x < edge.x - .6) layBlock(x, z, rand(.3, .85), relief * rand(.9, 1.7));
    }

    if (this.perch) this.buildPerch(makeBasaltBase, rockMat, shadeRock);

    // Colonies of one kind differ. Where `tint` is set, they also keep more of their living colour.
    const coralTint = (form) => {
      const pale = new THREE.Color(0xb3ad98), own = new THREE.Color(CORAL_SCANS[form].tint);
      if (place.tint) {
        const kinds = form === 5 ? (place.purple ? FANS.slice(0, 2) : FANS.slice(2)) : LIVING[form];
        if (kinds) return new THREE.Color(kinds[Math.floor(rand(0, kinds.length))]).lerp(pale, rand(.55, 1.05) * (1 - place.tint)).getHex();
      }
      return own.lerp(pale, rand(.3, .7)).getHex();
    };
    // Small colonies are many, so each kind is drawn in one go.
    const crowd = new Map();
    const plant = new THREE.Object3D();
    const attach = (form, size, spot, out, up = .5) => {
      if (form !== 5 && !validCorals.has(form)) return;
      // Reach out from the face for open water.
      const aim = out.clone().multiplyScalar(1 - up).add(new THREE.Vector3(0, up, 0)).normalize();
      plant.position.copy(spot).addScaledVector(aim, -size * (form === 0 ? .3 : form === 5 ? .03 : .12));
      plant.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), aim);
      plant.rotateY(form === 5 ? rand(-.6, .6) : rand(0, 6)); // fans face the current that runs along the reef
      plant.scale.setScalar(size);
      plant.updateMatrix();
      // Those the diver never gets close to can be coarser.
      const kind = form !== 5 && (Math.abs(spot.z) > 6.5 || spot.y < -4.5 || spot.y > 1.4 || spot.x > 8) ? form + 10 : form;
      if (!crowd.has(kind)) crowd.set(kind, []);
      crowd.get(kind).push([plant.matrix.clone(), new THREE.Color(coralTint(form))]);
    };
    const drawCrowd = () => {
      for (const [kind, all] of crowd) {
        const form = kind % 10;
        if (form === 5) {
          const [shape, mat] = makeFan();
          enhanceUnderwaterMaterial(mat, { key: "fan", causticStrength: .25, grimeStrength: .25, patch: sway(1.1, .07) });
          const mesh = new THREE.InstancedMesh(shape, mat, all.length);
          mesh.userData.soft = true;
          all.forEach(([m, tint], i) => { mesh.setMatrixAt(i, m); mesh.setColorAt(i, tint.multiplyScalar(1.5)); });
          this.decor.add(mesh);
          continue;
        }
        const { gltf, cfg } = validCorals.get(form), one = makeCoralInstance(gltf, 1, 0xffffff, cfg.rotX || 0);
        one.updateMatrixWorld(true);
        one.children[0].levels[1].object.traverse((o) => {
          if (!o.isMesh) return;
          const mesh = new THREE.InstancedMesh(kind > 9 ? coarseCoral(o.geometry) : o.geometry, o.material, all.length);
          all.forEach(([m, tint], i) => {
            mesh.setMatrixAt(i, m.clone().multiply(o.matrixWorld));
            mesh.setColorAt(i, tint);
          });
          mesh.computeBoundingSphere();
          this.decor.add(mesh);
        });
      }
    };
    // Plate coral: a wide flat colony on a short stalk.
    const placeTable = (x, z, size) => {
      const mat = new THREE.MeshStandardMaterial({ color: new THREE.Color(coralTint(2)).multiplyScalar(.8), roughness: .9, vertexColors: true, side: THREE.DoubleSide });
      enhanceUnderwaterMaterial(mat, { key: "sponge", causticStrength: .4, grimeStrength: .5 });
      const plate = new THREE.Mesh(makePlate(rand(.2, .42), x + z), mat);
      plate.scale.setScalar(size);
      plate.position.set(x, seabedHeightAt(x, z) - .04, z);
      plate.rotation.set(rand(-.12, .12), rand(0, 6), rand(-.12, .12));
      this.decor.add(plate);
      shadeRock(x, z, size * .5);
    };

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

      const coral = makeCoralInstance(gltf, targetSize, coralTint(scanIdx), cfg.rotX || 0);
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
      const { base, canopy } = place;
      // The octopus keeps its ledge to itself: coral starts further out.
      const byDen = (x, z, room) => this.perch && Math.hypot(x - this.perch.x, z - this.perch.z) < this.perch.r * .7 + room;
      const pickBase = (k) => base[k % base.length];
      const pickCanopy = (k) => canopy[k % canopy.length];
      // Build a multi-layered terraced reef mound (massive fused base + branching canopy on top + side sea fan)
      const buildReefMound = (cx, cz, scale, k, faceDirX) => {
        if (Math.hypot(cx, cz - 4.4) < 2.2) return;
        while (byDen(cx, cz, scale * relief * 1.2)) cx -= faceDirX * .2;
        if (edge && cx > rimAt(cz) - .3) return;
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
        const canopyCount = scale > 1.05 ? 4 : 3;
        for (let c = 0; c < canopyCount; c++) {
          const ca = (c / canopyCount) * Math.PI * 2 + rand(-0.4, 0.4);
          const cr = baseSize * rand(0.10, 0.28);
          const tx = cx + Math.cos(ca) * cr;
          const tz = cz + Math.sin(ca) * cr;
          // Cauliflower coral grows in heads of about half a metre. Elkhorn and staghorn spread wider.
          const kind = pickCanopy(k + c);
          const canopySize = kind === 1 ? rand(0.32, 0.6) : scale * rand(0.85, 1.38);
          // Elevated onto the upper shelf of the boulder mound so corals form true 3D terraced tiers!
          placeCoral(tx, moundH * rand(0.59, 0.79), tz, canopySize, kind, 0.14, false);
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
        if (i % 2 === 0 && !rise) {
          buildReefMound(lx1 - rand(2.1, 3.1), z - 0.6, 1.32, mIdx++, 1);
        }

        // Right ridge wall (inner tier + higher outer terrace behind it)
        const rx1 = channelCenterX + channelHalfW;
        if (edge) {
          // Lower heads along the lip leave the view into open water clear.
          buildReefMound(Math.min(rx1, rimAt(z) - .75), z + rand(-0.4, 0.4), i % 3 === 1 ? .3 : rand(.48, .68), mIdx++, -1);
          continue;
        }
        buildReefMound(rx1, z + rand(-0.4, 0.4), i < 2 ? 0.92 : 1.12, mIdx++, -1);
        if (i % 2 === 1) {
          buildReefMound(rx1 + rand(2.1, 3.1), z - 0.6, 1.32, mIdx++, -1);
        }
      }

      // B. Sweeping Back-Reef Slope & Terraced Amphitheater behind the channel (z = -9.5 .. -11.5)
      for (let i = -3; i <= 3; i++) {
        const bx = i * 2.4 + rand(-0.4, 0.4);
        if ((edge && bx > edge.x - 1.6) || (rise && bx < rise.x + 1)) continue;
        const bz = -9.8 - Math.abs(i) * 0.45 + rand(-0.4, 0.4);
        buildReefMound(bx, bz, 1.28, mIdx++, i > 0 ? -1 : 1);
      }

      // C. Behind-the-diver reef rim so turning 360° reveals continuous living reef all around
      for (let i = -2; i <= 2; i++) {
        const bx = i * 2.8 + rand(-0.4, 0.4);
        if ((edge && bx > edge.x - 1.6) || (rise && bx < rise.x + 1)) continue;
        const bz = 8.4 + Math.abs(i) * 0.45 + rand(-0.4, 0.4);
        buildReefMound(bx, bz, 1.15, mIdx++, i > 0 ? -1 : 1);
      }

      // Low growth between the heads, plates and barrels standing clear, fans and coral on the faces.
      const beside = (near, far) => {
        for (let tries = 0; tries < 20; tries++) {
          const z = rand(-8.5, 3.2), x = Math.sin(z * .24) * 1.15 + (Math.random() < .5 ? -1 : 1) * rand(near, far);
          if ((edge && x > rimAt(z) - .35) || (rise && x < rise.x + 1.4) || Math.hypot(x, z - 4.4) < 1.8 || byDen(x, z, .4)) continue;
          return [x, z];
        }
        return [-width - .4, -4];
      };
      for (let i = 0; i < (place.carpet || 0); i++) {
        const [x, z] = beside(width * .45, width * 1.5);
        attach(i % 3 ? pickCanopy(i) : base[0], rand(.3, .62), new THREE.Vector3(x, seabedHeightAt(x, z), z), new THREE.Vector3(rand(-1, 1), 0, rand(-1, 1)), .82);
      }
      for (let i = 0; i < (place.tables || 0); i++) {
        const [x, z] = beside(width * .7, width * 1.7);
        placeTable(x, z, rand(.75, 1.5));
      }
      const spongeMat = (tint) => {
        const m = new THREE.MeshStandardMaterial({ color: tint, roughness: .95, vertexColors: true, side: THREE.DoubleSide });
        enhanceUnderwaterMaterial(m, { key: "sponge", causticStrength: .3, grimeStrength: .45 });
        return m;
      };
      for (let i = 0; i < (place.barrels || 0); i++) {
        const [x, z] = beside(width * .75, width * 1.3), tall = rand(.45, 1.05);
        const barrel = new THREE.Mesh(makeSponge("barrel", tall, i * 2.3), spongeMat([0x9a6248, 0x8a5a55, 0xa3795a][i % 3]));
        barrel.position.set(x, seabedHeightAt(x, z) - .05, z);
        barrel.rotation.set(rand(-.12, .12), rand(0, 6), rand(-.12, .12));
        this.decor.add(barrel);
        shadeRock(x, z, tall * .45);
      }
      for (let i = 0; i < (place.tubes || 0); i++) {
        const [x, z] = beside(width * .6, width * 1.1), mat = spongeMat([0xc9a53a, 0x9a6fa8, 0xb8743e][i % 3]), n = 3 + i % 4;
        for (let k = 0; k < n; k++) {
          const tall = rand(.25, .62), tube = new THREE.Mesh(makeSponge("tube", tall, i + k * 1.9), mat), a = k * 2.4;
          tube.position.set(x + Math.cos(a) * .1 * Math.sqrt(k), seabedHeightAt(x, z) - .04, z + Math.sin(a) * .1 * Math.sqrt(k));
          tube.rotation.set(Math.sin(a) * .22, a, Math.cos(a) * -.22);
          this.decor.add(tube);
        }
      }
      for (let i = 0; i < (place.fans || 0); i++) {
        const [x, z] = beside(width * .85, width * 1.35), size = rand(.5, 1.05);
        attach(5, size, new THREE.Vector3(x, seabedHeightAt(x, z) + rand(0, .3), z), new THREE.Vector3(x > 0 ? -1 : 1, 0, .2).normalize(), .86);
      }
      cliffs.forEach((g, c) => {
        const drop = c === 0 && edge?.run < 3, grow = drop ? 130 : 130;
        for (let i = 0; i < grow; i++) {
          const [spot, out] = g.userData.spot(rand(-10, 7), drop ? rand(0, 1) ** 1.6 * .8 : rand(.2, .96));
          const form = place.face ? place.face[i % place.face.length] : place.fans && i % 4 === 0 ? 5 : i % 6 === 1 ? pickBase(i) : pickCanopy(i);
          attach(form, form === 1 || form === 4 ? rand(.25, .5) : rand(.3, 1) ** 1.5 * 1.2, spot, out, form === 0 ? .25 : .45);
        }
      });

      if (edge?.run > 3) for (let i = 0; i < 90; i++) {
        // Heads thin out down the slope.
        const z = rand(-10, 7), x = rimAt(z) + rand(0, 1) ** 1.5 * edge.run * .8 - .4;
        attach(i % 5 === 0 && place.fans ? 5 : i % 3 ? pickCanopy(i) : base[0], rand(.3, 1), new THREE.Vector3(x, seabedHeightAt(x, z), z), new THREE.Vector3(.6, 0, rand(-.4, .4)), .75);
      }
      drawCrowd();

      // D. Low seagrass / reef macroalgae tufts tucked along the sandy channel edges (near the reef bases!)
      const turfMat = new THREE.MeshStandardMaterial({
        color: 0x355c3c,
        roughness: 0.9,
        side: THREE.DoubleSide,
      });
      enhanceUnderwaterMaterial(turfMat, {
        key: "algae-turf",
        causticStrength: 0.32,
        grimeStrength: 0.35,
      });
      for (let t = 0; t < (place.rounded ? 42 : 0); t++) {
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
        tuft.userData.onSand = true;
        this.decor.add(tuft);
      }
    } else {
      // Blocks leave a winding way through and crowd together on either side of it.
      for (let i = 0; i < place.blocks; i++) {
        const z = rand(-10, 7), side = i % 2 ? 1 : -1, out = Math.abs(rand(0, 1));
        const x = Math.sin(z * .24) * 1.15 + side * (width * .75 + out * 5.5), rad = rand(.55, .95) + out * rand(.3, 1.1);
        if ((edge && x + rad > rimAt(z) + .5) || Math.hypot(x, z - 4.4) < rad * 1.3 + 1 || (place.garden && this.perch && Math.hypot(x - this.perch.x, z - this.perch.z) < this.perch.r * .8 + rad)) continue;
        layBlock(x, z, rad, relief * rand(.8, 1.7));
      }
      // Smaller ones wedged between them, and along the lip of the drop.
      for (let i = 0; i < place.blocks * 1.4; i++) {
        const z = rand(-9, 3), x = edge && i % 3 === 0 ? rimAt(z) - rand(.1, .7) : Math.sin(z * .24) * 1.15 + (i % 2 ? 1 : -1) * rand(width * .5, width * 1.9);
        if ((edge && x > rimAt(z)) || Math.hypot(x, z - 4.4) < 1.4) continue;
        layBlock(x, z, rand(.16, .42), rand(.8, 1.4));
      }
      if (place.garden) this.plantGarden(rockMat, { cliffs, attach, drawCrowd, shadeRock });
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

    if (place.kelp) {
      const plant = (color, key, move, map, side) => {
        const m = new THREE.MeshStandardMaterial({ color, roughness: .62, side, vertexColors: !!map, emissive: 0x3a2c08, emissiveIntensity: map ? .02 : .12 });
        enhanceUnderwaterMaterial(m, { key, causticStrength: .3, grimeStrength: .3, patch: move });
        return m;
      };
      const tall = place.surface - .12, at = new THREE.Object3D(), spots = [];
      for (let i = 0; spots.length < place.kelp && i < 900; i++) {
        const a = rand(0, 6.283), d = rand(2.4, 12.5), x = Math.cos(a) * d, z = Math.sin(a) * d;
        // Leave the diver an open way ahead.
        if (Math.abs(x - Math.sin(z * .24) * 1.15) < 1.15 || Math.hypot(x, z - 4.4) < 2.7 || spots.some(([u, v]) => Math.hypot(x - u, z - v) < 1.5)) continue;
        spots.push([x, z]);
      }
      const fronds = plant(0xffffff, "giant-kelp", kelpLife(tall + 2.6), true, THREE.FrontSide), sheets = plant(0xffffff, "giant-kelp", kelpLife(tall + 2.6), true, THREE.DoubleSide);
      // Full detail for the plants a diver brushes past, less for those they only see from a distance
      const near = spots.filter(([x, z]) => Math.abs(x - Math.sin(z * .24) * 1.15) < 2.7), off = spots.filter((s) => !near.includes(s));
      const best = matchMedia("(pointer: coarse)").matches ? 1 : 2; // phones get by with fewer triangles
      for (const [mine, seed, detail] of [[near.filter((_, i) => i % 2), 1, best], [near.filter((_, i) => !(i % 2)), 2, best], [off.filter((_, i) => i % 2), 3, 1], [off.filter((_, i) => !(i % 2)), 4, 1]]) {
        const mesh = new THREE.InstancedMesh(makeKelp(tall + 2.6, seed, detail), fronds, mine.length);
        mine.forEach(([x, z], i) => {
          const y = seabedHeightAt(x, z);
          at.position.set(x, y, z);
          at.rotation.set(0, rand(-.5, .5), 0); // blades all stream with the current
          at.scale.set(1, (tall - y) / (tall + 2.6), 1);
          at.updateMatrix();
          mesh.setMatrixAt(i, at.matrix);
          layBlock(x, z, rand(.3, .5), rand(.6, 1));
        });
        mesh.frustumCulled = false;
        this.decor.add(mesh);
      }
      // The forest goes on past the reef, thinner in detail, until the water hides it.
      const beyond = [];
      for (let i = 0; beyond.length < 64 && i < 900; i++) {
        const a = rand(0, 6.283), d = rand(12.8, 21), x = Math.cos(a) * d, z = Math.sin(a) * d;
        if (!beyond.some(([u, v]) => Math.hypot(x - u, z - v) < 1.9)) beyond.push([x, z]);
      }
      const grove = new THREE.InstancedMesh(makeKelp(tall + 2.6, 5, 0), sheets, beyond.length);
      beyond.forEach(([x, z], i) => {
        at.position.set(x, -2.9, z);
        at.rotation.set(0, rand(-.5, .5), 0);
        at.scale.set(1.15, (tall + 2.9) / (tall + 2.6), 1.15);
        at.updateMatrix();
        grove.setMatrixAt(i, at.matrix);
      });
      grove.frustumCulled = false;
      grove.userData.noSunShadow = true;
      this.decor.add(grove);
    }
    if (place.understory) {
      const at = new THREE.Object3D();
      // Leafy algae on the rocks below.
      const weed = (kind, color) => {
        const m = new THREE.MeshStandardMaterial({ color, roughness: .5, side: THREE.DoubleSide, ...(kind === 2 && { map: plumePicture(), alphaTest: .4 }) });
        enhanceUnderwaterMaterial(m, { key: `weed-${kind}`, causticStrength: .3, grimeStrength: 0, patch: weedLife(kind) });
        return m;
      };
      const rocks = this.rocks = this.decor.children.filter((o) => o.material === rockMat && Math.hypot(o.position.x, o.position.z) < 10), v = new THREE.Vector3(), normal = new THREE.Vector3();
      // Somewhere on a rock that faces up at least this much.
      const seat = (low) => {
        const rock = rocks[Math.floor(rand(0, rocks.length))], p = rock.geometry.attributes.position;
        rock.updateMatrixWorld(true);
        for (let tries = 0; tries < 12; tries++) {
          const k = Math.floor(rand(0, p.count));
          v.fromBufferAttribute(p, k).applyMatrix4(rock.matrixWorld);
          normal.fromBufferAttribute(rock.geometry.attributes.normal, k).transformDirection(rock.matrixWorld);
          if (normal.y > low && v.y > seabedHeightAt(v.x, v.z)) break;
        }
        return normal;
      };
      for (const [kind, tint] of (place.weeds || [0x5e2226, 0x4f3a17, 0x8c3040]).entries()) {
        const mesh = new THREE.InstancedMesh(makeTuft(kind), weed(kind, tint), Math.round(place.understory * [.14, .24, .62][kind]));
        for (let i = 0; i < mesh.count; i++) {
          const n = seat(.45);
          at.position.copy(v).addScaledVector(n, -.02);
          at.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n.lerp(new THREE.Vector3(0, 1, 0), .5).normalize());
          at.rotateY(rand(0, 6));
          at.scale.setScalar(rand(.14, .42));
          at.updateMatrix();
          mesh.setMatrixAt(i, at.matrix);
        }
        mesh.frustumCulled = false;
        this.decor.add(mesh);
      }
      // Shells and spines stand on the sides of rocks as well.
      const stand = (geo, count, low, sizes, sink) => {
        const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .9, vertexColors: true });
        enhanceUnderwaterMaterial(m, { key: "reef-life", causticStrength: .3, grimeStrength: .5, settle: { height: .2 } });
        const mesh = new THREE.InstancedMesh(geo, m, count);
        for (let i = 0; i < count; i++) {
          const n = seat(low);
          at.position.copy(v).addScaledVector(n, sink);
          at.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
          at.rotateY(rand(0, 6));
          at.scale.setScalar(rand(...sizes));
          at.updateMatrix();
          mesh.setMatrixAt(i, at.matrix);
        }
        mesh.frustumCulled = false;
        this.decor.add(mesh);
      };
      if (place.barnacles) stand(makeBarnacles(), place.barnacles, -.1, [.2, .46], -.012);
      if (place.urchins) stand(makeUrchin(), place.urchins, .5, [.09, .15], 0);
    }
    if (place.lamp) {
      const lamp = makeLamp(enhanceUnderwaterMaterial), z = -3.1, x = Math.sin(z * .24) * 1.15;
      lamp.position.set(x, seabedHeightAt(x, z) - .02, z);
      lamp.userData.onSand = true;
      this.decor.add(lamp);
      this.env.water.uLamp.value.set(x, lamp.position.y + .45, z, 3);
    }

    // Bank the sand once everything has its place, then lift what lies loose on it.
    this.env.bankSand(this.decor.children.filter((o) => o.material === rockMat));
    const lift = (x, z) => this.env.bankedAt(x, z);
    for (const loose of this.decor.children) {
      if (loose.userData.onSand) loose.position.y += lift(loose.position.x, loose.position.z);
      else if (loose === stones) {
        for (let i = 0; i < loose.count; i++) {
          loose.getMatrixAt(i, pose.matrix);
          pose.matrix.elements[13] += lift(pose.matrix.elements[12], pose.matrix.elements[14]) * 0.8;
          loose.setMatrixAt(i, pose.matrix);
        }
        loose.instanceMatrix.needsUpdate = true;
      }
    }
  }

  // Clothe the rocks in coral. Big colonies choose their places first and the rest fill in around them.
  plantGarden(rockMat, { cliffs, attach, drawCrowd, shadeRock }) {
    const { perch, place } = this, { edge, rise } = place, slope = edge?.run > 3, rocks = this.decor.children.filter((o) => o.material === rockMat && o.isMesh && Math.hypot(o.position.x, o.position.z) < 17);
    const v = new THREE.Vector3(), n = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), at = new THREE.Object3D(), taken = [];
    const area = rocks.map((r) => { r.updateMatrixWorld(true); r.geometry.computeBoundingSphere(); return r.geometry.boundingSphere.radius ** 1.6 * (Math.hypot(r.position.x, r.position.z - 1) < 8 ? 1 : .8); }), total = area.reduce((a, b) => a + b, 0);
    const anyRock = () => { let k = Math.random() * total; return rocks[Math.max(0, area.findIndex((a) => (k -= a) <= 0))]; };
    const seat = (low, high, size, tight, sand, walls = 0) => {
      const face = cliffs.length && Math.random() < walls && cliffs[Math.floor(rand(0, cliffs.length))], falls = face === cliffs[0] && edge?.run < 3;
      for (let tries = 0; tries < 26; tries++) {
        if (face) {
          const [spot, out] = face.userData.spot(rand(-11, 8), falls ? Math.random() ** 1.6 * .8 : rand(.14, .97));
          v.copy(spot); n.copy(out);
        } else if (slope && tries % 3 === 1) { // colonies thin out down the slope
          const z = rand(-10, 7), x = rimAt(z) + Math.random() ** 1.5 * edge.run * .8 - .4;
          v.set(x, seabedHeightAt(x, z), z); n.copy(up);
        } else if (sand && tries % 2) {
          const z = rand(-9, 5), x = Math.sin(z * .24) * 1.15 + (Math.random() < .5 ? -1 : 1) * rand(place.width * .55, place.width * 2);
          if ((edge && x > rimAt(z) - .15) || (rise && x < rise.x + 1)) continue;
          v.set(x, seabedHeightAt(x, z), z); n.copy(up);
        } else {
          const rock = anyRock(), p = rock.geometry.attributes.position, k = Math.floor(rand(0, p.count));
          v.fromBufferAttribute(p, k).applyMatrix4(rock.matrixWorld);
          n.fromBufferAttribute(rock.geometry.attributes.normal, k).applyNormalMatrix(new THREE.Matrix3().getNormalMatrix(rock.matrixWorld)).normalize();
        }
        if ((!face && (n.y < low || n.y > high)) || v.y < seabedHeightAt(v.x, v.z) - .02 || Math.hypot(v.x, v.z - 4.4) < 1.1 + size * .5) continue;
        if (perch && Math.hypot(v.x - perch.x, v.z - perch.z) < perch.r * .8 + size * .5) continue;
        if (taken.some(([x, y, z, r]) => Math.hypot(v.x - x, v.y - y, v.z - z) < (r + size * .5) * tight)) continue;
        taken.push([v.x, v.y, v.z, size * .5]);
        return true;
      }
      return false;
    };
    // kind, how many, sizes, slopes it grows on, how much it follows the slope, crowding, colours, may stand on sand
    const beds = [
      ["table", 34, [.8, 1.7], .35, 1, .15, .62, [0x8a7a4a, 0x6f8478, 0x8c6f86, 0x7f6a45]],
      ["boulder", 80, [.35, 1.05], .1, 1, .6, .7, [0x8f7d50, 0x737650, 0x8c6b52, 0x7d6c7c], 1],
      ["brain", 44, [.3, .75], .1, 1, .6, .7, [0x8c7c4c, 0x6a7650, 0x94785a], 1],
      ["staghorn", 130, [.6, 1.25], .3, 1, .35, .6, [0xb08a4a, 0x7480a0, 0x8d9466, 0xa87a86, 0xa8743f], 1],
      ["cabbage", 60, [.45, 1], -.1, 1, .5, .68, [0x9c8a3e, 0x6e8a55, 0xa06a4c, 0x7a6a92]],
      ["bush", 300, [.25, .62], .05, 1, .55, .62, [0xc07a88, 0xb08a42, 0x8088a8, 0x8f9a68, 0xb56a4c, 0xa08aa8]],
      ["softTree", 170, [.28, .75], -.7, .55, .75, .5, [0xe0406a, 0xe86a2c, 0xb03a9a, 0xf0a030, 0xd8304a]],
      ["featherStar", 70, [.22, .42], .1, 1, .6, .5, [0xd8a020, 0x8a1c22, 0x1c1a1e, 0x3f7a3a, 0xc85a1c]],
      ["anemone", 16, [.4, .75], .3, 1, .8, .7, [0xa89a5a, 0x9a7a8a, 0x8aa06a], 1],
      ["leather", 0, [.4, .95], .2, 1, .5, .68, [0xa8946a, 0x9a9a62, 0xb09a86, 0x8f8a5a], 1],
      ["clam", 0, [.45, .95], .55, 1, .6, .8, [0x41698c, 0x3a8078, 0x6c6596, 0x7a6a3c], 1],
      ["barrel", 0, [.5, 1.05], .5, 1, .3, .75, [0x8a5a4a, 0x7d6250, 0x94604e], 1],
      ["tubes", 0, [.35, .9], .1, 1, .3, .62, [0xa88c34, 0x7d5a86, 0x9c7a3c, 0x6a6a8c]],
      ["rods", 0, [.5, 1.2], .3, 1, .2, .55, [0x7a6a50, 0x6e5672, 0x857a5a, 0x5f5a48], 1],
      ["ear", 0, [.4, 1], -.4, .9, .55, .66, [0xb0602c, 0x9c5230, 0xa87440]],
      ["rope", 0, [.4, .95], -.5, 1, .8, .5, [0x8a2e2a, 0x6e3c5c, 0x7a5a38, 0x9c4a2a]],
    ];
    const onWalls = { softTree: .7, cabbage: .6, bush: .45, featherStar: .5, table: .35, boulder: .35, leather: .3, brain: .25, staghorn: .12, anemone: .2, barrel: .2, tubes: .55, rods: .15, ear: .75, rope: .75 }; // share of each on cliffs, where there are any
    if (place.garden.clam) beds.unshift(beds.splice(beds.findIndex(([kind]) => kind === "clam"), 1)[0]); // rare, so it picks its spot first
    for (const [kind, ...usual] of beds) {
      const own = place.garden[kind] || {}, [, , low, high, follow, , , sand] = usual;
      const { count = usual[0], sizes = usual[1], tight = usual[5], tints = usual[6], patches, walls = onWalls[kind] } = own, tips = kind === "staghorn" && place.garden.tips;
      if (!count) continue;
      const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .8, side: ["cabbage", "featherStar", "softTree", "anemone", "clam", "leather", "ear", "tubes"].includes(kind) ? THREE.DoubleSide : THREE.FrontSide });
      enhanceUnderwaterMaterial(mat, { key: `garden-${kind}${tips ? "-tips" : ""}`, causticStrength: .34, grimeStrength: 0, settle: { height: .15 }, patch: coralSkin(kind, tips || undefined) });
      const sets = new Map();
      for (let i = 0; i < count; i++) {
        const size = rand(...sizes);
        if (!seat(low, high, size, tight, sand, walls)) continue;
        if (kind === "clam") taken.at(-1)[3] *= 2; // kept clear of the thickets
        const near = Math.hypot(v.x, v.y * .6 + 1, v.z - 1.5) < Math.min(6.2, 2.2 + 4 * size) && !this.modest, key = `${i % 3}${near ? "f" : "c"}`;
        at.position.copy(v).addScaledVector(n, -.015);
        at.quaternion.setFromUnitVectors(up, n.clone().lerp(up, 1 - follow).normalize());
        at.rotateY(rand(0, 6.28));
        at.scale.set(size, size * rand(.85, 1.15), size);
        at.updateMatrix();
        if (!sets.has(key)) sets.set(key, []);
        sets.get(key).push([at.matrix.clone(), new THREE.Color(tints[patches ? Math.abs(Math.round(Math.sin(v.x * .9 + 1) * 2 + Math.cos(v.z * .8) * 2)) % tints.length : Math.floor(rand(0, tints.length))]).offsetHSL(rand(-.02, .02), rand(-.08, .05), rand(-.05, .03)).lerp(new THREE.Color(0x6e6248), Math.random() * .3)]);
        if (size > .55) shadeRock(v.x, v.z, size * .35);
        if (size > .85 && kind !== "softTree") {
          const box = new THREE.Box3().setFromCenterAndSize(v.clone().addScaledVector(n, size * .25), new THREE.Vector3(size * .7, size * .5, size * .7)), center = box.getCenter(new THREE.Vector3());
          this.obstacles.push({ box, center, x: center.x, y: center.y, z: center.z, r: size * .4 });
        }
      }
      for (const [key, all] of sets) {
        const mesh = new THREE.InstancedMesh(gardenShape(kind, +key[0], key[1] === "f"), mat, all.length);
        all.forEach(([m, tint], i) => { // most of a real reef is brown, olive and tan
          const grey = .3 * tint.r + .59 * tint.g + .11 * tint.b;
          mesh.setMatrixAt(i, m); mesh.setColorAt(i, tint.lerp(new THREE.Color(grey * 1.04, grey, grey * .9), place.mute ?? .22));
        });
        mesh.computeBoundingSphere();
        if (mat.side === THREE.DoubleSide && !["cabbage", "clam", "leather", "ear", "tubes"].includes(kind)) mesh.userData.soft = true;
        this.decor.add(mesh);
      }
    }
    for (let i = 0; i < (place.fans || 0); i++) {
      const size = rand(.5, 1.15);
      if (seat(-.3, .6, size, .6, 0, .75)) attach(5, size, v.clone(), n.clone(), .7);
    }
    drawCrowd();
  }

  // A lava ledge with den boulders on its reef side and a midden of shells below.
  buildPerch(makeRock, rockMat, shade) {
    const { x, z, r } = this.perch, mat = rockMat;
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
    const tops = rockTops(rocks, n, size / (n - 1), x0, z0);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const px = x0 + (i / (n - 1)) * size, pz = z0 + (j / (n - 1)) * size;
      grid[j * n + i] = Math.max(seabedHeightAt(px, pz), tops[j * n + i]);
    }
    Object.assign(this.perch, { grid, n, size, x0, z0 });
    // Shells and crab leftovers outside the den
    const shell = new THREE.SphereGeometry(1, 12, 5, 0, Math.PI * 2, 0, Math.PI * 0.42);
    const bits = new THREE.InstancedMesh(shell, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6, side: THREE.DoubleSide }), 18);
    enhanceUnderwaterMaterial(bits.material, { key: "midden", causticStrength: 0.2, grimeStrength: 0.4 });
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
    return new THREE.Vector3(x,seabedHeightAt(x,z)+(sand?.15:rand(.5,1.3)),z);
  }

  spawnSpecies(sp, count, token) {
    const glbCfg = modelConfig(sp);
    const isBottom = BOTTOM_DWELLERS.has(sp.id);
    const isOpen = OPEN_WATER.has(sp.id);
    // One unit is one metre and animals are life size. Only the whale shark is a young one:
    // a full-grown animal would not fit in the bay.
    const grown = Math.min(sp.sizeMeters, 6);
    let speed = clamp(0.7 * Math.sqrt(grown), 0.2, 0.85);
    if (sp.archetype === "turtle") speed = 0.34;
    if (sp.archetype === "ray") speed = 0.5;
    if (sp.id === "whaleShark") speed = 0.38;
    if (isBottom) speed = 0.12;

    const reefFish = loadReefFish(sp.id);
    const place = this.place;
    const sandFeeder=sp.id==="goatfish";
    const nearReef=["fourspot","longnoseButterfly","threadfin","puffer","saddle"].includes(sp.id);
    if (sp.id === "goatfish" || sp.id === "puffer") speed = 0.22;
    const modelPromise = sp.archetype === "otter" ? loadOtter(loadGLB) : reefFish || (glbCfg ? loadGLB(glbCfg.url) : hasRaySkin(sp.id) ? loadRaySkin(sp.id).then(() => null) : Promise.resolve(null));
    const school = [], together = drawnTogether(sp, count);
    // Big schools split up and use more of the reef.
    const band = Math.ceil(count / Math.ceil(count / (sp.sizeMeters < 0.13 || sp.id === "sardine" ? 24 : 12)));

    for (let i = 0; i < count; i++) {
      const wrapper = new THREE.Group();
      const length = grown * (i ? rand(0.78, 1) : 0.95); // no two the same size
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
        climb: 0, pace: speed,
        body: defaultBody(length),
        nudge: new THREE.Vector3(),
        bornAt: this.time,
        leader: null,
        slot: null,
        home: null,
        animate: null,
        ready: false,
      };

      wrapper.rotation.y = actor.yaw;
      const start = sandFeeder || nearReef ? this.reefTarget(sp) : this.randomSpot(actor);
      // Nothing large begins right on top of the diver.
      for (let k = 0; k < 14 && grown > 1.2 && !sandFeeder && !nearReef && Math.hypot(start.x, start.z - 4.4) < 3.2 + grown; k++) start.copy(this.randomSpot(actor));
      wrapper.position.copy(start);
      actor.home = start.clone();
      const orbit = ORBITS[this.site.id]?.[sp.id];
      if (orbit) {
        const [x, z, r, low, high] = orbit, a = i * 2.39996;
        actor.orbit = { x, z, r: r * rand(.8, 1.2), y: low + (high - low) * (i + .5) / count };
        wrapper.position.set(x + Math.cos(a) * actor.orbit.r, actor.orbit.y, z + Math.sin(a) * actor.orbit.r);
        actor.yaw = wrapper.rotation.y = Math.atan2(-Math.cos(a), -Math.sin(a));
      }
      actor.vel.set(Math.cos(actor.yaw), 0, -Math.sin(actor.yaw)).multiplyScalar(actor.speed * 0.5);

      const rank = i % band;
      if (rank > 0 && count >= 3 && !isBottom && !actor.orbit && (sp.sizeMeters < 0.9 || sp.id === "barracuda")) {
        actor.leader = school[i - rank];
        actor.slot = schoolSlot(rank, grown);
        actor.yaw = actor.leader.yaw;
        wrapper.rotation.y = actor.yaw;
        actor.vel.copy(actor.leader.vel);
        this.slotPosition(actor, wrapper.position);
      }
      // Start the bay dive with two fish crossing the open channel at
      // different depths. Leave the rest of the population randomized.
      const opening = place.opening || ["parrotfish", "humuhumu"];
      const crossing = i === 0 && opening.includes(sp.id);
      if (crossing) {
        // Larger animals start further back.
        const near = sp.id === opening[0], back = Math.max(0, length - .45) * 2;
        wrapper.position.set(near ? -.88 - back * .5 : .94, near ? -.24 : .23, (near ? 2.0 : 1.15) - back);
        actor.yaw = near ? .16 : Math.PI - .19;
        wrapper.rotation.y = actor.yaw;
        actor.vel.set(Math.cos(actor.yaw),0,-Math.sin(actor.yaw)).multiplyScalar(actor.speed);
      }
      if (place.lamp && sp.id === "mantaRay") actor.loop = { around: 0.75 + i * 2.094, turn: i * 2.3, r: rand(1.35, 1.6), rate: rand(.5, .58) };
      if (sp.archetype === "otter") startOtter(actor, i, { surface: this.env.surfaceY });
      school.push(actor);

      const hit = new THREE.Mesh(
        new THREE.SphereGeometry(1, 8, 6),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hit.scale.setScalar(Math.max(0.2, length * 0.5));
      hit.userData.actor = actor;
      wrapper.add(hit);
      this.hitTargets.push(hit);

      this.actorRoot.add(wrapper);
      this.actors.push(actor);
      this.pickTarget(actor);
      if (crossing) actor.target.set(-wrapper.position.x*1.7, wrapper.position.y+.12, .35);

      if (together) continue;
      modelPromise.then((model) => {
        if (token !== this.loadToken) return;
        if (sp.archetype === "otter") {
          mountOtter(actor, model, enhanceUnderwaterMaterial);
          actor.ready = true;
        } else if (reefFish && model) mountReefFish(actor, model, enhanceUnderwaterMaterial);
        else if (model) this.attachGLB(actor, model, glbCfg);
        else this.attachProcedural(actor);
        actor.body = measureBody(actor);
      });
    }
    if (!together) return modelPromise;
    return modelPromise.then((model) => {
      if (token !== this.loadToken) return;
      const batch = this.schoolOf(sp, model);
      for (const actor of school) {
        actor.body = batch.bodyFor(actor.length);
        actor.ready = true;
      }
      this.actorRoot.add(batch.group);
      this.schools.push([batch, school]);
      batch.place(school, this.pos, this.time, 0);
    });
  }

  // Build a species' school once and keep it for later dives.
  schoolOf(sp, model) {
    if (!this.schoolCache.has(sp.id)) {
      const shapes = [0, 2.1, 4.4].map((phase) => {
        const fish = { sp, phase, length: sp.sizeMeters, speed: 0.4, wrapper: new THREE.Group() };
        if (!model) this.attachProcedural(fish, true);
        else if (loadReefFish(sp.id)) mountReefFish(fish, model, enhanceUnderwaterMaterial);
        else this.attachGLB(fish, model, modelConfig(sp));
        return fish;
      });
      this.schoolCache.set(sp.id, new School(shapes, sp.sizeMeters));
    }
    return this.schoolCache.get(sp.id);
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
    const rows = SCALE_ROWS[actor.sp.id];
    const modelFish = [];
    const octoTex = pbr === "octopus" ? makeOctopusSkinTextures(actor.sp.visual) : null;

    model.traverse((child) => {
      if (child.isMesh && child.geometry.attributes._fin && child.material.map && !cfg.isRay && pbr !== "satin") {
        modelFish.push(child);
        return;
      }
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
        let plated = null;
        if (rows) {
          child.geometry.computeBoundingBox();
          const { min, max } = child.geometry.boundingBox, span = max.x - min.x;
          plated = { depth: 0.42, across: rows / span, thick: span * 0.014, from: max.x, span };
        }
        enhanceUnderwaterMaterial(m, {
          clock: actor.clock,
          key: `fish-${pbr}`,
          scales: plated,
          scaleStrength: plated || !isFishScale ? 0.0 : pbr === "satin" ? 0.26 : actor.sp.id==="puffer" ? .047 : actor.sp.id==="threadfin" ? .105 : actor.sp.id==="snapper" ? .16 : pbr === "velvet" ? 0.26 : 0.36,
          scaleFreq: child.geometry.attributes._fin ? 20 : scaleFreq,
          isDenticle: pbr === "octopus" ? "octopus" : pbr === "satin",
          causticStrength: pbr === "octopus" ? 0.36 : 0.42,
          grimeStrength: pbr === "octopus" || pbr === "turtle" ? 0.12 : 0.04,
          swim: localSwim,
        });
        child.material = m;
      }
    });

    for (const mesh of modelFish) dressModelFish(mesh, actor, swimParams, rows, cfg);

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

    holder.scale.multiplyScalar(lifeSize(holder, actor));
    actor.wrapper.add(holder);
    actor.ready = true;
  }

  attachProcedural(actor, inSchool = false) {
    const built = buildCreature(actor.sp);
    if (inSchool) built.bendOnGpu?.();
    const base = PROCEDURAL_LENGTH[actor.sp.archetype] || 1.4;
    const scaleFactor = actor.length / base;
    built.group.scale.multiplyScalar(scaleFactor);
    built.group.scale.multiplyScalar(lifeSize(built.group, actor));
    actor.procScale = built.group.scale.x;

    enhanceProcedural(built.group, actor.sp);
    actor.wrapper.add(built.group);
    actor.animate = built.animate;
    actor.ready = true;
  }

  // Once every rock and coral is down, let the octopus feel all of them and sit on top.
  settleOctopus() {
    const them = this.actors.filter((a) => a.sp.archetype === "octopus" && a.ready);
    if (!this.perch || !them.length) return;
    const { x, z, r } = this.perch, big = Math.max(...them.map((a) => a.procScale || 1));
    this.perch.feel = feelGround(this.decor, this.env.floor, x, z, r * 0.55 + 2 * big);
    for (const a of them) {
      a.wrapper.position.copy(this.perchSpot(a));
      this.pickTarget(a);
    }
  }

  // How high an octopus carries its body: clear of the highest thing under its crown.
  standAt(x, z, scale) {
    const feel = this.perch?.feel;
    if (!feel) return this.groundAt(x, z) + 0.14 * scale;
    let y = feel.over(x, z);
    for (let i = 0; i < 8; i++) y = Math.max(y, feel.over(x + Math.cos(i * 0.785) * 0.2 * scale, z + Math.sin(i * 0.785) * 0.2 * scale) - 0.05 * scale);
    return y + 0.14 * scale;
  }

  // Anywhere on the ledge, favouring its open side.
  perchSpot(actor) {
    const { x, z, r, feel } = this.perch, scale = actor.procScale || 0.68;
    let best = null, least = Infinity;
    // where there is a choice, somewhere level
    for (let tries = feel ? 8 : 1; tries--;) {
      const a = rand(1.2, 4.6), d = r * rand(0.05, 0.5), px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d;
      let low = Infinity, high = -Infinity;
      if (feel) for (let i = 0; i < 8; i++) {
        const y = feel.over(px + Math.cos(i * 0.785) * 0.45 * scale, pz + Math.sin(i * 0.785) * 0.45 * scale);
        low = Math.min(low, y); high = Math.max(high, y);
      }
      const rough = (high - low) / scale + rand(0, 0.25);
      if (!best || rough < least) { least = rough; best = [px, pz]; }
    }
    return new THREE.Vector3(best[0], this.standAt(best[0], best[1], scale), best[1]);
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
      const x = Math.cos(a) * r, { edge, rise } = this.place;
      // Over the drop, large animals use the whole height of the wall.
      return new THREE.Vector3(rise ? Math.max(x, rise.x + 3) : x, rand(edge && x > edge.x + 1 ? -3 : 0.4, Math.min(4, this.env.surfaceY - 1.35)), Math.sin(a) * r);
    }
    // Small fish keep to the near reef, where they can be seen, and close to its shelter.
    const small = 1 - clamp((actor.length - 0.15) / 0.45, 0, 1);
    const r = rand(1.2, ARENA_R - 1.0 - 3.5 * small);
    return new THREE.Vector3(Math.cos(a) * r, rand(-1.5, 1.75 - 1.6 * small), Math.sin(a) * r + 1.2 * small);
  }

  // This fish's place in its school, turned with the school. Places drift a little.
  slotPosition(actor, out) {
    const { leader, slot, phase } = actor, yaw = leader.schoolYaw ?? leader.yaw;
    const c = Math.cos(yaw), s = Math.sin(yaw), loose = 1 + 0.1 * Math.sin(this.time * 0.35 + phase);
    return out.set((slot.x * c + slot.z * s) * loose, slot.y + 0.05 * Math.sin(this.time * 0.5 + phase * 2), (slot.z * c - slot.x * s) * loose)
      .add(leader.wrapper.position);
  }

  // Choose somewhere to swim that isn't inside the coral.
  pickTarget(actor) {
    for (let tries = 0; tries < 8; tries++) {
      this.chooseTarget(actor);
      const room = actor.body.wide + 0.3;
      if (actor.isBottom || !this.obstacles.some((o) => o.box.distanceToPoint(actor.target) < room)) return;
    }
  }

  chooseTarget(actor) {
    if (actor.orbit) {
      // Circle with the others: aim a little way ahead around the ring.
      const { x, z, r, y } = actor.orbit, p = actor.wrapper.position, a = Math.atan2(p.z - z, p.x - x) + 1;
      actor.target.set(x + Math.cos(a) * r, y + rand(-.12, .12), z + Math.sin(a) * r);
      actor.retargetAt = this.time + 3;
      return;
    }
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
    const stop = clamp(best.length * 4, 0.7, 2.5);
    if (bestD > stop + 0.5) this.swimVel = Math.min(2.8, (bestD - stop) * 1.3);
    return best;
  }

  pick(ndc) {
    this.raycaster.setFromCamera(ndc, this.camera);
    const hits = this.raycaster.intersectObjects(this.hitTargets, false);
    // Targets overlap in a school, so take the fish the pointer is most squarely on.
    let best = null, least = Infinity;
    for (const { object } of hits) {
      const a = object.userData.actor;
      if (!a?.ready) continue;
      const off = this.raycaster.ray.distanceToPoint(a.wrapper.position) / object.scale.x;
      if (off < least) { best = a; least = off; }
    }
    return best;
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
    const reach = this.place?.edge && this.pos.x > 0 ? 7.5 : DIVER_R;
    if (flatR > reach) {
      this.pos.x *= reach / flatR;
      this.pos.z *= reach / flatR;
    }
    const { edge, rise } = this.place || {};
    if (rise) this.pos.x = Math.max(this.pos.x, rise.x + 1.9);
    // The diver can go over the rim and down the wall.
    const low = edge ? Math.max(-7, seabedHeightAt(this.pos.x, this.pos.z) + 0.8) : SEABED_Y + 0.8;
    if (this.pos.y < low) this.pos.y = Math.min(low, Math.max(this.pos.y, low - 1) + dt * 3);
    this.pos.y = Math.min(this.pos.y, Math.max(2.4, this.env.surfaceY - 3));

    const bob = Math.sin(this.time * 0.9) * 0.04;
    this.camera.position.set(this.pos.x, this.pos.y + bob, this.pos.z);
    this.camera.lookAt(this.pos.x + fwd.x, this.pos.y + bob + fwd.y, this.pos.z + fwd.z);

    const goal = new THREE.Vector3();
    const around = { actors: this.actors, obstacles: this.obstacles, diver: this.pos, limit: 0 };
    for (const a of this.actors) {
      if (a.sp.archetype === "octopus") {
        this.crawl(a, dt);
        continue;
      }
      if (a.dive) {
        this.otterFloor ||= otterFloor(this.rocks || [], seabedHeightAt, rockTops, this.perch);
        swimOtter(a, dt, { surface: this.env.surfaceY, floorAt: this.otterFloor, perch: this.perch, time: this.time, actors: this.actors, diver: this.pos, root: this.actorRoot, enhance: enhanceUnderwaterMaterial });
        continue;
      }
      if (a.loop) {
        this.feed(a, dt);
        continue;
      }
      const p = a.wrapper.position;
      let cruise = a.speed * (1 + 0.08 * Math.sin(this.time * 0.7 + a.phase));
      a.dip = 0;
      if (a.leader) {
        // Hold a place in the school: swim with it, and speed up or ease off to close the gap.
        this.slotPosition(a, goal).sub(p);
        const ahead = goal.x * Math.cos(a.yaw) - goal.z * Math.sin(a.yaw);
        const gap = goal.length();
        cruise = a.leader.pace * clamp(1 + ahead * 0.9, 0.55, 1.75);
        const lead = a.leader.vel;
        const keep = 1.4 / (0.5 + gap);
        const speed = Math.max(lead.length(), 0.05);
        goal.set(goal.x + (lead.x / speed) * keep, goal.y * 1.4, goal.z + (lead.z / speed) * keep);
      } else {
        // The school turns about its first fish more slowly than that fish does.
        a.schoolYaw = (a.schoolYaw ?? a.yaw) + clamp(angleDiff(a.schoolYaw ?? a.yaw, a.yaw), -0.35 * dt, 0.35 * dt);
        const close = a.isBottom ? 0.3 : Math.max(0.8, a.length * 0.7);
        goal.copy(a.target).sub(p);
        // Once a goal has slipped by, move on rather than circle back for it.
        const passed = !a.isBottom && goal.length() < close + 1.4 && goal.x * Math.cos(a.yaw) - goal.z * Math.sin(a.yaw) < 0;
        if (passed || goal.length() < close || this.time > a.retargetAt) {
          this.pickTarget(a);
          goal.copy(a.target).sub(p);
        }
        // Reef fish cruise mostly level.
        if (!a.isBottom) goal.y *= 0.6;
      }
      if (a.sandFeeder) {
        // Slow down and dip the chin as the barbels approach the sand.
        const clearance = p.y - seabedHeightAt(p.x, p.z);
        a.dip = Math.pow(0.5 + 0.5 * Math.sin(this.time * 1.36 + a.phase), 3) * clamp((0.95 * a.length - clearance) * 8, 0, 1);
        cruise *= 1 - 0.76 * a.dip;
        goal.y = ((0.5 - 0.14 * a.dip) * a.length - clearance) * 3 * Math.hypot(goal.x, goal.z);
      }
      around.limit = a.isOpen ? ARENA_R + 1.5 : ARENA_R;
      steer(a, goal, cruise, dt, around);
    }

    keepApart(this.actors, this.obstacles, dt, this.time);

    const ease = 1 - Math.exp(-dt * 4.5);
    for (const a of this.actors) {
      const p = a.wrapper.position;
      if (a.sp.archetype !== "octopus" && !a.loop && !a.dive) {
        const floorY = seabedHeightAt(p.x, p.z);
        p.y = a.isBottom
          ? a.sp.id === "splendidToadfish" ? floorY + 0.09 * (a.procScale || 1) // rests its belly on the sand
            : clamp(p.y, floorY + a.body.tall * 1.15, floorY + a.body.tall * 1.15 + 0.15)
          : clamp(p.y, floorY + (a.sandFeeder ? 0.31 * a.length : 0.12 + Math.max(a.body.tall, a.length * 0.18)), Math.max(2.85, this.env.surfaceY - 1.2));
        // Lean into turns and point along the climb.
        a.bank += (-a.turnRate * 0.14 - a.bank) * ease;
        a.pitch += (a.climb * 0.8 - a.dip * 0.36 - a.pitch) * ease;
        a.wrapper.rotation.set(a.bank, a.yaw, a.pitch, "YZX");
      }
      if (a.animate && !a.dive) {
        const floorCtx =
          a.sp.archetype === "octopus"
            ? { pos: p, yaw: a.yaw, scale: a.procScale || 1, groundAt: this.perch?.feel?.at || ((x, z) => this.groundAt(x, z) + 0.04), overAt: this.perch?.feel?.over || ((x, z) => this.groundAt(x, z) + 0.04) }
            : null;
        a.animate(this.time + a.phase, dt, false, floorCtx);
      }
    }
    for (const [school, fish] of this.schools) school.place(fish, this.pos, this.time, dt);
    this.shoals?.update(this.time);
  }

  // Mantas feed in backward somersaults through the plankton gathered over the lights.
  feed(a, dt) {
    const { around, r, rate } = a.loop, lamp = this.env.water.uLamp.value, p = a.wrapper.position;
    a.loop.turn += dt * rate;
    a.loop.around += dt * 0.045;
    const t = a.loop.turn, ox = Math.cos(around), oz = Math.sin(around);
    // The loop stands on edge beside the lights, wings reaching over them.
    const ahead = Math.sin(t) * r, up = (1 - Math.cos(t)) * r;
    const x = lamp.x + ox * 2.1 - oz * ahead, y = lamp.y + 0.5 + up, z = lamp.z + oz * 2.1 + ox * ahead;
    if (dt > 0) a.vel.set(x - p.x, y - p.y, z - p.z).divideScalar(dt).clampLength(0, 1.5);
    p.set(x, y, z);
    a.yaw = Math.atan2(-ox, -oz);
    a.wrapper.rotation.set(0, a.yaw, t, "YZX");
  }

  // An octopus walks on its arms, so it may drift in any direction and turn as it goes.
  crawl(a, dt) {
    const p = a.wrapper.position;
    if (p.distanceTo(a.target) < 0.12 || this.time > a.retargetAt) this.pickTarget(a);
    const go = a.target.clone().sub(p).setY(0);
    go.setLength(Math.min(a.speed, go.length()));
    a.vel.lerp(go, 1 - Math.exp(-dt));
    p.addScaledVector(a.vel, dt);
    p.y += (this.standAt(p.x, p.z, a.procScale || 1) - p.y) * (1 - Math.exp(-dt * 8));
    if (a.vel.length() > 0.015) {
      const rate = clamp(angleDiff(a.yaw, Math.atan2(-a.vel.z, a.vel.x)) * 3, -0.85, 0.85);
      a.turnRate += (rate - a.turnRate) * (1 - Math.exp(-dt * 6));
      a.yaw += a.turnRate * dt;
    }
    // The body stays level and the arms take up the slope. They are placed for this exact heading, so no easing here.
    a.wrapper.rotation.set(0, a.yaw, 0);
  }
}

// The viewer frames animals from further back, so its water is kept clear.
const CLEAR = { absorb: 0, haze: 0.12 };

// Use the same meshes for the specimen viewer, with an independent pause clock.
export function showSpecimen(stage, sp, site) {
  stage.loadSpecies(sp, site);
  stage.setBackdrop(site);
  const original = stage.activeCreature;
  const otter=sp.archetype==="otter";
  const reef=!otter && loadReefFish(sp.id);
  const cfg=sp.id==="indianLion"?SPECIES_GLB.lionfish:sp.model?{url:"models/species/"+sp.model+".glb",pbr:"velvet"}:SPECIES_GLB[sp.id];
  if(!reef && !cfg && !otter) {
    if(sp.archetype==="octopus") enhanceProcedural(original.group, sp, CLEAR);
    return;
  }
  const mixers=[];
  (otter ? loadOtter(loadGLB) : reef || loadGLB(cfg.url)).then(template=>{
    if(!template || stage.activeCreature!==original)return;
    const clock={value:0};
    const actor={wrapper:new THREE.Group(),length:1.65,speed:.48,phase:0,clock,sp};
    if(otter) mountOtter(actor,template,enhanceUnderwaterMaterial,{clock,...CLEAR});
    else if(reef) mountReefFish(actor,template,(material,options)=>enhanceUnderwaterMaterial(material,{...options,clock,...CLEAR}));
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
