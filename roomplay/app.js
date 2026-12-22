(()=>{var au=0,Xo=1,ou=2;var di=1,lu=2,Gi=3,Kn=0,It=1,bn=2,hi=0,Wi=1,qo=2,Yo=3,Zo=4,fu=5;var pi=100,uu=101,cu=102,du=103,hu=104,pu=200,mu=201,Au=202,xu=203,Jo=204,Qo=205,gu=206,vu=207,_u=208,yu=209,Su=210,Mu=211,bu=212,wu=213,Tu=214,Ss=0,Ms=1,bs=2,Bi=3,ws=4,Ts=5,Es=6,Cs=7,Ko=0,Eu=1,Cu=2,wn=0,jo=1,$o=2,el=3,tl=4,nl=5,il=6,rl=7;var sl=300,kn=301,jn=302,Cr=303,Rr=304,Rs=1e3,An=1001,Ps=1002,at=1003,ia=1004;var al=1005;var Ct=1006,Ru=1007;var mi=1008;var Lt=1009,ol=1010,ll=1011,Xi=1012,ra=1013,ln=1014,Kt=1015,fn=1016,sa=1017,aa=1018,Ai=1020,fl=35902,ul=35899,cl=1021,dl=1022,un=1023,vn=1026,Tn=1027,hl=1028,oa=1029,$n=1030,la=1031;var fa=1033,Pr=33776,Ir=33777,Lr=33778,Dr=33779,ua=35840,ca=35841,da=35842,ha=35843,pa=36196,ma=37492,Aa=37496,xa=37488,ga=37489,Br=37490,va=37491,_a=37808,ya=37809,Sa=37810,Ma=37811,ba=37812,wa=37813,Ta=37814,Ea=37815,Ca=37816,Ra=37817,Pa=37818,Ia=37819,La=37820,Da=37821,Ba=36492,Fa=36494,Na=36495,Ua=36283,Oa=36284,Fr=36285,ka=36286;var rr=2300,Is=2301,_s=2302,Uo=2303,Oo=2400,ko=2401,zo=2402;var Pu=3200;var za=0,Iu=1,zn="",Ut="srgb",sr="srgb-linear",ar="linear",Ze="srgb";var ys=7680;var Lu=519,Du=512,Bu=513,Fu=514,pl=515,Nu=516,Uu=517,ml=518,Al=519,Ou=35044;var xl="300 es",Zt=2e3,Fi=2001;function qc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Yc={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Yc.Float16Array=Float16Array);function Zc(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ku(){let i=or("canvas");return i.style.display="block",i}var Cf={},Ni=null;function gl(...i){let e="THREE."+i.shift();Ni?Ni("log",e,...i):console.log(e,...i)}function zu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ee(...i){i=zu(i);let e="THREE."+i.shift();if(Ni)Ni("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Te(...i){i=zu(i);let e="THREE."+i.shift();if(Ni)Ni("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function xn(...i){let e=i.join(" ");e in Cf||(Cf[e]=!0,Ee(...i))}function Vu(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Hu={[Ss]:Ss,[bs]:Es,[ws]:ws,[Bi]:Ts,[Ms]:Ms,[Es]:bs,[Cs]:Cs,[Ts]:Bi},_n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var co=Math.PI/180,Ls=180/Math.PI;function Nr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bt[i&255]+bt[i>>8&255]+bt[i>>16&255]+bt[i>>24&255]+"-"+bt[e&255]+bt[e>>8&255]+"-"+bt[e>>16&15|64]+bt[e>>24&255]+"-"+bt[t&63|128]+bt[t>>8&255]+"-"+bt[t>>16&255]+bt[t>>24&255]+bt[n&255]+bt[n>>8&255]+bt[n>>16&255]+bt[n>>24&255]).toLowerCase()}function Xe(i,e,t){return Math.max(e,Math.min(t,i))}function Jc(i,e){return(i%e+e)%e}function ho(i,e,t){return(1-t)*i+t*e}function Va(i){return Math.pow(2,Math.floor(Math.log2(i)))}function vl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qc(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=vl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Kc(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=vl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Oe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],f=n[r+1],u=n[r+2],m=n[r+3],c=s[a+0],A=s[a+1],x=s[a+2],_=s[a+3];if(m!==_||l!==c||f!==A||u!==x){let p=l*c+f*A+u*x+m*_;p<0&&(c=-c,A=-A,x=-x,_=-_,p=-p);let h=1-o;if(p<.9995){let S=Math.acos(p),R=Math.sin(S);h=Math.sin(h*S)/R,o=Math.sin(o*S)/R,l=l*h+c*o,f=f*h+A*o,u=u*h+x*o,m=m*h+_*o}else{l=l*h+c*o,f=f*h+A*o,u=u*h+x*o,m=m*h+_*o;let S=1/Math.sqrt(l*l+f*f+u*u+m*m);l*=S,f*=S,u*=S,m*=S}}e[t]=l,e[t+1]=f,e[t+2]=u,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],f=n[r+2],u=n[r+3],m=s[a],c=s[a+1],A=s[a+2],x=s[a+3];return e[t]=o*x+u*m+l*A-f*c,e[t+1]=l*x+u*c+f*m-o*A,e[t+2]=f*x+u*A+o*c-l*m,e[t+3]=u*x-o*m-l*c-f*A,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,f=o(n/2),u=o(r/2),m=o(s/2),c=l(n/2),A=l(r/2),x=l(s/2);switch(a){case"XYZ":this._x=c*u*m+f*A*x,this._y=f*A*m-c*u*x,this._z=f*u*x+c*A*m,this._w=f*u*m-c*A*x;break;case"YXZ":this._x=c*u*m+f*A*x,this._y=f*A*m-c*u*x,this._z=f*u*x-c*A*m,this._w=f*u*m+c*A*x;break;case"ZXY":this._x=c*u*m-f*A*x,this._y=f*A*m+c*u*x,this._z=f*u*x+c*A*m,this._w=f*u*m-c*A*x;break;case"ZYX":this._x=c*u*m-f*A*x,this._y=f*A*m+c*u*x,this._z=f*u*x-c*A*m,this._w=f*u*m+c*A*x;break;case"YZX":this._x=c*u*m+f*A*x,this._y=f*A*m+c*u*x,this._z=f*u*x-c*A*m,this._w=f*u*m-c*A*x;break;case"XZY":this._x=c*u*m-f*A*x,this._y=f*A*m-c*u*x,this._z=f*u*x+c*A*m,this._w=f*u*m+c*A*x;break;default:Ee("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],f=t[2],u=t[6],m=t[10],c=n+o+m;if(c>0){let A=.5/Math.sqrt(c+1);this._w=.25/A,this._x=(u-l)*A,this._y=(s-f)*A,this._z=(a-r)*A}else if(n>o&&n>m){let A=2*Math.sqrt(1+n-o-m);this._w=(u-l)/A,this._x=.25*A,this._y=(r+a)/A,this._z=(s+f)/A}else if(o>m){let A=2*Math.sqrt(1+o-n-m);this._w=(s-f)/A,this._x=(r+a)/A,this._y=.25*A,this._z=(l+u)/A}else{let A=2*Math.sqrt(1+m-n-o);this._w=(a-r)/A,this._x=(s+f)/A,this._y=(l+u)/A,this._z=.25*A}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,f=t._z,u=t._w;return this._x=n*u+a*o+r*f-s*l,this._y=r*u+a*l+s*o-n*f,this._z=s*u+a*f+n*l-r*o,this._w=a*u-n*o-r*l-s*f,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let f=Math.acos(o),u=Math.sin(f);l=Math.sin(l*f)/u,t=Math.sin(t*f)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,f=2*(a*r-o*n),u=2*(o*t-s*r),m=2*(s*n-a*t);return this.x=t+l*f+a*m-o*u,this.y=n+l*u+o*f-s*m,this.z=r+l*m+s*u-a*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return po.copy(this).projectOnVector(e),this.sub(po)}reflect(e){return this.sub(po.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},po=new F,Rf=new yn,Le=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,a,o,l,f){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,f)}set(e,t,n,r,s,a,o,l,f){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],f=n[1],u=n[4],m=n[7],c=n[2],A=n[5],x=n[8],_=r[0],p=r[3],h=r[6],S=r[1],R=r[4],w=r[7],T=r[2],M=r[5],d=r[8];return s[0]=a*_+o*S+l*T,s[3]=a*p+o*R+l*M,s[6]=a*h+o*w+l*d,s[1]=f*_+u*S+m*T,s[4]=f*p+u*R+m*M,s[7]=f*h+u*w+m*d,s[2]=c*_+A*S+x*T,s[5]=c*p+A*R+x*M,s[8]=c*h+A*w+x*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],f=e[7],u=e[8];return t*a*u-t*o*f-n*s*u+n*o*l+r*s*f-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],f=e[7],u=e[8],m=u*a-o*f,c=o*l-u*s,A=f*s-a*l,x=t*m+n*c+r*A;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=m*_,e[1]=(r*f-u*n)*_,e[2]=(o*n-r*a)*_,e[3]=c*_,e[4]=(u*t-r*l)*_,e[5]=(r*s-o*t)*_,e[6]=A*_,e[7]=(n*l-f*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),f=Math.sin(s);return this.set(n*l,n*f,-n*(l*a+f*o)+a+e,-r*f,r*l,-r*(-f*a+l*o)+o+t,0,0,1),this}scale(e,t){return xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mo.makeScale(e,t)),this}rotate(e){return xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mo.makeRotation(-e)),this}translate(e,t){return xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mo=new Le,Pf=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),If=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jc(){let i={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ze&&(r.r=Bn(r.r),r.g=Bn(r.g),r.b=Bn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ze&&(r.r=Di(r.r),r.g=Di(r.g),r.b=Di(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===zn?ar:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sr]:{primaries:e,whitePoint:n,transfer:ar,toXYZ:Pf,fromXYZ:If,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:Ze,toXYZ:Pf,fromXYZ:If,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}var We=jc();function Bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Di(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _i,Ds=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_i===void 0&&(_i=or("canvas")),_i.width=e.width,_i.height=e.height;let r=_i.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=_i}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=or("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Bn(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bn(t[n]/255)*255):t[n]=Bn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$c=0,Ui=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$c++}),this.uuid=Nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ao(r[a].image)):s.push(Ao(r[a]))}else s=Ao(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ao(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ds.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ee("Texture: Unable to serialize Texture."),{})}var ed=0,xo=new F,Rt=class i extends _n{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=An,r=An,s=Ct,a=mi,o=un,l=Lt,f=i.DEFAULT_ANISOTROPY,u=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Nr(),this.name="",this.source=new Ui(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=f,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xo).x}get height(){return this.source.getSize(xo).y}get depth(){return this.source.getSize(xo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ee(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ee(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rs:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case Ps:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rs:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case Ps:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=sl;Rt.DEFAULT_ANISOTROPY=1;var $e=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Xe(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,f=l[0],u=l[4],m=l[8],c=l[1],A=l[5],x=l[9],_=l[2],p=l[6],h=l[10];if(Math.abs(u-c)<.01&&Math.abs(m-_)<.01&&Math.abs(x-p)<.01){if(Math.abs(u+c)<.1&&Math.abs(m+_)<.1&&Math.abs(x+p)<.1&&Math.abs(f+A+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(f+1)/2,w=(A+1)/2,T=(h+1)/2,M=(u+c)/4,d=(m+_)/4,y=(x+p)/4;return R>w&&R>T?R<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(R),r=M/n,s=d/n):w>T?w<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),n=M/r,s=y/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=d/s,r=y/s),this.set(n,r,s,t),this}let S=Math.sqrt((p-x)*(p-x)+(m-_)*(m-_)+(c-u)*(c-u));return Math.abs(S)<.001&&(S=1),this.x=(p-x)/S,this.y=(m-_)/S,this.z=(c-u)/S,this.w=Math.acos((f+A+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bs=class extends _n{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $e(0,0,e,t),this.scissorTest=!1,this.viewport=new $e(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Rt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ui(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zt=class extends Bs{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},lr=class extends Rt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=at,this.minFilter=at,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fs=class extends Rt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=at,this.minFilter=at,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var je=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,a,o,l,f,u,m,c,A,x,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,f,u,m,c,A,x,_,p)}set(e,t,n,r,s,a,o,l,f,u,m,c,A,x,_,p){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=r,h[1]=s,h[5]=a,h[9]=o,h[13]=l,h[2]=f,h[6]=u,h[10]=m,h[14]=c,h[3]=A,h[7]=x,h[11]=_,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/yi.setFromMatrixColumn(e,0).length(),s=1/yi.setFromMatrixColumn(e,1).length(),a=1/yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),f=Math.sin(r),u=Math.cos(s),m=Math.sin(s);if(e.order==="XYZ"){let c=a*u,A=a*m,x=o*u,_=o*m;t[0]=l*u,t[4]=-l*m,t[8]=f,t[1]=A+x*f,t[5]=c-_*f,t[9]=-o*l,t[2]=_-c*f,t[6]=x+A*f,t[10]=a*l}else if(e.order==="YXZ"){let c=l*u,A=l*m,x=f*u,_=f*m;t[0]=c+_*o,t[4]=x*o-A,t[8]=a*f,t[1]=a*m,t[5]=a*u,t[9]=-o,t[2]=A*o-x,t[6]=_+c*o,t[10]=a*l}else if(e.order==="ZXY"){let c=l*u,A=l*m,x=f*u,_=f*m;t[0]=c-_*o,t[4]=-a*m,t[8]=x+A*o,t[1]=A+x*o,t[5]=a*u,t[9]=_-c*o,t[2]=-a*f,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let c=a*u,A=a*m,x=o*u,_=o*m;t[0]=l*u,t[4]=x*f-A,t[8]=c*f+_,t[1]=l*m,t[5]=_*f+c,t[9]=A*f-x,t[2]=-f,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let c=a*l,A=a*f,x=o*l,_=o*f;t[0]=l*u,t[4]=_-c*m,t[8]=x*m+A,t[1]=m,t[5]=a*u,t[9]=-o*u,t[2]=-f*u,t[6]=A*m+x,t[10]=c-_*m}else if(e.order==="XZY"){let c=a*l,A=a*f,x=o*l,_=o*f;t[0]=l*u,t[4]=-m,t[8]=f*u,t[1]=c*m+_,t[5]=a*u,t[9]=A*m-x,t[2]=x*m-A,t[6]=o*u,t[10]=_*m+c}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(td,e,nd)}lookAt(e,t,n){let r=this.elements;return Ft.subVectors(e,t),Ft.lengthSq()===0&&(Ft.z=1),Ft.normalize(),Gn.crossVectors(n,Ft),Gn.lengthSq()===0&&(Math.abs(n.z)===1?Ft.x+=1e-4:Ft.z+=1e-4,Ft.normalize(),Gn.crossVectors(n,Ft)),Gn.normalize(),qr.crossVectors(Ft,Gn),r[0]=Gn.x,r[4]=qr.x,r[8]=Ft.x,r[1]=Gn.y,r[5]=qr.y,r[9]=Ft.y,r[2]=Gn.z,r[6]=qr.z,r[10]=Ft.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],f=n[12],u=n[1],m=n[5],c=n[9],A=n[13],x=n[2],_=n[6],p=n[10],h=n[14],S=n[3],R=n[7],w=n[11],T=n[15],M=r[0],d=r[4],y=r[8],D=r[12],C=r[1],B=r[5],O=r[9],I=r[13],k=r[2],G=r[6],J=r[10],H=r[14],K=r[3],W=r[7],j=r[11],Ae=r[15];return s[0]=a*M+o*C+l*k+f*K,s[4]=a*d+o*B+l*G+f*W,s[8]=a*y+o*O+l*J+f*j,s[12]=a*D+o*I+l*H+f*Ae,s[1]=u*M+m*C+c*k+A*K,s[5]=u*d+m*B+c*G+A*W,s[9]=u*y+m*O+c*J+A*j,s[13]=u*D+m*I+c*H+A*Ae,s[2]=x*M+_*C+p*k+h*K,s[6]=x*d+_*B+p*G+h*W,s[10]=x*y+_*O+p*J+h*j,s[14]=x*D+_*I+p*H+h*Ae,s[3]=S*M+R*C+w*k+T*K,s[7]=S*d+R*B+w*G+T*W,s[11]=S*y+R*O+w*J+T*j,s[15]=S*D+R*I+w*H+T*Ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],f=e[13],u=e[2],m=e[6],c=e[10],A=e[14],x=e[3],_=e[7],p=e[11],h=e[15],S=l*A-f*c,R=o*A-f*m,w=o*c-l*m,T=a*A-f*u,M=a*c-l*u,d=a*m-o*u;return t*(_*S-p*R+h*w)-n*(x*S-p*T+h*M)+r*(x*R-_*T+h*d)-s*(x*w-_*M+p*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],f=e[6],u=e[10];return t*(a*u-o*f)-n*(s*u-o*l)+r*(s*f-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],f=e[7],u=e[8],m=e[9],c=e[10],A=e[11],x=e[12],_=e[13],p=e[14],h=e[15],S=t*o-n*a,R=t*l-r*a,w=t*f-s*a,T=n*l-r*o,M=n*f-s*o,d=r*f-s*l,y=u*_-m*x,D=u*p-c*x,C=u*h-A*x,B=m*p-c*_,O=m*h-A*_,I=c*h-A*p,k=S*I-R*O+w*B+T*C-M*D+d*y;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/k;return e[0]=(o*I-l*O+f*B)*G,e[1]=(r*O-n*I-s*B)*G,e[2]=(_*d-p*M+h*T)*G,e[3]=(c*M-m*d-A*T)*G,e[4]=(l*C-a*I-f*D)*G,e[5]=(t*I-r*C+s*D)*G,e[6]=(p*w-x*d-h*R)*G,e[7]=(u*d-c*w+A*R)*G,e[8]=(a*O-o*C+f*y)*G,e[9]=(n*C-t*O-s*y)*G,e[10]=(x*M-_*w+h*S)*G,e[11]=(m*w-u*M-A*S)*G,e[12]=(o*D-a*B-l*y)*G,e[13]=(t*B-n*D+r*y)*G,e[14]=(_*R-x*T-p*S)*G,e[15]=(u*T-m*R+c*S)*G,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,f=s*a,u=s*o;return this.set(f*a+n,f*o-r*l,f*l+r*o,0,f*o+r*l,u*o+n,u*l-r*a,0,f*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,f=s+s,u=a+a,m=o+o,c=s*f,A=s*u,x=s*m,_=a*u,p=a*m,h=o*m,S=l*f,R=l*u,w=l*m,T=n.x,M=n.y,d=n.z;return r[0]=(1-(_+h))*T,r[1]=(A+w)*T,r[2]=(x-R)*T,r[3]=0,r[4]=(A-w)*M,r[5]=(1-(c+h))*M,r[6]=(p+S)*M,r[7]=0,r[8]=(x+R)*d,r[9]=(p-S)*d,r[10]=(1-(c+_))*d,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=yi.set(r[0],r[1],r[2]).length(),o=yi.set(r[4],r[5],r[6]).length(),l=yi.set(r[8],r[9],r[10]).length();s<0&&(a=-a),rn.copy(this);let f=1/a,u=1/o,m=1/l;return rn.elements[0]*=f,rn.elements[1]*=f,rn.elements[2]*=f,rn.elements[4]*=u,rn.elements[5]*=u,rn.elements[6]*=u,rn.elements[8]*=m,rn.elements[9]*=m,rn.elements[10]*=m,t.setFromRotationMatrix(rn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=Zt,l=!1){let f=this.elements,u=2*s/(t-e),m=2*s/(n-r),c=(t+e)/(t-e),A=(n+r)/(n-r),x,_;if(l)x=s/(a-s),_=a*s/(a-s);else if(o===Zt)x=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===Fi)x=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return f[0]=u,f[4]=0,f[8]=c,f[12]=0,f[1]=0,f[5]=m,f[9]=A,f[13]=0,f[2]=0,f[6]=0,f[10]=x,f[14]=_,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Zt,l=!1){let f=this.elements,u=2/(t-e),m=2/(n-r),c=-(t+e)/(t-e),A=-(n+r)/(n-r),x,_;if(l)x=1/(a-s),_=a/(a-s);else if(o===Zt)x=-2/(a-s),_=-(a+s)/(a-s);else if(o===Fi)x=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return f[0]=u,f[4]=0,f[8]=0,f[12]=c,f[1]=0,f[5]=m,f[9]=0,f[13]=A,f[2]=0,f[6]=0,f[10]=x,f[14]=_,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},yi=new F,rn=new je,td=new F(0,0,0),nd=new F(1,1,1),Gn=new F,qr=new F,Ft=new F,Lf=new je,Df=new yn,Fn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],f=r[5],u=r[9],m=r[2],c=r[6],A=r[10];switch(t){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,A),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(c,f),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,A),this._z=Math.atan2(l,f)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-m,A),this._z=Math.atan2(-a,f)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Xe(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(c,A),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,f));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,f),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(o,A));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,f),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,A),this._y=0);break;default:Ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Lf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Df.setFromEuler(this),this.setFromQuaternion(Df,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Oi=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},id=0,Bf=new F,Si=new yn,Rn=new je,Yr=new F,$i=new F,rd=new F,sd=new yn,Ff=new F(1,0,0),Nf=new F(0,1,0),Uf=new F(0,0,1),Of={type:"added"},ad={type:"removed"},Mi={type:"childadded",child:null},go={type:"childremoved",child:null},vo=!0,_o=!0,Pt=class i extends _n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=Nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Fn,n=new yn,r=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new je},normalMatrix:{value:new Le}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=vo,this.matrixWorldAutoUpdate=_o,this.matrixWorldNeedsUpdate=!1,this.layers=new Oi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Si.setFromAxisAngle(e,t),this.quaternion.multiply(Si),this}rotateOnWorldAxis(e,t){return Si.setFromAxisAngle(e,t),this.quaternion.premultiply(Si),this}rotateX(e){return this.rotateOnAxis(Ff,e)}rotateY(e){return this.rotateOnAxis(Nf,e)}rotateZ(e){return this.rotateOnAxis(Uf,e)}translateOnAxis(e,t){return Bf.copy(e).applyQuaternion(this.quaternion),this.position.add(Bf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ff,e)}translateY(e){return this.translateOnAxis(Nf,e)}translateZ(e){return this.translateOnAxis(Uf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yr.copy(e):Yr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),$i.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt($i,Yr,this.up):Rn.lookAt(Yr,$i,this.up),this.quaternion.setFromRotationMatrix(Rn),r&&(Rn.extractRotation(r.matrixWorld),Si.setFromRotationMatrix(Rn),this.quaternion.premultiply(Si.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Te("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Of),Mi.child=e,this.dispatchEvent(Mi),Mi.child=null):Te("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ad),go.child=e,this.dispatchEvent(go),go.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Of),Mi.child=e,this.dispatchEvent(Mi),Mi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($i,e,rd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($i,sd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let f=0,u=l.length;f<u;f++){let m=l[f];s(e.shapes,m)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,f=this.material.length;l<f;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),f=a(e.textures),u=a(e.images),m=a(e.shapes),c=a(e.skeletons),A=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),f.length>0&&(n.textures=f),u.length>0&&(n.images=u),m.length>0&&(n.shapes=m),c.length>0&&(n.skeletons=c),A.length>0&&(n.animations=A),x.length>0&&(n.nodes=x)}return n.object=r,n;function a(o){let l=[];for(let f in o){let u=o[f];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_o}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_o=e}};Pt.DEFAULT_UP=new F(0,1,0);var gn=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},od={type:"move"},ki=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){a=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),h=this._getHandJoint(f,_);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}let u=f.joints["index-finger-tip"],m=f.joints["thumb-tip"],c=u.position.distanceTo(m.position),A=.02,x=.005;f.inputState.pinching&&c>A+x?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&c<=A-x&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(od)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),f!==null&&(f.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sn={h:0,s:0,l:0},ri={h:0,s:0,l:0};function yo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,We.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=We.workingColorSpace){return this.r=e,this.g=t,this.b=n,We.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=We.workingColorSpace){if(e=Jc(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=yo(a,s,e+1/3),this.g=yo(a,s,e),this.b=yo(a,s,e-1/3)}return We.colorSpaceToWorking(this,r),this}setStyle(e,t=Ut){function n(s){s!==void 0&&parseFloat(s)<1&&Ee("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ee("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ee("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=Gu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ee("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bn(e.r),this.g=Bn(e.g),this.b=Bn(e.b),this}copyLinearToSRGB(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return We.workingToColorSpace(wt.copy(this),e),Math.round(Xe(wt.r*255,0,255))*65536+Math.round(Xe(wt.g*255,0,255))*256+Math.round(Xe(wt.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.workingToColorSpace(wt.copy(this),t);let n=wt.r,r=wt.g,s=wt.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,f,u=(o+a)/2;if(o===a)l=0,f=0;else{let m=a-o;switch(f=u<=.5?m/(a+o):m/(2-a-o),a){case n:l=(r-s)/m+(r<s?6:0);break;case r:l=(s-n)/m+2;break;case s:l=(n-r)/m+4;break}l/=6}return e.h=l,e.s=f,e.l=u,e}getRGB(e,t=We.workingColorSpace){return We.workingToColorSpace(wt.copy(this),t),e.r=wt.r,e.g=wt.g,e.b=wt.b,e}getStyle(e=Ut){We.workingToColorSpace(wt.copy(this),e);let t=wt.r,n=wt.g,r=wt.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(sn),this.setHSL(sn.h+e,sn.s+t,sn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(sn),e.getHSL(ri),sn.s===0&&(sn.h=ri.h),ri.s===0&&(ri.h=sn.h);let n=ho(sn.h,ri.h,t),r=ho(sn.s,ri.s,t),s=ho(sn.l,ri.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wt=new ze;ze.NAMES=Gu;var fr=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},an=new F,Pn=new F,So=new F,In=new F,bi=new F,wi=new F,kf=new F,Mo=new F,bo=new F,wo=new F,To=new $e,Eo=new $e,Co=new $e,ur=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),an.subVectors(e,t),r.cross(an);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){an.subVectors(r,t),Pn.subVectors(n,t),So.subVectors(e,t);let a=an.dot(an),o=an.dot(Pn),l=an.dot(So),f=Pn.dot(Pn),u=Pn.dot(So),m=a*f-o*o;if(m===0)return s.set(0,0,0),null;let c=1/m,A=(f*l-o*u)*c,x=(a*u-o*l)*c;return s.set(1-A-x,x,A)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,In.x),l.addScaledVector(a,In.y),l.addScaledVector(o,In.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return To.setScalar(0),Eo.setScalar(0),Co.setScalar(0),To.fromBufferAttribute(e,t),Eo.fromBufferAttribute(e,n),Co.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(To,s.x),a.addScaledVector(Eo,s.y),a.addScaledVector(Co,s.z),a}static isFrontFacing(e,t,n,r){return an.subVectors(n,t),Pn.subVectors(e,t),an.cross(Pn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return an.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),an.cross(Pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;bi.subVectors(r,n),wi.subVectors(s,n),Mo.subVectors(e,n);let l=bi.dot(Mo),f=wi.dot(Mo);if(l<=0&&f<=0)return t.copy(n);bo.subVectors(e,r);let u=bi.dot(bo),m=wi.dot(bo);if(u>=0&&m<=u)return t.copy(r);let c=l*m-u*f;if(c<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(bi,a);wo.subVectors(e,s);let A=bi.dot(wo),x=wi.dot(wo);if(x>=0&&A<=x)return t.copy(s);let _=A*f-l*x;if(_<=0&&f>=0&&x<=0)return o=f/(f-x),t.copy(n).addScaledVector(wi,o);let p=u*x-A*m;if(p<=0&&m-u>=0&&A-x>=0)return kf.subVectors(s,r),o=(m-u)/(m-u+(A-x)),t.copy(r).addScaledVector(kf,o);let h=1/(p+_+c);return a=_*h,o=c*h,t.copy(n).addScaledVector(bi,a).addScaledVector(wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(on.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(on.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=on.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,on):on.fromBufferAttribute(s,a),on.applyMatrix4(e.matrixWorld),this.expandByPoint(on);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zr.copy(n.boundingBox)),Zr.applyMatrix4(e.matrixWorld),this.union(Zr)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,on),on.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(er),Jr.subVectors(this.max,er),Ti.subVectors(e.a,er),Ei.subVectors(e.b,er),Ci.subVectors(e.c,er),!Ro(ld,Ti,Ei,Ci,Jr)))return!1;Wn.subVectors(Ei,Ti),Xn.subVectors(Ci,Ei),si.subVectors(Ti,Ci);let t=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-si.z,si.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,si.z,0,-si.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-si.y,si.x,0];return Ro(t,Ti,Ei,Ci,Jr)?(Qr.crossVectors(Wn,Xn),t=[Qr.x,Qr.y,Qr.z],Ro(t,Ti,Ei,Ci,Jr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,on).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(on).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ln),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ln=[new F,new F,new F,new F,new F,new F,new F,new F],on=new F,Zr=new Nn,Ti=new F,Ei=new F,Ci=new F,Wn=new F,Xn=new F,si=new F,er=new F,Jr=new F,Qr=new F,ai=new F,ld=[1,0,0,0,1,0,0,0,1];function Ro(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ai.fromArray(i,s);let o=r.x*Math.abs(ai.x)+r.y*Math.abs(ai.y)+r.z*Math.abs(ai.z),l=e.dot(ai),f=t.dot(ai),u=n.dot(ai);if(Math.max(-Math.max(l,f,u),Math.min(l,f,u))>o)return!1}return!0}var dt=new F,Kr=new Oe,fd=0,Jt=class extends _n{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ou,this.updateRanges=[],this.gpuType=Kt,this.version=0,this._normalizationScale=e!==void 0?vl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Kr.fromBufferAttribute(this,t),Kr.applyMatrix3(e),this.setXY(t,Kr.x,Kr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix3(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix4(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyNormalMatrix(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.transformDirection(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Kc(e,this.array)}};var cr=class extends Jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var dr=class extends Jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ht=class extends Jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ud=new Nn,tr=new F,Po=new F,fi=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ud.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tr.subVectors(e,this.center);let t=tr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(tr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Po.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tr.copy(e.center).add(Po)),this.expandByPoint(tr.copy(e.center).sub(Po))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cd=0,Yt=new je,Io=new Pt,Ri=new F,Nt=new Nn,nr=new Nn,pn=new F,jr=new F,$r=new F,Qt=class i extends _n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qc(e)?dr:cr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Le().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yt.makeRotationFromQuaternion(e),this.applyMatrix4(Yt),this}rotateX(e){return Yt.makeRotationX(e),this.applyMatrix4(Yt),this}rotateY(e){return Yt.makeRotationY(e),this.applyMatrix4(Yt),this}rotateZ(e){return Yt.makeRotationZ(e),this.applyMatrix4(Yt),this}translate(e,t,n){return Yt.makeTranslation(e,t,n),this.applyMatrix4(Yt),this}scale(e,t,n){return Yt.makeScale(e,t,n),this.applyMatrix4(Yt),this}lookAt(e){return Io.lookAt(e),Io.updateMatrix(),this.applyMatrix4(Io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ht(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Nt.setFromBufferAttribute(s),this.morphTargetsRelative?(jr.addVectors(this.boundingBox.min,Nt.min),$r.addVectors(this.boundingBox.max,Nt.max),this.boundingBox.expandByPoint(jr),this.boundingBox.expandByPoint($r)):(this.boundingBox.expandByPoint(Nt.min),this.boundingBox.expandByPoint(Nt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Nt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];nr.setFromBufferAttribute(o),this.morphTargetsRelative?(jr.addVectors(Nt.min,nr.min),$r.addVectors(Nt.max,nr.max),Nt.expandByPoint(jr),Nt.expandByPoint($r)):(Nt.expandByPoint(nr.min),Nt.expandByPoint(nr.max))}Nt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)pn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(pn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let f=0,u=o.count;f<u;f++)pn.fromBufferAttribute(o,f),l&&(Ri.fromBufferAttribute(e,f),pn.add(Ri)),r=Math.max(r,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],f=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new F,l[D]=new F;let u=new F,m=new F,c=new F,A=new Oe,x=new Oe,_=new Oe,p=new F,h=new F;function S(D,C,B){f[D]=f[C]=f[B]=1,u.fromBufferAttribute(n,D),m.fromBufferAttribute(n,C),c.fromBufferAttribute(n,B),A.fromBufferAttribute(s,D),x.fromBufferAttribute(s,C),_.fromBufferAttribute(s,B),m.sub(u),c.sub(u),x.sub(A),_.sub(A);let O=1/(x.x*_.y-_.x*x.y);isFinite(O)&&(p.copy(m).multiplyScalar(_.y).addScaledVector(c,-x.y).multiplyScalar(O),h.copy(c).multiplyScalar(x.x).addScaledVector(m,-_.x).multiplyScalar(O),o[D].add(p),o[C].add(p),o[B].add(p),l[D].add(h),l[C].add(h),l[B].add(h))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let D=0,C=R.length;D<C;++D){let B=R[D],O=B.start,I=B.count;for(let k=O,G=Math.min(e.count,O+I);k<G;k+=3)S(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let w=new F,T=new F,M=new F,d=new F;function y(D){M.fromBufferAttribute(r,D),d.copy(M);let C=o[D];w.copy(C),w.sub(M.multiplyScalar(M.dot(C))).normalize(),w.lengthSq()===0&&(Math.abs(d.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(d,w).normalize()),T.crossVectors(d,C);let O=T.dot(l[D])<0?-1:1;a.setXYZW(D,w.x,w.y,w.z,O)}for(let D=0,C=n.count;D<C;++D)f[D]&&y(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let c=0,A=n.count;c<A;c++)n.setXYZ(c,0,0,0);let r=new F,s=new F,a=new F,o=new F,l=new F,f=new F,u=new F,m=new F;if(e)for(let c=0,A=e.count;c<A;c+=3){let x=e.getX(c+0),_=e.getX(c+1),p=e.getX(c+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),u.subVectors(a,s),m.subVectors(r,s),u.cross(m),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),f.fromBufferAttribute(n,p),o.add(u),l.add(u),f.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,f.x,f.y,f.z)}else for(let c=0,A=t.count;c<A;c+=3)r.fromBufferAttribute(t,c+0),s.fromBufferAttribute(t,c+1),a.fromBufferAttribute(t,c+2),u.subVectors(a,s),m.subVectors(r,s),u.cross(m),n.setXYZ(c+0,u.x,u.y,u.z),n.setXYZ(c+1,u.x,u.y,u.z),n.setXYZ(c+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(o,l){let f=o.array,u=o.itemSize,m=o.normalized,c=new f.constructor(l.length*u),A=0,x=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?A=l[_]*o.data.stride+o.offset:A=l[_]*u;for(let h=0;h<u;h++)c[x++]=f[A++]}return new Jt(c,u,m)}if(this.index===null)return Ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],f=e(l,n);t.setAttribute(o,f)}let s=this.morphAttributes;for(let o in s){let l=[],f=s[o];for(let u=0,m=f.length;u<m;u++){let c=f[u],A=e(c,n);l.push(A)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let f=a[o];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let f in l)l[f]!==void 0&&(e[f]=l[f]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let f=n[l];e.data.attributes[l]=f.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let f=this.morphAttributes[l],u=[];for(let m=0,c=f.length;m<c;m++){let A=f[m];u.push(A.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let f in r){let u=r[f];this.setAttribute(f,u.clone(t))}let s=e.morphAttributes;for(let f in s){let u=[],m=s[f];for(let c=0,A=m.length;c<A;c++)u.push(m[c].clone(t));this.morphAttributes[f]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let f=0,u=a.length;f<u;f++){let m=a[f];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Lo=new F,dd=new F,hd=new Le,Ot=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Lo.subVectors(n,t).cross(dd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Lo),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hd.getNormalMatrix(e),r=this.coplanarPoint(Lo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},pd=0,Un=class extends _n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Nr(),this.name="",this.type="Material",this.blending=Wi,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jo,this.blendDst=Qo,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ee(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ee(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ot().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Oe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Dn=new F,Do=new F,es=new F,ts=new F,zi=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Dn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Dn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Dn.copy(this.origin).addScaledVector(this.direction,t),Dn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Do.copy(e).add(t).multiplyScalar(.5),es.copy(t).sub(e).normalize(),ts.copy(this.origin).sub(Do);let s=e.distanceTo(t)*.5,a=-this.direction.dot(es),o=ts.dot(this.direction),l=-ts.dot(es),f=ts.lengthSq(),u=Math.abs(1-a*a),m,c,A,x;if(u>0)if(m=a*l-o,c=a*o-l,x=s*u,m>=0)if(c>=-x)if(c<=x){let _=1/u;m*=_,c*=_,A=m*(m+a*c+2*o)+c*(a*m+c+2*l)+f}else c=s,m=Math.max(0,-(a*c+o)),A=-m*m+c*(c+2*l)+f;else c=-s,m=Math.max(0,-(a*c+o)),A=-m*m+c*(c+2*l)+f;else c<=-x?(m=Math.max(0,-(-a*s+o)),c=m>0?-s:Math.min(Math.max(-s,-l),s),A=-m*m+c*(c+2*l)+f):c<=x?(m=0,c=Math.min(Math.max(-s,-l),s),A=c*(c+2*l)+f):(m=Math.max(0,-(a*s+o)),c=m>0?s:Math.min(Math.max(-s,-l),s),A=-m*m+c*(c+2*l)+f);else c=a>0?-s:s,m=Math.max(0,-(a*c+o)),A=-m*m+c*(c+2*l)+f;return n&&n.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(Do).addScaledVector(es,c),A}intersectSphere(e,t){if(e.radius<0)return null;Dn.subVectors(e.center,this.origin);let n=Dn.dot(this.direction),r=Dn.dot(Dn)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,f=1/this.direction.x,u=1/this.direction.y,m=1/this.direction.z,c=this.origin;return f>=0?(n=(e.min.x-c.x)*f,r=(e.max.x-c.x)*f):(n=(e.max.x-c.x)*f,r=(e.min.x-c.x)*f),u>=0?(s=(e.min.y-c.y)*u,a=(e.max.y-c.y)*u):(s=(e.max.y-c.y)*u,a=(e.min.y-c.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),m>=0?(o=(e.min.z-c.z)*m,l=(e.max.z-c.z)*m):(o=(e.max.z-c.z)*m,l=(e.min.z-c.z)*m),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Dn)!==null}intersectTriangle(e,t,n,r,s){let a=this.origin,o=this.direction,l=o.x,f=o.y,u=o.z,m=e.x-a.x,c=e.y-a.y,A=e.z-a.z,x=t.x-a.x,_=t.y-a.y,p=t.z-a.z,h=n.x-a.x,S=n.y-a.y,R=n.z-a.z,w=Math.abs(l),T=Math.abs(f),M=Math.abs(u),d,y,D,C,B,O,I,k,G,J,H,K;if(w>=T&&w>=M?(D=l,O=m,G=x,K=h,l>=0?(d=f,y=u,C=c,B=A,I=_,k=p,J=S,H=R):(d=u,y=f,C=A,B=c,I=p,k=_,J=R,H=S)):T>=M?(D=f,O=c,G=_,K=S,f>=0?(d=u,y=l,C=A,B=m,I=p,k=x,J=R,H=h):(d=l,y=u,C=m,B=A,I=x,k=p,J=h,H=R)):(D=u,O=A,G=p,K=R,u>=0?(d=l,y=f,C=m,B=c,I=x,k=_,J=h,H=S):(d=f,y=l,C=c,B=m,I=_,k=x,J=S,H=h)),D===0)return null;let W=d/D,j=y/D,Ae=1/D,xe=C-W*O,Ve=B-j*O,Z=I-W*G,he=k-j*G,ve=J-W*K,we=H-j*K,pe=ve*he-we*Z,Be=xe*we-Ve*ve,ut=Z*Ve-he*xe;if(r){if(pe<0||Be<0||ut<0)return null}else if((pe<0||Be<0||ut<0)&&(pe>0||Be>0||ut>0))return null;let Ce=pe+Be+ut;if(Ce===0)return null;let Je=Ae*(pe*O+Be*G+ut*K);return(Ce>0?Je<0:Je>0)?null:this.at(Je/Ce,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vi=class extends Un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},zf=new je,oi=new zi,ns=new fi,Vf=new F,is=new F,rs=new F,ss=new F,Hf=new F,Gf=new F,Wf=new F,as=new Oe,os=new Oe,ls=new Oe,Bo=new $e,fs=new $e,Xf=new F,us=new F,Vt=class extends Pt{constructor(e=new Qt,t=new Vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){fs.setScalar(0);for(let f=0,u=a.length;f<u;f++){let m=l[f];m!==0&&(Bo.fromBufferAttribute(a[f],t),o?fs.addScaledVector(Bo,m):fs.addScaledVector(Bo.sub(n),m))}n.add(fs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ns.copy(n.boundingSphere),ns.applyMatrix4(s),oi.copy(e.ray).recast(e.near),!(ns.containsPoint(oi.origin)===!1&&(oi.intersectSphere(ns,Vf)===null||oi.origin.distanceToSquared(Vf)>(e.far-e.near)**2))&&(zf.copy(s).invert(),oi.copy(e.ray).applyMatrix4(zf),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,oi)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,f=s.attributes.uv,u=s.attributes.uv1,m=s.attributes.normal,c=s.groups,A=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=c.length;x<_;x++){let p=c[x],h=a[p.materialIndex],S=Math.max(p.start,A.start),R=Math.min(o.count,Math.min(p.start+p.count,A.start+A.count));for(let w=S,T=R;w<T;w+=3){let M=o.getX(w),d=o.getX(w+1),y=o.getX(w+2);r=cs(this,h,e,n,f,u,m,M,d,y),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let x=Math.max(0,A.start),_=Math.min(o.count,A.start+A.count);for(let p=x,h=_;p<h;p+=3){let S=o.getX(p),R=o.getX(p+1),w=o.getX(p+2);r=cs(this,a,e,n,f,u,m,S,R,w),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=c.length;x<_;x++){let p=c[x],h=a[p.materialIndex],S=Math.max(p.start,A.start),R=Math.min(l.count,Math.min(p.start+p.count,A.start+A.count));for(let w=S,T=R;w<T;w+=3){let M=w,d=w+1,y=w+2;r=cs(this,h,e,n,f,u,m,M,d,y),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let x=Math.max(0,A.start),_=Math.min(l.count,A.start+A.count);for(let p=x,h=_;p<h;p+=3){let S=p,R=p+1,w=p+2;r=cs(this,a,e,n,f,u,m,S,R,w),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function md(i,e,t,n,r,s,a,o){let l;if(e.side===It?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Kn,o),l===null)return null;us.copy(o),us.applyMatrix4(i.matrixWorld);let f=t.ray.origin.distanceTo(us);return f<t.near||f>t.far?null:{distance:f,point:us.clone(),object:i}}function cs(i,e,t,n,r,s,a,o,l,f){i.getVertexAttribute("position",o,is),i.getVertexAttribute("position",l,rs),i.getVertexAttribute("position",f,ss);let u=md(i,e,t,n,is,rs,ss,Xf);if(u){let m=new F;ur.getBarycoord(Xf,is,rs,ss,m),r&&(i.getVertexAttribute("uv",o,as),i.getVertexAttribute("uv",l,os),i.getVertexAttribute("uv",f,ls),u.uv=new Oe().addScaledVector(as,m.x).addScaledVector(os,m.y).addScaledVector(ls,m.z)),s&&(i.getVertexAttribute("uv1",o,as),i.getVertexAttribute("uv1",l,os),i.getVertexAttribute("uv1",f,ls),u.uv1=new Oe().addScaledVector(as,m.x).addScaledVector(os,m.y).addScaledVector(ls,m.z)),a&&(i.getVertexAttribute("normal",o,Hf),i.getVertexAttribute("normal",l,Gf),i.getVertexAttribute("normal",f,Wf),u.normal=new F().addScaledVector(Hf,m.x).addScaledVector(Gf,m.y).addScaledVector(Wf,m.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let c={a:o,b:l,c:f,normal:new F,materialIndex:0};ur.getNormal(is,rs,ss,c.normal),u.face=c,u.barycoord=m}return u}var Ns=class extends Rt{constructor(e=null,t=1,n=1,r,s,a,o,l,f=at,u=at,m,c){super(null,a,o,l,f,u,r,s,m,c),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var li=new fi,Ad=new Oe(.5,.5),ds=new F,Yn=class{constructor(e=new Ot,t=new Ot,n=new Ot,r=new Ot,s=new Ot,a=new Ot){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zt,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],f=s[3],u=s[4],m=s[5],c=s[6],A=s[7],x=s[8],_=s[9],p=s[10],h=s[11],S=s[12],R=s[13],w=s[14],T=s[15];if(r[0].setComponents(f-a,A-u,h-x,T-S).normalize(),r[1].setComponents(f+a,A+u,h+x,T+S).normalize(),r[2].setComponents(f+o,A+m,h+_,T+R).normalize(),r[3].setComponents(f-o,A-m,h-_,T-R).normalize(),n)r[4].setComponents(l,c,p,w).normalize(),r[5].setComponents(f-l,A-c,h-p,T-w).normalize();else if(r[4].setComponents(f-l,A-c,h-p,T-w).normalize(),t===Zt)r[5].setComponents(f+l,A+c,h+p,T+w).normalize();else if(t===Fi)r[5].setComponents(l,c,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(e){li.center.set(0,0,0);let t=Ad.distanceTo(e.center);return li.radius=.7071067811865476+t,li.applyMatrix4(e.matrixWorld),this.intersectsSphere(li)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ds.x=r.normal.x>0?e.max.x:e.min.x,ds.y=r.normal.y>0?e.max.y:e.min.y,ds.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ds)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qf=new je,Us=class i{constructor(){this.coordinateSystem=Zt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];qf.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Yn),n[r].setFromProjectionMatrix(qf,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Yn),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var hr=class extends Un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Os=new F,ks=new F,Yf=new je,ir=new zi,hs=new fi,Fo=new F,Zf=new F,zs=class extends Pt{constructor(e=new Qt,t=new hr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Os.fromBufferAttribute(t,r-1),ks.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Os.distanceTo(ks);e.setAttribute("lineDistance",new ht(n,1))}else Ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hs.copy(n.boundingSphere),hs.applyMatrix4(r),hs.radius+=s,e.ray.intersectsSphere(hs)===!1)return;Yf.copy(r).invert(),ir.copy(e.ray).applyMatrix4(Yf);let o=s/r.getMaxScaleOnAxis(),l=o*o,f=this.isLineSegments?2:1,u=n.index,c=n.attributes.position;if(u!==null){let A=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let _=A,p=x-1;_<p;_+=f){let h=u.getX(_),S=u.getX(_+1),R=ps(this,e,ir,l,h,S,_);R&&t.push(R)}if(this.isLineLoop){let _=u.getX(x-1),p=u.getX(A),h=ps(this,e,ir,l,_,p,x-1);h&&t.push(h)}}else{let A=Math.max(0,a.start),x=Math.min(c.count,a.start+a.count);for(let _=A,p=x-1;_<p;_+=f){let h=ps(this,e,ir,l,_,_+1,_);h&&t.push(h)}if(this.isLineLoop){let _=ps(this,e,ir,l,x-1,A,x-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function ps(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(Os.fromBufferAttribute(o,r),ks.fromBufferAttribute(o,s),t.distanceSqToSegment(Os,ks,Fo,Zf)>n)return;Fo.applyMatrix4(i.matrixWorld);let f=e.ray.origin.distanceTo(Fo);if(!(f<e.near||f>e.far))return{distance:f,point:Zf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Jf=new F,Qf=new F,Vs=class extends zs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Jf.fromBufferAttribute(t,r),Qf.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Jf.distanceTo(Qf);e.setAttribute("lineDistance",new ht(n,1))}else Ee("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var pr=class extends Rt{constructor(e=[],t=kn,n,r,s,a,o,l,f,u){super(e,t,n,r,s,a,o,l,f,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mr=class extends Rt{constructor(e,t,n,r,s,a,o,l,f){super(e,t,n,r,s,a,o,l,f),this.isCanvasTexture=!0,this.needsUpdate=!0}};var On=class extends Rt{constructor(e,t,n=ln,r,s,a,o=at,l=at,f,u=vn,m=1){if(u!==vn&&u!==Tn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:e,height:t,depth:m};super(c,r,s,a,o,l,u,n,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ui(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ar=class extends On{constructor(e,t=ln,n=kn,r,s,a=at,o=at,l,f=vn){let u={width:e,height:e,depth:1},m=[u,u,u,u,u,u];super(e,e,t,n,r,s,a,o,l,f),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xr=class extends Rt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Sn=class i extends Qt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],f=[],u=[],m=[],c=0,A=0;x("z","y","x",-1,-1,n,t,e,a,s,0),x("z","y","x",1,-1,n,t,-e,a,s,1),x("x","z","y",1,1,e,n,t,r,a,2),x("x","z","y",1,-1,e,n,-t,r,a,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ht(f,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(m,2));function x(_,p,h,S,R,w,T,M,d,y,D){let C=w/d,B=T/y,O=w/2,I=T/2,k=M/2,G=d+1,J=y+1,H=0,K=0,W=new F;for(let j=0;j<J;j++){let Ae=j*B-I;for(let xe=0;xe<G;xe++){let Ve=xe*C-O;W[_]=Ve*S,W[p]=Ae*R,W[h]=k,f.push(W.x,W.y,W.z),W[_]=0,W[p]=0,W[h]=M>0?1:-1,u.push(W.x,W.y,W.z),m.push(xe/d),m.push(1-j/y),H+=1}}for(let j=0;j<y;j++)for(let Ae=0;Ae<d;Ae++){let xe=c+Ae+G*j,Ve=c+Ae+G*(j+1),Z=c+(Ae+1)+G*(j+1),he=c+(Ae+1)+G*j;l.push(xe,Ve,he),l.push(Ve,Z,he),K+=6}o.addGroup(A,K,D),A+=K,c+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var gr=class i extends Qt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let f=this;r=Math.floor(r),s=Math.floor(s);let u=[],m=[],c=[],A=[],x=0,_=[],p=n/2,h=0;S(),a===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(u),this.setAttribute("position",new ht(m,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(A,2));function S(){let w=new F,T=new F,M=0,d=(t-e)/n;for(let y=0;y<=s;y++){let D=[],C=y/s,B=C*(t-e)+e;for(let O=0;O<=r;O++){let I=O/r,k=I*l+o,G=Math.sin(k),J=Math.cos(k);T.x=B*G,T.y=-C*n+p,T.z=B*J,m.push(T.x,T.y,T.z),w.set(G,d,J).normalize(),c.push(w.x,w.y,w.z),A.push(I,1-C),D.push(x++)}_.push(D)}for(let y=0;y<r;y++)for(let D=0;D<s;D++){let C=_[D][y],B=_[D+1][y],O=_[D+1][y+1],I=_[D][y+1];(e>0||D!==0)&&(u.push(C,B,I),M+=3),(t>0||D!==s-1)&&(u.push(B,O,I),M+=3)}f.addGroup(h,M,0),h+=M}function R(w){let T=x,M=new Oe,d=new F,y=0,D=w===!0?e:t,C=w===!0?1:-1;for(let O=1;O<=r;O++)m.push(0,p*C,0),c.push(0,C,0),A.push(.5,.5),x++;let B=x;for(let O=0;O<=r;O++){let k=O/r*l+o,G=Math.cos(k),J=Math.sin(k);d.x=D*J,d.y=p*C,d.z=D*G,m.push(d.x,d.y,d.z),c.push(0,C,0),M.x=G*.5+.5,M.y=J*.5*C+.5,A.push(M.x,M.y),x++}for(let O=0;O<r;O++){let I=T+O,k=B+O;w===!0?u.push(k,k+1,I):u.push(k+1,k,I),y+=3}f.addGroup(h,y,w===!0?1:2),h+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ui=class i extends Qt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),f=o+1,u=l+1,m=e/o,c=t/l,A=[],x=[],_=[],p=[];for(let h=0;h<u;h++){let S=h*c-a;for(let R=0;R<f;R++){let w=R*m-s;x.push(w,-S,0),_.push(0,0,1),p.push(R/o),p.push(1-h/l)}}for(let h=0;h<l;h++)for(let S=0;S<o;S++){let R=S+f*h,w=S+f*(h+1),T=S+1+f*(h+1),M=S+1+f*h;A.push(R,w,M),A.push(w,T,M)}this.setIndex(A),this.setAttribute("position",new ht(x,3)),this.setAttribute("normal",new ht(_,3)),this.setAttribute("uv",new ht(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var vr=class i extends Qt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),f=0,u=[],m=new F,c=new F,A=[],x=[],_=[],p=[];for(let h=0;h<=n;h++){let S=[],R=h/n,w=a+R*o,T=e*Math.cos(w),M=Math.sqrt(e*e-T*T),d=0;h===0&&a===0?d=.5/t:h===n&&l===Math.PI&&(d=-.5/t);for(let y=0;y<=t;y++){let D=y/t,C=r+D*s;m.x=-M*Math.cos(C),m.y=T,m.z=M*Math.sin(C),x.push(m.x,m.y,m.z),c.copy(m).normalize(),_.push(c.x,c.y,c.z),p.push(D+d,1-R),S.push(f++)}u.push(S)}for(let h=0;h<n;h++)for(let S=0;S<t;S++){let R=u[h][S+1],w=u[h][S],T=u[h+1][S],M=u[h+1][S+1];(h!==0||a>0)&&A.push(R,w,M),(h!==n-1||l<Math.PI)&&A.push(w,T,M)}this.setIndex(A),this.setAttribute("position",new ht(x,3)),this.setAttribute("normal",new ht(_,3)),this.setAttribute("uv",new ht(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function xi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Kf(r))r.isRenderTargetTexture?(Ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Kf(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Tt(i){let e={};for(let t=0;t<i.length;t++){let n=xi(i[t]);for(let r in n)e[r]=n[r]}return e}function Kf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _l(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:We.workingColorSpace}var Wu={clone:xi,merge:Tt},gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends Un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gd,this.fragmentShader=vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xi(e.uniforms),this.uniformsGroups=xd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new ze().setHex(r.value);break;case"v2":this.uniforms[n].value=new Oe().fromArray(r.value);break;case"v3":this.uniforms[n].value=new F().fromArray(r.value);break;case"v4":this.uniforms[n].value=new $e().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Le().fromArray(r.value);break;case"m4":this.uniforms[n].value=new je().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Hs=class extends Mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_r=class extends Un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Gs=class extends Un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ws=class extends Un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Pi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ms(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Zn=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xs=class extends Zn{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oo,endingEnd:Oo}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ko:s=e,o=2*t-n;break;case zo:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ko:a=e,l=2*n-t;break;case zo:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let f=(n-t)*.5,u=this.valueSize;this._weightPrev=f/(t-o),this._weightNext=f/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,f=l-o,u=this._offsetPrev,m=this._offsetNext,c=this._weightPrev,A=this._weightNext,x=(n-t)/(r-t),_=x*x,p=_*x,h=-c*p+2*c*_-c*x,S=(1+c)*p+(-1.5-2*c)*_+(-.5+c)*x+1,R=(-1-A)*p+(1.5+A)*_+.5*x,w=A*p-A*_;for(let T=0;T!==o;++T)s[T]=h*a[u+T]+S*a[f+T]+R*a[l+T]+w*a[m+T];return s}},qs=class extends Zn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,f=l-o,u=(n-t)/(r-t),m=1-u;for(let c=0;c!==o;++c)s[c]=a[f+c]*m+a[l+c]*u;return s}},Ys=class extends Zn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Zs=class extends Zn{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,f=l-o,u=this.inTangents,m=this.outTangents;if(!u||!m){let x=(n-t)/(r-t),_=1-x;for(let p=0;p!==o;++p)s[p]=a[f+p]*_+a[l+p]*x;return s}let c=o*2,A=e-1;for(let x=0;x!==o;++x){let _=a[f+x],p=a[l+x],h=A*c+x*2,S=m[h],R=m[h+1],w=e*c+x*2,T=u[w],M=u[w+1],d=yd(n,t,S,T,r);s[x]=Xu(d,_,R,M,p)}return s}};function Xu(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function _d(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function yd(i,e,t,n,r){let s=(i-e)/(r-e);for(let a=0;a<8;a++){let o=Xu(s,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let l=_d(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Ht=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pi(t,this.TimeBufferType),this.values=Pi(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Pi(e.times,Array),values:Pi(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),ms(e.settings)&&(n.settings={inTangents:Pi(e.settings.inTangents,Array),outTangents:Pi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ys(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Zs(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case rr:t=this.InterpolantFactoryMethodDiscrete;break;case Is:t=this.InterpolantFactoryMethodLinear;break;case _s:t=this.InterpolantFactoryMethodSmooth;break;case Uo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ee("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return Is;case this.InterpolantFactoryMethodSmooth:return _s;case this.InterpolantFactoryMethodBezier:return Uo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ms(this.settings)&&(jf(this.settings.inTangents,e),jf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ms(this.settings)&&($f(this.settings.inTangents,e),$f(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Te("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Te("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Te("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Te("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Zc(r))for(let o=0,l=r.length;o!==l;++o){let f=r[o];if(isNaN(f)){Te("KeyframeTrack: Value is not a valid number.",this,o,f),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===_s,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,f=e[o],u=e[o+1];if(f!==u&&(o!==1||f!==e[0]))if(r)l=!0;else{let m=o*n,c=m-n,A=m+n;for(let x=0;x!==n;++x){let _=t[m+x];if(_!==t[c+x]||_!==t[A+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let m=o*n,c=a*n;for(let A=0;A!==n;++A)t[c+A]=t[m+A]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,f=0;f!==n;++f)t[l+f]=t[o+f];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,ms(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function jf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function $f(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Ht.prototype.ValueTypeName="";Ht.prototype.TimeBufferType=Float32Array;Ht.prototype.ValueBufferType=Float32Array;Ht.prototype.DefaultInterpolation=Is;var Jn=class extends Ht{constructor(e,t,n){super(e,t,n)}};Jn.prototype.ValueTypeName="bool";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=rr;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends Ht{constructor(e,t,n,r){super(e,t,n,r)}};Js.prototype.ValueTypeName="color";var Qs=class extends Ht{constructor(e,t,n,r){super(e,t,n,r)}};Qs.prototype.ValueTypeName="number";var Ks=class extends Zn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),f=e*o;for(let u=f+o;f!==u;f+=4)yn.slerpFlat(s,0,a,f-o,a,f,l);return s}},yr=class extends Ht{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ks(this.times,this.values,this.getValueSize(),e)}};yr.prototype.ValueTypeName="quaternion";yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Qn=class extends Ht{constructor(e,t,n){super(e,t,n)}};Qn.prototype.ValueTypeName="string";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=rr;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var js=class extends Ht{constructor(e,t,n,r){super(e,t,n,r)}};js.prototype.ValueTypeName="vector";var $s=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,m){return f.push(u,m),this},this.removeHandler=function(u){let m=f.indexOf(u);return m!==-1&&f.splice(m,2),this},this.getHandler=function(u){for(let m=0,c=f.length;m<c;m+=2){let A=f[m],x=f[m+1];if(A.global&&(A.lastIndex=0),A.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qu=new $s,ea=class{constructor(e){this.manager=e!==void 0?e:qu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ea.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sr=class extends Pt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Mr=class extends Sr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},No=new je,eu=new F,tu=new F,ta=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=Lt,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yn,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;eu.setFromMatrixPosition(e.matrixWorld),t.position.copy(eu),tu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){No.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(No,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,f=r?r.y/s.y:0;e.coordinateSystem===Fi||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+f,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+f,0,0,.5,.5,0,0,0,1),t.multiply(No)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},As=new F,xs=new yn,mn=new F,br=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Zt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(As,xs,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(As,xs,mn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(As,xs,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(As,xs,mn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},qn=new F,nu=new Oe,iu=new Oe,kt=class extends br{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ls*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ls*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qn.x,qn.y).multiplyScalar(-e/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-e/qn.z)}getViewSize(e,t){return this.getViewBounds(e,nu,iu),t.subVectors(iu,nu)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(co*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,f=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/f,r*=a.width/l,n*=a.height/f}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ci=class extends br{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=f*this.view.offsetX,a=s+f*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vo=class extends ta{constructor(){super(new ci(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wr=class extends Sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new Vo}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ii=-90,Li=1,Hi=class extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new kt(Ii,Li,e,t);r.layers=this.layers,this.add(r);let s=new kt(Ii,Li,e,t);s.layers=this.layers,this.add(s);let a=new kt(Ii,Li,e,t);a.layers=this.layers,this.add(a);let o=new kt(Ii,Li,e,t);o.layers=this.layers,this.add(o);let l=new kt(Ii,Li,e,t);l.layers=this.layers,this.add(l);let f=new kt(Ii,Li,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let f of t)this.remove(f);if(e===Zt)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fi)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,f,u]=this.children,m=e.getRenderTarget(),c=e.getActiveCubeFace(),A=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(m,c,A),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},na=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var yl="\\[\\]\\.:\\/",Sd=new RegExp("["+yl+"]","g"),Sl="[^"+yl+"]",Md="[^"+yl.replace("\\.","")+"]",bd=/((?:WC+[\/:])*)/.source.replace("WC",Sl),wd=/(WCOD+)?/.source.replace("WCOD",Md),Td=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sl),Ed=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sl),Cd=new RegExp("^"+bd+wd+Td+Ed+"$"),Rd=["material","materials","bones","map"],gs=["__proto__","constructor","prototype"],Ho=class{constructor(e,t,n){let r=n||tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sd,"")}static parseTrackName(e){let t=Cd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Rd.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(gs.includes(n)||gs.includes(t.objectIndex)||gs.includes(r)||gs.includes(s)){Te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let f=t.objectIndex;switch(n){case"materials":if(!e.material){Te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===f){f=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(f!==void 0){if(e[f]===void 0){Te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[f]}}let a=e[r];if(a===void 0){let f=t.nodeName;Te("PropertyBinding: Trying to update property for track: "+f+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){Te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tt.Composite=Ho;tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tt.prototype.GetterByBindingType=[tt.prototype._getValue_direct,tt.prototype._getValue_array,tt.prototype._getValue_arrayElement,tt.prototype._getValue_toArray];tt.prototype.SetterByBindingTypeAndVersioning=[[tt.prototype._setValue_direct,tt.prototype._setValue_direct_setNeedsUpdate,tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tt.prototype._setValue_array,tt.prototype._setValue_array_setNeedsUpdate,tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tt.prototype._setValue_arrayElement,tt.prototype._setValue_arrayElement_setNeedsUpdate,tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tt.prototype._setValue_fromArray,tt.prototype._setValue_fromArray_setNeedsUpdate,tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ex=new Float32Array(1);var ru=new je,Tr=class{constructor(e,t,n=0,r=1/0){this.ray=new zi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Oi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Te("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ru.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ru),this}intersectObject(e,t=!0,n=[]){return Go(e,this,n,t),n.sort(su),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Go(e[r],this,n,t);return n.sort(su),n}};function su(i,e){return i.distance-e.distance}function Go(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)Go(s[a],e,t,!0)}}var Wo=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};var vs=new Nn,Er=class extends Vs{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),s=new Qt;s.setIndex(new Jt(n,1)),s.setAttribute("position",new Jt(r,3)),super(s,new hr({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&vs.setFromObject(this.object),vs.isEmpty())return;let e=vs.min,t=vs.max,n=this.geometry.attributes.position,r=n.array;r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=e.x,r[4]=t.y,r[5]=t.z,r[6]=e.x,r[7]=e.y,r[8]=t.z,r[9]=t.x,r[10]=e.y,r[11]=t.z,r[12]=t.x,r[13]=t.y,r[14]=e.z,r[15]=e.x,r[16]=t.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=t.x,r[22]=e.y,r[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Ml(i,e,t,n){let r=Pd(n);switch(t){case cl:return i*e;case hl:return i*e/r.components*r.byteLength;case oa:return i*e/r.components*r.byteLength;case $n:return i*e*2/r.components*r.byteLength;case la:return i*e*2/r.components*r.byteLength;case dl:return i*e*3/r.components*r.byteLength;case un:return i*e*4/r.components*r.byteLength;case fa:return i*e*4/r.components*r.byteLength;case Pr:case Ir:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lr:case Dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ca:case ha:return Math.max(i,16)*Math.max(e,8)/4;case ua:case da:return Math.max(i,8)*Math.max(e,8)/2;case pa:case ma:case xa:case ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Aa:case Br:case va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ya:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Sa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ma:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ba:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case wa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ta:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ea:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ra:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case La:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Da:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ba:case Fa:case Na:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ua:case Oa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Fr:case ka:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pd(i){switch(i){case Lt:case ol:return{byteLength:1,components:1};case Xi:case ll:case fn:return{byteLength:2,components:1};case sa:case aa:return{byteLength:2,components:4};case ln:case ra:case Kt:return{byteLength:4,components:1};case fl:case ul:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function pc(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Ld(i){let e=new WeakMap;function t(l,f){let u=l.array,m=l.usage,c=u.byteLength,A=i.createBuffer();i.bindBuffer(f,A),i.bufferData(f,u,m),l.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=i.HALF_FLOAT;else if(u instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:A,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:c}}function n(l,f,u){let m=f.array,c=f.updateRanges;if(i.bindBuffer(u,l),c.length===0)i.bufferSubData(u,0,m);else{c.sort(r);let A=0;for(let x=1;x<c.length;x++){let _=c[A],p=c[x];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++A,c[A]=p)}c.length=A+1;for(let x=0,_=c.length;x<_;x++){let p=c[x];i.bufferSubData(u,p.start*m.BYTES_PER_ELEMENT,m,p.start,p.count)}f.clearUpdateRanges()}f.onUploadCallback()}function r(l,f){return l.start-f.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let f=e.get(l);f&&(i.deleteBuffer(f.buffer),e.delete(l))}function o(l,f){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=e.get(l);(!m||m.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,f));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,f),u.version=l.version}}return{get:s,remove:a,update:o}}var Dd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bd=`#ifdef USE_ALPHAHASH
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
#endif`,Fd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ud=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Od=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kd=`#ifdef USE_AOMAP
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
#endif`,zd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vd=`#ifdef USE_BATCHING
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
#endif`,Hd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qd=`#ifdef USE_IRIDESCENCE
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
#endif`,Yd=`#ifdef USE_BUMPMAP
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
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$d=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,eh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,th=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nh=`#define PI 3.141592653589793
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
} // validated`,ih=`vec3 transformedNormal = objectNormal;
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
#endif`,rh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ah=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,oh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lh="gl_FragColor = linearToOutputTexel( gl_FragColor );",fh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uh=`#ifdef USE_ENVMAP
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
#endif`,ch=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dh=`#ifdef USE_ENVMAP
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
#endif`,hh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ph=`#ifdef USE_ENVMAP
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
#endif`,mh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ah=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vh=`#ifdef USE_GRADIENTMAP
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
}`,_h=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mh=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bh=`#ifdef USE_ANISOTROPY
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
#endif`,wh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Th=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Eh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ch=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rh=`PhysicalMaterial material;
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
#endif`,Ph=`uniform sampler2D dfgLUT;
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
}`,Ih=`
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
#endif`,Lh=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bh=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Fh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Oh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hh=`#if defined( USE_POINTS_UV )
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
#endif`,Gh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qh=`#if defined( USE_MORPHCOLORS )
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
#endif`,Yh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zh=`#ifdef USE_MORPHTARGETS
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
#endif`,Jh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$h=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ep=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tp=`#ifdef USE_NORMALMAP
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
#endif`,np=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ip=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ap=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,op=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,up=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xp=`float getShadowMask() {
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
}`,gp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vp=`#ifdef USE_SKINNING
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
#endif`,_p=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yp=`#ifdef USE_SKINNING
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
#endif`,Sp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tp=`#ifdef USE_TRANSMISSION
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
#endif`,Ep=`#ifdef USE_TRANSMISSION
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dp=`uniform sampler2D t2D;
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fp=`uniform float backgroundBlurriness;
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
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Up=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`#include <common>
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
}`,kp=`#if DEPTH_PACKING == 3200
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
}`,zp=`#define DISTANCE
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
}`,Vp=`#define DISTANCE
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wp=`uniform float scale;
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
}`,Xp=`uniform vec3 diffuse;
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
}`,qp=`#include <common>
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
}`,Yp=`uniform vec3 diffuse;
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
}`,Zp=`#define LAMBERT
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
}`,Jp=`#define LAMBERT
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
}`,Qp=`#define MATCAP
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
}`,Kp=`#define MATCAP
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
}`,jp=`#define NORMAL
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
}`,$p=`#define NORMAL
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
}`,em=`#define PHONG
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
}`,tm=`#define PHONG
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
}`,nm=`#define STANDARD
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
}`,im=`#define STANDARD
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
}`,rm=`#define TOON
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
}`,sm=`#define TOON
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
}`,am=`uniform float size;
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
}`,om=`uniform vec3 diffuse;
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
}`,lm=`#include <common>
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
}`,fm=`uniform vec3 color;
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
}`,um=`uniform float rotation;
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
}`,cm=`uniform vec3 diffuse;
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
}`,Ue={alphahash_fragment:Dd,alphahash_pars_fragment:Bd,alphamap_fragment:Fd,alphamap_pars_fragment:Nd,alphatest_fragment:Ud,alphatest_pars_fragment:Od,aomap_fragment:kd,aomap_pars_fragment:zd,batching_pars_vertex:Vd,batching_vertex:Hd,begin_vertex:Gd,beginnormal_vertex:Wd,bsdfs:Xd,iridescence_fragment:qd,bumpmap_pars_fragment:Yd,clipping_planes_fragment:Zd,clipping_planes_pars_fragment:Jd,clipping_planes_pars_vertex:Qd,clipping_planes_vertex:Kd,color_fragment:jd,color_pars_fragment:$d,color_pars_vertex:eh,color_vertex:th,common:nh,defaultnormal_vertex:ih,displacementmap_pars_vertex:rh,displacementmap_vertex:sh,emissivemap_fragment:ah,emissivemap_pars_fragment:oh,colorspace_fragment:lh,colorspace_pars_fragment:fh,envmap_fragment:uh,envmap_common_pars_fragment:ch,envmap_pars_fragment:dh,envmap_pars_vertex:hh,envmap_physical_pars_fragment:bh,envmap_vertex:ph,fog_vertex:mh,fog_pars_vertex:Ah,fog_fragment:xh,fog_pars_fragment:gh,gradientmap_pars_fragment:vh,lightmap_pars_fragment:_h,lights_lambert_fragment:yh,lights_lambert_pars_fragment:Sh,lights_pars_begin:Mh,lights_toon_fragment:wh,lights_toon_pars_fragment:Th,lights_phong_fragment:Eh,lights_phong_pars_fragment:Ch,lights_physical_fragment:Rh,lights_physical_pars_fragment:Ph,lights_fragment_begin:Ih,lights_fragment_maps:Lh,lights_fragment_end:Dh,lightprobes_pars_fragment:Bh,logdepthbuf_fragment:Fh,logdepthbuf_pars_fragment:Nh,logdepthbuf_pars_vertex:Uh,logdepthbuf_vertex:Oh,map_fragment:kh,map_pars_fragment:zh,map_particle_fragment:Vh,map_particle_pars_fragment:Hh,metalnessmap_fragment:Gh,metalnessmap_pars_fragment:Wh,morphinstance_vertex:Xh,morphcolor_vertex:qh,morphnormal_vertex:Yh,morphtarget_pars_vertex:Zh,morphtarget_vertex:Jh,normal_fragment_begin:Qh,normal_fragment_maps:Kh,normal_pars_fragment:jh,normal_pars_vertex:$h,normal_vertex:ep,normalmap_pars_fragment:tp,clearcoat_normal_fragment_begin:np,clearcoat_normal_fragment_maps:ip,clearcoat_pars_fragment:rp,iridescence_pars_fragment:sp,opaque_fragment:ap,packing:op,premultiplied_alpha_fragment:lp,project_vertex:fp,dithering_fragment:up,dithering_pars_fragment:cp,roughnessmap_fragment:dp,roughnessmap_pars_fragment:hp,shadowmap_pars_fragment:pp,shadowmap_pars_vertex:mp,shadowmap_vertex:Ap,shadowmask_pars_fragment:xp,skinbase_vertex:gp,skinning_pars_vertex:vp,skinning_vertex:_p,skinnormal_vertex:yp,specularmap_fragment:Sp,specularmap_pars_fragment:Mp,tonemapping_fragment:bp,tonemapping_pars_fragment:wp,transmission_fragment:Tp,transmission_pars_fragment:Ep,uv_pars_fragment:Cp,uv_pars_vertex:Rp,uv_vertex:Pp,worldpos_vertex:Ip,background_vert:Lp,background_frag:Dp,backgroundCube_vert:Bp,backgroundCube_frag:Fp,cube_vert:Np,cube_frag:Up,depth_vert:Op,depth_frag:kp,distance_vert:zp,distance_frag:Vp,equirect_vert:Hp,equirect_frag:Gp,linedashed_vert:Wp,linedashed_frag:Xp,meshbasic_vert:qp,meshbasic_frag:Yp,meshlambert_vert:Zp,meshlambert_frag:Jp,meshmatcap_vert:Qp,meshmatcap_frag:Kp,meshnormal_vert:jp,meshnormal_frag:$p,meshphong_vert:em,meshphong_frag:tm,meshphysical_vert:nm,meshphysical_frag:im,meshtoon_vert:rm,meshtoon_frag:sm,points_vert:am,points_frag:om,shadow_vert:lm,shadow_frag:fm,sprite_vert:um,sprite_frag:cm},kr=class extends zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new pr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Sn(5,5,5),s=new Mn({name:"CubemapFromEquirect",uniforms:xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:It,blending:hi});s.uniforms.tEquirect.value=t;let a=new Vt(r,s),o=t.minFilter;return t.minFilter===mi&&(t.minFilter=Ct),new Hi(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Wa=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Hi(1,10,null),this._boxMesh=new Vt(new Sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===kn||e.mapping===jn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Xa(i,e,t){return new kr(i,{minFilter:mi,generateMipmaps:e,type:fn,colorSpace:sr,depthBuffer:t})}function Yi(i,e,t){return new Mn({name:i,uniforms:e,vertexShader:Ue.cube_vert,fragmentShader:t,side:It,blending:hi,depthTest:!1,depthWrite:!1})}function Yu(i){return Yi(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zu(i){return Yi(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var dm=256,Ju=256,hm=512,Tl=class{constructor(e){this._cubeMapGenerator=new Wa(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Va(6/s),16),dm),o=Math.min(2*a,Ju),l=2/o,f=2/a,u=Math.max(Math.sqrt(Math.max(s*s-f*f/3-l*l/6,0)),.25*f);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Xa(a,!1,!1),n.texture.minFilter=Ct);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=pm());let c=this._blurMaterial.uniforms;return c.envMap.value=m.texture,c.falloff.value=-.5/(u*u),c.level.value=Math.log2(m.width/o),c.sourceSize.value=o,c.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===kn||e.mapping===jn?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Va(r),Ju),hm);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xa(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function pm(){return Yi("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var de={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},Cn={basic:{uniforms:Tt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Ue.meshbasic_vert,fragmentShader:Ue.meshbasic_frag},lambert:{uniforms:Tt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:Ue.meshlambert_vert,fragmentShader:Ue.meshlambert_frag},phong:{uniforms:Tt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphong_vert,fragmentShader:Ue.meshphong_frag},standard:{uniforms:Tt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag},toon:{uniforms:Tt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new ze(0)}}]),vertexShader:Ue.meshtoon_vert,fragmentShader:Ue.meshtoon_frag},matcap:{uniforms:Tt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Ue.meshmatcap_vert,fragmentShader:Ue.meshmatcap_frag},points:{uniforms:Tt([de.points,de.fog]),vertexShader:Ue.points_vert,fragmentShader:Ue.points_frag},dashed:{uniforms:Tt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ue.linedashed_vert,fragmentShader:Ue.linedashed_frag},depth:{uniforms:Tt([de.common,de.displacementmap]),vertexShader:Ue.depth_vert,fragmentShader:Ue.depth_frag},normal:{uniforms:Tt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Ue.meshnormal_vert,fragmentShader:Ue.meshnormal_frag},sprite:{uniforms:Tt([de.sprite,de.fog]),vertexShader:Ue.sprite_vert,fragmentShader:Ue.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ue.background_vert,fragmentShader:Ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:Ue.backgroundCube_vert,fragmentShader:Ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ue.cube_vert,fragmentShader:Ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ue.equirect_vert,fragmentShader:Ue.equirect_frag},distance:{uniforms:Tt([de.common,de.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ue.distance_vert,fragmentShader:Ue.distance_frag},shadow:{uniforms:Tt([de.lights,de.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Ue.shadow_vert,fragmentShader:Ue.shadow_frag}};Cn.physical={uniforms:Tt([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag};var Ha={r:0,b:0,g:0},mm=new je,mc=new Le;mc.set(-1,0,0,0,1,0,0,0,1);function Am(i,e,t,n,r,s){let a=new ze(0),o=r===!0?0:1,l,f,u=null,m=0,c=null,A=new WeakMap,x=null;function _(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let d=M.mapping;(d===kn||d===jn||d===Cr||d===Rr)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(T):M=e.get(M)}return M}function p(T){let M=T.background,d=A.get(T);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},A.set(T,d));let y=T.backgroundBlurriness;if(d.texture!==M||d.version!==M.pmremVersion||d.blurriness!==y){let D=M.image;if(!(D&&(M.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;x===null&&(x=new Tl(i)),d.renderTarget=x.fromTexture(M,y,d.renderTarget),d.texture!==M&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),M.addEventListener("dispose",d.onTextureDispose),d.texture=M),d.version=M.pmremVersion,d.blurriness=y}return d.renderTarget.texture}function h(T){let M=!1,d=_(T);d===null?R(a,o):d&&d.isColor&&(R(d,1),M=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(T,M){let d=_(M);d&&d.isCubeTexture?(f===void 0&&(f=new Vt(new Sn(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:xi(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:It,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(y,D,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(f)),f.material.uniforms.envMap.value=d,f.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(mm.makeRotationFromEuler(M.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(mc),f.material.toneMapped=We.getTransfer(d.colorSpace)!==Ze,(u!==d||m!==d.version||c!==i.toneMapping)&&(f.material.needsUpdate=!0,u=d,m=d.version,c=i.toneMapping),f.layers.enableAll(),T.unshift(f,f.geometry,f.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new Vt(new ui(2,2),new Mn({name:"BackgroundMaterial",uniforms:xi(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=We.getTransfer(d.colorSpace)!==Ze,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(u!==d||m!==d.version||c!==i.toneMapping)&&(l.material.needsUpdate=!0,u=d,m=d.version,c=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function R(T,M){T.getRGB(Ha,_l(i)),t.buffers.color.setClear(Ha.r,Ha.g,Ha.b,M,s)}function w(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),A=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),o=M,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,R(a,o)},render:h,addToRenderList:S,dispose:w}}function xm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),s=r,a=!1;function o(B,O,I,k,G){let J=!1,H=m(B,k,I,O);s!==H&&(s=H,f(s.object)),J=A(B,k,I,G),J&&x(B,k,I,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,w(B,O,I,k),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function f(B){return i.bindVertexArray(B)}function u(B){return i.deleteVertexArray(B)}function m(B,O,I,k){let G=k.wireframe===!0,J=n[O.id];J===void 0&&(J={},n[O.id]=J);let H=B.isInstancedMesh===!0?B.id:0,K=J[H];K===void 0&&(K={},J[H]=K);let W=K[I.id];W===void 0&&(W={},K[I.id]=W);let j=W[G];return j===void 0&&(j=c(l()),W[G]=j),j}function c(B){let O=[],I=[],k=[];for(let G=0;G<t;G++)O[G]=0,I[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:I,attributeDivisors:k,object:B,attributes:{},index:null}}function A(B,O,I,k){let G=s.attributes,J=O.attributes,H=0,K=I.getAttributes();for(let W in K)if(K[W].location>=0){let Ae=G[W],xe=J[W];if(xe===void 0&&(W==="instanceMatrix"&&B.instanceMatrix&&(xe=B.instanceMatrix),W==="instanceColor"&&B.instanceColor&&(xe=B.instanceColor)),Ae===void 0||Ae.attribute!==xe||xe&&Ae.data!==xe.data)return!0;H++}return s.attributesNum!==H||s.index!==k}function x(B,O,I,k){let G={},J=O.attributes,H=0,K=I.getAttributes();for(let W in K)if(K[W].location>=0){let Ae=J[W];Ae===void 0&&(W==="instanceMatrix"&&B.instanceMatrix&&(Ae=B.instanceMatrix),W==="instanceColor"&&B.instanceColor&&(Ae=B.instanceColor));let xe={};xe.attribute=Ae,Ae&&Ae.data&&(xe.data=Ae.data),G[W]=xe,H++}s.attributes=G,s.attributesNum=H,s.index=k}function _(){let B=s.newAttributes;for(let O=0,I=B.length;O<I;O++)B[O]=0}function p(B){h(B,0)}function h(B,O){let I=s.newAttributes,k=s.enabledAttributes,G=s.attributeDivisors;I[B]=1,k[B]===0&&(i.enableVertexAttribArray(B),k[B]=1),G[B]!==O&&(i.vertexAttribDivisor(B,O),G[B]=O)}function S(){let B=s.newAttributes,O=s.enabledAttributes;for(let I=0,k=O.length;I<k;I++)O[I]!==B[I]&&(i.disableVertexAttribArray(I),O[I]=0)}function R(B,O,I,k,G,J,H){H===!0?i.vertexAttribIPointer(B,O,I,G,J):i.vertexAttribPointer(B,O,I,k,G,J)}function w(B,O,I,k){_();let G=k.attributes,J=I.getAttributes(),H=O.defaultAttributeValues;for(let K in J){let W=J[K];if(W.location>=0){let j=G[K];if(j===void 0&&(K==="instanceMatrix"&&B.instanceMatrix&&(j=B.instanceMatrix),K==="instanceColor"&&B.instanceColor&&(j=B.instanceColor)),j!==void 0){let Ae=j.normalized,xe=j.itemSize,Ve=e.get(j);if(Ve===void 0)continue;let Z=Ve.buffer,he=Ve.type,ve=Ve.bytesPerElement,we=he===i.INT||he===i.UNSIGNED_INT||j.gpuType===ra;if(j.isInterleavedBufferAttribute){let pe=j.data,Be=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,ut=j.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Ce=0;Ce<W.locationSize;Ce++)h(W.location+Ce,pe.meshPerAttribute);B.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Ce=0;Ce<W.locationSize;Ce++)p(W.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ce=0;Ce<W.locationSize;Ce++)R(W.location+Ce,xe/W.locationSize,he,Ae,Be*ve,(ut+xe/W.locationSize*Ce)*ve,we)}else{if(j.isInstancedBufferAttribute){for(let pe=0;pe<W.locationSize;pe++)h(W.location+pe,j.meshPerAttribute);B.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let pe=0;pe<W.locationSize;pe++)p(W.location+pe);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let pe=0;pe<W.locationSize;pe++)R(W.location+pe,xe/W.locationSize,he,Ae,xe*ve,xe/W.locationSize*pe*ve,we)}}else if(H!==void 0){let Ae=H[K];if(Ae!==void 0)switch(Ae.length){case 2:i.vertexAttrib2fv(W.location,Ae);break;case 3:i.vertexAttrib3fv(W.location,Ae);break;case 4:i.vertexAttrib4fv(W.location,Ae);break;default:i.vertexAttrib1fv(W.location,Ae)}}}}S()}function T(){D();for(let B in n){let O=n[B];for(let I in O){let k=O[I];for(let G in k){let J=k[G];for(let H in J)u(J[H].object),delete J[H];delete k[G]}}delete n[B]}}function M(B){if(n[B.id]===void 0)return;let O=n[B.id];for(let I in O){let k=O[I];for(let G in k){let J=k[G];for(let H in J)u(J[H].object),delete J[H];delete k[G]}}delete n[B.id]}function d(B){for(let O in n){let I=n[O];for(let k in I){let G=I[k];if(G[B.id]===void 0)continue;let J=G[B.id];for(let H in J)u(J[H].object),delete J[H];delete G[B.id]}}}function y(B){for(let O in n){let I=n[O],k=B.isInstancedMesh===!0?B.id:0,G=I[k];if(G!==void 0){for(let J in G){let H=G[J];for(let K in H)u(H[K].object),delete H[K];delete G[J]}delete I[k],Object.keys(I).length===0&&delete n[O]}}}function D(){C(),a=!0,s!==r&&(s=r,f(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:d,initAttributes:_,enableAttribute:p,disableUnusedAttributes:S}}function gm(i,e,t){let n;function r(l){n=l}function s(l,f){i.drawArrays(n,l,f),t.update(f,n,1)}function a(l,f,u){u!==0&&(i.drawArraysInstanced(n,l,f,u),t.update(f,n,u))}function o(l,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,u);let c=0;for(let A=0;A<u;A++)c+=f[A];t.update(c,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function vm(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(d){return!(d!==un&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let y=d===fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Lt&&d!==Kt&&!y&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp",u=l(f);u!==f&&(Ee("WebGLRenderer:",f,"not supported, using",u,"instead."),f=u);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&Ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&Ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let A=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:f,logarithmicDepthBuffer:c,reversedDepthBuffer:m,maxTextures:A,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:S,maxVaryings:R,maxFragmentUniforms:w,maxSamples:T,samples:M}}function _m(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Ot,o=new Le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,c){let A=m.length!==0||c||n!==0||r;return r=c,n=m.length,A},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,c){t=u(m,c,0)},this.setState=function(m,c,A){let x=m.clippingPlanes,_=m.clipIntersection,p=m.clipShadows,h=i.get(m);if(!r||x===null||x.length===0||s&&!p)s?u(null):f();else{let S=s?0:n,R=S*4,w=h.clippingState||null;l.value=w,w=u(x,c,R,A);for(let T=0;T!==R;++T)w[T]=t[T];h.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function f(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(m,c,A,x){let _=m!==null?m.length:0,p=null;if(_!==0){if(p=l.value,x!==!0||p===null){let h=A+_*4,S=c.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<h)&&(p=new Float32Array(h));for(let R=0,w=A;R!==_;++R,w+=4)a.copy(m[R]).applyMatrix4(S,o),a.normal.toArray(p,w),p[w+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var Qu=256,ym=3,Sm=20,Ac=256,xc=16,Mm=3,bm=new F,wm=new ze,qa=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wa(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=bm}=s,l=this._renderer;this._setSize(a);let f=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,c=l.autoClearColor,A=l.autoClearDepth,x=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(wm));let p=new Hi(n,r,u);return p.position.copy(o),p.update(l,e),l.autoClear=m,l.autoClearColor=c,l.autoClearDepth=A,l.autoClearStencil=x,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(f,t)),this._applyPMREM(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Qu,Va(e))}_fromTexture(e,t){e.mapping===kn||e.mapping===jn?this._setSize(e.image.length===0?Qu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Xa(e,!1,!1),n=Math.log2(e)-ym;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xa(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Tm(),this._integrationMaterial=Em());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/xc);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Mm)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Ac*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Cm());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function Tm(){return Yi("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ac}u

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
	`)}function Em(){return Yi("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xc}},`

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
	`)}function Cm(){return Yi("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sm}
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
	`)}function Rm(i){let e=new WeakMap,t=new WeakMap,n=null;function r(c,A=!1){return c==null?null:A?a(c):s(c)}function s(c){if(c&&c.isTexture){let A=c.mapping;if(A===Cr||A===Rr)if(e.has(c)){let x=e.get(c).texture;return o(x,c.mapping)}else{let x=c.image;if(x&&x.height>0){let _=new kr(x.height);return _.fromEquirectangularTexture(i,c),e.set(c,_),c.addEventListener("dispose",f),o(_.texture,c.mapping)}else return null}}return c}function a(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let A=c.mapping,x=A===Cr||A===Rr,_=A===kn||A===jn;if(x||_){let p=t.get(c),h=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==h)return n===null&&(n=new qa(i)),p=x?n.fromEquirectangular(c,p):n.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),p.texture;if(p!==void 0)return p.texture;{let S=c.image;return x&&S&&S.height>0||_&&S&&l(S)?(n===null&&(n=new qa(i)),p=x?n.fromEquirectangular(c):n.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),c.addEventListener("dispose",u),p.texture):null}}}return c}function o(c,A){return A===Cr?c.mapping=kn:A===Rr&&(c.mapping=jn),c}function l(c){let A=0,x=6;for(let _=0;_<x;_++)c[_]!==void 0&&A++;return A===x}function f(c){let A=c.target;A.removeEventListener("dispose",f);let x=e.get(A);x!==void 0&&(e.delete(A),x.dispose())}function u(c){let A=c.target;A.removeEventListener("dispose",u);let x=t.get(A);x!==void 0&&(t.delete(A),x.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:m}}function Pm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&xn("WebGLRenderer: "+n+" extension not supported."),r}}}function Im(i,e,t,n){let r={},s=new WeakMap,a=new FinalizationRegistry(x=>delete r[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let p in x.attributes)e.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete r[x.id],a.unregister(x);let _=s.get(x);_&&(e.remove(_),s.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function f(x,_){return r[_.id]!==void 0||(_.addEventListener("dispose",o),r[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(x){let _=x.attributes;for(let p in _)e.update(_[p],i.ARRAY_BUFFER)}function m(x){let _=x.index,p=x.attributes.position,h=0;if(p===void 0)return;let S=_!==null?_.count:p.count-1,R=p.count>=65535?dr:cr,w=new R(Math.ceil(S/3)*6,1),T=w.array;if(_!==null){let d=_.array;h=_.version;for(let y=0,D=0;y<S;y+=3){let C=d[y+0],B=d[y+1],O=d[y+2];T[D++]=C,T[D++]=B,T[D++]=B,T[D++]=O,T[D++]=O,T[D++]=C}}else{h=p.version;for(let d=0,y=0;d<S;d+=3){let D=d+0,C=d+1,B=d+2;T[y++]=D,T[y++]=C,T[y++]=C,T[y++]=B,T[y++]=B,T[y++]=D}}w.version=h;let M=s.get(x);M&&e.remove(M),s.set(x,w)}function c(x){let _=s.get(x);if(_){let p=x.index;p!==null&&_.version<p.version&&m(x)}else m(x);return s.get(x)}function A(){for(let x in r){let _=r[x].deref();_!==void 0&&l(_)}}return{get:f,update:u,getWireframeAttribute:c,dispose:A}}function Lm(i,e,t){let n;function r(m){n=m}let s,a;function o(m){s=m.type,a=m.bytesPerElement}function l(m,c){i.drawElements(n,c,s,m*a),t.update(c,n,1)}function f(m,c,A){A!==0&&(i.drawElementsInstanced(n,c,s,m*a,A),t.update(c,n,A))}function u(m,c,A){if(A===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,s,m,0,A);let _=0;for(let p=0;p<A;p++)_+=c[p];t.update(_,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=f,this.renderMultiDraw=u}function Dm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:Te("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Bm(i,e,t){let n=new WeakMap,r=new $e;function s(a,o,l){let f=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=u!==void 0?u.length:0,c=n.get(o);if(c===void 0||c.count!==m){let D=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",D)};c!==void 0&&c.texture.dispose();let A=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],R=0;A===!0&&(R=1),x===!0&&(R=2),_===!0&&(R=3);let w=o.attributes.position.count*R,T=1;w>e.maxTextureSize&&(T=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let M=new Float32Array(w*T*4*m),d=new lr(M,w,T,m);d.type=Kt,d.needsUpdate=!0;let y=R*4;for(let C=0;C<m;C++){let B=p[C],O=h[C],I=S[C],k=w*T*4*C;for(let G=0;G<B.count;G++){let J=G*y;A===!0&&(r.fromBufferAttribute(B,G),M[k+J+0]=r.x,M[k+J+1]=r.y,M[k+J+2]=r.z,M[k+J+3]=0),x===!0&&(r.fromBufferAttribute(O,G),M[k+J+4]=r.x,M[k+J+5]=r.y,M[k+J+6]=r.z,M[k+J+7]=0),_===!0&&(r.fromBufferAttribute(I,G),M[k+J+8]=r.x,M[k+J+9]=r.y,M[k+J+10]=r.z,M[k+J+11]=I.itemSize===4?r.w:1)}}c={count:m,texture:d,size:new Oe(w,T)},n.set(o,c),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let A=0;for(let _=0;_<f.length;_++)A+=f[_];let x=o.morphTargetsRelative?1:1-A;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",f)}l.getUniforms().setValue(i,"morphTargetsTexture",c.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:s}}function Fm(i,e,t,n,r){let s=new WeakMap;function a(f){let u=r.render.frame,m=f.geometry,c=e.get(f,m);if(s.get(c)!==u&&(e.update(c),s.set(c,u)),f.isInstancedMesh&&(f.hasEventListener("dispose",l)===!1&&f.addEventListener("dispose",l),s.get(f)!==u&&(t.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,i.ARRAY_BUFFER),s.set(f,u))),f.isSkinnedMesh){let A=f.skeleton;s.get(A)!==u&&(A.update(),s.set(A,u))}return c}function o(){s=new WeakMap}function l(f){let u=f.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Nm={[jo]:"LINEAR_TONE_MAPPING",[$o]:"REINHARD_TONE_MAPPING",[el]:"CINEON_TONE_MAPPING",[tl]:"ACES_FILMIC_TONE_MAPPING",[il]:"AGX_TONE_MAPPING",[rl]:"NEUTRAL_TONE_MAPPING",[nl]:"CUSTOM_TONE_MAPPING"};function Um(i,e,t,n,r,s){let a=new zt(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,f=null,u=new Qt;u.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ht([0,2,0,0,2,0],2));let m=new Hs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Vt(u,m),A=new ci(-1,1,1,-1,0,1),x=null,_=null,p=!1,h,S=null,R=[],w=!1,T=performance.now();this.setSize=function(M,d){a.setSize(M,d),o!==null&&o.setSize(M,d),l!==null&&l.setSize(M,d);for(let y=0;y<R.length;y++){let D=R[y];D.setSize&&D.setSize(M,d)}},this.setEffects=function(M){R=M,w=R.length>0&&R[0].isRenderPass===!0;let d=a.width,y=a.height;R.length>0&&o===null&&(o=new zt(d,y,{type:fn,depthBuffer:!1,stencilBuffer:!1}),l=new zt(d,y,{type:fn,depthBuffer:!1,stencilBuffer:!1}));let D=r===!0&&R.some(C=>C.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&f===null&&(f=new On(d,y),s===!0&&(f.format=Tn,f.type=Ai)),a.dispose(),a.depthTexture=D?f:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let C=0;C<R.length;C++){let B=R[C];B.setSize&&B.setSize(d,y),D&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(f)}},this.begin=function(M,d){if(p||M.toneMapping===wn&&R.length===0)return!1;if(S=d,d!==null){let y=d.width,D=d.height;(a.width!==y||a.height!==D)&&this.setSize(y,D)}return w===!1&&M.setRenderTarget(a),h=M.toneMapping,M.toneMapping=wn,!0},this.hasRenderPass=function(){return w},this.end=function(M){M.toneMapping=h,p=!0;let d=performance.now(),y=(d-T)/1e3;T=d;let D=a,C=o;for(let B=0;B<R.length;B++){let O=R[B];O.enabled!==!1&&(O.render(M,C,D,y),O.needsSwap!==!1&&(D=C,C=C===o?l:o))}if(x!==M.outputColorSpace||_!==M.toneMapping){x=M.outputColorSpace,_=M.toneMapping,m.defines={},We.getTransfer(x)===Ze&&(m.defines.SRGB_TRANSFER="");let B=Nm[_];B&&(m.defines[B]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=D.texture,M.setRenderTarget(S),M.render(c,A),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f!==null&&f.dispose(),u.dispose(),m.dispose()}}var gc=new Rt,vc=new On(1,1),_c=new Ar(1),yc=new lr,Sc=new Fs,Mc=new pr,Ku=[],ju=[],$u=new Float32Array(16),ec=new Float32Array(9),tc=new Float32Array(4);function Zi(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Ku[r];if(s===void 0&&(s=new Float32Array(r),Ku[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function At(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Za(i,e){let t=ju[e];t===void 0&&(t=new Int32Array(e),ju[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Om(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2fv(this.addr,e),xt(t,e)}}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;i.uniform3fv(this.addr,e),xt(t,e)}}function Vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4fv(this.addr,e),xt(t,e)}}function Hm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xt(t,e)}else{if(At(t,n))return;tc.set(n),i.uniformMatrix2fv(this.addr,!1,tc),xt(t,n)}}function Gm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xt(t,e)}else{if(At(t,n))return;ec.set(n),i.uniformMatrix3fv(this.addr,!1,ec),xt(t,n)}}function Wm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xt(t,e)}else{if(At(t,n))return;$u.set(n),i.uniformMatrix4fv(this.addr,!1,$u),xt(t,n)}}function Xm(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2iv(this.addr,e),xt(t,e)}}function Ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3iv(this.addr,e),xt(t,e)}}function Zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4iv(this.addr,e),xt(t,e)}}function Jm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2uiv(this.addr,e),xt(t,e)}}function Km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3uiv(this.addr,e),xt(t,e)}}function jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4uiv(this.addr,e),xt(t,e)}}function Ja(i){return i.version===0&&(i.compareFunction=Al,i.needsUpdate=!0),i}function $m(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Ja(vc):s=gc,t.setTexture2D(e||s,r)}function eA(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Sc,r)}function tA(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Ja(_c):s=Mc,t.setTextureCube(e||s,r)}function nA(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||yc,r)}function iA(i){switch(i){case 5126:return Om;case 35664:return km;case 35665:return zm;case 35666:return Vm;case 35674:return Hm;case 35675:return Gm;case 35676:return Wm;case 5124:case 35670:return Xm;case 35667:case 35671:return qm;case 35668:case 35672:return Ym;case 35669:case 35673:return Zm;case 5125:return Jm;case 36294:return Qm;case 36295:return Km;case 36296:return jm;case 35678:case 36198:case 36298:case 36306:case 35682:return $m;case 35679:case 36299:case 36307:return eA;case 35680:case 36300:case 36308:case 36293:return tA;case 36289:case 36303:case 36311:case 36292:return nA}}function rA(i,e){i.uniform1fv(this.addr,e)}function sA(i,e){let t=Zi(e,this.size,2);i.uniform2fv(this.addr,t)}function aA(i,e){let t=Zi(e,this.size,3);i.uniform3fv(this.addr,t)}function oA(i,e){let t=Zi(e,this.size,4);i.uniform4fv(this.addr,t)}function lA(i,e){let t=Zi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function fA(i,e){let t=Zi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function uA(i,e){let t=Zi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function cA(i,e){i.uniform1iv(this.addr,e)}function dA(i,e){i.uniform2iv(this.addr,e)}function hA(i,e){i.uniform3iv(this.addr,e)}function pA(i,e){i.uniform4iv(this.addr,e)}function mA(i,e){i.uniform1uiv(this.addr,e)}function AA(i,e){i.uniform2uiv(this.addr,e)}function xA(i,e){i.uniform3uiv(this.addr,e)}function gA(i,e){i.uniform4uiv(this.addr,e)}function vA(i,e,t){let n=this.cache,r=e.length,s=Za(t,r);At(n,s)||(i.uniform1iv(this.addr,s),xt(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ja(vc):a=gc;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function _A(i,e,t){let n=this.cache,r=e.length,s=Za(t,r);At(n,s)||(i.uniform1iv(this.addr,s),xt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Sc,s[a])}function yA(i,e,t){let n=this.cache,r=e.length,s=Za(t,r);At(n,s)||(i.uniform1iv(this.addr,s),xt(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ja(_c):a=Mc;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function SA(i,e,t){let n=this.cache,r=e.length,s=Za(t,r);At(n,s)||(i.uniform1iv(this.addr,s),xt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||yc,s[a])}function MA(i){switch(i){case 5126:return rA;case 35664:return sA;case 35665:return aA;case 35666:return oA;case 35674:return lA;case 35675:return fA;case 35676:return uA;case 5124:case 35670:return cA;case 35667:case 35671:return dA;case 35668:case 35672:return hA;case 35669:case 35673:return pA;case 5125:return mA;case 36294:return AA;case 36295:return xA;case 36296:return gA;case 35678:case 36198:case 36298:case 36306:case 35682:return vA;case 35679:case 36299:case 36307:return _A;case 35680:case 36300:case 36308:case 36293:return yA;case 36289:case 36303:case 36311:case 36292:return SA}}var El=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=iA(t.type)}},Cl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=MA(t.type)}},Rl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},bl=/(\w+)(\])?(\[|\.)?/g;function nc(i,e){i.seq.push(e),i.map[e.id]=e}function bA(i,e,t){let n=i.name,r=n.length;for(bl.lastIndex=0;;){let s=bl.exec(n),a=bl.lastIndex,o=s[1],l=s[2]==="]",f=s[3];if(l&&(o=o|0),f===void 0||f==="["&&a+2===r){nc(t,f===void 0?new El(o,i,e):new Cl(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new Rl(o),nc(t,m)),t=m}}}var qi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);bA(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function ic(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var wA=37297,TA=0;function EA(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var rc=new Le;function CA(i){We._getMatrix(rc,We.workingColorSpace,i);let e=`mat3( ${rc.elements.map(t=>t.toFixed(4))} )`;switch(We.getTransfer(i)){case ar:return[e,"LinearTransferOETF"];case Ze:return[e,"sRGBTransferOETF"];default:return Ee("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function sc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+EA(i.getShaderSource(e),o)}else return s}function RA(i,e){let t=CA(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var PA={[jo]:"Linear",[$o]:"Reinhard",[el]:"Cineon",[tl]:"ACESFilmic",[il]:"AgX",[rl]:"Neutral",[nl]:"Custom"};function IA(i,e){let t=PA[e];return t===void 0?(Ee("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ga=new F;function LA(){We.getLuminanceCoefficients(Ga);let i=Ga.x.toFixed(4),e=Ga.y.toFixed(4),t=Ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function DA(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function BA(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function FA(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Or(i){return i!==""}function ac(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function oc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var NA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pl(i){return i.replace(NA,UA)}function UA(i,e){let t=Ue[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Pl(t)}var OA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lc(i){return i.replace(OA,kA)}function kA(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function fc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var zA={[di]:"SHADOWMAP_TYPE_PCF",[Gi]:"SHADOWMAP_TYPE_VSM"};function VA(i){return zA[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var HA={[jn]:"ENVMAP_MODE_REFRACTION"};function GA(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":HA[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var WA={[Ko]:"ENVMAP_BLENDING_MULTIPLY",[Eu]:"ENVMAP_BLENDING_MIX",[Cu]:"ENVMAP_BLENDING_ADD"};function XA(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":WA[i.combine]||"ENVMAP_BLENDING_NONE"}function qA(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=VA(t),f=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=GA(t),m=XA(t),c=DA(t),A=BA(s),x=r.createProgram(),_,p,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(Or).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(Or).join(`
`),p.length>0&&(p+=`
`)):(_=[fc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),p=[fc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wn?"#define TONE_MAPPING":"",t.toneMapping!==wn?Ue.tonemapping_pars_fragment:"",t.toneMapping!==wn?IA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ue.colorspace_pars_fragment,RA("linearToOutputTexel",t.outputColorSpace),LA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Or).join(`
`)),a=Pl(a),a=ac(a,t),a=oc(a,t),o=Pl(o),o=ac(o,t),o=oc(o,t),a=lc(a),o=lc(o),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,_=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=h+_+a,R=h+p+o,w=ic(r,r.VERTEX_SHADER,S),T=ic(r,r.FRAGMENT_SHADER,R);r.attachShader(x,w),r.attachShader(x,T),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function M(C){if(i.debug.checkShaderErrors){let B=r.getProgramInfoLog(x)||"",O=r.getShaderInfoLog(w)||"",I=r.getShaderInfoLog(T)||"",k=B.trim(),G=O.trim(),J=I.trim(),H=!0,K=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,w,T);else{let W=sc(r,w,"vertex"),j=sc(r,T,"fragment");Te("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+W+`
`+j)}else k!==""?Ee("WebGLProgram: Program Info Log:",k):(G===""||J==="")&&(K=!1);K&&(C.diagnostics={runnable:H,programLog:k,vertexShader:{log:G,prefix:_},fragmentShader:{log:J,prefix:p}})}r.deleteShader(w),r.deleteShader(T),d=new qi(r,x),y=FA(r,x)}let d;this.getUniforms=function(){return d===void 0&&M(this),d};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(x,wA)),D},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=TA++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=T,this}var YA=0,Il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ll(e),t.set(e,n)),n}},Ll=class{constructor(e){this.id=YA++,this.code=e,this.usedTimes=0}};function ZA(i){return i===$n||i===Br||i===Fr}function JA(i,e,t,n,r,s){let a=new Oi,o=new Il,l=new Set,f=[],u=new Map,m=n.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(d){return l.add(d),d===0?"uv":`uv${d}`}function x(d,y,D,C,B,O){let I=C.fog,k=B.geometry,G=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?C.environment:null,J=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,H=e.get(d.envMap||G,J),K=c[d.type],W=n.precision;d.precision!==null&&(W=n.getMaxPrecision(d.precision),W!==d.precision&&Ee("WebGLProgram.getParameters:",d.precision,"not supported, using",W,"instead."));let j=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ae=j!==void 0?j.length:0,xe=0;k.morphAttributes.position!==void 0&&(xe=1),k.morphAttributes.normal!==void 0&&(xe=2),k.morphAttributes.color!==void 0&&(xe=3);let Ve,Z,he,ve;if(K){let ce=Cn[K];Ve=ce.vertexShader,Z=ce.fragmentShader}else{Ve=d.vertexShader,Z=d.fragmentShader;let ce=o.getVertexShaderStage(d),Ne=o.getFragmentShaderStage(d);o.update(d,ce,Ne),he=ce.id,ve=Ne.id}let we=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Be=B.isInstancedMesh===!0,ut=B.isBatchedMesh===!0,Ce=!!d.map,Je=!!d.matcap,nt=!!H,He=nt&&H.isPMREMTexture===!0,vt=!!d.aoMap,lt=!!d.lightMap,Gt=!!d.bumpMap&&d.wireframe===!1,it=!!d.normalMap,en=!!d.displacementMap,_t=!!d.emissiveMap,Bt=!!d.metalnessMap,Wt=!!d.roughnessMap,Xt=d.anisotropy>0,L=d.clearcoat>0,qt=d.diffuseRoughness>0,rt=d.dispersion>0,st=d.retroreflectivity>0,se=d.iridescence>0,pt=d.sheen>0,Re=d.transmission>0,De=Xt&&!!d.anisotropyMap,b=L&&!!d.clearcoatMap,g=L&&!!d.clearcoatNormalMap,N=L&&!!d.clearcoatRoughnessMap,$=qt&&!!d.diffuseRoughnessMap,Q=se&&!!d.iridescenceMap,ie=se&&!!d.iridescenceThicknessMap,ae=pt&&!!d.sheenColorMap,q=pt&&!!d.sheenRoughnessMap,Y=!!d.specularMap,re=!!d.specularColorMap,ge=!!d.specularIntensityMap,E=Re&&!!d.transmissionMap,X=Re&&!!d.thicknessMap,ee=!!d.gradientMap,ne=!!d.alphaMap,fe=d.alphaTest>0,ue=!!d.alphaHash,Pe=!!d.extensions,te=wn;d.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(te=i.toneMapping);let Fe=He?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Me={shaderID:K,shaderType:d.type,shaderName:d.name,vertexShader:Ve,fragmentShader:Z,defines:d.defines,customVertexShaderID:he,customFragmentShaderID:ve,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:W,batching:ut,batchingColor:ut&&B._colorsTexture!==null,instancing:Be,instancingColor:Be&&B.instanceColor!==null,instancingMorph:Be&&B.morphTexture!==null,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:We.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Ce,matcap:Je,envMap:nt,envMapMode:nt&&H.mapping,envMapPMREM:He,envMapMaxLod:He?Fe.length-1:null,envMapSize:He?Fe[0].width:null,aoMap:vt,lightMap:lt,bumpMap:Gt,normalMap:it,displacementMap:en,emissiveMap:_t,normalMapObjectSpace:it&&d.normalMapType===Iu,normalMapTangentSpace:it&&d.normalMapType===za,packedNormalMap:it&&d.normalMapType===za&&ZA(d.normalMap.format),metalnessMap:Bt,roughnessMap:Wt,anisotropy:Xt,anisotropyMap:De,clearcoat:L,clearcoatMap:b,clearcoatNormalMap:g,clearcoatRoughnessMap:N,diffuseRoughness:qt,diffuseRoughnessMap:$,dispersion:rt,retroreflection:st,iridescence:se,iridescenceMap:Q,iridescenceThicknessMap:ie,sheen:pt,sheenColorMap:ae,sheenRoughnessMap:q,specularMap:Y,specularColorMap:re,specularIntensityMap:ge,transmission:Re,transmissionMap:E,thicknessMap:X,gradientMap:ee,opaque:d.transparent===!1&&d.blending===Wi&&d.alphaToCoverage===!1,alphaMap:ne,alphaTest:fe,alphaHash:ue,combine:d.combine,mapUv:Ce&&A(d.map.channel),aoMapUv:vt&&A(d.aoMap.channel),lightMapUv:lt&&A(d.lightMap.channel),bumpMapUv:Gt&&A(d.bumpMap.channel),normalMapUv:it&&A(d.normalMap.channel),displacementMapUv:en&&A(d.displacementMap.channel),emissiveMapUv:_t&&A(d.emissiveMap.channel),metalnessMapUv:Bt&&A(d.metalnessMap.channel),roughnessMapUv:Wt&&A(d.roughnessMap.channel),anisotropyMapUv:De&&A(d.anisotropyMap.channel),clearcoatMapUv:b&&A(d.clearcoatMap.channel),clearcoatNormalMapUv:g&&A(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&A(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$&&A(d.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&A(d.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&A(d.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&A(d.sheenColorMap.channel),sheenRoughnessMapUv:q&&A(d.sheenRoughnessMap.channel),specularMapUv:Y&&A(d.specularMap.channel),specularColorMapUv:re&&A(d.specularColorMap.channel),specularIntensityMapUv:ge&&A(d.specularIntensityMap.channel),transmissionMapUv:E&&A(d.transmissionMap.channel),thicknessMapUv:X&&A(d.thicknessMap.channel),alphaMapUv:ne&&A(d.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(it||Xt),vertexNormals:!!k.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!k.attributes.uv&&(Ce||ne),fog:!!I,useFog:d.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||k.attributes.normal===void 0&&it===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:pe,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:xe,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(ce=>ce.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Ce&&d.map.isVideoTexture===!0&&We.getTransfer(d.map.colorSpace)===Ze,decodeVideoTextureEmissive:_t&&d.emissiveMap.isVideoTexture===!0&&We.getTransfer(d.emissiveMap.colorSpace)===Ze,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===bn,flipSided:d.side===It,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Pe&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&d.extensions.multiDraw===!0||ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function _(d){let y=[];if(d.shaderID?y.push(d.shaderID):(y.push(d.customVertexShaderID),y.push(d.customFragmentShaderID)),d.defines!==void 0)for(let D in d.defines)y.push(D),y.push(d.defines[D]);return d.isRawShaderMaterial===!1&&(p(y,d),h(y,d)),y.push(d.customProgramCacheKey),y.join()}function p(d,y){d.push(y.precision),d.push(y.outputColorSpace),d.push(y.envMapMode),d.push(y.envMapPMREM),d.push(y.envMapMaxLod),d.push(y.envMapSize),d.push(y.mapUv),d.push(y.alphaMapUv),d.push(y.lightMapUv),d.push(y.aoMapUv),d.push(y.bumpMapUv),d.push(y.normalMapUv),d.push(y.displacementMapUv),d.push(y.emissiveMapUv),d.push(y.metalnessMapUv),d.push(y.roughnessMapUv),d.push(y.anisotropyMapUv),d.push(y.clearcoatMapUv),d.push(y.clearcoatNormalMapUv),d.push(y.clearcoatRoughnessMapUv),d.push(y.diffuseRoughnessMapUv),d.push(y.iridescenceMapUv),d.push(y.iridescenceThicknessMapUv),d.push(y.sheenColorMapUv),d.push(y.sheenRoughnessMapUv),d.push(y.specularMapUv),d.push(y.specularColorMapUv),d.push(y.specularIntensityMapUv),d.push(y.transmissionMapUv),d.push(y.thicknessMapUv),d.push(y.combine),d.push(y.fogExp2),d.push(y.sizeAttenuation),d.push(y.morphTargetsCount),d.push(y.numSunLights),d.push(y.numDirLights),d.push(y.numPointLights),d.push(y.numSpotLights),d.push(y.numSpotLightMaps),d.push(y.numHemiLights),d.push(y.numRectAreaLights),d.push(y.numSunLightShadows),d.push(y.numDirLightShadows),d.push(y.numPointLightShadows),d.push(y.numSpotLightShadows),d.push(y.numSpotLightShadowsWithMaps),d.push(y.numLightProbeGrids),d.push(y.shadowMapType),d.push(y.toneMapping),d.push(y.numClippingPlanes),d.push(y.numClipIntersection),d.push(y.depthPacking)}function h(d,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function S(d){let y=c[d.type],D;if(y){let C=Cn[y];D=Wu.clone(C.uniforms)}else D=d.uniforms;return D}function R(d,y){let D=u.get(y);return D!==void 0?++D.usedTimes:(D=new qA(i,y,d,r),f.push(D),u.set(y,D)),D}function w(d){if(--d.usedTimes===0){let y=f.indexOf(d);f[y]=f[f.length-1],f.pop(),u.delete(d.cacheKey),d.destroy()}}function T(d){o.remove(d)}function M(){o.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:S,acquireProgram:R,releaseProgram:w,releaseShaderCache:T,programs:f,dispose:M}}function QA(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function KA(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function uc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function cc(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(c){let A=0;return c.isInstancedMesh&&(A+=2),c.isSkinnedMesh&&(A+=1),A}function o(c,A,x,_,p,h){let S=i[e];return S===void 0?(S={id:c.id,object:c,geometry:A,material:x,materialVariant:a(c),groupOrder:_,renderOrder:c.renderOrder,z:p,group:h},i[e]=S):(S.id=c.id,S.object=c,S.geometry=A,S.material=x,S.materialVariant=a(c),S.groupOrder=_,S.renderOrder=c.renderOrder,S.z=p,S.group=h),e++,S}function l(c,A,x,_,p,h,S){S.reversedDepth===!0&&(p=-p);let R=o(c,A,x,_,p,h);x.transmission>0?n.push(R):x.transparent===!0?r.push(R):t.push(R)}function f(c,A,x,_,p,h){let S=o(c,A,x,_,p,h);x.transmission>0?n.unshift(S):x.transparent===!0?r.unshift(S):t.unshift(S)}function u(c,A){t.length>1&&t.sort(c||KA),n.length>1&&n.sort(A||uc),r.length>1&&r.sort(A||uc)}function m(){for(let c=e,A=i.length;c<A;c++){let x=i[c];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:f,finish:m,sort:u}}function jA(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new cc,i.set(n,[a])):r>=s.length?(a=new cc,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function $A(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new ze};break;case"SpotLight":t={position:new F,direction:new F,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function ex(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var tx=0;function nx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ix(i){let e=new $A,t=ex(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new F,s=new je,a=new je;function o(f){let u=0,m=0,c=0,A=0,x=0,_=0,p=0,h=0,S=0,R=0,w=0,T=0,M=0,d=0,y=0,D=0;f.sort(nx);for(let B=0,O=f.length;B<O;B++){let I=f[B],k=I.color,G=I.intensity,J=I.distance,H=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===$n?H=I.shadow.map.texture:H=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=k.r*G,m+=k.g*G,c+=k.b*G;else if(I.isSunLight){let K=e.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,j=t.get(I);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[x]=j,n.sunShadowMap[x]=H;let Ae=W.getViewportCount();for(let xe=0;xe<Ae;xe++)n.sunShadowMatrix[_+xe]=W.getMatrix(xe),n.sunShadowCascade[_+xe]=W._cascadeData[xe];_+=Ae,x++}n.sun[A]=K,A++}else if(I.isDirectionalLight){let K=e.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,j=t.get(I);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=I.shadow.matrix,T++}n.directional[p]=K,p++}else if(I.isSpotLight){let K=e.get(I);K.position.setFromMatrixPosition(I.matrixWorld),K.color.copy(k).multiplyScalar(G),K.distance=J,K.coneCos=Math.cos(I.angle),K.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),K.decay=I.decay,n.spot[S]=K;let W=I.shadow;if(I.map&&(n.spotLightMap[y]=I.map,y++,W.updateMatrices(I),I.castShadow&&D++),n.spotLightMatrix[S]=W.matrix,I.castShadow){let j=t.get(I);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.spotShadow[S]=j,n.spotShadowMap[S]=H,d++}S++}else if(I.isRectAreaLight){let K=e.get(I);K.color.copy(k).multiplyScalar(G),K.halfWidth.set(I.width*.5,0,0),K.halfHeight.set(0,I.height*.5,0),n.rectArea[R]=K,R++}else if(I.isPointLight){let K=e.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),K.distance=I.distance,K.decay=I.decay,I.castShadow){let W=I.shadow,j=t.get(I);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,n.pointShadow[h]=j,n.pointShadowMap[h]=H,n.pointShadowMatrix[h]=I.shadow.matrix,M++}n.point[h]=K,h++}else if(I.isHemisphereLight){let K=e.get(I);K.skyColor.copy(I.color).multiplyScalar(G),K.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[w]=K,w++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=m,n.ambient[2]=c;let C=n.hash;(C.sunLength!==A||C.directionalLength!==p||C.pointLength!==h||C.spotLength!==S||C.rectAreaLength!==R||C.hemiLength!==w||C.numSunShadows!==x||C.numDirectionalShadows!==T||C.numPointShadows!==M||C.numSpotShadows!==d||C.numSpotMaps!==y)&&(n.sun.length=A,n.directional.length=p,n.spot.length=S,n.rectArea.length=R,n.point.length=h,n.hemi.length=w,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+y-D,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=D,C.sunLength=A,C.directionalLength=p,C.pointLength=h,C.spotLength=S,C.rectAreaLength=R,C.hemiLength=w,C.numSunShadows=x,C.numDirectionalShadows=T,C.numPointShadows=M,C.numSpotShadows=d,C.numSpotMaps=y,n.version=tx++)}function l(f,u){let m=0,c=0,A=0,x=0,_=0,p=0,h=u.matrixWorldInverse;for(let S=0,R=f.length;S<R;S++){let w=f[S];if(w.isSunLight){let T=n.sun[m];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(h),m++}else if(w.isDirectionalLight){let T=n.directional[c];T.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(h),c++}else if(w.isSpotLight){let T=n.spot[x];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(h),T.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(h),x++}else if(w.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(h),a.identity(),s.copy(w.matrixWorld),s.premultiply(h),a.extractRotation(s),T.halfWidth.set(w.width*.5,0,0),T.halfHeight.set(0,w.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){let T=n.point[A];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(h),A++}else if(w.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(h),p++}}}return{setup:o,setupView:l,state:n}}function dc(i){let e=new ix(i),t=[],n=[],r=[];function s(m){u.camera=m,t.length=0,n.length=0,r.length=0}function a(m){m.isLightProbeGrid?r.push(m):t.push(m)}function o(m){n.push(m)}function l(){e.setup(t),r.sort((m,c)=>m.priority-c.priority||m.id-c.id)}function f(m){e.setupView(t,m)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:f,pushLight:a,pushShadow:o}}function rx(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new dc(i),e.set(r,[o])):s>=a.length?(o=new dc(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ax=`uniform sampler2D shadow_pass;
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
}`,ox=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],lx=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],hc=new je,Ur=new F,wl=new F;function fx(i,e,t){let n=new Yn,r=new Oe,s=new Oe,a=new $e,o=new Gs,l=new Ws,f={},u=t.maxTextureSize,m={[Kn]:It,[It]:Kn,[bn]:bn},c=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:sx,fragmentShader:ax}),A=c.clone();A.defines.HORIZONTAL_PASS=1;let x=new Qt;x.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Vt(x,c),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=di;let h=this.type;this.render=function(M,d,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===lu&&(Ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=di);let D=i.getRenderTarget(),C=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),O=i.state;O.setBlending(hi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let I=h!==this.type;I&&d.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(G=>G.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,G=M.length;k<G;k++){let J=M[k],H=J.shadow;if(H===void 0){Ee("WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let K=H.getFrameExtents();r.multiply(K),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/K.x),r.x=s.x*K.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/K.y),r.y=s.y*K.y,H.mapSize.y=s.y));let W=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=W,H.map===null||I===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Gi){if(J.isPointLight){Ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new zt(r.x,r.y,{format:$n,type:fn,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),H.map.texture.name=J.name+".shadowMap",H.map.depthTexture=new On(r.x,r.y,Kt),H.map.depthTexture.name=J.name+".shadowMapDepth",H.map.depthTexture.format=vn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=at,H.map.depthTexture.magFilter=at}else J.isPointLight?(H.map=new kr(r.x),H.map.depthTexture=new Ar(r.x,ln)):(H.map=new zt(r.x,r.y),H.map.depthTexture=new On(r.x,r.y,ln)),H.map.depthTexture.name=J.name+".shadowMap",H.map.depthTexture.format=vn,this.type===di?(H.map.depthTexture.compareFunction=W?ml:pl,H.map.depthTexture.minFilter=Ct,H.map.depthTexture.magFilter=Ct):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=at,H.map.depthTexture.magFilter=at);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);let j=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();J.isPointLight!==!0&&H.updateMatrices(J,y);let Ae=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:y.layers;for(let xe=0;xe<j;xe++){let Ve=H.getCamera(xe);if(J.isPointLight){let Z=H.camera,he=H.matrix,ve=J.distance||Z.far;ve!==Z.far&&(Z.far=ve,Z.updateProjectionMatrix()),Ur.setFromMatrixPosition(J.matrixWorld),Z.position.copy(Ur),wl.copy(Z.position),wl.add(ox[xe]),Z.up.copy(lx[xe]),Z.lookAt(wl),Z.updateMatrixWorld(),he.makeTranslation(-Ur.x,-Ur.y,-Ur.z),hc.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(hc,Z.coordinateSystem,Z.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,xe),i.clear();else{xe===0&&(i.setRenderTarget(H.map),i.clear());let Z=H.getViewport(xe);a.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),O.viewport(a)}n=H.getFrustum(xe),w(d,y,Ve,J,Ae,this.type)}H.isPointLightShadow!==!0&&this.type===Gi&&S(H,y),H.needsUpdate=!1}h=this.type,p.needsUpdate=!1,i.setRenderTarget(D,C,B)};function S(M,d){let y=e.update(_);c.defines.VSM_SAMPLES!==M.blurSamples&&(c.defines.VSM_SAMPLES=M.blurSamples,A.defines.VSM_SAMPLES=M.blurSamples,c.needsUpdate=!0,A.needsUpdate=!0),M.mapPass===null?M.mapPass=new zt(r.x,r.y,{format:$n,type:fn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),c.uniforms.shadow_pass.value=M.map.depthTexture,c.uniforms.resolution.value.set(M.map.width,M.map.height),c.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(d,null,y,c,_,null),A.uniforms.shadow_pass.value=M.mapPass.texture,A.uniforms.resolution.value.set(M.map.width,M.map.height),A.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(d,null,y,A,_,null)}function R(M,d,y,D){let C=null,B=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(B!==void 0)C=B;else if(C=y.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let O=C.uuid,I=d.uuid,k=f[O];k===void 0&&(k={},f[O]=k);let G=k[I];G===void 0&&(G=C.clone(),k[I]=G,d.addEventListener("dispose",T)),C=G}if(C.visible=d.visible,C.wireframe=d.wireframe,D===Gi?C.side=d.shadowSide!==null?d.shadowSide:d.side:C.side=d.shadowSide!==null?d.shadowSide:m[d.side],C.alphaMap=d.alphaMap,C.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,C.map=d.map,C.clipShadows=d.clipShadows,C.clippingPlanes=d.clippingPlanes,C.clipIntersection=d.clipIntersection,C.displacementMap=d.displacementMap,C.displacementScale=d.displacementScale,C.displacementBias=d.displacementBias,C.wireframeLinewidth=d.wireframeLinewidth,C.linewidth=d.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=i.properties.get(C);O.light=y}return C}function w(M,d,y,D,C,B){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&B===Gi)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);let k=e.update(M),G=M.material;if(Array.isArray(G)){let J=k.groups;for(let H=0,K=J.length;H<K;H++){let W=J[H],j=G[W.materialIndex];if(j&&j.visible){let Ae=R(M,j,D,B);M.onBeforeShadow(i,M,d,y,k,Ae,W),i.renderBufferDirect(y,null,k,Ae,M,W),M.onAfterShadow(i,M,d,y,k,Ae,W)}}}else if(G.visible){let J=R(M,G,D,B);M.onBeforeShadow(i,M,d,y,k,J,null),i.renderBufferDirect(y,null,k,J,M,null),M.onAfterShadow(i,M,d,y,k,J,null)}}let I=M.children;for(let k=0,G=I.length;k<G;k++)w(I[k],d,y,D,C,B)}function T(M){M.target.removeEventListener("dispose",T);for(let y in f){let D=f[y],C=M.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function ux(i,e){function t(){let E=!1,X=new $e,ee=null,ne=new $e(0,0,0,0);return{setMask:function(fe){ee!==fe&&!E&&(i.colorMask(fe,fe,fe,fe),ee=fe)},setLocked:function(fe){E=fe},setClear:function(fe,ue,Pe,te,Fe){Fe===!0&&(fe*=te,ue*=te,Pe*=te),X.set(fe,ue,Pe,te),ne.equals(X)===!1&&(i.clearColor(fe,ue,Pe,te),ne.copy(X))},reset:function(){E=!1,ee=null,ne.set(-1,0,0,0)}}}function n(){let E=!1,X=!1,ee=null,ne=null,fe=null;return{setReversed:function(ue){if(X!==ue){let Pe=e.get("EXT_clip_control");ue?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),X=ue;let te=fe;fe=null,this.setClear(te)}},getReversed:function(){return X},setTest:function(ue){ue?pe(i.DEPTH_TEST):Be(i.DEPTH_TEST)},setMask:function(ue){ee!==ue&&!E&&(i.depthMask(ue),ee=ue)},setFunc:function(ue){if(X&&(ue=Hu[ue]),ne!==ue){switch(ue){case Ss:i.depthFunc(i.NEVER);break;case Ms:i.depthFunc(i.ALWAYS);break;case bs:i.depthFunc(i.LESS);break;case Bi:i.depthFunc(i.LEQUAL);break;case ws:i.depthFunc(i.EQUAL);break;case Ts:i.depthFunc(i.GEQUAL);break;case Es:i.depthFunc(i.GREATER);break;case Cs:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ne=ue}},setLocked:function(ue){E=ue},setClear:function(ue){fe!==ue&&(fe=ue,X&&(ue=1-ue),i.clearDepth(ue))},reset:function(){E=!1,ee=null,ne=null,fe=null,X=!1}}}function r(){let E=!1,X=null,ee=null,ne=null,fe=null,ue=null,Pe=null,te=null,Fe=null;return{setTest:function(Me){E||(Me?pe(i.STENCIL_TEST):Be(i.STENCIL_TEST))},setMask:function(Me){X!==Me&&!E&&(i.stencilMask(Me),X=Me)},setFunc:function(Me,ce,Ne){(ee!==Me||ne!==ce||fe!==Ne)&&(i.stencilFunc(Me,ce,Ne),ee=Me,ne=ce,fe=Ne)},setOp:function(Me,ce,Ne){(ue!==Me||Pe!==ce||te!==Ne)&&(i.stencilOp(Me,ce,Ne),ue=Me,Pe=ce,te=Ne)},setLocked:function(Me){E=Me},setClear:function(Me){Fe!==Me&&(i.clearStencil(Me),Fe=Me)},reset:function(){E=!1,X=null,ee=null,ne=null,fe=null,ue=null,Pe=null,te=null,Fe=null}}}let s=new t,a=new n,o=new r,l={},f=new WeakMap,u={},m={},c={},A=new WeakMap,x=[],_=null,p=!1,h=null,S=null,R=null,w=null,T=null,M=null,d=null,y=new ze(0,0,0),D=0,C=!1,B=null,O=null,I=null,k=null,G=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,K=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=K>=2);let j=null,Ae={},xe=i.getParameter(i.SCISSOR_BOX),Ve=i.getParameter(i.VIEWPORT),Z=new $e().fromArray(xe),he=new $e().fromArray(Ve);function ve(E,X,ee,ne){let fe=new Uint8Array(4),ue=i.createTexture();i.bindTexture(E,ue),i.texParameteri(E,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(E,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<ee;Pe++)E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,ne,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(X+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return ue}let we={};we[i.TEXTURE_2D]=ve(i.TEXTURE_2D,i.TEXTURE_2D,1),we[i.TEXTURE_CUBE_MAP]=ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[i.TEXTURE_2D_ARRAY]=ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),we[i.TEXTURE_3D]=ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(i.DEPTH_TEST),a.setFunc(Bi),it(!1),en(Xo),pe(i.CULL_FACE),lt(hi);function pe(E){u[E]!==!0&&(i.enable(E),u[E]=!0)}function Be(E){u[E]!==!1&&(i.disable(E),u[E]=!1)}function ut(E,X){return E===i.FRAMEBUFFER?c[i.DRAW_FRAMEBUFFER]===X&&c[i.READ_FRAMEBUFFER]===X?!1:(i.bindFramebuffer(i.FRAMEBUFFER,X),c[i.DRAW_FRAMEBUFFER]=X,c[i.READ_FRAMEBUFFER]=X,!0):c[E]===X?!1:(i.bindFramebuffer(E,X),c[E]=X,!0)}function Ce(E){return E===i.FRAMEBUFFER&&(E=i.DRAW_FRAMEBUFFER),c[E]||null}function Je(E,X){let ee=x,ne=!1;if(E){ee=A.get(X),ee===void 0&&(ee=[],A.set(X,ee));let fe=E.textures;if(ee.length!==fe.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,Pe=fe.length;ue<Pe;ue++)ee[ue]=i.COLOR_ATTACHMENT0+ue;ee.length=fe.length,ne=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,ne=!0);ne&&i.drawBuffers(ee)}function nt(E){return _!==E?(i.useProgram(E),_=E,!0):!1}let He={[pi]:i.FUNC_ADD,[uu]:i.FUNC_SUBTRACT,[cu]:i.FUNC_REVERSE_SUBTRACT};He[du]=i.MIN,He[hu]=i.MAX;let vt={[pu]:i.ZERO,[mu]:i.ONE,[Au]:i.SRC_COLOR,[Jo]:i.SRC_ALPHA,[Su]:i.SRC_ALPHA_SATURATE,[_u]:i.DST_COLOR,[gu]:i.DST_ALPHA,[xu]:i.ONE_MINUS_SRC_COLOR,[Qo]:i.ONE_MINUS_SRC_ALPHA,[yu]:i.ONE_MINUS_DST_COLOR,[vu]:i.ONE_MINUS_DST_ALPHA,[Mu]:i.CONSTANT_COLOR,[bu]:i.ONE_MINUS_CONSTANT_COLOR,[wu]:i.CONSTANT_ALPHA,[Tu]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(E,X,ee,ne,fe,ue,Pe,te,Fe,Me){if(E===hi){p===!0&&(Be(i.BLEND),p=!1);return}if(p===!1&&(pe(i.BLEND),p=!0),E!==fu){if(E!==h||Me!==C){if((S!==pi||T!==pi)&&(i.blendEquation(i.FUNC_ADD),S=pi,T=pi),Me)switch(E){case Wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qo:i.blendFunc(i.ONE,i.ONE);break;case Yo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Te("WebGLState: Invalid blending: ",E);break}else switch(E){case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yo:Te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zo:Te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Te("WebGLState: Invalid blending: ",E);break}R=null,w=null,M=null,d=null,y.set(0,0,0),D=0,h=E,C=Me}return}fe=fe||X,ue=ue||ee,Pe=Pe||ne,(X!==S||fe!==T)&&(i.blendEquationSeparate(He[X],He[fe]),S=X,T=fe),(ee!==R||ne!==w||ue!==M||Pe!==d)&&(i.blendFuncSeparate(vt[ee],vt[ne],vt[ue],vt[Pe]),R=ee,w=ne,M=ue,d=Pe),(te.equals(y)===!1||Fe!==D)&&(i.blendColor(te.r,te.g,te.b,Fe),y.copy(te),D=Fe),h=E,C=!1}function Gt(E,X){E.side===bn?Be(i.CULL_FACE):pe(i.CULL_FACE);let ee=E.side===It;X&&(ee=!ee),it(ee),E.blending===Wi&&E.transparent===!1?lt(hi):lt(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),a.setFunc(E.depthFunc),a.setTest(E.depthTest),a.setMask(E.depthWrite),s.setMask(E.colorWrite);let ne=E.stencilWrite;o.setTest(ne),ne&&(o.setMask(E.stencilWriteMask),o.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),o.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),Bt(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):Be(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(E){B!==E&&(E?i.frontFace(i.CW):i.frontFace(i.CCW),B=E)}function en(E){E!==au?(pe(i.CULL_FACE),E!==O&&(E===Xo?i.cullFace(i.BACK):E===ou?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Be(i.CULL_FACE),O=E}function _t(E){E!==I&&(H&&i.lineWidth(E),I=E)}function Bt(E,X,ee){E?(pe(i.POLYGON_OFFSET_FILL),(k!==X||G!==ee)&&(k=X,G=ee,a.getReversed()&&(X=-X,ee=-ee),i.polygonOffset(X,ee))):Be(i.POLYGON_OFFSET_FILL)}function Wt(E){E?pe(i.SCISSOR_TEST):Be(i.SCISSOR_TEST)}function Xt(E){E===void 0&&(E=i.TEXTURE0+J-1),j!==E&&(i.activeTexture(E),j=E)}function L(E,X,ee){ee===void 0&&(j===null?ee=i.TEXTURE0+J-1:ee=j);let ne=Ae[ee];ne===void 0&&(ne={type:void 0,texture:void 0},Ae[ee]=ne),(ne.type!==E||ne.texture!==X)&&(j!==ee&&(i.activeTexture(ee),j=ee),i.bindTexture(E,X||we[E]),ne.type=E,ne.texture=X)}function qt(){let E=Ae[j];E!==void 0&&E.type!==void 0&&(i.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function rt(){try{i.compressedTexImage2D(...arguments)}catch(E){Te("WebGLState:",E)}}function st(){try{i.compressedTexImage3D(...arguments)}catch(E){Te("WebGLState:",E)}}function se(){try{i.texSubImage2D(...arguments)}catch(E){Te("WebGLState:",E)}}function pt(){try{i.texSubImage3D(...arguments)}catch(E){Te("WebGLState:",E)}}function Re(){try{i.compressedTexSubImage2D(...arguments)}catch(E){Te("WebGLState:",E)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(E){Te("WebGLState:",E)}}function b(){try{i.texStorage2D(...arguments)}catch(E){Te("WebGLState:",E)}}function g(){try{i.texStorage3D(...arguments)}catch(E){Te("WebGLState:",E)}}function N(){try{i.texImage2D(...arguments)}catch(E){Te("WebGLState:",E)}}function $(){try{i.texImage3D(...arguments)}catch(E){Te("WebGLState:",E)}}function Q(E){return m[E]!==void 0?m[E]:i.getParameter(E)}function ie(E,X){m[E]!==X&&(i.pixelStorei(E,X),m[E]=X)}function ae(E){Z.equals(E)===!1&&(i.scissor(E.x,E.y,E.z,E.w),Z.copy(E))}function q(E){he.equals(E)===!1&&(i.viewport(E.x,E.y,E.z,E.w),he.copy(E))}function Y(E,X){let ee=f.get(X);ee===void 0&&(ee=new WeakMap,f.set(X,ee));let ne=ee.get(E);ne===void 0&&(ne=i.getUniformBlockIndex(X,E.name),i.uniformBlockBinding(X,ne,ne),ee.set(E,ne))}function re(E,X,ee){let fe=f.get(X).get(E);l[fe]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,fe,ee),l[fe]=ee)}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},m={},j=null,Ae={},c={},l={},A=new WeakMap,x=[],_=null,p=!1,h=null,S=null,R=null,w=null,T=null,M=null,d=null,y=new ze(0,0,0),D=0,C=!1,B=null,O=null,I=null,k=null,G=null,Z.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:pe,disable:Be,bindFramebuffer:ut,getBoundFramebuffer:Ce,drawBuffers:Je,useProgram:nt,setBlending:lt,setMaterial:Gt,setFlipSided:it,setCullFace:en,setLineWidth:_t,setPolygonOffset:Bt,setScissorTest:Wt,activeTexture:Xt,bindTexture:L,unbindTexture:qt,compressedTexImage2D:rt,compressedTexImage3D:st,texImage2D:N,texImage3D:$,pixelStorei:ie,getParameter:Q,updateUBOMapping:Y,uniformBlockBinding:re,texStorage2D:b,texStorage3D:g,texSubImage2D:se,texSubImage3D:pt,compressedTexSubImage2D:Re,compressedTexSubImage3D:De,scissor:ae,viewport:q,reset:ge}}function cx(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Oe,u=new WeakMap,m=new Set,c,A=new WeakMap,x=new Set,_=new FinalizationRegistry(b=>x.delete(b)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(b,g){return p?new OffscreenCanvas(b,g):or("canvas")}function S(b,g,N){let $=1,Q=De(b);if((Q.width>N||Q.height>N)&&($=N/Math.max(Q.width,Q.height)),$<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let ie=Math.floor($*Q.width),ae=Math.floor($*Q.height);c===void 0&&(c=h(ie,ae));let q=g?h(ie,ae):c;return q.width=ie,q.height=ae,q.getContext("2d").drawImage(b,0,0,ie,ae),Ee("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ie+"x"+ae+")."),q}else return"data"in b&&Ee("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),b;return b}function R(b){return b.type===Kt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function w(b){i.generateMipmap(b)}function T(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(b,g,N,$,Q,ie=!1){if(b!==null){if(i[b]!==void 0)return i[b];Ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ae;$&&(ae=e.get("EXT_texture_norm16"),ae||Ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=g;if(g===i.RED&&(N===i.FLOAT&&(q=i.R32F),N===i.HALF_FLOAT&&(q=i.R16F),N===i.UNSIGNED_BYTE&&(q=i.R8),N===i.UNSIGNED_SHORT&&ae&&(q=ae.R16_EXT),N===i.SHORT&&ae&&(q=ae.R16_SNORM_EXT)),g===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(q=i.R8UI),N===i.UNSIGNED_SHORT&&(q=i.R16UI),N===i.UNSIGNED_INT&&(q=i.R32UI),N===i.BYTE&&(q=i.R8I),N===i.SHORT&&(q=i.R16I),N===i.INT&&(q=i.R32I)),g===i.RG&&(N===i.FLOAT&&(q=i.RG32F),N===i.HALF_FLOAT&&(q=i.RG16F),N===i.UNSIGNED_BYTE&&(q=i.RG8),N===i.UNSIGNED_SHORT&&ae&&(q=ae.RG16_EXT),N===i.SHORT&&ae&&(q=ae.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(q=i.RG8UI),N===i.UNSIGNED_SHORT&&(q=i.RG16UI),N===i.UNSIGNED_INT&&(q=i.RG32UI),N===i.BYTE&&(q=i.RG8I),N===i.SHORT&&(q=i.RG16I),N===i.INT&&(q=i.RG32I)),g===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(q=i.RGB8UI),N===i.UNSIGNED_SHORT&&(q=i.RGB16UI),N===i.UNSIGNED_INT&&(q=i.RGB32UI),N===i.BYTE&&(q=i.RGB8I),N===i.SHORT&&(q=i.RGB16I),N===i.INT&&(q=i.RGB32I)),g===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),N===i.UNSIGNED_INT&&(q=i.RGBA32UI),N===i.BYTE&&(q=i.RGBA8I),N===i.SHORT&&(q=i.RGBA16I),N===i.INT&&(q=i.RGBA32I)),g===i.RGB&&(N===i.UNSIGNED_SHORT&&ae&&(q=ae.RGB16_EXT),N===i.SHORT&&ae&&(q=ae.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),g===i.RGBA){let Y=ie?ar:We.getTransfer(Q);N===i.FLOAT&&(q=i.RGBA32F),N===i.HALF_FLOAT&&(q=i.RGBA16F),N===i.UNSIGNED_BYTE&&(q=Y===Ze?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&ae&&(q=ae.RGBA16_EXT),N===i.SHORT&&ae&&(q=ae.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function d(b,g){let N;return b?g===null||g===ln||g===Ai?N=i.DEPTH24_STENCIL8:g===Kt?N=i.DEPTH32F_STENCIL8:g===Xi&&(N=i.DEPTH24_STENCIL8,Ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===ln||g===Ai?N=i.DEPTH_COMPONENT24:g===Kt?N=i.DEPTH_COMPONENT32F:g===Xi&&(N=i.DEPTH_COMPONENT16),N}function y(b,g){return R(b)===!0||b.isFramebufferTexture&&b.minFilter!==at&&b.minFilter!==Ct?Math.log2(Math.max(g.width,g.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?g.mipmaps.length:1}function D(b){let g=new WeakRef(b);n.get(b).__ref=g,x.add(g),_.register(b,g,g)}function C(b){let g=n.get(b).__ref;g!==void 0&&(x.delete(g),_.unregister(g))}function B(b){I(b.target)}function O(b){k(b.target)}function I(b){b.removeEventListener("dispose",B),C(b),J(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&m.delete(b)}function k(b){b.removeEventListener("dispose",O),C(b),K(b)}function G(){for(let b of x){let g=b.deref();g!==void 0&&(g.isRenderTarget===!0?k(g):I(g))}x.clear(),m.clear()}function J(b){let g=n.get(b);if(g.__webglInit===void 0)return;let N=b.source,$=A.get(N);if($){let Q=$[g.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&H(b),Object.keys($).length===0&&A.delete(N)}n.remove(b)}function H(b){let g=n.get(b);i.deleteTexture(g.__webglTexture);let N=b.source,$=A.get(N);delete $[g.__cacheKey],a.memory.textures--}function K(b){let g=n.get(b);g.__depthDisposeCallback&&g.__depthDisposeCallback();let N=b.depthTexture;if(N&&N.renderTarget===b&&I(N),b.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(g.__webglFramebuffer[Q]))for(let ie=0;ie<g.__webglFramebuffer[Q].length;ie++)i.deleteFramebuffer(g.__webglFramebuffer[Q][ie]);else i.deleteFramebuffer(g.__webglFramebuffer[Q]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[Q])}else{if(Array.isArray(g.__webglFramebuffer))for(let Q=0;Q<g.__webglFramebuffer.length;Q++)i.deleteFramebuffer(g.__webglFramebuffer[Q]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let Q=0;Q<g.__webglColorRenderbuffer.length;Q++)g.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[Q]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let $=b.textures;for(let Q=0,ie=$.length;Q<ie;Q++){let ae=n.get($[Q]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),a.memory.textures--),n.remove($[Q])}n.remove(b)}let W=0;function j(){W=0}function Ae(){return W}function xe(b){W=b}function Ve(){let b=W;return b>=r.maxTextures&&Ee("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+r.maxTextures),W+=1,b}function Z(b){let g=[];return g.push(b.wrapS),g.push(b.wrapT),g.push(b.wrapR||0),g.push(b.magFilter),g.push(b.minFilter),g.push(b.anisotropy),g.push(b.internalFormat),g.push(b.format),g.push(b.type),g.push(b.generateMipmaps),g.push(b.mipmapsAutoUpdate),g.push(b.premultiplyAlpha),g.push(b.flipY),g.push(b.unpackAlignment),g.push(b.colorSpace),g.join()}function he(b,g){let N=n.get(b);if(b.isVideoTexture&&pt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&N.__version!==b.version){let $=b.image;if($===null)Ee("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)Ee("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(N,b,g);return}}else b.isExternalTexture&&(N.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+g)}function ve(b,g){let N=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){lt(N,b,g);return}else b.isExternalTexture&&(N.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+g)}function we(b,g){let N=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){lt(N,b,g);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+g)}function pe(b,g){let N=n.get(b);if(b.version>0&&N.__version!==b.version){Gt(N,b,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+g)}let Be={[Rs]:i.REPEAT,[An]:i.CLAMP_TO_EDGE,[Ps]:i.MIRRORED_REPEAT},ut={[at]:i.NEAREST,[ia]:i.NEAREST_MIPMAP_NEAREST,[al]:i.NEAREST_MIPMAP_LINEAR,[Ct]:i.LINEAR,[Ru]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},Ce={[Du]:i.NEVER,[Al]:i.ALWAYS,[Bu]:i.LESS,[pl]:i.LEQUAL,[Fu]:i.EQUAL,[ml]:i.GEQUAL,[Nu]:i.GREATER,[Uu]:i.NOTEQUAL};function Je(b,g){let N=g.magFilter,$=g.minFilter;if(g.type===Kt&&g.format!==vn&&g.format!==Tn&&e.has("OES_texture_float_linear")===!1&&((N!==at||$!==at&&$!==ia)&&xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),N=at,$=$!==at&&$!==Ct&&g.mipmaps.length>0?ia:at),i.texParameteri(b,i.TEXTURE_WRAP_S,Be[g.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Be[g.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Be[g.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,ut[N]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,ut[$]),g.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Ce[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===at||g.minFilter!==al&&g.minFilter!==mi||g.type===Kt&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,r.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function nt(b,g){let N=!1;b.__webglInit===void 0&&(b.__webglInit=!0,g.addEventListener("dispose",B),D(g));let $=g.source,Q=A.get($);Q===void 0&&(Q={},A.set($,Q));let ie=Z(g);if(ie!==b.__cacheKey){Q[ie]===void 0&&(Q[ie]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),Q[ie].usedTimes++;let ae=Q[b.__cacheKey];ae!==void 0&&(Q[b.__cacheKey].usedTimes--,ae.usedTimes===0&&H(g)),b.__cacheKey=ie,b.__webglTexture=Q[ie].texture}return N}function He(b,g,N){return Math.floor(Math.floor(b/N)/g)}function vt(b,g,N,$){let ie=b.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,N,$,g.data);else{ie.sort((ge,E)=>ge.start-E.start);let ae=0;for(let ge=1;ge<ie.length;ge++){let E=ie[ae],X=ie[ge],ee=E.start+E.count,ne=He(X.start,g.width,4),fe=He(E.start,g.width,4);X.start<=ee+1&&ne===fe&&He(X.start+X.count-1,g.width,4)===ne?E.count=Math.max(E.count,X.start+X.count-E.start):(++ae,ie[ae]=X)}ie.length=ae+1;let q=t.getParameter(i.UNPACK_ROW_LENGTH),Y=t.getParameter(i.UNPACK_SKIP_PIXELS),re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let ge=0,E=ie.length;ge<E;ge++){let X=ie[ge],ee=Math.floor(X.start/4),ne=Math.ceil(X.count/4),fe=ee%g.width,ue=Math.floor(ee/g.width),Pe=ne,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ue),t.texSubImage2D(i.TEXTURE_2D,0,fe,ue,Pe,te,N,$,g.data)}b.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(i.UNPACK_SKIP_ROWS,re)}}function lt(b,g,N){let $=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&($=i.TEXTURE_3D);let Q=nt(b,g),ie=g.source;t.bindTexture($,b.__webglTexture,i.TEXTURE0+N);let ae=n.get(ie);if(ie.version!==ae.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let te=We.getPrimaries(We.workingColorSpace),Fe=g.colorSpace===zn?null:We.getPrimaries(g.colorSpace),Me=g.colorSpace===zn||te===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let Y=S(g.image,!1,r.maxTextureSize);Y=Re(g,Y);let re=s.convert(g.format,g.colorSpace),ge=s.convert(g.type),E=M(g.internalFormat,re,ge,g.normalized,g.colorSpace,g.isVideoTexture);Je($,g);let X,ee=g.mipmaps,ne=g.isVideoTexture!==!0,fe=ae.__version===void 0||Q===!0,ue=ie.dataReady,Pe=y(g,Y);if(g.isDepthTexture)E=d(g.format===Tn,g.type),fe&&(ne?t.texStorage2D(i.TEXTURE_2D,1,E,Y.width,Y.height):t.texImage2D(i.TEXTURE_2D,0,E,Y.width,Y.height,0,re,ge,null));else if(g.isDataTexture)if(ee.length>0){ne&&fe&&t.texStorage2D(i.TEXTURE_2D,Pe,E,ee[0].width,ee[0].height);for(let te=0,Fe=ee.length;te<Fe;te++)X=ee[te],ne?ue&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,X.width,X.height,re,ge,X.data):t.texImage2D(i.TEXTURE_2D,te,E,X.width,X.height,0,re,ge,X.data);g.generateMipmaps=!1}else ne?(fe&&t.texStorage2D(i.TEXTURE_2D,Pe,E,Y.width,Y.height),ue&&vt(g,Y,re,ge)):t.texImage2D(i.TEXTURE_2D,0,E,Y.width,Y.height,0,re,ge,Y.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){ne&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,E,ee[0].width,ee[0].height,Y.depth);for(let te=0,Fe=ee.length;te<Fe;te++)if(X=ee[te],g.format!==un)if(re!==null)if(ne){if(ue)if(g.layerUpdates.size>0){let Me=Ml(X.width,X.height,g.format,g.type);for(let ce of g.layerUpdates){let Ne=X.data.subarray(ce*Me/X.data.BYTES_PER_ELEMENT,(ce+1)*Me/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,ce,X.width,X.height,1,re,Ne)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,X.width,X.height,Y.depth,re,X.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,E,X.width,X.height,Y.depth,0,X.data,0,0);else Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,X.width,X.height,Y.depth,re,ge,X.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,E,X.width,X.height,Y.depth,0,re,ge,X.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{ne&&fe&&t.texStorage2D(i.TEXTURE_2D,Pe,E,ee[0].width,ee[0].height);for(let te=0,Fe=ee.length;te<Fe;te++)X=ee[te],g.format!==un?re!==null?ne?ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,X.width,X.height,re,X.data):t.compressedTexImage2D(i.TEXTURE_2D,te,E,X.width,X.height,0,X.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?ue&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,X.width,X.height,re,ge,X.data):t.texImage2D(i.TEXTURE_2D,te,E,X.width,X.height,0,re,ge,X.data)}else if(g.isDataArrayTexture)if(ne){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,E,Y.width,Y.height,Y.depth),ue)if(g.layerUpdates.size>0){let te=Ml(Y.width,Y.height,g.format,g.type);for(let Fe of g.layerUpdates){let Me=Y.data.subarray(Fe*te/Y.data.BYTES_PER_ELEMENT,(Fe+1)*te/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Fe,Y.width,Y.height,1,re,ge,Me)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,re,ge,Y.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,E,Y.width,Y.height,Y.depth,0,re,ge,Y.data);else if(g.isData3DTexture)ne?(fe&&t.texStorage3D(i.TEXTURE_3D,Pe,E,Y.width,Y.height,Y.depth),ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,re,ge,Y.data)):t.texImage3D(i.TEXTURE_3D,0,E,Y.width,Y.height,Y.depth,0,re,ge,Y.data);else if(g.isFramebufferTexture){if(fe)if(ne)t.texStorage2D(i.TEXTURE_2D,Pe,E,Y.width,Y.height);else{let te=Y.width,Fe=Y.height;for(let Me=0;Me<Pe;Me++)t.texImage2D(i.TEXTURE_2D,Me,E,te,Fe,0,re,ge,null),te>>=1,Fe>>=1}}else if(g.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let te=i.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==te){te.appendChild(Y),m.add(g),te.onpaint=Ne=>{let ct=Ne.changedElements;for(let tn of m)ct.includes(tn.image)&&(tn.needsUpdate=!0)},te.requestPaint();return}let Fe;try{Fe=te.getElementImageDefaultSize(Y)}catch(Ne){if(Ne.name!=="InvalidStateError")throw Ne;te.requestPaint();return}let Me=Math.ceil(Fe.width),ce=Math.ceil(Fe.height);if(Me===0||ce===0)return;(fe||b.__width!==Me||b.__height!==ce)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Me,ce,0,i.RGBA,i.UNSIGNED_BYTE,null),b.__width=Me,b.__height=ce),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Y,{width:Me,height:ce}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ee.length>0){if(ne&&fe){let te=De(ee[0]);t.texStorage2D(i.TEXTURE_2D,Pe,E,te.width,te.height)}for(let te=0,Fe=ee.length;te<Fe;te++)X=ee[te],ne?ue&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,re,ge,X):t.texImage2D(i.TEXTURE_2D,te,E,re,ge,X);g.generateMipmaps=!1}else if(ne){if(fe){let te=De(Y);t.texStorage2D(i.TEXTURE_2D,Pe,E,te.width,te.height)}ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,ge,Y)}else t.texImage2D(i.TEXTURE_2D,0,E,re,ge,Y);R(g)&&g.mipmapsAutoUpdate===!0&&w($),ae.__version=ie.version,g.onUpdate&&g.onUpdate(g)}b.__version=g.version}function Gt(b,g,N){if(g.image.length!==6)return;let $=nt(b,g),Q=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+N);let ie=n.get(Q);if(Q.version!==ie.__version||$===!0){t.activeTexture(i.TEXTURE0+N);let ae=We.getPrimaries(We.workingColorSpace),q=g.colorSpace===zn?null:We.getPrimaries(g.colorSpace),Y=g.colorSpace===zn||ae===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let re=g.isCompressedTexture||g.image[0].isCompressedTexture,ge=g.image[0]&&g.image[0].isDataTexture,E=[];for(let ce=0;ce<6;ce++)!re&&!ge?E[ce]=S(g.image[ce],!0,r.maxCubemapSize):E[ce]=ge?g.image[ce].image:g.image[ce],E[ce]=Re(g,E[ce]);let X=E[0],ee=s.convert(g.format,g.colorSpace),ne=s.convert(g.type),fe=M(g.internalFormat,ee,ne,g.normalized,g.colorSpace),ue=g.isVideoTexture!==!0,Pe=ie.__version===void 0||$===!0,te=Q.dataReady,Fe=y(g,X);Je(i.TEXTURE_CUBE_MAP,g);let Me;if(g.isDepthTexture){if(fe=d(g.format===Tn,g.type),Pe)if(ue)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,fe,X.width,X.height);else for(let ce=0;ce<6;ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,fe,X.width,X.height,0,ee,ne,null)}else if(re){ue&&Pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,fe,X.width,X.height);for(let ce=0;ce<6;ce++){Me=E[ce].mipmaps;for(let Ne=0;Ne<Me.length;Ne++){let ct=Me[Ne];g.format!==un?ee!==null?ue?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ne,0,0,ct.width,ct.height,ee,ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ne,fe,ct.width,ct.height,0,ct.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ne,0,0,ct.width,ct.height,ee,ne,ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ne,fe,ct.width,ct.height,0,ee,ne,ct.data)}}}else{if(Me=g.mipmaps,ue&&Pe){Me.length>0&&Fe++;let ce=De(E[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,fe,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(ge){ue?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,E[ce].width,E[ce].height,ee,ne,E[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,fe,E[ce].width,E[ce].height,0,ee,ne,E[ce].data);for(let Ne=0;Ne<Me.length;Ne++){let tn=Me[Ne].image[ce].image;ue?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ne+1,0,0,tn.width,tn.height,ee,ne,tn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ne+1,fe,tn.width,tn.height,0,ee,ne,tn.data)}}else{ue?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ee,ne,E[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,fe,ee,ne,E[ce]);for(let Ne=0;Ne<Me.length;Ne++){let ct=Me[Ne];ue?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ne+1,0,0,ee,ne,ct.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ne+1,fe,ee,ne,ct.image[ce])}}}R(g)&&g.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),ie.__version=Q.version,g.onUpdate&&g.onUpdate(g)}b.__version=g.version}function it(b,g,N,$,Q,ie){let ae=s.convert(N.format,N.colorSpace),q=s.convert(N.type),Y=M(N.internalFormat,ae,q,N.normalized,N.colorSpace),re=n.get(g),ge=n.get(N);if(ge.__renderTarget=g,!re.__hasExternalTextures){let E=Math.max(1,g.width>>ie),X=Math.max(1,g.height>>ie);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,ie,Y,E,X,g.depth,0,ae,q,null):t.texImage2D(Q,ie,Y,E,X,0,ae,q,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),se(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,Q,ge.__webglTexture,0,st(g)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,Q,ge.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function en(b,g,N){if(i.bindRenderbuffer(i.RENDERBUFFER,b),g.depthBuffer){let $=g.depthTexture,Q=$&&$.isDepthTexture?$.type:null,ie=d(g.stencilBuffer,Q),ae=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;se(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st(g),ie,g.width,g.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,st(g),ie,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,ie,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,b)}else{let $=g.textures;for(let Q=0;Q<$.length;Q++){let ie=$[Q],ae=s.convert(ie.format,ie.colorSpace),q=s.convert(ie.type),Y=M(ie.internalFormat,ae,q,ie.normalized,ie.colorSpace);se(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st(g),Y,g.width,g.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,st(g),Y,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,Y,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _t(b,g,N){let $=g.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(g.depthTexture);Q.__renderTarget=g;let ie=$?g.depthTexture.image[0]:g.depthTexture.image;(!Q.__webglTexture||ie.width!==g.width||ie.height!==g.height)&&(ie.width=g.width,ie.height=g.height,g.depthTexture.needsUpdate=!0),$?pe(g.depthTexture,0):he(g.depthTexture,0);let ae=Q.__webglTexture,q=st(g),Y=$?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,re=g.depthTexture.format===Tn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===vn)se(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,Y,ae,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,re,Y,ae,0);else if(g.depthTexture.format===Tn)se(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,Y,ae,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,re,Y,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bt(b){let g=n.get(b),N=b.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==b.depthTexture){let $=b.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),$){let Q=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,$.removeEventListener("dispose",Q)};$.addEventListener("dispose",Q),g.__depthDisposeCallback=Q}g.__boundDepthTexture=$}if(b.depthTexture&&!g.__autoAllocateDepthBuffer)if(N)for(let $=0;$<6;$++)_t(g.__webglFramebuffer[$],b,$);else b.texture.mipmaps.length>0?_t(g.__webglFramebuffer[0],b,0):_t(g.__webglFramebuffer,b,0);else if(N){g.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[$]),g.__webglDepthbuffer[$]===void 0)g.__webglDepthbuffer[$]=i.createRenderbuffer(),en(g.__webglDepthbuffer[$],b,!1);else{let Q=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=g.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ie)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),en(g.__webglDepthbuffer,b,!1);else{let Q=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(b,g,N){let $=n.get(b);g!==void 0&&it($.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Bt(b)}function Xt(b){let g=b.texture,N=n.get(b),$=n.get(g);b.addEventListener("dispose",O),D(b);let Q=b.textures,ie=b.isWebGLCubeRenderTarget===!0,ae=Q.length>1;if(ae||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=g.version,a.memory.textures++),ie){N.__webglFramebuffer=[];for(let q=0;q<6;q++)if(g.mipmaps.length>0){N.__webglFramebuffer[q]=[];for(let Y=0;Y<g.mipmaps.length;Y++)N.__webglFramebuffer[q][Y]=i.createFramebuffer()}else N.__webglFramebuffer[q]=i.createFramebuffer()}else{if(g.mipmaps.length>0){N.__webglFramebuffer=[];for(let q=0;q<g.mipmaps.length;q++)N.__webglFramebuffer[q]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(ae)for(let q=0,Y=Q.length;q<Y;q++){let re=n.get(Q[q]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&se(b)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let q=0;q<Q.length;q++){let Y=Q[q];N.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[q]);let re=s.convert(Y.format,Y.colorSpace),ge=s.convert(Y.type),E=M(Y.internalFormat,re,ge,Y.normalized,Y.colorSpace,b.isXRRenderTarget===!0),X=st(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,E,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,N.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),en(N.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Je(i.TEXTURE_CUBE_MAP,g);for(let q=0;q<6;q++)if(g.mipmaps.length>0)for(let Y=0;Y<g.mipmaps.length;Y++)it(N.__webglFramebuffer[q][Y],b,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else it(N.__webglFramebuffer[q],b,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);R(g)?w(i.TEXTURE_CUBE_MAP):g.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),t.unbindTexture()}else if(ae){for(let q=0,Y=Q.length;q<Y;q++){let re=Q[q],ge=n.get(re),E=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(E=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(E,ge.__webglTexture),Je(E,re),it(N.__webglFramebuffer,b,re,i.COLOR_ATTACHMENT0+q,E,0),R(re)&&w(E)}t.unbindTexture()}else{let q=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(q=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,$.__webglTexture),Je(q,g),g.mipmaps.length>0)for(let Y=0;Y<g.mipmaps.length;Y++)it(N.__webglFramebuffer[Y],b,g,i.COLOR_ATTACHMENT0,q,Y);else it(N.__webglFramebuffer,b,g,i.COLOR_ATTACHMENT0,q,0);R(g)?w(q):g.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&Bt(b)}function L(b){let g=b.textures;for(let N=0,$=g.length;N<$;N++){let Q=g[N];if(R(Q)&&Q.mipmapsAutoUpdate===!0){let ie=T(b),ae=n.get(Q).__webglTexture;t.bindTexture(ie,ae),w(ie),t.unbindTexture()}}}let qt=[];function rt(b){if(b.samples>0){if(se(b)===!1){let g=b.textures,N=b.width,$=b.height,Q=i.COLOR_BUFFER_BIT,ie=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=n.get(b),q=g.length>1;if(q)for(let re=0;re<g.length;re++)t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let re=0;re<g.length;re++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ae.__webglColorRenderbuffer[re]);let ge=n.get(g[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ge,0)}i.blitFramebuffer(0,0,N,$,0,0,N,$,Q,i.NEAREST),l===!0&&(qt.length=0,qt.push(i.COLOR_ATTACHMENT0+re),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&qt.push(ie),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let re=0;re<g.length;re++){t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,ae.__webglColorRenderbuffer[re]);let ge=n.get(g[re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let g=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function st(b){return Math.min(r.maxSamples,b.samples)}function se(b){let g=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function pt(b){let g=a.render.frame;u.get(b)!==g&&(u.set(b,g),b.update())}function Re(b,g){let N=b.colorSpace,$=b.format,Q=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||N!==sr&&N!==zn&&(We.getTransfer(N)===Ze?($!==un||Q!==Lt)&&Ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Te("WebGLTextures: Unsupported texture color space:",N)),g}function De(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(f.width=b.naturalWidth||b.width,f.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(f.width=b.displayWidth,f.height=b.displayHeight):(f.width=b.width,f.height=b.height),f}this.allocateTextureUnit=Ve,this.resetTextureUnits=j,this.getTextureUnits=Ae,this.setTextureUnits=xe,this.setTexture2D=he,this.setTexture2DArray=ve,this.setTexture3D=we,this.setTextureCube=pe,this.rebindTextures=Wt,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=se,this.dispose=G}function dx(i,e){function t(n,r=zn){let s,a=We.getTransfer(r);if(n===Lt)return i.UNSIGNED_BYTE;if(n===sa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===aa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ul)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ol)return i.BYTE;if(n===ll)return i.SHORT;if(n===Xi)return i.UNSIGNED_SHORT;if(n===ra)return i.INT;if(n===ln)return i.UNSIGNED_INT;if(n===Kt)return i.FLOAT;if(n===fn)return i.HALF_FLOAT;if(n===cl)return i.ALPHA;if(n===dl)return i.RGB;if(n===un)return i.RGBA;if(n===vn)return i.DEPTH_COMPONENT;if(n===Tn)return i.DEPTH_STENCIL;if(n===hl)return i.RED;if(n===oa)return i.RED_INTEGER;if(n===$n)return i.RG;if(n===la)return i.RG_INTEGER;if(n===fa)return i.RGBA_INTEGER;if(n===Pr||n===Ir||n===Lr||n===Dr)if(a===Ze)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Pr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ir)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Pr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ir)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ua||n===ca||n===da||n===ha)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ua)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ca)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===da)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ha)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pa||n===ma||n===Aa||n===xa||n===ga||n===Br||n===va)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===pa||n===ma)return a===Ze?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Aa)return a===Ze?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===xa)return s.COMPRESSED_R11_EAC;if(n===ga)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Br)return s.COMPRESSED_RG11_EAC;if(n===va)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_a||n===ya||n===Sa||n===Ma||n===ba||n===wa||n===Ta||n===Ea||n===Ca||n===Ra||n===Pa||n===Ia||n===La||n===Da)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===_a)return a===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ya)return a===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sa)return a===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ma)return a===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ba)return a===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wa)return a===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ta)return a===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ea)return a===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ca)return a===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ra)return a===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pa)return a===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ia)return a===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===La)return a===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Da)return a===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ba||n===Fa||n===Na)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ba)return a===Ze?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Na)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ua||n===Oa||n===Fr||n===ka)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ua)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Oa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ka)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ai?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var hx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,px=`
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

}`,Dl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mn({vertexShader:hx,fragmentShader:px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Vt(new ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bl=class extends _n{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,f=null,u=null,m=null,c=null,A=null,x=null,_=typeof XRWebGLBinding<"u",p=new Dl,h={},S=t.getContextAttributes(),R=null,w=null,T=[],M=[],d=new Oe,y=null,D=null,C=new kt;C.viewport=new $e;let B=new kt;B.viewport=new $e;let O=[C,B],I=new na,k=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let he=T[Z];return he===void 0&&(he=new ki,T[Z]=he),he.getTargetRaySpace()},this.getControllerGrip=function(Z){let he=T[Z];return he===void 0&&(he=new ki,T[Z]=he),he.getGripSpace()},this.getHand=function(Z){let he=T[Z];return he===void 0&&(he=new ki,T[Z]=he),he.getHandSpace()};function J(Z){let he=M.indexOf(Z.inputSource);if(he===-1)return;let ve=T[he];ve!==void 0&&(ve.update(Z.inputSource,Z.frame,f||a),ve.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){r.removeEventListener("select",J),r.removeEventListener("selectstart",J),r.removeEventListener("selectend",J),r.removeEventListener("squeeze",J),r.removeEventListener("squeezestart",J),r.removeEventListener("squeezeend",J),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",K);for(let Z=0;Z<T.length;Z++){let he=M[Z];he!==null&&(M[Z]=null,T[Z].disconnect(he))}k=null,G=null,p.reset();for(let Z in h)delete h[Z];if(e.setRenderTarget(R),A=null,c=null,m=null,r=null,w=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(d.width,d.height,!1),D!==null){let Z=D.camera;Z.fov=D.fov,Z.zoom=D.zoom,Z.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&Ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||a},this.setReferenceSpace=function(Z){f=Z},this.getBaseLayer=function(){return c!==null?c:A},this.getBinding=function(){return m===null&&_&&(m=new XRWebGLBinding(r,t)),m},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(R=e.getRenderTarget(),r.addEventListener("select",J),r.addEventListener("selectstart",J),r.addEventListener("selectend",J),r.addEventListener("squeeze",J),r.addEventListener("squeezestart",J),r.addEventListener("squeezeend",J),r.addEventListener("end",H),r.addEventListener("inputsourceschange",K),S.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(d),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,we=null,pe=null;S.depth&&(pe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=S.stencil?Tn:vn,we=S.stencil?Ai:ln);let Be={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:s};m=this.getBinding(),c=m.createProjectionLayer(Be),r.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),w=new zt(c.textureWidth,c.textureHeight,{format:un,type:Lt,depthTexture:new On(c.textureWidth,c.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let ve={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};A=new XRWebGLLayer(r,t,ve),r.updateRenderState({baseLayer:A}),e.setPixelRatio(1),e.setSize(A.framebufferWidth,A.framebufferHeight,!1),w=new zt(A.framebufferWidth,A.framebufferHeight,{format:un,type:Lt,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:A.ignoreDepthValues===!1,resolveStencilBuffer:A.ignoreDepthValues===!1,storeMultisampledDepthBuffer:A.ignoreDepthValues===!1,storeMultisampledStencilBuffer:A.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),f=null,a=await r.requestReferenceSpace(o),Ve.setContext(r),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(Z){for(let he=0;he<Z.removed.length;he++){let ve=Z.removed[he],we=M.indexOf(ve);we>=0&&(M[we]=null,T[we].disconnect(ve))}for(let he=0;he<Z.added.length;he++){let ve=Z.added[he],we=M.indexOf(ve);if(we===-1){for(let Be=0;Be<T.length;Be++)if(Be>=M.length){M.push(ve),we=Be;break}else if(M[Be]===null){M[Be]=ve,we=Be;break}if(we===-1)break}let pe=T[we];pe&&pe.connect(ve)}}function W(Z,he){he===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(he.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let he=Z.near,ve=Z.far;p.texture!==null&&(p.depthNear>0&&(he=p.depthNear),p.depthFar>0&&(ve=p.depthFar)),I.near=B.near=C.near=he,I.far=B.far=C.far=ve,(k!==I.near||G!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),k=I.near,G=I.far),I.layers.mask=Z.layers.mask|6,C.layers.mask=I.layers.mask&-5,B.layers.mask=I.layers.mask&-3;let we=Z.parent,pe=I.cameras;W(I,we);for(let Be=0;Be<pe.length;Be++)W(pe[Be],we);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&Z.isPerspectiveCamera&&(D={camera:Z,fov:Z.fov,zoom:Z.zoom}),j(Z,I,we)};function j(Z,he,ve){ve===null?Z.matrix.copy(he.matrixWorld):(Z.matrix.copy(ve.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(he.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(he.projectionMatrix),Z.projectionMatrixInverse.copy(he.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ls*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(c===null&&A===null))return l},this.setFoveation=function(Z){l=Z,c!==null&&(c.fixedFoveation=Z),A!==null&&A.fixedFoveation!==void 0&&(A.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(Z){return h[Z]};let Ae=null;function xe(Z,he){if(u=he.getViewerPose(f||a),x=he,u!==null){let ve=u.views;A!==null&&(e.setRenderTargetFramebuffer(w,A.framebuffer),e.setRenderTarget(w));let we=!1;ve.length!==I.cameras.length&&(I.cameras.length=0,we=!0);for(let Ce=0;Ce<ve.length;Ce++){let Je=ve[Ce],nt=null;if(A!==null)nt=A.getViewport(Je);else{let vt=m.getViewSubImage(c,Je);nt=vt.viewport,Ce===0&&(e.setRenderTargetTextures(w,vt.colorTexture,vt.depthStencilTexture),e.setRenderTarget(w))}let He=O[Ce];He===void 0&&(He=new kt,He.layers.enable(Ce),He.viewport=new $e,O[Ce]=He),He.matrix.fromArray(Je.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(Je.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(nt.x,nt.y,nt.width,nt.height),Ce===0&&(I.matrix.copy(He.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),we===!0&&I.cameras.push(He)}let pe=r.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){m=n.getBinding();let Ce=m.getDepthInformation(ve[0]);Ce&&Ce.isValid&&Ce.texture&&p.init(Ce,r.renderState)}if(pe&&pe.includes("camera-access")&&_){e.state.unbindTexture(),m=n.getBinding();for(let Ce=0;Ce<ve.length;Ce++){let Je=ve[Ce].camera;if(Je){let nt=h[Je];nt||(nt=new xr,h[Je]=nt);let He=m.getCameraImage(Je);nt.sourceTexture=He}}}}for(let ve=0;ve<T.length;ve++){let we=M[ve],pe=T[ve];we!==null&&pe!==void 0&&pe.update(we,he,f||a)}Ae&&Ae(Z,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),x=null}let Ve=new pc;Ve.setAnimationLoop(xe),this.setAnimationLoop=function(Z){Ae=Z},this.dispose=function(){}}},mx=new je,bc=new Le;bc.set(-1,0,0,0,1,0,0,0,1);function Ax(i,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function n(p,h){h.color.getRGB(p.fogColor.value,_l(i)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function r(p,h,S,R,w){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?s(p,h):h.isMeshLambertMaterial?(s(p,h),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(s(p,h),m(p,h)):h.isMeshPhongMaterial?(s(p,h),u(p,h),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(s(p,h),c(p,h),h.isMeshPhysicalMaterial&&A(p,h,w)):h.isMeshMatcapMaterial?(s(p,h),x(p,h)):h.isMeshDepthMaterial?s(p,h):h.isMeshDistanceMaterial?(s(p,h),_(p,h)):h.isMeshNormalMaterial?s(p,h):h.isLineBasicMaterial?(a(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?l(p,h,S,R):h.isSpriteMaterial?f(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===It&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===It&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);let S=e.get(h),R=S.envMap,w=S.envMapRotation;R&&(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4(mx.makeRotationFromEuler(w)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(bc),p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function a(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function l(p,h,S,R){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*S,p.scale.value=R*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function f(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function m(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function c(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function A(p,h,S){p.ior.value=h.ior,h.diffuseRoughness>0&&(p.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===It&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.retroreflectivity>0&&(p.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,h){h.matcap&&(p.matcap.value=h.matcap)}function _(p,h){let S=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function xx(i,e,t,n){let r={},s={};function a(S,R){let w=R.program;n.uniformBlockBinding(S,w,r[S.id])}function o(S,R){let w=r[S.id];w===void 0&&(x(S),w=l(S),r[S.id]=w,S.addEventListener("dispose",p));let T=R.program;n.updateUBOMapping(S,T);let M=e.render.frame;s[S.id]!==M&&(f(S),s[S.id]=M)}function l(S){let R=i.createBuffer(),w=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function f(S){let R=r[S.id],w=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let M=0,d=w.length;M<d;M++){let y=w[M];if(Array.isArray(y))for(let D=0,C=y.length;D<C;D++)u(y[D],M,D,T);else u(y,M,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,R,w,T){if(c(S,R,w,T)===!0){let M=S.__offset,d=S.value;if(Array.isArray(d)){let y=0;for(let D=0;D<d.length;D++){let C=d[D],B=_(C,!0);m(C,S.__data,y),y+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else m(d,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,S.__data)}}function m(S,R,w){typeof S=="number"||typeof S=="boolean"?R[w]=S:S.isMatrix3?(R[w]=S.elements[0],R[w+1]=S.elements[1],R[w+2]=S.elements[2],R[w+3]=0,R[w+4]=S.elements[3],R[w+5]=S.elements[4],R[w+6]=S.elements[5],R[w+7]=0,R[w+8]=S.elements[6],R[w+9]=S.elements[7],R[w+10]=S.elements[8],R[w+11]=0):ArrayBuffer.isView(S)?R.set(S.subarray(0,R.length-w),w):S.toArray(R,w)}function c(S,R,w,T){let M=S.value,d=R+"_"+w;if(Array.isArray(M)){T[d]===void 0&&(T[d]=[]);let y=T[d],D=!1;for(let C=0;C<M.length;C++)A(M[C],y,C)===!0&&(D=!0);return D}return A(M,T,d)}function A(S,R,w){if(R[w]===void 0)return typeof S=="number"||typeof S=="boolean"?R[w]=S:ArrayBuffer.isView(S)?R[w]=S.slice():R[w]=S.clone(),!0;{let T=R[w];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return R[w]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(T.equals(S)===!1)return T.copy(S),!0}}return!1}function x(S){let R=S.uniforms,w=0,T=16;for(let d=0,y=R.length;d<y;d++){let D=Array.isArray(R[d])?R[d]:[R[d]];for(let C=0,B=D.length;C<B;C++){let O=D[C],I=Array.isArray(O.value)?O.value:[O.value],k=Array.isArray(R[d])||Array.isArray(O.value),G=w;for(let H=0,K=I.length;H<K;H++){let W=I[H],j=_(W,k),Ae=w%T,xe=Ae%j.boundary,Ve=Ae+xe;w+=xe,Ve!==0&&T-Ve<j.storage&&(w+=T-Ve),H===0&&(G=w),w+=j.storage}let J=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new J((w-G)/Float32Array.BYTES_PER_ELEMENT),O.__offset=G}}let M=w%T;return M>0&&(w+=T-M),S.__size=w,S.__cache={},this}function _(S,R){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=16,w.storage=48):S.isMatrix4?(w.boundary=16,w.storage=64):S.isTexture?Ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(w.boundary=16,w.storage=S.byteLength):Ee("WebGLRenderer: Unsupported uniform value type.",S),R===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(S){let R=S.target;R.removeEventListener("dispose",p),i.deleteBuffer(r[R.id]),delete r[R.id],delete s[R.id]}function h(){for(let S in r)i.deleteBuffer(r[S]);r={},s={}}return{bind:a,update:o,dispose:h}}var gx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),En=null;function vx(){return En===null&&(En=new Ns(gx,16,16,$n,fn),En.name="DFG_LUT",En.minFilter=Ct,En.magFilter=Ct,En.wrapS=An,En.wrapT=An,En.generateMipmaps=!1,En.needsUpdate=!0),En}var Ya=class{constructor(e={}){let{canvas:t=ku(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:f=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:c=!1,outputBufferType:A=Lt}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let _=A,p=new Set([fa,la,oa]),h=new Set([Lt,ln,Xi,Ai,sa,aa]),S=new Uint32Array(4),R=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,d=[],y=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,B=!1,O=null,I=null,k=null,G=null;this._outputColorSpace=Ut;let J=0,H=0,K=null,W=-1,j=null,Ae=new $e,xe=new $e,Ve=null,Z=new ze(0),he=0,ve=t.width,we=t.height,pe=1,Be=null,ut=null,Ce=new $e(0,0,ve,we),Je=new $e(0,0,ve,we),nt=!1,He=new Yn,vt=new Us,lt=!1,Gt=!1,it=new je,en=new F,_t=new $e,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function Xt(){return K===null?pe:1}let L=n;function qt(v,P){return t.getContext(v,P)}let rt,st,se,pt,Re,De,b,g,N,$,Q,ie,ae,q,Y,re,ge,E,X,ee,ne,fe,ue;try{let v={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:f,powerPreference:u,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",ce,!1),L===null){let P="webgl2";if(L=qt(P,v),L===null)throw qt(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pe()}catch(v){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Te("WebGLRenderer: "+v.message),v}function Pe(){rt=new Pm(L),rt.init(),ne=new dx(L,rt),st=new vm(L,rt,e,ne),se=new ux(L,rt),st.reversedDepthBuffer&&c&&se.buffers.depth.setReversed(!0),I=L.createFramebuffer(),k=L.createFramebuffer(),G=L.createFramebuffer(),pt=new Dm(L),Re=new QA,De=new cx(L,rt,se,Re,st,ne,pt),b=new Rm(C),g=new Ld(L),fe=new xm(L,g),N=new Im(L,g,pt,fe),$=new Fm(L,N,g,fe,pt),E=new Bm(L,st,De),Y=new _m(Re),Q=new JA(C,b,rt,st,fe,Y),ie=new Ax(C,Re),ae=new jA,q=new rx(rt),ge=new Am(C,b,se,$,x,l),re=new fx(C,$,st),ue=new xx(L,pt,st,se),X=new gm(L,rt,pt),ee=new Lm(L,rt,pt),pt.programs=Q.programs,C.capabilities=st,C.extensions=rt,C.properties=Re,C.renderLists=ae,C.shadowMap=re,C.state=se,C.info=pt}_!==Lt&&(D=new Um(_,t.width,t.height,o,r,s));let te=new Bl(C,L);this.xr=te,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=rt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=rt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(v){v===void 0||v===pe||(pe=v,this.setSize(ve,we,!1))},this.getSize=function(v){return v.set(ve,we)},this.setSize=function(v,P,V=!0){if(te.isPresenting){Ee("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=v,we=P,t.width=Math.floor(v*pe),t.height=Math.floor(P*pe),V===!0&&(t.style.width=v+"px",t.style.height=P+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(ve*pe,we*pe).floor()},this.setDrawingBufferSize=function(v,P,V){ve=v,we=P,pe=V,t.width=Math.floor(v*V),t.height=Math.floor(P*V),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,v,P)},this.setEffects=function(v){if(_===Lt){Te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let P=0;P<v.length;P++)if(v[P].isOutputPass===!0){Ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(Ae)},this.getViewport=function(v){return v.copy(Ce)},this.setViewport=function(v,P,V,U){v.isVector4?Ce.set(v.x,v.y,v.z,v.w):Ce.set(v,P,V,U),se.viewport(Ae.copy(Ce).multiplyScalar(Xt()).round())},this.getScissor=function(v){return v.copy(Je)},this.setScissor=function(v,P,V,U){v.isVector4?Je.set(v.x,v.y,v.z,v.w):Je.set(v,P,V,U),se.scissor(xe.copy(Je).multiplyScalar(Xt()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(v){se.setScissorTest(nt=v)},this.setOpaqueSort=function(v){Be=v},this.setTransparentSort=function(v){ut=v},this.getClearColor=function(v){return v.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor(...arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha(...arguments)},this.clear=function(v=!0,P=!0,V=!0){let U=0;if(v){let z=!1;if(K!==null){let oe=K.texture.format;z=p.has(oe)}if(z){let oe=K.texture.type,_e=h.has(oe),le=ge.getClearColor(),me=ge.getClearAlpha(),be=le.r,Ie=le.g,Ge=le.b;_e?(S[0]=be,S[1]=Ie,S[2]=Ge,S[3]=me,L.clearBufferuiv(L.COLOR,0,S)):(R[0]=be,R[1]=Ie,R[2]=Ge,R[3]=me,L.clearBufferiv(L.COLOR,0,R))}else U|=L.COLOR_BUFFER_BIT}P&&(U|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(U|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U!==0&&L.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),O=v},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),D!==null&&D.dispose(),ge.dispose(),ae.dispose(),q.dispose(),De.dispose(),Re.dispose(),b.dispose(),$.dispose(),N.dispose(),fe.dispose(),ue.dispose(),Q.dispose(),te.dispose(),te.removeEventListener("sessionstart",gf),te.removeEventListener("sessionend",vf),ti.stop()};function Fe(v){v.preventDefault(),gl("WebGLRenderer: Context Lost."),B=!0}function Me(){gl("WebGLRenderer: Context Restored."),B=!1;let v=pt.autoReset,P=re.enabled,V=re.autoUpdate,U=re.needsUpdate,z=re.type;Pe(),pt.autoReset=v,re.enabled=P,re.autoUpdate=V,re.needsUpdate=U,re.type=z}function ce(v){Te("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Ne(v){let P=v.target;P.removeEventListener("dispose",Ne),ct(P)}function ct(v){tn(v),Re.remove(v)}function tn(v){let P=Re.get(v).programs;P!==void 0&&(P.forEach(function(V){Q.releaseProgram(V)}),(v.isShaderMaterial||v.isNodeMaterial)&&Q.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,V,U,z,oe){P===null&&(P=Bt);let _e=z.isMesh&&z.matrixWorld.determinantAffine()<0,le=Gc(v,P,V,U,z);se.setMaterial(U,_e);let me=V.index,be=1;if(U.wireframe===!0){if(me=N.getWireframeAttribute(V),me===void 0)return;be=2}let Ie=V.drawRange,Ge=V.attributes.position,Se=Ie.start*be,ke=(Ie.start+Ie.count)*be;oe!==null&&(Se=Math.max(Se,oe.start*be),ke=Math.min(ke,(oe.start+oe.count)*be)),me!==null?(Se=Math.max(Se,0),ke=Math.min(ke,me.count)):Ge!=null&&(Se=Math.max(Se,0),ke=Math.min(ke,Ge.count));let ft=ke-Se;if(ft<0||ft===1/0)return;fe.setup(z,U,le,V,me);let Ke,Qe=X;if(me!==null&&(Ke=g.get(me),Qe=ee,Qe.setIndex(Ke)),z.isMesh)U.wireframe===!0?(se.setLineWidth(U.wireframeLinewidth*Xt()),Qe.setMode(L.LINES)):Qe.setMode(L.TRIANGLES);else if(z.isLine){let St=U.linewidth;St===void 0&&(St=1),se.setLineWidth(St*Xt()),z.isLineSegments?Qe.setMode(L.LINES):z.isLineLoop?Qe.setMode(L.LINE_LOOP):Qe.setMode(L.LINE_STRIP)}else z.isPoints?Qe.setMode(L.POINTS):z.isSprite&&Qe.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))Qe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let St=z._multiDrawStarts,ye=z._multiDrawCounts,Et=z._multiDrawCount,Ye=me?g.get(me).bytesPerElement:1,ni=Re.get(U).currentProgram.getUniforms();for(let Mt=0;Mt<Et;Mt++)ni.setValue(L,"_gl_DrawID",Mt),Qe.render(St[Mt]/Ye,ye[Mt])}else if(z.isInstancedMesh)Qe.renderInstances(Se,ft,z.count);else if(V.isInstancedBufferGeometry){let St=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,ye=Math.min(V.instanceCount,St);Qe.renderInstances(Se,ft,ye)}else Qe.render(Se,ft)};function xf(v,P,V,U){O!==null&&v.isNodeMaterial&&O.setObject(U,v),lt===!0&&Y.setState(v,V,!1),v.transparent===!0&&v.side===bn&&v.forceSinglePass===!1?(v.side=It,v.needsUpdate=!0,ji(v,P,U),v.side=Kn,v.needsUpdate=!0,ji(v,P,U),v.side=bn):ji(v,P,U)}this.compile=function(v,P,V=null){V===null&&(V=v),O!==null&&O.renderStart(v,P,V),M=q.get(V),M.init(P),y.push(M),V.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(M.pushLight(z),z.castShadow&&M.pushShadow(z))}),v!==V&&v.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(M.pushLight(z),z.castShadow&&M.pushShadow(z))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),Gt=this.localClippingEnabled,lt=Y.init(this.clippingPlanes,Gt),lt===!0&&Y.setGlobalState(this.clippingPlanes,P),O!==null&&re.render(M.state.shadowsArray,V,P);let U=new Set;return v.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let oe=z.material;if(oe)if(Array.isArray(oe))for(let _e=0;_e<oe.length;_e++){let le=oe[_e];xf(le,V,P,z),U.add(le)}else xf(oe,V,P,z),U.add(oe)}),M=y.pop(),O!==null&&O.renderEnd(),U},this.compileAsync=function(v,P,V=null){let U=this.compile(v,P,V);return new Promise(z=>{function oe(){if(U.forEach(function(_e){let me=Re.get(_e).currentProgram;(me===void 0||me.isReady())&&U.delete(_e)}),U.size===0){z(v);return}setTimeout(oe,10)}rt.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let fo=null;function Vc(v){fo&&fo(v)}function gf(){ti.stop()}function vf(){ti.start()}let ti=new pc;ti.setAnimationLoop(Vc),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(v){fo=v,te.setAnimationLoop(v),v===null?ti.stop():ti.start()},te.addEventListener("sessionstart",gf),te.addEventListener("sessionend",vf),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){Te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;O!==null&&O.renderStart(v,P);let V=te.enabled===!0&&te.isPresenting===!0,U=D!==null&&(K===null||V)&&D.begin(C,K);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(P),P=te.getCamera()),v.isScene===!0&&v.onBeforeRender(C,v,P,K),M=q.get(v,y.length),M.init(P),M.state.textureUnits=De.getTextureUnits(),y.push(M),it.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?vt.setFromArrayCamera(P):He.setFromProjectionMatrix(it,Zt,P.reversedDepth),Gt=this.localClippingEnabled,lt=Y.init(this.clippingPlanes,Gt),T=ae.get(v,d.length),T.init(),d.push(T),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let _e=C.xr.getDepthSensingMesh();_e!==null&&uo(_e,P,-1/0,C.sortObjects)}uo(v,P,0,C.sortObjects),T.finish(),O!==null&&O.updateLights(M.state.lightsArray),C.sortObjects===!0&&T.sort(Be,ut),Wt=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Wt&&ge.addToRenderList(T,v),this.info.autoReset===!0&&this.info.reset(),lt===!0&&Y.beginShadows();let z=M.state.shadowsArray;if(re.render(z,v,P),lt===!0&&Y.endShadows(),(U&&D.hasRenderPass())===!1){let _e=T.opaque,le=T.transmissive;if(M.setupLights(),P.isArrayCamera){let me=P.cameras;if(le.length>0)for(let be=0,Ie=me.length;be<Ie;be++){let Ge=me[be];yf(_e,le,v,Ge)}Wt&&ge.render(v);for(let be=0,Ie=me.length;be<Ie;be++){let Ge=me[be];_f(T,v,Ge,Ge.viewport)}}else le.length>0&&yf(_e,le,v,P),Wt&&ge.render(v),_f(T,v,P)}K!==null&&H===0&&(De.updateMultisampleRenderTarget(K),De.updateRenderTargetMipmap(K)),U&&D.end(C),v.isScene===!0&&v.onAfterRender(C,v,P),fe.resetDefaultState(),W=-1,j=null,y.pop(),y.length>0?(M=y[y.length-1],De.setTextureUnits(M.state.textureUnits),lt===!0&&Y.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,d.pop(),d.length>0?T=d[d.length-1]:T=null,O!==null&&O.renderEnd()};function uo(v,P,V,U){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)V=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLight)M.pushLight(v),v.castShadow&&M.pushShadow(v);else if(v.isSprite){let _e=P.isArrayCamera?vt:He;if(!v.frustumCulled||v.intersectsFrustum(_e)){U&&_t.setFromMatrixPosition(v.matrixWorld).applyMatrix4(it);let le=$.update(v),me=v.material;me.visible&&T.push(v,le,me,V,_t.z,null,P)}}else if(v.isMesh||v.isLine||v.isPoints){let _e=P.isArrayCamera?vt:He;if(!v.frustumCulled||v.intersectsFrustum(_e)){let le=$.update(v),me=v.material;if(U&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),_t.copy(v.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),_t.copy(le.boundingSphere.center)),_t.applyMatrix4(v.matrixWorld).applyMatrix4(it)),Array.isArray(me)){let be=le.groups;for(let Ie=0,Ge=be.length;Ie<Ge;Ie++){let Se=be[Ie],ke=me[Se.materialIndex];ke&&ke.visible&&T.push(v,le,ke,V,_t.z,Se,P)}}else me.visible&&T.push(v,le,me,V,_t.z,null,P)}}}let oe=v.children;for(let _e=0,le=oe.length;_e<le;_e++)uo(oe[_e],P,V,U)}function _f(v,P,V,U){let{opaque:z,transmissive:oe,transparent:_e}=v;M.setupLightsView(V),lt===!0&&Y.setGlobalState(C.clippingPlanes,V),U&&se.viewport(Ae.copy(U)),z.length>0&&Wr(z,P,V),oe.length>0&&Wr(oe,P,V),_e.length>0&&Wr(_e,P,V),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function yf(v,P,V,U){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[U.id]===void 0){let Se=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[U.id]=new zt(1,1,{generateMipmaps:!0,type:Se?fn:Lt,minFilter:mi,samples:Math.max(4,st.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:We.workingColorSpace})}let oe=M.state.transmissionRenderTarget[U.id],_e=U.viewport||Ae;oe.setSize(_e.z*C.transmissionResolutionScale,_e.w*C.transmissionResolutionScale);let le=C.getRenderTarget(),me=C.getActiveCubeFace(),be=C.getActiveMipmapLevel();C.setRenderTarget(oe),C.getClearColor(Z),he=C.getClearAlpha(),he<1&&C.setClearColor(16777215,.5),C.clear(),Wt&&ge.render(V);let Ie=C.toneMapping;C.toneMapping=wn;let Ge=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),M.setupLightsView(U),lt===!0&&Y.setGlobalState(C.clippingPlanes,U),Wr(v,V,U),De.updateMultisampleRenderTarget(oe),De.updateRenderTargetMipmap(oe),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let ke=0,ft=P.length;ke<ft;ke++){let Ke=P[ke],{object:Qe,geometry:St,material:ye,group:Et}=Ke;if(ye.side===bn&&Qe.layers.test(U.layers)){let Ye=ye.side;ye.side=It,ye.needsUpdate=!0,Sf(Qe,V,U,St,ye,Et),ye.side=Ye,ye.needsUpdate=!0,Se=!0}}Se===!0&&(De.updateMultisampleRenderTarget(oe),De.updateRenderTargetMipmap(oe))}C.setRenderTarget(le,me,be),C.setClearColor(Z,he),Ge!==void 0&&(U.viewport=Ge),C.toneMapping=Ie}function Wr(v,P,V){let U=P.isScene===!0?P.overrideMaterial:null;for(let z=0,oe=v.length;z<oe;z++){let _e=v[z],{object:le,geometry:me,group:be}=_e,Ie=_e.material;Ie.allowOverride===!0&&U!==null&&(Ie=U),le.layers.test(V.layers)&&Sf(le,P,V,me,Ie,be)}}function Sf(v,P,V,U,z,oe){O!==null&&z.isNodeMaterial&&O.setObject(v,z),v.onBeforeRender(C,P,V,U,z,oe),v.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),z.onBeforeRender(C,P,V,U,v,oe),z.transparent===!0&&z.side===bn&&z.forceSinglePass===!1?(z.side=It,z.needsUpdate=!0,C.renderBufferDirect(V,P,U,z,v,oe),z.side=Kn,z.needsUpdate=!0,C.renderBufferDirect(V,P,U,z,v,oe),z.side=bn):C.renderBufferDirect(V,P,U,z,v,oe),v.onAfterRender(C,P,V,U,z,oe)}function Mf(v){let P=0;for(let V of v)V.texture!==null&&P++;return P}function ji(v,P,V){P.isScene!==!0&&(P=Bt);let U=Re.get(v),z=M.state.lights,oe=M.state.shadowsArray,_e=z.state.version,le=Q.getParameters(v,z.state,oe,P,V,M.state.lightProbeGridArray),me=Q.getProgramCacheKey(le),be=U.programs;U.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,U.fog=P.fog;let Ie=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;U.envMap=b.get(v.envMap||U.environment,Ie),U.envMapRotation=U.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,be===void 0&&(v.addEventListener("dispose",Ne),be=new Map,U.programs=be,U.programVariants=new Map);let Ge=be.get(me);if(Ge!==void 0){if(U.currentProgram===Ge&&U.lightsStateVersion===_e)return wf(v,le),Ge}else le.uniforms=Q.getUniforms(v),O!==null&&v.isNodeMaterial&&O.build(v,V,le),v.onBeforeCompile(le,C),Ge=Q.acquireProgram(le,me),be.set(me,Ge),U.uniforms=le.uniforms;let Se=U.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Se.clippingPlanes=Y.uniform),wf(v,le),U.needsLights=Xc(v),U.lightsStateVersion=_e,U.needsLights&&(Se.ambientLightColor.value=z.state.ambient,Se.sunLights.value=z.state.sun,Se.sunLightShadows.value=z.state.sunShadow,Se.directionalLights.value=z.state.directional,Se.directionalLightShadows.value=z.state.directionalShadow,Se.spotLights.value=z.state.spot,Se.spotLightShadows.value=z.state.spotShadow,Se.rectAreaLights.value=z.state.rectArea,Se.ltc_1.value=z.state.rectAreaLTC1,Se.ltc_2.value=z.state.rectAreaLTC2,Se.pointLights.value=z.state.point,Se.pointLightShadows.value=z.state.pointShadow,Se.hemisphereLights.value=z.state.hemi,Se.sunShadowMatrix.value=z.state.sunShadowMatrix,Se.sunShadowCascade.value=z.state.sunShadowCascade,Se.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Se.spotLightMatrix.value=z.state.spotLightMatrix,Se.spotLightMap.value=z.state.spotLightMap,Se.pointShadowMatrix.value=z.state.pointShadowMatrix),U.numLightProbeGrids=Mf(M.state.lightProbeGridArray),U.currentProgram=Ge,U.uniformsList=null,Ge}function Hc(v,P,V,U,z){let oe=Re.get(v),_e=oe.currentProgram.id+","+U+","+z,le=oe.programVariants.get(_e);return le===void 0?(le=ji(v,P,V),oe.programVariants.set(_e,le)):(oe.currentProgram=le,oe.uniformsList=null,oe.outputColorSpace=U,oe.toneMapping=z),le}function bf(v){if(v.uniformsList===null){let P=v.currentProgram.getUniforms();v.uniformsList=qi.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function wf(v,P){let V=Re.get(v);V.outputColorSpace=P.outputColorSpace,V.batching=P.batching,V.batchingColor=P.batchingColor,V.instancing=P.instancing,V.instancingColor=P.instancingColor,V.instancingMorph=P.instancingMorph,V.skinning=P.skinning,V.morphTargets=P.morphTargets,V.morphNormals=P.morphNormals,V.morphColors=P.morphColors,V.morphTargetsCount=P.morphTargetsCount,V.numClippingPlanes=P.numClippingPlanes,V.numIntersection=P.numClipIntersection,V.vertexAlphas=P.vertexAlphas,V.vertexTangents=P.vertexTangents,V.toneMapping=P.toneMapping}function Gc(v,P,V,U,z){P.isScene!==!0&&(P=Bt),De.resetTextureUnits();let oe=P.fog,_e=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?P.environment:null,le=K===null?C.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:We.workingColorSpace,me=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap,be=b.get(U.envMap||_e,me),Ie=U.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ge=!!V.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),Se=!!V.morphAttributes.position,ke=!!V.morphAttributes.normal,ft=!!V.morphAttributes.color,Ke=wn;U.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ke=C.toneMapping);let Qe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,St=Qe!==void 0?Qe.length:0,ye=Re.get(U),Et=M.state.lights;if(lt===!0&&(Gt===!0||v!==j)){let et=v===j&&U.id===W;Y.setState(U,v,et)}let Ye=!1,ni=!1;U.version===ye.__version?ye.needsLights&&ye.lightsStateVersion!==Et.state.version||z.isBatchedMesh&&ye.batching===!1||!z.isBatchedMesh&&ye.batching===!0||z.isBatchedMesh&&ye.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&ye.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&ye.instancing===!1||!z.isInstancedMesh&&ye.instancing===!0||z.isSkinnedMesh&&ye.skinning===!1||!z.isSkinnedMesh&&ye.skinning===!0||z.isInstancedMesh&&ye.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&ye.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&ye.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&ye.instancingMorph===!1&&z.morphTexture!==null||ye.envMap!==be||U.fog===!0&&ye.fog!==oe||ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==Y.numPlanes||ye.numIntersection!==Y.numIntersection)||ye.vertexAlphas!==Ie||ye.vertexTangents!==Ge||ye.morphTargets!==Se||ye.morphNormals!==ke||ye.morphColors!==ft||ye.morphTargetsCount!==St||ye.numLightProbeGrids!==Mf(M.state.lightProbeGridArray)?Ye=!0:(ye.outputColorSpace!==le||ye.toneMapping!==Ke)&&(ni=!0):(Ye=!0,ye.__version=U.version);let Mt=ye.currentProgram;(Ye===!0||ni===!0)&&(Mt=ni===!0?Hc(U,P,z,le,Ke):ji(U,P,z),O&&U.isNodeMaterial&&O.onUpdateProgram(U,Mt,ye));let Xr=!1,Hn=!1,ii=!1,qe=Mt.getUniforms(),gt=ye.uniforms;if(se.useProgram(Mt.program)&&(Xr=!0,Hn=!0,ii=!0),U.id!==W&&(W=U.id,Hn=!0),Xr||j!==v){se.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),qe.setValue(L,"projectionMatrix",v.projectionMatrix),qe.setValue(L,"viewMatrix",v.matrixWorldInverse);let mt=qe.map.cameraPosition;mt!==void 0&&mt.setValue(L,en.setFromMatrixPosition(v.matrixWorld)),st.logarithmicDepthBuffer&&qe.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&qe.setValue(L,"isOrthographic",v.isOrthographicCamera===!0),j!==v&&(j=v,Hn=!0,ii=!0)}if(ye.needsLights&&(Et.state.sunShadowMap.length>0&&qe.setValue(L,"sunShadowMap",Et.state.sunShadowMap,De),Et.state.directionalShadowMap.length>0&&qe.setValue(L,"directionalShadowMap",Et.state.directionalShadowMap,De),Et.state.spotShadowMap.length>0&&qe.setValue(L,"spotShadowMap",Et.state.spotShadowMap,De),Et.state.pointShadowMap.length>0&&qe.setValue(L,"pointShadowMap",Et.state.pointShadowMap,De)),z.isSkinnedMesh){qe.setOptional(L,z,"bindMatrix"),qe.setOptional(L,z,"bindMatrixInverse");let et=z.skeleton;et&&(et.boneTexture===null&&et.computeBoneTexture(),qe.setValue(L,"boneTexture",et.boneTexture,De))}z.isBatchedMesh&&(qe.setOptional(L,z,"batchingTexture"),qe.setValue(L,"batchingTexture",z._matricesTexture,De),qe.setOptional(L,z,"batchingIdTexture"),qe.setValue(L,"batchingIdTexture",z._indirectTexture,De),qe.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&qe.setValue(L,"batchingColorTexture",z._colorsTexture,De));let nn=V.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&E.update(z,V,Mt),(Hn||ye.receiveShadow!==z.receiveShadow)&&(ye.receiveShadow=z.receiveShadow,qe.setValue(L,"receiveShadow",z.receiveShadow)),(U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial)&&U.envMap===null&&P.environment!==null&&(gt.envMapIntensity.value=P.environmentIntensity),gt.dfgLUT!==void 0&&(gt.dfgLUT.value=vx()),Hn){if(qe.setValue(L,"toneMappingExposure",C.toneMappingExposure),ye.needsLights&&Wc(gt,ii),oe&&U.fog===!0&&ie.refreshFogUniforms(gt,oe),ie.refreshMaterialUniforms(gt,U,pe,we,M.state.transmissionRenderTarget[v.id]),ye.needsLights&&ye.numLightProbeGrids>0){let et=w,mt=0;for(let hn of M.state.lightProbeGridArray)hn.texture!==null&&(et.textures[mt]=hn.texture,et.min[mt]=hn.boundingBox.min,et.max[mt]=hn.boundingBox.max,et.resolution[mt]=hn.resolution,et.intensity[mt]=hn.intensity,mt++);for(let hn in et)et[hn].length=mt;gt.probesSH.value=et.textures,gt.probesMin.value=et.min,gt.probesMax.value=et.max,gt.probesResolution.value=et.resolution,gt.probesIntensity.value=et.intensity}qi.upload(L,bf(ye),gt,De)}if(U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(qi.upload(L,bf(ye),gt,De),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&qe.setValue(L,"center",z.center),qe.setValue(L,"modelViewMatrix",z.modelViewMatrix),qe.setValue(L,"normalMatrix",z.normalMatrix),qe.setValue(L,"modelMatrix",z.matrixWorld),U.uniformsGroups!==void 0){let et=U.uniformsGroups;for(let mt=0,hn=et.length;mt<hn;mt++){let Ef=et[mt];ue.update(Ef,Mt),ue.bind(Ef,Mt)}}return Mt}function Wc(v,P){v.ambientLightColor.needsUpdate=P,v.sunLights.needsUpdate=P,v.sunLightShadows.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function Xc(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(v,P,V){let U=Re.get(v);U.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,U.__autoAllocateDepthBuffer===!1&&(U.__useRenderToTexture=!1),Re.get(v.texture).__webglTexture=P,Re.get(v.depthTexture).__webglTexture=U.__autoAllocateDepthBuffer?void 0:V,U.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,P){let V=Re.get(v);V.__webglFramebuffer=P,V.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,V=0){K=v,J=P,H=V;let U=null,z=!1,oe=!1;if(v){let le=Re.get(v);if(le.__useDefaultFramebuffer!==void 0){se.bindFramebuffer(L.FRAMEBUFFER,le.__webglFramebuffer),Ae.copy(v.viewport),xe.copy(v.scissor),Ve=v.scissorTest,se.viewport(Ae),se.scissor(xe),se.setScissorTest(Ve),W=-1;return}else if(le.__webglFramebuffer===void 0)De.setupRenderTarget(v);else if(le.__hasExternalTextures)De.rebindTextures(v,Re.get(v.texture).__webglTexture,Re.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Ie=v.depthTexture;if(le.__boundDepthTexture!==Ie){if(Ie!==null&&Re.has(Ie)&&(v.width!==Ie.image.width||v.height!==Ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(v)}}let me=v.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(oe=!0);let be=Re.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(be[P])?U=be[P][V]:U=be[P],z=!0):v.samples>0&&De.useMultisampledRTT(v)===!1?U=Re.get(v).__webglMultisampledFramebuffer:Array.isArray(be)?U=be[V]:U=be,Ae.copy(v.viewport),xe.copy(v.scissor),Ve=v.scissorTest}else Ae.copy(Ce).multiplyScalar(pe).round(),xe.copy(Je).multiplyScalar(pe).round(),Ve=nt;if(V!==0&&(U=I),se.bindFramebuffer(L.FRAMEBUFFER,U)&&se.drawBuffers(v,U),se.viewport(Ae),se.scissor(xe),se.setScissorTest(Ve),z){let le=Re.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+P,le.__webglTexture,V)}else if(oe){let le=P;for(let me=0;me<v.textures.length;me++){let be=Re.get(v.textures[me]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+me,be.__webglTexture,V,le)}}else if(v!==null&&V!==0){let le=Re.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,le.__webglTexture,V)}W=-1};function Tf(v){let P=Re.get(v);return(P.__readFormat!==v.format||P.__readType!==v.type)&&(P.__readFormat=v.format,P.__readType=v.type,P.__formatReadable=st.textureFormatReadable(v.format),P.__typeReadable=st.textureTypeReadable(v.type)),P}this.readRenderTargetPixels=function(v,P,V,U,z,oe,_e,le=0){if(!(v&&v.isWebGLRenderTarget)){Te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Re.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&_e!==void 0&&(me=me[_e]),Array.isArray(me)&&(me=me[0]),me){let be=se.getBoundFramebuffer(L.READ_FRAMEBUFFER);se.bindFramebuffer(L.READ_FRAMEBUFFER,me);try{let Ie=v.textures[le],Ge=Ie.format,Se=Ie.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+le);let ke=Tf(Ie);if(ke.__formatReadable===!1){Te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){Te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-U&&V>=0&&V<=v.height-z&&L.readPixels(P,V,U,z,ne.convert(Ge),ne.convert(Se),oe)}finally{se.bindFramebuffer(L.READ_FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(v,P,V,U,z,oe,_e,le=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Re.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&_e!==void 0&&(me=me[_e]),Array.isArray(me)&&(me=me[0]),me)if(P>=0&&P<=v.width-U&&V>=0&&V<=v.height-z){let be=se.getBoundFramebuffer(L.READ_FRAMEBUFFER);se.bindFramebuffer(L.READ_FRAMEBUFFER,me);let Ie=v.textures[le],Ge=Ie.format,Se=Ie.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+le);let ke=Tf(Ie);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ft),L.bufferData(L.PIXEL_PACK_BUFFER,oe.byteLength,L.STREAM_READ),L.readPixels(P,V,U,z,ne.convert(Ge),ne.convert(Se),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),se.bindFramebuffer(L.READ_FRAMEBUFFER,be);let Ke=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Vu(L,Ke,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ft),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,oe),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(ft),L.deleteSync(Ke),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,P=null,V=0){let U=Math.pow(2,-V),z=Math.floor(v.image.width*U),oe=Math.floor(v.image.height*U),_e=P!==null?P.x:0,le=P!==null?P.y:0;De.setTexture2D(v,0),se.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,_e,le,z,oe),se.unbindTexture()},this.copyTextureToTexture=function(v,P,V=null,U=null,z=0,oe=0){let _e,le,me,be,Ie,Ge,Se,ke,ft,Ke=v.isCompressedTexture?v.mipmaps[oe]:v.image;if(V!==null)_e=V.max.x-V.min.x,le=V.max.y-V.min.y,me=V.isBox3?V.max.z-V.min.z:1,be=V.min.x,Ie=V.min.y,Ge=V.isBox3?V.min.z:0;else{let qe=Math.pow(2,-z);_e=Math.floor(v.width*qe),le=Math.floor(v.height*qe),v.isDataArrayTexture?me=Ke.depth:v.isData3DTexture?me=Math.floor(Ke.depth*qe):me=1,be=0,Ie=0,Ge=0}U!==null?(Se=U.x,ke=U.y,ft=U.z):(Se=0,ke=0,ft=0);let Qe=ne.convert(P.format),St=ne.convert(P.type),ye;P.isData3DTexture?(De.setTexture3D(P,0),ye=L.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(De.setTexture2DArray(P,0),ye=L.TEXTURE_2D_ARRAY):(De.setTexture2D(P,0),ye=L.TEXTURE_2D),se.activeTexture(L.TEXTURE0),se.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,P.flipY),se.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),se.pixelStorei(L.UNPACK_ALIGNMENT,P.unpackAlignment);let Et=se.getParameter(L.UNPACK_ROW_LENGTH),Ye=se.getParameter(L.UNPACK_IMAGE_HEIGHT),ni=se.getParameter(L.UNPACK_SKIP_PIXELS),Mt=se.getParameter(L.UNPACK_SKIP_ROWS),Xr=se.getParameter(L.UNPACK_SKIP_IMAGES);se.pixelStorei(L.UNPACK_ROW_LENGTH,Ke.width),se.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ke.height),se.pixelStorei(L.UNPACK_SKIP_PIXELS,be),se.pixelStorei(L.UNPACK_SKIP_ROWS,Ie),se.pixelStorei(L.UNPACK_SKIP_IMAGES,Ge);let Hn=v.isDataArrayTexture||v.isData3DTexture,ii=P.isDataArrayTexture||P.isData3DTexture;if(v.isDepthTexture){let qe=Re.get(v),gt=Re.get(P),nn=Re.get(qe.__renderTarget),et=Re.get(gt.__renderTarget);se.bindFramebuffer(L.READ_FRAMEBUFFER,nn.__webglFramebuffer),se.bindFramebuffer(L.DRAW_FRAMEBUFFER,et.__webglFramebuffer);for(let mt=0;mt<me;mt++)Hn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Re.get(v).__webglTexture,z,Ge+mt),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Re.get(P).__webglTexture,oe,ft+mt)),L.blitFramebuffer(be,Ie,be+_e,Ie+le,Se,ke,Se+_e,ke+le,L.DEPTH_BUFFER_BIT,L.NEAREST);se.bindFramebuffer(L.READ_FRAMEBUFFER,null),se.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||v.isRenderTargetTexture||Re.has(v)){let qe=Re.get(v),gt=Re.get(P);se.bindFramebuffer(L.READ_FRAMEBUFFER,k),se.bindFramebuffer(L.DRAW_FRAMEBUFFER,G);for(let nn=0;nn<me;nn++)Hn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,qe.__webglTexture,z,Ge+nn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,qe.__webglTexture,z),ii?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,gt.__webglTexture,oe,ft+nn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,gt.__webglTexture,oe),z!==0?L.blitFramebuffer(be,Ie,be+_e,Ie+le,Se,ke,Se+_e,ke+le,L.COLOR_BUFFER_BIT,L.NEAREST):ii?L.copyTexSubImage3D(ye,oe,Se,ke,ft+nn,be,Ie,_e,le):L.copyTexSubImage2D(ye,oe,Se,ke,be,Ie,_e,le);se.bindFramebuffer(L.READ_FRAMEBUFFER,null),se.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ii?v.isDataTexture||v.isData3DTexture?L.texSubImage3D(ye,oe,Se,ke,ft,_e,le,me,Qe,St,Ke.data):P.isCompressedArrayTexture?L.compressedTexSubImage3D(ye,oe,Se,ke,ft,Ke.width,Ke.height,me,Qe,Ke.data):L.texSubImage3D(ye,oe,Se,ke,ft,_e,le,me,Qe,St,Ke):v.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,oe,Se,ke,_e,le,Qe,St,Ke.data):v.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,oe,Se,ke,Ke.width,Ke.height,Qe,Ke.data):L.texSubImage2D(L.TEXTURE_2D,oe,Se,ke,_e,le,Qe,St,Ke);se.pixelStorei(L.UNPACK_ROW_LENGTH,Et),se.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ye),se.pixelStorei(L.UNPACK_SKIP_PIXELS,ni),se.pixelStorei(L.UNPACK_SKIP_ROWS,Mt),se.pixelStorei(L.UNPACK_SKIP_IMAGES,Xr),oe===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&L.generateMipmap(ye),se.unbindTexture()},this.initRenderTarget=function(v){Re.get(v).__webglFramebuffer===void 0&&De.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?De.setTextureCube(v,0):v.isData3DTexture?De.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?De.setTexture2DArray(v,0):De.setTexture2D(v,0),se.unbindTexture()},this.resetState=function(){J=0,H=0,K=null,se.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=We._getDrawingBufferColorSpace(e),t.unpackColorSpace=We._getUnpackColorSpace()}};var zr=new F;function jt(i,e,t,n,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;zr.copy(e),zr[n]=0,zr.normalize();let f=.5*a/(a+o),u=1-zr.angleTo(i)/l;return Math.sign(zr[t])===1?u*f:o/(a+o)+f+f*(1-u)}var Qa=class i extends Sn{constructor(e=1,t=1,n=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new F,f=new F,u=new F(e,t,n).divideScalar(2).subScalar(s),m=this.attributes.position.array,c=this.attributes.normal.array,A=this.attributes.uv.array,x=m.length/6,_=new F,p=.5/a;for(let h=0,S=0;h<m.length;h+=3,S+=2)switch(l.fromArray(m,h),f.copy(l),f.x-=Math.sign(f.x)*p,f.y-=Math.sign(f.y)*p,f.z-=Math.sign(f.z)*p,f.normalize(),m[h+0]=u.x*Math.sign(l.x)+f.x*s,m[h+1]=u.y*Math.sign(l.y)+f.y*s,m[h+2]=u.z*Math.sign(l.z)+f.z*s,c[h+0]=f.x,c[h+1]=f.y,c[h+2]=f.z,Math.floor(h/x)){case 0:_.set(1,0,0),A[S+0]=jt(_,f,"z","y",s,n),A[S+1]=1-jt(_,f,"y","z",s,t);break;case 1:_.set(-1,0,0),A[S+0]=1-jt(_,f,"z","y",s,n),A[S+1]=1-jt(_,f,"y","z",s,t);break;case 2:_.set(0,1,0),A[S+0]=1-jt(_,f,"x","z",s,e),A[S+1]=jt(_,f,"z","x",s,n);break;case 3:_.set(0,-1,0),A[S+0]=1-jt(_,f,"x","z",s,e),A[S+1]=1-jt(_,f,"z","x",s,n);break;case 4:_.set(0,0,1),A[S+0]=1-jt(_,f,"x","y",s,e),A[S+1]=1-jt(_,f,"y","x",s,t);break;case 5:_.set(0,0,-1),A[S+0]=jt(_,f,"x","y",s,e),A[S+1]=1-jt(_,f,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Ka={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var wc=([i,e,t])=>{let n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(e).forEach(r=>{n.setAttribute(r,String(e[r]))}),t?.length&&t.forEach(r=>{let s=wc(r);n.appendChild(s)}),n},Tc=(i,e={})=>{let n={...Ka,...e};return wc(["svg",n,i])};var Ec=(...i)=>{let e=new Set;for(let t of i)if(typeof t=="string")for(let n of t.split(/\s+/))n&&e.add(n);return[...e].join(" ")};var Fl=i=>{if(i==null||typeof i!="object")return!1;for(let e in i)if(Object.prototype.hasOwnProperty.call(i,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&i[e]!=null)return!0;return!1};var Cc=i=>{let e="",t=!1;for(let n of i){if(n==="-"||n==="_"||n<=" "){t=e.length>0;continue}e.length===0?e+=n.toLowerCase():e+=t?n.toUpperCase():n,t=!1}return e};var Rc=i=>{let e=Cc(i);return e.charAt(0).toUpperCase()+e.slice(1)};var yx=i=>Array.from(i.attributes).reduce((e,t)=>(e[t.name]=t.value,e),{}),Pc=i=>typeof i=="string"?i.split(" ").filter(Boolean):!i||!i.class?[]:i.class&&typeof i.class=="string"?i.class.split(" ").filter(Boolean):i.class&&Array.isArray(i.class)?i.class.filter(Boolean):[],Nl=(i,{nameAttr:e,icons:t,attrs:n})=>{let r=i.getAttribute(e);if(r==null)return;let s=Rc(r),a=t[s];if(!a)return console.warn(`${i.outerHTML} icon name was not found in the provided icons object.`);let o=yx(i),l=Fl(o)||Fl(n)?{}:{"aria-hidden":"true"},f={...Ka,"data-lucide":r,...l,...n,...o},u=Pc(o),m=Pc(n),c=Ec("lucide",`lucide-${r}`,...u,...m);c&&Object.assign(f,{class:c});let A=Tc(a,f);return i.parentNode?.replaceChild(A,i)};var Ul=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];var Ol=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];var kl=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];var zl=[["path",{d:"m6 9 6 6 6-6"}]];var Vl=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"M12 11h4"}],["path",{d:"M12 16h4"}],["path",{d:"M8 11h.01"}],["path",{d:"M8 16h.01"}]];var Hl=[["path",{d:"M5 12h14"}]];var Gl=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var Wl=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13"}]];var Xl=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];var ql=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];var Yl=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];var Zl=[["path",{d:"M16 10a4 4 0 0 1-8 0"}],["path",{d:"M3.103 6.034h17.794"}],["path",{d:"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"}]];var Jl=[["line",{x1:"10",x2:"14",y1:"2",y2:"2"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11"}],["circle",{cx:"12",cy:"14",r:"8"}]];var ja=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];var Ql=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];var Kl=[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"}]];var jl=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var $l=({icons:i={},nameAttr:e="data-lucide",attrs:t={},root:n=document,inTemplates:r}={})=>{if(!Object.values(i).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof n>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(n.querySelectorAll(`[${e}]`)).forEach(a=>Nl(a,{nameAttr:e,icons:i,attrs:t})),r&&Array.from(n.querySelectorAll("template")).forEach(o=>$l({icons:i,nameAttr:e,attrs:t,root:o.content,inTemplates:r})),e==="data-lucide"){let a=n.querySelectorAll("[icon-name]");a.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(a).forEach(o=>Nl(o,{nameAttr:"icon-name",icons:i,attrs:t})))}};var Ic=["data:image/webp;base64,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","data:image/webp;base64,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","data:image/webp;base64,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","data:image/webp;base64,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","data:image/webp;base64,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","data:image/webp;base64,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","data:image/webp;base64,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","data:image/webp;base64,UklGRtAFAABXRUJQVlA4WAoAAAAwAAAAHwEA2QAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZBTFBI8QAAAAEnIBBI4WYXEREGxNpW40aI4wKkKAUoWAV4KyCR6L+p7Ag8+yii/xMA3f/d/7/x+3CiZb0mCvZ5qvzkOgbDPFV+6RatIn79Fp1Bp8pv3aI1vvDbR2dKYombMySx0GhGYrFoRGK5m7OhCuJsQmHR0YDEwlG/Ii2rl1g8alfkDdpVeVm5xA2ibucWBt0uLWTdyu6o3X/9S2V3XFo46nZuYdAtteB0gyJvA+UneagdFGkZ1E/SUD+YZSFYOEsisHGWQ2Clr0IQ7PSLhNGBqb6+KyOYG9Z3jAcw2c/ra1ZyYLcPtNZHtpUOsAfDbej+7/7/KAMAVlA4IOgCAACQHgCdASogAdoAPjEYi0QiIaERvxwkIAMEtLdwulCGbE1O/EeMjtrPMB+yHrd+hjeAN4u/dvKUQxyMDCqgCEVgWvx61MWFy1+PWpiwuWvx61MWFy1+PWpiwuWvw56X5Bxpn7j3WidFPRH3eFy18tbXfDAOR0535VBleOI6IxNrPDvTQv3hctfLYkl/UnoIoty3+/NiPT7W0xxJIsBxQTf9wKCKwLX47DKWgX5JZtpctfj1mfUYWU9UEx+ly1+PWYD2HjIjcQgFL4KklLT2Q06RaoIoCKRctfjsp7KSN7ia2nTSEVgWvx61MWFy1+PWpiwuWvx61MWFy1+PWpbgAP7/2doAAAAAzv//LTXzgDATWFfewv/lNj/CSWHnOZE/7dYQFhY+HMfPKD//wvuBJlchdt2LvW7r71pUYlWvdF1eGBNI13OFXSJq9IHZ5t0TQ148xv7hIrZNdbKxRpiD2eEkrllOkWInep5VBOsi4TbZ6RN+4jV4BsHyH+Dv//BJNQMRa38zpPoCiF9VIxWU5/Sl//8g765zIPMVp49BOLpMr9XBXjGNnS9p9p1eBPjoBfBsxbXsXYsyMiy/ee1gZxlJnSYBOoQuzhtmdrm66rVsNfoCOpIB15sHREJ0ueOGZf/i9s3nVPeg7TUfkmCJFEV9v2lit4JOlWhKMNu1+W5biDbQKnoMX3NtNIMU3Bcsxc7qaHIFc6mvE1U/0SLj543v01axUAUNLWohKwojGYDdDuzRA4CEODgjgDefDeCY0ikVnZLB2jy8CDPIpTrysXBrex4A4ZJpqyqxBFkVcPNYFOBvxmvtiO1iKKEMAQ5KeNge41zDtpj8KpUXDuUWuucVSsstBC+rKlbqUeePoE4OdRTX0/zu6dUNg0MH4s8Ts/83HxxrPd1vL83Kk0oPL4naJAKUYaXu0/a4X6XrwtARF0EPUgUYMD3JI0Q5zBWO///FZJe3sv16NwMefkBTqEn4AAAAAAAAAAA=","data:image/webp;base64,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","data:image/webp;base64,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","data:image/webp;base64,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","data:image/webp;base64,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","data:image/webp;base64,UklGRrwFAABXRUJQVlA4WAoAAAAwAAAAHwEA2QAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZBTFBIDAEAAAEnIBBI4WYXEREG7Nq24jYPrALASwVImAI0FQDo9V9VIt7PvZmjiP5PgNz+/yY6p5RSpCFs+u7LUTDp1cMTMGmnw1d7Mr6TDu2GF/ocHR7dQkfpG9DVvpGOjO6kQw3BBQtHh8e20FEsBmzVYqQjYzvpUFNowcbR4ZEtdBSbAVnlKCM76VBjYIElj2uho1gNuCpLGdfJ0oGr0VGtRlzByuGSxcYL8tXiKdjD2ZO9wI/7lZcXDuOcVFOKwqSqkHn77/bf7b8vgBBVY6Rh2vTt4xUp2PTy7uBNTTsPh65pdwa3qKHHVi0GOsafJYvFA1s4DRw2Wfq8oJ/PDi/4w3peSE44jGnf9z095fb/1yxWUDggugIAAHAfAJ0BKiAB2gA+MRiLRCIhoRIN/AwgAwS0t3C6UI2LLUptVcB+3v5O/HvU52yHmA/WD1cP7p+oHua/6u+AegB+lHWy5DMHBg1AEHrAsoGoAg9YFlA1AEHrAryr8CsTUXuCAmFMpEThWja4g7VgWUDT+Ic9SWsyeeAOuyv7UxYXLKBJiIE1PkpcKs4IoPtxB6wLKBnwiW72asM6J2+uYsLllAzx8KAHx61MWFyu8NRliwuWUDUAGPhQA+PWpiwuV3hqMsWFyygafyqOUEPMEntiCcTs9cvgYVUAQeqOuDwfKF0pDx7x41e6R1UKyooAg9YFlAm/jdugKqAIPWBZQNQBB6ogAP7/2doAKP/xsX//4NNPrDv9gq+Tf16GBWb1ShGpf+VgAPojdes3MOXoy7Y0uMdEgbtpA4Fb4D4WKvt91MCGFeEmCFB6vOd5dPwFGhQN/j2c7xtZZr35l4n5GcoD8uP/wO7ybkr2U6oGmykJqIE7Lg1CXUt1HAPejYMSDzdeg/zv6q6KXp2pvR8CZa7JqYsACgfuS+vpsGpGmsQhZrFepoCcf+Btoa+gBDZ8GHyQLN3uK6FBuvrGhZ2B6cKqWezupJWE7J9ZbKD/z7+w2cN7JKbrNzjNnytSEGvAA/sY/YF7bdwb/HmYJCvbnREYaVBAxLg9n4NZtMgZh9i8Hs2xrXyBjTAf83Q2PT7roUcLIK414XxQXyuTr/urf//HwcwDOKZJOhZq1Nh+rRs1v0AD6IIkU+iCJFNz/kdmd09PSqLVBu17LgYeWn46m3togqplvWiT5vAaKyV5RvbMf1gPh6Edy/BJ5rxMr/ZqepOsujV9Kr7cHlvK6ZOFa69b8BLa4aRyDGXTIPQ738fM2IcQYNNAXDbPOdPu2MQkygpYfG2f4HvsGUN/zRUQBQ51jgN4AAAAAAAA","data:image/webp;base64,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"];$l({icons:{Armchair:Ul,Wallet:Kl,Timer:Jl,ArrowRight:Ol,ClipboardList:Vl,ChevronDown:zl,Undo2:Ql,Redo2:Wl,RotateCcw:Xl,RotateCw:ql,Box:kl,Minus:Hl,Plus:Gl,Trash2:ja,X:jl,ShoppingBag:Zl,Search:Yl}});var dn=[["Cloud Sofa",850,2.3,.95,"Seating","sofa","#91ae8b","#edf1e7",3],["Poppy Chair",340,.96,.9,"Seating","sofa","#eb865f","#faeae1",1],["Pebble Table",235,1.25,.72,"Tables","table","#bb8050","#f6ede2"],["Halo Lamp",145,.52,.52,"Decor","lamp","#f7bd52","#fff3d8"],["Grid Rug",220,3,2.1,"Decor","rug","#fff1d8","#f6e8e5"],["Rubber Tree",95,.78,.78,"Decor","plant","#c57554","#e6efe7"],["Oak Bookcase",420,1.38,.4,"Storage","books","#b4794d","#f6ece0"],["Lilac Pouf",160,.7,.7,"Seating","pouf","#b398d7","#efe8f8",1],["Blush Loveseat",620,1.72,.86,"Seating","sofa","#de9399","#f9e5ea",2],["Dot Side Table",110,.58,.58,"Tables","table","#a45638","#f5ede6"],["Moss Rug",180,2.4,1.7,"Decor","rug","#9fac80","#eef1e5"],["Low Bookshelf",260,1.2,.36,"Storage","books","#d39766","#f8eee4"],["Pearl Lamp",180,.52,.52,"Decor","lamp","#fff1db","#ede8fb"],["Blue Chair",315,.9,.85,"Seating","sofa","#7d9cbf","#e6eef8",1]],Qi=new Ya({antialias:!0,alpha:!0}),Ji=Qi.domElement;Qi.shadowMap.enabled=!0;Qi.shadowMap.type=di;function Mx(i){let e=new fr,t=new wr(16774111,2.25);return t.position.set(4,8,3),t.castShadow=!0,Object.assign(t.shadow.camera,{left:-i,right:i,top:i,bottom:-i}),t.shadow.mapSize.set(1024,1024),t.shadow.normalBias=.009,t.shadow.radius=3,e.add(new Mr(16775935,16768987,1.92),t),e}function vi(i,e=0,t=0,n=0){let r=new gn;return i.add(r),r.position.set(e,t,n),r}var ef=new Map,tf=new Map;function yt(i,e,t,n,r,s,a,o,l=0){let f=[s,a,o,l].join();tf.has(f)||tf.set(f,l==="ball"?new vr(.5,24,16):typeof l=="string"?new gr(+l/2,.5,1,40):l?new Qa(s,a,o,3,l):new Sn(s,a,o)),ef.has(e)||ef.set(e,new _r({color:e}));let u=new Vt(tf.get(f),ef.get(e));return u.position.set(t,n,r),typeof l=="string"&&u.scale.set(s,a,o),u.castShadow=u.receiveShadow=!0,i.add(u),u}var $a="#915637",$t="#fff2d8",Lc="#593b34";function bx(i){let[,,e,t,,n,r]=dn[i],s=new gn,a=(...o)=>yt(s,...o);if(n==="sofa"){let o=dn[i][8],l=(e-.34)/o;for(let f of[-1,1]){for(let u of[-1,1])a($a,f*(e/2-.13),.1,u*(t/2-.13),.09,.2,.09,".8");a(r,f*(e/2-.1),.42,0,.21,.51,t,.085)}a(r,0,.245,0,e-.04,.21,t,.07),a(r,0,.57,-t/2+.1,e-.03,.61,.21,.09);for(let f=0;f<o;f++){let u=(f-(o-1)/2)*l;a(r,u,.415,.085,l-.01,.2,t-.17,.074),a(r,u,.695,-t/2+.245,l,.54,.235,.1).rotation.x=-.14}if(o>1)for(let f of[-1,1])a(f<0?$t:"#f0ac4e",f*(e/2-.38),.68,.05,.41,.41,.18,.08).rotation.set(-.26,.3*-f,f*.23)}if(n==="table"){a(r,0,.44,0,e,.09,t,"1");for(let o of e>1?[-1,1]:[0])a(r,o*.32,.21,0,.24,.42,.32,"1")}if(n==="lamp"&&(a(Lc,0,.03,0,.42,.06,.42,"1"),a($a,0,.78,0,.045,1.52,.045,"1"),a(r,0,1.46,0,.52,.38,.52,".66"),a($t,0,1.3,0,.24,.22,.24,"ball")),n==="pouf"&&(a(r,0,.21,0,e,.39,t,"1"),a(r,0,.4,0,e,.18,t,"ball")),n==="rug"){a(r,0,.015,0,e,.03,t,.014);for(let o of[-1,1])for(let l of[.09,.16])a(i===4?"#bf7350":$t,o*(e/2-l),.031,0,.033,.004,t-.16),a(i===4?"#bf7350":$t,0,.031,o*(t/2-l),e-.16,.004,.033);for(let o=-2;o<=2;o++)for(let l=-1;l<=1;l++)a(i===4?"#e9bc87":$t,o*e/6,.032,l*t/4,.11,.003,.11).rotation.y=.785}if(n==="plant"){a(r,0,.23,0,.35,.46,.35,"1.28"),a(Lc,0,.46,0,.41,.02,.41,"1"),a($a,0,.96,0,.04,1.1,.04,"1");for(let o=0;o<14;o++){let l=vi(s,0,.63+o*.067,0);l.rotation.y=o*2.4,yt(l,["#387249","#689a4c","#4a863f"][o%3],.16,.09,0,.47,.074,.21,"ball").rotation.z=.44}}if(n==="books"){let o=i===6?4:2;for(let l of[-1,1])a(r,l*(e/2-.03),o*.21+.04,0,.06,o*.42+.08,t);a(r,0,o*.21+.04,-t/2,.99*e,o*.42,.03);for(let l=0;l<=o;l++)if(a(r,0,.07+l*.42,0,e,.06,t),l<o)for(let f=0;f<7;f++){let u=.22+.04*((f+l)%4);a([$t,"#a04532","#d7933f","#568377","#765888"][(f+l)%5],(l%2?-1:1)*(e/2-.14-f*.096),.1+l*.42+u/2,.03,.09,u,.23)}}return s}var Bc=dn.map((i,e)=>bx(e)),ei=new ci(-1,1,1,-1,.01,50);stage.append(Ji);var Hr=Mx(5),ro=vi(Hr),ff=vi(ro,0,0,-2.25),so=vi(ro,-2.75);so.rotation.y=Math.PI/2;yt(ro,"#b37a5b",0,-.16,0,5.84,.27,4.84,.035);for(let i=0;i<21;i++)for(let e=-1;e<4;e++){let t=-2.9+e*1.94+i*1.17%1.94,n=Math.max(t,-2.91),r=Math.min(t+1.94,2.91);r>n&&yt(ro,["#dfaa79","#e6b386","#edbf90","#e8b886","#e5b07d"][(i*3+e+1)%5],(n+r)/2,-.03,(i-10)*.23,r-n-.006,.06,.225,.005)}for(let[i,e,t]of[[so,4.66,"#f4d6ae"],[ff,5.66,"#f5dfbc"]])yt(i,t,0,1.35,-.08,e+.16,2.7,.16),yt(i,$t,0,.085,.022,e,.17,.05),yt(i,"#fff2da",0,2.7,-.07,e+.18,.065,.2);for(let i of[-1.12,1.12]){let e=vi(so,i,1.54,.04);yt(e,$t,0,0,0,1.65,1.88,.09),yt(e,"#a8dcf2",0,0,.05,1.47,1.7,.03);for(let t=0;t<6;t++)yt(e,t%2?"#95be79":"#76a765",-.6+t*.24,-.68,.071,.28,.32+.22*Math.sin(t*4+i),.01,"ball");yt(e,$t,0,0,.09,.06,1.7,.075),yt(e,$t,0,.16,.09,1.5,.065,.075),yt(e,$t,0,-.93,.065,1.79,.1,.26)}for(let i=0;i<3;i++){let e=vi(ff,(i-1)*.97,1.68,.045);yt(e,$a,0,0,0,.81,1.07,.07),yt(e,$t,0,0,.04,.75,1.01,.04),yt(e,["#e69069","#98ad83","#f2bb57"][i],0,.08,.066,.58,.58,.01,"ball");for(let t=0;t<3;t++)yt(e,["#bb4f31","#385e59","#dc7352"][i],0,-.09-t*.11,.08,.57,.054,.01)}var to=document.createElement("canvas");to.width=to.height=128;var uf=to.getContext("2d"),cf=uf.createRadialGradient(64,64,0,64,64,64);cf.addColorStop(0,"#34183588");cf.addColorStop(1,"#34183500");uf.fillStyle=cf;uf.fillRect(0,0,128,128);var df=new Vt(new ui(10,8),new Vi({map:new mr(to),transparent:!0,depthWrite:!1}));df.rotation.x=-Math.PI/2;df.position.y=-.33;Hr.add(df);var Dt=[{i:0,x:0,z:-1.6,r:0},{i:4,x:0,z:-.1,r:0},{i:5,x:-2.12,z:-1.66,r:0}],ot=null,ao=[],oo=[],no=0,Gr=!1,Vr=.7,gi=1,cn=null,io=vi(Hr),Fc=i=>dn[i.i][1],hf=()=>3e3-Dt.reduce((i,e)=>i+Fc(e),0),rf=i=>dn[i.i][5]==="rug",sf=i=>[dn[i.i][2+i.r%2],dn[i.i][3-i.r%2]],pf=i=>"$"+i.toLocaleString("en-US");function mf(i){let[e,t]=sf(i);return Math.abs(i.x)+e/2<=2.751&&Math.abs(i.z)+t/2<=2.251&&Dt.every(n=>{if(i===n||rf(i)!==rf(n))return!0;let[r,s]=sf(n);return Math.abs(i.x-n.x)>=(e+r)/2-.001||Math.abs(i.z-n.z)>=(t+s)/2-.001})}var nf;function Nc(){nf||(nf=requestAnimationFrame(()=>{nf=null,Qi.render(Hr,ei)}))}function Ki(){let i=stage.clientWidth,e=stage.clientHeight,t=i/e,n=Math.max(5.25,4.15/t,3.5*e/Math.max(e-138,90))/gi;Object.assign(ei,{left:-n*t,right:n*t,top:n,bottom:-n}),ei.position.set(10*Math.sin(Vr),8.7,10*Math.cos(Vr)),ei.lookAt(0,.94,0),ei.updateProjectionMatrix(),so.visible=ei.position.x>-.2,ff.visible=ei.position.z>-.2,percent.textContent=Math.round(gi*100)+"%",Nc()}Qi.setPixelRatio(Math.min(devicePixelRatio,2));new ResizeObserver(()=>{Qi.setSize(stage.clientWidth,stage.clientHeight),Ki()}).observe(stage);left.onclick=()=>{Vr-=Math.PI/4,Ki()};right.onclick=()=>{Vr+=Math.PI/4,Ki()};document.getElementById("home").onclick=()=>{Vr=.7,gi=1,Ki()};minus.onclick=()=>{gi=Math.max(.7,gi-.1),Ki()};plus.onclick=()=>{gi=Math.min(1.7,gi+.1),Ki()};var af="All";function Uc(){grid.replaceChildren();for(let[i,e]of dn.entries()){if(af!=="All"&&af!==e[4]||!e[0].toLowerCase().includes(query.value.toLowerCase().trim()))continue;let t=document.createElement("button");t.title=e[2]+" \xD7 "+e[3]+" m \u2022 Click to place",t.innerHTML='<img draggable=false style="background:'+e[7]+'" src="'+Ic[i]+'"><span>'+e[0]+"<b>"+pf(e[1])+"</b></span>",t.onclick=()=>wx(i),grid.append(t)}grid.children.length||(grid.textContent="No matches"),grid.scrollTop=0}for(let i of["All","Seating","Tables","Storage","Decor"]){let e=document.createElement("button");e.textContent=i,tabs.append(e),e.onclick=()=>{af=i;for(let t of tabs.children)t.className=t===e?"on":"";Uc()}}tabs.firstChild.click();query.oninput=Uc;toggle.onclick=()=>details.hidden=!details.hidden;var eo=new Er(Bc[0],7945205);Hr.add(eo);function of(){let i=e=>Dt.some(t=>dn[t.i][5]===e);return[["Seats for four",Dt.reduce((e,t)=>e+(dn[t.i][8]||0),0)>=4],["A coffee table",Dt.some(e=>e.i===2)],["A reading lamp",i("lamp")],["Storage for books",i("books")],["A soft rug",i("rug")]]}function Vn(){io.clear(),eo.visible=!1;for(let i of Dt){let e=Bc[i.i].clone();e.position.set(i.x,rf(i)?0:.035,i.z),e.rotation.y=i.r*Math.PI/2,e.userData.item=i,io.add(e),i===ot&&(eo.setFromObject(e),eo.visible=!0)}cash.textContent=pf(hf()),undo.disabled=!ao.length,redo.disabled=!oo.length,count.textContent=of().filter(i=>i[1]).length+"/5",goals.innerHTML=of().map(([i,e])=>(e?"\u2713 ":"\u25CB ")+i).join("<br>")+"<br>Room \xB7 5.5 \xD7 4.5 m<br>$3,000 total \xB7 Sell for full credit",edit.hidden=!ot,hint.hidden=!!ot,hint.textContent=no?"Drag furniture to move it":"First edit starts the clock",ot&&(info.textContent=dn[ot.i][0]+" \xB7 "+sf(ot).join(" \xD7 ")+" m"),Nc()}function Dc(i){ot=null,Vn(),hint.textContent=i}function lo(i=structuredClone(Dt)){ao.push(i),oo=[],no||=Date.now()+3e5,details.hidden=!0}function wx(i){if(Fc({i})>hf())return Dc("Over budget \xB7 sell an item first");let e={i,x:0,z:0,r:0};for(let t=0;t<2;t++)for(let n=0;n<=27;n++)for(let r=-n;r<=n;r++)for(let s=-n;s<=n;s++)if(Math.max(Math.abs(r),Math.abs(s))===n&&(Object.assign(e,{x:r/10,z:s/10,r:t}),mf(e))){lo(),Dt.push(e),ot=e,Vn();return}Dc("No space \xB7 move an item first")}function Oc(i,e){i.length&&(e.push(Dt),Dt=i.pop(),ot=null,Vn())}undo.onclick=()=>Oc(ao,oo);redo.onclick=()=>Oc(oo,ao);turn.onclick=()=>{if(!ot)return;let i=structuredClone(Dt),e=ot.r;if(ot.r=(e+1)%4,!mf(ot)){ot.r=e,info.textContent="Move for clearance";return}lo(i),Vn()};removeItem.onclick=()=>{lo(),Dt=Dt.filter(i=>i!==ot),ot=null,Vn()};closeEdit.onclick=()=>{ot=null,Vn()};var lf=new Tr,Tx=new Ot(new F(0,1,0),0);function kc(i){let e=Ji.getBoundingClientRect();return lf.setFromCamera({x:2*(i.clientX-e.left)/e.width-1,y:1-2*(i.clientY-e.top)/e.height},ei),lf.ray.intersectPlane(Tx,new F)}Ji.onpointerdown=i=>{if(cn||Gr)return;let e=kc(i),t=lf.intersectObjects(io.children,!0)[0]?.object;for(;t&&t.parent!==io;)t=t.parent;ot=t?.userData.item,details.hidden=!0,ot&&(Ji.setPointerCapture(i.pointerId),cn={id:i.pointerId,x:e.x-ot.x,z:e.z-ot.z,before:structuredClone(Dt)}),Vn()};Ji.onpointermove=i=>{if(!ot||!cn||i.pointerId!==cn.id)return;let e=kc(i),t=ot,{x:n,z:r}=t;if(t.x=Math.round((e.x-cn.x)*20)/20,t.z=Math.round((e.z-cn.z)*20)/20,!mf(t)){Object.assign(t,{x:n,z:r});return}(n!==t.x||r!==t.z)&&(cn.before&&(lo(cn.before),cn.before=null),Vn())};Ji.onlostpointercapture=()=>cn=null;var zc=document.getElementById("confirm");function Af(i){cn=null,Gr=i,titleText.textContent=i?"Design score \xB7 "+of().filter(e=>e[1]).length*20+"/100":"Submit to Maya?",report.innerHTML=goals.innerHTML+"<br>"+pf(hf())+" left of $3,000",zc.textContent=i?"Play again":"Submit design",back.hidden=i,modal.open||modal.showModal()}submit.onclick=()=>Af(!1);back.onclick=()=>modal.close();zc.onclick=()=>Gr?location.reload():Af(!0);modal.oncancel=i=>{Gr&&i.preventDefault()};setInterval(()=>{if(!no||Gr)return;let i=Math.max(0,Math.ceil((no-Date.now())/1e3));time.textContent="0"+Math.floor(i/60)+":"+String(i%60).padStart(2,"0"),i||Af(!0)},200);Vn();})();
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
