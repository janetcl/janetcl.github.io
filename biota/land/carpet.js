// Low plants underfoot. A square patch follows the camera and wraps around, so it never ends.
import * as THREE from "../three.js";
import { AIR, NOISE, WORLD, hash, small, tau, texture, wind } from "./common.js?v=1";

let fronds;
const frondPicture = () => {
  const t = texture("frond", true);
  t.addEventListener("dispose", () => (fronds = null));
  return t;
};
const heights = new WeakMap();
export function heightMap(place) {
  if (heights.has(place)) return heights.get(place);
  const n = 320, d = new Uint16Array(n * n);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) d[j * n + i] = THREE.DataUtils.toHalfFloat(place.ground(((i + 0.5) / n - 0.5) * 2 * WORLD, ((j + 0.5) / n - 0.5) * 2 * WORLD));
  const t = new THREE.DataTexture(d, n, n, THREE.RedFormat, THREE.HalfFloatType);
  t.minFilter = t.magFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  t.addEventListener("dispose", () => heights.delete(place));
  heights.set(place, t);
  return t;
}

// kind: "frond" (fern, from photographed fronds), "herb" (paired leaves), "blade" (reeds and horsetails)
// grow: GLSL giving 0 to 1 from w (place on the ground) and y (its height)
export function carpet(place, { kind, count, tile, near = 0, blades = 6, tall, wide, colors, grow, arch = 1 }) {
  const seg = kind === "blade" ? 2 : kind === "frond" ? 4 : 3, pos = [], uv = [], idx = [], which = [];
  for (let b = 0; b < blades; b++) {
    const fern = kind === "frond", a = (b + hash(b, 3) * 0.7) / blades * tau, c = Math.cos(a), s = Math.sin(a), l = 0.65 + hash(b, 9) * 0.45, out = (fern ? 0.55 + hash(b, 5) * 0.55 : 0.25 + hash(b, 5) * 0.75) * arch, first = pos.length / 3;
    for (let i = 0; i <= seg; i++) {
      const t = i / seg, r = out * l * (fern ? t * (0.45 + 0.65 * t) : Math.sin(t * 1.45)), y = l * (Math.sin(t * (kind === "blade" ? 1.4 : fern ? 2.3 : 2.05)) * (kind === "blade" ? 1 : 0.8)), w = kind === "blade" ? wide * (1 - t * 0.92) : wide;
      for (const k of [-1, 1]) { pos.push(c * r - s * w * k, y, s * r + c * w * k); uv.push(k, t); which.push(b, a); }
      if (i) { const p = first + i * 2; idx.push(p - 2, p - 1, p, p - 1, p + 1, p); }
    }
  }
  const g = new THREE.InstancedBufferGeometry(), n = Math.round(count * (small ? 0.35 : 1)), spot = new Float32Array(n * 4);
  g.setIndex(idx);
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute("which", new THREE.Float32BufferAttribute(which, 2)); // number of the frond, and the way it leans
  for (let i = 0; i < n; i++) spot.set([hash(i, 1.7) * tile, hash(i, 5.3) * tile, hash(i, 8.1) * tau, tall[0] + hash(i, 2.9) ** 1.6 * (tall[1] - tall[0])], i * 4);
  g.setAttribute("spot", new THREE.InstancedBufferAttribute(spot, 4));
  g.instanceCount = n;
  const m = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.8, envMapIntensity: 0.5, ...(kind === "frond" && { map: (fronds ||= frondPicture()), alphaTest: 0.46, alphaToCoverage: true }) }), eye = { value: new THREE.Vector3() };
  m.defines = { ["KIND_" + kind.toUpperCase()]: 1, USE_UV: 1 };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { land: { value: heightMap(place) }, eye, wind, ca: { value: new THREE.Color(colors[0]) }, cb: { value: new THREE.Color(colors[1]) } });
    s.vertexShader = s.vertexShader
      .replace("#include <common>", `#include <common>\nattribute vec4 spot;attribute vec2 which;varying vec3 face;varying vec2 tone;uniform sampler2D land;uniform vec3 eye;uniform float wind;varying vec4 leaf;${NOISE}
float growth(vec2 w,float y){${grow}}`)
      .replace("#include <begin_vertex>", `
 const float T=${tile.toFixed(1)};vec2 w=eye.xz+mod(spot.xy-eye.xz+T*.5,T)-T*.5;
 float y=texture2D(land,w/${(WORLD * 2).toFixed(1)}+.5).r,far=length(w-eye.xz);
 float size=spot.w*clamp(growth(w,y),0.,1.2)*(1.-smoothstep(T*.36,T*.5,far))*${near ? `smoothstep(${(near * 0.7).toFixed(1)},${near.toFixed(1)},far)` : "1."};
 float one=h21(vec2(which.x*3.7+1.,spot.z*9.)),two=h21(vec2(which.x*5.3+4.,spot.z*7.)),turn=spot.z+(one-.5)*1.1;
 float cr=cos(turn),sr=sin(turn);vec3 transformed=vec3(cr*position.x+sr*position.z,position.y,cr*position.z-sr*position.x)*size;
 // No two plants alike: each frond has its own length and lean, some are missing
 #ifndef KIND_BLADE
 transformed*=(two<.12?0.:.6+.65*two);transformed.y*=.72+.5*one;
 #endif
 face=normalize(vec3(cos(which.y-turn),1.15,sin(which.y-turn))*vec3(.75,1.,.75));tone=vec2(fbm(w*.06+40.),vn(w*.9));
 float up=position.y*position.y*size;transformed.xz+=vec2(1.,.6)*up*(.16*sin(wind*1.7+w.x*.4+w.y*.3)+.07*sin(wind*4.1+w.x*2.+spot.z*3.));
 transformed+=vec3(w.x,y-.02,w.y);if(size<.03)transformed=vec3(0.,-60.,0.);
 leaf=vec4(uv,fract(spot.z*7.3),far);`);
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform vec3 ca,cb;varying vec4 leaf;varying vec3 face;varying vec2 tone;")
      .replace("#include <map_fragment>", `
 float u=abs(leaf.x),t=leaf.y;
 #ifdef KIND_FROND
 vec2 fu=vec2((leaf.x*.5+.5)*.25+.25*floor(fract(leaf.z*5.7)*3.99),1.-t);vec4 fr=texture2D(map,fu);
 vec2 ax=dFdx(fu)*512.,ay=dFdy(fu)*512.;diffuseColor.a*=fr.a*(1.+.11*clamp(.5*log2(max(dot(ax,ax),dot(ay,ay))),0.,5.));
 #endif
 #ifdef KIND_HERB
 float k=(fract(t*4.-u*.5)-.45)/.46,q=(u-.5)/.5;if(u>.04&&(q*q+k*k>1.||t<.16))discard;
 #endif
 vec3 c=mix(ca,cb,clamp(leaf.z*.6+(tone.x-.5)*1.5+.2,0.,1.));
 #ifdef KIND_FROND
 // A few old brown fronds, and tips that dry first
 c=mix(c,vec3(.34,.2,.09),max(smoothstep(.93,.98,fract(leaf.z*17.3+tone.y))*.8,smoothstep(.75,1.,t)*.22));
 c*=.25+1.5*fr.g;
 #endif
 c*=(.3+.8*smoothstep(0.,.75,t))*(.8+.4*tone.y);
 #ifdef KIND_HERB
 c*=1.+.25*smoothstep(.1,.0,u)-.14*u;
 #endif
 diffuseColor.rgb*=c;`)
      // Lit from above on both faces, so a leaf never turns black
      .replace("#include <normal_fragment_begin>", "vec3 normal=normalize((viewMatrix*vec4(normalize(face),0.)).xyz+normalize(vViewPosition)*.2);vec3 nonPerturbedNormal=normal;")
      .replace("#include <opaque_fragment>", `
 #if NUM_DIR_LIGHTS > 0
 outgoingLight+=diffuseColor.rgb*vec3(.85,.76,.32)*pow(max(dot(normalize(-vViewPosition),directionalLights[0].direction),0.),3.)*(.25+.75*t);
 #endif
 #include <opaque_fragment>`)
      .replace("#include <fog_fragment>", AIR);
  };
  m.customProgramCacheKey = () => ["carpet", kind, tile, near, grow].join();
  const mesh = new THREE.Mesh(g, m);
  mesh.frustumCulled = false;
  mesh.receiveShadow = true;
  mesh.onBeforeRender = (_, __, cam) => eye.value.setFromMatrixPosition(cam.matrixWorld);
  return mesh;
}
