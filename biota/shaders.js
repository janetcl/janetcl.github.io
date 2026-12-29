// Custom GLSL shaders for Biota
// 1. Clean 3D Earth + Rayleigh Atmosphere
// 2. Physically-inspired Underwater Rendering (inspired by real snorkeling & Avatar: The Way of Water):
//    - Beer-Lambert spectral depth absorption & Mie forward-scattered sunlight dome
//    - Real overhead Gerstner-wave Water Surface with Snell's Window & Fresnel total internal reflection
//    - Sunbeams live in oceanPass.js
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
uniform sampler2D uNext;
uniform float uFade;
uniform float uLights;

void main() {
  vec3 n=normalize(vNormal),v=normalize(cameraPosition-vWorldPos),l=normalize(uSunDir);
  float sun=dot(n,l),mu=clamp(dot(n,v),0.,1.);
  float day=smoothstep(-.14,.17,sun);
  vec3 ground=mix(texture2D(uDay,vUv).rgb,texture2D(uNext,vUv).rgb,uFade)*mix(1.3,1.,uLights);
  float sea=smoothstep(.008,.06,ground.b-ground.r);
  vec3 base=mix(ground,ground*vec3(.52,.81,.91)+vec3(.001,.009,.028),sea);
  // Fixed weather plate and a small, sunward offset for cloud shadows.
  float cloud=smoothstep(mix(.3,.075,uLights),mix(1.15,.89,uLights),texture2D(uCloud,vUv).r);
  float shade=texture2D(uCloud,vUv+vec2(-.0006,.001)).r;
  vec3 col=base*(.026+day*(.1+1.25*max(sun,0.)))*(1.-.36*shade*mix(.4,1.,uLights));
  col+=texture2D(uNight,vUv).rgb*(1.-day)*vec3(.83,.57,.32)*uLights;
  float glint=pow(max(dot(n,normalize(v+l)),0.),145.);
  col+=vec3(.09,.084,.072)*glint*sea*day;
  col=mix(col,vec3(.91,.95,1.)*(.015+day*(.095+.91*max(sun,0.))),cloud*.88);
  float haze=pow(1.-mu,3.);
  col+=vec3(.025,.12,.32)*(.06+day)*(.08+haze);
  col+=vec3(.18,.44,.79)*pow(1.-mu,12.)*day;
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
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
  // Tangent distance from the center in units of Earth radius.
  float altitude=max(0.,length(cross(cameraPosition,v))*.5-1.);
  float light=smoothstep(-.18,.48,dot(n,normalize(uSunDir)));
  float glow=exp(-altitude*210.)*(1.-smoothstep(.012,.021,altitude));
  gl_FragColor=vec4(uColor,glow*(.045+.57*light));
}
`;

// ============================================================================
// 0. The water itself. Every surface in a dive looks through this one function, and
//    distance fades into the same gradient the backdrop is painted with.
// ============================================================================
export const oceanWater = /* glsl */ `
uniform vec3 uTopColor, uMidColor, uDeepColor, uSunDir;
uniform float uWaterAbsorb, uWaterHaze, uAbyss, uSunlit, uReefShade;
uniform vec4 uLamp; // a dive light on the sea floor: position, strength

// Light scattered towards the eye by the water around the lamp, in a tall column.
vec3 lampHaze(vec3 dir, float dist) {
  if (uLamp.w <= 0.0) return vec3(0.0);
  const vec3 tall = vec3(1.0, 0.36, 1.0);
  vec3 q = (cameraPosition - uLamp.xyz) * tall, d = dir * tall;
  float a = dot(d, d), b = dot(d, q) / a, c = dot(q, q) / a;
  float s = 1.0 / sqrt(max(c - b * b, 0.0) + 0.05);
  return vec3(0.30, 0.62, 0.86) * uLamp.w * 0.022 * s * (atan((dist + b) * s) - atan(b * s));
}
vec3 lampOn(vec3 p, vec3 n) {
  if (uLamp.w <= 0.0) return vec3(0.0);
  vec3 to = uLamp.xyz - p;
  float far2 = dot(to, to);
  return vec3(1.0, 0.95, 0.82) * uLamp.w * (0.2 + 0.8 * max(dot(n, to / sqrt(far2)), 0.0)) / (1.0 + 0.55 * far2);
}

vec3 oceanGradient(vec3 d) {
  vec3 s = normalize(uSunDir);
  float y = d.y;
  // abyssal indigo below -> pelagic cobalt -> sunlit cerulean midwater -> luminous aquamarine shallows
  vec3 col = mix(uDeepColor * 0.62, uDeepColor, smoothstep(-0.82, -0.22, y));
  col = mix(col, uMidColor, smoothstep(-0.28, 0.16, y));
  col = mix(col, uTopColor, smoothstep(0.08, 0.68, y));
  col = mix(col, mix(uTopColor, vec3(0.76, 0.99, 0.98), 0.52 * uSunlit), smoothstep(0.58, 0.96, y));

  // Forward-scattered glow around the sun
  float cosSun = max(dot(d, s), 0.0);
  col += uSunlit * mix(uTopColor, vec3(0.88, 1.0, 0.97), 0.6) * (pow(cosSun, 2.6) * 0.36 + pow(cosSun, 14.0) * 0.48);
  // Turbid band along the horizon
  return mix(col, mix(uMidColor, uTopColor, 0.42), exp(-abs(y - 0.01) * 6.5) * 0.24);
}

// Red fades first, then everything fades into the backdrop.
vec3 throughWater(vec3 col, vec3 world) {
  vec3 ray = world - cameraPosition;
  float dist = length(ray);
  vec3 dir = ray / dist;
  vec3 straight = dir;
  dir.y = max(dir.y, uAbyss);
  vec3 absorbed = exp(-dist * uWaterAbsorb * vec3(0.105, 0.042, 0.018));
  return mix(oceanGradient(dir), col * absorbed, exp(-0.0068 * uWaterHaze * dist * dist)) + lampHaze(straight, dist);
}
`;

// ============================================================================
// 1. Pelagic Underwater Volume Dome (Beer-Lambert + Mie Forward Sun Scattering)
// ============================================================================
export const oceanDomeVertex = /* glsl */ `
varying vec3 vDir;
void main() {
  // Centred on the camera, so it sits at the same directions the haze is computed for.
  vDir = position;
  gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
}
`;

export const oceanDomeFragment = /* glsl */ `
varying vec3 vDir;
uniform float uTime;
${oceanWater}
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

  vec3 col = oceanGradient(d);

  // Project surface breaks along the sun direction into the distant haze.
  vec2 beam = (d.xz - y * s.xz / s.y);
  float lane = beam.x + 0.23 * beam.y + 0.008 * sin(uTime * 0.38);
  float streak = ridgeFbm(lane * 23. + 0.1 * uTime);
  float shafts = smoothstep(.42, .82, streak) * exp(-3. * lane * lane);
  col += uTopColor * shafts * smoothstep(-.22, .45, y) * .42 * uSunlit;

  // Subtle upward-drifting caustic light scatter in the upper water column
  float upperShimmer = sin(az * 6.0 + uTime * 0.25) * cos(y * 10.0 - uTime * 0.18) * 0.5 + 0.5;
  col += uTopColor * upperShimmer * smoothstep(0.05, 0.65, y) * 0.07 * uSunlit;

  // Two misty parallax underwater reef-ridge & drop-off silhouettes fading into deep blue haze!
  float farRidge = -0.02 + (ridgeFbm(az * 2.8 + 1.4) - 0.5) * 0.18;
  float nearRidge = -0.10 + (ridgeFbm(az * 4.6 + 8.1) - 0.5) * 0.15;
  float farMask = smoothstep(farRidge + 0.025, farRidge - 0.02, y);
  float nearMask = smoothstep(nearRidge + 0.018, nearRidge - 0.015, y);

  vec3 farSilCol = mix(uMidColor, uDeepColor, 0.58);
  vec3 nearSilCol = mix(uDeepColor, uDeepColor * 0.62, 0.48);
  col = mix(col, farSilCol, farMask * 0.3);
  col = mix(col, nearSilCol, nearMask * 0.34);
  col += lampHaze(d, 32.0);

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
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
uniform float uSunlit, uClear;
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
  vec2 p = vWorldPos.xz * vec2(1.15, 1.85);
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
  float reflected = dot(reflect(viewToSurf, n), vec3(0.,-1.,0.));
  float silk = smoothstep(0.18, 0.88, w0 * .62 + reflected * .65);
  silk *= silk;
  float crest = pow(smoothstep(0.58, 0.88, w0), 2.4);
  vec3 tirCol = mix(uDeepColor * 1.25, uTopColor * 0.92, silk * 0.75);
  tirCol += mix(uTopColor, vec3(0.75, 0.98, 1.0), 0.5) * crest * 0.42;

  vec3 col = mix(tirCol * .62, skyCol, snellMask);

  float dist = length(vWorldPos.xz - cameraPosition.xz);
  float fade = 1.0 - smoothstep(10.0, 26.0, dist);

  col *= mix(0.22, 1.0, uSunlit);
  // A surface further overhead is lost to the water in between.
  gl_FragColor = vec4(col, fade * 0.94 * uClear);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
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

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vNormal = normal;
  vElev = position.y;
  vUv = uv;
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

// The sand itself, for the sea floor and for rock and coral where sand covers them.
// Needs bioFluidCaustic and oceanWater first.
export const sandShading = /* glsl */ `
uniform float uGravelBias;
uniform vec3 uRockTint, uSandColor;
uniform sampler2D uContact, uSandMap, uSandN, uRubble, uRubbleN;
uniform sampler2D uGround; // sand height, rock height, how much is banked
float sandHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float sandNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(sandHash(i), sandHash(i + vec2(1.0, 0.0)), f.x),
    mix(sandHash(i + vec2(0.0, 1.0)), sandHash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}
vec4 groundAt(vec2 p) { return texture2D(uGround, .5 + p / 40.); }

vec3 sandLit(vec2 p, vec3 up, float time) {
  float contact = texture2D(uContact, .5 + p * vec2(1.,-1.) / 32.).a;
  float banked = smoothstep(.02, .10, groundAt(p).b);
  float patches = sandNoise(p * 1.3) * .55 + sandNoise(p * 5.) * .30 + sandNoise(p * 17.) * .15;
  // Fine sand banks against the rocks. Rubble lies beyond it.
  float debris = smoothstep(.40,.79, contact * .42 + patches * .74 + uGravelBias) * (1. - .8 * banked);
  vec2 uv = p * .53 + .035 * vec2(sandNoise(p*.8),sandNoise(p*.77+5.));
  vec2 rubbleUV = p * .79;
  vec3 sand = texture2D(uSandMap,uv).rgb * vec3(3.3,3.9,5.);
  vec3 rubble = texture2D(uRubble,rubbleUV).rgb * vec3(2.3,2.9,3.5);
  vec3 detail = mix(texture2D(uSandN,uv).rgb, texture2D(uRubbleN,rubbleUV).rgb, debris)*2.-1.;
  float ripple = p.x*24. + p.y*4. + sandNoise(p*.96)*6. + 1.2*sin(p.y*2.2);
  vec3 n = normalize(up + vec3(detail.x*.7 + cos(ripple)*.15*(1.-debris)*(1.-.6*banked), 0., detail.y*.7));
  vec3 albedo = mix(uSandColor*sand, mix(uSandColor,uRockTint,.65)*rubble,debris);
  float caust = bioFluidCaustic(p*.16 + vec2(time*.012,-time*.009), time*.45);
  // Rocks hide part of the bright water from the sand at their feet.
  albedo *= 1. - uReefShade * .62 * smoothstep(.12, .95, contact);
  return albedo * (.26 + (max(dot(n,normalize(uSunDir)),0.) * .83 + caust * 1.45) * uSunlit) * vec3(.82,.97,1.)
    + albedo * lampOn(vec3(p.x, uLamp.y - .3, p.y), vec3(0.,1.,0.));
}
`;

export const seabedFragment = /* glsl */ `
varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vElev;
uniform float uTime;
${oceanWater}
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

${sandShading}
void main() {
  vec3 col = sandLit(vWorldPos.xz, vNormal, uTime);
  col = throughWater(col, vWorldPos);

  float edgeFade = 1.0 - smoothstep(16.0, 23.0, length(vWorldPos.xz));
  gl_FragColor = vec4(col, edgeFade);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;
