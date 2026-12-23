// Custom GLSL shaders for Biota
// 1. Clean 3D Earth + Rayleigh Atmosphere
// 2. Physically-inspired Underwater Rendering (inspired by real snorkeling & Avatar: The Way of Water):
//    - Beer-Lambert spectral depth absorption & Mie forward-scattered sunlight dome
//    - Real overhead Gerstner-wave Water Surface with Snell's Window & Fresnel total internal reflection
//    - Seamless feathered Volumetric Crepuscular God-Ray Curtains (zero hard cone edges!)
//    - Multi-octave RGB Chromatic-Dispersion Caustics over sculpted sandy/volcanic reef seabed

export const earthVertex = /* glsl */ `
varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec2 vUv;
void main() {
  vUv = uv;
  vNormal = normalize(mat3(modelMatrix) * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const earthFragment = /* glsl */ `
varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec2 vUv;

uniform sampler2D uDay;
uniform sampler2D uNight;
uniform sampler2D uCloud;
uniform vec3 uSunDir;
uniform float uTime;
uniform float uBiomeTint;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(cameraPosition - vWorldPos);
  vec3 l = normalize(uSunDir);

  vec3 dayTex = texture2D(uDay, vUv).rgb;
  vec3 nightTex = texture2D(uNight, vUv).rgb;

  float oceanMask = smoothstep(0.015, 0.12, dayTex.b - dayTex.r);

  vec2 eps = vec2(0.0028, 0.0056);
  float oN = smoothstep(0.015, 0.12, texture2D(uDay, vUv + vec2(0.0, eps.y)).b - texture2D(uDay, vUv + vec2(0.0, eps.y)).r);
  float oS = smoothstep(0.015, 0.12, texture2D(uDay, vUv - vec2(0.0, eps.y)).b - texture2D(uDay, vUv - vec2(0.0, eps.y)).r);
  float oE = smoothstep(0.015, 0.12, texture2D(uDay, vUv + vec2(eps.x, 0.0)).b - texture2D(uDay, vUv + vec2(eps.x, 0.0)).r);
  float oW = smoothstep(0.015, 0.12, texture2D(uDay, vUv - vec2(eps.x, 0.0)).b - texture2D(uDay, vUv - vec2(eps.x, 0.0)).r);
  float coastRing = clamp(oceanMask * (1.0 - (oN + oS + oE + oW) * 0.25) * 2.1, 0.0, 1.0);

  vec3 deepOcean = mix(vec3(0.07, 0.28, 0.48), vec3(0.10, 0.42, 0.58), smoothstep(0.15, 0.85, 1.0 - abs(vUv.y - 0.5) * 2.0));
  vec3 paintedOcean = mix(deepOcean, dayTex * vec3(0.78, 1.15, 1.22), 0.42);
  paintedOcean = mix(paintedOcean, vec3(0.36, 0.84, 0.84), coastRing * 0.68);
  vec3 paintedLand = dayTex * vec3(1.14, 1.12, 0.98) + vec3(0.03, 0.025, 0.008);

  vec3 base = mix(paintedLand, paintedOcean, oceanMask);

  float ndl = dot(n, l);
  float diffuse = smoothstep(-0.45, 0.85, ndl) * 0.72 + 0.42;
  float dayFactor = smoothstep(-0.30, 0.25, ndl);

  vec2 cloudUv = vUv + vec2(uTime * 0.0018, 0.0);
  float cloud = smoothstep(0.18, 0.82, texture2D(uCloud, cloudUv).r);
  float cloudShadow = texture2D(uCloud, cloudUv + vec2(0.0018, 0.0012)).r;

  vec3 col = base * diffuse * (1.0 - 0.18 * cloudShadow * dayFactor);

  vec3 h = normalize(l + v);
  float spec = pow(max(dot(n, h), 0.0), 54.0);
  col += oceanMask * spec * vec3(1.0, 0.95, 0.82) * 0.40 * dayFactor * (1.0 - cloud);

  vec3 cities = pow(nightTex, vec3(1.3)) * vec3(1.25, 0.95, 0.55);
  col += cities * (1.0 - smoothstep(-0.32, 0.08, ndl)) * 0.72 * (1.0 - 0.65 * cloud);

  vec3 cloudCol = mix(vec3(0.84, 0.90, 0.94), vec3(1.0, 0.99, 0.96), dayFactor);
  col = mix(col, cloudCol * (0.48 + 0.60 * diffuse), cloud * 0.46);

  float fresnel = pow(1.0 - max(dot(n, v), 0.0), 2.9);
  vec3 rimCol = vec3(0.42, 0.84, 0.92);
  if (uBiomeTint > 0.5 && uBiomeTint < 1.5) rimCol = vec3(0.98, 0.76, 0.40);
  else if (uBiomeTint > 1.5 && uBiomeTint < 2.5) rimCol = vec3(0.46, 0.90, 0.58);
  else if (uBiomeTint > 2.5) rimCol = vec3(0.76, 0.93, 1.0);
  col += rimCol * fresnel * 0.45;

  gl_FragColor = vec4(col, 1.0);
}
`;

export const atmosphereVertex = /* glsl */ `
varying vec3 vNormal;
varying vec3 vWorldPos;
void main() {
  vNormal = normalize(mat3(modelMatrix) * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const atmosphereFragment = /* glsl */ `
varying vec3 vNormal;
varying vec3 vWorldPos;
uniform vec3 uColor;
uniform vec3 uSunDir;
void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(cameraPosition - vWorldPos);
  float rim = pow(clamp(0.74 - dot(n, v), 0.0, 1.0), 2.6);
  float sunBoost = 0.62 + 0.45 * smoothstep(-0.3, 0.6, dot(n, normalize(uSunDir)));
  gl_FragColor = vec4(uColor * sunBoost, rim * 0.72);
}
`;

// ============================================================================
// 1. Pelagic Underwater Volume Dome (Beer-Lambert + Mie Forward Sun Scattering)
// ============================================================================
export const oceanDomeVertex = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const oceanDomeFragment = /* glsl */ `
varying vec3 vDir;
uniform float uTime;
uniform vec3 uTopColor;
uniform vec3 uMidColor;
uniform vec3 uDeepColor;
uniform vec3 uSunDir;

float hash1(float n) { return fract(sin(n) * 43758.5453123); }
float noise1(float x) {
  float i = floor(x), f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(hash1(i), hash1(i + 1.0), f);
}
float ridgeFbm(float x) {
  return noise1(x) * 0.55 + noise1(x * 2.13 + 3.7) * 0.28 + noise1(x * 4.6 + 9.2) * 0.17;
}

void main() {
  vec3 d = normalize(vDir);
  vec3 s = normalize(uSunDir);
  float y = d.y;
  float az = atan(d.z, d.x);

  // Rich multi-layered spectral depth strata:
  // abyssal indigo below -> pelagic cobalt -> sunlit cerulean midwater -> luminous aquamarine shallows
  vec3 abyss = uDeepColor * 0.62;
  vec3 col = mix(abyss, uDeepColor, smoothstep(-0.82, -0.22, y));
  col = mix(col, uMidColor, smoothstep(-0.28, 0.16, y));
  col = mix(col, uTopColor, smoothstep(0.08, 0.68, y));
  col = mix(col, mix(uTopColor, vec3(0.76, 0.99, 0.98), 0.52), smoothstep(0.58, 0.96, y));

  // Soft volumetric Mie forward-scattering solar aureole
  float cosSun = max(dot(d, s), 0.0);
  float wideGlow = pow(cosSun, 2.6) * 0.36;
  float tightGlow = pow(cosSun, 14.0) * 0.48;
  col += mix(uTopColor, vec3(0.88, 1.0, 0.97), 0.6) * (wideGlow + tightGlow);

  // Subtle upward-drifting caustic light scatter in the upper water column
  float upperShimmer = sin(az * 6.0 + uTime * 0.25) * cos(y * 10.0 - uTime * 0.18) * 0.5 + 0.5;
  col += uTopColor * upperShimmer * smoothstep(0.05, 0.65, y) * 0.07;

  // Two misty parallax underwater reef-ridge & drop-off silhouettes fading into deep blue haze!
  float farRidge = -0.02 + (ridgeFbm(az * 2.8 + 1.4) - 0.5) * 0.18;
  float nearRidge = -0.10 + (ridgeFbm(az * 4.6 + 8.1) - 0.5) * 0.15;
  float farMask = smoothstep(farRidge + 0.025, farRidge - 0.02, y);
  float nearMask = smoothstep(nearRidge + 0.018, nearRidge - 0.015, y);

  vec3 farSilCol = mix(uMidColor, uDeepColor, 0.58);
  vec3 nearSilCol = mix(uDeepColor, abyss, 0.48);
  col = mix(col, farSilCol, farMask * 0.46);
  col = mix(col, nearSilCol, nearMask * 0.62);

  // Luminous turquoise turbidity mist band right above the distant reef horizon
  float mistBand = exp(-abs(y - 0.01) * 6.5);
  col = mix(col, mix(uMidColor, uTopColor, 0.42), mistBand * 0.24);

  gl_FragColor = vec4(col, 1.0);
}
`;

// ============================================================================
// 2. Overhead Rippling Water Surface (Gerstner Waves + Snell's Window + TIR!)
// ============================================================================
export const waterSurfaceVertex = /* glsl */ `
uniform float uTime;
varying vec3 vWorldPos;
varying vec3 vNormal;

vec3 gerstner(vec2 p, vec2 dir, float steep, float wl, float t, inout vec3 tang, inout vec3 binorm) {
  float k = 6.28318 / wl;
  float c = sqrt(9.8 / k);
  vec2 d = normalize(dir);
  float f = k * (dot(d, p) - c * t);
  float a = steep / k;
  tang += vec3(-d.x * d.x * steep * sin(f), d.x * steep * cos(f), -d.x * d.y * steep * sin(f));
  binorm += vec3(-d.x * d.y * steep * sin(f), d.y * steep * cos(f), -d.y * d.y * steep * sin(f));
  return vec3(d.x * a * cos(f), a * sin(f), d.y * a * cos(f));
}

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vec2 p = wp.xz;
  vec3 tang = vec3(1.0, 0.0, 0.0);
  vec3 binorm = vec3(0.0, 0.0, 1.0);
  vec3 disp = vec3(0.0);
  disp += gerstner(p, vec2(0.85, 0.52), 0.14, 5.2, uTime * 0.75, tang, binorm);
  disp += gerstner(p, vec2(-0.42, 0.90), 0.11, 3.1, uTime * 0.85, tang, binorm);
  disp += gerstner(p, vec2(0.30, -0.95), 0.08, 1.7, uTime * 1.05, tang, binorm);
  disp += gerstner(p, vec2(-0.92, -0.38), 0.06, 0.95, uTime * 1.25, tang, binorm);

  wp.xyz += disp;
  vWorldPos = wp.xyz;
  // Underside normal pointing downward into the water
  vNormal = normalize(cross(tang, binorm));
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const waterSurfaceFragment = /* glsl */ `
uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uTopColor;
uniform vec3 uDeepColor;
varying vec3 vWorldPos;
varying vec3 vNormal;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.04 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  // Smooth domain-warped capillary ripples (organic liquid silk, zero polka-dots!)
  vec2 p = vWorldPos.xz * 0.42;
  vec2 q = vec2(
    fbm(p + vec2(uTime * 0.14, -uTime * 0.09)),
    fbm(p + vec2(-uTime * 0.11, uTime * 0.15) + 4.2)
  );
  float w0 = fbm(p * 1.45 + q * 1.35 + vec2(uTime * 0.18, uTime * 0.12));
  float wx = fbm((p + vec2(0.05, 0.0)) * 1.45 + q * 1.35 + vec2(uTime * 0.18, uTime * 0.12));
  float wz = fbm((p + vec2(0.0, 0.05)) * 1.45 + q * 1.35 + vec2(uTime * 0.18, uTime * 0.12));
  vec3 n = normalize(vNormal + vec3((w0 - wx) * 1.65, 0.0, (w0 - wz) * 1.65));

  vec3 viewToSurf = normalize(vWorldPos - cameraPosition);
  float cosTheta = clamp(dot(-viewToSurf, n), 0.0, 1.0);
  // Organic soft-edged Snell's Window (~48.6 deg critical angle)
  float snellMask = smoothstep(0.50, 0.78, cosTheta + (w0 - 0.5) * 0.16);

  // Luminous sunlit sky & fluid sun-glint veins inside Snell's window
  vec3 skyCol = mix(uTopColor * 1.25, vec3(0.84, 0.99, 1.0), pow(cosTheta, 1.8));
  float sunSpec = pow(max(dot(reflect(viewToSurf, n), -normalize(uSunDir)), 0.0), 34.0);
  float sunCore = pow(max(dot(viewToSurf, normalize(uSunDir)), 0.0), 18.0);
  skyCol += vec3(1.0, 0.98, 0.90) * (sunCore * 1.15 + sunSpec * 0.75);

  // Outside Snell's window: silky liquid-mercury & deep turquoise total internal reflection
  float silk = smoothstep(0.32, 0.78, w0);
  float crest = pow(smoothstep(0.58, 0.88, w0), 2.4);
  vec3 tirCol = mix(uDeepColor * 1.25, uTopColor * 0.92, silk * 0.75);
  tirCol += mix(uTopColor, vec3(0.75, 0.98, 1.0), 0.5) * crest * 0.42;

  vec3 col = mix(tirCol, skyCol, snellMask);

  float dist = length(vWorldPos.xz - cameraPosition.xz);
  float fade = 1.0 - smoothstep(10.0, 26.0, dist);

  gl_FragColor = vec4(col, fade * 0.92);
}
`;

// ============================================================================
// 3. Seamless Volumetric Crepuscular God-Ray Curtains (Organic, view-faded!)
// ============================================================================
export const rayVertex = /* glsl */ `
varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const rayFragment = /* glsl */ `
varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
uniform float uTime;
uniform float uPhase;
uniform vec3 uColor;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

void main() {
  // Smooth bell-curve horizontal feather + grazing-angle fade so plane edges NEVER appear!
  float horiz = pow(sin(vUv.x * 3.14159265), 2.8);
  float vert = smoothstep(0.0, 0.42, vUv.y) * smoothstep(1.0, 0.05, vUv.y);
  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  float facing = pow(abs(dot(normalize(vWorldNormal), viewDir)), 0.9);

  // Domain-warped undulating sunbeams dancing organically with the surface waves
  float warp = noise(vec2(vUv.x * 3.5 + uPhase, vUv.y * 1.4 - uTime * 0.10)) * 0.35;
  float s1 = noise(vec2((vUv.x + warp * 0.18) * 6.5 + uPhase + uTime * 0.11, vUv.y * 0.7 - uTime * 0.06));
  float s2 = noise(vec2((vUv.x - warp * 0.14) * 13.0 - uPhase * 0.7 - uTime * 0.15, vUv.y * 1.1 + uTime * 0.05));
  float ribbons = pow(smoothstep(0.24, 0.86, s1 * 0.62 + s2 * 0.38), 2.0);

  float alpha = horiz * vert * facing * ribbons * 0.23;
  gl_FragColor = vec4(uColor, alpha);
}
`;

// ============================================================================
// 4. Sculpted Hawaiian Sandy Seabed + Sharp RGB Chromatic-Dispersion Caustics
// ============================================================================
export const seabedVertex = /* glsl */ `
varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vElev;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float heightAt(vec2 p) {
  float dune = noise(p * 0.14) * 0.85 + noise(p * 0.34) * 0.32;
  // Natural current-sculpted sand ripples
  float ripple = sin(p.x * 2.4 + noise(p * 0.45) * 3.0) * 0.055;
  // Gently rises around the far perimeter like a natural Hawaiian cove basin
  float bowl = smoothstep(5.5, 16.0, length(p)) * 1.45;
  return dune + ripple + bowl;
}

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  float h = heightAt(wp.xz);
  wp.y += h;

  float e = 0.12;
  float hx = heightAt(wp.xz + vec2(e, 0.0)) - h;
  float hz = heightAt(wp.xz + vec2(0.0, e)) - h;
  vNormal = normalize(vec3(-hx, e, -hz));
  vElev = h;
  vUv = uv;
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const seabedFragment = /* glsl */ `
varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vElev;
uniform float uTime;
uniform vec3 uSandColor;
uniform vec3 uFogColor;
uniform vec3 uSunDir;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

// Organic Fluid Wave-Interference Caustics (5-octave trigonometric refraction — ZERO geometric Voronoi polygons!)
float fluidCaustic(vec2 uv, float t) {
  vec2 p = mod(uv * 6.2831853, 6.2831853) - 250.0;
  vec2 i = p;
  float c = 1.0;
  float inten = 0.0052;
  for (int n = 0; n < 5; n++) {
    float tn = t * (1.0 - (3.5 / float(n + 1)));
    i = p + vec2(
      cos(tn - i.x) + sin(tn + i.y),
      sin(tn - i.y) + cos(tn + i.x)
    );
    c += 1.0 / length(vec2(
      p.x / (sin(i.x + tn) / inten),
      p.y / (cos(i.y + tn) / inten)
    ));
  }
  c /= 5.0;
  c = 1.17 - pow(c, 1.4);
  return clamp(pow(abs(c), 8.0), 0.0, 1.6);
}

// Organic RGB Chromatic-Dispersion Fluid Caustics
vec3 rgbCaustic(vec2 p, float t) {
  vec2 uv1 = p * 0.145 + vec2(t * 0.012, -t * 0.008);
  vec2 uv2 = p * 0.235 - vec2(t * 0.009, t * 0.011);
  vec2 disp = vec2(0.0045, 0.0028);
  float r = fluidCaustic(uv1 + disp, t * 0.42) * 0.68 + fluidCaustic(uv2 + disp, t * 0.34 + 1.9) * 0.42;
  float g = fluidCaustic(uv1,        t * 0.42) * 0.68 + fluidCaustic(uv2,        t * 0.34 + 1.9) * 0.42;
  float b = fluidCaustic(uv1 - disp, t * 0.42) * 0.68 + fluidCaustic(uv2 - disp, t * 0.34 + 1.9) * 0.42;
  return vec3(r, g, b);
}

void main() {
  vec3 n = normalize(vNormal);
  vec3 l = normalize(uSunDir);

  // Fine coral-sand grain + natural volcanic reef patches on elevated ridges
  float grain = noise(vWorldPos.xz * 9.5) * 0.10 - 0.05;
  float fineRipple = sin(vWorldPos.x * 5.2 + noise(vWorldPos.xz * 0.8) * 3.5) * 0.04;
  float rockPatch = smoothstep(0.75, 1.35, vElev + noise(vWorldPos.xz * 0.45) * 0.45);

  vec3 coralSand = uSandColor * (1.0 + grain + fineRipple);
  vec3 reefRock = mix(vec3(0.16, 0.28, 0.30), vec3(0.32, 0.36, 0.28), noise(vWorldPos.xz * 2.2));
  vec3 albedo = mix(coralSand, reefRock, rockPatch * 0.72);

  float diff = max(dot(n, l), 0.0) * 0.75 + 0.35;
  vec3 col = albedo * diff;

  // Project organic prismatic RGB fluid caustics across the sand & reef!
  vec3 caust = rgbCaustic(vWorldPos.xz, uTime);
  col += caust * vec3(0.68, 0.98, 1.0) * (0.95 - 0.30 * rockPatch) * max(dot(n, vec3(0.0, 1.0, 0.0)), 0.0);

  // Beer-Lambert spectral underwater attenuation (red disappears first, leaving luminous turquoise-sapphire depth!)
  float dist = length(vWorldPos - cameraPosition);
  vec3 absorb = exp(-dist * vec3(0.14, 0.058, 0.036));
  col = mix(uFogColor, col * mix(vec3(1.0), absorb, 0.75), clamp(exp(-dist * 0.075), 0.0, 1.0));

  float edgeFade = 1.0 - smoothstep(16.0, 23.0, length(vWorldPos.xz));
  gl_FragColor = vec4(col, edgeFade);
}
`;
