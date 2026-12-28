// The finishing step for places on land. The scene is drawn in linear light; then creases and contact points are
// darkened, sunlight is followed through the mist between the trees, bright spots glow, and one film curve ends the frame.
import * as THREE from "../three.js";
import { small } from "./common.js?v=1";

const vertexShader = "varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";
const POINT = `uniform sampler2D uDepth;uniform mat4 uUnproject;
vec3 at(vec2 uv){vec4 p=uUnproject*vec4(vec3(uv,texture2D(uDepth,uv).r)*2.-1.,1.);return p.xyz/p.w;}`;

// Half size. Red: openness, green: distance, blue: small sun shadows, alpha: sunlit mist.
const lightFragment = `varying vec2 vUv;${POINT}
#include <packing>
uniform sampler2D uSunMap;uniform mat4 uSunMatrix,uCamera,uProject;uniform vec3 uSun,uSunView;uniform vec2 uPixel;uniform float uMist,uFloor;
float sunAt(vec3 w,float slack){vec4 s=uSunMatrix*vec4(w,1.);return s.x>0.&&s.x<1.&&s.y>0.&&s.y<1.&&s.z<1.?step(s.z-slack,unpackRGBAToDepth(texture2D(uSunMap,s.xy))):1.;}
// Sixteen even steps in a repeating 4 by 4 tile, which the last pass averages away exactly
float dither(vec2 p){ivec2 q=ivec2(p)&3;int x=q.x^q.y;return (float((x&1)*8+(q.y&1)*4+(x>>1)*2+(q.y>>1))+.5)/16.;}
void main(){
 vec3 p=at(vUv);float far=length(p),d=dither(gl_FragCoord.xy);
 float open=1.,lit=1.;
 if(far<90.){
  // The flatter of the two neighbors on each side, so edges keep a clean normal
  vec3 a=at(vUv+vec2(uPixel.x,0.))-p,b=p-at(vUv-vec2(uPixel.x,0.)),c=at(vUv+vec2(0.,uPixel.y))-p,e=p-at(vUv-vec2(0.,uPixel.y));
  vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(e.z)?c:e));
  float sum=0.;
  for(int i=0;i<TAPS;i++){
   float k=(float(i)+d)/float(TAPS),t=6.2832*(float(i)*.381966+d),reach=mix(.12,1.9,k*k);
   vec2 o=vec2(cos(t),sin(t))*reach*vec2(uProject[0][0],uProject[1][1])*.5/-p.z;
   vec3 v=at(vUv+o)-p;float l2=dot(v,v);
   sum+=max(0.,dot(v,n)-.02-.004*far)*reach/(l2+.02+reach*reach*.25)*step(l2,reach*reach*5.);
  }
  open=clamp(1.-1.5*sum/float(TAPS),0.,1.);
  // A short walk toward the sun catches the shade of feet, fronds and twigs that the big shadow map misses
  float len=.1+.012*far+.5*d*.2,thick=.12+.02*far;
  // Skin already in shade must not be darkened twice; level ground keeps a little, so feet stay planted
  float faces=smoothstep(.08,.4,dot(n,uSunView));
  if(faces>0.)faces*=max(sunAt((uCamera*vec4(p+n*.06,1.)).xyz,.0006),.5*smoothstep(.9,.98,(uCamera*vec4(n,0.)).y));
  if(faces>0.)for(int i=1;i<=STEPS;i++){
   vec3 q=p+n*.015*(1.+far*.12)+uSunView*(len*3.2)*(float(i)-d)/float(STEPS);vec4 s=uProject*vec4(q,1.);vec2 uv=s.xy/s.w*.5+.5;
   if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.)break;
   float gap=at(uv).z-q.z;if(gap>.006*(1.+far*.2)&&gap<thick){lit=1.-faces*(1.-smoothstep(.45,1.,(float(i)-d)/float(STEPS)));break;}
  }
 }
 // Mist, brighter where the sun reaches it
 vec3 from=(uCamera*vec4(0.,0.,0.,1.)).xyz,ray=normalize((uCamera*vec4(p,0.)).xyz);float run=min(far,MARCH),stepped=run/float(MIST),glow=0.;
 for(int i=0;i<MIST;i++){
  vec3 w=from+ray*(float(i)+d)*stepped;
  glow+=sunAt(w,.001)*exp(-max(w.y-uFloor,0.)*.13);
 }
 float mu=dot(ray,uSun);
 glow*=stepped*uMist*(.035+.5*(1.-.62)/pow(1.+.38-1.23*mu,1.5));
 gl_FragColor=vec4(open,far,lit,glow);
}`;

const brightFragment = `varying vec2 vUv;uniform sampler2D uFrom;uniform vec2 uStep;
void main(){vec3 s=vec3(0.);for(int i=0;i<4;i++){vec3 c=min(texture2D(uFrom,vUv+uStep*(vec2(i&1,i>>1)*2.-1.)).rgb,vec3(6.));s+=c*smoothstep(1.,2.4,max(max(c.r,c.g),c.b));}gl_FragColor=vec4(s*.25,1.);}`;
const blurFragment = `varying vec2 vUv;uniform sampler2D uFrom;uniform vec2 uStep;
void main(){vec3 s=vec3(0.);float t=0.;for(int i=-6;i<=6;i++){float w=exp(-float(i*i)/12.);s+=texture2D(uFrom,vUv+uStep*float(i)).rgb*w;t+=w;}gl_FragColor=vec4(s/t,1.);}`;

const finalFragment = `varying vec2 vUv;uniform sampler2D uColor,uLight,uBloom;uniform vec3 uMistColor,uShade;uniform float uTime,uRich,uContrast,uFloor;uniform mat4 uCamera,uProject;${POINT}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
// Still water shows the far bank and whoever is standing in it. Follow the mirrored ray through what is already drawn.
vec4 mirror(vec3 p,vec3 w,float far){
 float calm=.035/(1.+far*.03);vec2 a=w.xz*vec2(1.7,1.1)+vec2(.1,.3)*uTime,b=w.xz*4.1-vec2(.2,.4)*uTime;
 vec3 n=normalize((vec4(normalize(vec3((vn(a)+vn(b)*.6-.8)*calm*2.,1.,(vn(a+9.)+vn(b+9.)*.6-.8)*calm*2.)),0.)*uCamera).xyz),v=normalize(p),r=reflect(v,n);
 float edge=.02+.98*pow(1.-clamp(dot(-v,n),0.,1.),5.),step1=.25+far*.02,s=0.;
 for(int i=0;i<REACH;i++){
  s+=step1;vec3 q=p+r*s;vec4 c=uProject*vec4(q,1.);vec2 uv=c.xy/c.w*.5+.5;
  if(c.w<0.||uv.x<0.||uv.x>1.||uv.y>1.||uv.y<0.)break;
  float gap=at(uv).z-q.z;
  if(gap>0.&&gap<step1*1.6+.5){
   float lo=s-step1,hi=s;for(int k=0;k<5;k++){float m=(lo+hi)*.5;q=p+r*m;c=uProject*vec4(q,1.);uv=c.xy/c.w*.5+.5;if(at(uv).z>q.z)hi=m;else lo=m;}
   vec2 rim=smoothstep(vec2(0.),vec2(.06),uv)*smoothstep(vec2(1.),vec2(.92),uv);
   return vec4(texture2D(uColor,uv).rgb,edge*rim.x*rim.y);
  }
  step1*=1.17;
 }
 return vec4(0.);
}
void main(){
 vec3 c=texture2D(uColor,vUv).rgb,here=at(vUv);float far=length(here);
 vec3 w=(uCamera*vec4(here,1.)).xyz;
 if(far<140.&&abs(w.y-uFloor)<.012+far*.0007){vec4 m=mirror(here,w,far);c=mix(c,m.rgb,min(m.a*1.15,.92));}
 // Average the dither tile, ignoring samples that belong to something nearer or farther away
 ivec2 last=textureSize(uLight,0)-1,base=ivec2(floor(vUv*vec2(last+1)-1.5));vec4 sum=vec4(0.);float t=0.;
 for(int y=0;y<4;y++)for(int x=0;x<4;x++){vec4 s=texelFetch(uLight,clamp(base+ivec2(x,y),ivec2(0),last),0);float w=1./(.015+abs(s.g-far)/far);sum+=s*w;t+=w;}
 sum/=t;float near=exp(-far*far*.0006);
 float open=mix(1.,sum.r,near);
 // Light bounced between leaves keeps creases warm rather than black
 vec3 bounce=clamp(c*1.4,0.,.6);c*=mix(vec3(open),pow(vec3(open),vec3(1.)-bounce),.6);
 c*=mix(vec3(1.),uShade,(1.-sum.b)*near);
 c+=uMistColor*sum.a+texture2D(uBloom,vUv).rgb*.3;
 vec2 q=vUv-.5;c*=1.-.42*dot(q,q);
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 vec3 f=gl_FragColor.rgb;f=mix(f,f*f*(3.-2.*f),uContrast);f=mix(vec3(dot(f,vec3(.2126,.7152,.0722))),f,uRich);
 float g=fract(sin(dot(gl_FragCoord.xy+fract(uTime)*61.,vec2(12.9898,78.233)))*43758.5453)-.5;
 gl_FragColor.rgb=f+g*.018;
}`;

class Film {
  constructor() {
    this.size = new THREE.Vector2();
    this.scale = 1;
    this.sum = this.frames = 0;
    this.view = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    this.quad = new THREE.Mesh(g);
    this.quad.frustumCulled = false;
    const half = THREE.HalfFloatType, near = THREE.NearestFilter, soft = () => new THREE.WebGLRenderTarget(1, 1, { type: half, depthBuffer: false });
    this.color = new THREE.WebGLRenderTarget(1, 1, { type: half, samples: 4 });
    this.color.depthTexture = new THREE.DepthTexture(1, 1);
    this.light = new THREE.WebGLRenderTarget(1, 1, { type: half, depthBuffer: false, minFilter: near, magFilter: near });
    this.bright = soft();
    this.bloom = [soft(), soft()];
    const shared = { uDepth: { value: this.color.depthTexture }, uUnproject: { value: null } };
    const make = (fragmentShader, u, defines = {}) => new THREE.ShaderMaterial({ vertexShader, fragmentShader, defines, uniforms: { ...shared, ...u }, depthTest: false, depthWrite: false });
    const from = () => ({ uFrom: { value: null }, uStep: { value: new THREE.Vector2() } });
    this.lightMat = make(lightFragment, {
      uSunMap: { value: null }, uSunMatrix: { value: null }, uCamera: { value: null }, uProject: { value: null }, uSun: { value: null }, uSunView: { value: new THREE.Vector3() }, uPixel: { value: new THREE.Vector2() }, uMist: { value: 0 }, uFloor: { value: 0 },
    }, small ? { TAPS: 7, STEPS: 5, MIST: 8, MARCH: "36." } : { TAPS: 14, STEPS: 9, MIST: 18, MARCH: "48." });
    this.brightMat = make(brightFragment, from());
    this.blurMat = make(blurFragment, from());
    const l0 = { value: 0 };
    this.finalMat = make(finalFragment, { uColor: { value: this.color.texture }, uLight: { value: this.light.texture }, uBloom: { value: this.bloom[1].texture }, uMistColor: { value: new THREE.Color() }, uShade: { value: new THREE.Color() }, uTime: { value: 0 }, uRich: { value: 1 }, uContrast: { value: 0 }, uFloor: l0, uCamera: { value: null }, uProject: { value: null } }, { REACH: small ? 14 : 24 });
  }

  // Draws fewer pixels where frames come slowly
  pace() {
    const now = performance.now(), took = now - (this.last || now);
    this.last = now;
    if (took <= 0 || took > 250) return;
    this.sum += took;
    if (++this.frames < 45) return;
    if (this.sum / this.frames > 30 && this.scale > 0.5) this.scale = Math.max(0.5, this.scale * 0.8);
    this.sum = this.frames = 0;
  }

  draw(renderer, material, target) {
    this.quad.material = material;
    renderer.setRenderTarget(target);
    renderer.render(this.quad, this.view);
  }

  filter(renderer, material, from, to, x, y) {
    material.uniforms.uFrom.value = from.texture;
    material.uniforms.uStep.value.set(x / from.width, y / from.height);
    this.draw(renderer, material, to);
  }

  render(renderer, scene, camera, sun, look, floor, time) {
    this.pace();
    const full = renderer.getDrawingBufferSize(this.size), x = Math.round(full.x * this.scale), y = Math.round(full.y * this.scale), h = 200, w = Math.round((h * x) / y), was = renderer.toneMapping;
    this.color.setSize(x, y);
    this.light.setSize(Math.ceil(x / 2), Math.ceil(y / 2));
    this.bright.setSize(Math.ceil(x / 4), Math.ceil(y / 4));
    for (const t of this.bloom) t.setSize(w, h);
    renderer.setRenderTarget(this.color);
    renderer.render(scene, camera);

    const l = this.lightMat.uniforms, f = this.finalMat.uniforms, dir = l.uSun;
    l.uUnproject.value = f.uUnproject.value = camera.projectionMatrixInverse;
    dir.value = look.sun;
    l.uSunMap.value = sun.shadow.map.texture;
    l.uSunMatrix.value = sun.shadow.matrix;
    l.uCamera.value = camera.matrixWorld;
    l.uProject.value = camera.projectionMatrix;
    l.uSunView.value.copy(look.sun).transformDirection(camera.matrixWorldInverse);
    l.uPixel.value.set(1 / x, 1 / y);
    l.uMist.value = look.mist;
    l.uFloor.value = f.uFloor.value = floor;
    f.uCamera.value = camera.matrixWorld;
    f.uProject.value = camera.projectionMatrix;
    f.uMistColor.value.set(look.mistColor);
    f.uShade.value.set(look.shade);
    f.uTime.value = time;
    f.uRich.value = look.rich;
    f.uContrast.value = look.contrast;
    this.draw(renderer, this.lightMat, this.light);
    this.filter(renderer, this.brightMat, this.color, this.bright, 1, 1);
    this.filter(renderer, this.blurMat, this.bright, this.bloom[0], this.bright.width / w, 0);
    this.filter(renderer, this.blurMat, this.bloom[0], this.bloom[1], 0, 1);
    renderer.toneMapping = THREE.AgXToneMapping;
    this.draw(renderer, this.finalMat, null);
    renderer.toneMapping = was;
  }
}

let film;
export function renderFilm(renderer, ...rest) {
  film ||= new Film();
  film.render(renderer, ...rest);
}
