// Skin for sculptures that come without a texture, painted by where a point sits on the resting body.
import * as THREE from "../three.js";
import { NOISE } from "./common.js?v=1";

// back, side and belly: colors from top to bottom; tall: height of the resting body in model units
export function hide(m, { back, side, belly, tall, k = 1, scale = 1 }) {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { back: { value: new THREE.Color(back) }, side: { value: new THREE.Color(side) }, belly: { value: new THREE.Color(belly) } });
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 rp,rn;").replace("#include <begin_vertex>", `#include <begin_vertex>\nrp=position*${(1 / k).toFixed(5)};rn=normal;`);
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", `#include <common>\nvarying vec3 rp,rn;uniform vec3 back,side,belly;${NOISE}
float wrapped(vec3 p,vec3 n,float f){vec3 a=pow(abs(n),vec3(4.));a/=a.x+a.y+a.z;return a.x*fbm(p.zy*f)+a.y*fbm(p.xz*f)+a.z*fbm(p.xy*f);}
float scales(vec2 p){vec2 i=floor(p),f=fract(p);float d=1.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++){vec2 g=vec2(x,y),o=vec2(h21(i+g),h21(i+g+7.7));d=min(d,length(g+o*.7+.15-f));}return d;}`)
      .replace("#include <map_fragment>", `
 vec3 rq=normalize(rn);float big=wrapped(rp,rq,${(1.1 * scale).toFixed(2)}),fine=wrapped(rp+5.,rq,${(7 * scale).toFixed(2)});
 float up=rq.y*.55+(rp.y/${tall.toFixed(2)}-.5)*.9+(big-.5)*.9;
 vec3 c=mix(belly,side,smoothstep(-.62,-.12,up));c=mix(c,back,smoothstep(.12,.62,up));
 c*=.72+.56*fine;c=mix(c,back*.75,smoothstep(.56,.72,big)*.4);
 diffuseColor.rgb*=c;`)
      .replace("#include <normal_fragment_maps>", `
 vec3 wn=abs(rq);vec2 sp=(wn.z>wn.y&&wn.z>wn.x?rp.xy:wn.y>wn.x?rp.xz:rp.zy)*${(17 * scale).toFixed(1)};
 float hh=(fine*.05+.02*scales(sp))*${(k / scale).toFixed(3)}*exp(-length(vViewPosition)*.035);
 vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition),r1=cross(dy,normal),r2=cross(normal,dx);float det=dot(dx,r1);
 normal=normalize(abs(det)*normal-sign(det)*(dFdx(hh)*r1+dFdy(hh)*r2));`);
  };
  m.customProgramCacheKey = () => "hide" + tall + k + scale;
  return m;
}
