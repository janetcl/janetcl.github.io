// A place on land you can walk through. Answers to the same calls as DiveScene, so app.js can treat them alike.
import * as THREE from "../three.js";
import { GLTFLoader } from "../GLTFLoader.js";
import { MeshoptDecoder } from "../meshopt_decoder.module.js";
import { clone as cloneSkinned } from "../SkeletonUtils.js";
import { autoRig, Walker } from "./gait.js?v=3";
import { measure, footprint, keepApart, findWay } from "./body.js?v=1";
import { Flier } from "./flight.js?v=1";
import { LAND_SPECIES } from "./lands.js?v=3";
import { NOISE, V3, WORLD, airy, clamp, hash, noise, small, smooth, tau, texture, wind, wrap } from "./common.js?v=1";
import { PLACES } from "./places.js?v=3";
import { renderFilm } from "./film.js?v=3";
import { carpet, heightMap } from "./carpet.js?v=2";
import { hide, relief } from "./coats.js?v=2";

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const files = new Map();
const glb = (url) => files.get(url) || (files.set(url, loader.loadAsync(new URL("../models/land/" + url + ".glb", import.meta.url).href)), files.get(url));

// The place being shown. One at a time.
let P = PLACES["hell-creek"];
export const groundAt = (x, z) => P.ground(x, z);

function makeSky() {
  const k = P.sky;
  return new THREE.Mesh(
    new THREE.SphereGeometry(900, 40, 24),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { sun: { value: P.sun }, haze: { value: new THREE.Color(P.haze) }, ridge: { value: new THREE.Vector2(k.ridge?.[0] || 0, k.ridge?.[1] || 0) }, land: { value: new THREE.Color(k.land || "#7d8b98") }, low: { value: new THREE.Color(k.low) }, high: { value: new THREE.Color(k.high) }, glow: { value: new THREE.Color(k.glow) }, cover: { value: k.cover }, time: { value: 0 } },
      vertexShader: "varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `varying vec3 d;uniform vec3 sun,haze,low,high,glow,land;uniform vec2 ridge;uniform float time,cover;${NOISE}
float puff(vec2 p){return fbm(p+.55*vec2(fbm(p*1.3+3.),fbm(p*1.3+31.)))+.035*vn(p*19.)+.015*vn(p*41.);}
void main(){vec3 v=normalize(d);float h=max(v.y,0.),s=max(dot(v,sun),0.);
 vec3 c=mix(haze,low,smoothstep(.0,.3,h));c=mix(c,high,smoothstep(.18,.95,h));
 c+=glow*(pow(s,5.)*.3+pow(s,24.)*.22)*(1.-.4*h);
 vec2 p=v.xz/(h+.2)*2.1+time*.0025,q=p+normalize(sun.xz)*.16;float f=puff(p),g=puff(q);
 float k=pow(smoothstep(cover-.03,cover+.2,f),1.25)*smoothstep(.015,.16,h),thin=smoothstep(cover+.3,cover,f);
 float day=clamp(.52+(f-g)*2.6+thin*.32,0.,1.);
 // High thin streaks, drawn out by the wind
 vec2 z=v.xz/(h+.35);z=vec2(z.x*.5+z.y*.35,z.y*2.6-z.x*1.8);float wisp=smoothstep(.42,.85,fbm(z*1.3+vec2(fbm(z*.6)*1.6,0.)))*smoothstep(.06,.4,h);
 c=mix(c,mix(low,vec3(1.05,1.02,.98),.75),wisp*.38);
 vec3 lit=mix(mix(low,vec3(.52,.54,.62),.55),vec3(1.12,1.06,.98),day)+glow*pow(s,6.)*(.25+.5*thin);
 c=mix(c,mix(lit,haze,.55*(1.-smoothstep(.0,.3,h))),k*.92);c+=vec3(1.,.86,.62)*(pow(s,700.)*6.*(1.-k)+pow(s,70.)*.18);
 // Far ridges, each paler than the one in front
 if(ridge.x>0.){vec2 o=normalize(v.xz);for(int i=0;i<3;i++){float fi=float(i),line=ridge.x*(1.-.24*fi)*(.35+1.15*pow(fbm(o*(2.2+fi*1.3)+fi*19.),1.3)+ridge.y*.1*vn(o*(26.+fi*9.)));
  c=mix(c,mix(land*(.9+.25*pow(s,3.)),haze+glow*pow(s,5.)*.25,.8-.24*fi),smoothstep(-.0012,.0012,line-v.y));}}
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
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 1.75, p.getZ(i) / 1.75);
  const m = new THREE.MeshStandardMaterial({ map: texture("litter", true), normalMap: texture("litter-n"), roughness: 0.96, envMapIntensity: 0.5 });
  const mud = texture("mud", true), moss = texture("moss", true), T = P.earth;
  m.onBeforeCompile = (s) => {
    s.uniforms.mud = { value: mud };
    s.uniforms.moss = { value: moss };
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 wp;").replace("#include <begin_vertex>", "#include <begin_vertex>\nwp=position;");
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", `#include <common>\nvarying vec3 wp;uniform sampler2D mud,moss;float wet,trail;${NOISE}`)
      .replace("#include <map_fragment>", `
 vec2 q=vMapUv,r=vec2(q.x*.31-q.y*.17,q.x*.17+q.y*.31);
 vec3 li=mix(texture2D(map,q).rgb,texture2D(map,r).rgb,.45),mo=mix(texture2D(moss,q*.9).rgb,texture2D(moss,r*1.1).rgb,.45),mu=mix(texture2D(mud,q*.7).rgb,texture2D(mud,r).rgb,.4);
 float a=fbm(wp.xz*.11),b=fbm(wp.xz*.55+9.);
 li=mix(texture2D(map,q,9.).rgb,li,.55);mo=mix(texture2D(moss,q,9.).rgb,mo,.7);
 li*=vec3(${T.litter});mo*=vec3(${T.moss});mu*=vec3(${T.mud});
 wet=smoothstep(${T.shore},${T.shore}-.6,wp.y+(b-.5)*.5);trail=smoothstep(${T.bare},${T.bare}+.14,fbm(wp.xz*.07+31.)+(b-.5)*.18);
 vec3 c=mix(li,mo,smoothstep(${T.green},${T.green}+.26,a+(b-.5)*.5));c=mix(c,mu*1.05,max(trail*.85,wet));
 // Broad drifts of color, damp hollows, and a darker line where the water has been
 float broad=fbm(wp.xz*.023+3.);c*=mix(vec3(.82,.86,.92),vec3(1.14,1.06,.95),broad);
 c*=mix(1.,.5,smoothstep(${(P.water.level + 0.42).toFixed(2)},${(P.water.level + 0.02).toFixed(2)},wp.y+(b-.5)*.16));c*=.74+.52*a;
 diffuseColor.rgb*=c;`)
      .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\nnormal=normalize(mix(normal,normalize(vNormal),max(max(trail,wet)*.75,smoothstep(8.,40.,length(vViewPosition)))));")
      .replace("#include <roughnessmap_fragment>", `float roughnessFactor=mix(roughness,.34,smoothstep(${(P.water.level + 0.3).toFixed(2)},${(P.water.level + 0.05).toFixed(2)},wp.y));`);
  };
  const mesh = new THREE.Mesh(g, airy(m));
  mesh.receiveShadow = true;
  return mesh;
}

function makeRiver() {
  const g = new THREE.PlaneGeometry(WORLD * 2, WORLD * 2, 1, 1).rotateX(-Math.PI / 2);
  const m = new THREE.MeshStandardMaterial({ color: P.water.color, roughness: 0.07, metalness: 0, transparent: true, opacity: P.water.opacity, envMapIntensity: 1.35 });
  m.onBeforeCompile = (s) => {
    s.uniforms.time = m.userData.time;
    s.uniforms.land = { value: heightMap(P) };
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 wp;").replace("#include <begin_vertex>", "#include <begin_vertex>\nwp=position;");
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", `#include <common>\nvarying vec3 wp;uniform float time;uniform sampler2D land;${NOISE}`)
      .replace("#include <map_fragment>", `
 // Clear at the edge, murky where it is deep
 float deep=${P.water.level.toFixed(2)}-texture2D(land,wp.xz/${(WORLD * 2).toFixed(1)}+.5).r;
 diffuseColor.a*=mix(.12,1.08,smoothstep(-.02,.55,deep));diffuseColor.rgb*=mix(1.5,.8,smoothstep(0.,.9,deep));`)
      .replace("#include <normal_fragment_maps>", `
 vec2 w=wp.xz;float e=.05;vec2 f1=w*vec2(1.5,1.)+vec2(.08,.3)*time,f2=w*4.3-vec2(.2,.45)*time;
 float n0=fbm(f1)+.35*vn(f2),nx=fbm(f1+vec2(e,0.))+.35*vn(f2+vec2(e,0.)),nz=fbm(f1+vec2(0.,e))+.35*vn(f2+vec2(0.,e));
 float fade=1./(1.+length(vViewPosition)*.05);
 normal=normalize((viewMatrix*vec4(normalize(vec3((n0-nx)/e*.05*fade,1.,(n0-nz)/e*.05*fade)),0.)).xyz);`);
  };
  m.userData.time = { value: 0 };
  const mesh = new THREE.Mesh(g, airy(m));
  mesh.position.y = P.water.level;
  mesh.receiveShadow = true;
  return mesh;
}

// ---------- plants ----------
function leafy(material, height, bend, kind) {
  const m = material.clone(), cut = m.transparent || m.alphaTest > 0;
  if (cut) Object.assign(m, { transparent: false, alphaTest: 0.42, alphaToCoverage: true, side: THREE.DoubleSide, depthWrite: true });
  m.normalMap = null;
  m.metalness = 0;
  m.roughness = cut ? 0.72 : 0.92;
  m.envMapIntensity = 0.55;
  m.onBeforeCompile = (s) => {
    s.uniforms.wind = wind;
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nuniform float wind;varying vec4 spot;").replace(
      "#include <begin_vertex>",
      `#include <begin_vertex>
 #ifdef USE_INSTANCING
 vec2 at=vec2(instanceMatrix[3][0],instanceMatrix[3][2]);
 #else
 vec2 at=vec2(0.);
 #endif
 float up=clamp(position.y/${height.toFixed(2)},0.,1.);
 float sw=sin(wind*1.3+at.x*.35+at.y*.21)+.5*sin(wind*2.9+position.x*1.7+at.y);
 #ifdef USE_INSTANCING
 spot=vec4((instanceMatrix*vec4(position,1.)).xyz,length(position.xz));
 #else
 spot=vec4(position,1.);
 #endif
 transformed.xz+=vec2(1.,.55)*sw*up*up*${bend.toFixed(3)};`
    );
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec4 spot;${NOISE}`);
    if (kind === "rock")
      s.fragmentShader = s.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>
 // Weathered stone: evened out, blotched with lichen, dusty where it meets the ground
 float gray=dot(diffuseColor.rgb,vec3(.3,.6,.1)),spots1=fbm(spot.xz*2.3+spot.y*1.9),spots2=fbm(spot.xy*7.+spot.z*5.);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(gray)*1.15+.05,.75)*(.55+.9*spots2);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.33,.2),smoothstep(.55,.7,spots1)*.55);`);
    // Clumps of leaves differ in age and light, and the inside of a crown is dark
    if (cut && kind !== "low")
      s.fragmentShader = s.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>
 float clump=vn(spot.xz*.55+spot.y*.8),young=vn(spot.xy*.9+spot.z*.7+9.);
 diffuseColor.rgb*=mix(vec3(.62,.7,.72),vec3(1.28,1.18,.86),clump*.65+young*.35);diffuseColor.rgb*=.5+.5*smoothstep(.02,.2,spot.w);`);
    if (cut)
      // Leaves keep their cover when they are only a few pixels wide
      s.fragmentShader = s.fragmentShader.replace("#include <alphatest_fragment>", "vec2 ax=dFdx(vMapUv)*1024.,ay=dFdy(vMapUv)*1024.;diffuseColor.a*=1.+.28*clamp(.5*log2(max(dot(ax,ax),dot(ay,ay))),0.,5.);\n#include <alphatest_fragment>");
    if (material.name === "crown") s.fragmentShader = s.fragmentShader.replace("#include <normal_fragment_begin>", "vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float crownUp=dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz);diffuseColor.rgb*=mix(vec3(.42,.46,.5),vec3(1.08,1.04,.92),smoothstep(-.35,.85,crownUp));");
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
  m.customProgramCacheKey = () => "leaf" + cut + height + bend + material.name + kind;
  return airy(m);
}

// One model, planted many times. spots: [x, z, height in meters, turn, (sink)]
async function plant(name, spots, { bend = 0.05, shadow = true, tint, solid = true } = {}) {
  const src = await glb("plants/" + name), group = new THREE.Group();
  src.scene.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(src.scene), tall = box.max.y - box.min.y, cx = (box.max.x + box.min.x) / 2, cz = (box.max.z + box.min.z) / 2;
  const fix = new THREE.Matrix4().makeScale(1 / tall, 1 / tall, 1 / tall).multiply(new THREE.Matrix4().makeTranslation(-cx, -box.min.y, -cz)), M = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new V3(0, 1, 0), c = new THREE.Color();
  src.scene.traverse((o) => {
    if (!o.isMesh) return;
    const g = unpack(o.geometry).applyMatrix4(new THREE.Matrix4().multiplyMatrices(fix, o.matrixWorld));
    const m = leafy(o.material, 1, bend, name === "rock" ? "rock" : solid ? "tree" : "low");
    // Planted in nine beds, so the ones behind you cost nothing
    const beds = new Map(), side = (v) => (v < -14 ? 0 : v > 14 ? 2 : 1);
    for (const s of spots) { const k = side(s[0]) * 3 + side(s[1]); beds.set(k, [...(beds.get(k) || []), s]); }
    for (const bed of beds.values()) {
    const mesh = new THREE.InstancedMesh(g, m, bed.length);
    bed.forEach(([x, z, h, r, sink = 0], i) => {
      mesh.setMatrixAt(i, M.compose(new V3(x, groundAt(x, z) - 0.04 - sink, z), q.setFromAxisAngle(up, r), name === "rock" ? new V3(h * (0.8 + hash(x, 3) * 0.9), h * (0.6 + hash(z, 5) * 0.6), h * (0.8 + hash(x, 9) * 0.7)) : new V3(h, h, h)));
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

function farForest(pic, spots, tint = [1, 1, 1]) {
  const g = new THREE.PlaneGeometry(pic.ratio, 1).translate(0, 0.5, 0);
  const m = new THREE.MeshBasicMaterial({ map: pic.map, alphaTest: 0.2, side: THREE.DoubleSide });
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
    mesh.setColorAt(i, c.setRGB(...tint).multiplyScalar(0.8 + hash(z, x) * 0.4));
  });
  mesh.frustumCulled = false;
  return mesh;
}

// ---------- animals ----------
async function animalSource(sp) {
  const file = await glb(sp.model);
  if ((file.made ||= {})[sp.id]) return file.made[sp.id];
  const src = (file.made[sp.id] = { scene: cloneSkinned(file.scene), animations: file.animations });
  const inner = new THREE.Group();
  inner.add(src.scene);
  inner.rotation.y = sp.yaw;
  if (src.animations[0] && (sp.clipRest || sp.flies)) {
    const mixer = new THREE.AnimationMixer(src.scene);
    mixer.clipAction(src.animations[0]).play();
    mixer.setTime(sp.flies ? src.animations[0].duration * 0.6 : 0);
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
    airy(m);
    if (sp.tint) m.color.multiply(new THREE.Color(sp.tint));
    if (m.name !== "eye") m.roughness = Math.max(0.62, m.roughness || 0.8);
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
  if (sp.hide) src.scene.traverse((o) => o.isMesh && o.material.name !== "eye" && airy(hide(o.material, { ...sp.hide, k: inner.scale.x })));
  if (sp.rig) {
    const rig = sp.fit ? fit(sp.rig, inner.scale.x) : sp.rig;
    const root = new THREE.Group(), meshes = [];
    src.scene.traverse((o) => o.isMesh && meshes.push(o));
    for (const o of meshes) {
      const g = unpack(o.geometry).applyMatrix4(o.matrixWorld);
      root.add(autoRig(new THREE.Mesh(g, o.material), rig, (sp.cut || 0) * inner.scale.x));
    }
    src.root = root;
  }
  if (!sp.flies) src.body = measure(src.root, sp.length);
  // Skin with some depth to it, on the body itself rather than teeth or eyes
  if (!sp.hide && !sp.flies) {
    const size = (o) => o.geometry.attributes.position.count, all = [];
    src.root.traverse((o) => o.isMesh && all.push(o));
    const most = Math.max(...all.map(size));
    for (const o of all) if (size(o) > most * 0.4) { o.geometry.computeBoundingBox(); const s = o.geometry.boundingBox.getSize(new V3()); relief(o.material, sp.length / Math.max(s.x, s.y, s.z), sp.length); }
  }
  return src;
}

// Joints read off the model at its own size, brought to life size
function fit(rig, k) {
  const v = (p) => p.map((x) => x * k), out = {};
  for (const [n, j] of Object.entries(rig)) out[n] = { ...j, at: v(j.at), to: v(j.to), r: j.r * k, inner: (j.inner || 0) * k, under: j.under && j.under * k };
  return out;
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
    this.body = src.body;
    if (sp.rig && roots.length > 1) this.share(roots);
    this.wrapper.scale.setScalar(this.size);
    if (sp.display) {
      this.mixer = new THREE.AnimationMixer(this.model);
      this.clip = src.animations[0];
      this.action = this.mixer.clipAction(this.clip);
    }
    const a = hash(i, sp.length + 5) * tau;
    this.yaw = sp.face?.[i] ?? a;
    this.speed = 0;
    this.wait = hash(i + 9, sp.length) * 9;
    this.state = "idle";
    this.pos = this.wrapper.position;
    if (sp.flies) {
      this.flier = new Flier(this.frame, sp, i);
      this.pos.copy(this.flier.pos);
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
    this.camera = new THREE.PerspectiveCamera(58, 1, 0.08, 1200);
    this.actors = [];
    this.trunks = [];
    this.keys = new Set();
    this.ray = new THREE.Raycaster();
    this.hovered = null;
    this.drift = 0;
    this.speed = new V3();
  }

  async load(site, renderer) {
    if (this.site?.id !== site.id) {
      this.clear();
      this.site = site;
      P = PLACES[site.id];
      this.built = this.build(renderer);
    }
    await this.built;
    this.resetView();
  }

  // Gives the graphics memory back before the next place is built
  clear() {
    this.scene?.traverse((o) => {
      o.geometry?.dispose();
      for (const m of [o.material].flat()) if (m) { for (const v of Object.values(m)) v?.isTexture && v.dispose(); m.dispose(); }
      o.skeleton?.dispose();
    });
    this.scene?.environment?.dispose();
    this.sun?.shadow.map?.dispose();
    this.actors = [];
  }

  async build(renderer) {
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(P.haze, P.fog);
    this.sky = makeSky();
    this.sun = new THREE.DirectionalLight(P.sunColor, P.sunPower);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.setScalar(small ? 1536 : 3072);
    const c = this.sun.shadow.camera;
    c.left = c.bottom = -34; c.right = c.top = 34; c.near = 1; c.far = 190;
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.05;
    this.scene.add(this.sky, this.sun, this.sun.target, new THREE.HemisphereLight(...P.fill));
    this.resetView();

    const pm = new THREE.PMREMGenerator(renderer), env = new THREE.Scene(), sky = makeSky();
    sky.scale.setScalar(0.1);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(80, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: P.floor }));
    floor.position.y = -4;
    env.add(sky, floor);
    this.scene.environment = pm.fromScene(env, 0.02, 0.1, 200).texture;
    this.scene.environmentIntensity = 0.62;
    pm.dispose();
    this.ground = makeGround();
    this.river = makeRiver();
    this.scene.add(this.ground, this.river, ...P.carpets.map((k) => carpet(P, k)));

    let seed = 11;
    const R = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const open = (x, z) => Math.hypot(x * 0.86, z) + (noise(x * 0.06 + 3, z * 0.06) - 0.5) * 22; // how far out of the clearing
    const gap = (x, z) => Math.abs(x - P.river(z));
    const scatter = (n, r0, r1, size, ok, apart = 0) => {
      const out = [];
      for (let k = 0; k < n * 16 && out.length < n; k++) {
        const a = R() * tau, r = Math.sqrt(r0 * r0 + R() * (r1 * r1 - r0 * r0)), x = Math.cos(a) * r, z = Math.sin(a) * r;
        if (groundAt(x, z) < P.water.level + 0.12 || !ok(x, z) || (apart && out.some((o) => Math.hypot(o[0] - x, o[1] - z) < apart))) continue;
        out.push([x, z, size[0] + R() * (size[1] - size[0]), R() * tau]);
      }
      return out;
    };
    // Plants, and what you bump into: x, z and a radius
    const list = P.plants({ scatter, open, gap });
    this.trunks = list.flatMap(([, spots, o]) => (o.solid === false ? [] : spots.map(([x, z, h]) => [x, z, h * o.trunk])));
    await Promise.all(list.map(async ([name, spots, o]) => this.scene.add(await plant(name, spots, o))));
    const f = P.far, pics = await Promise.all(f.trees.map((n, i) => treePicture(renderer, n, f.light[i])));
    f.spots.forEach(([n, a, b], i) => this.scene.add(farForest(pics[i], scatter(n * (small ? 0.7 : 1), 58, 124, [a, b], (x, z) => noise(x * 0.03 + 9, z * 0.03) >= f.open), f.tint)));

    const made = await Promise.all(this.site.species.map(async ({ id }) => {
      const sp = LAND_SPECIES[id], src = await animalSource(sp);
      return Array.from({ length: small && sp.count > 3 ? sp.count - 1 : sp.count }, (_, i) => new Animal(sp, src, i, this.scene));
    }));
    this.actors = made.flat();
    this.walking = this.actors.filter((a) => !a.sp.flies);
    this.fliers = this.actors.filter((a) => a.sp.flies).map((a) => a.flier);
    // Nobody starts on top of anyone else
    for (let i = 0; i < 60 && keepApart(this.walking, this.trunks, 6) > 0.01; i++);
    for (const a of this.walking) a.goal.copy(a.pos);
    for (let i = 0; i < 40; i++) this.update(1 / 20);
    renderer.compile(this.scene, this.camera);
  }

  // ---------- looking and walking ----------
  resetView() {
    const [x, z, yaw, pitch] = P.start;
    this.pos = new V3(x, 0, z);
    this.yaw = yaw; // 0 looks along -z
    this.pitch = pitch;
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
    for (const a of this.walking) for (const [x, z, r] of a.room || (a.room = footprint(a))) push(x, z, r + 0.7);
    for (const o of this.trunks) push(o[0], o[1], o[2] + 0.4);
    const d = Math.hypot(p.x, p.z);
    if (d > 52) { p.x *= 52 / d; p.z *= 52 / d; }
    this.steps = (this.steps || 0) + this.speed.length() * dt;
    // Wading is fine, but only to the waist
    const y = Math.max(groundAt(p.x, p.z), P.water.level - 0.55) + 1.68 + Math.sin(this.steps * 4.2) * 0.022 * Math.min(1, this.speed.length());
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
        const g = groundAt(a.goal.x, a.goal.z) - P.water.level, free = (o) => o === a || Math.hypot((o.goal || o.pos).x - a.goal.x, (o.goal || o.pos).z - a.goal.z) > (o.sp.length + sp.length) * 0.42;
        if ((sp.wades ? g < 0.1 && g > -sp.wades : g > 0.17) && a.goal.distanceTo(p) > sp.length * 0.9 && Math.hypot(a.goal.x, a.goal.z) < 48 && this.walking.every(free) && this.trunks.every((t) => Math.hypot(t[0] - a.goal.x, t[1] - a.goal.z) > sp.length * 0.4 + t[2])) break;
      }
      a.state = "walk";
      a.wait = 40;
    }
    const dx = a.goal.x - p.x, dz = a.goal.z - p.z, left = Math.hypot(dx, dz);
    let want = 0, dir = Math.atan2(-dz, dx);
    if (a.state === "walk" || a.state === "run") {
      want = a.state === "run" ? sp.run || sp.speed : sp.speed;
      if (left < sp.length * 0.45 + 0.5 || a.wait < 0) {
        a.state = "idle";
        a.wait = 5 + Math.random() * 12;
        want = 0;
      }
    }
    // Big animals turn in wide arcs. From a standstill they step round slowly.
    const run = a.state === "run", quick = Math.min(1, 6 / sp.length), most = (run ? 2 : 0.5) * quick * (0.3 + 0.7 * Math.min(1, a.speed / sp.speed));
    let ease = 1;
    if (want) {
      a.look = (a.look || 0) - dt;
      if (a.look < 0 || !a.way) {
        a.look = run ? 0.12 : 0.3 + hash(a.i, sp.length) * 0.1;
        a.way = findWay(a, dir, want, (run ? 2 : 0.5) * quick, this.walking, this.trunks, this.pos, (x, z) => { const g = groundAt(x, z) - P.water.level; return g < -(sp.wades || -0.07) || Math.hypot(x, z) > 60; });
      }
      dir = a.way.dir;
      ease = a.way.ease;
      // Hemmed in: give up on this spot, look elsewhere
      a.stuck = ease < 0.3 && a.speed < sp.speed * 0.25 ? (a.stuck || 0) + dt : 0;
      if (a.stuck > 3) { a.state = "idle"; a.wait = 0.5 + Math.random() * 3; a.stuck = 0; a.course = undefined; want = 0; }
    } else a.way = null;
    const err = want ? wrap(dir - a.yaw) : 0;
    a.spin = (a.spin || 0) + (clamp(err * 1.4, -most, most) - (a.spin || 0)) * (1 - Math.exp(-dt * 2.6));
    a.yaw += a.spin * dt;
    want *= ease * (1 - 0.55 * Math.min(1, Math.abs(err) / 1.6));
    a.speed += (want - a.speed) * (1 - Math.exp(-dt * (run ? 2.4 : 1.5)));
    if (a.speed < 0.02) a.speed = 0;
    const go = a.speed * dt;
    p.x += Math.cos(a.yaw) * go;
    p.z -= Math.sin(a.yaw) * go;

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
        a.flier.fly(dt, this.fliers);
        a.pos.copy(a.flier.pos);
        a.yaw = a.flier.yaw;
        a.flier.tilt(a.wrapper.rotation);
        continue;
      }
      if (a.state !== "display") this.think(a, dt);
    }
    keepApart(this.walking, this.trunks);
    for (const a of this.walking) {
      this.settle(a);
      if (a.state === "display") {
        a.shown += dt;
        const w = a.walkers[0], T = a.clip.duration;
        a.speed = 0;
        w.graze = w.look = 0;
        w.update(dt, { speed: 0, spin: 0 }, groundAt);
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
      } else a.walkers[0].update(dt, { speed: a.speed, spin: a.spin || 0 }, groundAt, clamp((a.spin || 0) * 1.6 * Math.max(1, a.sp.length / 9), -1, 1));
    }
    this.walkCamera(dt);
    // The shadow box follows, moved in whole texels so edges don't crawl
    const c = this.camera, step = 68 / this.sun.shadow.mapSize.x, tx = Math.round((c.position.x - Math.sin(this.yaw) * 17) / step) * step, tz = Math.round((c.position.z - Math.cos(this.yaw) * 17) / step) * step;
    this.sun.target.position.set(tx, 0, tz);
    this.sun.position.set(tx, 0, tz).addScaledVector(P.sun, 95);
    this.sky.position.copy(c.position);
  }

  render(renderer) {
    const was = [renderer.shadowMap.enabled, renderer.shadowMap.type, renderer.toneMappingExposure];
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMappingExposure = P.exposure;
    // Places with a film look get the full finish, where the graphics card can hold linear light
    if (P.film && renderer.extensions.has("EXT_color_buffer_float")) renderFilm(renderer, this.scene, this.camera, this.sun, { ...P.film, sun: P.sun }, P.water.level, this.time);
    else {
      if (P.film) renderer.toneMappingExposure *= 0.75;
      renderer.render(this.scene, this.camera);
    }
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
