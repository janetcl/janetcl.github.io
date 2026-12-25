// All the light in the scene. Bodies are lit in world space by a point Sun.
const vert = (body) => `
#include <common>
#include <logdepthbuf_pars_vertex>
${body}`;
const frag = (body) => `
#include <common>
#include <logdepthbuf_pars_fragment>
${body}`;

const noise = `
float hash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vnoise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vnoise(p);p=p*2.03+7.1;a*=.5;}return s;}`;

export const bodyVertex = vert(`
varying vec3 vN,vW,vL;varying vec2 vUv;
void main(){
vUv=uv;vL=position;
vN=mat3(modelMatrix)*normal;
vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;
gl_Position=projectionMatrix*viewMatrix*w;
#include <logdepthbuf_vertex>
}`);

export const bodyFragment = frag(`
varying vec3 vN,vW,vL;varying vec2 vUv;
uniform sampler2D surface,cloud,night,under;
uniform vec3 sun,tint,ringN;
uniform vec4 occ[4];
uniform vec2 ring;
uniform sampler2D ringMap;
uniform float tick,kind,ready,part,sunSize,bump,haze,seed,feature,detail,blood,speck;
${noise}
// height field for worlds without a map: craters over soft terrain
float crater(vec3 p,float s){
vec3 q=p*s,c=floor(q);float h=0.;
for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){
vec3 g=c+vec3(x,y,z);float k=hash(g+seed);
vec3 o=g+.5+.55*(vec3(hash(g+3.7),hash(g+9.2),hash(g+5.5))-.5);
float r=.18+.42*k*k,d=length(q-o)/r;
if(d<1.5)h+=r*(d<1.?(d*d-1.)*.9+.22:.22*smoothstep(1.5,1.,d));
}
return h/s;}
float relief(vec3 p){
float h=.05*fbm(p*2.3+seed)+crater(p,2.3)*.7+crater(p,5.)*.8+crater(p,11.)*.8;
if(detail>0.)h+=crater(p,27.)*.8*detail;
if(feature>.5&&feature<1.5){float d=distance(p,normalize(vec3(-.1,.03,1.)))/.34;h+=(d<1.?-.10*(1.-d*d)+.028:.028*smoothstep(1.3,1.,d))+.05*exp(-60.*d*d);}
if(feature>1.5&&feature<2.5)h+=crater(p,8.)*2.2+crater(p,16.)*2.;
if(feature>2.5&&feature<3.5){float a=vnoise(p*2.+seed);h+=.02*sin(60.*(a>.5?p.x+p.y:p.y-p.z)+6.*a)*smoothstep(.45,.55,a);}
if(feature>3.5){float g=abs(fbm(p*1.7+seed)-.5);h-=.05*smoothstep(.035,.0,g);}
return h;}
void main(){
#include <logdepthbuf_fragment>
vec3 n=normalize(vN),v=normalize(cameraPosition-vW);
float facing=max(dot(n,v),0.);
if(kind<.5){ // stars
vec2 u=vUv;
vec3 a=texture2D(surface,u+vec2(tick*.0012,0.)).rgb;
float b=texture2D(surface,u*vec2(3.,2.)-vec2(tick*.002,0.)).g;
vec3 p=normalize(vL);
float g=fbm(p*26.+vec3(0.,tick*.05,0.)),g2=vnoise(p*95.+vec3(tick*.12));
float heat=a.g*.8+b*.3+g*.42+g2*.1*detail-.12;
float fire=smoothstep(.3,1.2,heat);
vec3 light=mix(tint*.62,mix(tint,vec3(1.),.45)*1.18,fire)+pow(fire,4.)*.22;
float limb=.42+.58*pow(facing,.55);
gl_FragColor=vec4(light*limb+tint*pow(1.-facing,3.)*.28,1.);return;}
if(kind>6.5){gl_FragColor=vec4(0.,0.,0.,1.);return;} // black hole
vec2 uv0=vUv;
if(kind>2.5&&kind<3.5)uv0.x+=.0035*sin(uv0.y*70.+tick*.03)+.002*sin(uv0.y*160.-tick*.05+uv0.x*12.566);
vec3 base;
if(ready>.5){
base=texture2D(surface,uv0).rgb;
if(part>0.)base=mix(base,texture2D(under,uv0).rgb,part);
if(bump>0.){
vec2 px=vec2(1./2048.,1./1024.);vec3 k=vec3(.333);
float hx=dot(texture2D(surface,uv0+vec2(px.x,0.)).rgb-texture2D(surface,uv0-vec2(px.x,0.)).rgb,k);
float hy=dot(texture2D(surface,uv0+vec2(0.,px.y)).rgb-texture2D(surface,uv0-vec2(0.,px.y)).rgb,k);
vec3 dx=dFdx(vW),dy=dFdy(vW);vec2 ux=dFdx(uv0),uy=dFdy(uv0);
float det=ux.x*uy.y-ux.y*uy.x;
if(abs(det)>1e-14&&abs(ux.x)<.3&&abs(uy.x)<.3){
vec3 t=normalize((dx*uy.y-dy*ux.y)*sign(det)),bt=normalize((dy*ux.x-dx*uy.x)*sign(det));
n=normalize(n-bump*(hx*t+hy*bt));}
}
}else{
vec3 p=normalize(vL);
float h=relief(p),e=.004;
vec3 grad=(vec3(relief(p+vec3(e,0,0)),relief(p+vec3(0,e,0)),relief(p+vec3(0,0,e)))-h)/e;
vec3 dpx=dFdx(vW),dpy=dFdy(vW),qx=dFdx(p),qy=dFdy(p);
vec3 r1=cross(dpy,n),r2=cross(n,dpx);float det=dot(dpx,r1);
vec3 sg=sign(det)*(dot(grad,qx)*r1+dot(grad,qy)*r2);
n=normalize(abs(det)*n-sg*1.1);
float tone=.72+.55*fbm(p*3.1+seed*1.7)-.12*fbm(p*17.);
base=tint*tone*(1.+h*2.2);
}
float inc=dot(n,sun),geo=dot(normalize(vN),sun);
float lit=pow(max(inc,0.),haze>0.?.72:.62)*smoothstep(-.04,.1,geo);
// moons and planets that stand in the light
float shade=1.;
for(int i=0;i<4;i++){if(occ[i].w<=0.)continue;
vec3 q=occ[i].xyz-vW;float t=dot(q,sun);if(t<=0.)continue;
float d=length(q-t*sun),w=t*sunSize,r=occ[i].w,cover=min(1.,r*r/max(w*w,1e-20));
shade*=1.-cover*(1.-smoothstep(max(r-w,0.),r+w,d));}
if(ring.y>0.){ // shadow of the rings
float d=dot(sun,ringN);vec3 c=vW-ringO;float t=-dot(c,ringN)/d;
if(t>0.){float r=length(c+t*sun)/ringR;
if(r>ring.x&&r<ring.y)shade*=1.-.86*texture2D(ringMap,vec2((r-ring.x)/(ring.y-ring.x),.5)).a;}}
vec3 col;
if(kind>.5&&kind<1.5){ // Earth
float day=smoothstep(-.12,.2,geo)*shade;
float water=smoothstep(.015,.15,base.b-base.r);
float cover=texture2D(cloud,vUv+vec2(.00012*tick,0.)).r;
float cshade=texture2D(cloud,vUv+vec2(.00012*tick,0.)+vec2(.0014,.0008)).r;
col=base*(.012+1.08*lit*shade*(1.-.35*cshade));
float spec=pow(max(0.,dot(reflect(-sun,normalize(vN)),v)),110.);
col+=water*spec*vec3(1.,.87,.62)*day*.42*(1.-cover);
vec3 city=texture2D(night,vUv).rgb;
col+=pow(city,vec3(1.35))*vec3(1.25,1.,.7)*(1.-smoothstep(-.12,.2,geo))*1.7*(1.-.7*cover);
col=mix(col,vec3(1.03,1.03,1.05)*(.012+lit*shade)*mix(vec3(1.,.72,.5),vec3(1.),smoothstep(0.,.35,geo)),cover*.93);
}else{
col=base*(.012+(kind<2.5?1.2:1.1)*lit*shade);
col+=base*vec3(.42,.12,.045)*blood*(1.-shade)*max(geo,0.);
}
col=mix(col,base*1.15,.55*speck);
gl_FragColor=vec4(col,1.);
}`).replace("uniform vec2 ring;", "uniform vec2 ring;uniform vec3 ringO;uniform float ringR;");

// Thin glowing shell, brightest where you look through the most air
export const airVertex = vert(`
varying vec3 vW;
void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;
#include <logdepthbuf_vertex>
}`);
export const airFragment = frag(`
varying vec3 vW;uniform vec3 center,sun,tint;uniform float R,H,power,shade;
void main(){
#include <logdepthbuf_fragment>
vec3 ro=(cameraPosition-center)/R,rd=normalize(vW-cameraPosition);
float t=-dot(ro,rd);vec3 c=ro+rd*t;float b=length(c);
vec3 n;float I;
if(b>1.){I=exp(-(b-1.)/H)*smoothstep(1.+H*6.,1.+H*3.,b);n=c/b;}
else{float s=sqrt(1.-b*b);n=ro+rd*(t-s);I=pow(1.-s,3.2)*.95+.05*(1.-s);}
float mu=dot(n,sun),day=smoothstep(-.22,.3,mu);
float dusk=exp(-pow(mu*7.,2.));
vec3 col=mix(tint,vec3(1.,.52,.25),dusk*.45);
float fwd=pow(max(dot(rd,sun),0.),6.);
gl_FragColor=vec4(col*I*power*day*(1.+1.6*fwd),1.);
}`);

export const ringVertex = vert(`
varying vec3 vW;varying float vR;
void main(){vR=length(position.xy);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;
#include <logdepthbuf_vertex>
}`);
export const ringFragment = frag(`
varying vec3 vW;varying float vR;
uniform sampler2D map;uniform vec3 center,sun,normal,tint;uniform vec2 span;uniform float R,style,sunSize;
float band(float r,float c,float w){return exp(-pow((r-c)/w,2.));}
void main(){
#include <logdepthbuf_fragment>
float u=(vR-span.x)/(span.y-span.x);vec4 c;
if(style<.5)c=texture2D(map,vec2(u,.5));
else if(style<1.5){float a=.0;
a+=.16*band(vR,1.642,.004)+.18*band(vR,1.654,.004)+.18*band(vR,1.669,.004)+.3*band(vR,1.752,.005)+.3*band(vR,1.789,.005)+.22*band(vR,1.845,.005)+.24*band(vR,1.864,.005)+.26*band(vR,1.891,.006)+.75*band(vR,2.0,.011);
c=vec4(vec3(1.),a);}
else c=vec4(vec3(1.),.4*smoothstep(0.,.15,u)*smoothstep(1.,.85,u));
vec3 v=normalize(cameraPosition-vW);
float ls=dot(sun,normal),lv=dot(v,normal);
float same=step(0.,ls*lv);
float light=mix(.28+.5*(1.-c.a),1.,same)*(.55+.45*sqrt(abs(ls)));
vec3 q=center-vW;float t=dot(q,sun);
if(t>0.){float d=length(q-t*sun);light*=mix(.03,1.,smoothstep(R*.985,R*1.01,d));}
float back=pow(max(dot(-v,sun),0.),8.);
gl_FragColor=vec4(c.rgb*tint*(light*1.6+back*.7),c.a);
}`);

// Orbit ribbons. Offsets are measured from the body itself, so lines stay
// steady even when the camera is a few metres away from something 170 AU out.
export const compact = `
uniform float kx[10],ky[10];uniform float squash;
vec3 cmap(vec3 h){if(squash<.5)return h;float r=length(h);if(r<1e-9)return h;float m=ky[1]/kx[1]*r;
for(int i=1;i<9;i++)if(r>kx[i])m=mix(ky[i],ky[i+1],(log(r)-log(kx[i]))/(log(kx[i+1])-log(kx[i])));
if(r>kx[9])m=ky[9]*(1.+.42*log(r/kx[9]));
return h*(m/r);}`;
export const orbitVertex = vert(`
attribute float s,side;
uniform vec3 A,B,at,helio,view;uniform float E,hyper,px,scale,warp,reach;
varying float vS,vSide;
${compact}
vec3 off(float d){
if(hyper>.5){float a=2.*sinh(d*.5);return A*(a*sinh(E+d*.5))+B*(a*cosh(E+d*.5));}
float a=2.*sin(d*.5);return A*(-a*sin(E+d*.5))+B*(a*cos(E+d*.5));}
vec3 pos(float d){vec3 o=off(d);if(warp>.5&&squash>.5)return (cmap(helio+o)-view)*scale+at;return o*scale+at;}
void main(){
float u=sign(s)*pow(abs(s),2.4),d=u*reach;
if(hyper>.5)d=u<0.?u*(reach+E):u*(reach-E);
float e=max(abs(d)*.01,1e-5);
vec3 p=pos(d),q=pos(d+e);
vec4 a=viewMatrix*vec4(p,1.),b=viewMatrix*vec4(q,1.);
vec3 n=cross(normalize(b.xyz-a.xyz),normalize(a.xyz));float l=length(n);
n=l>1e-5?n/l:vec3(0.,1.,0.);
a.xyz+=n*side*px*abs(a.z);
vS=s;vSide=side;
gl_Position=projectionMatrix*a;
#include <logdepthbuf_vertex>
}`);
export const orbitFragment = frag(`
varying float vS,vSide;uniform vec3 color;uniform float opacity;
void main(){
#include <logdepthbuf_fragment>
float trail=vS<0.?mix(.3,1.,pow(1.+vS,1.6)):.3*(1.-.25*vS);
float edge=1.-smoothstep(.35,1.,abs(vSide));
gl_FragColor=vec4(color,opacity*trail*edge);
}`);

export const beltVertex = vert(`
attribute vec3 el;attribute vec3 an;attribute float shade;
uniform vec3 target;uniform float days,scale,px;varying float vA;
${compact}
void main(){
float a=el.x,e=el.y,i=el.z,n=.01720209895/(a*sqrt(a));
float M=an.z+n*days,E=M+e*sin(M);E=M+e*sin(E);E=M+e*sin(E);
float x=a*(cos(E)-e),y=a*sqrt(1.-e*e)*sin(E);
float cw=cos(an.y),sw=sin(an.y),cn=cos(an.x),sn=sin(an.x),ci=cos(i),si=sin(i);
float X=x*cw-y*sw,Y=x*sw+y*cw;
vec3 h=vec3(X*cn-Y*sn*ci,Y*si,-(X*sn+Y*cn*ci));
vec4 p=viewMatrix*vec4((cmap(h)-target)*scale,1.);
gl_Position=projectionMatrix*p;
gl_PointSize=px*clamp(1.15/length(p.xyz)+.55,1.,2.6)*(.7+.6*shade);
vA=shade;
#include <logdepthbuf_vertex>
}`);
export const dotFragment = frag(`
varying float vA;uniform vec3 color;uniform float opacity;
void main(){
#include <logdepthbuf_fragment>
float r=length(gl_PointCoord-.5);
gl_FragColor=vec4(color,opacity*(.35+.65*vA)*(1.-smoothstep(.25,.5,r)));
}`);
export const debrisVertex = vert(`
uniform vec3 target;uniform float scale,px;varying float vA;
void main(){vA=.8;gl_Position=projectionMatrix*viewMatrix*vec4((position-target)*scale,1.);gl_PointSize=px*1.7;
#include <logdepthbuf_vertex>
}`);

export const tailVertex = vert(`
attribute vec2 st;uniform vec3 at,dir,bend;uniform float len,wide,root;varying vec2 vSt;
void main(){
vec3 c=at+dir*len*st.x+bend*len*st.x*st.x;
vec3 tangent=normalize(dir+2.*bend*st.x),v=normalize(cameraPosition-c);
vec3 n=normalize(cross(tangent,v));
vSt=st;
gl_Position=projectionMatrix*viewMatrix*vec4(c+n*st.y*(root+wide*len*pow(st.x,.8)),1.);
#include <logdepthbuf_vertex>
}`);
export const tailFragment = frag(`
varying vec2 vSt;uniform vec3 color;uniform float opacity,tick,streak;
${noise}
void main(){
#include <logdepthbuf_fragment>
float y=vSt.y,x=vSt.x;
float core=exp(-y*y*4.5)*(1.-y*y);
float rays=mix(1.,.55+.9*vnoise(vec3(y*9.,x*5.-tick*.12,3.)),streak);
float a=core*rays*pow(1.-x,1.7)*(.35+.65*exp(-x*3.5));
gl_FragColor=vec4(color*a*opacity,1.);
}`);

export const starVertex = `
attribute float mag;attribute vec3 color;varying vec3 c;uniform float power,px,tick;varying float big;
void main(){c=color*power*clamp(1.35-mag*.16,.2,1.5);big=clamp((2.2-mag)/3.5,0.,1.);
gl_PointSize=px*(2.1+pow(max(0.,6.-mag),2.)*.42);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
export const starFragment = `
varying vec3 c;varying float big;void main(){vec2 p=gl_PointCoord-.5;float r=length(p);
float spike=big*.35*(exp(-abs(p.x)*90.)*exp(-abs(p.y)*9.)+exp(-abs(p.y)*90.)*exp(-abs(p.x)*9.));
gl_FragColor=vec4(mix(c,vec3(1.),.5*exp(-90.*r*r)),(exp(-60.*r*r)+.16*exp(-13.*r*r)+spike)*smoothstep(.5,.35,r));}`;

// Translucent holographic scale-comparison ghost (subtle map + lat/lon graticule + golden rim)
export const ghostVertex = vert(`
varying vec3 vN,vW;varying vec2 vUv;
void main(){
vUv=uv;vN=normalize(mat3(modelMatrix)*normal);
vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;
gl_Position=projectionMatrix*viewMatrix*w;
#include <logdepthbuf_vertex>
}`);
export const ghostFragment = frag(`
varying vec3 vN,vW;varying vec2 vUv;
uniform sampler2D surface;uniform vec3 tint;uniform float textured,tick;
void main(){
#include <logdepthbuf_fragment>
vec3 n=normalize(vN),v=normalize(cameraPosition-vW);
float rim=pow(1.-max(dot(n,v),0.),2.1);
vec2 g=abs(fract(vUv*vec2(12.,6.)+.5)-.5);
float grid=1.-smoothstep(.02,.055,min(g.x,g.y));
vec3 tex=textured>.5?texture2D(surface,vUv+vec2(tick*.003,0.)).rgb:tint;
vec3 col=mix(tex*1.05,tint*1.25,.42+rim*.5)+tint*grid*.38;
float alpha=clamp(.22+rim*.65+grid*.22,0.,.92);
gl_FragColor=vec4(col,alpha);
}`);

// Expanding light-speed pulse or collision shockwave ring
export const waveVertex = vert(`
varying vec2 vP;
void main(){
vP=position.xy;
vec4 w=modelMatrix*vec4(position,1.);
gl_Position=projectionMatrix*viewMatrix*w;
#include <logdepthbuf_vertex>
}`);
export const waveFragment = frag(`
varying vec2 vP;uniform vec3 color;uniform float opacity;
void main(){
#include <logdepthbuf_fragment>
float r=length(vP);
if(r>1.)discard;
float lead=exp(-pow((1.-r)*34.,2.));
float trail=smoothstep(.62,1.,r)*pow(r,5.)*.42;
float a=(lead+trail)*opacity;
gl_FragColor=vec4(color*(1.+lead*.5),a);
}`);

// Imagined worlds around other stars (see aliens.js for what each style means)
export const alienFragment = frag(`
varying vec3 vN,vW,vL;varying vec2 vUv;
uniform vec3 sun,sun2,a,b,c,life,light1,light2;uniform float style,seed,alive,cities,tick,second;
${noise}
float ridge(vec3 p){return 1.-abs(2.*fbm(p)-1.);}
float dots(vec3 p,float s,float few){vec3 q=p*s,i=floor(q);float k=hash(i+seed);
vec3 o=.5+.5*(vec3(hash(i+3.1),hash(i+7.7),hash(i+5.3))-.5);return step(few,k)*exp(-pow(length(fract(q)-o)*5.,2.))*(.4+.6*hash(i+1.9));}
void main(){
#include <logdepthbuf_fragment>
vec3 n=normalize(vN),v=normalize(cameraPosition-vW),p=normalize(vL);
float g=dot(n,sun),g2=dot(n,sun2)*second,night=1.-smoothstep(-.16,.08,g);
vec3 q=p+seed*vec3(1.,2.7,-3.9)+vec3(3.,31.,67.),col,glowing=vec3(0.);float spec=0.,cover=0.,bump=0.;
if(style<3.5){ // seas, land and ice
float h=fbm(q*1.9)+.32*(fbm(q*6.3)-.5)+.1*(fbm(q*24.)-.5);
float sea=style<1.5?.5:style<2.5?.52:2.;
float land=smoothstep(sea-.006,sea+.012,h);
vec3 water=mix(a,a*1.75+.015,pow(smoothstep(sea-.09,sea,h),3.)*step(style,2.5));
if(style>2.5)water=mix(a,b,smoothstep(.35,.72,fbm(q*2.4+fbm(q*3.)*1.6)));
vec3 soil=mix(b*.65,b*1.35,fbm(q*8.))*(.75+.6*(h-sea)*4.);
float place=style<1.5?exp(-pow((g-.1)/.24,2.)):smoothstep(.95,.5,abs(p.y)+.3*(fbm(q*3.)-.5));
float grown=alive*land*place*smoothstep(.36,.56,fbm(q.yzx*4.7+.8*fbm(q*9.)+3.));
soil=mix(soil,life*(.55+.7*fbm(q*22.)),grown*.92);
col=mix(water,soil,land);
float cold=style<1.5?smoothstep(-.02,-.3,g+.3*(fbm(q*5.)-.5)):style<2.5?smoothstep(.74,.84,abs(p.y)+.22*(fbm(q*5.)-.5)):0.;
col=mix(col,c*(.8+.3*fbm(q*15.)),cold);
spec=(1.-land)*(1.-cold);
bump=land*(fbm(q*11.)-.5);
vec3 w=q+vec3(tick*.0025,0.,0.);
cover=smoothstep(.53,.78,fbm(w*2.6+1.7*fbm(w*vec3(2.,3.6,2.)+4.)))*(style<1.5?.75:.9);
if(style<1.5)cover=max(cover,.8*smoothstep(.93,1.,g+.09*fbm(w*9.)));
if(style>2.5){float s=ridge(q*2.3+1.1*fbm(q*4.+tick*.004));glowing=life*alive*smoothstep(.42,.62,fbm(q*1.6+5.))*(pow(s,16.)*.35+pow(s,48.)*.8+.9*dots(p,70.,.7)*smoothstep(.55,.9,s));glowing*=.8+.2*sin(tick*.6+q.x*9.);}
else{glowing=life*grown*(style<1.5?.34:.07)*(.4+pow(fbm(q*30.),2.)*2.4);
if(cities>0.){float coast=exp(-pow((h-sea-.018)/.03,2.)),town=smoothstep(.42,.62,fbm(q*5.+9.));
glowing+=vec3(1.,.72,.36)*alive*land*(1.-cold)*town*(coast+.18)*(dots(p,75.,.45)*2.+dots(p,150.,.4)*1.5+.1*coast);}}
glowing*=1.-.8*cover;
}else if(style<4.5){ // molten
float day=smoothstep(-.35,.75,g+.25*(fbm(q*3.)-.5));
float r=ridge(q*2.6+.7*fbm(q*5.)),f=ridge(q*8.+2.);
float melt=smoothstep(mix(.95,.6,day),1.,r)+.5*smoothstep(mix(1.,.8,day),1.,f);
col=mix(a,b,fbm(q*9.))*(.7+.7*fbm(q*22.));
glowing=mix(c*.8,vec3(1.,.78,.4),clamp(melt*day,0.,1.))*melt*(.35+1.15*day);
bump=fbm(q*14.)-.5;
}else{ // giants
float t=tick*.004,lat=p.y+.035*(fbm(q*vec3(3.,7.,3.)+t)-.5);
float s=fbm(vec3(lat*11.,seed,0.)),fine=fbm(vec3(p.x*2.6+t,lat*26.,p.z*2.6)+1.4*fbm(q*vec3(4.,12.,4.)-t));
col=mix(b,a,smoothstep(.3,.62,s+.35*(fine-.5)));col=mix(col,c,smoothstep(.55,.82,fine+.25*(s-.5))*.7);
if(style<5.5)glowing=life*alive*(dots(p+vec3(t*.1,0.,0.),22.,.72)*2.2+dots(p-vec3(t*.1,0.,0.),46.,.66)*1.5)*smoothstep(.4,.6,fbm(q*3.+t))*(.6+.4*sin(tick+q.y*30.));
else{ // iron rain on the evening side
col=mix(b*.6,col,smoothstep(-.3,.3,g));
float edge=exp(-pow((g+.14)/.13,2.)),streak=pow(vnoise(vec3(p.x*70.,p.y*9.+tick*.12,p.z*70.)+seed),3.);
glowing=vec3(1.,.42,.16)*edge*(.10+1.5*streak);glowing+=vec3(1.,.3,.12)*.5*smoothstep(.75,1.,g);}
}
float d=max(g+bump*.35*smoothstep(0.,.3,g),0.),lit=pow(d,.72)*smoothstep(-.05,.12,g);
float lit2=pow(max(g2,0.),.8);
vec3 sunlight=light1*lit*1.25+light2*lit2*.22;
col=col*(sunlight+vec3(.022,.026,.036)+second*vec3(.10,.075,.07)*(.35+.65*smoothstep(-1.,.2,g)));
float s1=pow(max(dot(reflect(-sun,n),v),0.),70.);
col+=light1*spec*s1*.5*step(0.,g);
col=mix(col,vec3(1.)*(sunlight*.95+.01),cover*.86);
col+=glowing*(style>3.5&&style<4.5?1.:style>5.5?1.:night);
gl_FragColor=vec4(col,1.);
}`);
