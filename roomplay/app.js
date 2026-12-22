(()=>{var mc=0,Vl=1,Ac=2;var bi=1,gc=2,ur=3,oi=0,qt=1,Dn=2,_i=0,cr=1,Hl=2,Gl=3,Wl=4,xc=5;var wi=100,vc=101,yc=102,Sc=103,Mc=104,bc=200,_c=201,wc=202,Tc=203,Xl=204,ql=205,Ec=206,Cc=207,Rc=208,Pc=209,Dc=210,Lc=211,Ic=212,Bc=213,Uc=214,aa=0,oa=1,la=2,Qi=3,fa=4,ua=5,ca=6,da=7,Zl=0,Fc=1,Nc=2,Ln=0,Yl=1,Ql=2,Jl=3,Kl=4,jl=5,$l=6,ef=7;var tf=300,Yn=301,li=302,as=303,os=304,ha=1e3,_n=1001,pa=1002,xt=1003,Za=1004;var nf=1005;var Gt=1006,Oc=1007;var Ti=1008;var Zt=1009,rf=1010,sf=1011,dr=1012,Ya=1013,mn=1014,an=1015,en=1016,Qa=1017,Ja=1018,Ei=1020,af=35902,of=35899,lf=1021,ff=1022,An=1023,En=1026,In=1027,uf=1028,Ka=1029,fi=1030,ja=1031;var $a=1033,ls=33776,fs=33777,us=33778,cs=33779,eo=35840,to=35841,no=35842,io=35843,ro=36196,so=37492,ao=37496,oo=37488,lo=37489,ds=37490,fo=37491,uo=37808,co=37809,ho=37810,po=37811,mo=37812,Ao=37813,go=37814,xo=37815,vo=37816,yo=37817,So=37818,Mo=37819,bo=37820,_o=37821,wo=36492,To=36494,Eo=36495,Co=36283,Ro=36284,hs=36285,Po=36286;var Rr=2300,ma=2301,ia=2302,Rl=2303,Pl=2400,Dl=2401,Ll=2402;var kc=3200;var Do=0,zc=1,Qn="",zt="srgb",Pr="srgb-linear",Dr="linear",at="srgb";var ra=7680;var Vc=519,Hc=512,Gc=513,Wc=514,cf=515,Xc=516,qc=517,df=518,hf=519,Zc=35044;var pf="300 es",nn=2e3,Ji=2001;function lh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var fh={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(fh.Float16Array=Float16Array);function uh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ki(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yc(){let i=Ki("canvas");return i.style.display="block",i}var Pu={},ji=null;function mf(...i){let e="THREE."+i.shift();ji?ji("log",e,...i):console.log(e,...i)}function Qc(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ne(...i){i=Qc(i);let e="THREE."+i.shift();if(ji)ji("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Fe(...i){i=Qc(i);let e="THREE."+i.shift();if(ji)ji("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function wn(...i){let e=i.join(" ");e in Pu||(Pu[e]=!0,Ne(...i))}function Jc(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Kc={[aa]:aa,[la]:ca,[fa]:fa,[Qi]:ua,[oa]:oa,[ca]:la,[da]:da,[ua]:Qi},Cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tl=Math.PI/180,Aa=180/Math.PI;function hr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bt[i&255]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function ch(i,e){return(i%e+e)%e}function nl(i,e,t){return(1-t)*i+t*e}function Lo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Af(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function dh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Af(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function hh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Af(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var pe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],f=n[r+1],u=n[r+2],d=n[r+3],c=s[a+0],h=s[a+1],g=s[a+2],y=s[a+3];if(d!==y||l!==c||f!==h||u!==g){let A=l*c+f*h+u*g+d*y;A<0&&(c=-c,h=-h,g=-g,y=-y,A=-A);let m=1-o;if(A<.9995){let M=Math.acos(A),T=Math.sin(M);m=Math.sin(m*M)/T,o=Math.sin(o*M)/T,l=l*m+c*o,f=f*m+h*o,u=u*m+g*o,d=d*m+y*o}else{l=l*m+c*o,f=f*m+h*o,u=u*m+g*o,d=d*m+y*o;let M=1/Math.sqrt(l*l+f*f+u*u+d*d);l*=M,f*=M,u*=M,d*=M}}e[t]=l,e[t+1]=f,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],f=n[r+2],u=n[r+3],d=s[a],c=s[a+1],h=s[a+2],g=s[a+3];return e[t]=o*g+u*d+l*h-f*c,e[t+1]=l*g+u*c+f*d-o*h,e[t+2]=f*g+u*h+o*c-l*d,e[t+3]=u*g-o*d-l*c-f*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,f=o(n/2),u=o(r/2),d=o(s/2),c=l(n/2),h=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=c*u*d+f*h*g,this._y=f*h*d-c*u*g,this._z=f*u*g+c*h*d,this._w=f*u*d-c*h*g;break;case"YXZ":this._x=c*u*d+f*h*g,this._y=f*h*d-c*u*g,this._z=f*u*g-c*h*d,this._w=f*u*d+c*h*g;break;case"ZXY":this._x=c*u*d-f*h*g,this._y=f*h*d+c*u*g,this._z=f*u*g+c*h*d,this._w=f*u*d-c*h*g;break;case"ZYX":this._x=c*u*d-f*h*g,this._y=f*h*d+c*u*g,this._z=f*u*g-c*h*d,this._w=f*u*d+c*h*g;break;case"YZX":this._x=c*u*d+f*h*g,this._y=f*h*d+c*u*g,this._z=f*u*g-c*h*d,this._w=f*u*d-c*h*g;break;case"XZY":this._x=c*u*d-f*h*g,this._y=f*h*d-c*u*g,this._z=f*u*g+c*h*d,this._w=f*u*d+c*h*g;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],f=t[2],u=t[6],d=t[10],c=n+o+d;if(c>0){let h=.5/Math.sqrt(c+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-f)*h,this._z=(a-r)*h}else if(n>o&&n>d){let h=2*Math.sqrt(1+n-o-d);this._w=(u-l)/h,this._x=.25*h,this._y=(r+a)/h,this._z=(s+f)/h}else if(o>d){let h=2*Math.sqrt(1+o-n-d);this._w=(s-f)/h,this._x=(r+a)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+d-n-o);this._w=(a-r)/h,this._x=(s+f)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,f=t._z,u=t._w;return this._x=n*u+a*o+r*f-s*l,this._y=r*u+a*l+s*o-n*f,this._z=s*u+a*f+n*l-r*o,this._w=a*u-n*o-r*l-s*f,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let f=Math.acos(o),u=Math.sin(f);l=Math.sin(l*f)/u,t=Math.sin(t*f)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Du.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Du.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,f=2*(a*r-o*n),u=2*(o*t-s*r),d=2*(s*n-a*t);return this.x=t+l*f+a*d-o*u,this.y=n+l*u+o*f-s*d,this.z=r+l*d+s*u-a*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return il.copy(this).projectOnVector(e),this.sub(il)}reflect(e){return this.sub(il.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},il=new L,Du=new Rn,Ve=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,a,o,l,f){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,f)}set(e,t,n,r,s,a,o,l,f){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],f=n[1],u=n[4],d=n[7],c=n[2],h=n[5],g=n[8],y=r[0],A=r[3],m=r[6],M=r[1],T=r[4],b=r[7],C=r[2],_=r[5],p=r[8];return s[0]=a*y+o*M+l*C,s[3]=a*A+o*T+l*_,s[6]=a*m+o*b+l*p,s[1]=f*y+u*M+d*C,s[4]=f*A+u*T+d*_,s[7]=f*m+u*b+d*p,s[2]=c*y+h*M+g*C,s[5]=c*A+h*T+g*_,s[8]=c*m+h*b+g*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],f=e[7],u=e[8];return t*a*u-t*o*f-n*s*u+n*o*l+r*s*f-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],f=e[7],u=e[8],d=u*a-o*f,c=o*l-u*s,h=f*s-a*l,g=t*d+n*c+r*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(r*f-u*n)*y,e[2]=(o*n-r*a)*y,e[3]=c*y,e[4]=(u*t-r*l)*y,e[5]=(r*s-o*t)*y,e[6]=h*y,e[7]=(n*l-f*t)*y,e[8]=(a*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),f=Math.sin(s);return this.set(n*l,n*f,-n*(l*a+f*o)+a+e,-r*f,r*l,-r*(-f*a+l*o)+o+t,0,0,1),this}scale(e,t){return wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rl.makeScale(e,t)),this}rotate(e){return wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rl.makeRotation(-e)),this}translate(e,t){return wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rl=new Ve,Lu=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iu=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ph(){let i={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===at&&(r.r=Hn(r.r),r.g=Hn(r.g),r.b=Hn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===at&&(r.r=Yi(r.r),r.g=Yi(r.g),r.b=Yi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Qn?Dr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pr]:{primaries:e,whitePoint:n,transfer:Dr,toXYZ:Lu,fromXYZ:Iu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:n,transfer:at,toXYZ:Lu,fromXYZ:Iu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),i}var tt=ph();function Hn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bi,ga=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bi===void 0&&(Bi=Ki("canvas")),Bi.width=e.width,Bi.height=e.height;let r=Bi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Bi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ki("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Hn(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hn(t[n]/255)*255):t[n]=Hn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mh=0,$i=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mh++}),this.uuid=hr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(sl(r[a].image)):s.push(sl(r[a]))}else s=sl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function sl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ga.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var Ah=0,al=new L,Ft=class i extends Cn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=_n,r=_n,s=Gt,a=Ti,o=An,l=Zt,f=i.DEFAULT_ANISOTROPY,u=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=hr(),this.name="",this.source=new $i(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=f,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(al).x}get height(){return this.source.getSize(al).y}get depth(){return this.source.getSize(al).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ha:e.x=e.x-Math.floor(e.x);break;case _n:e.x=e.x<0?0:1;break;case pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ha:e.y=e.y-Math.floor(e.y);break;case _n:e.y=e.y<0?0:1;break;case pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=tf;Ft.DEFAULT_ANISOTROPY=1;var ft=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=je(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,f=l[0],u=l[4],d=l[8],c=l[1],h=l[5],g=l[9],y=l[2],A=l[6],m=l[10];if(Math.abs(u-c)<.01&&Math.abs(d-y)<.01&&Math.abs(g-A)<.01){if(Math.abs(u+c)<.1&&Math.abs(d+y)<.1&&Math.abs(g+A)<.1&&Math.abs(f+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(f+1)/2,b=(h+1)/2,C=(m+1)/2,_=(u+c)/4,p=(d+y)/4,S=(g+A)/4;return T>b&&T>C?T<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(T),r=_/n,s=p/n):b>C?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=_/r,s=S/r):C<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),n=p/s,r=S/s),this.set(n,r,s,t),this}let M=Math.sqrt((A-g)*(A-g)+(d-y)*(d-y)+(c-u)*(c-u));return Math.abs(M)<.001&&(M=1),this.x=(A-g)/M,this.y=(d-y)/M,this.z=(c-u)/M,this.w=Math.acos((f+h+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xa=class extends Cn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Ft({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new $i(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wt=class extends xa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Lr=class extends Ft{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=xt,this.minFilter=xt,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var va=class extends Ft{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=xt,this.minFilter=xt,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ot=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,a,o,l,f,u,d,c,h,g,y,A){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,f,u,d,c,h,g,y,A)}set(e,t,n,r,s,a,o,l,f,u,d,c,h,g,y,A){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=f,m[6]=u,m[10]=d,m[14]=c,m[3]=h,m[7]=g,m[11]=y,m[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ui.setFromMatrixColumn(e,0).length(),s=1/Ui.setFromMatrixColumn(e,1).length(),a=1/Ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),f=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let c=a*u,h=a*d,g=o*u,y=o*d;t[0]=l*u,t[4]=-l*d,t[8]=f,t[1]=h+g*f,t[5]=c-y*f,t[9]=-o*l,t[2]=y-c*f,t[6]=g+h*f,t[10]=a*l}else if(e.order==="YXZ"){let c=l*u,h=l*d,g=f*u,y=f*d;t[0]=c+y*o,t[4]=g*o-h,t[8]=a*f,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=h*o-g,t[6]=y+c*o,t[10]=a*l}else if(e.order==="ZXY"){let c=l*u,h=l*d,g=f*u,y=f*d;t[0]=c-y*o,t[4]=-a*d,t[8]=g+h*o,t[1]=h+g*o,t[5]=a*u,t[9]=y-c*o,t[2]=-a*f,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let c=a*u,h=a*d,g=o*u,y=o*d;t[0]=l*u,t[4]=g*f-h,t[8]=c*f+y,t[1]=l*d,t[5]=y*f+c,t[9]=h*f-g,t[2]=-f,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let c=a*l,h=a*f,g=o*l,y=o*f;t[0]=l*u,t[4]=y-c*d,t[8]=g*d+h,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-f*u,t[6]=h*d+g,t[10]=c-y*d}else if(e.order==="XZY"){let c=a*l,h=a*f,g=o*l,y=o*f;t[0]=l*u,t[4]=-d,t[8]=f*u,t[1]=c*d+y,t[5]=a*u,t[9]=h*d-g,t[2]=g*d-h,t[6]=o*u,t[10]=y*d+c}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gh,e,xh)}lookAt(e,t,n){let r=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),jn.crossVectors(n,Qt),jn.lengthSq()===0&&(Math.abs(n.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),jn.crossVectors(n,Qt)),jn.normalize(),Es.crossVectors(Qt,jn),r[0]=jn.x,r[4]=Es.x,r[8]=Qt.x,r[1]=jn.y,r[5]=Es.y,r[9]=Qt.y,r[2]=jn.z,r[6]=Es.z,r[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],f=n[12],u=n[1],d=n[5],c=n[9],h=n[13],g=n[2],y=n[6],A=n[10],m=n[14],M=n[3],T=n[7],b=n[11],C=n[15],_=r[0],p=r[4],S=r[8],B=r[12],E=r[1],U=r[5],F=r[9],I=r[13],N=r[2],H=r[6],q=r[10],V=r[14],j=r[3],W=r[7],$=r[11],fe=r[15];return s[0]=a*_+o*E+l*N+f*j,s[4]=a*p+o*U+l*H+f*W,s[8]=a*S+o*F+l*q+f*$,s[12]=a*B+o*I+l*V+f*fe,s[1]=u*_+d*E+c*N+h*j,s[5]=u*p+d*U+c*H+h*W,s[9]=u*S+d*F+c*q+h*$,s[13]=u*B+d*I+c*V+h*fe,s[2]=g*_+y*E+A*N+m*j,s[6]=g*p+y*U+A*H+m*W,s[10]=g*S+y*F+A*q+m*$,s[14]=g*B+y*I+A*V+m*fe,s[3]=M*_+T*E+b*N+C*j,s[7]=M*p+T*U+b*H+C*W,s[11]=M*S+T*F+b*q+C*$,s[15]=M*B+T*I+b*V+C*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],f=e[13],u=e[2],d=e[6],c=e[10],h=e[14],g=e[3],y=e[7],A=e[11],m=e[15],M=l*h-f*c,T=o*h-f*d,b=o*c-l*d,C=a*h-f*u,_=a*c-l*u,p=a*d-o*u;return t*(y*M-A*T+m*b)-n*(g*M-A*C+m*_)+r*(g*T-y*C+m*p)-s*(g*b-y*_+A*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],f=e[6],u=e[10];return t*(a*u-o*f)-n*(s*u-o*l)+r*(s*f-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],f=e[7],u=e[8],d=e[9],c=e[10],h=e[11],g=e[12],y=e[13],A=e[14],m=e[15],M=t*o-n*a,T=t*l-r*a,b=t*f-s*a,C=n*l-r*o,_=n*f-s*o,p=r*f-s*l,S=u*y-d*g,B=u*A-c*g,E=u*m-h*g,U=d*A-c*y,F=d*m-h*y,I=c*m-h*A,N=M*I-T*F+b*U+C*E-_*B+p*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/N;return e[0]=(o*I-l*F+f*U)*H,e[1]=(r*F-n*I-s*U)*H,e[2]=(y*p-A*_+m*C)*H,e[3]=(c*_-d*p-h*C)*H,e[4]=(l*E-a*I-f*B)*H,e[5]=(t*I-r*E+s*B)*H,e[6]=(A*b-g*p-m*T)*H,e[7]=(u*p-c*b+h*T)*H,e[8]=(a*F-o*E+f*S)*H,e[9]=(n*E-t*F-s*S)*H,e[10]=(g*_-y*b+m*M)*H,e[11]=(d*b-u*_-h*M)*H,e[12]=(o*B-a*U-l*S)*H,e[13]=(t*U-n*B+r*S)*H,e[14]=(y*T-g*C-A*M)*H,e[15]=(u*C-d*T+c*M)*H,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,f=s*a,u=s*o;return this.set(f*a+n,f*o-r*l,f*l+r*o,0,f*o+r*l,u*o+n,u*l-r*a,0,f*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,f=s+s,u=a+a,d=o+o,c=s*f,h=s*u,g=s*d,y=a*u,A=a*d,m=o*d,M=l*f,T=l*u,b=l*d,C=n.x,_=n.y,p=n.z;return r[0]=(1-(y+m))*C,r[1]=(h+b)*C,r[2]=(g-T)*C,r[3]=0,r[4]=(h-b)*_,r[5]=(1-(c+m))*_,r[6]=(A+M)*_,r[7]=0,r[8]=(g+T)*p,r[9]=(A-M)*p,r[10]=(1-(c+y))*p,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Ui.set(r[0],r[1],r[2]).length(),o=Ui.set(r[4],r[5],r[6]).length(),l=Ui.set(r[8],r[9],r[10]).length();s<0&&(a=-a),cn.copy(this);let f=1/a,u=1/o,d=1/l;return cn.elements[0]*=f,cn.elements[1]*=f,cn.elements[2]*=f,cn.elements[4]*=u,cn.elements[5]*=u,cn.elements[6]*=u,cn.elements[8]*=d,cn.elements[9]*=d,cn.elements[10]*=d,t.setFromRotationMatrix(cn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=nn,l=!1){let f=this.elements,u=2*s/(t-e),d=2*s/(n-r),c=(t+e)/(t-e),h=(n+r)/(n-r),g,y;if(l)g=s/(a-s),y=a*s/(a-s);else if(o===nn)g=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===Ji)g=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return f[0]=u,f[4]=0,f[8]=c,f[12]=0,f[1]=0,f[5]=d,f[9]=h,f[13]=0,f[2]=0,f[6]=0,f[10]=g,f[14]=y,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=nn,l=!1){let f=this.elements,u=2/(t-e),d=2/(n-r),c=-(t+e)/(t-e),h=-(n+r)/(n-r),g,y;if(l)g=1/(a-s),y=a/(a-s);else if(o===nn)g=-2/(a-s),y=-(a+s)/(a-s);else if(o===Ji)g=-1/(a-s),y=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return f[0]=u,f[4]=0,f[8]=0,f[12]=c,f[1]=0,f[5]=d,f[9]=0,f[13]=h,f[2]=0,f[6]=0,f[10]=g,f[14]=y,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ui=new L,cn=new ot,gh=new L(0,0,0),xh=new L(1,1,1),jn=new L,Es=new L,Qt=new L,Bu=new ot,Uu=new Rn,Gn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],f=r[5],u=r[9],d=r[2],c=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(c,f),this._z=0);break;case"YXZ":this._x=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,f)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-a,f)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(c,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,f));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,f),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,f),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uu.setFromEuler(this),this.setFromQuaternion(Uu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vh=0,Fu=new L,Fi=new Rn,Nn=new ot,Cs=new L,Sr=new L,yh=new L,Sh=new Rn,Nu=new L(1,0,0),Ou=new L(0,1,0),ku=new L(0,0,1),zu={type:"added"},Mh={type:"removed"},Ni={type:"childadded",child:null},ol={type:"childremoved",child:null},ll=!0,fl=!0,Xt=class i extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Gn,n=new Rn,r=new L(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ot},normalMatrix:{value:new Ve}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=ll,this.matrixWorldAutoUpdate=fl,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.premultiply(Fi),this}rotateX(e){return this.rotateOnAxis(Nu,e)}rotateY(e){return this.rotateOnAxis(Ou,e)}rotateZ(e){return this.rotateOnAxis(ku,e)}translateOnAxis(e,t){return Fu.copy(e).applyQuaternion(this.quaternion),this.position.add(Fu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nu,e)}translateY(e){return this.translateOnAxis(Ou,e)}translateZ(e){return this.translateOnAxis(ku,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cs.copy(e):Cs.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Sr,Cs,this.up):Nn.lookAt(Cs,Sr,this.up),this.quaternion.setFromRotationMatrix(Nn),r&&(Nn.extractRotation(r.matrixWorld),Fi.setFromRotationMatrix(Nn),this.quaternion.premultiply(Fi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Fe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zu),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null):Fe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mh),ol.child=e,this.dispatchEvent(ol),ol.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zu),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,e,yh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,Sh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let f=0,u=l.length;f<u;f++){let d=l[f];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,f=this.material.length;l<f;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),f=a(e.textures),u=a(e.images),d=a(e.shapes),c=a(e.skeletons),h=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),f.length>0&&(n.textures=f),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),c.length>0&&(n.skeletons=c),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let l=[];for(let f in o){let u=o[f];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ll}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ll=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fl=e}};Xt.DEFAULT_UP=new L(0,1,0);var Tn=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},bh={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){a=!0;for(let y of e.hand.values()){let A=t.getJointPose(y,n),m=this._getHandJoint(f,y);A!==null&&(m.matrix.fromArray(A.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=A.radius),m.visible=A!==null}let u=f.joints["index-finger-tip"],d=f.joints["thumb-tip"],c=u.position.distanceTo(d.position),h=.02,g=.005;f.inputState.pinching&&c>h+g?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&c<=h-g&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bh)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),f!==null&&(f.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},jc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dn={h:0,s:0,l:0},pi={h:0,s:0,l:0};function ul(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=tt.workingColorSpace){if(e=ch(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=ul(a,s,e+1/3),this.g=ul(a,s,e),this.b=ul(a,s,e-1/3)}return tt.colorSpaceToWorking(this,r),this}setStyle(e,t=zt){function n(s){s!==void 0&&parseFloat(s)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let n=jc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}copyLinearToSRGB(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return tt.workingToColorSpace(Ut.copy(this),e),Math.round(je(Ut.r*255,0,255))*65536+Math.round(je(Ut.g*255,0,255))*256+Math.round(je(Ut.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Ut.copy(this),t);let n=Ut.r,r=Ut.g,s=Ut.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,f,u=(o+a)/2;if(o===a)l=0,f=0;else{let d=a-o;switch(f=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=f,e.l=u,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=zt){tt.workingToColorSpace(Ut.copy(this),e);let t=Ut.r,n=Ut.g,r=Ut.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(dn),this.setHSL(dn.h+e,dn.s+t,dn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(dn),e.getHSL(pi),dn.s===0&&(dn.h=pi.h),pi.s===0&&(pi.h=dn.h);let n=nl(dn.h,pi.h,t),r=nl(dn.s,pi.s,t),s=nl(dn.l,pi.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ut=new Xe;Xe.NAMES=jc;var Ir=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hn=new L,On=new L,cl=new L,kn=new L,Oi=new L,ki=new L,Vu=new L,dl=new L,hl=new L,pl=new L,ml=new ft,Al=new ft,gl=new ft,Br=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),hn.subVectors(e,t),r.cross(hn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){hn.subVectors(r,t),On.subVectors(n,t),cl.subVectors(e,t);let a=hn.dot(hn),o=hn.dot(On),l=hn.dot(cl),f=On.dot(On),u=On.dot(cl),d=a*f-o*o;if(d===0)return s.set(0,0,0),null;let c=1/d,h=(f*l-o*u)*c,g=(a*u-o*l)*c;return s.set(1-h-g,g,h)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,kn.x),l.addScaledVector(a,kn.y),l.addScaledVector(o,kn.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return ml.setScalar(0),Al.setScalar(0),gl.setScalar(0),ml.fromBufferAttribute(e,t),Al.fromBufferAttribute(e,n),gl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ml,s.x),a.addScaledVector(Al,s.y),a.addScaledVector(gl,s.z),a}static isFrontFacing(e,t,n,r){return hn.subVectors(n,t),On.subVectors(e,t),hn.cross(On).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),hn.cross(On).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Oi.subVectors(r,n),ki.subVectors(s,n),dl.subVectors(e,n);let l=Oi.dot(dl),f=ki.dot(dl);if(l<=0&&f<=0)return t.copy(n);hl.subVectors(e,r);let u=Oi.dot(hl),d=ki.dot(hl);if(u>=0&&d<=u)return t.copy(r);let c=l*d-u*f;if(c<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Oi,a);pl.subVectors(e,s);let h=Oi.dot(pl),g=ki.dot(pl);if(g>=0&&h<=g)return t.copy(s);let y=h*f-l*g;if(y<=0&&f>=0&&g<=0)return o=f/(f-g),t.copy(n).addScaledVector(ki,o);let A=u*g-h*d;if(A<=0&&d-u>=0&&h-g>=0)return Vu.subVectors(s,r),o=(d-u)/(d-u+(h-g)),t.copy(r).addScaledVector(Vu,o);let m=1/(A+y+c);return a=y*m,o=c*m,t.copy(n).addScaledVector(Oi,a).addScaledVector(ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,pn):pn.fromBufferAttribute(s,a),pn.applyMatrix4(e.matrixWorld),this.expandByPoint(pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rs.copy(n.boundingBox)),Rs.applyMatrix4(e.matrixWorld),this.union(Rs)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,pn),pn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Mr),Ps.subVectors(this.max,Mr),zi.subVectors(e.a,Mr),Vi.subVectors(e.b,Mr),Hi.subVectors(e.c,Mr),!xl(_h,zi,Vi,Hi,Ps)))return!1;$n.subVectors(Vi,zi),ei.subVectors(Hi,Vi),mi.subVectors(zi,Hi);let t=[0,-$n.z,$n.y,0,-ei.z,ei.y,0,-mi.z,mi.y,$n.z,0,-$n.x,ei.z,0,-ei.x,mi.z,0,-mi.x,-$n.y,$n.x,0,-ei.y,ei.x,0,-mi.y,mi.x,0];return xl(t,zi,Vi,Hi,Ps)?(Ds.crossVectors($n,ei),t=[Ds.x,Ds.y,Ds.z],xl(t,zi,Vi,Hi,Ps)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zn=[new L,new L,new L,new L,new L,new L,new L,new L],pn=new L,Rs=new Wn,zi=new L,Vi=new L,Hi=new L,$n=new L,ei=new L,mi=new L,Mr=new L,Ps=new L,Ds=new L,Ai=new L,_h=[1,0,0,0,1,0,0,0,1];function xl(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Ai.fromArray(i,s);let o=r.x*Math.abs(Ai.x)+r.y*Math.abs(Ai.y)+r.z*Math.abs(Ai.z),l=e.dot(Ai),f=t.dot(Ai),u=n.dot(Ai);if(Math.max(-Math.max(l,f,u),Math.min(l,f,u))>o)return!1}return!0}var _t=new L,Ls=new pe,wh=0,rn=class extends Cn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zc,this.updateRanges=[],this.gpuType=an,this.version=0,this._normalizationScale=e!==void 0?Af(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ls.fromBufferAttribute(this,t),Ls.applyMatrix3(e),this.setXY(t,Ls.x,Ls.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):dh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hh(e,this.array)}};var Ur=class extends rn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fr=class extends rn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var St=class extends rn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Th=new Wn,br=new L,vl=new L,yi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Th.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;br.subVectors(e,this.center);let t=br.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(br,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(br.copy(e.center).add(vl)),this.expandByPoint(br.copy(e.center).sub(vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Eh=0,tn=new ot,yl=new Xt,Gi=new L,Jt=new Wn,_r=new Wn,Mn=new L,Is=new L,Bs=new L,Kt=class i extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lh(e)?Fr:Ur)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ve().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,t,n){return tn.makeTranslation(e,t,n),this.applyMatrix4(tn),this}scale(e,t,n){return tn.makeScale(e,t,n),this.applyMatrix4(tn),this}lookAt(e){return yl.lookAt(e),yl.updateMatrix(),this.applyMatrix4(yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Jt.setFromBufferAttribute(s),this.morphTargetsRelative?(Is.addVectors(this.boundingBox.min,Jt.min),Bs.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(Is),this.boundingBox.expandByPoint(Bs)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Jt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];_r.setFromBufferAttribute(o),this.morphTargetsRelative?(Is.addVectors(Jt.min,_r.min),Bs.addVectors(Jt.max,_r.max),Jt.expandByPoint(Is),Jt.expandByPoint(Bs)):(Jt.expandByPoint(_r.min),Jt.expandByPoint(_r.max))}Jt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Mn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Mn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let f=0,u=o.count;f<u;f++)Mn.fromBufferAttribute(o,f),l&&(Gi.fromBufferAttribute(e,f),Mn.add(Gi)),r=Math.max(r,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new rn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],f=new Uint8Array(n.count);for(let B=0;B<n.count;B++)o[B]=new L,l[B]=new L;let u=new L,d=new L,c=new L,h=new pe,g=new pe,y=new pe,A=new L,m=new L;function M(B,E,U){f[B]=f[E]=f[U]=1,u.fromBufferAttribute(n,B),d.fromBufferAttribute(n,E),c.fromBufferAttribute(n,U),h.fromBufferAttribute(s,B),g.fromBufferAttribute(s,E),y.fromBufferAttribute(s,U),d.sub(u),c.sub(u),g.sub(h),y.sub(h);let F=1/(g.x*y.y-y.x*g.y);isFinite(F)&&(A.copy(d).multiplyScalar(y.y).addScaledVector(c,-g.y).multiplyScalar(F),m.copy(c).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(F),o[B].add(A),o[E].add(A),o[U].add(A),l[B].add(m),l[E].add(m),l[U].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let B=0,E=T.length;B<E;++B){let U=T[B],F=U.start,I=U.count;for(let N=F,H=Math.min(e.count,F+I);N<H;N+=3)M(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let b=new L,C=new L,_=new L,p=new L;function S(B){_.fromBufferAttribute(r,B),p.copy(_);let E=o[B];b.copy(E),b.sub(_.multiplyScalar(_.dot(E))).normalize(),b.lengthSq()===0&&(Math.abs(p.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(p,b).normalize()),C.crossVectors(p,E);let F=C.dot(l[B])<0?-1:1;a.setXYZW(B,b.x,b.y,b.z,F)}for(let B=0,E=n.count;B<E;++B)f[B]&&S(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new rn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let c=0,h=n.count;c<h;c++)n.setXYZ(c,0,0,0);let r=new L,s=new L,a=new L,o=new L,l=new L,f=new L,u=new L,d=new L;if(e)for(let c=0,h=e.count;c<h;c+=3){let g=e.getX(c+0),y=e.getX(c+1),A=e.getX(c+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,A),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),f.fromBufferAttribute(n,A),o.add(u),l.add(u),f.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(A,f.x,f.y,f.z)}else for(let c=0,h=t.count;c<h;c+=3)r.fromBufferAttribute(t,c+0),s.fromBufferAttribute(t,c+1),a.fromBufferAttribute(t,c+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),n.setXYZ(c+0,u.x,u.y,u.z),n.setXYZ(c+1,u.x,u.y,u.z),n.setXYZ(c+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(o,l){let f=o.array,u=o.itemSize,d=o.normalized,c=new f.constructor(l.length*u),h=0,g=0;for(let y=0,A=l.length;y<A;y++){o.isInterleavedBufferAttribute?h=l[y]*o.data.stride+o.offset:h=l[y]*u;for(let m=0;m<u;m++)c[g++]=f[h++]}return new rn(c,u,d)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],f=e(l,n);t.setAttribute(o,f)}let s=this.morphAttributes;for(let o in s){let l=[],f=s[o];for(let u=0,d=f.length;u<d;u++){let c=f[u],h=e(c,n);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let f=a[o];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let f in l)l[f]!==void 0&&(e[f]=l[f]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let f=n[l];e.data.attributes[l]=f.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let f=this.morphAttributes[l],u=[];for(let d=0,c=f.length;d<c;d++){let h=f[d];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let f in r){let u=r[f];this.setAttribute(f,u.clone(t))}let s=e.morphAttributes;for(let f in s){let u=[],d=s[f];for(let c=0,h=d.length;c<h;c++)u.push(d[c].clone(t));this.morphAttributes[f]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let f=0,u=a.length;f<u;f++){let d=a[f];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Sl=new L,Ch=new L,Rh=new Ve,Vt=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Sl.subVectors(n,t).cross(Ch.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Sl),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rh.getNormalMatrix(e),r=this.coplanarPoint(Sl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ph=0,Xn=class extends Cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=hr(),this.name="",this.type="Material",this.blending=cr,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xl,this.blendDst=ql,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ra,this.stencilZFail=ra,this.stencilZPass=ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Vt().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Vn=new L,Ml=new L,Us=new L,Fs=new L,nr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vn.copy(this.origin).addScaledVector(this.direction,t),Vn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ml.copy(e).add(t).multiplyScalar(.5),Us.copy(t).sub(e).normalize(),Fs.copy(this.origin).sub(Ml);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Us),o=Fs.dot(this.direction),l=-Fs.dot(Us),f=Fs.lengthSq(),u=Math.abs(1-a*a),d,c,h,g;if(u>0)if(d=a*l-o,c=a*o-l,g=s*u,d>=0)if(c>=-g)if(c<=g){let y=1/u;d*=y,c*=y,h=d*(d+a*c+2*o)+c*(a*d+c+2*l)+f}else c=s,d=Math.max(0,-(a*c+o)),h=-d*d+c*(c+2*l)+f;else c=-s,d=Math.max(0,-(a*c+o)),h=-d*d+c*(c+2*l)+f;else c<=-g?(d=Math.max(0,-(-a*s+o)),c=d>0?-s:Math.min(Math.max(-s,-l),s),h=-d*d+c*(c+2*l)+f):c<=g?(d=0,c=Math.min(Math.max(-s,-l),s),h=c*(c+2*l)+f):(d=Math.max(0,-(a*s+o)),c=d>0?s:Math.min(Math.max(-s,-l),s),h=-d*d+c*(c+2*l)+f);else c=a>0?-s:s,d=Math.max(0,-(a*c+o)),h=-d*d+c*(c+2*l)+f;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Ml).addScaledVector(Us,c),h}intersectSphere(e,t){if(e.radius<0)return null;Vn.subVectors(e.center,this.origin);let n=Vn.dot(this.direction),r=Vn.dot(Vn)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,f=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,c=this.origin;return f>=0?(n=(e.min.x-c.x)*f,r=(e.max.x-c.x)*f):(n=(e.max.x-c.x)*f,r=(e.min.x-c.x)*f),u>=0?(s=(e.min.y-c.y)*u,a=(e.max.y-c.y)*u):(s=(e.max.y-c.y)*u,a=(e.min.y-c.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-c.z)*d,l=(e.max.z-c.z)*d):(o=(e.max.z-c.z)*d,l=(e.min.z-c.z)*d),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Vn)!==null}intersectTriangle(e,t,n,r,s){let a=this.origin,o=this.direction,l=o.x,f=o.y,u=o.z,d=e.x-a.x,c=e.y-a.y,h=e.z-a.z,g=t.x-a.x,y=t.y-a.y,A=t.z-a.z,m=n.x-a.x,M=n.y-a.y,T=n.z-a.z,b=Math.abs(l),C=Math.abs(f),_=Math.abs(u),p,S,B,E,U,F,I,N,H,q,V,j;if(b>=C&&b>=_?(B=l,F=d,H=g,j=m,l>=0?(p=f,S=u,E=c,U=h,I=y,N=A,q=M,V=T):(p=u,S=f,E=h,U=c,I=A,N=y,q=T,V=M)):C>=_?(B=f,F=c,H=y,j=M,f>=0?(p=u,S=l,E=h,U=d,I=A,N=g,q=T,V=m):(p=l,S=u,E=d,U=h,I=g,N=A,q=m,V=T)):(B=u,F=h,H=A,j=T,u>=0?(p=l,S=f,E=d,U=c,I=g,N=y,q=m,V=M):(p=f,S=l,E=c,U=d,I=y,N=g,q=M,V=m)),B===0)return null;let W=p/B,$=S/B,fe=1/B,Me=E-W*F,He=U-$*F,Z=I-W*H,Ae=N-$*H,_e=q-W*j,Le=V-$*j,ge=_e*Ae-Le*Z,Ie=Me*Le-He*_e,ht=Z*He-Ae*Me;if(r){if(ge<0||Ie<0||ht<0)return null}else if((ge<0||Ie<0||ht<0)&&(ge>0||Ie>0||ht>0))return null;let Be=ge+Ie+ht;if(Be===0)return null;let Ye=fe*(ge*F+Ie*H+ht*j);return(Be>0?Ye<0:Ye>0)?null:this.at(Ye/Be,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ni=class extends Xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hu=new ot,gi=new nr,Ns=new yi,Gu=new L,Os=new L,ks=new L,zs=new L,Wu=new L,Xu=new L,qu=new L,Vs=new pe,Hs=new pe,Gs=new pe,bl=new ft,Ws=new ft,Zu=new L,Xs=new L,Tt=class extends Xt{constructor(e=new Kt,t=new ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){Ws.setScalar(0);for(let f=0,u=a.length;f<u;f++){let d=l[f];d!==0&&(bl.fromBufferAttribute(a[f],t),o?Ws.addScaledVector(bl,d):Ws.addScaledVector(bl.sub(n),d))}n.add(Ws)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ns.copy(n.boundingSphere),Ns.applyMatrix4(s),gi.copy(e.ray).recast(e.near),!(Ns.containsPoint(gi.origin)===!1&&(gi.intersectSphere(Ns,Gu)===null||gi.origin.distanceToSquared(Gu)>(e.far-e.near)**2))&&(Hu.copy(s).invert(),gi.copy(e.ray).applyMatrix4(Hu),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gi)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,f=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,c=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=c.length;g<y;g++){let A=c[g],m=a[A.materialIndex],M=Math.max(A.start,h.start),T=Math.min(o.count,Math.min(A.start+A.count,h.start+h.count));for(let b=M,C=T;b<C;b+=3){let _=o.getX(b),p=o.getX(b+1),S=o.getX(b+2);r=qs(this,m,e,n,f,u,d,_,p,S),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=A.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),y=Math.min(o.count,h.start+h.count);for(let A=g,m=y;A<m;A+=3){let M=o.getX(A),T=o.getX(A+1),b=o.getX(A+2);r=qs(this,a,e,n,f,u,d,M,T,b),r&&(r.faceIndex=Math.floor(A/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=c.length;g<y;g++){let A=c[g],m=a[A.materialIndex],M=Math.max(A.start,h.start),T=Math.min(l.count,Math.min(A.start+A.count,h.start+h.count));for(let b=M,C=T;b<C;b+=3){let _=b,p=b+1,S=b+2;r=qs(this,m,e,n,f,u,d,_,p,S),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=A.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),y=Math.min(l.count,h.start+h.count);for(let A=g,m=y;A<m;A+=3){let M=A,T=A+1,b=A+2;r=qs(this,a,e,n,f,u,d,M,T,b),r&&(r.faceIndex=Math.floor(A/3),t.push(r))}}}};function Dh(i,e,t,n,r,s,a,o){let l;if(e.side===qt?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===oi,o),l===null)return null;Xs.copy(o),Xs.applyMatrix4(i.matrixWorld);let f=t.ray.origin.distanceTo(Xs);return f<t.near||f>t.far?null:{distance:f,point:Xs.clone(),object:i}}function qs(i,e,t,n,r,s,a,o,l,f){i.getVertexAttribute("position",o,Os),i.getVertexAttribute("position",l,ks),i.getVertexAttribute("position",f,zs);let u=Dh(i,e,t,n,Os,ks,zs,Zu);if(u){let d=new L;Br.getBarycoord(Zu,Os,ks,zs,d),r&&(i.getVertexAttribute("uv",o,Vs),i.getVertexAttribute("uv",l,Hs),i.getVertexAttribute("uv",f,Gs),u.uv=new pe().addScaledVector(Vs,d.x).addScaledVector(Hs,d.y).addScaledVector(Gs,d.z)),s&&(i.getVertexAttribute("uv1",o,Vs),i.getVertexAttribute("uv1",l,Hs),i.getVertexAttribute("uv1",f,Gs),u.uv1=new pe().addScaledVector(Vs,d.x).addScaledVector(Hs,d.y).addScaledVector(Gs,d.z)),a&&(i.getVertexAttribute("normal",o,Wu),i.getVertexAttribute("normal",l,Xu),i.getVertexAttribute("normal",f,qu),u.normal=new L().addScaledVector(Wu,d.x).addScaledVector(Xu,d.y).addScaledVector(qu,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let c={a:o,b:l,c:f,normal:new L,materialIndex:0};Br.getNormal(Os,ks,zs,c.normal),u.face=c,u.barycoord=d}return u}var ya=class extends Ft{constructor(e=null,t=1,n=1,r,s,a,o,l,f=xt,u=xt,d,c){super(null,a,o,l,f,u,r,s,d,c),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xi=new yi,Lh=new pe(.5,.5),Zs=new L,ii=class{constructor(e=new Vt,t=new Vt,n=new Vt,r=new Vt,s=new Vt,a=new Vt){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=nn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],f=s[3],u=s[4],d=s[5],c=s[6],h=s[7],g=s[8],y=s[9],A=s[10],m=s[11],M=s[12],T=s[13],b=s[14],C=s[15];if(r[0].setComponents(f-a,h-u,m-g,C-M).normalize(),r[1].setComponents(f+a,h+u,m+g,C+M).normalize(),r[2].setComponents(f+o,h+d,m+y,C+T).normalize(),r[3].setComponents(f-o,h-d,m-y,C-T).normalize(),n)r[4].setComponents(l,c,A,b).normalize(),r[5].setComponents(f-l,h-c,m-A,C-b).normalize();else if(r[4].setComponents(f-l,h-c,m-A,C-b).normalize(),t===nn)r[5].setComponents(f+l,h+c,m+A,C+b).normalize();else if(t===Ji)r[5].setComponents(l,c,A,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(e){xi.center.set(0,0,0);let t=Lh.distanceTo(e.center);return xi.radius=.7071067811865476+t,xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Zs.x=r.normal.x>0?e.max.x:e.min.x,Zs.y=r.normal.y>0?e.max.y:e.min.y,Zs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Zs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yu=new ot,Sa=class i{constructor(){this.coordinateSystem=nn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Yu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new ii),n[r].setFromProjectionMatrix(Yu,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ii),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Nr=class extends Xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ma=new L,ba=new L,Qu=new ot,wr=new nr,Ys=new yi,_l=new L,Ju=new L,_a=class extends Xt{constructor(e=new Kt,t=new Nr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Ma.fromBufferAttribute(t,r-1),ba.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Ma.distanceTo(ba);e.setAttribute("lineDistance",new St(n,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ys.copy(n.boundingSphere),Ys.applyMatrix4(r),Ys.radius+=s,e.ray.intersectsSphere(Ys)===!1)return;Qu.copy(r).invert(),wr.copy(e.ray).applyMatrix4(Qu);let o=s/r.getMaxScaleOnAxis(),l=o*o,f=this.isLineSegments?2:1,u=n.index,c=n.attributes.position;if(u!==null){let h=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=h,A=g-1;y<A;y+=f){let m=u.getX(y),M=u.getX(y+1),T=Qs(this,e,wr,l,m,M,y);T&&t.push(T)}if(this.isLineLoop){let y=u.getX(g-1),A=u.getX(h),m=Qs(this,e,wr,l,y,A,g-1);m&&t.push(m)}}else{let h=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let y=h,A=g-1;y<A;y+=f){let m=Qs(this,e,wr,l,y,y+1,y);m&&t.push(m)}if(this.isLineLoop){let y=Qs(this,e,wr,l,g-1,h,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Qs(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(Ma.fromBufferAttribute(o,r),ba.fromBufferAttribute(o,s),t.distanceSqToSegment(Ma,ba,_l,Ju)>n)return;_l.applyMatrix4(i.matrixWorld);let f=e.ray.origin.distanceTo(_l);if(!(f<e.near||f>e.far))return{distance:f,point:Ju.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Ku=new L,ju=new L,wa=class extends _a{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Ku.fromBufferAttribute(t,r),ju.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Ku.distanceTo(ju);e.setAttribute("lineDistance",new St(n,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Or=class extends Ft{constructor(e=[],t=Yn,n,r,s,a,o,l,f,u){super(e,t,n,r,s,a,o,l,f,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ir=class extends Ft{constructor(e,t,n,r,s,a,o,l,f){super(e,t,n,r,s,a,o,l,f),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qn=class extends Ft{constructor(e,t,n=mn,r,s,a,o=xt,l=xt,f,u=En,d=1){if(u!==En&&u!==In)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:e,height:t,depth:d};super(c,r,s,a,o,l,u,n,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $i(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},kr=class extends qn{constructor(e,t=mn,n=Yn,r,s,a=xt,o=xt,l,f=En){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,s,a,o,l,f),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},zr=class extends Ft{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Pn=class i extends Kt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],f=[],u=[],d=[],c=0,h=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new St(f,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(d,2));function g(y,A,m,M,T,b,C,_,p,S,B){let E=b/p,U=C/S,F=b/2,I=C/2,N=_/2,H=p+1,q=S+1,V=0,j=0,W=new L;for(let $=0;$<q;$++){let fe=$*U-I;for(let Me=0;Me<H;Me++){let He=Me*E-F;W[y]=He*M,W[A]=fe*T,W[m]=N,f.push(W.x,W.y,W.z),W[y]=0,W[A]=0,W[m]=_>0?1:-1,u.push(W.x,W.y,W.z),d.push(Me/p),d.push(1-$/S),V+=1}}for(let $=0;$<S;$++)for(let fe=0;fe<p;fe++){let Me=c+fe+H*$,He=c+fe+H*($+1),Z=c+(fe+1)+H*($+1),Ae=c+(fe+1)+H*$;l.push(Me,He,Ae),l.push(He,Z,Ae),j+=6}o.addGroup(h,j,B),h+=j,c+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Vr=class i extends Kt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let f=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],c=[],h=[],g=0,y=[],A=n/2,m=0;M(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new St(d,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(h,2));function M(){let b=new L,C=new L,_=0,p=(t-e)/n;for(let S=0;S<=s;S++){let B=[],E=S/s,U=E*(t-e)+e;for(let F=0;F<=r;F++){let I=F/r,N=I*l+o,H=Math.sin(N),q=Math.cos(N);C.x=U*H,C.y=-E*n+A,C.z=U*q,d.push(C.x,C.y,C.z),b.set(H,p,q).normalize(),c.push(b.x,b.y,b.z),h.push(I,1-E),B.push(g++)}y.push(B)}for(let S=0;S<r;S++)for(let B=0;B<s;B++){let E=y[B][S],U=y[B+1][S],F=y[B+1][S+1],I=y[B][S+1];(e>0||B!==0)&&(u.push(E,U,I),_+=3),(t>0||B!==s-1)&&(u.push(U,F,I),_+=3)}f.addGroup(m,_,0),m+=_}function T(b){let C=g,_=new pe,p=new L,S=0,B=b===!0?e:t,E=b===!0?1:-1;for(let F=1;F<=r;F++)d.push(0,A*E,0),c.push(0,E,0),h.push(.5,.5),g++;let U=g;for(let F=0;F<=r;F++){let N=F/r*l+o,H=Math.cos(N),q=Math.sin(N);p.x=B*q,p.y=A*E,p.z=B*H,d.push(p.x,p.y,p.z),c.push(0,E,0),_.x=H*.5+.5,_.y=q*.5*E+.5,h.push(_.x,_.y),g++}for(let F=0;F<r;F++){let I=C+F,N=U+F;b===!0?u.push(N,N+1,I):u.push(N+1,N,I),S+=3}f.addGroup(m,S,b===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var jt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ne("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,f;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),f=n[r]-a,f<0)o=r+1;else if(f>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let u=n[r],c=n[r+1]-u,h=(a-u)/c;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new pe:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,r=[],s=[],a=[],o=new L,l=new ot;for(let h=0;h<=e;h++){let g=h/e;r[h]=this.getTangentAt(g,new L)}s[0]=new L,a[0]=new L;let f=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),c=Math.abs(r[0].z);u<=f&&(f=u,n.set(1,0,0)),d<=f&&(f=d,n.set(0,1,0)),c<=f&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(r[h-1],r[h]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(je(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(o,g))}a[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(je(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(h=-h);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],h*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},rr=class extends jt{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new pe){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),f=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),c=l-this.aX,h=f-this.aY;l=c*u-h*d+this.aX,f=c*d+h*u+this.aY}return n.set(l,f)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ta=class extends rr{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function gf(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,f){r(a,o,f*(o-s),f*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,f,u,d){let c=(a-s)/f-(o-s)/(f+u)+(o-a)/u,h=(o-a)/u-(l-a)/(u+d)+(l-o)/d;c*=u,h*=u,r(a,o,c,h)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var $u=new L,ec=new L,wl=new gf,Tl=new gf,El=new gf,Ea=class extends jt{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new L){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let f,u;this.closed||o>0?f=r[(o-1)%s]:(ec.subVectors(r[0],r[1]).add(r[0]),f=ec);let d=r[o%s],c=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:($u.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=$u),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(f.distanceToSquared(d),h),y=Math.pow(d.distanceToSquared(c),h),A=Math.pow(c.distanceToSquared(u),h);y<1e-4&&(y=1),g<1e-4&&(g=y),A<1e-4&&(A=y),wl.initNonuniformCatmullRom(f.x,d.x,c.x,u.x,g,y,A),Tl.initNonuniformCatmullRom(f.y,d.y,c.y,u.y,g,y,A),El.initNonuniformCatmullRom(f.z,d.z,c.z,u.z,g,y,A)}else this.curveType==="catmullrom"&&(wl.initCatmullRom(f.x,d.x,c.x,u.x,this.tension),Tl.initCatmullRom(f.y,d.y,c.y,u.y,this.tension),El.initCatmullRom(f.z,d.z,c.z,u.z,this.tension));return n.set(wl.calc(l),Tl.calc(l),El.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tc(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function Ih(i,e){let t=1-i;return t*t*e}function Bh(i,e){return 2*(1-i)*i*e}function Uh(i,e){return i*i*e}function Er(i,e,t,n){return Ih(i,e)+Bh(i,t)+Uh(i,n)}function Fh(i,e){let t=1-i;return t*t*t*e}function Nh(i,e){let t=1-i;return 3*t*t*i*e}function Oh(i,e){return 3*(1-i)*i*i*e}function kh(i,e){return i*i*i*e}function Cr(i,e,t,n,r){return Fh(i,e)+Nh(i,t)+Oh(i,n)+kh(i,r)}var Hr=class extends jt{constructor(e=new pe,t=new pe,n=new pe,r=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new pe){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Cr(e,r.x,s.x,a.x,o.x),Cr(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ca=class extends jt{constructor(e=new L,t=new L,n=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new L){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Cr(e,r.x,s.x,a.x,o.x),Cr(e,r.y,s.y,a.y,o.y),Cr(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gr=class extends jt{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends jt{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wr=class extends jt{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Er(e,r.x,s.x,a.x),Er(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends jt{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Er(e,r.x,s.x,a.x),Er(e,r.y,s.y,a.y),Er(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xr=class extends jt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],f=r[a],u=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return n.set(tc(o,l.x,f.x,u.x,d.x),tc(o,l.y,f.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new pe().fromArray(r))}return this}},Il=Object.freeze({__proto__:null,ArcCurve:Ta,CatmullRomCurve3:Ea,CubicBezierCurve:Hr,CubicBezierCurve3:Ca,EllipseCurve:rr,LineCurve:Gr,LineCurve3:Ra,QuadraticBezierCurve:Wr,QuadraticBezierCurve3:Pa,SplineCurve:Xr}),Da=class extends jt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Il[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),f=l===0?0:1-a/l;return o.getPointAt(f,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let f=0;f<l.length;f++){let u=l[f];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Il[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},qr=class extends Da{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Gr(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Wr(this.currentPoint.clone(),new pe(e,t),new pe(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new Hr(this.currentPoint.clone(),new pe(e,t),new pe(n,r),new pe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Xr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){let f=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+f,t+u,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){let f=new rr(e,t,n,r,s,a,o,l);if(this.curves.length>0){let d=f.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(f);let u=f.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},sr=class extends qr{constructor(e){super(e),this.uuid=hr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new qr().fromJSON(r))}return this}};function zh(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=$c(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,f;if(n&&(s=Xh(i,e,s,t)),i.length>80*t){o=i[0],l=i[1];let u=o,d=l;for(let c=t;c<r;c+=t){let h=i[c],g=i[c+1];h<o&&(o=h),g<l&&(l=g),h>u&&(u=h),g>d&&(d=g)}f=Math.max(u-o,d-l),f=f!==0?32767/f:0}return Zr(s,a,t,o,l,f,0),a}function $c(i,e,t,n,r){let s;if(r===np(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=nc(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=nc(a/n|0,i[a],i[a+1],s);return s&&ar(s,s.next)&&(Qr(s),s=s.next),s}function Si(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ar(t,t.next)||gt(t.prev,t,t.next)===0)){if(Qr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Zr(i,e,t,n,r,s,a){if(!i)return;!a&&s&&Jh(i,n,r,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,f=i.next;if(s?Hh(i,n,r,s):Vh(i)){e.push(l.i,i.i,f.i),Qr(i),i=f.next,o=f.next;continue}if(i=f,i===o){a?a===1?(i=Gh(Si(i),e),Zr(i,e,t,n,r,s,2)):a===2&&Wh(i,e,t,n,r,s):Zr(Si(i),e,t,n,r,s,1);break}}}function Vh(i){let e=i.prev,t=i,n=i.next;if(gt(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,f=n.y,u=Math.min(r,s,a),d=Math.min(o,l,f),c=Math.max(r,s,a),h=Math.max(o,l,f),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=c&&g.y>=d&&g.y<=h&&Tr(r,o,s,l,a,f,g.x,g.y)&&gt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Hh(i,e,t,n){let r=i.prev,s=i,a=i.next;if(gt(r,s,a)>=0)return!1;let o=r.x,l=s.x,f=a.x,u=r.y,d=s.y,c=a.y,h=Math.min(o,l,f),g=Math.min(u,d,c),y=Math.max(o,l,f),A=Math.max(u,d,c),m=Bl(h,g,e,t,n),M=Bl(y,A,e,t,n),T=i.prevZ,b=i.nextZ;for(;T&&T.z>=m&&b&&b.z<=M;){if(T.x>=h&&T.x<=y&&T.y>=g&&T.y<=A&&T!==r&&T!==a&&Tr(o,u,l,d,f,c,T.x,T.y)&&gt(T.prev,T,T.next)>=0||(T=T.prevZ,b.x>=h&&b.x<=y&&b.y>=g&&b.y<=A&&b!==r&&b!==a&&Tr(o,u,l,d,f,c,b.x,b.y)&&gt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;T&&T.z>=m;){if(T.x>=h&&T.x<=y&&T.y>=g&&T.y<=A&&T!==r&&T!==a&&Tr(o,u,l,d,f,c,T.x,T.y)&&gt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;b&&b.z<=M;){if(b.x>=h&&b.x<=y&&b.y>=g&&b.y<=A&&b!==r&&b!==a&&Tr(o,u,l,d,f,c,b.x,b.y)&&gt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Gh(i,e){let t=i;do{let n=t.prev,r=t.next.next;!ar(n,r)&&td(n,t,t.next,r)&&Yr(n,r)&&Yr(r,n)&&(e.push(n.i,t.i,r.i),Qr(t),Qr(t.next),t=i=r),t=t.next}while(t!==i);return Si(t)}function Wh(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&$h(a,o)){let l=nd(a,o);a=Si(a,a.next),l=Si(l,l.next),Zr(a,e,t,n,r,s,0),Zr(l,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function Xh(i,e,t,n){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*n,l=s<a-1?e[s+1]*n:i.length,f=$c(i,o,l,n,!1);f===f.next&&(f.steiner=!0),r.push(jh(f))}r.sort(qh);for(let s=0;s<r.length;s++)t=Zh(r[s],t);return t}function qh(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Zh(i,e){let t=Yh(i,e);if(!t)return e;let n=nd(t,i);return Si(n,n.next),Si(t,t.next)}function Yh(i,e){let t=e,n=i.x,r=i.y,s=-1/0,a;if(ar(i,t))return t;do{if(ar(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>s&&(s=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,f=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&ed(r<f?n:s,r,l,f,r<f?s:n,r,t.x,t.y)){let d=Math.abs(r-t.y)/(n-t.x);Yr(t,i)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&Qh(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function Qh(i,e){return gt(i.prev,i,e.prev)<0&&gt(e.next,i,i.next)<0}function Jh(i,e,t,n){let r=i;do r.z===0&&(r.z=Bl(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Kh(r)}function Kh(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let f=0;f<t&&(o++,a=a.nextZ,!!a);f++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function Bl(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function jh(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ed(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function Tr(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&ed(i,e,t,n,r,s,a,o)}function $h(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ep(i,e)&&(Yr(i,e)&&Yr(e,i)&&tp(i,e)&&(gt(i.prev,i,e.prev)||gt(i,e.prev,e))||ar(i,e)&&gt(i.prev,i,i.next)>0&&gt(e.prev,e,e.next)>0)}function gt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ar(i,e){return i.x===e.x&&i.y===e.y}function td(i,e,t,n){let r=Ks(gt(i,e,t)),s=Ks(gt(i,e,n)),a=Ks(gt(t,n,i)),o=Ks(gt(t,n,e));return!!(r!==s&&a!==o||r===0&&Js(i,t,e)||s===0&&Js(i,n,e)||a===0&&Js(t,i,n)||o===0&&Js(t,e,n))}function Js(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ks(i){return i>0?1:i<0?-1:0}function ep(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&td(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Yr(i,e){return gt(i.prev,i,i.next)<0?gt(i,e,i.next)>=0&&gt(i,i.prev,e)>=0:gt(i,e,i.prev)<0||gt(i,i.next,e)<0}function tp(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function nd(i,e){let t=Ul(i.i,i.x,i.y),n=Ul(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function nc(i,e,t,n){let r=Ul(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Qr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ul(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function np(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var Fl=class{static triangulate(e,t,n=2){return zh(e,t,n)}},vi=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];ic(e),rc(n,e);let a=e.length;t.forEach(ic);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,rc(n,t[l]);let o=Fl.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function ic(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function rc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Jr=class i extends Kt{constructor(e=new sr([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){let f=e[o];a(f)}this.setAttribute("position",new St(r,3)),this.setAttribute("uv",new St(s,2)),this.computeVertexNormals();function a(o){let l=[],f=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,c=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:h-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,A=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:ip,T,b=!1,C,_,p,S;if(m){T=m.getSpacedPoints(u),b=!0,c=!1;let K=m.isCatmullRomCurve3?m.closed:!1;C=m.computeFrenetFrames(u,K),_=new L,p=new L,S=new L}c||(A=0,h=0,g=0,y=0);let B=o.extractPoints(f),E=B.shape,U=B.holes;!vi.isClockWise(E)&&(E=E.reverse());for(let K=0,oe=U.length;K<oe;K++){let re=U[K];vi.isClockWise(re)&&(U[K]=re.reverse())}function I(K){let re=10000000000000001e-36,be=K[0];for(let he=1;he<=K.length;he++){let Ge=he%K.length,Pe=K[Ge],Qe=Pe.x-be.x,$e=Pe.y-be.y,rt=Qe*Qe+$e*$e,D=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(be.x),Math.abs(be.y)),Mt=re*D*D;if(rt<=Mt){K.splice(Ge,1),he--;continue}be=Pe}}I(E),U.forEach(I);let N=U.length,H=E;for(let K=0;K<N;K++){let oe=U[K];E=E.concat(oe)}function q(K,oe,re){return oe||Fe("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(oe,re)}let V=E.length;function j(K,oe,re){let be,he,Ge,Pe=K.x-oe.x,Qe=K.y-oe.y,$e=re.x-K.x,rt=re.y-K.y,D=Pe*Pe+Qe*Qe,Mt=Pe*rt-Qe*$e;if(Math.abs(Mt)>Number.EPSILON){let Je=Math.sqrt(D),ut=Math.sqrt($e*$e+rt*rt),se=oe.x-Qe/Je,vt=oe.y+Pe/Je,Ue=re.x-rt/ut,ze=re.y+$e/ut,w=((Ue-se)*rt-(ze-vt)*$e)/(Pe*rt-Qe*$e);be=se+Pe*w-K.x,he=vt+Qe*w-K.y;let x=be*be+he*he;if(x<=2)return new pe(be,he);Ge=Math.sqrt(x/2)}else{let Je=!1;Pe>Number.EPSILON?$e>Number.EPSILON&&(Je=!0):Pe<-Number.EPSILON?$e<-Number.EPSILON&&(Je=!0):Math.sign(Qe)===Math.sign(rt)&&(Je=!0),Je?(be=-Qe,he=Pe,Ge=Math.sqrt(D)):(be=Pe,he=Qe,Ge=Math.sqrt(D/2))}return new pe(be/Ge,he/Ge)}let W=[];for(let K=0,oe=H.length,re=oe-1,be=K+1;K<oe;K++,re++,be++)re===oe&&(re=0),be===oe&&(be=0),W[K]=j(H[K],H[re],H[be]);let $=[],fe,Me=W.concat();for(let K=0,oe=N;K<oe;K++){let re=U[K];fe=[];for(let be=0,he=re.length,Ge=he-1,Pe=be+1;be<he;be++,Ge++,Pe++)Ge===he&&(Ge=0),Pe===he&&(Pe=0),fe[be]=j(re[be],re[Ge],re[Pe]);$.push(fe),Me=Me.concat(fe)}let He;if(A===0)He=vi.triangulateShape(H,U);else{let K=[],oe=[];for(let re=0;re<A;re++){let be=re/A,he=h*Math.cos(be*Math.PI/2),Ge=g*Math.sin(be*Math.PI/2)+y;for(let Pe=0,Qe=H.length;Pe<Qe;Pe++){let $e=q(H[Pe],W[Pe],Ge);Ie($e.x,$e.y,-he),be===0&&K.push($e)}for(let Pe=0,Qe=N;Pe<Qe;Pe++){let $e=U[Pe];fe=$[Pe];let rt=[];for(let D=0,Mt=$e.length;D<Mt;D++){let Je=q($e[D],fe[D],Ge);Ie(Je.x,Je.y,-he),be===0&&rt.push(Je)}be===0&&oe.push(rt)}}He=vi.triangulateShape(K,oe)}let Z=He.length,Ae=g+y;for(let K=0;K<V;K++){let oe=c?q(E[K],Me[K],Ae):E[K];b?(p.copy(C.normals[0]).multiplyScalar(oe.x),_.copy(C.binormals[0]).multiplyScalar(oe.y),S.copy(T[0]).add(p).add(_),Ie(S.x,S.y,S.z)):Ie(oe.x,oe.y,0)}for(let K=1;K<=u;K++)for(let oe=0;oe<V;oe++){let re=c?q(E[oe],Me[oe],Ae):E[oe];b?(p.copy(C.normals[K]).multiplyScalar(re.x),_.copy(C.binormals[K]).multiplyScalar(re.y),S.copy(T[K]).add(p).add(_),Ie(S.x,S.y,S.z)):Ie(re.x,re.y,d/u*K)}for(let K=A-1;K>=0;K--){let oe=K/A,re=h*Math.cos(oe*Math.PI/2),be=g*Math.sin(oe*Math.PI/2)+y;for(let he=0,Ge=H.length;he<Ge;he++){let Pe=q(H[he],W[he],be);Ie(Pe.x,Pe.y,d+re)}for(let he=0,Ge=U.length;he<Ge;he++){let Pe=U[he];fe=$[he];for(let Qe=0,$e=Pe.length;Qe<$e;Qe++){let rt=q(Pe[Qe],fe[Qe],be);b?Ie(rt.x,rt.y+T[u-1].y,T[u-1].x+re):Ie(rt.x,rt.y,d+re)}}}_e(),Le();function _e(){let K=r.length/3;if(c){let oe=0,re=V*oe;for(let be=0;be<Z;be++){let he=He[be];ht(he[2]+re,he[1]+re,he[0]+re)}oe=u+A*2,re=V*oe;for(let be=0;be<Z;be++){let he=He[be];ht(he[0]+re,he[1]+re,he[2]+re)}}else{for(let oe=0;oe<Z;oe++){let re=He[oe];ht(re[2],re[1],re[0])}for(let oe=0;oe<Z;oe++){let re=He[oe];ht(re[0]+V*u,re[1]+V*u,re[2]+V*u)}}n.addGroup(K,r.length/3-K,0)}function Le(){let K=r.length/3,oe=0;ge(H,oe),oe+=H.length;for(let re=0,be=U.length;re<be;re++){let he=U[re];ge(he,oe),oe+=he.length}n.addGroup(K,r.length/3-K,1)}function ge(K,oe){let re=K.length;for(;--re>=0;){let be=re,he=re-1;he<0&&(he=K.length-1);for(let Ge=0,Pe=u+A*2;Ge<Pe;Ge++){let Qe=V*Ge,$e=V*(Ge+1),rt=oe+be+Qe,D=oe+he+Qe,Mt=oe+he+$e,Je=oe+be+$e;Be(rt,D,Mt,Je)}}}function Ie(K,oe,re){l.push(K),l.push(oe),l.push(re)}function ht(K,oe,re){Ye(K),Ye(oe),Ye(re);let be=r.length/3,he=M.generateTopUV(n,r,be-3,be-2,be-1);nt(he[0]),nt(he[1]),nt(he[2])}function Be(K,oe,re,be){Ye(K),Ye(oe),Ye(be),Ye(oe),Ye(re),Ye(be);let he=r.length/3,Ge=M.generateSideWallUV(n,r,he-6,he-3,he-2,he-1);nt(Ge[0]),nt(Ge[1]),nt(Ge[3]),nt(Ge[1]),nt(Ge[2]),nt(Ge[3])}function Ye(K){r.push(l[K*3+0]),r.push(l[K*3+1]),r.push(l[K*3+2])}function nt(K){s.push(K.x),s.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return rp(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Il[r.type]().fromJSON(r)),new i(n,e.options)}},ip={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],f=e[r*3],u=e[r*3+1];return[new pe(s,a),new pe(o,l),new pe(f,u)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],f=e[n*3],u=e[n*3+1],d=e[n*3+2],c=e[r*3],h=e[r*3+1],g=e[r*3+2],y=e[s*3],A=e[s*3+1],m=e[s*3+2];return Math.abs(o-u)<Math.abs(a-f)?[new pe(a,1-l),new pe(f,1-d),new pe(c,1-g),new pe(y,1-m)]:[new pe(o,1-l),new pe(u,1-d),new pe(h,1-g),new pe(A,1-m)]}};function rp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Zn=class i extends Kt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),f=o+1,u=l+1,d=e/o,c=t/l,h=[],g=[],y=[],A=[];for(let m=0;m<u;m++){let M=m*c-a;for(let T=0;T<f;T++){let b=T*d-s;g.push(b,-M,0),y.push(0,0,1),A.push(T/o),A.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let T=M+f*m,b=M+f*(m+1),C=M+1+f*(m+1),_=M+1+f*m;h.push(T,b,_),h.push(b,C,_)}this.setIndex(h),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(y,3)),this.setAttribute("uv",new St(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var or=class i extends Kt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),f=0,u=[],d=new L,c=new L,h=[],g=[],y=[],A=[];for(let m=0;m<=n;m++){let M=[],T=m/n,b=a+T*o,C=e*Math.cos(b),_=Math.sqrt(e*e-C*C),p=0;m===0&&a===0?p=.5/t:m===n&&l===Math.PI&&(p=-.5/t);for(let S=0;S<=t;S++){let B=S/t,E=r+B*s;d.x=-_*Math.cos(E),d.y=C,d.z=_*Math.sin(E),g.push(d.x,d.y,d.z),c.copy(d).normalize(),y.push(c.x,c.y,c.z),A.push(B+p,1-T),M.push(f++)}u.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){let T=u[m][M+1],b=u[m][M],C=u[m+1][M],_=u[m+1][M+1];(m!==0||a>0)&&h.push(T,b,_),(m!==n-1||l<Math.PI)&&h.push(b,C,_)}this.setIndex(h),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(y,3)),this.setAttribute("uv",new St(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Ci(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(sc(r))r.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(sc(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Nt(i){let e={};for(let t=0;t<i.length;t++){let n=Ci(i[t]);for(let r in n)e[r]=n[r]}return e}function sc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function sp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Io={clone:Ci,merge:Nt},ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends Xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ap,this.fragmentShader=op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ci(e.uniforms),this.uniformsGroups=sp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(r.value);break;case"v2":this.uniforms[n].value=new pe().fromArray(r.value);break;case"v3":this.uniforms[n].value=new L().fromArray(r.value);break;case"v4":this.uniforms[n].value=new ft().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Ve().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ot().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},La=class extends sn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Kr=class extends Xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ia=class extends Xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ba=class extends Xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function js(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ri=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ua=class extends ri{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pl,endingEnd:Pl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Dl:s=e,o=2*t-n;break;case Ll:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Dl:a=e,l=2*n-t;break;case Ll:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let f=(n-t)*.5,u=this.valueSize;this._weightPrev=f/(t-o),this._weightNext=f/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,f=l-o,u=this._offsetPrev,d=this._offsetNext,c=this._weightPrev,h=this._weightNext,g=(n-t)/(r-t),y=g*g,A=y*g,m=-c*A+2*c*y-c*g,M=(1+c)*A+(-1.5-2*c)*y+(-.5+c)*g+1,T=(-1-h)*A+(1.5+h)*y+.5*g,b=h*A-h*y;for(let C=0;C!==o;++C)s[C]=m*a[u+C]+M*a[f+C]+T*a[l+C]+b*a[d+C];return s}},Fa=class extends ri{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,f=l-o,u=(n-t)/(r-t),d=1-u;for(let c=0;c!==o;++c)s[c]=a[f+c]*d+a[l+c]*u;return s}},Na=class extends ri{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Oa=class extends ri{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,f=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(n-t)/(r-t),y=1-g;for(let A=0;A!==o;++A)s[A]=a[f+A]*y+a[l+A]*g;return s}let c=o*2,h=e-1;for(let g=0;g!==o;++g){let y=a[f+g],A=a[l+g],m=h*c+g*2,M=d[m],T=d[m+1],b=e*c+g*2,C=u[b],_=u[b+1],p=fp(n,t,M,C,r);s[g]=id(p,y,T,_,A)}return s}};function id(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function lp(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function fp(i,e,t,n,r){let s=(i-e)/(r-e);for(let a=0;a<8;a++){let o=id(s,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let l=lp(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var $t=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wi(t,this.TimeBufferType),this.values=Wi(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wi(e.times,Array),values:Wi(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),js(e.settings)&&(n.settings={inTangents:Wi(e.settings.inTangents,Array),outTangents:Wi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Oa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Rr:t=this.InterpolantFactoryMethodDiscrete;break;case ma:t=this.InterpolantFactoryMethodLinear;break;case ia:t=this.InterpolantFactoryMethodSmooth;break;case Rl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ne("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return ma;case this.InterpolantFactoryMethodSmooth:return ia;case this.InterpolantFactoryMethodBezier:return Rl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;js(this.settings)&&(ac(this.settings.inTangents,e),ac(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;js(this.settings)&&(oc(this.settings.inTangents,e),oc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Fe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Fe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Fe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Fe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&uh(r))for(let o=0,l=r.length;o!==l;++o){let f=r[o];if(isNaN(f)){Fe("KeyframeTrack: Value is not a valid number.",this,o,f),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ia,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,f=e[o],u=e[o+1];if(f!==u&&(o!==1||f!==e[0]))if(r)l=!0;else{let d=o*n,c=d-n,h=d+n;for(let g=0;g!==n;++g){let y=t[d+g];if(y!==t[c+g]||y!==t[h+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,c=a*n;for(let h=0;h!==n;++h)t[c+h]=t[d+h]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,f=0;f!==n;++f)t[l+f]=t[o+f];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,js(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function ac(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function oc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}$t.prototype.ValueTypeName="";$t.prototype.TimeBufferType=Float32Array;$t.prototype.ValueBufferType=Float32Array;$t.prototype.DefaultInterpolation=ma;var si=class extends $t{constructor(e,t,n){super(e,t,n)}};si.prototype.ValueTypeName="bool";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=Rr;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends $t{constructor(e,t,n,r){super(e,t,n,r)}};ka.prototype.ValueTypeName="color";var za=class extends $t{constructor(e,t,n,r){super(e,t,n,r)}};za.prototype.ValueTypeName="number";var Va=class extends ri{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),f=e*o;for(let u=f+o;f!==u;f+=4)Rn.slerpFlat(s,0,a,f-o,a,f,l);return s}},jr=class extends $t{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Va(this.times,this.values,this.getValueSize(),e)}};jr.prototype.ValueTypeName="quaternion";jr.prototype.InterpolantFactoryMethodSmooth=void 0;var ai=class extends $t{constructor(e,t,n){super(e,t,n)}};ai.prototype.ValueTypeName="string";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=Rr;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends $t{constructor(e,t,n,r){super(e,t,n,r)}};Ha.prototype.ValueTypeName="vector";var sa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(lc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!lc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function lc(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ga=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return f.push(u,d),this},this.removeHandler=function(u){let d=f.indexOf(u);return d!==-1&&f.splice(d,2),this},this.getHandler=function(u){for(let d=0,c=f.length;d<c;d+=2){let h=f[d],g=f[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rd=new Ga,lr=class{constructor(e){this.manager=e!==void 0?e:rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};lr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xi=new WeakMap,Wa=class extends lr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=sa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let d=Xi.get(a);d===void 0&&(d=[],Xi.set(a,d)),d.push({onLoad:t,onError:r})}return a}let o=Ki("img");function l(){u(),t&&t(this);let d=Xi.get(this)||[];for(let c=0;c<d.length;c++){let h=d[c];h.onLoad&&h.onLoad(this)}Xi.delete(this),s.manager.itemEnd(e)}function f(d){u(),r&&r(d),sa.remove(`image:${e}`);let c=Xi.get(this)||[];for(let h=0;h<c.length;h++){let g=c[h];g.onError&&g.onError(d)}Xi.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",f,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",f,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),sa.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var $r=class extends lr{constructor(e){super(e)}load(e,t,n,r){let s=new Ft,a=new Wa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},es=class extends Xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ts=class extends es{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Cl=new ot,fc=new L,uc=new L,Xa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=Zt,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ii,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;fc.setFromMatrixPosition(e.matrixWorld),t.position.copy(fc),uc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Cl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Cl,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,f=r?r.y/s.y:0;e.coordinateSystem===Ji||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+f,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+f,0,0,.5,.5,0,0,0,1),t.multiply(Cl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$s=new L,ea=new Rn,bn=new L,ns=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($s,ea,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($s,ea,bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose($s,ea,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($s,ea,bn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ti=new L,cc=new pe,dc=new pe,Ht=class extends ns{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Aa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Aa*2*Math.atan(Math.tan(tl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ti.x,ti.y).multiplyScalar(-e/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-e/ti.z)}getViewSize(e,t){return this.getViewBounds(e,cc,dc),t.subVectors(dc,cc)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tl*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,f=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/f,r*=a.width/l,n*=a.height/f}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Mi=class extends ns{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=f*this.view.offsetX,a=s+f*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Nl=class extends Xa{constructor(){super(new Mi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},is=class extends es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new Nl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var qi=-90,Zi=1,fr=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ht(qi,Zi,e,t);r.layers=this.layers,this.add(r);let s=new Ht(qi,Zi,e,t);s.layers=this.layers,this.add(s);let a=new Ht(qi,Zi,e,t);a.layers=this.layers,this.add(a);let o=new Ht(qi,Zi,e,t);o.layers=this.layers,this.add(o);let l=new Ht(qi,Zi,e,t);l.layers=this.layers,this.add(l);let f=new Ht(qi,Zi,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let f of t)this.remove(f);if(e===nn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ji)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,f,u]=this.children,d=e.getRenderTarget(),c=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let A=!1;e.isWebGLRenderer===!0?A=e.state.buffers.depth.getReversed():A=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,r),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,c,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},qa=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var vf="\\[\\]\\.:\\/",up=new RegExp("["+vf+"]","g"),yf="[^"+vf+"]",cp="[^"+vf.replace("\\.","")+"]",dp=/((?:WC+[\/:])*)/.source.replace("WC",yf),hp=/(WCOD+)?/.source.replace("WCOD",cp),pp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yf),mp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yf),Ap=new RegExp("^"+dp+hp+pp+mp+"$"),gp=["material","materials","bones","map"],ta=["__proto__","constructor","prototype"],Ol=class{constructor(e,t,n){let r=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(up,"")}static parseTrackName(e){let t=Ap.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);gp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(ta.includes(n)||ta.includes(t.objectIndex)||ta.includes(r)||ta.includes(s)){Fe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let f=t.objectIndex;switch(n){case"materials":if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===f){f=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(f!==void 0){if(e[f]===void 0){Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[f]}}let a=e[r];if(a===void 0){let f=t.nodeName;Fe("PropertyBinding: Trying to update property for track: "+f+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){Fe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=Ol;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A0=new Float32Array(1);var hc=new ot,rs=class{constructor(e,t,n=0,r=1/0){this.ray=new nr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Fe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return hc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hc),this}intersectObject(e,t=!0,n=[]){return kl(e,this,n,t),n.sort(pc),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)kl(e[r],this,n,t);return n.sort(pc),n}};function pc(i,e){return i.distance-e.distance}function kl(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)kl(s[a],e,t,!0)}}var zl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};var na=new Wn,ss=class extends wa{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),s=new Kt;s.setIndex(new rn(n,1)),s.setAttribute("position",new rn(r,3)),super(s,new Nr({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&na.setFromObject(this.object),na.isEmpty())return;let e=na.min,t=na.max,n=this.geometry.attributes.position,r=n.array;r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=e.x,r[4]=t.y,r[5]=t.z,r[6]=e.x,r[7]=e.y,r[8]=t.z,r[9]=t.x,r[10]=e.y,r[11]=t.z,r[12]=t.x,r[13]=t.y,r[14]=e.z,r[15]=e.x,r[16]=t.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=t.x,r[22]=e.y,r[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Sf(i,e,t,n){let r=xp(n);switch(t){case lf:return i*e;case uf:return i*e/r.components*r.byteLength;case Ka:return i*e/r.components*r.byteLength;case fi:return i*e*2/r.components*r.byteLength;case ja:return i*e*2/r.components*r.byteLength;case ff:return i*e*3/r.components*r.byteLength;case An:return i*e*4/r.components*r.byteLength;case $a:return i*e*4/r.components*r.byteLength;case ls:case fs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case us:case cs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case to:case io:return Math.max(i,16)*Math.max(e,8)/4;case eo:case no:return Math.max(i,8)*Math.max(e,8)/2;case ro:case so:case oo:case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ao:case ds:case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case co:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ho:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case po:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case mo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ao:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case go:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case yo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case So:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case bo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _o:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wo:case To:case Eo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Co:case Ro:return Math.ceil(i/4)*Math.ceil(e/4)*8;case hs:case Po:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xp(i){switch(i){case Zt:case rf:return{byteLength:1,components:1};case dr:case sf:case en:return{byteLength:2,components:1};case Qa:case Ja:return{byteLength:2,components:4};case mn:case Ya:case an:return{byteLength:4,components:1};case af:case of:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Td(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function yp(i){let e=new WeakMap;function t(l,f){let u=l.array,d=l.usage,c=u.byteLength,h=i.createBuffer();i.bindBuffer(f,h),i.bufferData(f,u,d),l.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=i.HALF_FLOAT;else if(u instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:c}}function n(l,f,u){let d=f.array,c=f.updateRanges;if(i.bindBuffer(u,l),c.length===0)i.bufferSubData(u,0,d);else{c.sort(r);let h=0;for(let g=1;g<c.length;g++){let y=c[h],A=c[g];A.start<=y.start+y.count+1?y.count=Math.max(y.count,A.start+A.count-y.start):(++h,c[h]=A)}c.length=h+1;for(let g=0,y=c.length;g<y;g++){let A=c[g];i.bufferSubData(u,A.start*d.BYTES_PER_ELEMENT,d,A.start,A.count)}f.clearUpdateRanges()}f.onUploadCallback()}function r(l,f){return l.start-f.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let f=e.get(l);f&&(i.deleteBuffer(f.buffer),e.delete(l))}function o(l,f){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,f));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,f),u.version=l.version}}return{get:s,remove:a,update:o}}var Sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ep=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Cp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ip=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Bp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Up=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Wp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Xp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,qp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,$p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,em=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,om=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,dm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,xm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,vm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ym=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Pm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,km=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Km=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$m=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,iA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,rA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,sA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,aA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,oA=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,lA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fA=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,uA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hA=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,pA=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,mA=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,AA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,gA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,vA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,SA=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bA=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_A=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,EA=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,CA=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,RA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,PA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,DA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LA=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,IA=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,BA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,UA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,FA=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,NA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,OA=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,kA=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zA=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,VA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,HA=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,GA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,WA=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,XA=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qA=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ZA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,YA=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,QA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,JA=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,KA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,jA=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$A=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ze={alphahash_fragment:Sp,alphahash_pars_fragment:Mp,alphamap_fragment:bp,alphamap_pars_fragment:_p,alphatest_fragment:wp,alphatest_pars_fragment:Tp,aomap_fragment:Ep,aomap_pars_fragment:Cp,batching_pars_vertex:Rp,batching_vertex:Pp,begin_vertex:Dp,beginnormal_vertex:Lp,bsdfs:Ip,iridescence_fragment:Bp,bumpmap_pars_fragment:Up,clipping_planes_fragment:Fp,clipping_planes_pars_fragment:Np,clipping_planes_pars_vertex:Op,clipping_planes_vertex:kp,color_fragment:zp,color_pars_fragment:Vp,color_pars_vertex:Hp,color_vertex:Gp,common:Wp,defaultnormal_vertex:Xp,displacementmap_pars_vertex:qp,displacementmap_vertex:Zp,emissivemap_fragment:Yp,emissivemap_pars_fragment:Qp,colorspace_fragment:Jp,colorspace_pars_fragment:Kp,envmap_fragment:jp,envmap_common_pars_fragment:$p,envmap_pars_fragment:em,envmap_pars_vertex:tm,envmap_physical_pars_fragment:dm,envmap_vertex:nm,fog_vertex:im,fog_pars_vertex:rm,fog_fragment:sm,fog_pars_fragment:am,gradientmap_pars_fragment:om,lightmap_pars_fragment:lm,lights_lambert_fragment:fm,lights_lambert_pars_fragment:um,lights_pars_begin:cm,lights_toon_fragment:hm,lights_toon_pars_fragment:pm,lights_phong_fragment:mm,lights_phong_pars_fragment:Am,lights_physical_fragment:gm,lights_physical_pars_fragment:xm,lights_fragment_begin:vm,lights_fragment_maps:ym,lights_fragment_end:Sm,lightprobes_pars_fragment:Mm,logdepthbuf_fragment:bm,logdepthbuf_pars_fragment:_m,logdepthbuf_pars_vertex:wm,logdepthbuf_vertex:Tm,map_fragment:Em,map_pars_fragment:Cm,map_particle_fragment:Rm,map_particle_pars_fragment:Pm,metalnessmap_fragment:Dm,metalnessmap_pars_fragment:Lm,morphinstance_vertex:Im,morphcolor_vertex:Bm,morphnormal_vertex:Um,morphtarget_pars_vertex:Fm,morphtarget_vertex:Nm,normal_fragment_begin:Om,normal_fragment_maps:km,normal_pars_fragment:zm,normal_pars_vertex:Vm,normal_vertex:Hm,normalmap_pars_fragment:Gm,clearcoat_normal_fragment_begin:Wm,clearcoat_normal_fragment_maps:Xm,clearcoat_pars_fragment:qm,iridescence_pars_fragment:Zm,opaque_fragment:Ym,packing:Qm,premultiplied_alpha_fragment:Jm,project_vertex:Km,dithering_fragment:jm,dithering_pars_fragment:$m,roughnessmap_fragment:eA,roughnessmap_pars_fragment:tA,shadowmap_pars_fragment:nA,shadowmap_pars_vertex:iA,shadowmap_vertex:rA,shadowmask_pars_fragment:sA,skinbase_vertex:aA,skinning_pars_vertex:oA,skinning_vertex:lA,skinnormal_vertex:fA,specularmap_fragment:uA,specularmap_pars_fragment:cA,tonemapping_fragment:dA,tonemapping_pars_fragment:hA,transmission_fragment:pA,transmission_pars_fragment:mA,uv_pars_fragment:AA,uv_pars_vertex:gA,uv_vertex:xA,worldpos_vertex:vA,background_vert:yA,background_frag:SA,backgroundCube_vert:MA,backgroundCube_frag:bA,cube_vert:_A,cube_frag:wA,depth_vert:TA,depth_frag:EA,distance_vert:CA,distance_frag:RA,equirect_vert:PA,equirect_frag:DA,linedashed_vert:LA,linedashed_frag:IA,meshbasic_vert:BA,meshbasic_frag:UA,meshlambert_vert:FA,meshlambert_frag:NA,meshmatcap_vert:OA,meshmatcap_frag:kA,meshnormal_vert:zA,meshnormal_frag:VA,meshphong_vert:HA,meshphong_frag:GA,meshphysical_vert:WA,meshphysical_frag:XA,meshtoon_vert:qA,meshtoon_frag:ZA,points_vert:YA,points_frag:QA,shadow_vert:JA,shadow_frag:KA,sprite_vert:jA,sprite_frag:$A},As=class extends Wt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Or(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Pn(5,5,5),s=new sn({name:"CubemapFromEquirect",uniforms:Ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qt,blending:_i});s.uniforms.tEquirect.value=t;let a=new Tt(r,s),o=t.minFilter;return t.minFilter===Ti&&(t.minFilter=Gt),new fr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Fo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new fr(1,10,null),this._boxMesh=new Tt(new Pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Yn||e.mapping===li?(this._cubemapMaterial===null&&(this._cubemapMaterial=ad(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ad(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function No(i,e,t){return new As(i,{minFilter:Ti,generateMipmaps:e,type:en,colorSpace:Pr,depthBuffer:t})}function mr(i,e,t){return new sn({name:i,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:qt,blending:_i,depthTest:!1,depthWrite:!1})}function sd(i){return mr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ad(i){return mr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var eg=256,od=256,tg=512,_f=class{constructor(e){this._cubeMapGenerator=new Fo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Lo(6/s),16),eg),o=Math.min(2*a,od),l=2/o,f=2/a,u=Math.max(Math.sqrt(Math.max(s*s-f*f/3-l*l/6,0)),.25*f);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=No(a,!1,!1),n.texture.minFilter=Gt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ng());let c=this._blurMaterial.uniforms;return c.envMap.value=d.texture,c.falloff.value=-.5/(u*u),c.level.value=Math.log2(d.width/o),c.sourceSize.value=o,c.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Yn||e.mapping===li?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Lo(r),od),tg);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=No(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ng(){return mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ye={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Un={basic:{uniforms:Nt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Nt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Nt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Nt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Nt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Nt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Nt([ye.points,ye.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Nt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Nt([ye.common,ye.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Nt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Nt([ye.sprite,ye.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:Nt([ye.common,ye.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:Nt([ye.lights,ye.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Un.physical={uniforms:Nt([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Bo={r:0,b:0,g:0},ig=new ot,Ed=new Ve;Ed.set(-1,0,0,0,1,0,0,0,1);function rg(i,e,t,n,r,s){let a=new Xe(0),o=r===!0?0:1,l,f,u=null,d=0,c=null,h=new WeakMap,g=null;function y(C){let _=C.isScene===!0?C.background:null;if(_&&_.isTexture){let p=_.mapping;(p===Yn||p===li||p===as||p===os)&&C.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=A(C):_=e.get(_)}return _}function A(C){let _=C.background,p=h.get(C);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},h.set(C,p));let S=C.backgroundBlurriness;if(p.texture!==_||p.version!==_.pmremVersion||p.blurriness!==S){let B=_.image;if(!(B&&(_.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;g===null&&(g=new _f(i)),p.renderTarget=g.fromTexture(_,S,p.renderTarget),p.texture!==_&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),_.addEventListener("dispose",p.onTextureDispose),p.texture=_),p.version=_.pmremVersion,p.blurriness=S}return p.renderTarget.texture}function m(C){let _=!1,p=y(C);p===null?T(a,o):p&&p.isColor&&(T(p,1),_=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(C,_){let p=y(_);p&&p.isCubeTexture?(f===void 0&&(f=new Tt(new Pn(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Ci(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(S,B,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(f)),f.material.uniforms.envMap.value=p,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(ig.makeRotationFromEuler(_.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(Ed),f.material.toneMapped=tt.getTransfer(p.colorSpace)!==at,(u!==p||d!==p.version||c!==i.toneMapping)&&(f.material.needsUpdate=!0,u=p,d=p.version,c=i.toneMapping),f.layers.enableAll(),C.unshift(f,f.geometry,f.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Tt(new Zn(2,2),new sn({name:"BackgroundMaterial",uniforms:Ci(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=tt.getTransfer(p.colorSpace)!==at,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||d!==p.version||c!==i.toneMapping)&&(l.material.needsUpdate=!0,u=p,d=p.version,c=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function T(C,_){C.getRGB(Bo,xf(i)),t.buffers.color.setClear(Bo.r,Bo.g,Bo.b,_,s)}function b(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(C,_=1){a.set(C),o=_,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,T(a,o)},render:m,addToRenderList:M,dispose:b}}function sg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),s=r,a=!1;function o(U,F,I,N,H){let q=!1,V=d(U,N,I,F);s!==V&&(s=V,f(s.object)),q=h(U,N,I,H),q&&g(U,N,I,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,b(U,F,I,N),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function f(U){return i.bindVertexArray(U)}function u(U){return i.deleteVertexArray(U)}function d(U,F,I,N){let H=N.wireframe===!0,q=n[F.id];q===void 0&&(q={},n[F.id]=q);let V=U.isInstancedMesh===!0?U.id:0,j=q[V];j===void 0&&(j={},q[V]=j);let W=j[I.id];W===void 0&&(W={},j[I.id]=W);let $=W[H];return $===void 0&&($=c(l()),W[H]=$),$}function c(U){let F=[],I=[],N=[];for(let H=0;H<t;H++)F[H]=0,I[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:I,attributeDivisors:N,object:U,attributes:{},index:null}}function h(U,F,I,N){let H=s.attributes,q=F.attributes,V=0,j=I.getAttributes();for(let W in j)if(j[W].location>=0){let fe=H[W],Me=q[W];if(Me===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(Me=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(Me=U.instanceColor)),fe===void 0||fe.attribute!==Me||Me&&fe.data!==Me.data)return!0;V++}return s.attributesNum!==V||s.index!==N}function g(U,F,I,N){let H={},q=F.attributes,V=0,j=I.getAttributes();for(let W in j)if(j[W].location>=0){let fe=q[W];fe===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(fe=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(fe=U.instanceColor));let Me={};Me.attribute=fe,fe&&fe.data&&(Me.data=fe.data),H[W]=Me,V++}s.attributes=H,s.attributesNum=V,s.index=N}function y(){let U=s.newAttributes;for(let F=0,I=U.length;F<I;F++)U[F]=0}function A(U){m(U,0)}function m(U,F){let I=s.newAttributes,N=s.enabledAttributes,H=s.attributeDivisors;I[U]=1,N[U]===0&&(i.enableVertexAttribArray(U),N[U]=1),H[U]!==F&&(i.vertexAttribDivisor(U,F),H[U]=F)}function M(){let U=s.newAttributes,F=s.enabledAttributes;for(let I=0,N=F.length;I<N;I++)F[I]!==U[I]&&(i.disableVertexAttribArray(I),F[I]=0)}function T(U,F,I,N,H,q,V){V===!0?i.vertexAttribIPointer(U,F,I,H,q):i.vertexAttribPointer(U,F,I,N,H,q)}function b(U,F,I,N){y();let H=N.attributes,q=I.getAttributes(),V=F.defaultAttributeValues;for(let j in q){let W=q[j];if(W.location>=0){let $=H[j];if($===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&($=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&($=U.instanceColor)),$!==void 0){let fe=$.normalized,Me=$.itemSize,He=e.get($);if(He===void 0)continue;let Z=He.buffer,Ae=He.type,_e=He.bytesPerElement,Le=Ae===i.INT||Ae===i.UNSIGNED_INT||$.gpuType===Ya;if($.isInterleavedBufferAttribute){let ge=$.data,Ie=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,ht=$.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Be=0;Be<W.locationSize;Be++)m(W.location+Be,ge.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Be=0;Be<W.locationSize;Be++)A(W.location+Be);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Be=0;Be<W.locationSize;Be++)T(W.location+Be,Me/W.locationSize,Ae,fe,Ie*_e,(ht+Me/W.locationSize*Be)*_e,Le)}else{if($.isInstancedBufferAttribute){for(let ge=0;ge<W.locationSize;ge++)m(W.location+ge,$.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ge=0;ge<W.locationSize;ge++)A(W.location+ge);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ge=0;ge<W.locationSize;ge++)T(W.location+ge,Me/W.locationSize,Ae,fe,Me*_e,Me/W.locationSize*ge*_e,Le)}}else if(V!==void 0){let fe=V[j];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(W.location,fe);break;case 3:i.vertexAttrib3fv(W.location,fe);break;case 4:i.vertexAttrib4fv(W.location,fe);break;default:i.vertexAttrib1fv(W.location,fe)}}}}M()}function C(){B();for(let U in n){let F=n[U];for(let I in F){let N=F[I];for(let H in N){let q=N[H];for(let V in q)u(q[V].object),delete q[V];delete N[H]}}delete n[U]}}function _(U){if(n[U.id]===void 0)return;let F=n[U.id];for(let I in F){let N=F[I];for(let H in N){let q=N[H];for(let V in q)u(q[V].object),delete q[V];delete N[H]}}delete n[U.id]}function p(U){for(let F in n){let I=n[F];for(let N in I){let H=I[N];if(H[U.id]===void 0)continue;let q=H[U.id];for(let V in q)u(q[V].object),delete q[V];delete H[U.id]}}}function S(U){for(let F in n){let I=n[F],N=U.isInstancedMesh===!0?U.id:0,H=I[N];if(H!==void 0){for(let q in H){let V=H[q];for(let j in V)u(V[j].object),delete V[j];delete H[q]}delete I[N],Object.keys(I).length===0&&delete n[F]}}}function B(){E(),a=!0,s!==r&&(s=r,f(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:B,resetDefaultState:E,dispose:C,releaseStatesOfGeometry:_,releaseStatesOfObject:S,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:A,disableUnusedAttributes:M}}function ag(i,e,t){let n;function r(l){n=l}function s(l,f){i.drawArrays(n,l,f),t.update(f,n,1)}function a(l,f,u){u!==0&&(i.drawArraysInstanced(n,l,f,u),t.update(f,n,u))}function o(l,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,u);let c=0;for(let h=0;h<u;h++)c+=f[h];t.update(c,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function og(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(p){return!(p!==An&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let S=p===en&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Zt&&p!==an&&!S&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp",u=l(f);u!==f&&(Ne("WebGLRenderer:",f,"not supported, using",u,"instead."),f=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),A=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:f,logarithmicDepthBuffer:c,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:A,maxAttributes:m,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:b,maxSamples:C,samples:_}}function lg(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Vt,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,c){let h=d.length!==0||c||n!==0||r;return r=c,n=d.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,c){t=u(d,c,0)},this.setState=function(d,c,h){let g=d.clippingPlanes,y=d.clipIntersection,A=d.clipShadows,m=i.get(d);if(!r||g===null||g.length===0||s&&!A)s?u(null):f();else{let M=s?0:n,T=M*4,b=m.clippingState||null;l.value=b,b=u(g,c,T,h);for(let C=0;C!==T;++C)b[C]=t[C];m.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function f(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,c,h,g){let y=d!==null?d.length:0,A=null;if(y!==0){if(A=l.value,g!==!0||A===null){let m=h+y*4,M=c.matrixWorldInverse;o.getNormalMatrix(M),(A===null||A.length<m)&&(A=new Float32Array(m));for(let T=0,b=h;T!==y;++T,b+=4)a.copy(d[T]).applyMatrix4(M,o),a.normal.toArray(A,b),A[b+3]=a.constant}l.value=A,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,A}}var ld=256,fg=3,ug=20,Cd=256,Rd=16,cg=3,dg=new L,hg=new Xe,Oo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=dg}=s,l=this._renderer;this._setSize(a);let f=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,c=l.autoClearColor,h=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(hg));let A=new fr(n,r,u);return A.position.copy(o),A.update(l,e),l.autoClear=d,l.autoClearColor=c,l.autoClearDepth=h,l.autoClearStencil=g,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(f,t)),this._applyPMREM(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ld,Lo(e))}_fromTexture(e,t){e.mapping===Yn||e.mapping===li?this._setSize(e.image.length===0?ld:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=No(e,!1,!1),n=Math.log2(e)-fg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=No(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=pg(),this._integrationMaterial=mg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Rd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-cg)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Cd*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ag());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function pg(){return mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function mg(){return mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ag(){return mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ug}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function gg(i){let e=new WeakMap,t=new WeakMap,n=null;function r(c,h=!1){return c==null?null:h?a(c):s(c)}function s(c){if(c&&c.isTexture){let h=c.mapping;if(h===as||h===os)if(e.has(c)){let g=e.get(c).texture;return o(g,c.mapping)}else{let g=c.image;if(g&&g.height>0){let y=new As(g.height);return y.fromEquirectangularTexture(i,c),e.set(c,y),c.addEventListener("dispose",f),o(y.texture,c.mapping)}else return null}}return c}function a(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let h=c.mapping,g=h===as||h===os,y=h===Yn||h===li;if(g||y){let A=t.get(c),m=A!==void 0?A.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==m)return n===null&&(n=new Oo(i)),A=g?n.fromEquirectangular(c,A):n.fromCubemap(c,A),A.texture.pmremVersion=c.pmremVersion,t.set(c,A),A.texture;if(A!==void 0)return A.texture;{let M=c.image;return g&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new Oo(i)),A=g?n.fromEquirectangular(c):n.fromCubemap(c),A.texture.pmremVersion=c.pmremVersion,t.set(c,A),c.addEventListener("dispose",u),A.texture):null}}}return c}function o(c,h){return h===as?c.mapping=Yn:h===os&&(c.mapping=li),c}function l(c){let h=0,g=6;for(let y=0;y<g;y++)c[y]!==void 0&&h++;return h===g}function f(c){let h=c.target;h.removeEventListener("dispose",f);let g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function u(c){let h=c.target;h.removeEventListener("dispose",u);let g=t.get(h);g!==void 0&&(t.delete(h),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function xg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&wn("WebGLRenderer: "+n+" extension not supported."),r}}}function vg(i,e,t,n){let r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let A in g.attributes)e.remove(g.attributes[A]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);let y=s.get(g);y&&(e.remove(y),s.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function f(g,y){return r[y.id]!==void 0||(y.addEventListener("dispose",o),r[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(g){let y=g.attributes;for(let A in y)e.update(y[A],i.ARRAY_BUFFER)}function d(g){let y=g.index,A=g.attributes.position,m=0;if(A===void 0)return;let M=y!==null?y.count:A.count-1,T=A.count>=65535?Fr:Ur,b=new T(Math.ceil(M/3)*6,1),C=b.array;if(y!==null){let p=y.array;m=y.version;for(let S=0,B=0;S<M;S+=3){let E=p[S+0],U=p[S+1],F=p[S+2];C[B++]=E,C[B++]=U,C[B++]=U,C[B++]=F,C[B++]=F,C[B++]=E}}else{m=A.version;for(let p=0,S=0;p<M;p+=3){let B=p+0,E=p+1,U=p+2;C[S++]=B,C[S++]=E,C[S++]=E,C[S++]=U,C[S++]=U,C[S++]=B}}b.version=m;let _=s.get(g);_&&e.remove(_),s.set(g,b)}function c(g){let y=s.get(g);if(y){let A=g.index;A!==null&&y.version<A.version&&d(g)}else d(g);return s.get(g)}function h(){for(let g in r){let y=r[g].deref();y!==void 0&&l(y)}}return{get:f,update:u,getWireframeAttribute:c,dispose:h}}function yg(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,c){i.drawElements(n,c,s,d*a),t.update(c,n,1)}function f(d,c,h){h!==0&&(i.drawElementsInstanced(n,c,s,d*a,h),t.update(c,n,h))}function u(d,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,s,d,0,h);let y=0;for(let A=0;A<h;A++)y+=c[A];t.update(y,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=f,this.renderMultiDraw=u}function Sg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:Fe("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Mg(i,e,t){let n=new WeakMap,r=new ft;function s(a,o,l){let f=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,c=n.get(o);if(c===void 0||c.count!==d){let B=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",B)};c!==void 0&&c.texture.dispose();let h=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,A=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],T=0;h===!0&&(T=1),g===!0&&(T=2),y===!0&&(T=3);let b=o.attributes.position.count*T,C=1;b>e.maxTextureSize&&(C=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let _=new Float32Array(b*C*4*d),p=new Lr(_,b,C,d);p.type=an,p.needsUpdate=!0;let S=T*4;for(let E=0;E<d;E++){let U=A[E],F=m[E],I=M[E],N=b*C*4*E;for(let H=0;H<U.count;H++){let q=H*S;h===!0&&(r.fromBufferAttribute(U,H),_[N+q+0]=r.x,_[N+q+1]=r.y,_[N+q+2]=r.z,_[N+q+3]=0),g===!0&&(r.fromBufferAttribute(F,H),_[N+q+4]=r.x,_[N+q+5]=r.y,_[N+q+6]=r.z,_[N+q+7]=0),y===!0&&(r.fromBufferAttribute(I,H),_[N+q+8]=r.x,_[N+q+9]=r.y,_[N+q+10]=r.z,_[N+q+11]=I.itemSize===4?r.w:1)}}c={count:d,texture:p,size:new pe(b,C)},n.set(o,c),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let h=0;for(let y=0;y<f.length;y++)h+=f[y];let g=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",f)}l.getUniforms().setValue(i,"morphTargetsTexture",c.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:s}}function bg(i,e,t,n,r){let s=new WeakMap;function a(f){let u=r.render.frame,d=f.geometry,c=e.get(f,d);if(s.get(c)!==u&&(e.update(c),s.set(c,u)),f.isInstancedMesh&&(f.hasEventListener("dispose",l)===!1&&f.addEventListener("dispose",l),s.get(f)!==u&&(t.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,i.ARRAY_BUFFER),s.set(f,u))),f.isSkinnedMesh){let h=f.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return c}function o(){s=new WeakMap}function l(f){let u=f.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var _g={[Yl]:"LINEAR_TONE_MAPPING",[Ql]:"REINHARD_TONE_MAPPING",[Jl]:"CINEON_TONE_MAPPING",[Kl]:"ACES_FILMIC_TONE_MAPPING",[$l]:"AGX_TONE_MAPPING",[ef]:"NEUTRAL_TONE_MAPPING",[jl]:"CUSTOM_TONE_MAPPING"};function wg(i,e,t,n,r,s){let a=new Wt(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,f=null,u=new Kt;u.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new St([0,2,0,0,2,0],2));let d=new La({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new Tt(u,d),h=new Mi(-1,1,1,-1,0,1),g=null,y=null,A=!1,m,M=null,T=[],b=!1,C=performance.now();this.setSize=function(_,p){a.setSize(_,p),o!==null&&o.setSize(_,p),l!==null&&l.setSize(_,p);for(let S=0;S<T.length;S++){let B=T[S];B.setSize&&B.setSize(_,p)}},this.setEffects=function(_){T=_,b=T.length>0&&T[0].isRenderPass===!0;let p=a.width,S=a.height;T.length>0&&o===null&&(o=new Wt(p,S,{type:en,depthBuffer:!1,stencilBuffer:!1}),l=new Wt(p,S,{type:en,depthBuffer:!1,stencilBuffer:!1}));let B=r===!0&&T.some(E=>E.needsDepthTexture===!0);B!==(a.depthTexture!==null)&&(B===!0&&f===null&&(f=new qn(p,S),s===!0&&(f.format=In,f.type=Ei)),a.dispose(),a.depthTexture=B?f:null,a.resolveDepthBuffer=B,a.storeMultisampledDepthBuffer=B);for(let E=0;E<T.length;E++){let U=T[E];U.setSize&&U.setSize(p,S),B&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(f)}},this.begin=function(_,p){if(A||_.toneMapping===Ln&&T.length===0)return!1;if(M=p,p!==null){let S=p.width,B=p.height;(a.width!==S||a.height!==B)&&this.setSize(S,B)}return b===!1&&_.setRenderTarget(a),m=_.toneMapping,_.toneMapping=Ln,!0},this.hasRenderPass=function(){return b},this.end=function(_){_.toneMapping=m,A=!0;let p=performance.now(),S=(p-C)/1e3;C=p;let B=a,E=o;for(let U=0;U<T.length;U++){let F=T[U];F.enabled!==!1&&(F.render(_,E,B,S),F.needsSwap!==!1&&(B=E,E=E===o?l:o))}if(g!==_.outputColorSpace||y!==_.toneMapping){g=_.outputColorSpace,y=_.toneMapping,d.defines={},tt.getTransfer(g)===at&&(d.defines.SRGB_TRANSFER="");let U=_g[y];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=B.texture,_.setRenderTarget(M),_.render(c,h),M=null,A=!1},this.isCompositing=function(){return A},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f!==null&&f.dispose(),u.dispose(),d.dispose()}}var Pd=new Ft,Dd=new qn(1,1),Ld=new kr(1),Id=new Lr,Bd=new va,Ud=new Or,fd=[],ud=[],cd=new Float32Array(16),dd=new Float32Array(9),hd=new Float32Array(4);function Ar(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=fd[r];if(s===void 0&&(s=new Float32Array(r),fd[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Et(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ct(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function zo(i,e){let t=ud[e];t===void 0&&(t=new Int32Array(e),ud[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Tg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2fv(this.addr,e),Ct(t,e)}}function Cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;i.uniform3fv(this.addr,e),Ct(t,e)}}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4fv(this.addr,e),Ct(t,e)}}function Pg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(Et(t,n))return;hd.set(n),i.uniformMatrix2fv(this.addr,!1,hd),Ct(t,n)}}function Dg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(Et(t,n))return;dd.set(n),i.uniformMatrix3fv(this.addr,!1,dd),Ct(t,n)}}function Lg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(Et(t,n))return;cd.set(n),i.uniformMatrix4fv(this.addr,!1,cd),Ct(t,n)}}function Ig(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2iv(this.addr,e),Ct(t,e)}}function Ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3iv(this.addr,e),Ct(t,e)}}function Fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4iv(this.addr,e),Ct(t,e)}}function Ng(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2uiv(this.addr,e),Ct(t,e)}}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3uiv(this.addr,e),Ct(t,e)}}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4uiv(this.addr,e),Ct(t,e)}}function Vo(i){return i.version===0&&(i.compareFunction=hf,i.needsUpdate=!0),i}function Vg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Vo(Dd):s=Pd,t.setTexture2D(e||s,r)}function Hg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Bd,r)}function Gg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Vo(Ld):s=Ud,t.setTextureCube(e||s,r)}function Wg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Id,r)}function Xg(i){switch(i){case 5126:return Tg;case 35664:return Eg;case 35665:return Cg;case 35666:return Rg;case 35674:return Pg;case 35675:return Dg;case 35676:return Lg;case 5124:case 35670:return Ig;case 35667:case 35671:return Bg;case 35668:case 35672:return Ug;case 35669:case 35673:return Fg;case 5125:return Ng;case 36294:return Og;case 36295:return kg;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Vg;case 35679:case 36299:case 36307:return Hg;case 35680:case 36300:case 36308:case 36293:return Gg;case 36289:case 36303:case 36311:case 36292:return Wg}}function qg(i,e){i.uniform1fv(this.addr,e)}function Zg(i,e){let t=Ar(e,this.size,2);i.uniform2fv(this.addr,t)}function Yg(i,e){let t=Ar(e,this.size,3);i.uniform3fv(this.addr,t)}function Qg(i,e){let t=Ar(e,this.size,4);i.uniform4fv(this.addr,t)}function Jg(i,e){let t=Ar(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Kg(i,e){let t=Ar(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function jg(i,e){let t=Ar(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $g(i,e){i.uniform1iv(this.addr,e)}function ex(i,e){i.uniform2iv(this.addr,e)}function tx(i,e){i.uniform3iv(this.addr,e)}function nx(i,e){i.uniform4iv(this.addr,e)}function ix(i,e){i.uniform1uiv(this.addr,e)}function rx(i,e){i.uniform2uiv(this.addr,e)}function sx(i,e){i.uniform3uiv(this.addr,e)}function ax(i,e){i.uniform4uiv(this.addr,e)}function ox(i,e,t){let n=this.cache,r=e.length,s=zo(t,r);Et(n,s)||(i.uniform1iv(this.addr,s),Ct(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=Vo(Dd):a=Pd;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function lx(i,e,t){let n=this.cache,r=e.length,s=zo(t,r);Et(n,s)||(i.uniform1iv(this.addr,s),Ct(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Bd,s[a])}function fx(i,e,t){let n=this.cache,r=e.length,s=zo(t,r);Et(n,s)||(i.uniform1iv(this.addr,s),Ct(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Vo(Ld):a=Ud;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function ux(i,e,t){let n=this.cache,r=e.length,s=zo(t,r);Et(n,s)||(i.uniform1iv(this.addr,s),Ct(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Id,s[a])}function cx(i){switch(i){case 5126:return qg;case 35664:return Zg;case 35665:return Yg;case 35666:return Qg;case 35674:return Jg;case 35675:return Kg;case 35676:return jg;case 5124:case 35670:return $g;case 35667:case 35671:return ex;case 35668:case 35672:return tx;case 35669:case 35673:return nx;case 5125:return ix;case 36294:return rx;case 36295:return sx;case 36296:return ax;case 35678:case 36198:case 36298:case 36306:case 35682:return ox;case 35679:case 36299:case 36307:return lx;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return ux}}var wf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Xg(t.type)}},Tf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cx(t.type)}},Ef=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Mf=/(\w+)(\])?(\[|\.)?/g;function pd(i,e){i.seq.push(e),i.map[e.id]=e}function dx(i,e,t){let n=i.name,r=n.length;for(Mf.lastIndex=0;;){let s=Mf.exec(n),a=Mf.lastIndex,o=s[1],l=s[2]==="]",f=s[3];if(l&&(o=o|0),f===void 0||f==="["&&a+2===r){pd(t,f===void 0?new wf(o,i,e):new Tf(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Ef(o),pd(t,d)),t=d}}}var pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);dx(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function md(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var hx=37297,px=0;function mx(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ad=new Ve;function Ax(i){tt._getMatrix(Ad,tt.workingColorSpace,i);let e=`mat3( ${Ad.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case Dr:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function gd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+mx(i.getShaderSource(e),o)}else return s}function gx(i,e){let t=Ax(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xx={[Yl]:"Linear",[Ql]:"Reinhard",[Jl]:"Cineon",[Kl]:"ACESFilmic",[$l]:"AgX",[ef]:"Neutral",[jl]:"Custom"};function vx(i,e){let t=xx[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Uo=new L;function yx(){tt.getLuminanceCoefficients(Uo);let i=Uo.x.toFixed(4),e=Uo.y.toFixed(4),t=Uo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ms).join(`
`)}function Mx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function bx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ms(i){return i!==""}function xd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function vd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _x=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cf(i){return i.replace(_x,wx)}function wx(i,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Cf(t)}var Tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yd(i){return i.replace(Tx,Ex)}function Ex(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Sd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Cx={[bi]:"SHADOWMAP_TYPE_PCF",[ur]:"SHADOWMAP_TYPE_VSM"};function Rx(i){return Cx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Px={[li]:"ENVMAP_MODE_REFRACTION"};function Dx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Px[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Lx={[Zl]:"ENVMAP_BLENDING_MULTIPLY",[Fc]:"ENVMAP_BLENDING_MIX",[Nc]:"ENVMAP_BLENDING_ADD"};function Ix(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Lx[i.combine]||"ENVMAP_BLENDING_NONE"}function Bx(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Rx(t),f=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Dx(t),d=Ix(t),c=Sx(t),h=Mx(s),g=r.createProgram(),y,A,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(ms).join(`
`),y.length>0&&(y+=`
`),A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(ms).join(`
`),A.length>0&&(A+=`
`)):(y=[Sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ms).join(`
`),A=[Sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ln?"#define TONE_MAPPING":"",t.toneMapping!==Ln?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Ln?vx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,gx("linearToOutputTexel",t.outputColorSpace),yx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ms).join(`
`)),a=Cf(a),a=xd(a,t),a=vd(a,t),o=Cf(o),o=xd(o,t),o=vd(o,t),a=yd(a),o=yd(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,A=["#define varying in",t.glslVersion===pf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);let M=m+y+a,T=m+A+o,b=md(r,r.VERTEX_SHADER,M),C=md(r,r.FRAGMENT_SHADER,T);r.attachShader(g,b),r.attachShader(g,C),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function _(E){if(i.debug.checkShaderErrors){let U=r.getProgramInfoLog(g)||"",F=r.getShaderInfoLog(b)||"",I=r.getShaderInfoLog(C)||"",N=U.trim(),H=F.trim(),q=I.trim(),V=!0,j=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,b,C);else{let W=gd(r,b,"vertex"),$=gd(r,C,"fragment");Fe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+W+`
`+$)}else N!==""?Ne("WebGLProgram: Program Info Log:",N):(H===""||q==="")&&(j=!1);j&&(E.diagnostics={runnable:V,programLog:N,vertexShader:{log:H,prefix:y},fragmentShader:{log:q,prefix:A}})}r.deleteShader(b),r.deleteShader(C),p=new pr(r,g),S=bx(r,g)}let p;this.getUniforms=function(){return p===void 0&&_(this),p};let S;this.getAttributes=function(){return S===void 0&&_(this),S};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(g,hx)),B},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=px++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=C,this}var Ux=0,Rf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Pf(e),t.set(e,n)),n}},Pf=class{constructor(e){this.id=Ux++,this.code=e,this.usedTimes=0}};function Fx(i){return i===fi||i===ds||i===hs}function Nx(i,e,t,n,r,s){let a=new er,o=new Rf,l=new Set,f=[],u=new Map,d=n.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(p){return l.add(p),p===0?"uv":`uv${p}`}function g(p,S,B,E,U,F){let I=E.fog,N=U.geometry,H=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?E.environment:null,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,V=e.get(p.envMap||H,q),j=c[p.type],W=n.precision;p.precision!==null&&(W=n.getMaxPrecision(p.precision),W!==p.precision&&Ne("WebGLProgram.getParameters:",p.precision,"not supported, using",W,"instead."));let $=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,fe=$!==void 0?$.length:0,Me=0;N.morphAttributes.position!==void 0&&(Me=1),N.morphAttributes.normal!==void 0&&(Me=2),N.morphAttributes.color!==void 0&&(Me=3);let He,Z,Ae,_e;if(j){let ve=Un[j];He=ve.vertexShader,Z=ve.fragmentShader}else{He=p.vertexShader,Z=p.fragmentShader;let ve=o.getVertexShaderStage(p),qe=o.getFragmentShaderStage(p);o.update(p,ve,qe),Ae=ve.id,_e=qe.id}let Le=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),Ie=U.isInstancedMesh===!0,ht=U.isBatchedMesh===!0,Be=!!p.map,Ye=!!p.matcap,nt=!!V,K=nt&&V.isPMREMTexture===!0,oe=!!p.aoMap,re=!!p.lightMap,be=!!p.bumpMap&&p.wireframe===!1,he=!!p.normalMap,Ge=!!p.displacementMap,Pe=!!p.emissiveMap,Qe=!!p.metalnessMap,$e=!!p.roughnessMap,rt=p.anisotropy>0,D=p.clearcoat>0,Mt=p.diffuseRoughness>0,Je=p.dispersion>0,ut=p.retroreflectivity>0,se=p.iridescence>0,vt=p.sheen>0,Ue=p.transmission>0,ze=rt&&!!p.anisotropyMap,w=D&&!!p.clearcoatMap,x=D&&!!p.clearcoatNormalMap,O=D&&!!p.clearcoatRoughnessMap,ee=Mt&&!!p.diffuseRoughnessMap,J=se&&!!p.iridescenceMap,ae=se&&!!p.iridescenceThicknessMap,ue=vt&&!!p.sheenColorMap,Y=vt&&!!p.sheenRoughnessMap,Q=!!p.specularMap,le=!!p.specularColorMap,we=!!p.specularIntensityMap,R=Ue&&!!p.transmissionMap,X=Ue&&!!p.thicknessMap,te=!!p.gradientMap,ie=!!p.alphaMap,me=p.alphaTest>0,xe=!!p.alphaHash,Oe=!!p.extensions,ne=Ln;p.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(ne=i.toneMapping);let We=K?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Re={shaderID:j,shaderType:p.type,shaderName:p.name,vertexShader:He,fragmentShader:Z,defines:p.defines,customVertexShaderID:Ae,customFragmentShaderID:_e,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:W,batching:ht,batchingColor:ht&&U._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&U.instanceColor!==null,instancingMorph:Ie&&U.morphTexture!==null,outputColorSpace:Le===null?i.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Be,matcap:Ye,envMap:nt,envMapMode:nt&&V.mapping,envMapPMREM:K,envMapMaxLod:K?We.length-1:null,envMapSize:K?We[0].width:null,aoMap:oe,lightMap:re,bumpMap:be,normalMap:he,displacementMap:Ge,emissiveMap:Pe,normalMapObjectSpace:he&&p.normalMapType===zc,normalMapTangentSpace:he&&p.normalMapType===Do,packedNormalMap:he&&p.normalMapType===Do&&Fx(p.normalMap.format),metalnessMap:Qe,roughnessMap:$e,anisotropy:rt,anisotropyMap:ze,clearcoat:D,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:O,diffuseRoughness:Mt,diffuseRoughnessMap:ee,dispersion:Je,retroreflection:ut,iridescence:se,iridescenceMap:J,iridescenceThicknessMap:ae,sheen:vt,sheenColorMap:ue,sheenRoughnessMap:Y,specularMap:Q,specularColorMap:le,specularIntensityMap:we,transmission:Ue,transmissionMap:R,thicknessMap:X,gradientMap:te,opaque:p.transparent===!1&&p.blending===cr&&p.alphaToCoverage===!1,alphaMap:ie,alphaTest:me,alphaHash:xe,combine:p.combine,mapUv:Be&&h(p.map.channel),aoMapUv:oe&&h(p.aoMap.channel),lightMapUv:re&&h(p.lightMap.channel),bumpMapUv:be&&h(p.bumpMap.channel),normalMapUv:he&&h(p.normalMap.channel),displacementMapUv:Ge&&h(p.displacementMap.channel),emissiveMapUv:Pe&&h(p.emissiveMap.channel),metalnessMapUv:Qe&&h(p.metalnessMap.channel),roughnessMapUv:$e&&h(p.roughnessMap.channel),anisotropyMapUv:ze&&h(p.anisotropyMap.channel),clearcoatMapUv:w&&h(p.clearcoatMap.channel),clearcoatNormalMapUv:x&&h(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&h(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&h(p.diffuseRoughnessMap.channel),iridescenceMapUv:J&&h(p.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&h(p.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&h(p.sheenColorMap.channel),sheenRoughnessMapUv:Y&&h(p.sheenRoughnessMap.channel),specularMapUv:Q&&h(p.specularMap.channel),specularColorMapUv:le&&h(p.specularColorMap.channel),specularIntensityMapUv:we&&h(p.specularIntensityMap.channel),transmissionMapUv:R&&h(p.transmissionMap.channel),thicknessMapUv:X&&h(p.thicknessMap.channel),alphaMapUv:ie&&h(p.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(he||rt),vertexNormals:!!N.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!N.attributes.uv&&(Be||ie),fog:!!I,useFog:p.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||N.attributes.normal===void 0&&he===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ge,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Me,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(ve=>ve.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Be&&p.map.isVideoTexture===!0&&tt.getTransfer(p.map.colorSpace)===at,decodeVideoTextureEmissive:Pe&&p.emissiveMap.isVideoTexture===!0&&tt.getTransfer(p.emissiveMap.colorSpace)===at,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Dn,flipSided:p.side===qt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Oe&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&p.extensions.multiDraw===!0||ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function y(p){let S=[];if(p.shaderID?S.push(p.shaderID):(S.push(p.customVertexShaderID),S.push(p.customFragmentShaderID)),p.defines!==void 0)for(let B in p.defines)S.push(B),S.push(p.defines[B]);return p.isRawShaderMaterial===!1&&(A(S,p),m(S,p)),S.push(p.customProgramCacheKey),S.join()}function A(p,S){p.push(S.precision),p.push(S.outputColorSpace),p.push(S.envMapMode),p.push(S.envMapPMREM),p.push(S.envMapMaxLod),p.push(S.envMapSize),p.push(S.mapUv),p.push(S.alphaMapUv),p.push(S.lightMapUv),p.push(S.aoMapUv),p.push(S.bumpMapUv),p.push(S.normalMapUv),p.push(S.displacementMapUv),p.push(S.emissiveMapUv),p.push(S.metalnessMapUv),p.push(S.roughnessMapUv),p.push(S.anisotropyMapUv),p.push(S.clearcoatMapUv),p.push(S.clearcoatNormalMapUv),p.push(S.clearcoatRoughnessMapUv),p.push(S.diffuseRoughnessMapUv),p.push(S.iridescenceMapUv),p.push(S.iridescenceThicknessMapUv),p.push(S.sheenColorMapUv),p.push(S.sheenRoughnessMapUv),p.push(S.specularMapUv),p.push(S.specularColorMapUv),p.push(S.specularIntensityMapUv),p.push(S.transmissionMapUv),p.push(S.thicknessMapUv),p.push(S.combine),p.push(S.fogExp2),p.push(S.sizeAttenuation),p.push(S.morphTargetsCount),p.push(S.numSunLights),p.push(S.numDirLights),p.push(S.numPointLights),p.push(S.numSpotLights),p.push(S.numSpotLightMaps),p.push(S.numHemiLights),p.push(S.numRectAreaLights),p.push(S.numSunLightShadows),p.push(S.numDirLightShadows),p.push(S.numPointLightShadows),p.push(S.numSpotLightShadows),p.push(S.numSpotLightShadowsWithMaps),p.push(S.numLightProbeGrids),p.push(S.shadowMapType),p.push(S.toneMapping),p.push(S.numClippingPlanes),p.push(S.numClipIntersection),p.push(S.depthPacking)}function m(p,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function M(p){let S=c[p.type],B;if(S){let E=Un[S];B=Io.clone(E.uniforms)}else B=p.uniforms;return B}function T(p,S){let B=u.get(S);return B!==void 0?++B.usedTimes:(B=new Bx(i,S,p,r),f.push(B),u.set(S,B)),B}function b(p){if(--p.usedTimes===0){let S=f.indexOf(p);f[S]=f[f.length-1],f.pop(),u.delete(p.cacheKey),p.destroy()}}function C(p){o.remove(p)}function _(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:M,acquireProgram:T,releaseProgram:b,releaseShaderCache:C,programs:f,dispose:_}}function Ox(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function kx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Md(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function bd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(c){let h=0;return c.isInstancedMesh&&(h+=2),c.isSkinnedMesh&&(h+=1),h}function o(c,h,g,y,A,m){let M=i[e];return M===void 0?(M={id:c.id,object:c,geometry:h,material:g,materialVariant:a(c),groupOrder:y,renderOrder:c.renderOrder,z:A,group:m},i[e]=M):(M.id=c.id,M.object=c,M.geometry=h,M.material=g,M.materialVariant=a(c),M.groupOrder=y,M.renderOrder=c.renderOrder,M.z=A,M.group=m),e++,M}function l(c,h,g,y,A,m,M){M.reversedDepth===!0&&(A=-A);let T=o(c,h,g,y,A,m);g.transmission>0?n.push(T):g.transparent===!0?r.push(T):t.push(T)}function f(c,h,g,y,A,m){let M=o(c,h,g,y,A,m);g.transmission>0?n.unshift(M):g.transparent===!0?r.unshift(M):t.unshift(M)}function u(c,h){t.length>1&&t.sort(c||kx),n.length>1&&n.sort(h||Md),r.length>1&&r.sort(h||Md)}function d(){for(let c=e,h=i.length;c<h;c++){let g=i[c];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:f,finish:d,sort:u}}function zx(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new bd,i.set(n,[a])):r>=s.length?(a=new bd,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Vx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Xe};break;case"SpotLight":t={position:new L,direction:new L,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function Hx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Gx=0;function Wx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Xx(i){let e=new Vx,t=Hx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new L,s=new ot,a=new ot;function o(f){let u=0,d=0,c=0,h=0,g=0,y=0,A=0,m=0,M=0,T=0,b=0,C=0,_=0,p=0,S=0,B=0;f.sort(Wx);for(let U=0,F=f.length;U<F;U++){let I=f[U],N=I.color,H=I.intensity,q=I.distance,V=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===fi?V=I.shadow.map.texture:V=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=N.r*H,d+=N.g*H,c+=N.b*H;else if(I.isSunLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,$=t.get(I);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[g]=$,n.sunShadowMap[g]=V;let fe=W.getViewportCount();for(let Me=0;Me<fe;Me++)n.sunShadowMatrix[y+Me]=W.getMatrix(Me),n.sunShadowCascade[y+Me]=W._cascadeData[Me];y+=fe,g++}n.sun[h]=j,h++}else if(I.isDirectionalLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,$=t.get(I);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,n.directionalShadow[A]=$,n.directionalShadowMap[A]=V,n.directionalShadowMatrix[A]=I.shadow.matrix,C++}n.directional[A]=j,A++}else if(I.isSpotLight){let j=e.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(N).multiplyScalar(H),j.distance=q,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,n.spot[M]=j;let W=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,W.updateMatrices(I),I.castShadow&&B++),n.spotLightMatrix[M]=W.matrix,I.castShadow){let $=t.get(I);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,n.spotShadow[M]=$,n.spotShadowMap[M]=V,p++}M++}else if(I.isRectAreaLight){let j=e.get(I);j.color.copy(N).multiplyScalar(H),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),n.rectArea[T]=j,T++}else if(I.isPointLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let W=I.shadow,$=t.get(I);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,$.shadowCameraNear=W.camera.near,$.shadowCameraFar=W.camera.far,n.pointShadow[m]=$,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=I.shadow.matrix,_++}n.point[m]=j,m++}else if(I.isHemisphereLight){let j=e.get(I);j.skyColor.copy(I.color).multiplyScalar(H),j.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[b]=j,b++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=c;let E=n.hash;(E.sunLength!==h||E.directionalLength!==A||E.pointLength!==m||E.spotLength!==M||E.rectAreaLength!==T||E.hemiLength!==b||E.numSunShadows!==g||E.numDirectionalShadows!==C||E.numPointShadows!==_||E.numSpotShadows!==p||E.numSpotMaps!==S)&&(n.sun.length=h,n.directional.length=A,n.spot.length=M,n.rectArea.length=T,n.point.length=m,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+S-B,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=B,E.sunLength=h,E.directionalLength=A,E.pointLength=m,E.spotLength=M,E.rectAreaLength=T,E.hemiLength=b,E.numSunShadows=g,E.numDirectionalShadows=C,E.numPointShadows=_,E.numSpotShadows=p,E.numSpotMaps=S,n.version=Gx++)}function l(f,u){let d=0,c=0,h=0,g=0,y=0,A=0,m=u.matrixWorldInverse;for(let M=0,T=f.length;M<T;M++){let b=f[M];if(b.isSunLight){let C=n.sun[d];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(m),d++}else if(b.isDirectionalLight){let C=n.directional[c];C.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(m),c++}else if(b.isSpotLight){let C=n.spot[g];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(m),g++}else if(b.isRectAreaLight){let C=n.rectArea[y];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(m),a.identity(),s.copy(b.matrixWorld),s.premultiply(m),a.extractRotation(s),C.halfWidth.set(b.width*.5,0,0),C.halfHeight.set(0,b.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let C=n.point[h];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(m),h++}else if(b.isHemisphereLight){let C=n.hemi[A];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(m),A++}}}return{setup:o,setupView:l,state:n}}function _d(i){let e=new Xx(i),t=[],n=[],r=[];function s(d){u.camera=d,t.length=0,n.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),r.sort((d,c)=>d.priority-c.priority||d.id-c.id)}function f(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:f,pushLight:a,pushShadow:o}}function qx(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new _d(i),e.set(r,[o])):s>=a.length?(o=new _d(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Qx=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Jx=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],wd=new ot,ps=new L,bf=new L;function Kx(i,e,t){let n=new ii,r=new pe,s=new pe,a=new ft,o=new Ia,l=new Ba,f={},u=t.maxTextureSize,d={[oi]:qt,[qt]:oi,[Dn]:Dn},c=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:Zx,fragmentShader:Yx}),h=c.clone();h.defines.HORIZONTAL_PASS=1;let g=new Kt;g.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Tt(g,c),A=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bi;let m=this.type;this.render=function(_,p,S){if(A.enabled===!1||A.autoUpdate===!1&&A.needsUpdate===!1||_.length===0)return;this.type===gc&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bi);let B=i.getRenderTarget(),E=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),F=i.state;F.setBlending(_i),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let I=m!==this.type;I&&p.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(H=>H.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,H=_.length;N<H;N++){let q=_[N],V=q.shadow;if(V===void 0){Ne("WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);let j=V.getFrameExtents();r.multiply(j),s.copy(V.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/j.x),r.x=s.x*j.x,V.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/j.y),r.y=s.y*j.y,V.mapSize.y=s.y));let W=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||I===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===ur){if(q.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Wt(r.x,r.y,{format:fi,type:en,minFilter:Gt,magFilter:Gt,generateMipmaps:!1}),V.map.texture.name=q.name+".shadowMap",V.map.depthTexture=new qn(r.x,r.y,an),V.map.depthTexture.name=q.name+".shadowMapDepth",V.map.depthTexture.format=En,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=xt,V.map.depthTexture.magFilter=xt}else q.isPointLight?(V.map=new As(r.x),V.map.depthTexture=new kr(r.x,mn)):(V.map=new Wt(r.x,r.y),V.map.depthTexture=new qn(r.x,r.y,mn)),V.map.depthTexture.name=q.name+".shadowMap",V.map.depthTexture.format=En,this.type===bi?(V.map.depthTexture.compareFunction=W?df:cf,V.map.depthTexture.minFilter=Gt,V.map.depthTexture.magFilter=Gt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=xt,V.map.depthTexture.magFilter=xt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==r.x||V.map.height!==r.y)&&V.map.setSize(r.x,r.y);let $=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();q.isPointLight!==!0&&V.updateMatrices(q,S);let fe=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let Me=0;Me<$;Me++){let He=V.getCamera(Me);if(q.isPointLight){let Z=V.camera,Ae=V.matrix,_e=q.distance||Z.far;_e!==Z.far&&(Z.far=_e,Z.updateProjectionMatrix()),ps.setFromMatrixPosition(q.matrixWorld),Z.position.copy(ps),bf.copy(Z.position),bf.add(Qx[Me]),Z.up.copy(Jx[Me]),Z.lookAt(bf),Z.updateMatrixWorld(),Ae.makeTranslation(-ps.x,-ps.y,-ps.z),wd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),V._frustum.setFromProjectionMatrix(wd,Z.coordinateSystem,Z.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,Me),i.clear();else{Me===0&&(i.setRenderTarget(V.map),i.clear());let Z=V.getViewport(Me);a.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),F.viewport(a)}n=V.getFrustum(Me),b(p,S,He,q,fe,this.type)}V.isPointLightShadow!==!0&&this.type===ur&&M(V,S),V.needsUpdate=!1}m=this.type,A.needsUpdate=!1,i.setRenderTarget(B,E,U)};function M(_,p){let S=e.update(y);c.defines.VSM_SAMPLES!==_.blurSamples&&(c.defines.VSM_SAMPLES=_.blurSamples,h.defines.VSM_SAMPLES=_.blurSamples,c.needsUpdate=!0,h.needsUpdate=!0),_.mapPass===null?_.mapPass=new Wt(r.x,r.y,{format:fi,type:en}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),c.uniforms.shadow_pass.value=_.map.depthTexture,c.uniforms.resolution.value.set(_.map.width,_.map.height),c.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(p,null,S,c,y,null),h.uniforms.shadow_pass.value=_.mapPass.texture,h.uniforms.resolution.value.set(_.map.width,_.map.height),h.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(p,null,S,h,y,null)}function T(_,p,S,B){let E=null,U=S.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(U!==void 0)E=U;else if(E=S.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let F=E.uuid,I=p.uuid,N=f[F];N===void 0&&(N={},f[F]=N);let H=N[I];H===void 0&&(H=E.clone(),N[I]=H,p.addEventListener("dispose",C)),E=H}if(E.visible=p.visible,E.wireframe=p.wireframe,B===ur?E.side=p.shadowSide!==null?p.shadowSide:p.side:E.side=p.shadowSide!==null?p.shadowSide:d[p.side],E.alphaMap=p.alphaMap,E.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,E.map=p.map,E.clipShadows=p.clipShadows,E.clippingPlanes=p.clippingPlanes,E.clipIntersection=p.clipIntersection,E.displacementMap=p.displacementMap,E.displacementScale=p.displacementScale,E.displacementBias=p.displacementBias,E.wireframeLinewidth=p.wireframeLinewidth,E.linewidth=p.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let F=i.properties.get(E);F.light=S}return E}function b(_,p,S,B,E,U){if(_.visible===!1)return;if(_.layers.test(E)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&U===ur)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,_.matrixWorld);let N=e.update(_),H=_.material;if(Array.isArray(H)){let q=N.groups;for(let V=0,j=q.length;V<j;V++){let W=q[V],$=H[W.materialIndex];if($&&$.visible){let fe=T(_,$,B,U);_.onBeforeShadow(i,_,p,S,N,fe,W),i.renderBufferDirect(S,null,N,fe,_,W),_.onAfterShadow(i,_,p,S,N,fe,W)}}}else if(H.visible){let q=T(_,H,B,U);_.onBeforeShadow(i,_,p,S,N,q,null),i.renderBufferDirect(S,null,N,q,_,null),_.onAfterShadow(i,_,p,S,N,q,null)}}let I=_.children;for(let N=0,H=I.length;N<H;N++)b(I[N],p,S,B,E,U)}function C(_){_.target.removeEventListener("dispose",C);for(let S in f){let B=f[S],E=_.target.uuid;E in B&&(B[E].dispose(),delete B[E])}}}function jx(i,e){function t(){let R=!1,X=new ft,te=null,ie=new ft(0,0,0,0);return{setMask:function(me){te!==me&&!R&&(i.colorMask(me,me,me,me),te=me)},setLocked:function(me){R=me},setClear:function(me,xe,Oe,ne,We){We===!0&&(me*=ne,xe*=ne,Oe*=ne),X.set(me,xe,Oe,ne),ie.equals(X)===!1&&(i.clearColor(me,xe,Oe,ne),ie.copy(X))},reset:function(){R=!1,te=null,ie.set(-1,0,0,0)}}}function n(){let R=!1,X=!1,te=null,ie=null,me=null;return{setReversed:function(xe){if(X!==xe){let Oe=e.get("EXT_clip_control");xe?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),X=xe;let ne=me;me=null,this.setClear(ne)}},getReversed:function(){return X},setTest:function(xe){xe?ge(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(xe){te!==xe&&!R&&(i.depthMask(xe),te=xe)},setFunc:function(xe){if(X&&(xe=Kc[xe]),ie!==xe){switch(xe){case aa:i.depthFunc(i.NEVER);break;case oa:i.depthFunc(i.ALWAYS);break;case la:i.depthFunc(i.LESS);break;case Qi:i.depthFunc(i.LEQUAL);break;case fa:i.depthFunc(i.EQUAL);break;case ua:i.depthFunc(i.GEQUAL);break;case ca:i.depthFunc(i.GREATER);break;case da:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ie=xe}},setLocked:function(xe){R=xe},setClear:function(xe){me!==xe&&(me=xe,X&&(xe=1-xe),i.clearDepth(xe))},reset:function(){R=!1,te=null,ie=null,me=null,X=!1}}}function r(){let R=!1,X=null,te=null,ie=null,me=null,xe=null,Oe=null,ne=null,We=null;return{setTest:function(Re){R||(Re?ge(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(Re){X!==Re&&!R&&(i.stencilMask(Re),X=Re)},setFunc:function(Re,ve,qe){(te!==Re||ie!==ve||me!==qe)&&(i.stencilFunc(Re,ve,qe),te=Re,ie=ve,me=qe)},setOp:function(Re,ve,qe){(xe!==Re||Oe!==ve||ne!==qe)&&(i.stencilOp(Re,ve,qe),xe=Re,Oe=ve,ne=qe)},setLocked:function(Re){R=Re},setClear:function(Re){We!==Re&&(i.clearStencil(Re),We=Re)},reset:function(){R=!1,X=null,te=null,ie=null,me=null,xe=null,Oe=null,ne=null,We=null}}}let s=new t,a=new n,o=new r,l={},f=new WeakMap,u={},d={},c={},h=new WeakMap,g=[],y=null,A=!1,m=null,M=null,T=null,b=null,C=null,_=null,p=null,S=new Xe(0,0,0),B=0,E=!1,U=null,F=null,I=null,N=null,H=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,j=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=j>=2);let $=null,fe={},Me=i.getParameter(i.SCISSOR_BOX),He=i.getParameter(i.VIEWPORT),Z=new ft().fromArray(Me),Ae=new ft().fromArray(He);function _e(R,X,te,ie){let me=new Uint8Array(4),xe=i.createTexture();i.bindTexture(R,xe),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<te;Oe++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,ie,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(X+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return xe}let Le={};Le[i.TEXTURE_2D]=_e(i.TEXTURE_2D,i.TEXTURE_2D,1),Le[i.TEXTURE_CUBE_MAP]=_e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[i.TEXTURE_2D_ARRAY]=_e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Le[i.TEXTURE_3D]=_e(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(i.DEPTH_TEST),a.setFunc(Qi),he(!1),Ge(Vl),ge(i.CULL_FACE),re(_i);function ge(R){u[R]!==!0&&(i.enable(R),u[R]=!0)}function Ie(R){u[R]!==!1&&(i.disable(R),u[R]=!1)}function ht(R,X){return R===i.FRAMEBUFFER?c[i.DRAW_FRAMEBUFFER]===X&&c[i.READ_FRAMEBUFFER]===X?!1:(i.bindFramebuffer(i.FRAMEBUFFER,X),c[i.DRAW_FRAMEBUFFER]=X,c[i.READ_FRAMEBUFFER]=X,!0):c[R]===X?!1:(i.bindFramebuffer(R,X),c[R]=X,!0)}function Be(R){return R===i.FRAMEBUFFER&&(R=i.DRAW_FRAMEBUFFER),c[R]||null}function Ye(R,X){let te=g,ie=!1;if(R){te=h.get(X),te===void 0&&(te=[],h.set(X,te));let me=R.textures;if(te.length!==me.length||te[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,Oe=me.length;xe<Oe;xe++)te[xe]=i.COLOR_ATTACHMENT0+xe;te.length=me.length,ie=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,ie=!0);ie&&i.drawBuffers(te)}function nt(R){return y!==R?(i.useProgram(R),y=R,!0):!1}let K={[wi]:i.FUNC_ADD,[vc]:i.FUNC_SUBTRACT,[yc]:i.FUNC_REVERSE_SUBTRACT};K[Sc]=i.MIN,K[Mc]=i.MAX;let oe={[bc]:i.ZERO,[_c]:i.ONE,[wc]:i.SRC_COLOR,[Xl]:i.SRC_ALPHA,[Dc]:i.SRC_ALPHA_SATURATE,[Rc]:i.DST_COLOR,[Ec]:i.DST_ALPHA,[Tc]:i.ONE_MINUS_SRC_COLOR,[ql]:i.ONE_MINUS_SRC_ALPHA,[Pc]:i.ONE_MINUS_DST_COLOR,[Cc]:i.ONE_MINUS_DST_ALPHA,[Lc]:i.CONSTANT_COLOR,[Ic]:i.ONE_MINUS_CONSTANT_COLOR,[Bc]:i.CONSTANT_ALPHA,[Uc]:i.ONE_MINUS_CONSTANT_ALPHA};function re(R,X,te,ie,me,xe,Oe,ne,We,Re){if(R===_i){A===!0&&(Ie(i.BLEND),A=!1);return}if(A===!1&&(ge(i.BLEND),A=!0),R!==xc){if(R!==m||Re!==E){if((M!==wi||C!==wi)&&(i.blendEquation(i.FUNC_ADD),M=wi,C=wi),Re)switch(R){case cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hl:i.blendFunc(i.ONE,i.ONE);break;case Gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Fe("WebGLState: Invalid blending: ",R);break}else switch(R){case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gl:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wl:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",R);break}T=null,b=null,_=null,p=null,S.set(0,0,0),B=0,m=R,E=Re}return}me=me||X,xe=xe||te,Oe=Oe||ie,(X!==M||me!==C)&&(i.blendEquationSeparate(K[X],K[me]),M=X,C=me),(te!==T||ie!==b||xe!==_||Oe!==p)&&(i.blendFuncSeparate(oe[te],oe[ie],oe[xe],oe[Oe]),T=te,b=ie,_=xe,p=Oe),(ne.equals(S)===!1||We!==B)&&(i.blendColor(ne.r,ne.g,ne.b,We),S.copy(ne),B=We),m=R,E=!1}function be(R,X){R.side===Dn?Ie(i.CULL_FACE):ge(i.CULL_FACE);let te=R.side===qt;X&&(te=!te),he(te),R.blending===cr&&R.transparent===!1?re(_i):re(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),s.setMask(R.colorWrite);let ie=R.stencilWrite;o.setTest(ie),ie&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Qe(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(R){U!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),U=R)}function Ge(R){R!==mc?(ge(i.CULL_FACE),R!==F&&(R===Vl?i.cullFace(i.BACK):R===Ac?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),F=R}function Pe(R){R!==I&&(V&&i.lineWidth(R),I=R)}function Qe(R,X,te){R?(ge(i.POLYGON_OFFSET_FILL),(N!==X||H!==te)&&(N=X,H=te,a.getReversed()&&(X=-X,te=-te),i.polygonOffset(X,te))):Ie(i.POLYGON_OFFSET_FILL)}function $e(R){R?ge(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function rt(R){R===void 0&&(R=i.TEXTURE0+q-1),$!==R&&(i.activeTexture(R),$=R)}function D(R,X,te){te===void 0&&($===null?te=i.TEXTURE0+q-1:te=$);let ie=fe[te];ie===void 0&&(ie={type:void 0,texture:void 0},fe[te]=ie),(ie.type!==R||ie.texture!==X)&&($!==te&&(i.activeTexture(te),$=te),i.bindTexture(R,X||Le[R]),ie.type=R,ie.texture=X)}function Mt(){let R=fe[$];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Je(){try{i.compressedTexImage2D(...arguments)}catch(R){Fe("WebGLState:",R)}}function ut(){try{i.compressedTexImage3D(...arguments)}catch(R){Fe("WebGLState:",R)}}function se(){try{i.texSubImage2D(...arguments)}catch(R){Fe("WebGLState:",R)}}function vt(){try{i.texSubImage3D(...arguments)}catch(R){Fe("WebGLState:",R)}}function Ue(){try{i.compressedTexSubImage2D(...arguments)}catch(R){Fe("WebGLState:",R)}}function ze(){try{i.compressedTexSubImage3D(...arguments)}catch(R){Fe("WebGLState:",R)}}function w(){try{i.texStorage2D(...arguments)}catch(R){Fe("WebGLState:",R)}}function x(){try{i.texStorage3D(...arguments)}catch(R){Fe("WebGLState:",R)}}function O(){try{i.texImage2D(...arguments)}catch(R){Fe("WebGLState:",R)}}function ee(){try{i.texImage3D(...arguments)}catch(R){Fe("WebGLState:",R)}}function J(R){return d[R]!==void 0?d[R]:i.getParameter(R)}function ae(R,X){d[R]!==X&&(i.pixelStorei(R,X),d[R]=X)}function ue(R){Z.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),Z.copy(R))}function Y(R){Ae.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),Ae.copy(R))}function Q(R,X){let te=f.get(X);te===void 0&&(te=new WeakMap,f.set(X,te));let ie=te.get(R);ie===void 0&&(ie=i.getUniformBlockIndex(X,R.name),i.uniformBlockBinding(X,ie,ie),te.set(R,ie))}function le(R,X,te){let me=f.get(X).get(R);l[me]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,te),l[me]=te)}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},$=null,fe={},c={},l={},h=new WeakMap,g=[],y=null,A=!1,m=null,M=null,T=null,b=null,C=null,_=null,p=null,S=new Xe(0,0,0),B=0,E=!1,U=null,F=null,I=null,N=null,H=null,Z.set(0,0,i.canvas.width,i.canvas.height),Ae.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ge,disable:Ie,bindFramebuffer:ht,getBoundFramebuffer:Be,drawBuffers:Ye,useProgram:nt,setBlending:re,setMaterial:be,setFlipSided:he,setCullFace:Ge,setLineWidth:Pe,setPolygonOffset:Qe,setScissorTest:$e,activeTexture:rt,bindTexture:D,unbindTexture:Mt,compressedTexImage2D:Je,compressedTexImage3D:ut,texImage2D:O,texImage3D:ee,pixelStorei:ae,getParameter:J,updateUBOMapping:Q,uniformBlockBinding:le,texStorage2D:w,texStorage3D:x,texSubImage2D:se,texSubImage3D:vt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:ze,scissor:ue,viewport:Y,reset:we}}function $x(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new pe,u=new WeakMap,d=new Set,c,h=new WeakMap,g=new Set,y=new FinalizationRegistry(w=>g.delete(w)),A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,x){return A?new OffscreenCanvas(w,x):Ki("canvas")}function M(w,x,O){let ee=1,J=ze(w);if((J.width>O||J.height>O)&&(ee=O/Math.max(J.width,J.height)),ee<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ae=Math.floor(ee*J.width),ue=Math.floor(ee*J.height);c===void 0&&(c=m(ae,ue));let Y=x?m(ae,ue):c;return Y.width=ae,Y.height=ue,Y.getContext("2d").drawImage(w,0,0,ae,ue),Ne("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ae+"x"+ue+")."),Y}else return"data"in w&&Ne("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),w;return w}function T(w){return w.type===an&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function b(w){i.generateMipmap(w)}function C(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(w,x,O,ee,J,ae=!1){if(w!==null){if(i[w]!==void 0)return i[w];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ue;ee&&(ue=e.get("EXT_texture_norm16"),ue||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=x;if(x===i.RED&&(O===i.FLOAT&&(Y=i.R32F),O===i.HALF_FLOAT&&(Y=i.R16F),O===i.UNSIGNED_BYTE&&(Y=i.R8),O===i.UNSIGNED_SHORT&&ue&&(Y=ue.R16_EXT),O===i.SHORT&&ue&&(Y=ue.R16_SNORM_EXT)),x===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.R8UI),O===i.UNSIGNED_SHORT&&(Y=i.R16UI),O===i.UNSIGNED_INT&&(Y=i.R32UI),O===i.BYTE&&(Y=i.R8I),O===i.SHORT&&(Y=i.R16I),O===i.INT&&(Y=i.R32I)),x===i.RG&&(O===i.FLOAT&&(Y=i.RG32F),O===i.HALF_FLOAT&&(Y=i.RG16F),O===i.UNSIGNED_BYTE&&(Y=i.RG8),O===i.UNSIGNED_SHORT&&ue&&(Y=ue.RG16_EXT),O===i.SHORT&&ue&&(Y=ue.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RG8UI),O===i.UNSIGNED_SHORT&&(Y=i.RG16UI),O===i.UNSIGNED_INT&&(Y=i.RG32UI),O===i.BYTE&&(Y=i.RG8I),O===i.SHORT&&(Y=i.RG16I),O===i.INT&&(Y=i.RG32I)),x===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),O===i.UNSIGNED_INT&&(Y=i.RGB32UI),O===i.BYTE&&(Y=i.RGB8I),O===i.SHORT&&(Y=i.RGB16I),O===i.INT&&(Y=i.RGB32I)),x===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),O===i.UNSIGNED_INT&&(Y=i.RGBA32UI),O===i.BYTE&&(Y=i.RGBA8I),O===i.SHORT&&(Y=i.RGBA16I),O===i.INT&&(Y=i.RGBA32I)),x===i.RGB&&(O===i.UNSIGNED_SHORT&&ue&&(Y=ue.RGB16_EXT),O===i.SHORT&&ue&&(Y=ue.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),x===i.RGBA){let Q=ae?Dr:tt.getTransfer(J);O===i.FLOAT&&(Y=i.RGBA32F),O===i.HALF_FLOAT&&(Y=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Y=Q===at?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&ue&&(Y=ue.RGBA16_EXT),O===i.SHORT&&ue&&(Y=ue.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function p(w,x){let O;return w?x===null||x===mn||x===Ei?O=i.DEPTH24_STENCIL8:x===an?O=i.DEPTH32F_STENCIL8:x===dr&&(O=i.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===mn||x===Ei?O=i.DEPTH_COMPONENT24:x===an?O=i.DEPTH_COMPONENT32F:x===dr&&(O=i.DEPTH_COMPONENT16),O}function S(w,x){return T(w)===!0||w.isFramebufferTexture&&w.minFilter!==xt&&w.minFilter!==Gt?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function B(w){let x=new WeakRef(w);n.get(w).__ref=x,g.add(x),y.register(w,x,x)}function E(w){let x=n.get(w).__ref;x!==void 0&&(g.delete(x),y.unregister(x))}function U(w){I(w.target)}function F(w){N(w.target)}function I(w){w.removeEventListener("dispose",U),E(w),q(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&d.delete(w)}function N(w){w.removeEventListener("dispose",F),E(w),j(w)}function H(){for(let w of g){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?N(x):I(x))}g.clear(),d.clear()}function q(w){let x=n.get(w);if(x.__webglInit===void 0)return;let O=w.source,ee=h.get(O);if(ee){let J=ee[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&V(w),Object.keys(ee).length===0&&h.delete(O)}n.remove(w)}function V(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let O=w.source,ee=h.get(O);delete ee[x.__cacheKey],a.memory.textures--}function j(w){let x=n.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let O=w.depthTexture;if(O&&O.renderTarget===w&&I(O),w.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(x.__webglFramebuffer[J]))for(let ae=0;ae<x.__webglFramebuffer[J].length;ae++)i.deleteFramebuffer(x.__webglFramebuffer[J][ae]);else i.deleteFramebuffer(x.__webglFramebuffer[J]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[J])}else{if(Array.isArray(x.__webglFramebuffer))for(let J=0;J<x.__webglFramebuffer.length;J++)i.deleteFramebuffer(x.__webglFramebuffer[J]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let J=0;J<x.__webglColorRenderbuffer.length;J++)x.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[J]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ee=w.textures;for(let J=0,ae=ee.length;J<ae;J++){let ue=n.get(ee[J]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),a.memory.textures--),n.remove(ee[J])}n.remove(w)}let W=0;function $(){W=0}function fe(){return W}function Me(w){W=w}function He(){let w=W;return w>=r.maxTextures&&Ne("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+r.maxTextures),W+=1,w}function Z(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function Ae(w,x){let O=n.get(w);if(w.isVideoTexture&&vt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&O.__version!==w.version){let ee=w.image;if(ee===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{re(O,w,x);return}}else w.isExternalTexture&&(O.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+x)}function _e(w,x){let O=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){re(O,w,x);return}else w.isExternalTexture&&(O.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+x)}function Le(w,x){let O=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){re(O,w,x);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+x)}function ge(w,x){let O=n.get(w);if(w.version>0&&O.__version!==w.version){be(O,w,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+x)}let Ie={[ha]:i.REPEAT,[_n]:i.CLAMP_TO_EDGE,[pa]:i.MIRRORED_REPEAT},ht={[xt]:i.NEAREST,[Za]:i.NEAREST_MIPMAP_NEAREST,[nf]:i.NEAREST_MIPMAP_LINEAR,[Gt]:i.LINEAR,[Oc]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},Be={[Hc]:i.NEVER,[hf]:i.ALWAYS,[Gc]:i.LESS,[cf]:i.LEQUAL,[Wc]:i.EQUAL,[df]:i.GEQUAL,[Xc]:i.GREATER,[qc]:i.NOTEQUAL};function Ye(w,x){let O=x.magFilter,ee=x.minFilter;if(x.type===an&&x.format!==En&&x.format!==In&&e.has("OES_texture_float_linear")===!1&&((O!==xt||ee!==xt&&ee!==Za)&&wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=xt,ee=ee!==xt&&ee!==Gt&&x.mipmaps.length>0?Za:xt),i.texParameteri(w,i.TEXTURE_WRAP_S,Ie[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Ie[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Ie[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ht[O]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ht[ee]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Be[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===xt||x.minFilter!==nf&&x.minFilter!==Ti||x.type===an&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function nt(w,x){let O=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",U),B(x));let ee=x.source,J=h.get(ee);J===void 0&&(J={},h.set(ee,J));let ae=Z(x);if(ae!==w.__cacheKey){J[ae]===void 0&&(J[ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),J[ae].usedTimes++;let ue=J[w.__cacheKey];ue!==void 0&&(J[w.__cacheKey].usedTimes--,ue.usedTimes===0&&V(x)),w.__cacheKey=ae,w.__webglTexture=J[ae].texture}return O}function K(w,x,O){return Math.floor(Math.floor(w/O)/x)}function oe(w,x,O,ee){let ae=w.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,O,ee,x.data);else{ae.sort((we,R)=>we.start-R.start);let ue=0;for(let we=1;we<ae.length;we++){let R=ae[ue],X=ae[we],te=R.start+R.count,ie=K(X.start,x.width,4),me=K(R.start,x.width,4);X.start<=te+1&&ie===me&&K(X.start+X.count-1,x.width,4)===ie?R.count=Math.max(R.count,X.start+X.count-R.start):(++ue,ae[ue]=X)}ae.length=ue+1;let Y=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),le=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let we=0,R=ae.length;we<R;we++){let X=ae[we],te=Math.floor(X.start/4),ie=Math.ceil(X.count/4),me=te%x.width,xe=Math.floor(te/x.width),Oe=ie,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe),t.texSubImage2D(i.TEXTURE_2D,0,me,xe,Oe,ne,O,ee,x.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,le)}}function re(w,x,O){let ee=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ee=i.TEXTURE_3D);let J=nt(w,x),ae=x.source;t.bindTexture(ee,w.__webglTexture,i.TEXTURE0+O);let ue=n.get(ae);if(ae.version!==ue.__version||J===!0){if(t.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ne=tt.getPrimaries(tt.workingColorSpace),We=x.colorSpace===Qn?null:tt.getPrimaries(x.colorSpace),Re=x.colorSpace===Qn||ne===We?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let Q=M(x.image,!1,r.maxTextureSize);Q=Ue(x,Q);let le=s.convert(x.format,x.colorSpace),we=s.convert(x.type),R=_(x.internalFormat,le,we,x.normalized,x.colorSpace,x.isVideoTexture);Ye(ee,x);let X,te=x.mipmaps,ie=x.isVideoTexture!==!0,me=ue.__version===void 0||J===!0,xe=ae.dataReady,Oe=S(x,Q);if(x.isDepthTexture)R=p(x.format===In,x.type),me&&(ie?t.texStorage2D(i.TEXTURE_2D,1,R,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,R,Q.width,Q.height,0,le,we,null));else if(x.isDataTexture)if(te.length>0){ie&&me&&t.texStorage2D(i.TEXTURE_2D,Oe,R,te[0].width,te[0].height);for(let ne=0,We=te.length;ne<We;ne++)X=te[ne],ie?xe&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,X.width,X.height,le,we,X.data):t.texImage2D(i.TEXTURE_2D,ne,R,X.width,X.height,0,le,we,X.data);x.generateMipmaps=!1}else ie?(me&&t.texStorage2D(i.TEXTURE_2D,Oe,R,Q.width,Q.height),xe&&oe(x,Q,le,we)):t.texImage2D(i.TEXTURE_2D,0,R,Q.width,Q.height,0,le,we,Q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ie&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,R,te[0].width,te[0].height,Q.depth);for(let ne=0,We=te.length;ne<We;ne++)if(X=te[ne],x.format!==An)if(le!==null)if(ie){if(xe)if(x.layerUpdates.size>0){let Re=Sf(X.width,X.height,x.format,x.type);for(let ve of x.layerUpdates){let qe=X.data.subarray(ve*Re/X.data.BYTES_PER_ELEMENT,(ve+1)*Re/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,ve,X.width,X.height,1,le,qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,X.width,X.height,Q.depth,le,X.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,R,X.width,X.height,Q.depth,0,X.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,X.width,X.height,Q.depth,le,we,X.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,R,X.width,X.height,Q.depth,0,le,we,X.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ie&&me&&t.texStorage2D(i.TEXTURE_2D,Oe,R,te[0].width,te[0].height);for(let ne=0,We=te.length;ne<We;ne++)X=te[ne],x.format!==An?le!==null?ie?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,X.width,X.height,le,X.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,R,X.width,X.height,0,X.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?xe&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,X.width,X.height,le,we,X.data):t.texImage2D(i.TEXTURE_2D,ne,R,X.width,X.height,0,le,we,X.data)}else if(x.isDataArrayTexture)if(ie){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,R,Q.width,Q.height,Q.depth),xe)if(x.layerUpdates.size>0){let ne=Sf(Q.width,Q.height,x.format,x.type);for(let We of x.layerUpdates){let Re=Q.data.subarray(We*ne/Q.data.BYTES_PER_ELEMENT,(We+1)*ne/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,We,Q.width,Q.height,1,le,we,Re)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,le,we,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,R,Q.width,Q.height,Q.depth,0,le,we,Q.data);else if(x.isData3DTexture)ie?(me&&t.texStorage3D(i.TEXTURE_3D,Oe,R,Q.width,Q.height,Q.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,le,we,Q.data)):t.texImage3D(i.TEXTURE_3D,0,R,Q.width,Q.height,Q.depth,0,le,we,Q.data);else if(x.isFramebufferTexture){if(me)if(ie)t.texStorage2D(i.TEXTURE_2D,Oe,R,Q.width,Q.height);else{let ne=Q.width,We=Q.height;for(let Re=0;Re<Oe;Re++)t.texImage2D(i.TEXTURE_2D,Re,R,ne,We,0,le,we,null),ne>>=1,We>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ne=i.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ne){ne.appendChild(Q),d.add(x),ne.onpaint=qe=>{let bt=qe.changedElements;for(let fn of d)bt.includes(fn.image)&&(fn.needsUpdate=!0)},ne.requestPaint();return}let We;try{We=ne.getElementImageDefaultSize(Q)}catch(qe){if(qe.name!=="InvalidStateError")throw qe;ne.requestPaint();return}let Re=Math.ceil(We.width),ve=Math.ceil(We.height);if(Re===0||ve===0)return;(me||w.__width!==Re||w.__height!==ve)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Re,ve,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=Re,w.__height=ve),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Re,height:ve}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(te.length>0){if(ie&&me){let ne=ze(te[0]);t.texStorage2D(i.TEXTURE_2D,Oe,R,ne.width,ne.height)}for(let ne=0,We=te.length;ne<We;ne++)X=te[ne],ie?xe&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,le,we,X):t.texImage2D(i.TEXTURE_2D,ne,R,le,we,X);x.generateMipmaps=!1}else if(ie){if(me){let ne=ze(Q);t.texStorage2D(i.TEXTURE_2D,Oe,R,ne.width,ne.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,we,Q)}else t.texImage2D(i.TEXTURE_2D,0,R,le,we,Q);T(x)&&x.mipmapsAutoUpdate===!0&&b(ee),ue.__version=ae.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function be(w,x,O){if(x.image.length!==6)return;let ee=nt(w,x),J=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+O);let ae=n.get(J);if(J.version!==ae.__version||ee===!0){t.activeTexture(i.TEXTURE0+O);let ue=tt.getPrimaries(tt.workingColorSpace),Y=x.colorSpace===Qn?null:tt.getPrimaries(x.colorSpace),Q=x.colorSpace===Qn||ue===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let le=x.isCompressedTexture||x.image[0].isCompressedTexture,we=x.image[0]&&x.image[0].isDataTexture,R=[];for(let ve=0;ve<6;ve++)!le&&!we?R[ve]=M(x.image[ve],!0,r.maxCubemapSize):R[ve]=we?x.image[ve].image:x.image[ve],R[ve]=Ue(x,R[ve]);let X=R[0],te=s.convert(x.format,x.colorSpace),ie=s.convert(x.type),me=_(x.internalFormat,te,ie,x.normalized,x.colorSpace),xe=x.isVideoTexture!==!0,Oe=ae.__version===void 0||ee===!0,ne=J.dataReady,We=S(x,X);Ye(i.TEXTURE_CUBE_MAP,x);let Re;if(x.isDepthTexture){if(me=p(x.format===In,x.type),Oe)if(xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,me,X.width,X.height);else for(let ve=0;ve<6;ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,me,X.width,X.height,0,te,ie,null)}else if(le){xe&&Oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,We,me,X.width,X.height);for(let ve=0;ve<6;ve++){Re=R[ve].mipmaps;for(let qe=0;qe<Re.length;qe++){let bt=Re[qe];x.format!==An?te!==null?xe?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,qe,0,0,bt.width,bt.height,te,bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,qe,me,bt.width,bt.height,0,bt.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,qe,0,0,bt.width,bt.height,te,ie,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,qe,me,bt.width,bt.height,0,te,ie,bt.data)}}}else{if(Re=x.mipmaps,xe&&Oe){Re.length>0&&We++;let ve=ze(R[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,We,me,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(we){xe?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,R[ve].width,R[ve].height,te,ie,R[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,me,R[ve].width,R[ve].height,0,te,ie,R[ve].data);for(let qe=0;qe<Re.length;qe++){let fn=Re[qe].image[ve].image;xe?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,qe+1,0,0,fn.width,fn.height,te,ie,fn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,qe+1,me,fn.width,fn.height,0,te,ie,fn.data)}}else{xe?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,te,ie,R[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,me,te,ie,R[ve]);for(let qe=0;qe<Re.length;qe++){let bt=Re[qe];xe?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,qe+1,0,0,te,ie,bt.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,qe+1,me,te,ie,bt.image[ve])}}}T(x)&&x.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ae.__version=J.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function he(w,x,O,ee,J,ae){let ue=s.convert(O.format,O.colorSpace),Y=s.convert(O.type),Q=_(O.internalFormat,ue,Y,O.normalized,O.colorSpace),le=n.get(x),we=n.get(O);if(we.__renderTarget=x,!le.__hasExternalTextures){let R=Math.max(1,x.width>>ae),X=Math.max(1,x.height>>ae);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,ae,Q,R,X,x.depth,0,ue,Y,null):t.texImage2D(J,ae,Q,R,X,0,ue,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),se(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,J,we.__webglTexture,0,ut(x)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,J,we.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(w,x,O){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){let ee=x.depthTexture,J=ee&&ee.isDepthTexture?ee.type:null,ae=p(x.stencilBuffer,J),ue=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;se(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(x),ae,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(x),ae,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ae,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,w)}else{let ee=x.textures;for(let J=0;J<ee.length;J++){let ae=ee[J],ue=s.convert(ae.format,ae.colorSpace),Y=s.convert(ae.type),Q=_(ae.internalFormat,ue,Y,ae.normalized,ae.colorSpace);se(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(x),Q,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(x),Q,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Q,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(w,x,O){let ee=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(x.depthTexture);J.__renderTarget=x;let ae=ee?x.depthTexture.image[0]:x.depthTexture.image;(!J.__webglTexture||ae.width!==x.width||ae.height!==x.height)&&(ae.width=x.width,ae.height=x.height,x.depthTexture.needsUpdate=!0),ee?ge(x.depthTexture,0):Ae(x.depthTexture,0);let ue=J.__webglTexture,Y=ut(x),Q=ee?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,le=x.depthTexture.format===In?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===En)se(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,Q,ue,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,le,Q,ue,0);else if(x.depthTexture.format===In)se(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,Q,ue,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,le,Q,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(w){let x=n.get(w),O=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let ee=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ee){let J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ee.removeEventListener("dispose",J)};ee.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=ee}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(O)for(let ee=0;ee<6;ee++)Pe(x.__webglFramebuffer[ee],w,ee);else w.texture.mipmaps.length>0?Pe(x.__webglFramebuffer[0],w,0):Pe(x.__webglFramebuffer,w,0);else if(O){x.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[ee]),x.__webglDepthbuffer[ee]===void 0)x.__webglDepthbuffer[ee]=i.createRenderbuffer(),Ge(x.__webglDepthbuffer[ee],w,!1);else{let J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=x.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ae)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ge(x.__webglDepthbuffer,w,!1);else{let J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(w,x,O){let ee=n.get(w);x!==void 0&&he(ee.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Qe(w)}function rt(w){let x=w.texture,O=n.get(w),ee=n.get(x);w.addEventListener("dispose",F),B(w);let J=w.textures,ae=w.isWebGLCubeRenderTarget===!0,ue=J.length>1;if(ue||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=x.version,a.memory.textures++),ae){O.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0){O.__webglFramebuffer[Y]=[];for(let Q=0;Q<x.mipmaps.length;Q++)O.__webglFramebuffer[Y][Q]=i.createFramebuffer()}else O.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(x.mipmaps.length>0){O.__webglFramebuffer=[];for(let Y=0;Y<x.mipmaps.length;Y++)O.__webglFramebuffer[Y]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ue)for(let Y=0,Q=J.length;Y<Q;Y++){let le=n.get(J[Y]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&se(w)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Y=0;Y<J.length;Y++){let Q=J[Y];O.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Y]);let le=s.convert(Q.format,Q.colorSpace),we=s.convert(Q.type),R=_(Q.internalFormat,le,we,Q.normalized,Q.colorSpace,w.isXRRenderTarget===!0),X=ut(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,R,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,O.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Ge(O.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,x);for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)he(O.__webglFramebuffer[Y][Q],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Q);else he(O.__webglFramebuffer[Y],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);T(x)?b(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let Y=0,Q=J.length;Y<Q;Y++){let le=J[Y],we=n.get(le),R=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(R=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(R,we.__webglTexture),Ye(R,le),he(O.__webglFramebuffer,w,le,i.COLOR_ATTACHMENT0+Y,R,0),T(le)&&b(R)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Y=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,ee.__webglTexture),Ye(Y,x),x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)he(O.__webglFramebuffer[Q],w,x,i.COLOR_ATTACHMENT0,Y,Q);else he(O.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,Y,0);T(x)?b(Y):x.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Qe(w)}function D(w){let x=w.textures;for(let O=0,ee=x.length;O<ee;O++){let J=x[O];if(T(J)&&J.mipmapsAutoUpdate===!0){let ae=C(w),ue=n.get(J).__webglTexture;t.bindTexture(ae,ue),b(ae),t.unbindTexture()}}}let Mt=[];function Je(w){if(w.samples>0){if(se(w)===!1){let x=w.textures,O=w.width,ee=w.height,J=i.COLOR_BUFFER_BIT,ae=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(w),Y=x.length>1;if(Y)for(let le=0;le<x.length;le++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let le=0;le<x.length;le++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[le]);let we=n.get(x[le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,O,ee,0,0,O,ee,J,i.NEAREST),l===!0&&(Mt.length=0,Mt.push(i.COLOR_ATTACHMENT0+le),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Mt.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let le=0;le<x.length;le++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,ue.__webglColorRenderbuffer[le]);let we=n.get(x[le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ut(w){return Math.min(r.maxSamples,w.samples)}function se(w){let x=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function vt(w){let x=a.render.frame;u.get(w)!==x&&(u.set(w,x),w.update())}function Ue(w,x){let O=w.colorSpace,ee=w.format,J=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||O!==Pr&&O!==Qn&&(tt.getTransfer(O)===at?(ee!==An||J!==Zt)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fe("WebGLTextures: Unsupported texture color space:",O)),x}function ze(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(f.width=w.naturalWidth||w.width,f.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(f.width=w.displayWidth,f.height=w.displayHeight):(f.width=w.width,f.height=w.height),f}this.allocateTextureUnit=He,this.resetTextureUnits=$,this.getTextureUnits=fe,this.setTextureUnits=Me,this.setTexture2D=Ae,this.setTexture2DArray=_e,this.setTexture3D=Le,this.setTextureCube=ge,this.rebindTextures=$e,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=he,this.useMultisampledRTT=se,this.dispose=H}function e0(i,e){function t(n,r=Qn){let s,a=tt.getTransfer(r);if(n===Zt)return i.UNSIGNED_BYTE;if(n===Qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===af)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===of)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rf)return i.BYTE;if(n===sf)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===Ya)return i.INT;if(n===mn)return i.UNSIGNED_INT;if(n===an)return i.FLOAT;if(n===en)return i.HALF_FLOAT;if(n===lf)return i.ALPHA;if(n===ff)return i.RGB;if(n===An)return i.RGBA;if(n===En)return i.DEPTH_COMPONENT;if(n===In)return i.DEPTH_STENCIL;if(n===uf)return i.RED;if(n===Ka)return i.RED_INTEGER;if(n===fi)return i.RG;if(n===ja)return i.RG_INTEGER;if(n===$a)return i.RGBA_INTEGER;if(n===ls||n===fs||n===us||n===cs)if(a===at)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ls)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===us)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ls)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===us)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===eo||n===to||n===no||n===io)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===eo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===to)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===no)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===io)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ro||n===so||n===ao||n===oo||n===lo||n===ds||n===fo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ro||n===so)return a===at?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ao)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===oo)return s.COMPRESSED_R11_EAC;if(n===lo)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ds)return s.COMPRESSED_RG11_EAC;if(n===fo)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===uo||n===co||n===ho||n===po||n===mo||n===Ao||n===go||n===xo||n===vo||n===yo||n===So||n===Mo||n===bo||n===_o)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===uo)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===co)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ho)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===po)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mo)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ao)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===go)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xo)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vo)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yo)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===So)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mo)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bo)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_o)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wo||n===To||n===Eo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===wo)return a===at?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===To)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Eo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Co||n===Ro||n===hs||n===Po)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Co)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ro)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hs)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Po)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ei?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var t0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Df=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new zr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new sn({vertexShader:t0,fragmentShader:n0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new Zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lf=class extends Cn{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,f=null,u=null,d=null,c=null,h=null,g=null,y=typeof XRWebGLBinding<"u",A=new Df,m={},M=t.getContextAttributes(),T=null,b=null,C=[],_=[],p=new pe,S=null,B=null,E=new Ht;E.viewport=new ft;let U=new Ht;U.viewport=new ft;let F=[E,U],I=new qa,N=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Ae=C[Z];return Ae===void 0&&(Ae=new tr,C[Z]=Ae),Ae.getTargetRaySpace()},this.getControllerGrip=function(Z){let Ae=C[Z];return Ae===void 0&&(Ae=new tr,C[Z]=Ae),Ae.getGripSpace()},this.getHand=function(Z){let Ae=C[Z];return Ae===void 0&&(Ae=new tr,C[Z]=Ae),Ae.getHandSpace()};function q(Z){let Ae=_.indexOf(Z.inputSource);if(Ae===-1)return;let _e=C[Ae];_e!==void 0&&(_e.update(Z.inputSource,Z.frame,f||a),_e.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",j);for(let Z=0;Z<C.length;Z++){let Ae=_[Z];Ae!==null&&(_[Z]=null,C[Z].disconnect(Ae))}N=null,H=null,A.reset();for(let Z in m)delete m[Z];if(e.setRenderTarget(T),h=null,c=null,d=null,r=null,b=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(p.width,p.height,!1),B!==null){let Z=B.camera;Z.fov=B.fov,Z.zoom=B.zoom,Z.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||a},this.setReferenceSpace=function(Z){f=Z},this.getBaseLayer=function(){return c!==null?c:h},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",V),r.addEventListener("inputsourceschange",j),M.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Le=null,ge=null;M.depth&&(ge=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=M.stencil?In:En,Le=M.stencil?Ei:mn);let Ie={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};d=this.getBinding(),c=d.createProjectionLayer(Ie),r.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),b=new Wt(c.textureWidth,c.textureHeight,{format:An,type:Zt,depthTexture:new qn(c.textureWidth,c.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let _e={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,_e),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),b=new Wt(h.framebufferWidth,h.framebufferHeight,{format:An,type:Zt,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),f=null,a=await r.requestReferenceSpace(o),He.setContext(r),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function j(Z){for(let Ae=0;Ae<Z.removed.length;Ae++){let _e=Z.removed[Ae],Le=_.indexOf(_e);Le>=0&&(_[Le]=null,C[Le].disconnect(_e))}for(let Ae=0;Ae<Z.added.length;Ae++){let _e=Z.added[Ae],Le=_.indexOf(_e);if(Le===-1){for(let Ie=0;Ie<C.length;Ie++)if(Ie>=_.length){_.push(_e),Le=Ie;break}else if(_[Ie]===null){_[Ie]=_e,Le=Ie;break}if(Le===-1)break}let ge=C[Le];ge&&ge.connect(_e)}}function W(Z,Ae){Ae===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Ae.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let Ae=Z.near,_e=Z.far;A.texture!==null&&(A.depthNear>0&&(Ae=A.depthNear),A.depthFar>0&&(_e=A.depthFar)),I.near=U.near=E.near=Ae,I.far=U.far=E.far=_e,(N!==I.near||H!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,H=I.far),I.layers.mask=Z.layers.mask|6,E.layers.mask=I.layers.mask&-5,U.layers.mask=I.layers.mask&-3;let Le=Z.parent,ge=I.cameras;W(I,Le);for(let Ie=0;Ie<ge.length;Ie++)W(ge[Ie],Le);I.projectionMatrix.copy(E.projectionMatrix),I.projectionMatrixInverse.copy(E.projectionMatrixInverse),B===null&&Z.isPerspectiveCamera&&(B={camera:Z,fov:Z.fov,zoom:Z.zoom}),$(Z,I,Le)};function $(Z,Ae,_e){_e===null?Z.matrix.copy(Ae.matrixWorld):(Z.matrix.copy(_e.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Ae.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Ae.projectionMatrix),Z.projectionMatrixInverse.copy(Ae.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Aa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(c===null&&h===null))return l},this.setFoveation=function(Z){l=Z,c!==null&&(c.fixedFoveation=Z),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Z)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(I)},this.getCameraTexture=function(Z){return m[Z]};let fe=null;function Me(Z,Ae){if(u=Ae.getViewerPose(f||a),g=Ae,u!==null){let _e=u.views;h!==null&&(e.setRenderTargetFramebuffer(b,h.framebuffer),e.setRenderTarget(b));let Le=!1;_e.length!==I.cameras.length&&(I.cameras.length=0,Le=!0);for(let Be=0;Be<_e.length;Be++){let Ye=_e[Be],nt=null;if(h!==null)nt=h.getViewport(Ye);else{let oe=d.getViewSubImage(c,Ye);nt=oe.viewport,Be===0&&(e.setRenderTargetTextures(b,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(b))}let K=F[Be];K===void 0&&(K=new Ht,K.layers.enable(Be),K.viewport=new ft,F[Be]=K),K.matrix.fromArray(Ye.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Ye.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(nt.x,nt.y,nt.width,nt.height),Be===0&&(I.matrix.copy(K.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Le===!0&&I.cameras.push(K)}let ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Be=d.getDepthInformation(_e[0]);Be&&Be.isValid&&Be.texture&&A.init(Be,r.renderState)}if(ge&&ge.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let Be=0;Be<_e.length;Be++){let Ye=_e[Be].camera;if(Ye){let nt=m[Ye];nt||(nt=new zr,m[Ye]=nt);let K=d.getCameraImage(Ye);nt.sourceTexture=K}}}}for(let _e=0;_e<C.length;_e++){let Le=_[_e],ge=C[_e];Le!==null&&ge!==void 0&&ge.update(Le,Ae,f||a)}fe&&fe(Z,Ae),Ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ae}),g=null}let He=new Td;He.setAnimationLoop(Me),this.setAnimationLoop=function(Z){fe=Z},this.dispose=function(){}}},i0=new ot,Fd=new Ve;Fd.set(-1,0,0,0,1,0,0,0,1);function r0(i,e){function t(A,m){A.matrixAutoUpdate===!0&&A.updateMatrix(),m.value.copy(A.matrix)}function n(A,m){m.color.getRGB(A.fogColor.value,xf(i)),m.isFog?(A.fogNear.value=m.near,A.fogFar.value=m.far):m.isFogExp2&&(A.fogDensity.value=m.density)}function r(A,m,M,T,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(A,m):m.isMeshLambertMaterial?(s(A,m),m.envMap&&(A.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(A,m),d(A,m)):m.isMeshPhongMaterial?(s(A,m),u(A,m),m.envMap&&(A.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(A,m),c(A,m),m.isMeshPhysicalMaterial&&h(A,m,b)):m.isMeshMatcapMaterial?(s(A,m),g(A,m)):m.isMeshDepthMaterial?s(A,m):m.isMeshDistanceMaterial?(s(A,m),y(A,m)):m.isMeshNormalMaterial?s(A,m):m.isLineBasicMaterial?(a(A,m),m.isLineDashedMaterial&&o(A,m)):m.isPointsMaterial?l(A,m,M,T):m.isSpriteMaterial?f(A,m):m.isShadowMaterial?(A.color.value.copy(m.color),A.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(A,m){A.opacity.value=m.opacity,m.color&&A.diffuse.value.copy(m.color),m.emissive&&A.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(A.map.value=m.map,t(m.map,A.mapTransform)),m.alphaMap&&(A.alphaMap.value=m.alphaMap,t(m.alphaMap,A.alphaMapTransform)),m.bumpMap&&(A.bumpMap.value=m.bumpMap,t(m.bumpMap,A.bumpMapTransform),A.bumpScale.value=m.bumpScale,m.side===qt&&(A.bumpScale.value*=-1)),m.normalMap&&(A.normalMap.value=m.normalMap,t(m.normalMap,A.normalMapTransform),A.normalScale.value.copy(m.normalScale),m.side===qt&&A.normalScale.value.negate()),m.displacementMap&&(A.displacementMap.value=m.displacementMap,t(m.displacementMap,A.displacementMapTransform),A.displacementScale.value=m.displacementScale,A.displacementBias.value=m.displacementBias),m.emissiveMap&&(A.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,A.emissiveMapTransform)),m.specularMap&&(A.specularMap.value=m.specularMap,t(m.specularMap,A.specularMapTransform)),m.alphaTest>0&&(A.alphaTest.value=m.alphaTest);let M=e.get(m),T=M.envMap,b=M.envMapRotation;T&&(A.envMap.value=T,A.envMapRotation.value.setFromMatrix4(i0.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&A.envMapRotation.value.premultiply(Fd),A.reflectivity.value=m.reflectivity,A.ior.value=m.ior,A.refractionRatio.value=m.refractionRatio),m.lightMap&&(A.lightMap.value=m.lightMap,A.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,A.lightMapTransform)),m.aoMap&&(A.aoMap.value=m.aoMap,A.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,A.aoMapTransform))}function a(A,m){A.diffuse.value.copy(m.color),A.opacity.value=m.opacity,m.map&&(A.map.value=m.map,t(m.map,A.mapTransform))}function o(A,m){A.dashSize.value=m.dashSize,A.totalSize.value=m.dashSize+m.gapSize,A.scale.value=m.scale}function l(A,m,M,T){A.diffuse.value.copy(m.color),A.opacity.value=m.opacity,A.size.value=m.size*M,A.scale.value=T*.5,m.map&&(A.map.value=m.map,t(m.map,A.uvTransform)),m.alphaMap&&(A.alphaMap.value=m.alphaMap,t(m.alphaMap,A.alphaMapTransform)),m.alphaTest>0&&(A.alphaTest.value=m.alphaTest)}function f(A,m){A.diffuse.value.copy(m.color),A.opacity.value=m.opacity,A.rotation.value=m.rotation,m.map&&(A.map.value=m.map,t(m.map,A.mapTransform)),m.alphaMap&&(A.alphaMap.value=m.alphaMap,t(m.alphaMap,A.alphaMapTransform)),m.alphaTest>0&&(A.alphaTest.value=m.alphaTest)}function u(A,m){A.specular.value.copy(m.specular),A.shininess.value=Math.max(m.shininess,1e-4)}function d(A,m){m.gradientMap&&(A.gradientMap.value=m.gradientMap)}function c(A,m){A.metalness.value=m.metalness,m.metalnessMap&&(A.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,A.metalnessMapTransform)),A.roughness.value=m.roughness,m.roughnessMap&&(A.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,A.roughnessMapTransform)),m.envMap&&(A.envMapIntensity.value=m.envMapIntensity)}function h(A,m,M){A.ior.value=m.ior,m.diffuseRoughness>0&&(A.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(A.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,A.diffuseRoughnessMapTransform))),m.sheen>0&&(A.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),A.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(A.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,A.sheenColorMapTransform)),m.sheenRoughnessMap&&(A.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,A.sheenRoughnessMapTransform))),m.clearcoat>0&&(A.clearcoat.value=m.clearcoat,A.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(A.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,A.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(A.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,A.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(A.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,A.clearcoatNormalMapTransform),A.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qt&&A.clearcoatNormalScale.value.negate())),m.dispersion>0&&(A.dispersion.value=m.dispersion),m.retroreflectivity>0&&(A.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(A.iridescence.value=m.iridescence,A.iridescenceIOR.value=m.iridescenceIOR,A.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,A.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(A.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,A.iridescenceMapTransform)),m.iridescenceThicknessMap&&(A.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,A.iridescenceThicknessMapTransform))),m.transmission>0&&(A.transmission.value=m.transmission,A.transmissionSamplerMap.value=M.texture,A.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(A.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,A.transmissionMapTransform)),A.thickness.value=m.thickness,m.thicknessMap&&(A.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,A.thicknessMapTransform)),A.attenuationDistance.value=m.attenuationDistance,A.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(A.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(A.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,A.anisotropyMapTransform))),A.specularIntensity.value=m.specularIntensity,A.specularColor.value.copy(m.specularColor),m.specularColorMap&&(A.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,A.specularColorMapTransform)),m.specularIntensityMap&&(A.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,A.specularIntensityMapTransform))}function g(A,m){m.matcap&&(A.matcap.value=m.matcap)}function y(A,m){let M=e.get(m).light;A.referencePosition.value.setFromMatrixPosition(M.matrixWorld),A.nearDistance.value=M.shadow.camera.near,A.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function s0(i,e,t,n){let r={},s={};function a(M,T){let b=T.program;n.uniformBlockBinding(M,b,r[M.id])}function o(M,T){let b=r[M.id];b===void 0&&(g(M),b=l(M),r[M.id]=b,M.addEventListener("dispose",A));let C=T.program;n.updateUBOMapping(M,C);let _=e.render.frame;s[M.id]!==_&&(f(M),s[M.id]=_)}function l(M){let T=i.createBuffer(),b=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,b,C),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function f(M){let T=r[M.id],b=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let _=0,p=b.length;_<p;_++){let S=b[_];if(Array.isArray(S))for(let B=0,E=S.length;B<E;B++)u(S[B],_,B,C);else u(S,_,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,T,b,C){if(c(M,T,b,C)===!0){let _=M.__offset,p=M.value;if(Array.isArray(p)){let S=0;for(let B=0;B<p.length;B++){let E=p[B],U=y(E,!0);d(E,M.__data,S),S+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,M.__data)}}function d(M,T,b){typeof M=="number"||typeof M=="boolean"?T[b]=M:M.isMatrix3?(T[b]=M.elements[0],T[b+1]=M.elements[1],T[b+2]=M.elements[2],T[b+3]=0,T[b+4]=M.elements[3],T[b+5]=M.elements[4],T[b+6]=M.elements[5],T[b+7]=0,T[b+8]=M.elements[6],T[b+9]=M.elements[7],T[b+10]=M.elements[8],T[b+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-b),b):M.toArray(T,b)}function c(M,T,b,C){let _=M.value,p=T+"_"+b;if(Array.isArray(_)){C[p]===void 0&&(C[p]=[]);let S=C[p],B=!1;for(let E=0;E<_.length;E++)h(_[E],S,E)===!0&&(B=!0);return B}return h(_,C,p)}function h(M,T,b){if(T[b]===void 0)return typeof M=="number"||typeof M=="boolean"?T[b]=M:ArrayBuffer.isView(M)?T[b]=M.slice():T[b]=M.clone(),!0;{let C=T[b];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return T[b]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(C.equals(M)===!1)return C.copy(M),!0}}return!1}function g(M){let T=M.uniforms,b=0,C=16;for(let p=0,S=T.length;p<S;p++){let B=Array.isArray(T[p])?T[p]:[T[p]];for(let E=0,U=B.length;E<U;E++){let F=B[E],I=Array.isArray(F.value)?F.value:[F.value],N=Array.isArray(T[p])||Array.isArray(F.value),H=b;for(let V=0,j=I.length;V<j;V++){let W=I[V],$=y(W,N),fe=b%C,Me=fe%$.boundary,He=fe+Me;b+=Me,He!==0&&C-He<$.storage&&(b+=C-He),V===0&&(H=b),b+=$.storage}let q=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new q((b-H)/Float32Array.BYTES_PER_ELEMENT),F.__offset=H}}let _=b%C;return _>0&&(b+=C-_),M.__size=b,M.__cache={},this}function y(M,T){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=16,b.storage=48):M.isMatrix4?(b.boundary=16,b.storage=64):M.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function A(M){let T=M.target;T.removeEventListener("dispose",A),i.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function m(){for(let M in r)i.deleteBuffer(r[M]);r={},s={}}return{bind:a,update:o,dispose:m}}var a0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bn=null;function o0(){return Bn===null&&(Bn=new ya(a0,16,16,fi,en),Bn.name="DFG_LUT",Bn.minFilter=Gt,Bn.magFilter=Gt,Bn.wrapS=_n,Bn.wrapT=_n,Bn.generateMipmaps=!1,Bn.needsUpdate=!0),Bn}var ko=class{constructor(e={}){let{canvas:t=Yc(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:f=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:c=!1,outputBufferType:h=Zt}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=h,A=new Set([$a,ja,Ka]),m=new Set([Zt,mn,dr,Ei,Qa,Ja]),M=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,_=null,p=[],S=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,U=!1,F=null,I=null,N=null,H=null;this._outputColorSpace=zt;let q=0,V=0,j=null,W=-1,$=null,fe=new ft,Me=new ft,He=null,Z=new Xe(0),Ae=0,_e=t.width,Le=t.height,ge=1,Ie=null,ht=null,Be=new ft(0,0,_e,Le),Ye=new ft(0,0,_e,Le),nt=!1,K=new ii,oe=new Sa,re=!1,be=!1,he=new ot,Ge=new L,Pe=new ft,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function rt(){return j===null?ge:1}let D=n;function Mt(v,P){return t.getContext(v,P)}let Je,ut,se,vt,Ue,ze,w,x,O,ee,J,ae,ue,Y,Q,le,we,R,X,te,ie,me,xe;try{let v={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:f,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",ve,!1),D===null){let P="webgl2";if(D=Mt(P,v),D===null)throw Mt(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(v){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Fe("WebGLRenderer: "+v.message),v}function Oe(){Je=new xg(D),Je.init(),ie=new e0(D,Je),ut=new og(D,Je,e,ie),se=new jx(D,Je),ut.reversedDepthBuffer&&c&&se.buffers.depth.setReversed(!0),I=D.createFramebuffer(),N=D.createFramebuffer(),H=D.createFramebuffer(),vt=new Sg(D),Ue=new Ox,ze=new $x(D,Je,se,Ue,ut,ie,vt),w=new gg(E),x=new yp(D),me=new sg(D,x),O=new vg(D,x,vt,me),ee=new bg(D,O,x,me,vt),R=new Mg(D,ut,ze),Q=new lg(Ue),J=new Nx(E,w,Je,ut,me,Q),ae=new r0(E,Ue),ue=new zx,Y=new qx(Je),we=new rg(E,w,se,ee,g,l),le=new Kx(E,ee,ut),xe=new s0(D,vt,ut,se),X=new ag(D,Je,vt),te=new yg(D,Je,vt),vt.programs=J.programs,E.capabilities=ut,E.extensions=Je,E.properties=Ue,E.renderLists=ue,E.shadowMap=le,E.state=se,E.info=vt}y!==Zt&&(B=new wg(y,t.width,t.height,o,r,s));let ne=new Lf(E,D);this.xr=ne,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let v=Je.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Je.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(v){v===void 0||v===ge||(ge=v,this.setSize(_e,Le,!1))},this.getSize=function(v){return v.set(_e,Le)},this.setSize=function(v,P,G=!0){if(ne.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=v,Le=P,t.width=Math.floor(v*ge),t.height=Math.floor(P*ge),G===!0&&(t.style.width=v+"px",t.style.height=P+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(_e*ge,Le*ge).floor()},this.setDrawingBufferSize=function(v,P,G){_e=v,Le=P,ge=G,t.width=Math.floor(v*G),t.height=Math.floor(P*G),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,v,P)},this.setEffects=function(v){if(y===Zt){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let P=0;P<v.length;P++)if(v[P].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(fe)},this.getViewport=function(v){return v.copy(Be)},this.setViewport=function(v,P,G,k){v.isVector4?Be.set(v.x,v.y,v.z,v.w):Be.set(v,P,G,k),se.viewport(fe.copy(Be).multiplyScalar(rt()).round())},this.getScissor=function(v){return v.copy(Ye)},this.setScissor=function(v,P,G,k){v.isVector4?Ye.set(v.x,v.y,v.z,v.w):Ye.set(v,P,G,k),se.scissor(Me.copy(Ye).multiplyScalar(rt()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(v){se.setScissorTest(nt=v)},this.setOpaqueSort=function(v){Ie=v},this.setTransparentSort=function(v){ht=v},this.getClearColor=function(v){return v.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(v=!0,P=!0,G=!0){let k=0;if(v){let z=!1;if(j!==null){let ce=j.texture.format;z=A.has(ce)}if(z){let ce=j.texture.type,Te=m.has(ce),de=we.getClearColor(),Se=we.getClearAlpha(),De=de.r,ke=de.g,et=de.b;Te?(M[0]=De,M[1]=ke,M[2]=et,M[3]=Se,D.clearBufferuiv(D.COLOR,0,M)):(T[0]=De,T[1]=ke,T[2]=et,T[3]=Se,D.clearBufferiv(D.COLOR,0,T))}else k|=D.COLOR_BUFFER_BIT}P&&(k|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(k|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&D.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),F=v},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),B!==null&&B.dispose(),we.dispose(),ue.dispose(),Y.dispose(),ze.dispose(),Ue.dispose(),w.dispose(),ee.dispose(),O.dispose(),me.dispose(),xe.dispose(),J.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",yu),ne.removeEventListener("sessionend",Su),ci.stop()};function We(v){v.preventDefault(),mf("WebGLRenderer: Context Lost."),U=!0}function Re(){mf("WebGLRenderer: Context Restored."),U=!1;let v=vt.autoReset,P=le.enabled,G=le.autoUpdate,k=le.needsUpdate,z=le.type;Oe(),vt.autoReset=v,le.enabled=P,le.autoUpdate=G,le.needsUpdate=k,le.type=z}function ve(v){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function qe(v){let P=v.target;P.removeEventListener("dispose",qe),bt(P)}function bt(v){fn(v),Ue.remove(v)}function fn(v){let P=Ue.get(v).programs;P!==void 0&&(P.forEach(function(G){J.releaseProgram(G)}),(v.isShaderMaterial||v.isNodeMaterial)&&J.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,G,k,z,ce){P===null&&(P=Qe);let Te=z.isMesh&&z.matrixWorld.determinantAffine()<0,de=sh(v,P,G,k,z);se.setMaterial(k,Te);let Se=G.index,De=1;if(k.wireframe===!0){if(Se=O.getWireframeAttribute(G),Se===void 0)return;De=2}let ke=G.drawRange,et=G.attributes.position,Ce=ke.start*De,Ke=(ke.start+ke.count)*De;ce!==null&&(Ce=Math.max(Ce,ce.start*De),Ke=Math.min(Ke,(ce.start+ce.count)*De)),Se!==null?(Ce=Math.max(Ce,0),Ke=Math.min(Ke,Se.count)):et!=null&&(Ce=Math.max(Ce,0),Ke=Math.min(Ke,et.count));let yt=Ke-Ce;if(yt<0||yt===1/0)return;me.setup(z,k,de,G,Se);let dt,ct=X;if(Se!==null&&(dt=x.get(Se),ct=te,ct.setIndex(dt)),z.isMesh)k.wireframe===!0?(se.setLineWidth(k.wireframeLinewidth*rt()),ct.setMode(D.LINES)):ct.setMode(D.TRIANGLES);else if(z.isLine){let Lt=k.linewidth;Lt===void 0&&(Lt=1),se.setLineWidth(Lt*rt()),z.isLineSegments?ct.setMode(D.LINES):z.isLineLoop?ct.setMode(D.LINE_LOOP):ct.setMode(D.LINE_STRIP)}else z.isPoints?ct.setMode(D.POINTS):z.isSprite&&ct.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))ct.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Lt=z._multiDrawStarts,Ee=z._multiDrawCounts,kt=z._multiDrawCount,st=Se?x.get(Se).bytesPerElement:1,di=Ue.get(k).currentProgram.getUniforms();for(let It=0;It<kt;It++)di.setValue(D,"_gl_DrawID",It),ct.render(Lt[It]/st,Ee[It])}else if(z.isInstancedMesh)ct.renderInstances(Ce,yt,z.count);else if(G.isInstancedBufferGeometry){let Lt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ee=Math.min(G.instanceCount,Lt);ct.renderInstances(Ce,yt,Ee)}else ct.render(Ce,yt)};function vu(v,P,G,k){F!==null&&v.isNodeMaterial&&F.setObject(k,v),re===!0&&Q.setState(v,G,!1),v.transparent===!0&&v.side===Dn&&v.forceSinglePass===!1?(v.side=qt,v.needsUpdate=!0,yr(v,P,k),v.side=oi,v.needsUpdate=!0,yr(v,P,k),v.side=Dn):yr(v,P,k)}this.compile=function(v,P,G=null){G===null&&(G=v),F!==null&&F.renderStart(v,P,G),_=Y.get(G),_.init(P),S.push(_),G.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(_.pushLight(z),z.castShadow&&_.pushShadow(z))}),v!==G&&v.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(_.pushLight(z),z.castShadow&&_.pushShadow(z))}),_.setupLights(),F!==null&&F.updateLights(_.state.lightsArray),be=this.localClippingEnabled,re=Q.init(this.clippingPlanes,be),re===!0&&Q.setGlobalState(this.clippingPlanes,P),F!==null&&le.render(_.state.shadowsArray,G,P);let k=new Set;return v.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ce=z.material;if(ce)if(Array.isArray(ce))for(let Te=0;Te<ce.length;Te++){let de=ce[Te];vu(de,G,P,z),k.add(de)}else vu(ce,G,P,z),k.add(ce)}),_=S.pop(),F!==null&&F.renderEnd(),k},this.compileAsync=function(v,P,G=null){let k=this.compile(v,P,G);return new Promise(z=>{function ce(){if(k.forEach(function(Te){let Se=Ue.get(Te).currentProgram;(Se===void 0||Se.isReady())&&k.delete(Te)}),k.size===0){z(v);return}setTimeout(ce,10)}Je.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let $o=null;function ih(v){$o&&$o(v)}function yu(){ci.stop()}function Su(){ci.start()}let ci=new Td;ci.setAnimationLoop(ih),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(v){$o=v,ne.setAnimationLoop(v),v===null?ci.stop():ci.start()},ne.addEventListener("sessionstart",yu),ne.addEventListener("sessionend",Su),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;F!==null&&F.renderStart(v,P);let G=ne.enabled===!0&&ne.isPresenting===!0,k=B!==null&&(j===null||G)&&B.begin(E,j);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(P),P=ne.getCamera()),v.isScene===!0&&v.onBeforeRender(E,v,P,j),_=Y.get(v,S.length),_.init(P),_.state.textureUnits=ze.getTextureUnits(),S.push(_),he.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?oe.setFromArrayCamera(P):K.setFromProjectionMatrix(he,nn,P.reversedDepth),be=this.localClippingEnabled,re=Q.init(this.clippingPlanes,be),C=ue.get(v,p.length),C.init(),p.push(C),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Te=E.xr.getDepthSensingMesh();Te!==null&&el(Te,P,-1/0,E.sortObjects)}el(v,P,0,E.sortObjects),C.finish(),F!==null&&F.updateLights(_.state.lightsArray),E.sortObjects===!0&&C.sort(Ie,ht),$e=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,$e&&we.addToRenderList(C,v),this.info.autoReset===!0&&this.info.reset(),re===!0&&Q.beginShadows();let z=_.state.shadowsArray;if(le.render(z,v,P),re===!0&&Q.endShadows(),(k&&B.hasRenderPass())===!1){let Te=C.opaque,de=C.transmissive;if(_.setupLights(),P.isArrayCamera){let Se=P.cameras;if(de.length>0)for(let De=0,ke=Se.length;De<ke;De++){let et=Se[De];bu(Te,de,v,et)}$e&&we.render(v);for(let De=0,ke=Se.length;De<ke;De++){let et=Se[De];Mu(C,v,et,et.viewport)}}else de.length>0&&bu(Te,de,v,P),$e&&we.render(v),Mu(C,v,P)}j!==null&&V===0&&(ze.updateMultisampleRenderTarget(j),ze.updateRenderTargetMipmap(j)),k&&B.end(E),v.isScene===!0&&v.onAfterRender(E,v,P),me.resetDefaultState(),W=-1,$=null,S.pop(),S.length>0?(_=S[S.length-1],ze.setTextureUnits(_.state.textureUnits),re===!0&&Q.setGlobalState(E.clippingPlanes,_.state.camera)):_=null,p.pop(),p.length>0?C=p[p.length-1]:C=null,F!==null&&F.renderEnd()};function el(v,P,G,k){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)G=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLight)_.pushLight(v),v.castShadow&&_.pushShadow(v);else if(v.isSprite){let Te=P.isArrayCamera?oe:K;if(!v.frustumCulled||v.intersectsFrustum(Te)){k&&Pe.setFromMatrixPosition(v.matrixWorld).applyMatrix4(he);let de=ee.update(v),Se=v.material;Se.visible&&C.push(v,de,Se,G,Pe.z,null,P)}}else if(v.isMesh||v.isLine||v.isPoints){let Te=P.isArrayCamera?oe:K;if(!v.frustumCulled||v.intersectsFrustum(Te)){let de=ee.update(v),Se=v.material;if(k&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Pe.copy(v.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Pe.copy(de.boundingSphere.center)),Pe.applyMatrix4(v.matrixWorld).applyMatrix4(he)),Array.isArray(Se)){let De=de.groups;for(let ke=0,et=De.length;ke<et;ke++){let Ce=De[ke],Ke=Se[Ce.materialIndex];Ke&&Ke.visible&&C.push(v,de,Ke,G,Pe.z,Ce,P)}}else Se.visible&&C.push(v,de,Se,G,Pe.z,null,P)}}}let ce=v.children;for(let Te=0,de=ce.length;Te<de;Te++)el(ce[Te],P,G,k)}function Mu(v,P,G,k){let{opaque:z,transmissive:ce,transparent:Te}=v;_.setupLightsView(G),re===!0&&Q.setGlobalState(E.clippingPlanes,G),k&&se.viewport(fe.copy(k)),z.length>0&&ws(z,P,G),ce.length>0&&ws(ce,P,G),Te.length>0&&ws(Te,P,G),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function bu(v,P,G,k){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[k.id]===void 0){let Ce=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[k.id]=new Wt(1,1,{generateMipmaps:!0,type:Ce?en:Zt,minFilter:Ti,samples:Math.max(4,ut.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let ce=_.state.transmissionRenderTarget[k.id],Te=k.viewport||fe;ce.setSize(Te.z*E.transmissionResolutionScale,Te.w*E.transmissionResolutionScale);let de=E.getRenderTarget(),Se=E.getActiveCubeFace(),De=E.getActiveMipmapLevel();E.setRenderTarget(ce),E.getClearColor(Z),Ae=E.getClearAlpha(),Ae<1&&E.setClearColor(16777215,.5),E.clear(),$e&&we.render(G);let ke=E.toneMapping;E.toneMapping=Ln;let et=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),_.setupLightsView(k),re===!0&&Q.setGlobalState(E.clippingPlanes,k),ws(v,G,k),ze.updateMultisampleRenderTarget(ce),ze.updateRenderTargetMipmap(ce),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let Ke=0,yt=P.length;Ke<yt;Ke++){let dt=P[Ke],{object:ct,geometry:Lt,material:Ee,group:kt}=dt;if(Ee.side===Dn&&ct.layers.test(k.layers)){let st=Ee.side;Ee.side=qt,Ee.needsUpdate=!0,_u(ct,G,k,Lt,Ee,kt),Ee.side=st,Ee.needsUpdate=!0,Ce=!0}}Ce===!0&&(ze.updateMultisampleRenderTarget(ce),ze.updateRenderTargetMipmap(ce))}E.setRenderTarget(de,Se,De),E.setClearColor(Z,Ae),et!==void 0&&(k.viewport=et),E.toneMapping=ke}function ws(v,P,G){let k=P.isScene===!0?P.overrideMaterial:null;for(let z=0,ce=v.length;z<ce;z++){let Te=v[z],{object:de,geometry:Se,group:De}=Te,ke=Te.material;ke.allowOverride===!0&&k!==null&&(ke=k),de.layers.test(G.layers)&&_u(de,P,G,Se,ke,De)}}function _u(v,P,G,k,z,ce){F!==null&&z.isNodeMaterial&&F.setObject(v,z),v.onBeforeRender(E,P,G,k,z,ce),v.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),z.onBeforeRender(E,P,G,k,v,ce),z.transparent===!0&&z.side===Dn&&z.forceSinglePass===!1?(z.side=qt,z.needsUpdate=!0,E.renderBufferDirect(G,P,k,z,v,ce),z.side=oi,z.needsUpdate=!0,E.renderBufferDirect(G,P,k,z,v,ce),z.side=Dn):E.renderBufferDirect(G,P,k,z,v,ce),v.onAfterRender(E,P,G,k,z,ce)}function wu(v){let P=0;for(let G of v)G.texture!==null&&P++;return P}function yr(v,P,G){P.isScene!==!0&&(P=Qe);let k=Ue.get(v),z=_.state.lights,ce=_.state.shadowsArray,Te=z.state.version,de=J.getParameters(v,z.state,ce,P,G,_.state.lightProbeGridArray),Se=J.getProgramCacheKey(de),De=k.programs;k.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,k.fog=P.fog;let ke=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;k.envMap=w.get(v.envMap||k.environment,ke),k.envMapRotation=k.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,De===void 0&&(v.addEventListener("dispose",qe),De=new Map,k.programs=De,k.programVariants=new Map);let et=De.get(Se);if(et!==void 0){if(k.currentProgram===et&&k.lightsStateVersion===Te)return Eu(v,de),et}else de.uniforms=J.getUniforms(v),F!==null&&v.isNodeMaterial&&F.build(v,G,de),v.onBeforeCompile(de,E),et=J.acquireProgram(de,Se),De.set(Se,et),k.uniforms=de.uniforms;let Ce=k.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Ce.clippingPlanes=Q.uniform),Eu(v,de),k.needsLights=oh(v),k.lightsStateVersion=Te,k.needsLights&&(Ce.ambientLightColor.value=z.state.ambient,Ce.sunLights.value=z.state.sun,Ce.sunLightShadows.value=z.state.sunShadow,Ce.directionalLights.value=z.state.directional,Ce.directionalLightShadows.value=z.state.directionalShadow,Ce.spotLights.value=z.state.spot,Ce.spotLightShadows.value=z.state.spotShadow,Ce.rectAreaLights.value=z.state.rectArea,Ce.ltc_1.value=z.state.rectAreaLTC1,Ce.ltc_2.value=z.state.rectAreaLTC2,Ce.pointLights.value=z.state.point,Ce.pointLightShadows.value=z.state.pointShadow,Ce.hemisphereLights.value=z.state.hemi,Ce.sunShadowMatrix.value=z.state.sunShadowMatrix,Ce.sunShadowCascade.value=z.state.sunShadowCascade,Ce.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ce.spotLightMatrix.value=z.state.spotLightMatrix,Ce.spotLightMap.value=z.state.spotLightMap,Ce.pointShadowMatrix.value=z.state.pointShadowMatrix),k.numLightProbeGrids=wu(_.state.lightProbeGridArray),k.currentProgram=et,k.uniformsList=null,et}function rh(v,P,G,k,z){let ce=Ue.get(v),Te=ce.currentProgram.id+","+k+","+z,de=ce.programVariants.get(Te);return de===void 0?(de=yr(v,P,G),ce.programVariants.set(Te,de)):(ce.currentProgram=de,ce.uniformsList=null,ce.outputColorSpace=k,ce.toneMapping=z),de}function Tu(v){if(v.uniformsList===null){let P=v.currentProgram.getUniforms();v.uniformsList=pr.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function Eu(v,P){let G=Ue.get(v);G.outputColorSpace=P.outputColorSpace,G.batching=P.batching,G.batchingColor=P.batchingColor,G.instancing=P.instancing,G.instancingColor=P.instancingColor,G.instancingMorph=P.instancingMorph,G.skinning=P.skinning,G.morphTargets=P.morphTargets,G.morphNormals=P.morphNormals,G.morphColors=P.morphColors,G.morphTargetsCount=P.morphTargetsCount,G.numClippingPlanes=P.numClippingPlanes,G.numIntersection=P.numClipIntersection,G.vertexAlphas=P.vertexAlphas,G.vertexTangents=P.vertexTangents,G.toneMapping=P.toneMapping}function sh(v,P,G,k,z){P.isScene!==!0&&(P=Qe),ze.resetTextureUnits();let ce=P.fog,Te=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?P.environment:null,de=j===null?E.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:tt.workingColorSpace,Se=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,De=w.get(k.envMap||Te,Se),ke=k.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,et=!!G.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ce=!!G.morphAttributes.position,Ke=!!G.morphAttributes.normal,yt=!!G.morphAttributes.color,dt=Ln;k.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(dt=E.toneMapping);let ct=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Lt=ct!==void 0?ct.length:0,Ee=Ue.get(k),kt=_.state.lights;if(re===!0&&(be===!0||v!==$)){let pt=v===$&&k.id===W;Q.setState(k,v,pt)}let st=!1,di=!1;k.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==kt.state.version||z.isBatchedMesh&&Ee.batching===!1||!z.isBatchedMesh&&Ee.batching===!0||z.isBatchedMesh&&Ee.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Ee.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Ee.instancing===!1||!z.isInstancedMesh&&Ee.instancing===!0||z.isSkinnedMesh&&Ee.skinning===!1||!z.isSkinnedMesh&&Ee.skinning===!0||z.isInstancedMesh&&Ee.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ee.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ee.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ee.instancingMorph===!1&&z.morphTexture!==null||Ee.envMap!==De||k.fog===!0&&Ee.fog!==ce||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==Q.numPlanes||Ee.numIntersection!==Q.numIntersection)||Ee.vertexAlphas!==ke||Ee.vertexTangents!==et||Ee.morphTargets!==Ce||Ee.morphNormals!==Ke||Ee.morphColors!==yt||Ee.morphTargetsCount!==Lt||Ee.numLightProbeGrids!==wu(_.state.lightProbeGridArray)?st=!0:(Ee.outputColorSpace!==de||Ee.toneMapping!==dt)&&(di=!0):(st=!0,Ee.__version=k.version);let It=Ee.currentProgram;(st===!0||di===!0)&&(It=di===!0?rh(k,P,z,de,dt):yr(k,P,z),F&&k.isNodeMaterial&&F.onUpdateProgram(k,It,Ee));let Ts=!1,Kn=!1,hi=!1,it=It.getUniforms(),Rt=Ee.uniforms;if(se.useProgram(It.program)&&(Ts=!0,Kn=!0,hi=!0),k.id!==W&&(W=k.id,Kn=!0),Ts||$!==v){se.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),it.setValue(D,"projectionMatrix",v.projectionMatrix),it.setValue(D,"viewMatrix",v.matrixWorldInverse);let wt=it.map.cameraPosition;wt!==void 0&&wt.setValue(D,Ge.setFromMatrixPosition(v.matrixWorld)),ut.logarithmicDepthBuffer&&it.setValue(D,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&it.setValue(D,"isOrthographic",v.isOrthographicCamera===!0),$!==v&&($=v,Kn=!0,hi=!0)}if(Ee.needsLights&&(kt.state.sunShadowMap.length>0&&it.setValue(D,"sunShadowMap",kt.state.sunShadowMap,ze),kt.state.directionalShadowMap.length>0&&it.setValue(D,"directionalShadowMap",kt.state.directionalShadowMap,ze),kt.state.spotShadowMap.length>0&&it.setValue(D,"spotShadowMap",kt.state.spotShadowMap,ze),kt.state.pointShadowMap.length>0&&it.setValue(D,"pointShadowMap",kt.state.pointShadowMap,ze)),z.isSkinnedMesh){it.setOptional(D,z,"bindMatrix"),it.setOptional(D,z,"bindMatrixInverse");let pt=z.skeleton;pt&&(pt.boneTexture===null&&pt.computeBoneTexture(),it.setValue(D,"boneTexture",pt.boneTexture,ze))}z.isBatchedMesh&&(it.setOptional(D,z,"batchingTexture"),it.setValue(D,"batchingTexture",z._matricesTexture,ze),it.setOptional(D,z,"batchingIdTexture"),it.setValue(D,"batchingIdTexture",z._indirectTexture,ze),it.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&it.setValue(D,"batchingColorTexture",z._colorsTexture,ze));let un=G.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&R.update(z,G,It),(Kn||Ee.receiveShadow!==z.receiveShadow)&&(Ee.receiveShadow=z.receiveShadow,it.setValue(D,"receiveShadow",z.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&P.environment!==null&&(Rt.envMapIntensity.value=P.environmentIntensity),Rt.dfgLUT!==void 0&&(Rt.dfgLUT.value=o0()),Kn){if(it.setValue(D,"toneMappingExposure",E.toneMappingExposure),Ee.needsLights&&ah(Rt,hi),ce&&k.fog===!0&&ae.refreshFogUniforms(Rt,ce),ae.refreshMaterialUniforms(Rt,k,ge,Le,_.state.transmissionRenderTarget[v.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let pt=b,wt=0;for(let Sn of _.state.lightProbeGridArray)Sn.texture!==null&&(pt.textures[wt]=Sn.texture,pt.min[wt]=Sn.boundingBox.min,pt.max[wt]=Sn.boundingBox.max,pt.resolution[wt]=Sn.resolution,pt.intensity[wt]=Sn.intensity,wt++);for(let Sn in pt)pt[Sn].length=wt;Rt.probesSH.value=pt.textures,Rt.probesMin.value=pt.min,Rt.probesMax.value=pt.max,Rt.probesResolution.value=pt.resolution,Rt.probesIntensity.value=pt.intensity}pr.upload(D,Tu(Ee),Rt,ze)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(pr.upload(D,Tu(Ee),Rt,ze),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&it.setValue(D,"center",z.center),it.setValue(D,"modelViewMatrix",z.modelViewMatrix),it.setValue(D,"normalMatrix",z.normalMatrix),it.setValue(D,"modelMatrix",z.matrixWorld),k.uniformsGroups!==void 0){let pt=k.uniformsGroups;for(let wt=0,Sn=pt.length;wt<Sn;wt++){let Ru=pt[wt];xe.update(Ru,It),xe.bind(Ru,It)}}return It}function ah(v,P){v.ambientLightColor.needsUpdate=P,v.sunLights.needsUpdate=P,v.sunLightShadows.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function oh(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(v,P,G){let k=Ue.get(v);k.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Ue.get(v.texture).__webglTexture=P,Ue.get(v.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:G,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,P){let G=Ue.get(v);G.__webglFramebuffer=P,G.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,G=0){j=v,q=P,V=G;let k=null,z=!1,ce=!1;if(v){let de=Ue.get(v);if(de.__useDefaultFramebuffer!==void 0){se.bindFramebuffer(D.FRAMEBUFFER,de.__webglFramebuffer),fe.copy(v.viewport),Me.copy(v.scissor),He=v.scissorTest,se.viewport(fe),se.scissor(Me),se.setScissorTest(He),W=-1;return}else if(de.__webglFramebuffer===void 0)ze.setupRenderTarget(v);else if(de.__hasExternalTextures)ze.rebindTextures(v,Ue.get(v.texture).__webglTexture,Ue.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let ke=v.depthTexture;if(de.__boundDepthTexture!==ke){if(ke!==null&&Ue.has(ke)&&(v.width!==ke.image.width||v.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(v)}}let Se=v.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(ce=!0);let De=Ue.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(De[P])?k=De[P][G]:k=De[P],z=!0):v.samples>0&&ze.useMultisampledRTT(v)===!1?k=Ue.get(v).__webglMultisampledFramebuffer:Array.isArray(De)?k=De[G]:k=De,fe.copy(v.viewport),Me.copy(v.scissor),He=v.scissorTest}else fe.copy(Be).multiplyScalar(ge).round(),Me.copy(Ye).multiplyScalar(ge).round(),He=nt;if(G!==0&&(k=I),se.bindFramebuffer(D.FRAMEBUFFER,k)&&se.drawBuffers(v,k),se.viewport(fe),se.scissor(Me),se.setScissorTest(He),z){let de=Ue.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+P,de.__webglTexture,G)}else if(ce){let de=P;for(let Se=0;Se<v.textures.length;Se++){let De=Ue.get(v.textures[Se]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Se,De.__webglTexture,G,de)}}else if(v!==null&&G!==0){let de=Ue.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,de.__webglTexture,G)}W=-1};function Cu(v){let P=Ue.get(v);return(P.__readFormat!==v.format||P.__readType!==v.type)&&(P.__readFormat=v.format,P.__readType=v.type,P.__formatReadable=ut.textureFormatReadable(v.format),P.__typeReadable=ut.textureTypeReadable(v.type)),P}this.readRenderTargetPixels=function(v,P,G,k,z,ce,Te,de=0){if(!(v&&v.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ue.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Te!==void 0&&(Se=Se[Te]),Array.isArray(Se)&&(Se=Se[0]),Se){let De=se.getBoundFramebuffer(D.READ_FRAMEBUFFER);se.bindFramebuffer(D.READ_FRAMEBUFFER,Se);try{let ke=v.textures[de],et=ke.format,Ce=ke.type;v.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+de);let Ke=Cu(ke);if(Ke.__formatReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-k&&G>=0&&G<=v.height-z&&D.readPixels(P,G,k,z,ie.convert(et),ie.convert(Ce),ce)}finally{se.bindFramebuffer(D.READ_FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(v,P,G,k,z,ce,Te,de=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ue.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Te!==void 0&&(Se=Se[Te]),Array.isArray(Se)&&(Se=Se[0]),Se)if(P>=0&&P<=v.width-k&&G>=0&&G<=v.height-z){let De=se.getBoundFramebuffer(D.READ_FRAMEBUFFER);se.bindFramebuffer(D.READ_FRAMEBUFFER,Se);let ke=v.textures[de],et=ke.format,Ce=ke.type;v.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+de);let Ke=Cu(ke);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,yt),D.bufferData(D.PIXEL_PACK_BUFFER,ce.byteLength,D.STREAM_READ),D.readPixels(P,G,k,z,ie.convert(et),ie.convert(Ce),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),se.bindFramebuffer(D.READ_FRAMEBUFFER,De);let dt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Jc(D,dt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,yt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ce),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(yt),D.deleteSync(dt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,P=null,G=0){let k=Math.pow(2,-G),z=Math.floor(v.image.width*k),ce=Math.floor(v.image.height*k),Te=P!==null?P.x:0,de=P!==null?P.y:0;ze.setTexture2D(v,0),se.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,Te,de,z,ce),se.unbindTexture()},this.copyTextureToTexture=function(v,P,G=null,k=null,z=0,ce=0){let Te,de,Se,De,ke,et,Ce,Ke,yt,dt=v.isCompressedTexture?v.mipmaps[ce]:v.image;if(G!==null)Te=G.max.x-G.min.x,de=G.max.y-G.min.y,Se=G.isBox3?G.max.z-G.min.z:1,De=G.min.x,ke=G.min.y,et=G.isBox3?G.min.z:0;else{let it=Math.pow(2,-z);Te=Math.floor(v.width*it),de=Math.floor(v.height*it),v.isDataArrayTexture?Se=dt.depth:v.isData3DTexture?Se=Math.floor(dt.depth*it):Se=1,De=0,ke=0,et=0}k!==null?(Ce=k.x,Ke=k.y,yt=k.z):(Ce=0,Ke=0,yt=0);let ct=ie.convert(P.format),Lt=ie.convert(P.type),Ee;P.isData3DTexture?(ze.setTexture3D(P,0),Ee=D.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(ze.setTexture2DArray(P,0),Ee=D.TEXTURE_2D_ARRAY):(ze.setTexture2D(P,0),Ee=D.TEXTURE_2D),se.activeTexture(D.TEXTURE0),se.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,P.flipY),se.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),se.pixelStorei(D.UNPACK_ALIGNMENT,P.unpackAlignment);let kt=se.getParameter(D.UNPACK_ROW_LENGTH),st=se.getParameter(D.UNPACK_IMAGE_HEIGHT),di=se.getParameter(D.UNPACK_SKIP_PIXELS),It=se.getParameter(D.UNPACK_SKIP_ROWS),Ts=se.getParameter(D.UNPACK_SKIP_IMAGES);se.pixelStorei(D.UNPACK_ROW_LENGTH,dt.width),se.pixelStorei(D.UNPACK_IMAGE_HEIGHT,dt.height),se.pixelStorei(D.UNPACK_SKIP_PIXELS,De),se.pixelStorei(D.UNPACK_SKIP_ROWS,ke),se.pixelStorei(D.UNPACK_SKIP_IMAGES,et);let Kn=v.isDataArrayTexture||v.isData3DTexture,hi=P.isDataArrayTexture||P.isData3DTexture;if(v.isDepthTexture){let it=Ue.get(v),Rt=Ue.get(P),un=Ue.get(it.__renderTarget),pt=Ue.get(Rt.__renderTarget);se.bindFramebuffer(D.READ_FRAMEBUFFER,un.__webglFramebuffer),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let wt=0;wt<Se;wt++)Kn&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ue.get(v).__webglTexture,z,et+wt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ue.get(P).__webglTexture,ce,yt+wt)),D.blitFramebuffer(De,ke,De+Te,ke+de,Ce,Ke,Ce+Te,Ke+de,D.DEPTH_BUFFER_BIT,D.NEAREST);se.bindFramebuffer(D.READ_FRAMEBUFFER,null),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||v.isRenderTargetTexture||Ue.has(v)){let it=Ue.get(v),Rt=Ue.get(P);se.bindFramebuffer(D.READ_FRAMEBUFFER,N),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,H);for(let un=0;un<Se;un++)Kn?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,it.__webglTexture,z,et+un):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,it.__webglTexture,z),hi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Rt.__webglTexture,ce,yt+un):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Rt.__webglTexture,ce),z!==0?D.blitFramebuffer(De,ke,De+Te,ke+de,Ce,Ke,Ce+Te,Ke+de,D.COLOR_BUFFER_BIT,D.NEAREST):hi?D.copyTexSubImage3D(Ee,ce,Ce,Ke,yt+un,De,ke,Te,de):D.copyTexSubImage2D(Ee,ce,Ce,Ke,De,ke,Te,de);se.bindFramebuffer(D.READ_FRAMEBUFFER,null),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else hi?v.isDataTexture||v.isData3DTexture?D.texSubImage3D(Ee,ce,Ce,Ke,yt,Te,de,Se,ct,Lt,dt.data):P.isCompressedArrayTexture?D.compressedTexSubImage3D(Ee,ce,Ce,Ke,yt,dt.width,dt.height,Se,ct,dt.data):D.texSubImage3D(Ee,ce,Ce,Ke,yt,Te,de,Se,ct,Lt,dt):v.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ce,Ce,Ke,Te,de,ct,Lt,dt.data):v.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ce,Ce,Ke,dt.width,dt.height,ct,dt.data):D.texSubImage2D(D.TEXTURE_2D,ce,Ce,Ke,Te,de,ct,Lt,dt);se.pixelStorei(D.UNPACK_ROW_LENGTH,kt),se.pixelStorei(D.UNPACK_IMAGE_HEIGHT,st),se.pixelStorei(D.UNPACK_SKIP_PIXELS,di),se.pixelStorei(D.UNPACK_SKIP_ROWS,It),se.pixelStorei(D.UNPACK_SKIP_IMAGES,Ts),ce===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&D.generateMipmap(Ee),se.unbindTexture()},this.initRenderTarget=function(v){Ue.get(v).__webglFramebuffer===void 0&&ze.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?ze.setTextureCube(v,0):v.isData3DTexture?ze.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?ze.setTexture2DArray(v,0):ze.setTexture2D(v,0),se.unbindTexture()},this.resetState=function(){q=0,V=0,j=null,se.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var gs=class i extends Tt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,r=t.color!==void 0?new Xe(t.color):new Xe(8355711),s=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||i.ReflectorShader,f=t.multisample!==void 0?t.multisample:4,u=new Vt,d=new L,c=new L,h=new L,g=new ot,y=new L(0,0,-1),A=new ft,m=new L,M=new L,T=new ft,b=new ot,C=new Wt(s,a,{samples:f,type:en}),_=new sn({name:l.name!==void 0?l.name:"unspecified",uniforms:Io.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});_.uniforms.tDiffuse.value=C.texture,_.uniforms.color.value=r,_.uniforms.textureMatrix.value=b,this.material=_,this.onBeforeRender=function(p,S,B){let E=this.getReflectionCamera(B);if(c.setFromMatrixPosition(n.matrixWorld),h.setFromMatrixPosition(B.matrixWorld),g.extractRotation(n.matrixWorld),d.set(0,0,1),d.applyMatrix4(g),m.subVectors(c,h),m.dot(d)>0===!0&&this.forceUpdate===!1)return;m.reflect(d).negate(),m.add(c),g.extractRotation(B.matrixWorld),y.set(0,0,-1),y.applyMatrix4(g),y.add(h),M.subVectors(c,y),M.reflect(d).negate(),M.add(c),E.position.copy(m),E.up.set(0,1,0),E.up.applyMatrix4(g),E.up.reflect(d),E.lookAt(M),E.far=B.far,E.updateMatrixWorld(),E.projectionMatrix.copy(B.projectionMatrix),E.projectionMatrix.elements[8]*=-1,E.projectionMatrix.elements[12]*=-1,b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(E.projectionMatrix),b.multiply(E.matrixWorldInverse),b.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(d,c),u.applyMatrix4(E.matrixWorldInverse),A.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let F=E.projectionMatrix;E.isOrthographicCamera?(T.x=(Math.sign(A.x)+F.elements[8])/F.elements[0],T.y=(Math.sign(A.y)+F.elements[9])/F.elements[5],T.z=-B.far,T.w=1):(T.x=(Math.sign(A.x)+F.elements[8])/F.elements[0],T.y=(Math.sign(A.y)+F.elements[9])/F.elements[5],T.z=-1,T.w=(1+F.elements[10])/F.elements[14]),A.multiplyScalar(2/A.dot(T)),F.elements[2]=A.x,F.elements[6]=A.y,E.isOrthographicCamera?(F.elements[10]=A.z-o,F.elements[14]=A.w-1):(F.elements[10]=A.z+1-o,F.elements[14]=A.w),n.visible=!1;let I=p.getRenderTarget(),N=p.xr.enabled,H=p.shadowMap.autoUpdate;p.xr.enabled=!1,p.shadowMap.autoUpdate=!1,p.setRenderTarget(C),p.state.buffers.depth.setMask(!0),p.autoClear===!1&&p.clear(),p.render(S,E),p.xr.enabled=N,p.shadowMap.autoUpdate=H,p.setRenderTarget(I);let q=B.viewport;q!==void 0&&p.state.viewport(q),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return C},this.dispose=()=>{super.dispose(),C.dispose(),n.material.dispose()},this.getReflectionCamera=function(p){let S=this._reflectionCameras.get(p);return S===void 0&&(S=p.clone(),this._reflectionCameras.set(p,S)),S}}};gs.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var xs=new L;function on(i,e,t,n,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;xs.copy(e),xs[n]=0,xs.normalize();let f=.5*a/(a+o),u=1-xs.angleTo(i)/l;return Math.sign(xs[t])===1?u*f:o/(a+o)+f+f*(1-u)}var Ho=class i extends Pn{constructor(e=1,t=1,n=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new L,f=new L,u=new L(e,t,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,c=this.attributes.normal.array,h=this.attributes.uv.array,g=d.length/6,y=new L,A=.5/a;for(let m=0,M=0;m<d.length;m+=3,M+=2)switch(l.fromArray(d,m),f.copy(l),f.x-=Math.sign(f.x)*A,f.y-=Math.sign(f.y)*A,f.z-=Math.sign(f.z)*A,f.normalize(),d[m+0]=u.x*Math.sign(l.x)+f.x*s,d[m+1]=u.y*Math.sign(l.y)+f.y*s,d[m+2]=u.z*Math.sign(l.z)+f.z*s,c[m+0]=f.x,c[m+1]=f.y,c[m+2]=f.z,Math.floor(m/g)){case 0:y.set(1,0,0),h[M+0]=on(y,f,"z","y",s,n),h[M+1]=1-on(y,f,"y","z",s,t);break;case 1:y.set(-1,0,0),h[M+0]=1-on(y,f,"z","y",s,n),h[M+1]=1-on(y,f,"y","z",s,t);break;case 2:y.set(0,1,0),h[M+0]=1-on(y,f,"x","z",s,e),h[M+1]=on(y,f,"z","x",s,n);break;case 3:y.set(0,-1,0),h[M+0]=1-on(y,f,"x","z",s,e),h[M+1]=1-on(y,f,"z","x",s,n);break;case 4:y.set(0,0,1),h[M+0]=1-on(y,f,"x","y",s,e),h[M+1]=1-on(y,f,"y","x",s,t);break;case 5:y.set(0,0,-1),h[M+0]=on(y,f,"x","y",s,e),h[M+1]=1-on(y,f,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Go={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var Nd=([i,e,t])=>{let n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(e).forEach(r=>{n.setAttribute(r,String(e[r]))}),t?.length&&t.forEach(r=>{let s=Nd(r);n.appendChild(s)}),n},Od=(i,e={})=>{let n={...Go,...e};return Nd(["svg",n,i])};var kd=(...i)=>{let e=new Set;for(let t of i)if(typeof t=="string")for(let n of t.split(/\s+/))n&&e.add(n);return[...e].join(" ")};var If=i=>{if(i==null||typeof i!="object")return!1;for(let e in i)if(Object.prototype.hasOwnProperty.call(i,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&i[e]!=null)return!0;return!1};var zd=i=>{let e="",t=!1;for(let n of i){if(n==="-"||n==="_"||n<=" "){t=e.length>0;continue}e.length===0?e+=n.toLowerCase():e+=t?n.toUpperCase():n,t=!1}return e};var Vd=i=>{let e=zd(i);return e.charAt(0).toUpperCase()+e.slice(1)};var f0=i=>Array.from(i.attributes).reduce((e,t)=>(e[t.name]=t.value,e),{}),Hd=i=>typeof i=="string"?i.split(" ").filter(Boolean):!i||!i.class?[]:i.class&&typeof i.class=="string"?i.class.split(" ").filter(Boolean):i.class&&Array.isArray(i.class)?i.class.filter(Boolean):[],Bf=(i,{nameAttr:e,icons:t,attrs:n})=>{let r=i.getAttribute(e);if(r==null)return;let s=Vd(r),a=t[s];if(!a)return console.warn(`${i.outerHTML} icon name was not found in the provided icons object.`);let o=f0(i),l=If(o)||If(n)?{}:{"aria-hidden":"true"},f={...Go,"data-lucide":r,...l,...n,...o},u=Hd(o),d=Hd(n),c=kd("lucide",`lucide-${r}`,...u,...d);c&&Object.assign(f,{class:c});let h=Od(a,f);return i.parentNode?.replaceChild(h,i)};var Uf=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];var Ff=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];var Nf=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];var Of=[["path",{d:"m6 9 6 6 6-6"}]];var kf=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"M12 11h4"}],["path",{d:"M12 16h4"}],["path",{d:"M8 11h.01"}],["path",{d:"M8 16h.01"}]];var zf=[["path",{d:"M5 12h14"}]];var Vf=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var Hf=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13"}]];var Gf=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];var Wf=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];var Xf=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];var qf=[["path",{d:"M16 10a4 4 0 0 1-8 0"}],["path",{d:"M3.103 6.034h17.794"}],["path",{d:"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"}]];var Zf=[["line",{x1:"10",x2:"14",y1:"2",y2:"2"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11"}],["circle",{cx:"12",cy:"14",r:"8"}]];var Wo=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];var Yf=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];var Qf=[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"}]];var Jf=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var Kf=({icons:i={},nameAttr:e="data-lucide",attrs:t={},root:n=document,inTemplates:r}={})=>{if(!Object.values(i).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof n>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(n.querySelectorAll(`[${e}]`)).forEach(a=>Bf(a,{nameAttr:e,icons:i,attrs:t})),r&&Array.from(n.querySelectorAll("template")).forEach(o=>Kf({icons:i,nameAttr:e,attrs:t,root:o.content,inTemplates:r})),e==="data-lucide"){let a=n.querySelectorAll("[icon-name]");a.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(a).forEach(o=>Bf(o,{nameAttr:"icon-name",icons:i,attrs:t})))}};var Gd=["data:image/webp;base64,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","data:image/webp;base64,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","data:image/webp;base64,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","data:image/webp;base64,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","data:image/webp;base64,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","data:image/webp;base64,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","data:image/webp;base64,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","data:image/webp;base64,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","data:image/webp;base64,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","data:image/webp;base64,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","data:image/webp;base64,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","data:image/webp;base64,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","data:image/webp;base64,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","data:image/webp;base64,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","data:image/webp;base64,UklGRjYYAABXRUJQVlA4WAoAAAAwAAAAZwEADQEASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZBTFBI7QYAAA0kgmybzl/7d4iICegrHG1L0ra3jSR9MARN+szuHrOcEyCCyvXUYapCOsTY1cx6VmRU36Wj1g2dY3w6SSThF9klUjkliOMjYgIgRrLdtjlU9p8qw1NleqjNOX04IyImgOP/4/+TQ92jJ+SBfPZIgKDuPK8e0J0FgUA+TYRAxasvEAjEggTyeSGh4j0skECLhHwyGBXvbyGhRUI+AyQm73ohoYXJxkkqPsjCaCXZMTP5aEvSwtkqq/igC2uZ7JFVfOxlhsnumEkHywyTjfGkj2WGsymeNLOs5eyHJx0tD2cvZLpaHs5GuGhseTibINPc8tAWuOhv5ZL+mR7fhrpnulxXp3Wmz+XlxqkaBXO4bzd6PYe7Fro9h3sm+j2vPXPDiFpWHauLGyZaPq8N67rdLzVtXvvVduW3hlqfZZ/oymfZ8f/x//H/8f/x/3/5fDeb/Xwue4d/NX/3rw9Ks/4FUvksO/7/f+dzZmavXFe4oob/dcYiZXdtzvSVFjtCdT9Xsby7ffnpY+lAvHHeY55mha/6nzwUu8g1eszUJBPhrLvdZIOHpRpzdZYR0X215QO8ph6zddVfuYuueglBY8Zm4fbpJ10w0TrM2pzd9Hk3iB4Rc3aRCW9NYYLFrF3kjruq9z3mbZaDsxA3EfM2KXVhMhct5m4abjTTMJi5iSidjaL3mLvLGCqLHeZu7gpb9JnG7O0vni+GGDB/ixh5n5sZjDxe7a4dZvABHd3yimWzF6BJl/mKz2Do0XvES7DZCzDsb2ebu5jPX9B4EgHnMxjgzfPNY5EXZPZCDM+ckYIeRC1mIcAZw3e84tl0zWomAqx1HIJPh3WdamkHdDTek4qJqdRiNgIsNoW+BJuoua8Tracaz9ziImaT4P23afYpJgngw3C1OY/T4MPHJPsNUpVSkxE3kWo/JthvkarFtrLUY2q1XibXp++SZRDbKjo+FZr1qk6s3yBZhfBdFG4yqOZ+mVKf3iFd+ePlcGFwyGa9qpPpt98hYbuzrup8fgio5n6ZSL+NSNroXLzRBwGadrVMod9GpG0ngujLAwFNu1qmzu9+gdSlIF7nBwOadrGqE+YPv78W0SdO0Pn265f8cIBqyKpOlLaRP6PURJM2QJ895TnE4QDVEKzq9GgbKUNOeNgidS26anPn6RsAFBqyQp0SrVJSAjSPzudRJw6MMGTg+ZsAoBrcL1OhRSOlxA/TjL4gecPT9e6cvJV0XKtGQuKzsdBiU7iQOg7PeecvSJFQ6/dSSuxLIuHUOqSvDy/nmzsr0klJjA2XD9edMOkDi4eyQ0XzVJqQam4FDQkERL29erizZao5sIy/II0DHqpNLihPIiVHQWyJEy6NAHQD7c4EE4dSiwSYkPWlJgwJ3TFLM07SR8kxznvukdRx0AEoUR4E7fLotRIjQ/Z8ZgoSUgqIesjCWeAHae7rI7f+fpTX1UApUtvjhQRf0fIAeP/tkWskRnrEYLhPLiCa7dXT3VAeAB8+HrUPcoyuns92pUWKe/y92jDBiulUu6qP1vq9lBgZHs+HwiPVu6F4uQmCTQXV3C+PVPu9xEj/XESikfLb8innVEwFNOtVfYzaKLG/s54NnCDtOzfYSpCSTATV3C+PTttIif13YluEPCL5bRj6crgsyDRA066WR6VtpMTejj5ePxaOEJyAXnufmXiBbBqgaRer+ki0aKTESLuttlnmcSpq8lT97ZZyQScBVENWqL98bSMhsb9xL2ehGHBKajxiMJycF9MAqgFZ1V+0Fo2UGNkb6sUOESdnFweE3QW5nQSAatYLrOovUgulJCT2740rvAkEJ6reYlc9Vxe+jHwcAIVmvVgs6i/KWiklISX29gZ9EXsHIJ4qAMIuxL/fbm8jZZyNeq2UWi+wQv0FWCsoJaWU2DtYZx08cwSnb+zxTLfIBWLFyLjXCg3WCywWqP9B1gpQSkpIif2tMfCeMorTOVjfGytCZOKSRTrqBxWUwhoLLBZA/UbWUFBQkBKQEiOD9jpzLlCc3h7DEGJ03XUg2Tkf91kFpYA1sACweLXYS31GQQGQkJCQGG3dwLSpMDic8N52eEYWvct5ZfOMRDJmTwVAvVJ7yc9ISExoRE97NljhqkcQhznQuB7aB0G0yCMqygLlkYx5285HS/vybyXgA/UIQMR8GIc4QBsmdGSF1deaVKDmLHrKDxXJq+CIKWzU3luIaHNd9IQ4AAEzpTc+GgO6QfH3nBTaXVtbwlwMhEVP85BFz0BMjoCuCtDZ5qon6Ekeh7MuEFJqIAABACJm0BDQQ/vgsAF6wneU9ZQFGjzOH0oriKH91R+ZIFHskGlEC1gAMJh1ow9wCBE9Anr0wADgBd7AwcPg//4//j8/BABWUDggUg8AABBpAJ0BKmgBDgE+KRSIQyGhIRMJ3HAYAoS0t2qllFCoCVryfY9Oq5dIiG0frA/RW8+8x/nb+lr/lb9BvTH+qwIbwj9iv6d+n80K+/9fubO2XX49MCNb0+hg/13sHz71mf7h0UHhS/df3f9WX/g9kD0SP1yEN8sqMkxh+XRkmMPy6MkxhUsH4C1KHeYfl0ZJjD8Wol8FyGuXIX6nX/mFHIbNZzvr8oQOLaOhBmaigShVE/DH1yALohUtRimIPy98KRClUR7VTQT2U6yz3r6Q+ggEwzbwTrHgMaFddPuUPFTgZFKJNFf2tuxpL5MF5JD1GN56TnNzaHG2LOeAT6+y+AUwrE596cd1dTng1kzpiLblE8H+lQkyjolkGlvJBISuZAgNvAtJtneUsnZFhKENgyI9N3i0f9R+FEe3X/KjJMYVu5EUT/22m1O+sKvfym1EN97SQraBdtPNfVm9Z6cQFplG72ouJoSKXfU+yusGHlp3i7F3jjodkmLCO52T24bW+BXLMNO3afwx7jv4vUJSr+rp5a8lxlFifIf5DvjgB1vOpofIwdJ1JUyGMlk73Z6IGEO8vgFMQHrPVgKBRvqxVkPJ54qv7KHmkgcrRCxYOc38EfyFcQV8wCKzzXhbeV1cb09VSx7QhmP8cdDskxXThN0NAkcdRxWus9QE23B56R6xg/14D2KUgy90kb92+xlw+HELFm1ZwwzjmmBK1lLYwrO7mQmtBftwQed+ZusTFSDewHZaKsngSYKYg/K84evpL03Yo401G37ug4gVjt2AvDSwaGQ+XUyLIlxf9roVh1xqwQjBG9guhdbSMfrOJwzNL+18lZ/cT8LSXMmMPy5y6mw2RlOcOUaiNZTiiv0dqR7tcGVHuP4L8AiFpkxWcbgvJDgujJMYVgEomLqMrc0GR+DoT1EUVEDnWilizQ6HZJekdQNU77vEySI6ye0LSPVha4woNs5qR1iVbPci+Fj5K6MMVhuWX90pzDq94570mMPy6McM2t2iodKNwyUvynzl9x7WKnhodqtm21iucM7gLzekWpMybYcVooQI0w/LnEh5diX+Wcn9GvrVy2gd9CYsFBpvvXsvBfl8ApiD8vgGljKlq/LoyTGH5dGSYw/LoyTFcAD+/8gOAAAASH/+T7x6gnW0QobZ+zMz5DE96pjpAgoAQX/+T75o8ZgyqD+VXZ5bt8anzBaoT1v/wWJA4KRIX7NuvRqAFARGx2LMoBKzdBYgCLpdeNFEH+70r+P8kXObvUYH89+sM2X3ZiuLbzxaWU4XUqx4/yH4UoDq1XMbXaeLeFSv4vmlX/HPqm+k+WaILxSmz2Lw8UrMvH31KklPMLLuC/9ejsYaUezf97NahxYJ2Puo9hcgq5pN48c1EiRiGaFYv0zeAth85RMWh06TERPUnqYIi5IZUd9VUUlL8F///kQ5VZs5Y1FrdH0z/lcmwBfTwCEi6v72I+tl2Zz7gJo2BqQ/e/8JO7zQcw0NKe+LYJe5S7OpAwOpaMVWQlU8OXTR9PULZ8EA50EgB+v4Q7YLPdIs9wHoAgOHeW2MUs3BB063P6Ml2eh/FbYK4kfwL4rxh/k5N11+q1wOu+Yn10K9Gzjz5jgY2FHmhza4LaEq3hIaDsOA8vFZu6bvFWbS6qKJkF1Jw470JlYydlQTUmxD4rpRP5GGNfjgYqbAUJjMu9dwInlX/n3edsFArbeqSU2WRHIFBV1vN78TvGRIbvttheuqMyQ4/Zs16llcTGGAvTIfO+hOoJTGsqwK2uIKhMc0LI7Wgf+nLXbwVHJY8QEWfPQ7PwFw0Ro9ooRBKNX5yfOHIT/GROhRkOhAbo6Z8voaaTWFpG5MjGH9qToGDQmZBUNMMQGdWys1WR30tQrz1Gviijw+mccC/+VphFtgKlVFH4znpZzHdsYNzmGUfjHqjCTTyjrmMphsRHX8BRPZS9cizbrVDYTaqe22/BHKRV9IfvrSiW6YHH94932de2Dh4l8YLoBu5rQpZm26fTS18StSTbht3AQmTiI/ezIm25GX+xQiWdsu6qTCqvW+htmOaIx1kcT+GZQLAHFUddie4BMkx6XDna12L6bekY9OZcIcH8vidydtS0DW4GRZZ69yThGX5wX5CZVLeAa8Xd0h0tZaPv7//+hew8zZyrCtilG7Fr5AyO1y1DCp2Kqx1yLNeuNmJxkTZ6iHo+EggQxzvSZ4CSVgDhpPJF5Yc1F64CrsoivYmBUqxgZFfHnlKai5DB/Y1UD1rwwnBIIkXcECgSQuY6HiuJ+F2bO8C4bKSwtpFm6AoK93PYEDmrhES2e25rd3MRUWk1Dbp3ScCr8l9UJtEYZoaJnSrcEZVcq+k2WQ5vmbHz2J2jNG+O+azxfqvDbOqjjTFPvU240CK8cnJRWPFXVK8WgMTOXlbmy3tg70ivbVbd3HYb9gFhX4S3k+8612Bd1NGPzSzs0fkjXvbaVauNTUiQj8ZCAmryb2BjmjFY63tpYQTP6wB5YEyU/f//Mltf5h6ZFkDL6FoLxPbpGcj81ar75VQDNSHPmk67es86ieA7RKDTou9oUIdU9EE1e1YQhWlfZ+KzVPaO8QhtCocUWYjW+bjvCMjqqkyfFO67u3Q3yZe34TAL71B/8QFQ34huDQ6IbqbOw6KxFn8yst5N0KsWOjYWk9Clq2IZwofk7gZ3ra3H5GwrHLWLvFIKyQL7Zh5CXnpCDhmb4rNw8XyLRbzzpDf83u0IfhDEwB2qjHYbhfbD+0meiVOjYjXx6Ovr0p6B4lQ86P2nu/m5ilGJmroQynLtSzo4BDgOhtpTh7SYpv7PH7qXObj10NZctLsNzPrjDHbDcX7pEbVjfCpZ4NW1EVDH5oerYbEOZUAD+RPWqHaU24LT9wylzsthAb/rqK1R2L/Qhb7w4vBacKAq9cZTJVqGQO0QZM02arMli96Ucrv0hWTUlu1SVzd2N2wW6lnil+1UQ3A0xvqdTzG9CARHPL9yLjaA2CMRrzOFNPzKlg3/qI4HR34rjAXZIIF6yaQ1d+dtNZNDuhqGP9pwKcyJpeE7jZykwlalLKRDbqcqj3EIT/383OGNQqILgvDmaBDlYrJQDA//yrEGLvuKob2I79s+QR/eDUsf1ZcHZGC+BrHJNcReAVzifoMmfcguzhaT0YLVSToCV2Q6lgxFhMPb3upEBntqPawhreEvkPRalFSS6rbRus+KeIDEJychu3Pp9RdQStfp90aHBQYXgFTzOFCjS8saXYMv3qsZkVbh0c69huWLsLQXougIBghj5fZ0wZpbBtlPA1qSUXwQXP5LSaDvivuCdC7Vde8FscmKB5+fjWe3UKrGBNQR24YifvJRYBgmfGk9unZs/EjafterkqU4aphyAKO/KAYqf85H3grbuu2muKWnmL3cjbdZQH/Upb9yTKEEHAXBs45cOXvS+vUzmV76IPLfovZ19MxS368kVm04veI8DNE7ewHgEm0BrccSZCmufVagf7cjECXXesOEH7ALON8eQ00gWADpkOuS5amN3rQwtS7qo7QSP8faQsG9qOsUlZkPY4W1YBFyczD35Zcv+hxSGe7IiyuhnYylXrANt53Ynye5nMXHkkTrnNbsgwz5+YKg6EmngXcS6qJfQIKvvTD4UhmxEX9RUTEfhNEm6rC0/aBFsSVxOvk0LTCNKZlWgoAEtY9tpAVgKV41JsVqRjS5As14EVJX9Rm/j16rjh7NlYjTlSwt3vD5lKDkJWax16KKnpYWDlCRSzPBu/RTw7fKwEupOaMJo5PIUCdtnYpMLRvrIrJ+i1nGqxt3pBX13v/P9a4hjrwyG1jW//OW///oDFeB7kZs1s4Ro+K//tT1//Uaf/hQErsGN1JsD7ePZ4QiPxJv6VYoGdIivmrqPv3kNIYPH+HcImvegOXBcudtME0DWoCSP9I+JqWzvDpiKhbe7rsgazxN0Mbha5lSFa7RyjhgtJVJo0dx63l/OsA8WRrdopNmk0pDdbMWFK45EpSnZC6YkqXoQgS16I8tUZR3npkBsL81fHv4HtyL7rj3E99vGwe1ac1TBav7VEYFMTtzEoU59cDgNQo5wQygwnaDNsygX1ql6lFX6IhbOpbbBRYiueR+BfyTOLDW6X6tFi7q7+qRJq6B2W05bwz724VjJkfwisHN/N39Vl0vl/L1te74rU4sXLTOYmxK4URiLxT7fqe6XtkzlxT/J30wBeh/ZocqX5F9OsP5vzp/P+4O7xf/iguCRR0/WNaFh2qMOfcpEWcc4mD9ApJ9eXohEqlysThEDNJeczO/3arekSH40Ikwm/dgPhDDNcEXwQG2xt2vCROeBp7rktpGvs++l27K12f8F9Ff1t//P753pM4W1oTMnQHzQkR5dg7H280+72ondoWtHjwa3Uvw10hGjV7MuvApKBrqH/iMI1/lL8k+SSYlQz3dBwn5851UcXiPTSHMqfiucDNyGSR0NndAqCMk+3c2EAMd/75C+jZoO8ALLBvbDOb03KaoOljcjDn4xe9metzD6LT485lj2dxblQ7mwkT7Da4V4JcT7I5z39zHahjlsVtPQj0NkKZUiYZXJFAU2Tsgq9rKXDyMFC74FUDOF4GgdynrafbMmJQcyeHrkDS8BJMOxBMqg+kz0OQ9exkmQ/gNH9RgvY/XoNGFAwv1M9rId9bR9hgWJGXUOS16nAF0i9n2TtOk0RZ+maut17BxBWf9EDIGZf3/f9RA2aIM+mdIS/TmJkiEHybxvHyI5sVF/Sa/liqeikX05L4QO55qzC8XFdtXJfzdJcmQIpOdGOCNWW1L0jqBNu5XBdf5zI/0iXVvnFVpIPzbJ7VM+QZVSoaX8/dBesZ/79BW7vIvbhw5m//C/kd0aK27d7P9GUXQmi4ywPC3Oxjxqm0gnWS9RFzbx9k81/j/1j+/qlS/5wUicN4mMLpQEc3045wn+4WXYuOHhwWCEOXFcDoCDsEfoK1aM5/lgAAjj7g64Dwm2BJBRoqjwmNMtNcwdBxkMb9xioJ7F5TCKfhXRD1UX/BIwFr4iuBNv+GSv5J4GzUP/aMqCHgWNBIrfrFSmw3dQ4YUviR/SPYcnny41Tgb1+J9PIHWAIYAc6CYadZ0gAmRi1qeoW/b9DdeHeeRt+QY4RxUOPiogTTSsFkKXSz+/BBbugCZQfplY+rHygZxiQzcfM+DHyBzod3pq6APxiFqOkHOJ2JM7nBPEAUCH15qmE4B32Dsox4AAAAAAAAAAAAAA=","data:image/webp;base64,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","data:image/webp;base64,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","data:image/webp;base64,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"];Kf({icons:{Armchair:Uf,Wallet:Qf,Timer:Zf,ArrowRight:Ff,ClipboardList:kf,ChevronDown:Of,Undo2:Yf,Redo2:Hf,RotateCcw:Gf,RotateCw:Wf,Box:Nf,Minus:zf,Plus:Vf,Trash2:Wo,X:Jf,ShoppingBag:qf,Search:Xf}});var yn=[["Milan Sofa",850,2.3,.95,"Seating","sofa","#dfd4c0","#edf1e7",3],["Siena Swivel",340,.96,.9,"Seating","sofa","#965330","#faeae1",1],["Tivoli Table",235,1.25,.72,"Tables","table","#ebdcc2","#f6ede2"],["Dome Lamp",145,.52,.52,"Decor","lamp","#f7bd52","#fff3d8"],["Atlas Wool Rug",220,3,2.1,"Decor","rug","#c5b69d","#f6e8e5"],["Rubber Tree",95,.78,.78,"Decor","plant","#43392f","#e6efe7"],["Walnut Library",420,1.38,.4,"Storage","books","#603922","#f6ece0"],["Linen Pouf",160,.7,.7,"Seating","pouf","#b79169","#faf0d7",1],["Moss Loveseat",620,1.72,.86,"Seating","sofa","#596047","#f9e5ea",2],["Cora Side Table",110,.58,.58,"Tables","table","#a45638","#f5ede6"],["Moss Rug",180,2.4,1.7,"Decor","rug","#9fac80","#eef1e5"],["Low Bookcase",260,1.2,.36,"Storage","books","#835b3f","#f8eee4"],["Pearl Lamp",180,.52,.52,"Decor","lamp","#fff1db","#edf1e9"],["Slate Chair",315,.9,.85,"Seating","sofa","#8f9a92","#e6eef8",1],["Ivory Swivel",390,.96,.9,"Seating","sofa","#eeece0","#f4f0ea",1],["Lido Table",310,1.22,.7,"Tables","table","#854c32","#f4f0ea"],["Reed Credenza",485,1.65,.46,"Storage","cabinet","#573723","#f4f0ea"],["Plinth Table",275,.97,.97,"Tables","table","#ebdcc2","#f4f0ea"]],Di=new ko({antialias:!0,alpha:!0}),gr=Di.domElement;Di.shadowMap.enabled=!0;Di.shadowMap.type=bi;function c0(i){let e=new Ir,t=new is(16774111,1.9);return t.position.set(4,8,3),t.castShadow=!0,Object.assign(t.shadow.camera,{left:-i,right:i,top:i,bottom:-i}),t.shadow.mapSize.set(1024,1024),t.shadow.normalBias=.009,t.shadow.radius=3,e.add(new ts(16775935,16116956,1.92),t),e}function Li(i,e=0,t=0,n=0){let r=new Tn;return i.add(r),r.position.set(e,t,n),r}var jf=new Map,$f=new Map,d0=new Set(["#dfd4c0","#965330","#596047","#b79169","#c5b69d","#8f9a92","#eeece0"]),Wd=new Set(["#603922","#854c32","#573723","#835b3f"]);function nu(i){let e=new Kr({color:i});if(i==="#bb8950"&&(e.metalness=.36,e.roughness=.27),i==="#fff5dd"&&(e.emissive.setHex(16769958),e.emissiveIntensity=.45),d0.has(i)||Wd.has(i)||i==="#ebdcc2"){let t=document.createElement("canvas");t.width=t.height=256;let n=t.getContext("2d"),r=n.createImageData(256,256),s=413;for(let a=0;a<65536;a++){s=s*16807%2147483647;let o=a%256,l=a>>8,f=s/2147483647,u=Wd.has(i)?219+14*Math.sin(.71*l+Math.sin(o*.054+l*.15))+21*f:i==="#ebdcc2"?230+24*f-40*Math.pow(Math.abs(Math.sin(.04*l+.022*o+Math.sin(o*.04)+.13*Math.cos(l*.17))),20):190+65*f+6*((o+l)%2);r.data.set([u,u,u,255],a*4)}n.putImageData(r,0,0),e.map=new ir(t),e.bumpMap=e.map,e.bumpScale=.0012}return e}function Pt(i,e,t,n,r,s,a,o,l=0){let f=[s,a,o,l].join();$f.has(f)||$f.set(f,l==="ball"?new or(.5,24,16):typeof l=="string"?new Vr(+l/2,.5,1,40):l?new Ho(s,a,o,3,l):new Pn(s,a,o)),jf.has(e)||jf.set(e,nu(e));let u=new Tt($f.get(f),jf.get(e));return u.position.set(t,n,r),typeof l=="string"&&u.scale.set(s,a,o),u.castShadow=u.receiveShadow=!0,i.add(u),u}var Xo="#915637",Ri="#fff2d8",Xd="#593b34";function h0(i){let[,,e,t,,n,r]=yn[i],s=new Tn,a=(...o)=>Pt(s,...o);if(i===0){a("#573723",0,.087,0,2.12,.15,.8,.03),a(r,0,.25,0,e,.28,t,.13),a(r,0,.56,-.33,e,.62,.29,.144);for(let o of[-1,1])a(r,o*.998,.45,0,.304,.56,.94,.148),a(r,o*.423,.415,.112,.844,.205,.712,.088),a(r,o*.426,.658,-.192,.852,.482,.22,.102).rotation.x=-.174,a(o<0?"#596047":"#965330",o*.65,.636,.074,.38,.385,.144,.072).rotation.set(-.32,-o*.38,-o*.17);a("#b79169",-.42,.565,.16,.48,.21,.16,.079).rotation.y=.19}else if(i===1||i===14){a("#573723",0,.097,0,.67,.18,.67,"1"),a(r,0,.28,0,e,.28,t,"1"),a(r,0,.4,.026,e*.94,.223,t*.91,"ball");let o=new sr;o.absarc(0,0,.45,-.22,Math.PI+.22,!1),o.absarc(0,0,.281,Math.PI+.22,-.22,!0),o.closePath();let l=new Tt(new Jr(o,{depth:.378,steps:1,bevelThickness:.043,bevelSize:.028,bevelSegments:5,curveSegments:32}),nu(r));l.rotation.x=-Math.PI/2,l.position.y=.416,l.scale.y=.93,l.castShadow=l.receiveShadow=!0,s.add(l),a(r,0,.604,-.232,.59,.4,.25,.12).rotation.x=-.28}else if(i===2||i===15){a(r,0,.377,0,e,.085,t,"1");for(let o of[-1,1]){a(i===2?"#603922":r,o*.307,.179,0,.318,.34,.318,"1");for(let l=0;l<24;l++){let f=l*Math.PI/12;a(i===2?"#603922":r,o*.307+.157*Math.cos(f),.175,.157*Math.sin(f),.041,.34,.041,"1")}}}else if(i===3){a("#ebdcc2",0,.055,0,.345,.11,.345,"1"),a("#bb8950",0,.786,0,.037,1.45,.037,"1"),a("#bb8950",0,1.36,0,.16,.13,.16,".58"),a("#fff5dd",0,1.478,0,.31,.225,.31,"ball");let o=new Tt(new or(.26,36,18,0,Math.PI*2,0,Math.PI/2),nu("#bb8950"));o.position.y=1.526,o.castShadow=!0,s.add(o),a("#bb8950",0,1.515,0,.52,.026,.52,".98")}else if(i===16){a("#573723",0,.073,0,1.44,.146,.325),a(r,0,.426,0,e,.596,t,.024);for(let o=0;o<48;o++)a("#835b3f",(o-23.5)*.034,.42,.235,.03,.54,.03,"1");for(let o of[-1,1])a("#bb8950",o*.05,.476,.243,.025,.144,.03);a("#ebdcc2",0,.736,0,e,.038,t)}else if(i===17)a("#573723",0,.19,0,.48,.38,.48,".65"),a(r,0,.412,0,e,.064,t,"1");else if(n==="sofa"){let o=yn[i][8],l=(e-.34)/o;for(let f of[-1,1]){for(let u of[-1,1])a(Xo,f*(e/2-.13),.1,u*(t/2-.13),.09,.2,.09,".8");a(r,f*(e/2-.1),.42,0,.21,.51,t,.085)}a(r,0,.245,0,e-.04,.21,t,.07),a(r,0,.57,-t/2+.1,e-.03,.61,.21,.09);for(let f=0;f<o;f++){let u=(f-(o-1)/2)*l;a(r,u,.415,.085,l-.01,.2,t-.17,.074),a(r,u,.695,-t/2+.245,l,.54,.235,.1).rotation.x=-.14}if(o>1)for(let f of[-1,1])a(f<0?Ri:"#b79169",f*(e/2-.38),.68,.05,.41,.41,.18,.08).rotation.set(-.26,.3*-f,f*.23)}if(n==="table"){a(r,0,.44,0,e,.09,t,"1");for(let o of e>1?[-1,1]:[0])a(r,o*.32,.21,0,.24,.42,.32,"1")}if(n==="lamp"&&(a(Xd,0,.03,0,.42,.06,.42,"1"),a(Xo,0,.78,0,.045,1.52,.045,"1"),a(r,0,1.46,0,.52,.38,.52,".66"),a(Ri,0,1.3,0,.24,.22,.24,"ball")),n==="pouf"&&(a(r,0,.21,0,e,.39,t,"1"),a(r,0,.4,0,e,.18,t,"ball")),n==="rug"){a(r,0,.015,0,e,.03,t,.014);for(let o of[-1,1])for(let l of[.09,.16])a(i===4?"#614938":Ri,o*(e/2-l),.031,0,.033,.004,t-.16),a(i===4?"#614938":Ri,0,.031,o*(t/2-l),e-.16,.004,.033);for(let o=-2;o<=2;o++)for(let l=-1;l<=1;l++)a(i===4?"#86745c":Ri,o*e/6,.032,l*t/4,.11,.003,.11).rotation.y=.785}if(n==="plant"){a(r,0,.23,0,.35,.46,.35,"1.28"),a(Xd,0,.46,0,.41,.02,.41,"1"),a(Xo,0,.96,0,.04,1.1,.04,"1");for(let o=0;o<14;o++){let l=Li(s,0,.63+o*.067,0);l.rotation.y=o*2.4,Pt(l,["#387249","#689a4c","#4a863f"][o%3],.16,.09,0,.47,.074,.21,"ball").rotation.z=.44}}if(n==="books"){let o=i===6?4:2;for(let l of[-1,1])a(r,l*(e/2-.03),o*.21+.04,0,.06,o*.42+.08,t);a(r,0,o*.21+.04,-t/2,.99*e,o*.42,.03);for(let l=0;l<=o;l++)if(a(r,0,.07+l*.42,0,e,.06,t),l<o)for(let f=0;f<7;f++){let u=.22+.04*((f+l)%4);a([Ri,"#a04532","#d7933f","#568377","#386159"][(f+l)%5],(l%2?-1:1)*(e/2-.14-f*.096),.1+l*.42+u/2,.03,.09,u,.23)}}return s}var Jd=yn.map((i,e)=>h0(e)),ui=new Mi(-1,1,1,-1,.01,50);stage.append(gr);var lt=new URLSearchParams(location.search).get("apt")==="48A",Dt=lt?9.2456:5.4,Ot=lt?5.1308:3.7,vn=lt?3.8:2.95,fu=lt?-.54:.79,vr=c0(7),Qo=Li(vr),gn=Li(Qo,0,0,-Ot/2),ys=Li(Qo,(lt?1:-1)*Dt/2);ys.rotation.y=(lt?-1:1)*Math.PI/2;Pt(Qo,"#996445",0,-.16,0,Dt+.32,.27,Ot+.32,.035);var iu=Math.ceil((Ot+.32)/.22),qd=(Ot+.32)/iu;for(let i=0;i<iu;i++)for(let e=-1;e<6;e++){let t=-Dt/2-.16+e*2.1+i*1.17%2.1,n=Math.max(t,-Dt/2-.16),r=Math.min(t+2.1,Dt/2+.16);r-n>.01&&Pt(Qo,["#bc976f","#c7a582","#c6a07b","#b99976","#c5a27d"][(i*3+e+1)%5],(n+r)/2,-.03,(i-(iu-1)/2)*qd,r-n-.006,.06,qd-.004,.004)}var uu="#fff6e3",Ms="#ebdfcc",Zd="#334542",Kd=[];function vs(i,e,t,n){Pt(i,Ms,e,vn/2,(n-.16)/2,t,vn,n+.16),Kd.push(i===gn?[e,-Ot/2+n/2,t,n]:[(lt?1:-1)*(Dt-n)/2,-e*(lt?-1:1),n,t])}function eu(i,e,t,n,r,s,a,o){let l=new $r().load(r,()=>gu());l.colorSpace=zt,l.anisotropy=Math.min(8,Di.capabilities.getMaxAnisotropy()),lt&&i===gn?(l.repeat.set(.68,.34),l.offset.set(0,.51)):lt?(l.repeat.x=.7,l.offset.x=.15):(l.repeat.x=.93,l.offset.x=.03);let f=t+n/2,u=new Tt(new Zn(e,n),new ni({map:l,color:16777215}));u.position.set(0,f,-.125),i.add(u);for(let[h,g]of[[t/2,t],[(vn+n+t)/2,vn-n-t]])Pt(i,Ms,0,h,-.08,e+.32,g,.16);for(let[h,g]of s){Pt(i,uu,h,t,.005,g,.075,.34);for(let y=0;y<=a;y++)Pt(i,Zd,h+g*(y/a-.5),f,-.046,.055,n,.105);for(let y of[t,t+n,...lt?[]:[t+.58]])Pt(i,Zd,h,y,-.05,g,.05,.095)}let d=new Zn(e,n),c=o?new gs(d,{textureWidth:512,textureHeight:512,multisample:0,color:11192526}):new Tt(d,new ni({color:14088191,opacity:.09}));o&&(c.material.fragmentShader=c.material.fragmentShader.replace("color ), 1.0","color ), 0.16")),c.material.transparent=!0,c.material.depthWrite=!1,c.position.set(0,f,-.015),i.add(c)}if(lt){eu(gn,Dt,.42,3.05,"midtown.jpg",[[-2.5,3.3],[2.5,3.3]],1,!0),eu(ys,Ot,.42,3.05,"avenue.jpg",[[0,3.24]],1,!1),vs(gn,0,1.7,.4);for(let i of[-1,1])vs(gn,i*(Dt/2-.2364),.4728,.42),vs(ys,i*(Ot/2-.4727),.9454,.41)}else{eu(ys,Ot,.12,2.64,"bridges.jpg",[[0,Ot]],3,!0),Pt(gn,Ms,0,vn/2,-.08,Dt+.32,vn,.16),Pt(gn,uu,0,.085,.022,Dt,.17,.05),vs(gn,-Dt/2+.38,.76,.55),vs(gn,Dt/2-.46,.92,.66);for(let i=0;i<3;i++){let e=Li(gn,(i-1)*.97,1.68,.045);Pt(e,Xo,0,0,0,.81,1.07,.07),Pt(e,Ri,0,0,.04,.75,1.01,.04),Pt(e,["#b08b67","#787961","#c69c76"][i],0,.08,.066,.58,.58,.01,"ball");for(let t=0;t<3;t++)Pt(e,["#784625","#385e59","#39342c"][i],0,-.09-t*.11,.08,.57,.054,.01)}}var Ss=Li(vr);for(let i of[Pt(Ss,uu,0,vn+.08,0,Dt+.4,.16,Ot+.4),Pt(Ss,Ms,(lt?-1:1)*(Dt/2+.08),vn/2,0,.16,vn,Ot+.32),Pt(Ss,Ms,0,vn/2,Ot/2+.08,Dt+.32,vn,.16)])i.castShadow=!1;Ss.visible=!1;var Zo=document.createElement("canvas");Zo.width=Zo.height=128;var cu=Zo.getContext("2d"),du=cu.createRadialGradient(64,64,0,64,64,64);du.addColorStop(0,"#36241288");du.addColorStop(1,"#36241200");cu.fillStyle=du;cu.fillRect(0,0,128,128);var hu=new Tt(new Zn(Dt*1.9,Ot*2),new ni({map:new ir(Zo),transparent:!0,depthWrite:!1}));hu.rotation.x=-Math.PI/2;hu.position.y=-.33;vr.add(hu);var Yt=[{i:0,x:0,z:lt?-1.58:-1.23,r:0},{i:4,x:0,z:lt?0:.26,r:0},{i:5,x:lt?3.58:-2.13,z:lt?-1.42:-.78,r:0}],At=null,Jo=[],Ko=[],bs=0,_s=!1,xr=fu,Jn=1,xn=null,Yo=Li(vr),jd=i=>yn[i.i][1],pu=()=>3e3-Yt.reduce((i,e)=>i+jd(e),0),ru=i=>yn[i.i][5]==="rug",su=i=>[yn[i.i][2+i.r%2],yn[i.i][3-i.r%2]],mu=i=>"$"+i.toLocaleString("en-US");function Au(i){let[e,t]=su(i);return Math.abs(i.x)+e/2<=Dt/2+.001&&Math.abs(i.z)+t/2<=Ot/2+.001&&Kd.every(([n,r,s,a])=>Math.abs(n-i.x)>=(e+s)/2||Math.abs(r-i.z)>=(t+a)/2)&&Yt.every(n=>{if(i===n||ru(i)!==ru(n))return!0;let[r,s]=su(n);return Math.abs(i.x-n.x)>=(e+r)/2-.001||Math.abs(i.z-n.z)>=(t+s)/2-.001})}var Pi=new Ht(68,1,.05,80),ln=!1,tu;apt.value=lt?"48A":"22C";apt.onchange=()=>{if(bs&&!window.confirm("Start a fresh challenge in this apartment?")){apt.value=lt?"48A":"22C";return}location.search="?apt="+apt.value};source.href="https://streeteasy.com/building/"+(lt?"432-park-avenue-new_york":"one-manhattan-square");plan.href="https://photos.zillowstatic.com/fp/"+(lt?"57e204835ef0062f06ffa4bbfcaf3e8b":"a9b5c83851ec86ad5919f0a2aa17de18")+"-full.webp";look.onclick=()=>{ln=!ln,details.hidden=!0,At=null,Jn=1,xr=fu,Fn(),Ii()};function gu(){tu||(tu=requestAnimationFrame(()=>{tu=null,Di.render(vr,ln?Pi:ui)}))}function Ii(){let i=stage.clientWidth,e=stage.clientHeight,t=i/e,n=Math.max(lt?6.65:4.95,(lt?5.8:3.86)/t,(lt?5.04:3.34)*e/Math.max(e-128,90))/Jn;Ss.visible=ln,Pi.aspect=t,Pi.zoom=Jn,Pi.fov=t<1?88:65,Pi.position.set(lt?-2.1:1.75,1.48,Ot/2-.18),Pi.lookAt(lt?2:-1.78,1.3,lt?-Ot/2:-.22),Pi.updateProjectionMatrix(),look.textContent=ln?"Exit view":"Inside",left.disabled=right.disabled=ln,Object.assign(ui,{left:-n*t,right:n*t,top:n,bottom:-n}),ui.position.set(10*Math.sin(xr),8.7,10*Math.cos(xr)),ui.lookAt(0,lt?1.12:.92,0),ui.updateProjectionMatrix(),ys.visible=ln||(lt?-1:1)*ui.position.x>-.2,gn.visible=ln||ui.position.z>-.2,percent.textContent=Math.round(Jn*100)+"%",gu()}Di.setPixelRatio(Math.min(devicePixelRatio,2));new ResizeObserver(()=>{Di.setSize(stage.clientWidth,stage.clientHeight),Ii()}).observe(stage);left.onclick=()=>{xr-=Math.PI/4,Ii()};right.onclick=()=>{xr+=Math.PI/4,Ii()};document.getElementById("home").onclick=()=>{ln&&look.click(),xr=fu,Jn=1,Ii()};minus.onclick=()=>{Jn=Math.max(.7,Jn-.1),Ii()};plus.onclick=()=>{Jn=Math.min(1.7,Jn+.1),Ii()};var au="All",Yd=["Ivory boucl\xE9","Cognac velvet","Travertine & walnut","Antique brass","Handwoven sand","Charcoal stoneware","Smoked walnut","Natural linen","Olive velvet","Burl wood","Sage wool","Warm oak","Opal glass","Slate linen","Ivory boucl\xE9","Chestnut oak","Walnut & brass","Travertine"];function $d(){grid.replaceChildren();for(let i of[0,1,2,3,16,14,15,4,5,6,7,8,9,10,11,12,13,17]){let e=yn[i];if(au!=="All"&&au!==e[4]||!(e[0]+" "+Yd[i]).toLowerCase().includes(query.value.toLowerCase().trim()))continue;let t=document.createElement("button");t.title=e[2]+" \xD7 "+e[3]+" m \u2022 Click to place",t.innerHTML='<img draggable=false style="background:#f4f1eb" src="'+Gd[i]+'"><span>'+e[0]+"<i>"+Yd[i]+"</i><b>"+mu(e[1])+"</b></span>",t.onclick=()=>p0(i),grid.append(t)}grid.children.length||(grid.textContent="No matches"),grid.scrollTop=0}for(let i of["All","Seating","Tables","Storage","Decor"]){let e=document.createElement("button");e.textContent=i,tabs.append(e),e.onclick=()=>{au=i;for(let t of tabs.children)t.className=t===e?"on":"";$d()}}tabs.firstChild.click();query.oninput=$d;toggle.onclick=()=>details.hidden=!details.hidden;var qo=new ss(Jd[0],13520933);vr.add(qo);function ou(){let i=e=>Yt.some(t=>yn[t.i][5]===e);return[["Seats for four",Yt.reduce((e,t)=>e+(yn[t.i][8]||0),0)>=4],["A coffee table",Yt.some(e=>[2,15,17].includes(e.i))],["A reading lamp",i("lamp")],["Storage for books",i("books")],["A soft rug",i("rug")]]}function Fn(){Yo.clear(),qo.visible=!1;for(let i of Yt){let e=Jd[i.i].clone();e.position.set(i.x,ru(i)?0:.035,i.z),e.rotation.y=i.r*Math.PI/2,e.userData.item=i,Yo.add(e),i===At&&(qo.setFromObject(e),qo.visible=!0)}cash.textContent=mu(pu()),undo.disabled=!Jo.length,redo.disabled=!Ko.length,count.textContent=ou().filter(i=>i[1]).length+"/5",goals.innerHTML=ou().map(([i,e])=>(e?"\u2713 ":"\u25CB ")+i).join("<br>")+"<br>Living / dining \xB7 "+(lt?"30\u20324\u2033 \xD7 16\u203210\u2033":"17\u20329\u2033 \xD7 12\u20320\u2033")+"<br>$3,000 total \xB7 Sell for full credit",edit.hidden=!At,hint.hidden=!!At,hint.textContent=ln?"NYC photography \xB7 Illustrative view":bs?"Drag furniture to move it":"First edit starts the clock",At&&(info.textContent=yn[At.i][0]+" \xB7 "+su(At).join(" \xD7 ")+" m"),gu()}function Qd(i){At=null,Fn(),hint.textContent=i}function jo(i=structuredClone(Yt)){Jo.push(i),Ko=[],bs||=Date.now()+3e5,details.hidden=!0}function p0(i){if(ln&&look.click(),jd({i})>pu())return Qd("Over budget \xB7 sell an item first");let e={i,x:0,z:0,r:0};for(let t=0;t<2;t++)for(let n=0;n<=Math.ceil(Dt*5);n++)for(let r=-n;r<=n;r++)for(let s=-n;s<=n;s++)if(Math.max(Math.abs(r),Math.abs(s))===n&&(Object.assign(e,{x:r/10,z:s/10,r:t}),Au(e))){jo(),Yt.push(e),At=e,Fn();return}Qd("No space \xB7 move an item first")}function eh(i,e){i.length&&(e.push(Yt),Yt=i.pop(),At=null,Fn())}undo.onclick=()=>eh(Jo,Ko);redo.onclick=()=>eh(Ko,Jo);turn.onclick=()=>{if(!At)return;let i=structuredClone(Yt),e=At.r;if(At.r=(e+1)%4,!Au(At)){At.r=e,info.textContent="Move for clearance";return}jo(i),Fn()};removeItem.onclick=()=>{jo(),Yt=Yt.filter(i=>i!==At),At=null,Fn()};closeEdit.onclick=()=>{At=null,Fn()};var lu=new rs,m0=new Vt(new L(0,1,0),0);function th(i){let e=gr.getBoundingClientRect();return lu.setFromCamera({x:2*(i.clientX-e.left)/e.width-1,y:1-2*(i.clientY-e.top)/e.height},ui),lu.ray.intersectPlane(m0,new L)}gr.onpointerdown=i=>{if(ln||xn||_s)return;let e=th(i),t=lu.intersectObjects(Yo.children,!0)[0]?.object;for(;t&&t.parent!==Yo;)t=t.parent;At=t?.userData.item,details.hidden=!0,At&&(gr.setPointerCapture(i.pointerId),xn={id:i.pointerId,x:e.x-At.x,z:e.z-At.z,before:structuredClone(Yt)}),Fn()};gr.onpointermove=i=>{if(!At||!xn||i.pointerId!==xn.id)return;let e=th(i),t=At,{x:n,z:r}=t;if(t.x=Math.round((e.x-xn.x)*20)/20,t.z=Math.round((e.z-xn.z)*20)/20,!Au(t)){Object.assign(t,{x:n,z:r});return}(n!==t.x||r!==t.z)&&(xn.before&&(jo(xn.before),xn.before=null),Fn())};gr.onlostpointercapture=()=>xn=null;var nh=document.getElementById("confirm");function xu(i){xn=null,_s=i,titleText.textContent=i?"Design score \xB7 "+ou().filter(e=>e[1]).length*20+"/100":"Submit to Maya?",report.innerHTML=goals.innerHTML+"<br>"+mu(pu())+" left of $3,000",nh.textContent=i?"Play again":"Submit design",back.hidden=i,modal.open||modal.showModal()}submit.onclick=()=>xu(!1);back.onclick=()=>modal.close();nh.onclick=()=>_s?location.reload():xu(!0);modal.oncancel=i=>{_s&&i.preventDefault()};setInterval(()=>{if(!bs||_s)return;let i=Math.max(0,Math.ceil((bs-Date.now())/1e3));time.textContent="0"+Math.floor(i/60)+":"+String(i%60).padStart(2,"0"),i||xu(!0)},200);Fn();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

lucide/dist/esm/defaultAttributes.mjs:
lucide/dist/esm/createElement.mjs:
lucide/dist/esm/shared/src/utils/mergeClasses.mjs:
lucide/dist/esm/shared/src/utils/hasA11yProp.mjs:
lucide/dist/esm/shared/src/utils/toCamelCase.mjs:
lucide/dist/esm/shared/src/utils/toPascalCase.mjs:
lucide/dist/esm/replaceElement.mjs:
lucide/dist/esm/icons/armchair.mjs:
lucide/dist/esm/icons/arrow-right.mjs:
lucide/dist/esm/icons/box.mjs:
lucide/dist/esm/icons/chevron-down.mjs:
lucide/dist/esm/icons/clipboard-list.mjs:
lucide/dist/esm/icons/minus.mjs:
lucide/dist/esm/icons/plus.mjs:
lucide/dist/esm/icons/redo-2.mjs:
lucide/dist/esm/icons/rotate-ccw.mjs:
lucide/dist/esm/icons/rotate-cw.mjs:
lucide/dist/esm/icons/search.mjs:
lucide/dist/esm/icons/shopping-bag.mjs:
lucide/dist/esm/icons/timer.mjs:
lucide/dist/esm/icons/trash.mjs:
lucide/dist/esm/icons/undo-2.mjs:
lucide/dist/esm/icons/wallet.mjs:
lucide/dist/esm/icons/x.mjs:
lucide/dist/esm/lucide.mjs:
  (**
   * @license lucide v1.94.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
