// Skin for sculptures that come without a texture, painted by where a point sits on the resting body.
import * as THREE from "../three.js";
import { NOISE } from "./common.js?v=1";

// Pebbled scales and soft wrinkles, as real relief that catches the light. Fades out before it gets finer than a pixel.
const TOOLS = `float wrapped(vec3 p,vec3 n,float f){vec3 a=pow(abs(n),vec3(4.));a/=a.x+a.y+a.z;return a.x*fbm(p.zy*f)+a.y*fbm(p.xz*f)+a.z*fbm(p.xy*f);}
float scales(vec2 p){vec2 i=floor(p),f=fract(p);float d=1.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++){vec2 g=vec2(x,y),o=vec2(h21(i+g),h21(i+g+7.7));d=min(d,length(g+o*.7+.15-f));}return d;}`;
const BUMP = (f, tall) => `
 vec3 wn=abs(rq);vec2 sp=(wn.z>wn.y&&wn.z>wn.x?rp.xy:wn.y>wn.x?rp.xz:rp.zy)*${f.toFixed(2)};
 vec2 px=max(abs(dFdx(sp)),abs(dFdy(sp)));float clear=1.-smoothstep(.12,.42,max(px.x,px.y)),soft=1.-smoothstep(.5,2.2,max(px.x,px.y));
 float hh=(fine*.05*soft-.02*scales(sp)*clear)*${tall.toFixed(4)};
 vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition),r1=cross(dy,normal),r2=cross(normal,dx);float det=dot(dx,r1);
 normal=normalize(abs(det)*normal-sign(det)*(dFdx(hh)*r1+dFdy(hh)*r2));`;

// The same relief over a painted texture. unit: how many meters one unit of the resting model is; length: of the animal, in meters
export function relief(m, unit, length) {
  const had = m.onBeforeCompile, key = m.customProgramCacheKey(), f = 20 * Math.sqrt(6 / length);
  m.onBeforeCompile = (s, r) => {
    had?.call(m, s, r);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 rp,rn;").replace("#include <begin_vertex>", `#include <begin_vertex>\nrp=position*${unit.toPrecision(6)};rn=normal;`);
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", `#include <common>\nvarying vec3 rp,rn;${NOISE}${TOOLS}`)
      .replace("#include <map_fragment>", `#include <map_fragment>
 vec3 rq=normalize(rn);float fine=wrapped(rp+5.,rq,${(f * 0.3).toFixed(2)}),worn=wrapped(rp+2.,rq,${(f * 0.06).toFixed(3)});
 diffuseColor.rgb*=(.8+.4*fine)*mix(vec3(.9,.93,.97),vec3(1.1,1.05,.98),worn);`)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>${BUMP(f, 5.5 / f)}`);
  };
  m.customProgramCacheKey = () => ["relief", unit, length, key].join();
  return m;
}

// back, side and belly: colors from top to bottom; tall: height of the resting body in model units
export function hide(m, { back, side, belly, tall, k = 1, scale = 1 }) {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { back: { value: new THREE.Color(back) }, side: { value: new THREE.Color(side) }, belly: { value: new THREE.Color(belly) } });
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 rp,rn;").replace("#include <begin_vertex>", `#include <begin_vertex>\nrp=position*${(1 / k).toFixed(5)};rn=normal;`);
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", `#include <common>\nvarying vec3 rp,rn;uniform vec3 back,side,belly;${NOISE}${TOOLS}`)
      .replace("#include <map_fragment>", `
 vec3 rq=normalize(rn);float big=wrapped(rp,rq,${(1.1 * scale).toFixed(2)}),fine=wrapped(rp+5.,rq,${(3.2 * scale).toFixed(2)});
 float up=rq.y*.55+(rp.y/${tall.toFixed(2)}-.5)*.9+(big-.5)*.9;
 vec3 c=mix(belly,side,smoothstep(-.62,-.12,up));c=mix(c,back,smoothstep(.12,.62,up));
 c*=.72+.56*fine;c=mix(c,back*.75,smoothstep(.56,.72,big)*.4);
 diffuseColor.rgb*=c;`)
      .replace("#include <normal_fragment_maps>", `
${BUMP(13 * scale, (k * 0.32) / scale)}`);
  };
  m.customProgramCacheKey = () => "hide" + tall + k + scale;
  return m;
}
