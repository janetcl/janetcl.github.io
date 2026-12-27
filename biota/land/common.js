// Small helpers shared by the land scenes.
import * as THREE from "../three.js";

export const V3 = THREE.Vector3, tau = Math.PI * 2;
export const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
export const smooth = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
export const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export const small = matchMedia("(max-width: 760px), (pointer: coarse)").matches;
export const WORLD = 130; // meters from the middle to the edge

export const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
export function noise(x, y) {
  const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
  return (hash(i, j) * (1 - a) + hash(i + 1, j) * a) * (1 - b) + (hash(i, j + 1) * (1 - a) + hash(i + 1, j + 1) * a) * b;
}

export const NOISE = `float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+17.;a*=.5;}return s;}`;

export const texture = (name, color) => {
  const t = new THREE.TextureLoader().load(new URL("../textures/land/" + name + ".webp", import.meta.url).href);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

export const wind = { value: 0 };

// Haze that warms toward the sun, instead of one flat color. Lit materials only.
export const AIR = `
#ifdef USE_FOG
 float air=1.-exp(-fogDensity*fogDensity*vFogDepth*vFogDepth);
 #if NUM_DIR_LIGHTS > 0
 float toSun=pow(max(dot(normalize(-vViewPosition),directionalLights[0].direction),0.),5.);
 #else
 float toSun=0.;
 #endif
 gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor*mix(vec3(1.),vec3(1.32,1.08,.76),toSun),air);
#endif`;
export function airy(m) {
  const had = m.onBeforeCompile, key = m.customProgramCacheKey;
  m.onBeforeCompile = (s, r) => { had?.call(m, s, r); s.fragmentShader = s.fragmentShader.replace("#include <fog_fragment>", AIR); };
  m.customProgramCacheKey = () => "air" + key.call(m) + had;
  return m;
}
