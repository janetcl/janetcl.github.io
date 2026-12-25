// A place on land you can walk through. Answers to the same calls as DiveScene, so app.js can treat them alike.
import * as THREE from "../three.js";
import { GLTFLoader } from "../GLTFLoader.js";
import { MeshoptDecoder } from "../meshopt_decoder.module.js";
import { clone as cloneSkinned } from "../SkeletonUtils.js";
import { autoRig, Walker } from "./gait.js?v=1";
import { LAND_SPECIES } from "./lands.js?v=1";

const V3 = THREE.Vector3, tau = Math.PI * 2;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const smooth = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const small = matchMedia("(max-width: 760px), (pointer: coarse)").matches;
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const files = new Map();
const glb = (url) => files.get(url) || (files.set(url, loader.loadAsync(new URL("../models/land/" + url + ".glb", import.meta.url).href)), files.get(url));

const SUN = new V3(-0.8, 0.5, 0.3).normalize(), HAZE = new THREE.Color("#c9cbb8"), WORLD = 130, WATER = -0.62;

// ---------- the ground ----------
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
function noise(x, y) {
  const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
  return (hash(i, j) * (1 - a) + hash(i + 1, j) * a) * (1 - b) + (hash(i, j + 1) * (1 - a) + hash(i + 1, j + 1) * a) * b;
}
const riverX = (z) => 27 + Math.sin(z * 0.045) * 9 + Math.sin(z * 0.017 + 1) * 8;
const riverGap = (x, z) => Math.abs(x - riverX(z));
export function groundAt(x, z) {
  const bank = smooth(2.5, 11, riverGap(x, z)), far = smooth(60, 125, Math.hypot(x, z));
  return -1.5 + bank * 1.5 + (noise(x * 0.045, z * 0.045) - 0.5) * 1.1 * bank + (noise(x * 0.19 + 7, z * 0.19) - 0.5) * 0.22 + far * far * 7 * (0.4 + noise(x * 0.02, z * 0.02 + 4));
}

const texture = (name, repeat, color) => {
  const t = new THREE.TextureLoader().load(new URL("../textures/land/" + name + ".webp", import.meta.url).href);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = 8;
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

const NOISE = `float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+17.;a*=.5;}return s;}`;

function makeSky() {
  return new THREE.Mesh(
    new THREE.SphereGeometry(900, 40, 24),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { sun: { value: SUN }, haze: { value: HAZE }, time: { value: 0 } },
      vertexShader: "varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `varying vec3 d;uniform vec3 sun,haze;uniform float time;${NOISE}
void main(){vec3 v=normalize(d);float h=max(v.y,0.),s=max(dot(v,sun),0.);
 vec3 c=mix(haze,vec3(.32,.5,.69),smoothstep(.0,.42,h));c=mix(c,vec3(.15,.31,.55),smoothstep(.3,1.,h));
 c+=vec3(1.,.72,.42)*pow(s,7.)*.34;
 vec2 p=v.xz/(h+.13)*.62+time*.003;float f=fbm(p*1.25),g=fbm(p*1.25+sun.xz*.22);
 float k=smoothstep(.46,.72,f)*smoothstep(.02,.2,h);vec3 lit=mix(vec3(.66,.66,.7),vec3(1.08,1.,.9),clamp(.62+(f-g)*3.2,0.,1.));
 c=mix(c,lit,k*.88);c+=vec3(1.,.86,.62)*(pow(s,420.)*5.*(1.-k*.8)+pow(s,48.)*.24);
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`,
    })
  );
}

function makeGround() {
  const n = small ? 150 : 220, g = new THREE.PlaneGeometry(WORLD * 2, WORLD * 2, n, n).rotateX(-Math.PI / 2), p = g.attributes.position;
  // Tighter triangles near the middle, where people walk
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i) / WORLD, z = p.getZ(i) / WORLD;
    x = Math.sign(x) * Math.abs(x) ** 1.35 * WORLD;
    z = Math.sign(z) * Math.abs(z) ** 1.35 * WORLD;
    p.setXYZ(i, x, groundAt(x, z), z);
  }
  g.computeVertexNormals();
  const uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 3.4, p.getZ(i) / 3.4);
  const m = new THREE.MeshStandardMaterial({ map: texture("litter", 1, true), normalMap: texture("litter-n", 1), roughness: 0.96, envMapIntensity: 0.5 });
  const mud = texture("mud", 1, true), moss = texture("moss", 1, true);
  m.onBeforeCompile = (s) => {
    s.uniforms.mud = { value: mud };
    s.uniforms.moss = { value: moss };
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 wp;").replace("#include <begin_vertex>", "#include <begin_vertex>\nwp=position;");
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", `#include <common>\nvarying vec3 wp;uniform sampler2D mud,moss;float wet;${NOISE}`)
      .replace("#include <map_fragment>", `
 vec2 q=vMapUv,r=vec2(q.x*.31-q.y*.17,q.x*.17+q.y*.31);
 vec3 li=mix(texture2D(map,q).rgb,texture2D(map,r).rgb,.45),mo=mix(texture2D(moss,q*.9).rgb,texture2D(moss,r*1.1).rgb,.45),mu=mix(texture2D(mud,q*.7).rgb,texture2D(mud,r).rgb,.4);
 float a=fbm(wp.xz*.11),b=fbm(wp.xz*.55+9.);
 li*=vec3(.62,.55,.45);mo*=vec3(.62,.72,.44);mu*=vec3(.95,.78,.58);
 wet=smoothstep(.05,-.55,wp.y+(b-.5)*.5);float trail=smoothstep(.56,.7,fbm(wp.xz*.07+31.)+(b-.5)*.18);
 vec3 c=mix(li,mo,smoothstep(.36,.62,a+(b-.5)*.5));c=mix(c,mu*1.05,max(trail*.75,wet));
 c*=mix(1.,.5,smoothstep(-.2,-.62,wp.y));c*=.8+.4*a;
 diffuseColor.rgb*=c;`)
      .replace("#include <roughnessmap_fragment>", "float roughnessFactor=mix(roughness,.42,smoothstep(-.25,-.58,wp.y));");
  };
  const mesh = new THREE.Mesh(g, m);
  mesh.receiveShadow = true;
  return mesh;
}

function makeRiver() {
  const g = new THREE.PlaneGeometry(WORLD * 2, WORLD * 2, 1, 1).rotateX(-Math.PI / 2);
  const m = new THREE.MeshStandardMaterial({ color: "#3b4335", roughness: 0.09, metalness: 0, transparent: true, opacity: 0.86, envMapIntensity: 1.25 });
  m.onBeforeCompile = (s) => {
    s.uniforms.time = m.userData.time;
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 wp;").replace("#include <begin_vertex>", "#include <begin_vertex>\nwp=position;");
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", `#include <common>\nvarying vec3 wp;uniform float time;${NOISE}`)
      .replace("#include <normal_fragment_maps>", `
 vec2 w=wp.xz;float e=.05;vec2 f1=w*1.1+vec2(.1,.35)*time,f2=w*3.1-vec2(.2,.5)*time;
 float n0=fbm(f1)+.35*vn(f2),nx=fbm(f1+vec2(e,0.))+.35*vn(f2+vec2(e,0.)),nz=fbm(f1+vec2(0.,e))+.35*vn(f2+vec2(0.,e));
 float fade=1./(1.+length(vViewPosition)*.05);
 normal=normalize((viewMatrix*vec4(normalize(vec3((n0-nx)/e*.09*fade,1.,(n0-nz)/e*.09*fade)),0.)).xyz);`);
  };
  m.userData.time = { value: 0 };
  const mesh = new THREE.Mesh(g, m);
  mesh.position.y = WATER;
  mesh.receiveShadow = true;
  return mesh;
}

// ---------- plants ----------
const wind = { value: 0 };
function leafy(material, height, bend) {
  const m = material.clone(), cut = m.transparent || m.alphaTest > 0;
  if (cut) Object.assign(m, { transparent: false, alphaTest: 0.42, side: THREE.DoubleSide, depthWrite: true });
  m.normalMap = null;
  m.metalness = 0;
  m.roughness = cut ? 0.72 : 0.92;
  m.envMapIntensity = 0.55;
  m.onBeforeCompile = (s) => {
    s.uniforms.wind = wind;
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nuniform float wind;").replace(
      "#include <begin_vertex>",
      `#include <begin_vertex>
 #ifdef USE_INSTANCING
 vec2 at=vec2(instanceMatrix[3][0],instanceMatrix[3][2]);
 #else
 vec2 at=vec2(0.);
 #endif
 float up=clamp(position.y/${height.toFixed(2)},0.,1.);
 float sw=sin(wind*1.3+at.x*.35+at.y*.21)+.5*sin(wind*2.9+position.x*1.7+at.y);
 transformed.xz+=vec2(1.,.55)*sw*up*up*${bend.toFixed(3)};`
    );
    if (cut)
      // Light coming through the leaves when the sun is behind them
      s.fragmentShader = s.fragmentShader.replace(
        "#include <opaque_fragment>",
        `#if NUM_DIR_LIGHTS > 0
 float thru=pow(max(dot(normalize(-vViewPosition),directionalLights[0].direction),0.),3.);
 outgoingLight+=diffuseColor.rgb*vec3(1.05,.98,.5)*(thru*.7+.05);
 #endif
 #include <opaque_fragment>`
      );
  };
  m.customProgramCacheKey = () => "leaf" + cut + height + bend;
  return m;
}

// One model, planted many times. spots: [x, z, height in meters, turn, (sink)]
async function plant(name, spots, { bend = 0.05, shadow = true, tint } = {}) {
  const src = await glb("plants/" + name), group = new THREE.Group();
  src.scene.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(src.scene), tall = box.max.y - box.min.y, cx = (box.max.x + box.min.x) / 2, cz = (box.max.z + box.min.z) / 2;
  const fix = new THREE.Matrix4().makeScale(1 / tall, 1 / tall, 1 / tall).multiply(new THREE.Matrix4().makeTranslation(-cx, -box.min.y, -cz)), M = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new V3(0, 1, 0), c = new THREE.Color();
  src.scene.traverse((o) => {
    if (!o.isMesh) return;
    const g = unpack(o.geometry).applyMatrix4(new THREE.Matrix4().multiplyMatrices(fix, o.matrixWorld));
    const m = leafy(o.material, 1, bend);
    // Planted in nine beds, so the ones behind you cost nothing
    const beds = new Map(), side = (v) => (v < -14 ? 0 : v > 14 ? 2 : 1);
    for (const s of spots) { const k = side(s[0]) * 3 + side(s[1]); beds.set(k, [...(beds.get(k) || []), s]); }
    for (const bed of beds.values()) {
    const mesh = new THREE.InstancedMesh(g, m, bed.length);
    bed.forEach(([x, z, h, r, sink = 0], i) => {
      mesh.setMatrixAt(i, M.compose(new V3(x, groundAt(x, z) - 0.04 - sink, z), q.setFromAxisAngle(up, r), new V3(h, h, h)));
      const k = 0.78 + hash(x, z) * 0.4;
      mesh.setColorAt(i, c.setRGB(k * (tint?.[0] ?? 1), k * (tint?.[1] ?? 1), k * (tint?.[2] ?? 1)));
    });
    mesh.castShadow = shadow;
    mesh.receiveShadow = true;
    mesh.computeBoundingSphere();
    mesh.boundingSphere.radius += 1.5; // room for the wind
    group.add(mesh);
    }
  });
  return group;
}

// Compressed files keep positions as small integers; moving them needs plain numbers.
function unpack(source) {
  const g = new THREE.BufferGeometry();
  if (source.index) g.setIndex(source.index.clone());
  for (const n of ["position", "normal", "uv", "color", "skinIndex", "skinWeight"]) {
    const a = source.attributes[n];
    if (!a) continue;
    if (n === "skinIndex") { g.setAttribute(n, a.clone()); continue; }
    const k = a.itemSize, out = new Float32Array(a.count * k);
    for (let i = 0; i < a.count; i++) for (let j = 0; j < k; j++) out[i * k + j] = a.getComponent(i, j);
    g.setAttribute(n, new THREE.BufferAttribute(out, k));
  }
  if (!g.attributes.normal) smoothNormals(g);
  return g;
}
// Shares normals between points that sit in the same place, so seams don't show.
function smoothNormals(g) {
  g.computeVertexNormals();
  const p = g.attributes.position, n = g.attributes.normal, at = new Map(), v = new V3();
  g.computeBoundingBox();
  const s = 4000 / g.boundingBox.getSize(v).length(), key = (i) => Math.round(p.getX(i) * s) + "," + Math.round(p.getY(i) * s) + "," + Math.round(p.getZ(i) * s);
  for (let i = 0; i < p.count; i++) { const k = key(i), e = at.get(k) || at.set(k, new V3()).get(k); e.add(v.fromBufferAttribute(n, i)); }
  for (let i = 0; i < p.count; i++) { v.copy(at.get(key(i))).normalize(); n.setXYZ(i, v.x, v.y, v.z); }
}

// A picture of a tree, for the forest behind the forest
async function treePicture(renderer, name, light) {
  const src = await glb("plants/" + name), scene = new THREE.Scene(), o = src.scene.clone();
  o.traverse((m) => { if (m.isMesh) { m.material = m.material.clone(); if (m.material.transparent || m.material.alphaTest) Object.assign(m.material, { transparent: false, alphaTest: 0.35, side: THREE.DoubleSide }); m.material.normalMap = null; m.material.metalness = 0; } });
  scene.add(o, new THREE.HemisphereLight("#cfd8dc", "#4a4630", 2.4 * light));
  const sun = new THREE.DirectionalLight("#ffe0b0", 1.7 * light);
  sun.position.set(-1, 1.4, 0.8);
  scene.add(sun);
  o.updateMatrixWorld(true);
  const b = new THREE.Box3().setFromObject(o), c = b.getCenter(new V3()), s = b.getSize(new V3()), w = Math.max(s.x, s.z) * 0.52, h = s.y * 0.5;
  const cam = new THREE.OrthographicCamera(-w, w, h, -h, 0.1, s.length() * 4);
  cam.position.set(c.x, c.y, c.z + s.length() * 1.5);
  cam.lookAt(c);
  const rt = new THREE.WebGLRenderTarget(256, 512, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, samples: 4, type: THREE.HalfFloatType });
  const was = [renderer.getRenderTarget(), renderer.getClearAlpha(), renderer.getClearColor(new THREE.Color())];
  renderer.setRenderTarget(rt);
  renderer.setClearColor(0x2c3520, 0);
  renderer.clear();
  renderer.render(scene, cam);
  renderer.setRenderTarget(was[0]);
  renderer.setClearColor(was[2], was[1]);
  return { map: rt.texture, ratio: w / h };
}

function farForest(pic, spots) {
  const g = new THREE.PlaneGeometry(pic.ratio, 1).translate(0, 0.5, 0);
  const m = new THREE.MeshBasicMaterial({ map: pic.map, alphaTest: 0.36, side: THREE.DoubleSide });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace(
      "#include <project_vertex>",
      `vec4 base=modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float sx=length(instanceMatrix[0].xyz),sy=length(instanceMatrix[1].xyz);
 vec3 to=cameraPosition-base.xyz;vec3 side=normalize(vec3(to.z,0.,-to.x));
 vec4 mvPosition=viewMatrix*vec4(base.xyz+side*transformed.x*sx+vec3(0.,transformed.y*sy,0.),1.);gl_Position=projectionMatrix*mvPosition;`
    );
  };
  const mesh = new THREE.InstancedMesh(g, m, spots.length), M = new THREE.Matrix4(), c = new THREE.Color();
  spots.forEach(([x, z, h], i) => {
    M.makeScale((hash(x, z) > 0.5 ? 1 : -1) * h, h, h).setPosition(x, groundAt(x, z) - 0.4, z);
    mesh.setMatrixAt(i, M);
    mesh.setColorAt(i, c.setScalar(0.7 + hash(z, x) * 0.5));
  });
  mesh.frustumCulled = false;
  return mesh;
}

// ---------- animals ----------
async function animalSource(sp) {
  const src = await glb(sp.model);
  if (src.ready) return src;
  const inner = new THREE.Group();
  inner.add(src.scene);
  inner.rotation.y = sp.yaw;
  if (src.animations[0] && (sp.clipRest || sp.flies)) {
    const mixer = new THREE.AnimationMixer(src.scene);
    mixer.clipAction(src.animations[0]).play();
    mixer.setTime(sp.flies ? src.animations[0].duration * 0.5 : 0);
  }
  const bounds = () => {
    inner.updateMatrixWorld(true);
    const b = new THREE.Box3(), v = new V3();
    src.scene.traverse((o) => { if (o.isMesh) for (let i = 0; i < o.geometry.attributes.position.count; i += 3) b.expandByPoint(o.getVertexPosition(i, v).applyMatrix4(o.matrixWorld)); });
    return b;
  };
  src.scene.traverse((o) => {
    if (!o.isMesh) return;
    if (!o.geometry.attributes.normal) smoothNormals(o.geometry);
    const m = (o.material = o.material.clone());
    m.metalness = 0;
    m.metalnessMap = null;
    m.roughness = Math.max(0.62, m.roughness || 0.8);
    m.envMapIntensity = 0.8;
    if (o.geometry.attributes.color) m.vertexColors = true;
    if (sp.flies) m.side = THREE.DoubleSide;
  });
  let b = bounds();
  const s = b.getSize(new V3());
  inner.scale.setScalar(sp.length / (sp.span ? s.z : s.x));
  b = bounds();
  const c = b.getCenter(new V3());
  inner.position.set(-c.x, sp.flies ? -c.y : -b.min.y, -c.z);
  src.root = new THREE.Group();
  src.root.add(inner);
  src.root.updateMatrixWorld(true);
  if (sp.rig) {
    const root = new THREE.Group(), meshes = [];
    src.scene.traverse((o) => o.isMesh && meshes.push(o));
    for (const o of meshes) root.add(autoRig(new THREE.Mesh(unpack(o.geometry).applyMatrix4(o.matrixWorld), o.material), sp.rig));
    src.root = root;
  }
  src.ready = true;
  return src;
}

class Animal {
  constructor(sp, src, i, scene) {
    this.sp = sp;
    this.i = i;
    this.size = 0.88 + hash(i + 3, sp.length) * 0.16;
    if (sp.count === 1 || i === 0) this.size = 1;
    this.wrapper = new THREE.Group();
    this.frame = new THREE.Group();
    this.model = cloneSkinned(src.root);
    this.frame.add(this.model);
    this.wrapper.add(this.frame);
    this.model.traverse((o) => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; o.frustumCulled = false; } });
    scene.add(this.wrapper);
    // Several meshes can each carry a copy of the skeleton, so each gets its own walker.
    const roots = sp.rig ? [...this.model.children] : [this.model];
    if (!sp.flies) this.walkers = roots.map(() => new Walker(this.frame, sp));
    if (sp.rig && roots.length > 1) this.share(roots);
    this.wrapper.scale.setScalar(this.size);
    if (sp.flies || sp.display) {
      this.mixer = new THREE.AnimationMixer(this.model);
      this.clip = src.animations[0];
      this.action = this.mixer.clipAction(this.clip);
    }
    const a = hash(i, sp.length + 5) * tau;
    this.yaw = a;
    this.speed = 0;
    this.wait = hash(i + 9, sp.length) * 9;
    this.state = "idle";
    this.pos = this.wrapper.position;
    if (sp.flies) {
      this.orbit = { r: 26 + i * 13, h: 13 + i * 5, a: a + i * 2, w: (0.075 - i * 0.012) * (i % 2 ? -1 : 1), x: -6 + i * 7, z: -12 - i * 6 };
      this.t = hash(i, 2) * 6;
    } else {
      const d = i ? (sp.herd || 5) * (0.55 + 0.4 * hash(i, 8)) : 0;
      this.pos.set(sp.home[0] + Math.cos(i * 2.4) * d, 0, sp.home[1] + Math.sin(i * 2.4) * d);
      this.goal = this.pos.clone();
    }
  }
  share(roots) {
    // Point every mesh at the first skeleton
    const first = roots[0];
    roots.slice(1).forEach((m) => { m.bind(first.skeleton, m.bindMatrix); m.remove(...m.children); });
    this.walkers = [new Walker(this.frame, this.sp)];
  }
}

const HINT = new V3();
export class LandScene {
  constructor() {
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(HAZE, 0.0088);
    this.camera = new THREE.PerspectiveCamera(58, 1, 0.08, 1200);
    this.sky = makeSky();
    this.scene.add(this.sky);
    this.sun = new THREE.DirectionalLight("#ffdcae", 4.1);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.setScalar(small ? 1536 : 3072);
    const c = this.sun.shadow.camera;
    c.left = c.bottom = -34; c.right = c.top = 34; c.near = 1; c.far = 170;
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.05;
    this.scene.add(this.sun, this.sun.target, new THREE.HemisphereLight("#b9cde0", "#6a5838", 1.55));
    this.actors = [];
    this.keys = new Set();
    this.ray = new THREE.Raycaster();
    this.hovered = null;
    this.drift = 0;
    this.speed = new V3();
    this.resetView();
  }

  async load(site, renderer) {
    this.site = site;
    if (!this.built) this.built = this.build(renderer);
    await this.built;
    this.resetView();
  }

  async build(renderer) {
    const pm = new THREE.PMREMGenerator(renderer), env = new THREE.Scene(), sky = makeSky();
    sky.scale.setScalar(0.1);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(80, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#4b4630" }));
    floor.position.y = -4;
    env.add(sky, floor);
    this.scene.environment = pm.fromScene(env, 0.02, 0.1, 200).texture;
    this.scene.environmentIntensity = 0.62;
    pm.dispose();
    this.ground = makeGround();
    this.river = makeRiver();
    this.scene.add(this.ground, this.river);

    let seed = 11;
    const R = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const open = (x, z) => Math.hypot(x * 0.86, z) + (noise(x * 0.06 + 3, z * 0.06) - 0.5) * 22; // how far out of the clearing
    const scatter = (n, r0, r1, size, ok, gap = 0) => {
      const out = [];
      for (let k = 0; k < n * 14 && out.length < n; k++) {
        const a = R() * tau, r = Math.sqrt(r0 * r0 + R() * (r1 * r1 - r0 * r0)), x = Math.cos(a) * r, z = Math.sin(a) * r;
        if (groundAt(x, z) < WATER + 0.12 || !ok(x, z) || (gap && out.some((o) => Math.hypot(o[0] - x, o[1] - z) < gap))) continue;
        out.push([x, z, size[0] + R() * (size[1] - size[0]), R() * tau]);
      }
      return out;
    };
    const near = small ? 0.42 : 1, wood = (x, z) => open(x, z) > 34, edge = (x, z) => open(x, z) > 27, bank = (x, z) => riverGap(x, z) < 11 && riverGap(x, z) > 5.6;
    this.trunks = [];
    const trees = (list) => (this.trunks.push(...list), list);
    const add = (p) => p.then((o) => this.scene.add(o));
    await Promise.all([
      add(plant("cypress", trees([...scatter(small ? 16 : 30, 24, 62, [17, 27], wood, 6), ...scatter(9, 20, 60, [15, 22], bank, 9)]), { bend: 0.012, tint: [0.74, 0.7, 0.6] })),
      add(plant("conifer", trees(scatter(small ? 18 : 34, 26, 66, [11, 21], wood, 4.5)), { bend: 0.014, tint: [0.62, 0.78, 0.6] })),
      add(plant("canopy", trees(scatter(small ? 3 : 7, 30, 60, [15, 21], wood, 13)), { bend: 0.008, tint: [0.74, 0.74, 0.6] })),
      add(plant("palm", trees(scatter(small ? 10 : 18, 18, 48, [3.6, 7.5], edge, 4)), { bend: 0.03, tint: [0.78, 0.86, 0.6] })),
      add(plant("fern", scatter(720 * near, 2, 46, [0.45, 1.0], (x, z) => noise(x * 0.12, z * 0.12) > 0.47 || edge(x, z)), { bend: 0.07, shadow: !small, tint: [0.42, 0.48, 0.32] })),
      add(plant("fern2", scatter(420 * near, 6, 50, [0.6, 1.25], (x, z) => noise(x * 0.1 + 5, z * 0.1) > 0.5), { bend: 0.06, shadow: !small, tint: [0.8, 0.92, 0.62] })),
      add(plant("groundpalm", scatter(130 * near, 14, 52, [0.9, 1.9], (x, z) => open(x, z) > 21, 1.8), { bend: 0.05, tint: [1.25, 1.35, 1.0] })),
      add(plant("broadleaf", scatter(110 * near, 10, 48, [0.6, 1.5], (x, z) => open(x, z) > 17 || bank(x, z), 1.2), { bend: 0.05, tint: [0.62, 0.72, 0.5] })),
      add(plant("log", [[-5.5, 4, 0.75, 0.6], [12, -10, 0.9, 2.1], [-16, -22, 1.1, 4], [19.5, 12, 0.95, 1.2]].slice(0, small ? 3 : 4), { bend: 0 })),
      add(plant("rock", scatter(16, 8, 40, [0.25, 0.8], () => true, 4).map((s) => [...s, s[2] * 0.3]), { bend: 0, tint: [0.62, 0.58, 0.5] })),
    ]);
    const pics = await Promise.all([["cypress", 0.72], ["conifer", 0.62], ["canopy", 0.7]].map(([n, l]) => treePicture(renderer, n, l)));
    [[260, 14, 27], [330, 11, 22], [110, 14, 21]].forEach(([n, a, b], i) => this.scene.add(farForest(pics[i], scatter(n * (small ? 0.7 : 1), 56, 124, [a, b], () => true, 0))));

    const made = await Promise.all(this.site.species.map(async ({ id }) => {
      const sp = LAND_SPECIES[id], src = await animalSource(sp);
      return Array.from({ length: small && sp.count > 3 ? sp.count - 1 : sp.count }, (_, i) => new Animal(sp, src, i, this.scene));
    }));
    this.actors = made.flat();
    for (let i = 0; i < 40; i++) this.update(1 / 20);
    renderer.compile(this.scene, this.camera);
  }

  // ---------- looking and walking ----------
  resetView() {
    this.pos = new V3(-1.5, 0, 22);
    this.yaw = 0.1; // 0 looks along -z
    this.pitch = 0.02;
    this.speed.set(0, 0, 0);
    this.turnTo = null;
  }
  look(dx, dy) {
    this.turnTo = null;
    this.yaw += dx * 0.0034;
    this.pitch = clamp(this.pitch + dy * 0.0028, -0.7, 1.1);
  }
  swim(d) { this.drift = clamp(this.drift + d * 1.7, -5, 5); }
  setKey(code, on) { on ? this.keys.add(code) : this.keys.delete(code); }
  resize(w, h) {
    this.camera.aspect = w / h;
    this.camera.fov = h > w ? 70 : 56;
    this.camera.updateProjectionMatrix();
  }

  walkCamera(dt) {
    const k = (...c) => (c.some((x) => this.keys.has(x)) ? 1 : 0);
    const f = k("KeyW", "ArrowUp") - k("KeyS", "ArrowDown") + clamp(this.drift, -1.6, 1.6), s = k("KeyD") - k("KeyA"), t = k("ArrowRight") - k("ArrowLeft");
    this.drift *= Math.exp(-dt * 1.9);
    if (t) { this.turnTo = null; this.yaw -= t * dt * 1.3; }
    if (this.turnTo) {
      const a = this.turnTo.wrapper.position, dx = a.x - this.pos.x, dz = a.z - this.pos.z, e = 1 - Math.exp(-dt * 3.2), high = a.y + (this.turnTo.sp.flies ? 0 : this.turnTo.sp.length * 0.2) - this.camera.position.y;
      const dy = wrap(Math.atan2(-dx, -dz) - this.yaw), dp = Math.atan2(high, Math.hypot(dx, dz)) - this.pitch;
      this.yaw += dy * e;
      this.pitch += dp * e;
      if (Math.abs(dy) + Math.abs(dp) < 0.02 && !this.turnTo.sp.flies) this.turnTo = null;
    }
    const pace = this.keys.has("ShiftLeft") || this.keys.has("ShiftRight") ? 7.5 : 3.1, sin = Math.sin(this.yaw), cos = Math.cos(this.yaw);
    HINT.set((-sin * f + cos * s) * pace, 0, (-cos * f - sin * s) * pace);
    this.speed.lerp(HINT, 1 - Math.exp(-dt * 7));
    const p = this.pos;
    p.addScaledVector(this.speed, dt);
    const push = (x, z, r) => { const dx = p.x - x, dz = p.z - z, d = Math.hypot(dx, dz); if (d < r && d > 1e-3) { p.x = x + (dx / d) * r; p.z = z + (dz / d) * r; } };
    for (const a of this.actors) if (!a.sp.flies) for (const o of [-0.28, 0, 0.28]) push(a.pos.x + Math.cos(a.yaw) * o * a.sp.length, a.pos.z - Math.sin(a.yaw) * o * a.sp.length, a.sp.radius * 0.72 + 0.7);
    for (const o of this.trunks) push(o[0], o[1], o[2] * 0.045 + 0.4);
    const d = Math.hypot(p.x, p.z);
    if (d > 52) { p.x *= 52 / d; p.z *= 52 / d; }
    this.steps = (this.steps || 0) + this.speed.length() * dt;
    // Wading is fine, but only to the waist
    const y = Math.max(groundAt(p.x, p.z), WATER - 0.55) + 1.68 + Math.sin(this.steps * 4.2) * 0.022 * Math.min(1, this.speed.length());
    p.y = p.y ? p.y + (y - p.y) * (1 - Math.exp(-dt * 10)) : y;
    this.camera.position.copy(p);
    this.camera.rotation.set(this.pitch, this.yaw, 0, "YXZ");
  }

  // ---------- animals ----------
  think(a, dt) {
    const sp = a.sp, lead = this.actors.find((o) => o.sp === sp), p = a.pos;
    const me = Math.hypot(this.pos.x - p.x, this.pos.z - p.z), rex = this.actors.find((o) => o.sp.bold);
    let scare = null;
    if (sp.shy) {
      if (me < sp.shy * (this.speed.length() > 2.6 ? 1.25 : 0.6)) scare = this.pos;
      else if (rex && rex !== a && rex.pos.distanceTo(p) < sp.shy * 1.5) scare = rex.pos;
    }
    if (scare) {
      const away = Math.atan2(p.z - scare.z, p.x - scare.x) + (a.i - 2.5) * 0.12;
      a.goal.set(p.x + Math.cos(away) * 17, 0, p.z + Math.sin(away) * 17);
      a.state = "run";
      a.wait = 3.5;
    }
    a.wait -= dt;
    if (a.state === "idle" && a.wait < 0) {
      if (sp.display && a.i === 0 && hash(Math.floor(this.time), 4) > 0.4 && this.time > (a.next || 0)) {
        this.actors.filter((o) => o.sp === sp).forEach((o) => (o.state = "display") && (o.shown = -o.i * 0.35));
        a.next = this.time + 14;
        return;
      }
      const r = Math.random;
      for (let k = 0; k < 12; k++) {
        const base = a === lead || !sp.herd ? sp.home : [lead.goal.x, lead.goal.z], far = a === lead || !sp.herd ? sp.range : sp.herd, t = r() * tau, d = Math.sqrt(r()) * far;
        a.goal.set(base[0] + Math.cos(t) * d, 0, base[1] + Math.sin(t) * d);
        if (groundAt(a.goal.x, a.goal.z) > -0.45 && a.goal.distanceTo(p) > sp.length * 0.9) break;
      }
      a.state = "walk";
      a.wait = 40;
    }
    const dx = a.goal.x - p.x, dz = a.goal.z - p.z, left = Math.hypot(dx, dz);
    let want = 0, dir = Math.atan2(-dz, dx);
    if (a.state === "walk" || a.state === "run") {
      want = a.state === "run" ? sp.run || sp.speed : sp.speed;
      if (left < sp.length * 0.35 + 0.5 || a.wait < 0) {
        a.state = "idle";
        a.wait = 5 + Math.random() * 12;
        want = 0;
      }
    }
    // Steer around everyone else, the trees and the water
    let sx = Math.cos(dir), sz = -Math.sin(dir);
    const dodge = (x, z, r, k) => { const ex = p.x - x, ez = p.z - z, d = Math.hypot(ex, ez) || 1, g = clamp((r - d) / (r * 0.6), 0, 1); sx += ((ex + ez * 0.5) / d) * g * k; sz += ((ez - ex * 0.5) / d) * g * k; return d < r * 0.62; };
    let blocked = false;
    for (const o of this.actors) if (o !== a && !o.sp.flies && dodge(o.pos.x, o.pos.z, (sp.radius + o.sp.radius) * 1.5 + 0.8, 2.2) && o.sp.radius >= sp.radius) blocked = true;
    for (const o of this.trunks) dodge(o[0], o[1], sp.radius + 1.6, 2);
    dodge(this.pos.x, this.pos.z, sp.radius + 2.2, 1.6);
    const ahead = groundAt(p.x + sx * sp.length * 0.6, p.z + sz * sp.length * 0.6);
    if (ahead < -0.55 && a.state !== "idle") { a.goal.set(sp.home[0], 0, sp.home[1]); sx -= 1.5; }
    dir = Math.atan2(-sz, sx);
    const err = want ? wrap(dir - a.yaw) : 0, most = (a.state === "run" ? 2.2 : 0.62) * Math.min(1, 6 / sp.length) * (0.35 + 0.65 * Math.min(1, a.speed / (sp.speed || 1)));
    a.spin = (a.spin || 0) + (clamp(err * 1.4, -most, most) - (a.spin || 0)) * (1 - Math.exp(-dt * 2.6));
    a.yaw += a.spin * dt;
    want *= blocked && Math.abs(err) < 1.2 ? 0.35 : 1;
    want *= 1 - 0.55 * Math.min(1, Math.abs(err) / 1.6);
    a.speed += (want - a.speed) * (1 - Math.exp(-dt * (a.state === "run" ? 2.4 : 1.5)));
    if (a.speed < 0.02) a.speed = 0;
    const go = a.speed * dt;
    p.x += Math.cos(a.yaw) * go;
    p.z -= Math.sin(a.yaw) * go;

    // Last word on bodies: never closer than this
    for (const o of this.actors) {
      if (o === a || o.sp.flies || o.sp.radius < sp.radius) continue;
      const ex = p.x - o.pos.x, ez = p.z - o.pos.z, d = Math.hypot(ex, ez) || 0.01, r = (sp.radius + o.sp.radius) * 0.72;
      if (d < r) { const k = Math.min(r - d, dt * 1.5) / d; p.x += ex * k; p.z += ez * k; }
    }

    const w = a.walkers[0], calm = a.state === "idle" && a.speed < 0.15;
    const eats = sp.graze > 0.15 && calm && Math.sin(this.time * 0.35 + a.i * 2.1) > -0.2;
    w.graze += ((eats ? 0.75 + 0.25 * Math.sin(this.time * 2.2 + a.i) : 0) - w.graze) * (1 - Math.exp(-dt * 1.4));
    // Turn the head toward a nearby visitor
    const see = wrap(Math.atan2(-(this.pos.z - p.z), this.pos.x - p.x) - a.yaw), watch = me < (sp.bold ? 24 : 13) && Math.abs(see) < 1.7 && !eats ? clamp(see, -0.7, 0.7) : 0;
    w.look = (w.look || 0) + (watch - (w.look || 0)) * (1 - Math.exp(-dt * 1.6));
    if (sp.jaw) {
      a.roar = (a.roar ?? 9) - dt;
      if (a.roar < 0) a.roar = 16 + Math.random() * 14;
      const t = a.roar < 3 ? Math.sin((a.roar / 3) * Math.PI) : 0;
      w.jaw = Math.sqrt(Math.max(0, t));
      w.lift = t * 0.22;
    }
    w.update(dt, go / a.size, clamp((a.spin || 0) * 1.6, -1, 1));
  }

  settle(a) {
    // Sit on the slope: feet at the front and back decide the tilt
    const p = a.pos, h = a.sp.length * 0.16, c = Math.cos(a.yaw), s = -Math.sin(a.yaw), f = groundAt(p.x + c * h, p.z + s * h), b = groundAt(p.x - c * h, p.z - s * h);
    const y = (f + b) / 2 - 0.02, tilt = Math.atan2(f - b, h * 2) * 0.8;
    p.y = a.set ? p.y + (y - p.y) * 0.2 : y;
    a.tilt = a.set ? a.tilt + (tilt - a.tilt) * 0.12 : tilt;
    a.set = true;
    a.wrapper.rotation.set(0, a.yaw, a.tilt, "YZX");
  }

  update(dt) {
    dt = Math.min(dt, 0.05);
    this.time = (this.time || 0) + dt;
    wind.value = this.time;
    this.river.material.userData.time.value = this.time;
    this.sky.material.uniforms.time.value = this.time;
    for (const a of this.actors) {
      if (a.sp.flies) {
        const o = a.orbit;
        o.a += o.w * dt;
        const x = o.x + Math.cos(o.a) * o.r, z = o.z + Math.sin(o.a) * o.r, d = Math.sign(o.w);
        // Flap for a while, then hold the wings out and glide
        const beat = smooth(-0.2, 0.35, Math.sin(this.time * 0.42 + a.i * 2)), [t0, t1] = a.sp.clip, L = a.clip.duration * (t1 - t0);
        a.t += dt * (0.12 + beat * 0.95);
        const k = Math.abs((((a.t / L) % 2) + 2) % 2 - 1);
        a.action.play();
        a.mixer.setTime(a.clip.duration * (t0 + (t1 - t0) * (0.5 - 0.5 * Math.cos(k * Math.PI)) * (0.35 + 0.65 * beat)));
        a.pos.set(x, o.h + Math.sin(this.time * 0.3 + a.i) * 1.6 + beat * 0.4, z);
        a.yaw = Math.atan2(-Math.cos(o.a) * d, -Math.sin(o.a) * d);
        a.wrapper.rotation.set(-d * 0.34, a.yaw, 0.04 + beat * 0.06, "YZX");
        continue;
      }
      if (a.state === "display") {
        a.shown += dt;
        const w = a.walkers[0], T = a.clip.duration;
        a.speed = 0;
        w.graze = w.look = 0;
        w.update(dt, 0, 0);
        const was = w.capture(), k = smooth(0, 0.35, a.shown) * (1 - smooth(T - 0.4, T, a.shown));
        if (a.shown > 0 && a.shown < T) {
          a.action.play();
          a.mixer.setTime(a.shown);
          let i = 0;
          for (const b of w.bones.values()) b.bone.quaternion.copy(was[i++].slerp(b.bone.quaternion, k));
        } else if (a.shown >= T) {
          a.mixer.setTime(0);
          a.state = "idle";
          a.wait = 3 + Math.random() * 5;
        }
      } else this.think(a, dt);
      this.settle(a);
    }
    this.walkCamera(dt);
    // The shadow box follows, moved in whole texels so edges don't crawl
    const c = this.camera, step = 68 / this.sun.shadow.mapSize.x, tx = Math.round((c.position.x - Math.sin(this.yaw) * 17) / step) * step, tz = Math.round((c.position.z - Math.cos(this.yaw) * 17) / step) * step;
    this.sun.target.position.set(tx, 0, tz);
    this.sun.position.set(tx, 0, tz).addScaledVector(SUN, 85);
    this.sky.position.copy(c.position);
  }

  render(renderer) {
    const was = [renderer.shadowMap.enabled, renderer.shadowMap.type, renderer.toneMappingExposure];
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMappingExposure = 0.92;
    renderer.render(this.scene, this.camera);
    [renderer.shadowMap.enabled, renderer.shadowMap.type, renderer.toneMappingExposure] = was;
  }

  // ---------- finding animals ----------
  middle(a, out = new V3()) {
    return a.sp.flies ? out.copy(a.pos) : out.set(a.pos.x, a.pos.y + a.sp.length * (a.sp.legs.length === 2 ? 0.26 : 0.2) * a.size, a.pos.z);
  }
  pick(ndc) {
    this.ray.setFromCamera(ndc, this.camera);
    const { origin: o, direction: d } = this.ray.ray, c = new V3(), w = new V3();
    let best = null, near = 1e9;
    for (const a of this.actors)
      for (const k of a.sp.flies ? [0] : [-0.3, 0, 0.3]) {
        this.middle(a, c);
        c.x += Math.cos(a.yaw) * k * a.sp.length;
        c.z -= Math.sin(a.yaw) * k * a.sp.length;
        const t = w.subVectors(c, o).dot(d);
        if (t < 0.5 || t > near) continue;
        const off = w.addScaledVector(d, -t).length();
        if (off < a.sp.length * 0.17 + t * 0.012) { near = t; best = a; }
      }
    return best;
  }
  setHovered(a) { this.hovered = a; }
  screenPosition(a, w, h, out) {
    this.middle(a, out);
    out.y += a.sp.length * 0.16;
    out.project(this.camera);
    return out.z > 1 ? null : out.set((out.x * 0.5 + 0.5) * w, (0.5 - out.y * 0.5) * h, 0);
  }
  focusSpecies(id) {
    this.turnTo = this.actors.filter((a) => a.sp.id === id).sort((a, b) => a.pos.distanceTo(this.pos) - b.pos.distanceTo(this.pos))[0] || null;
  }
}
