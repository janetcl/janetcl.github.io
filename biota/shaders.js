// Custom GLSL shaders for Biota — Living Children's Picture Book Edition
// 1. Painterly Storybook 3D Earth (gouache coastal turquoise halos, vintage cartography graticule,
//    warm parchment paper tooth, cream clouds, soft sunlit rim)
// 2. Warm Storybook Atmospheric Glow
// 3. Watercolor Underwater Ocean Dome (sun-dappled turquoise-to-cobalt wash with soft painted bands)
// 4. Golden Storybook Sunbeams
// 5. Shimmering Watercolor Seabed Caustics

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
uniform float uBiomeTint; // 0=ocean, 1=safari, 2=rainforest, 3=polar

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

  // Detect oceans vs continents & soft shallow-water coastline glow
  float oceanMask = smoothstep(0.015, 0.12, dayTex.b - dayTex.r);

  // Sample neighbors to create an illustrated turquoise shallow-reef outline around islands & coasts!
  vec2 eps = vec2(0.0028, 0.0056);
  float oN = smoothstep(0.015, 0.12, texture2D(uDay, vUv + vec2(0.0, eps.y)).b - texture2D(uDay, vUv + vec2(0.0, eps.y)).r);
  float oS = smoothstep(0.015, 0.12, texture2D(uDay, vUv - vec2(0.0, eps.y)).b - texture2D(uDay, vUv - vec2(0.0, eps.y)).r);
  float oE = smoothstep(0.015, 0.12, texture2D(uDay, vUv + vec2(eps.x, 0.0)).b - texture2D(uDay, vUv + vec2(eps.x, 0.0)).r);
  float oW = smoothstep(0.015, 0.12, texture2D(uDay, vUv - vec2(eps.x, 0.0)).b - texture2D(uDay, vUv - vec2(eps.x, 0.0)).r);
  float coastRing = clamp(oceanMask * (1.0 - (oN + oS + oE + oW) * 0.25) * 2.2, 0.0, 1.0);

  // Subtle watercolor paper grain & gouache warmth
  float grain = noise(vUv * vec2(260.0, 130.0)) * 0.065 - 0.032;

  // Storybook ocean palette: rich cerulean/teal gouache + luminous seafoam shallows
  vec3 deepStoryOcean = mix(vec3(0.09, 0.34, 0.54), vec3(0.11, 0.48, 0.62), smoothstep(0.15, 0.85, 1.0 - abs(vUv.y - 0.5) * 2.0));
  vec3 paintedOcean = mix(deepStoryOcean, dayTex * vec3(0.75, 1.18, 1.24), 0.38);
  paintedOcean = mix(paintedOcean, vec3(0.42, 0.88, 0.86), coastRing * 0.72);

  // Warm storybook landmasses (sage greens, honey ochres, terracotta peaks)
  vec3 paintedLand = dayTex * vec3(1.18, 1.14, 0.96) + vec3(0.05, 0.04, 0.01);

  vec3 base = mix(paintedLand, paintedOcean, oceanMask) + grain;

  // Delicate vintage storybook cartography graticule lines over oceans!
  float lonLine = smoothstep(0.965, 1.0, abs(cos(vUv.x * 3.14159265 * 24.0)));
  float latLine = smoothstep(0.975, 1.0, abs(cos(vUv.y * 3.14159265 * 12.0)));
  float equator = smoothstep(0.0032, 0.0, abs(vUv.y - 0.5));
  float grid = max(max(lonLine, latLine) * 0.13, equator * 0.22) * oceanMask;
  base = mix(base, vec3(0.96, 0.91, 0.74), grid);

  // Gentle painted wave shimmer lines across tropical oceans
  float waveRipple = smoothstep(0.72, 0.95, sin(vUv.x * 160.0 + sin(vUv.y * 90.0 + uTime * 0.6) * 1.4) * 0.5 + 0.5);
  base += oceanMask * vec3(0.16, 0.42, 0.48) * waveRipple * 0.06;

  // Warm, friendly storybook lighting (no harsh pitch-black dark side!)
  float ndl = dot(n, l);
  float diffuse = smoothstep(-0.45, 0.85, ndl) * 0.68 + 0.46;
  float dayFactor = smoothstep(-0.30, 0.25, ndl);

  vec2 cloudUv = vUv + vec2(uTime * 0.0018, 0.0);
  float cloud = smoothstep(0.18, 0.82, texture2D(uCloud, cloudUv).r);
  float cloudShadow = texture2D(uCloud, cloudUv + vec2(0.0018, 0.0012)).r;

  vec3 col = base * diffuse * (1.0 - 0.16 * cloudShadow * dayFactor);

  // Warm golden sunlit glint on the ocean
  vec3 h = normalize(l + v);
  float spec = pow(max(dot(n, h), 0.0), 42.0);
  col += oceanMask * spec * vec3(1.0, 0.94, 0.78) * 0.36 * dayFactor * (1.0 - cloud);

  // Cozy golden lantern city twinkle on dusk side
  vec3 cities = pow(nightTex, vec3(1.3)) * vec3(1.25, 0.95, 0.55);
  col += cities * (1.0 - smoothstep(-0.32, 0.08, ndl)) * 0.72 * (1.0 - 0.65 * cloud);

  // Fluffy warm cream-painted clouds
  vec3 cloudCol = mix(vec3(0.84, 0.90, 0.94), vec3(1.0, 0.98, 0.92), dayFactor);
  col = mix(col, cloudCol * (0.48 + 0.60 * diffuse), cloud * 0.48);

  // Soft storybook rim light
  float fresnel = pow(1.0 - max(dot(n, v), 0.0), 2.8);
  vec3 rimCol = vec3(0.45, 0.88, 0.92);
  if (uBiomeTint > 0.5 && uBiomeTint < 1.5) rimCol = vec3(0.98, 0.76, 0.40);
  else if (uBiomeTint > 1.5 && uBiomeTint < 2.5) rimCol = vec3(0.46, 0.90, 0.58);
  else if (uBiomeTint > 2.5) rimCol = vec3(0.76, 0.93, 1.0);
  col += rimCol * fresnel * 0.48;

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
  float rim = pow(clamp(0.74 - dot(n, v), 0.0, 1.0), 2.5);
  float sunBoost = 0.62 + 0.45 * smoothstep(-0.3, 0.6, dot(n, normalize(uSunDir)));
  gl_FragColor = vec4(uColor * sunBoost, rim * 0.72);
}
`;

// ---- Luminous Watercolor Underwater Ocean Dome ----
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

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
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
  vec3 d = normalize(vDir);
  float y = d.y;

  // Soft watercolor wash bands from sunlit turquoise zenith to cozy cobalt seabed
  vec3 col = mix(uDeepColor, uMidColor, smoothstep(-0.62, 0.14, y));
  col = mix(col, uTopColor, smoothstep(0.08, 0.88, y));

  // Subtle paper-tooth gouache wash texture
  float angle = atan(d.z, d.x);
  float wash = noise(vec2(angle * 4.5, y * 7.0 + uTime * 0.05)) * 0.06;
  col += vec3(0.05, 0.14, 0.16) * wash;

  // Sunlit golden-aqua rippled water surface overhead
  if (y > 0.15) {
    vec2 proj = d.xz / max(y, 0.22);
    float w1 = noise(proj * 3.0 + vec2(uTime * 0.32, -uTime * 0.20));
    float w2 = noise(proj * 6.0 - vec2(uTime * 0.26, uTime * 0.35));
    float ripple = smoothstep(0.42, 0.88, w1 * 0.6 + w2 * 0.4);
    float sunDisc = pow(smoothstep(0.30, 1.0, y), 2.8);
    col += vec3(0.68, 0.98, 0.94) * sunDisc * (0.34 + 0.52 * ripple);
  }

  // Painted underwater sun-shafts in mid-water
  float shafts = pow(0.5 + 0.5 * sin(angle * 6.0 + uTime * 0.22 + sin(angle * 2.5)), 3.2);
  float band = smoothstep(-0.25, 0.32, y) * (1.0 - smoothstep(0.45, 0.95, y));
  col += vec3(0.28, 0.72, 0.74) * shafts * band * 0.24;

  gl_FragColor = vec4(col, 1.0);
}
`;

// ---- Golden-Aqua Storybook Sunbeams ----
export const rayVertex = /* glsl */ `
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;
void main() {
  vUv = uv;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vViewDir = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}
`;

export const rayFragment = /* glsl */ `
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;
uniform float uTime;
uniform float uPhase;
uniform vec3 uColor;
void main() {
  float edge = pow(abs(dot(vNormal, vViewDir)), 1.5);
  float vertical = smoothstep(0.0, 0.24, vUv.y) * smoothstep(1.0, 0.14, vUv.y);
  float shimmer = 0.68 + 0.32 * sin(uTime * 0.75 + uPhase + vUv.x * 10.0);
  float alpha = edge * vertical * shimmer * 0.13;
  gl_FragColor = vec4(uColor, alpha);
}
`;

// ---- Watercolor Sandy Reef Floor & Caustics ----
export const seabedVertex = /* glsl */ `
varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vNormal;
void main() {
  vUv = uv;
  vNormal = normalize(mat3(modelMatrix) * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const seabedFragment = /* glsl */ `
varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vNormal;
uniform float uTime;
uniform vec3 uSandColor;
uniform vec3 uFogColor;

float causticLayer(vec2 p, float t) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float minDist = 1.0;
  for (int x = -1; x <= 1; x++) {
    for (int y = -1; y <= 1; y++) {
      vec2 n = vec2(float(x), float(y));
      vec2 seed = i + n;
      vec2 o = fract(sin(vec2(dot(seed, vec2(127.1, 311.7)), dot(seed, vec2(269.5, 183.3)))) * 43758.5453);
      o = 0.5 + 0.42 * sin(t + 6.2831 * o);
      float d = length(n + o - f);
      minDist = min(minDist, d);
    }
  }
  return pow(clamp(minDist, 0.0, 1.0), 2.8);
}

void main() {
  vec2 p = vWorldPos.xz * 0.52;
  float c1 = causticLayer(p + vec2(uTime * 0.08, 0.0), uTime * 1.1);
  float c2 = causticLayer(p * 1.32 - vec2(0.0, uTime * 0.06), uTime * 0.85 + 2.1);
  float caustic = smoothstep(0.08, 0.62, (c1 + c2) * 0.85);

  float sandRipple = 0.93 + 0.07 * sin(vWorldPos.x * 2.5 + sin(vWorldPos.z * 1.4) * 1.2);
  vec3 col = uSandColor * sandRipple;
  col += vec3(0.62, 0.95, 0.90) * caustic * 0.46;

  float dist = length(vWorldPos.xz);
  float fog = smoothstep(4.8, 17.5, dist);
  col = mix(col, uFogColor, fog);

  gl_FragColor = vec4(col, 1.0 - smoothstep(13.5, 19.5, dist));
}
`;
