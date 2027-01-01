var fp=0,ou=1,dp=2;var Fs=1,pp=2,Or=3,fi=0,sn=1,_e=2,Os=0,Br=1,lu=2,cu=3,hu=4,mp=5;var Bs=100,gp=101,xp=102,vp=103,_p=104,yp=200,Mp=201,Sp=202,bp=203,uu=204,fu=205,wp=206,Tp=207,Ep=208,Ap=209,Rp=210,Cp=211,Ip=212,Pp=213,Lp=214,ul=0,fl=1,dl=2,xr=3,pl=4,ml=5,gl=6,xl=7,Dl=0,Np=1,Dp=2,Zn=0,du=1,pu=2,mu=3,gu=4,xu=5,vu=6,_u=7,qh="attached",Up="detached",yu=300,zs=301,zr=302,kr=303,Ul=304,Bn=1e3,qn=1001,vr=1002,Be=1003,Fl=1004;var ks=1005;var be=1006,Hr=1007;var In=1008;var Pn=1009,Mu=1010,Su=1011,Gr=1012,Ol=1013,Hn=1014,Gn=1015,Ke=1016,Bl=1017,zl=1018,Hs=1020,bu=35902,wu=35899,Tu=1021,Eu=1022,Ln=1023,Pi=1026,Oi=1027,kl=1028,Hl=1029,os=1030,Gl=1031;var Vl=1033,Za=33776,Ja=33777,$a=33778,ja=33779,Wl=35840,Xl=35841,ql=35842,Yl=35843,Kl=36196,Zl=37492,Jl=37496,$l=37488,jl=37489,Qa=37490,Ql=37491,tc=37808,ec=37809,nc=37810,ic=37811,sc=37812,rc=37813,ac=37814,oc=37815,lc=37816,cc=37817,hc=37818,uc=37819,fc=37820,dc=37821,pc=36492,mc=36494,gc=36495,xc=36283,vc=36284,to=36285,_c=36286;var As=2300,Rs=2301,cl=2302,Yh=2303,Kh=2400,Zh=2401,Jh=2402,Fp=2500;var Au=0,eo=1,Vr=2,Op=3200,Ru=3201;var no=0,Bp=1,Bi="",xe="srgb",nn="srgb-linear",ba="linear",ae="srgb";var hl=7680;var zp=519,kp=512,Hp=513,Gp=514,Cu=515,Vp=516,Wp=517,Iu=518,Pu=519,Lu=35044,io=35048;var Nu="300 es",Yn=2e3,_r=2001;function p0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function m0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xp(){let i=yr("canvas");return i.style.display="block",i}var bd={},Mr=null;function wa(...i){let t="THREE."+i.shift();Mr?Mr("log",t,...i):console.log(t,...i)}function qp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ct(...i){i=qp(i);let t="THREE."+i.shift();if(Mr)Mr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function zt(...i){i=qp(i);let t="THREE."+i.shift();if(Mr)Mr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Es(...i){let t=i.join(" ");t in bd||(bd[t]=!0,Ct(...i))}function Yp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Kp={[ul]:ul,[dl]:gl,[pl]:pl,[xr]:ml,[fl]:fl,[gl]:dl,[xl]:xl,[ml]:xr},li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wd=1234567,Ma=Math.PI/180,Cs=180/Math.PI;function di(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function Du(i,t){return(i%t+t)%t}function g0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function x0(i,t,e){return i!==t?(e-i)/(t-i):0}function Sa(i,t,e){return(1-e)*i+e*t}function v0(i,t,e,n){return Sa(i,t,1-Math.exp(-e*n))}function _0(i,t=1){return t-Math.abs(Du(i,t*2)-t)}function y0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function M0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function S0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function b0(i,t){return i+Math.random()*(t-i)}function w0(i){return i*(.5-Math.random())}function T0(i){i!==void 0&&(wd=i);let t=wd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function E0(i){return i*Ma}function A0(i){return i*Cs}function R0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function C0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Uu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function I0(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:Ct("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fu(i,t){if(t.constructor===Float32Array)return i;let e=yc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ou(i,t){if(t.constructor===Float32Array)return i;let e=yc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Mc={DEG2RAD:Ma,RAD2DEG:Cs,generateUUID:di,clamp:Jt,euclideanModulo:Du,mapLinear:g0,inverseLerp:x0,lerp:Sa,damp:v0,pingpong:_0,smoothstep:y0,smootherstep:M0,randInt:S0,randFloat:b0,randFloatSpread:w0,seededRandom:T0,degToRad:E0,radToDeg:A0,isPowerOfTwo:R0,ceilPowerOfTwo:C0,floorPowerOfTwo:Uu,setQuaternionFromProperEuler:I0,normalize:Ou,denormalize:Fu},Ut=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ue=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(u!==v||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*v;g<0&&(d=-d,f=-f,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),S=Math.sin(y);m=Math.sin(m*y)/S,o=Math.sin(o*y)/S,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+v*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+v*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Ct("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Td.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Td.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sh.copy(this).projectOnVector(t),this.sub(Sh)}reflect(t){return this.sub(Sh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sh=new X,Td=new Ue,kt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],v=s[0],g=s[3],m=s[6],y=s[1],S=s[4],M=s[7],b=s[2],_=s[5],x=s[8];return r[0]=a*v+o*y+l*b,r[3]=a*g+o*S+l*_,r[6]=a*m+o*M+l*x,r[1]=c*v+h*y+u*b,r[4]=c*g+h*S+u*_,r[7]=c*m+h*M+u*x,r[2]=d*v+f*y+p*b,r[5]=d*g+f*S+p*_,r[8]=d*m+f*M+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Es("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bh.makeScale(t,e)),this}rotate(t){return Es("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bh.makeRotation(-t)),this}translate(t,e){return Es("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},bh=new kt,Ed=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ad=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function P0(){let i={enabled:!0,workingColorSpace:nn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ae&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ae&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[nn]:{primaries:t,whitePoint:n,transfer:ba,toXYZ:Ed,fromXYZ:Ad,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xe},outputColorSpaceConfig:{drawingBufferColorSpace:xe}},[xe]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:Ed,fromXYZ:Ad,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xe}}}),i}var Yt=P0();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var nr,vl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{nr===void 0&&(nr=yr("canvas")),nr.width=t.width,nr.height=t.height;let s=nr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=nr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=yr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ii(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ii(e[n]/255)*255):e[n]=Ii(e[n]);return{data:e,width:t.width,height:t.height}}else return Ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},L0=0,Sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=di(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wh(s[a].image)):r.push(wh(s[a]))}else r=wh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function wh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ct("Texture: Unable to serialize Texture."),{})}var N0=0,Th=new X,Ye=class i extends li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qn,s=qn,r=be,a=In,o=Ln,l=Pn,c=i.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=di(),this.name="",this.source=new Sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Th).x}get height(){return this.source.getSize(Th).y}get depth(){return this.source.getSize(Th).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ct(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ct(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bn:t.x=t.x-Math.floor(t.x);break;case qn:t.x=t.x<0?0:1;break;case vr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bn:t.y=t.y-Math.floor(t.y);break;case qn:t.y=t.y<0?0:1;break;case vr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=yu;Ye.DEFAULT_ANISOTROPY=1;var ce=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(f+1)/2,b=(m+1)/2,_=(h+d)/4,x=(u+v)/4,w=(p+g)/4;return S>M&&S>b?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=_/n,r=x/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=_/s,r=w/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=w/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_l=class extends li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:be,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ye({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Sr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ze=class extends _l{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ta=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var yl=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var It=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,v,g)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ir.setFromMatrixColumn(t,0).length(),r=1/ir.setFromMatrixColumn(t,1).length(),a=1/ir.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,v=c*u;e[0]=d+v*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,v=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(D0,t,U0)}lookAt(t,e,n){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Zi.crossVectors(n,Fn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Zi.crossVectors(n,Fn)),Zi.normalize(),Fo.crossVectors(Fn,Zi),s[0]=Zi.x,s[4]=Fo.x,s[8]=Fn.x,s[1]=Zi.y,s[5]=Fo.y,s[9]=Fn.y,s[2]=Zi.z,s[6]=Fo.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],v=n[6],g=n[10],m=n[14],y=n[3],S=n[7],M=n[11],b=n[15],_=s[0],x=s[4],w=s[8],C=s[12],T=s[1],L=s[5],P=s[9],D=s[13],R=s[2],U=s[6],B=s[10],z=s[14],H=s[3],G=s[7],O=s[11],W=s[15];return r[0]=a*_+o*T+l*R+c*H,r[4]=a*x+o*L+l*U+c*G,r[8]=a*w+o*P+l*B+c*O,r[12]=a*C+o*D+l*z+c*W,r[1]=h*_+u*T+d*R+f*H,r[5]=h*x+u*L+d*U+f*G,r[9]=h*w+u*P+d*B+f*O,r[13]=h*C+u*D+d*z+f*W,r[2]=p*_+v*T+g*R+m*H,r[6]=p*x+v*L+g*U+m*G,r[10]=p*w+v*P+g*B+m*O,r[14]=p*C+v*D+g*z+m*W,r[3]=y*_+S*T+M*R+b*H,r[7]=y*x+S*L+M*U+b*G,r[11]=y*w+S*P+M*B+b*O,r[15]=y*C+S*D+M*z+b*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15],y=l*f-c*d,S=o*f-c*u,M=o*d-l*u,b=a*f-c*h,_=a*d-l*h,x=a*u-o*h;return e*(v*y-g*S+m*M)-n*(p*y-g*b+m*_)+s*(p*S-v*b+m*x)-r*(p*M-v*_+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],y=e*o-n*a,S=e*l-s*a,M=e*c-r*a,b=n*l-s*o,_=n*c-r*o,x=s*c-r*l,w=h*v-u*p,C=h*g-d*p,T=h*m-f*p,L=u*g-d*v,P=u*m-f*v,D=d*m-f*g,R=y*D-S*P+M*L+b*T-_*C+x*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/R;return t[0]=(o*D-l*P+c*L)*U,t[1]=(s*P-n*D-r*L)*U,t[2]=(v*x-g*_+m*b)*U,t[3]=(d*_-u*x-f*b)*U,t[4]=(l*T-a*D-c*C)*U,t[5]=(e*D-s*T+r*C)*U,t[6]=(g*M-p*x-m*S)*U,t[7]=(h*x-d*M+f*S)*U,t[8]=(a*P-o*T+c*w)*U,t[9]=(n*T-e*P-r*w)*U,t[10]=(p*_-v*M+m*y)*U,t[11]=(u*M-h*_-f*y)*U,t[12]=(o*C-a*L-l*w)*U,t[13]=(e*L-n*C+s*w)*U,t[14]=(v*S-p*b-g*y)*U,t[15]=(h*b-u*S+d*y)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,v=a*h,g=a*u,m=o*u,y=l*c,S=l*h,M=l*u,b=n.x,_=n.y,x=n.z;return s[0]=(1-(v+m))*b,s[1]=(f+M)*b,s[2]=(p-S)*b,s[3]=0,s[4]=(f-M)*_,s[5]=(1-(d+m))*_,s[6]=(g+y)*_,s[7]=0,s[8]=(p+S)*x,s[9]=(g-y)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ir.set(s[0],s[1],s[2]).length(),o=ir.set(s[4],s[5],s[6]).length(),l=ir.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Qn.copy(this);let c=1/a,h=1/o,u=1/l;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,e.setFromRotationMatrix(Qn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Yn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Yn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===_r)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Yn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Yn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===_r)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ir=new X,Qn=new It,D0=new X(0,0,0),U0=new X(1,1,1),Zi=new X,Fo=new X,Fn=new X,Rd=new It,Cd=new Ue,fn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cd.setFromEuler(this),this.setFromQuaternion(Cd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var Ea=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},F0=0,Id=new X,sr=new Ue,wi=new It,Oo=new X,ua=new X,O0=new X,B0=new Ue,Pd=new X(1,0,0),Ld=new X(0,1,0),Nd=new X(0,0,1),Dd={type:"added"},z0={type:"removed"},rr={type:"childadded",child:null},Eh={type:"childremoved",child:null},Ee=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new fn,n=new Ue,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new kt}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.multiply(sr),this}rotateOnWorldAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.premultiply(sr),this}rotateX(t){return this.rotateOnAxis(Pd,t)}rotateY(t){return this.rotateOnAxis(Ld,t)}rotateZ(t){return this.rotateOnAxis(Nd,t)}translateOnAxis(t,e){return Id.copy(t).applyQuaternion(this.quaternion),this.position.add(Id.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pd,t)}translateY(t){return this.translateOnAxis(Ld,t)}translateZ(t){return this.translateOnAxis(Nd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Oo.copy(t):Oo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(ua,Oo,this.up):wi.lookAt(Oo,ua,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),sr.setFromRotationMatrix(wi),this.quaternion.premultiply(sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dd),rr.child=t,this.dispatchEvent(rr),rr.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(z0),Eh.child=t,this.dispatchEvent(Eh),Eh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dd),rr.child=t,this.dispatchEvent(rr),rr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,t,O0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,B0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ee.DEFAULT_UP=new X(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ve=class extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}},k0={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(k0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},Bo={h:0,s:0,l:0};function Ah(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var _t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Yt.workingColorSpace){if(t=Du(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ah(a,r,t+1/3),this.g=Ah(a,r,t),this.b=Ah(a,r,t-1/3)}return Yt.colorSpaceToWorking(this,s),this}setStyle(t,e=xe){function n(r){r!==void 0&&parseFloat(r)<1&&Ct("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ct("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ct("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xe){let n=Zp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ct("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=gr(t.r),this.g=gr(t.g),this.b=gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xe){return Yt.workingToColorSpace(un.copy(this),t),Math.round(Jt(un.r*255,0,255))*65536+Math.round(Jt(un.g*255,0,255))*256+Math.round(Jt(un.b*255,0,255))}getHexString(t=xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.workingToColorSpace(un.copy(this),e);let n=un.r,s=un.g,r=un.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=xe){Yt.workingToColorSpace(un.copy(this),t);let e=un.r,n=un.g,s=un.b;return t!==xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ji),this.setHSL(Ji.h+t,Ji.s+e,Ji.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ji),t.getHSL(Bo);let n=Sa(Ji.h,Bo.h,e),s=Sa(Ji.s,Bo.s,e),r=Sa(Ji.l,Bo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new _t;_t.NAMES=Zp;var Aa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new _t(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ns=class extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ti=new X,Ti=new X,Rh=new X,Ei=new X,ar=new X,or=new X,Ud=new X,Ch=new X,Ih=new X,Ph=new X,Lh=new ce,Nh=new ce,Dh=new ce,es=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ti.subVectors(t,e),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ti.subVectors(s,e),Ti.subVectors(n,e),Rh.subVectors(t,e);let a=ti.dot(ti),o=ti.dot(Ti),l=ti.dot(Rh),c=Ti.dot(Ti),h=Ti.dot(Rh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Lh.setScalar(0),Nh.setScalar(0),Dh.setScalar(0),Lh.fromBufferAttribute(t,e),Nh.fromBufferAttribute(t,n),Dh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Lh,r.x),a.addScaledVector(Nh,r.y),a.addScaledVector(Dh,r.z),a}static isFrontFacing(t,e,n,s){return ti.subVectors(n,e),Ti.subVectors(t,e),ti.cross(Ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),ti.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ar.subVectors(s,n),or.subVectors(r,n),Ch.subVectors(t,n);let l=ar.dot(Ch),c=or.dot(Ch);if(l<=0&&c<=0)return e.copy(n);Ih.subVectors(t,s);let h=ar.dot(Ih),u=or.dot(Ih);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ar,a);Ph.subVectors(t,r);let f=ar.dot(Ph),p=or.dot(Ph);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(or,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Ud.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Ud,o);let m=1/(g+v+d);return a=v*m,o=d*m,e.copy(n).addScaledVector(ar,a).addScaledVector(or,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zn=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ei):ei.fromBufferAttribute(r,a),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zo.copy(n.boundingBox)),zo.applyMatrix4(t.matrixWorld),this.union(zo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fa),ko.subVectors(this.max,fa),lr.subVectors(t.a,fa),cr.subVectors(t.b,fa),hr.subVectors(t.c,fa),$i.subVectors(cr,lr),ji.subVectors(hr,cr),Ss.subVectors(lr,hr);let e=[0,-$i.z,$i.y,0,-ji.z,ji.y,0,-Ss.z,Ss.y,$i.z,0,-$i.x,ji.z,0,-ji.x,Ss.z,0,-Ss.x,-$i.y,$i.x,0,-ji.y,ji.x,0,-Ss.y,Ss.x,0];return!Uh(e,lr,cr,hr,ko)||(e=[1,0,0,0,1,0,0,0,1],!Uh(e,lr,cr,hr,ko))?!1:(Ho.crossVectors($i,ji),e=[Ho.x,Ho.y,Ho.z],Uh(e,lr,cr,hr,ko))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ai=[new X,new X,new X,new X,new X,new X,new X,new X],ei=new X,zo=new zn,lr=new X,cr=new X,hr=new X,$i=new X,ji=new X,Ss=new X,fa=new X,ko=new X,Ho=new X,bs=new X;function Uh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){bs.fromArray(i,r);let o=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),l=t.dot(bs),c=e.dot(bs),h=n.dot(bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var We=new X,Go=new Ut,H0=0,de=class extends li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lu,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=t!==void 0?yc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Go.fromBufferAttribute(this,e),Go.applyMatrix3(t),this.setXY(e,Go.x,Go.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Fu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ou(t,this.array)}};var Ra=class extends de{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ca=class extends de{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends de{constructor(t,e,n){super(new Float32Array(t),e,n)}},G0=new zn,da=new X,Fh=new X,dn=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):G0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;da.subVectors(t,this.center);let e=da.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(da,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(da.copy(t.center).add(Fh)),this.expandByPoint(da.copy(t.center).sub(Fh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},V0=0,Xn=new It,Oh=new Ee,ur=new X,On=new zn,pa=new zn,Qe=new X,we=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(p0(t)?Ca:Ra)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,n){return Xn.makeTranslation(t,e,n),this.applyMatrix4(Xn),this}scale(t,e,n){return Xn.makeScale(t,e,n),this.applyMatrix4(Xn),this}lookAt(t){return Oh.lookAt(t),Oh.updateMatrix(),this.applyMatrix4(Oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];pa.setFromBufferAttribute(o),this.morphTargetsRelative?(Qe.addVectors(On.min,pa.min),On.expandByPoint(Qe),Qe.addVectors(On.max,pa.max),On.expandByPoint(Qe)):(On.expandByPoint(pa.min),On.expandByPoint(pa.max))}On.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Qe.fromBufferAttribute(o,c),l&&(ur.fromBufferAttribute(t,c),Qe.add(ur)),s=Math.max(s,n.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new de(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new X,l[C]=new X;let h=new X,u=new X,d=new X,f=new Ut,p=new Ut,v=new Ut,g=new X,m=new X;function y(C,T,L){c[C]=c[T]=c[L]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,T),v.fromBufferAttribute(r,L),u.sub(h),d.sub(h),p.sub(f),v.sub(f);let P=1/(p.x*v.y-v.x*p.y);isFinite(P)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(P),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(P),o[C].add(g),o[T].add(g),o[L].add(g),l[C].add(m),l[T].add(m),l[L].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,T=S.length;C<T;++C){let L=S[C],P=L.start,D=L.count;for(let R=P,U=P+D;R<U;R+=3)y(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let M=new X,b=new X,_=new X,x=new X;function w(C){_.fromBufferAttribute(s,C),x.copy(_);let T=o[C];M.copy(T),M.sub(_.multiplyScalar(_.dot(T))).normalize(),b.crossVectors(x,T);let P=b.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,P)}for(let C=0,T=n.count;C<T;++C)c[C]&&w(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new de(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new X,r=new X,a=new X,o=new X,l=new X,c=new X,h=new X,u=new X;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new de(d,h,u)}if(this.index===null)return Ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},wr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Lu,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Fd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Fd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Fd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=di()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var _n=new X,Tr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?yc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){wa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new de(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){wa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Fu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ou(t,this.data.array)}},Bh=new X,W0=new X,X0=new kt,ni=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Bh.subVectors(n,e).cross(W0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Bh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||X0.getNormalMatrix(t),s=this.coplanarPoint(Bh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},q0=0,yn=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=di(),this.name="",this.type="Material",this.blending=Br,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uu,this.blendDst=fu,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hl,this.stencilZFail=hl,this.stencilZPass=hl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ct(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ct(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new _t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ni().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ri=new X,zh=new X,Vo=new X,Wo=new X,Is=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ri.copy(this.origin).addScaledVector(this.direction,e),Ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zh.copy(t).add(e).multiplyScalar(.5),Vo.copy(e).sub(t).normalize(),Wo.copy(this.origin).sub(zh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Vo),o=Wo.dot(this.direction),l=-Wo.dot(Vo),c=Wo.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zh).addScaledVector(Vo,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ri.subVectors(t.center,this.origin);let n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ri)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=n.x-a.x,y=n.y-a.y,S=n.z-a.z,M=Math.abs(l),b=Math.abs(c),_=Math.abs(h),x,w,C,T,L,P,D,R,U,B,z,H;if(M>=b&&M>=_?(C=l,P=u,U=p,H=m,l>=0?(x=c,w=h,T=d,L=f,D=v,R=g,B=y,z=S):(x=h,w=c,T=f,L=d,D=g,R=v,B=S,z=y)):b>=_?(C=c,P=d,U=v,H=y,c>=0?(x=h,w=l,T=f,L=u,D=g,R=p,B=S,z=m):(x=l,w=h,T=u,L=f,D=p,R=g,B=m,z=S)):(C=h,P=f,U=g,H=S,h>=0?(x=l,w=c,T=u,L=d,D=p,R=v,B=m,z=y):(x=c,w=l,T=d,L=u,D=v,R=p,B=y,z=m)),C===0)return null;let G=x/C,O=w/C,W=1/C,nt=T-G*P,rt=L-O*P,q=D-G*U,tt=R-O*U,ht=B-G*H,St=z-O*H,dt=ht*tt-St*q,Nt=nt*St-rt*ht,ye=q*rt-tt*nt;if(s){if(dt<0||Nt<0||ye<0)return null}else if((dt<0||Nt<0||ye<0)&&(dt>0||Nt>0||ye>0))return null;let Ft=dt+Nt+ye;if(Ft===0)return null;let se=W*(dt*P+Nt*U+ye*H);return(Ft>0?se<0:se>0)?null:this.at(se/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class extends yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Od=new It,ws=new Is,Xo=new dn,Bd=new X,qo=new X,Yo=new X,Ko=new X,kh=new X,Zo=new X,zd=new X,Jo=new X,Vt=class extends Ee{constructor(t=new we,e=new ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Zo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(kh.fromBufferAttribute(u,t),a?Zo.addScaledVector(kh,h):Zo.addScaledVector(kh.sub(e),h))}e.add(Zo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(r),ws.copy(t.ray).recast(t.near),!(Xo.containsPoint(ws.origin)===!1&&(ws.intersectSphere(Xo,Bd)===null||ws.origin.distanceToSquared(Bd)>(t.far-t.near)**2))&&(Od.copy(r).invert(),ws.copy(t.ray).applyMatrix4(Od),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ws)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let g=d[p],m=a[g.materialIndex],y=Math.max(g.start,f.start),S=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=y,b=S;M<b;M+=3){let _=o.getX(M),x=o.getX(M+1),w=o.getX(M+2);s=$o(this,m,t,n,c,h,u,_,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let y=o.getX(g),S=o.getX(g+1),M=o.getX(g+2);s=$o(this,a,t,n,c,h,u,y,S,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let g=d[p],m=a[g.materialIndex],y=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=y,b=S;M<b;M+=3){let _=M,x=M+1,w=M+2;s=$o(this,m,t,n,c,h,u,_,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let y=g,S=g+1,M=g+2;s=$o(this,a,t,n,c,h,u,y,S,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Y0(i,t,e,n,s,r,a,o){let l;if(t.side===sn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===fi,o),l===null)return null;Jo.copy(o),Jo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Jo);return c<e.near||c>e.far?null:{distance:c,point:Jo.clone(),object:i}}function $o(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,qo),i.getVertexPosition(l,Yo),i.getVertexPosition(c,Ko);let h=Y0(i,t,e,n,qo,Yo,Ko,zd);if(h){let u=new X;es.getBarycoord(zd,qo,Yo,Ko,u),s&&(h.uv=es.getInterpolatedAttribute(s,o,l,c,u,new Ut)),r&&(h.uv1=es.getInterpolatedAttribute(r,o,l,c,u,new Ut)),a&&(h.normal=es.getInterpolatedAttribute(a,o,l,c,u,new X),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new X,materialIndex:0};es.getNormal(qo,Yo,Ko,d.normal),h.face=d,h.barycoord=u}return h}var ma=new ce,kd=new ce,Hd=new ce,K0=new ce,Gd=new It,jo=new X,Hh=new dn,Vd=new It,Gh=new Is,Ia=class extends Vt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qh,this.bindMatrix=new It,this.bindMatrixInverse=new It,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new zn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,jo),this.boundingBox.expandByPoint(jo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new dn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,jo),this.boundingSphere.expandByPoint(jo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hh.copy(this.boundingSphere),Hh.applyMatrix4(s),t.ray.intersectsSphere(Hh)!==!1&&(Vd.copy(s).invert(),Gh.copy(t.ray).applyMatrix4(Vd),!(this.boundingBox!==null&&Gh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Gh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ce,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===qh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Up?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ct("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;kd.fromBufferAttribute(s.attributes.skinIndex,t),Hd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(ma.copy(e),e.set(0,0,0,0)):(ma.set(e.x,e.y,e.z,1),e.set(0,0,0)),ma.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Hd.getComponent(r);if(a!==0){let o=kd.getComponent(r);Gd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(K0.copy(ma).applyMatrix4(Gd),a)}}return e.isVector4&&(e.w=ma.w),e.applyMatrix4(this.bindMatrixInverse)}},Er=class extends Ee{constructor(){super(),this.isBone=!0,this.type="Bone"}},is=class extends Ye{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Be,h=Be,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wd=new It,Z0=new It,Pa=class i{constructor(t=[],e=[]){this.uuid=di(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Ct("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new It)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new It;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Z0;Wd.multiplyMatrices(o,e[r]),Wd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new is(e,t,t,Ln,Gn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Ct("Skeleton: No bone found with UUID:",r),a=new Er),this.bones.push(a),this.boneInverses.push(new It().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Xe=class extends de{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fr=new It,Xd=new It,Qo=[],qd=new zn,J0=new It,ga=new Vt,xa=new dn,Mn=class extends Vt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xe(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,J0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fr),qd.copy(t.boundingBox).applyMatrix4(fr),this.boundingBox.union(qd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new dn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fr),xa.copy(t.boundingSphere).applyMatrix4(fr),this.boundingSphere.union(xa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ga.geometry=this.geometry,ga.material=this.material,ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xa.copy(this.boundingSphere),xa.applyMatrix4(n),t.ray.intersectsSphere(xa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fr),Xd.multiplyMatrices(n,fr),ga.matrixWorld=Xd,ga.raycast(t,Qo);for(let a=0,o=Qo.length;a<o;a++){let l=Qo[a];l.instanceId=r,l.object=this,e.push(l)}Qo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xe(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new is(new Float32Array(s*this.count),s,this.count,kl,Gn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ts=new dn,$0=new Ut(.5,.5),tl=new X,ss=class{constructor(t=new ni,e=new ni,n=new ni,s=new ni,r=new ni,a=new ni){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],v=r[9],g=r[10],m=r[11],y=r[12],S=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-a,f-h,m-p,b-y).normalize(),s[1].setComponents(c+a,f+h,m+p,b+y).normalize(),s[2].setComponents(c+o,f+u,m+v,b+S).normalize(),s[3].setComponents(c-o,f-u,m-v,b-S).normalize(),n)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(c-l,f-d,m-g,b-M).normalize();else if(s[4].setComponents(c-l,f-d,m-g,b-M).normalize(),e===Yn)s[5].setComponents(c+l,f+d,m+g,b+M).normalize();else if(e===_r)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){Ts.center.set(0,0,0);let e=$0.distanceTo(t.center);return Ts.radius=.7071067811865476+e,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(tl.x=s.normal.x>0?t.max.x:t.min.x,tl.y=s.normal.y>0?t.max.y:t.min.y,tl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(tl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yd=new It,Ml=class i{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Yd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ss),n[s].setFromProjectionMatrix(Yd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ss),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ar=class extends yn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Sl=new X,bl=new X,Kd=new It,va=new Is,el=new dn,Vh=new X,Zd=new X,Ps=class extends Ee{constructor(t=new we,e=new Ar){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Sl.fromBufferAttribute(e,s-1),bl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Sl.distanceTo(bl);t.setAttribute("lineDistance",new ne(n,1))}else Ct("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(s),el.radius+=r,t.ray.intersectsSphere(el)===!1)return;Kd.copy(s).invert(),va.copy(t.ray).applyMatrix4(Kd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=f,g=p-1;v<g;v+=c){let m=h.getX(v),y=h.getX(v+1),S=nl(this,t,va,l,m,y,v);S&&e.push(S)}if(this.isLineLoop){let v=h.getX(p-1),g=h.getX(f),m=nl(this,t,va,l,v,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let v=f,g=p-1;v<g;v+=c){let m=nl(this,t,va,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){let v=nl(this,t,va,l,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function nl(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Sl.fromBufferAttribute(o,s),bl.fromBufferAttribute(o,r),e.distanceSqToSegment(Sl,bl,Vh,Zd)>n)return;Vh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Vh);if(!(c<t.near||c>t.far))return{distance:c,point:Zd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Jd=new X,$d=new X,La=class extends Ps{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Jd.fromBufferAttribute(e,s),$d.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Jd.distanceTo($d);t.setAttribute("lineDistance",new ne(n,1))}else Ct("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Na=class extends Ps{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Rr=class extends yn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},jd=new It,$h=new Is,il=new dn,sl=new X,Da=class extends Ee{constructor(t=new we,e=new Rr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(s),il.radius+=r,t.ray.intersectsSphere(il)===!1)return;jd.copy(s).invert(),$h.copy(t.ray).applyMatrix4(jd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,v=f;p<v;p++){let g=c.getX(p);sl.fromBufferAttribute(u,g),Qd(sl,g,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,v=f;p<v;p++)sl.fromBufferAttribute(u,p),Qd(sl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Qd(i,t,e,n,s,r,a){let o=$h.distanceSqToPoint(i);if(o<e){let l=new X;$h.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ua=class extends Ye{constructor(t=[],e=zs,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Kn=class extends Ye{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ii=class extends Ye{constructor(t,e,n=Hn,s,r,a,o=Be,l=Be,c,h=Pi,u=1){if(h!==Pi&&h!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Fa=class extends ii{constructor(t,e=Hn,n=zs,s,r,a=Be,o=Be,l,c=Pi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Oa=class extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Cr=class i extends we{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function p(v,g,m,y,S,M,b,_,x,w,C){let T=M/x,L=b/w,P=M/2,D=b/2,R=_/2,U=x+1,B=w+1,z=0,H=0,G=new X;for(let O=0;O<B;O++){let W=O*L-D;for(let nt=0;nt<U;nt++){let rt=nt*T-P;G[v]=rt*y,G[g]=W*S,G[m]=R,c.push(G.x,G.y,G.z),G[v]=0,G[g]=0,G[m]=_>0?1:-1,h.push(G.x,G.y,G.z),u.push(nt/x),u.push(1-O/w),z+=1}}for(let O=0;O<w;O++)for(let W=0;W<x;W++){let nt=d+W+U*O,rt=d+W+U*(O+1),q=d+(W+1)+U*(O+1),tt=d+(W+1)+U*O;l.push(nt,rt,tt),l.push(rt,q,tt),H+=6}o.addGroup(f,H,C),f+=H,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ba=class i extends we{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new X,h=new Ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(o,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},za=class i extends we{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,v=[],g=n/2,m=0;y(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(f,2));function y(){let M=new X,b=new X,_=0,x=(e-t)/n;for(let w=0;w<=r;w++){let C=[],T=w/r,L=T*(e-t)+t;for(let P=0;P<=s;P++){let D=P/s,R=D*l+o,U=Math.sin(R),B=Math.cos(R);b.x=L*U,b.y=-T*n+g,b.z=L*B,u.push(b.x,b.y,b.z),M.set(U,x,B).normalize(),d.push(M.x,M.y,M.z),f.push(D,1-T),C.push(p++)}v.push(C)}for(let w=0;w<s;w++)for(let C=0;C<r;C++){let T=v[C][w],L=v[C+1][w],P=v[C+1][w+1],D=v[C][w+1];(t>0||C!==0)&&(h.push(T,L,D),_+=3),(e>0||C!==r-1)&&(h.push(L,P,D),_+=3)}c.addGroup(m,_,0),m+=_}function S(M){let b=p,_=new Ut,x=new X,w=0,C=M===!0?t:e,T=M===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,g*T,0),d.push(0,T,0),f.push(.5,.5),p++;let L=p;for(let P=0;P<=s;P++){let R=P/s*l+o,U=Math.cos(R),B=Math.sin(R);x.x=C*B,x.y=g*T,x.z=C*U,u.push(x.x,x.y,x.z),d.push(0,T,0),_.x=U*.5+.5,_.y=B*.5*T+.5,f.push(_.x,_.y),p++}for(let P=0;P<s;P++){let D=b+P,R=L+P;M===!0?h.push(R,R+1,D):h.push(R+1,R,D),w+=3}c.addGroup(m,w,M===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};function j0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Jp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=ix(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ka(r,a,e,o,l,c,0),a}function Jp(i,t,e,n,s){let r;if(s===px(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=tp(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=tp(a/n|0,i[a],i[a+1],r);return r&&Ir(r,r.next)&&(Ga(r),r=r.next),r}function Ls(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ir(e,e.next)||Pe(e.prev,e,e.next)===0)){if(Ga(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ka(i,t,e,n,s,r,a){if(!i)return;!a&&r&&lx(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?tx(i,n,s,r):Q0(i)){t.push(l.i,i.i,c.i),Ga(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ex(Ls(i),t),ka(i,t,e,n,s,r,2)):a===2&&nx(i,t,e,n,s,r):ka(Ls(i),t,e,n,s,r,1);break}}}function Q0(i){let t=i.prev,e=i,n=i.next;if(Pe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&_a(s,o,r,l,a,c,p.x,p.y)&&Pe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function tx(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Pe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),v=Math.max(o,l,c),g=Math.max(h,u,d),m=jh(f,p,t,e,n),y=jh(v,g,t,e,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=m&&M&&M.z<=y;){if(S.x>=f&&S.x<=v&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&_a(o,h,l,u,c,d,S.x,S.y)&&Pe(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=f&&M.x<=v&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&_a(o,h,l,u,c,d,M.x,M.y)&&Pe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=m;){if(S.x>=f&&S.x<=v&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&_a(o,h,l,u,c,d,S.x,S.y)&&Pe(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=v&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&_a(o,h,l,u,c,d,M.x,M.y)&&Pe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function ex(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ir(n,s)&&jp(n,e,e.next,s)&&Ha(n,s)&&Ha(s,n)&&(t.push(n.i,e.i,s.i),Ga(e),Ga(e.next),e=i=s),e=e.next}while(e!==i);return Ls(e)}function nx(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ux(a,o)){let l=Qp(a,o);a=Ls(a,a.next),l=Ls(l,l.next),ka(a,t,e,n,s,r,0),ka(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ix(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Jp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(hx(c))}s.sort(sx);for(let r=0;r<s.length;r++)e=rx(s[r],e);return e}function sx(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function rx(i,t){let e=ax(i,t);if(!e)return t;let n=Qp(e,i);return Ls(n,n.next),Ls(e,e.next)}function ax(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ir(i,e))return e;do{if(Ir(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&$p(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Ha(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&ox(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function ox(i,t){return Pe(i.prev,i,t.prev)<0&&Pe(t.next,i,i.next)<0}function lx(i,t,e,n){let s=i;do s.z===0&&(s.z=jh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,cx(s)}function cx(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function jh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function hx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function $p(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function _a(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&$p(i,t,e,n,s,r,a,o)}function ux(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!fx(i,t)&&(Ha(i,t)&&Ha(t,i)&&dx(i,t)&&(Pe(i.prev,i,t.prev)||Pe(i,t.prev,t))||Ir(i,t)&&Pe(i.prev,i,i.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ir(i,t){return i.x===t.x&&i.y===t.y}function jp(i,t,e,n){let s=al(Pe(i,t,e)),r=al(Pe(i,t,n)),a=al(Pe(e,n,i)),o=al(Pe(e,n,t));return!!(s!==r&&a!==o||s===0&&rl(i,e,t)||r===0&&rl(i,n,t)||a===0&&rl(e,i,n)||o===0&&rl(e,t,n))}function rl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function al(i){return i>0?1:i<0?-1:0}function fx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&jp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ha(i,t){return Pe(i.prev,i,i.next)<0?Pe(i,t,i.next)>=0&&Pe(i,i.prev,t)>=0:Pe(i,t,i.prev)<0||Pe(i,i.next,t)<0}function dx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Qp(i,t){let e=Qh(i.i,i.x,i.y),n=Qh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function tp(i,t,e,n){let s=Qh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ga(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Qh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function px(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var tu=class{static triangulate(t,e,n=2){return j0(t,e,n)}},Va=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ep(t),np(n,t);let a=t.length;e.forEach(ep);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,np(n,e[l]);let o=tu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ep(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function np(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Sn=class i extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let y=m*d-a;for(let S=0;S<c;S++){let M=S*u-r;p.push(M,-y,0),v.push(0,0,1),g.push(S/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let S=y+c*m,M=y+c*(m+1),b=y+1+c*(m+1),_=y+1+c*m;f.push(S,M,_),f.push(M,b,_)}this.setIndex(f),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var rs=class i extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new X,d=new X,f=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let y=[],S=m/n,M=a+S*o,b=t*Math.cos(M),_=Math.sqrt(t*t-b*b),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let C=w/e,T=s+C*r;u.x=-_*Math.cos(T),u.y=b,u.z=_*Math.sin(T),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(C+x,1-S),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let S=h[m][y+1],M=h[m][y],b=h[m+1][y],_=h[m+1][y+1];(m!==0||a>0)&&f.push(S,M,_),(m!==n-1||l<Math.PI)&&f.push(M,b,_)}this.setIndex(f),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Gs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ip(s))s.isRenderTargetTexture?(Ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ip(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=Gs(i[e]);for(let s in n)t[s]=n[s]}return t}function ip(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function mx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var Sc={clone:Gs,merge:pn},gx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends yn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gx,this.fragmentShader=xx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=mx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new _t().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new It().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wl=class extends tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kn=class extends yn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=no,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},He=class extends kn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ut(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new _t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Es('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Es('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var he=class extends yn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=no,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Dl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Pr=class extends yn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Tl=class extends yn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ts(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ya(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function vx(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function sp(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let l=0;l!==t;++l)s[a++]=i[o+l]}return s}function _x(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=i[s++];while(r!==void 0)}var ci=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},El=class extends ci{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zh:r=t,o=2*e-n;break;case Jh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zh:a=t,l=2*n-e;break;case Jh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),v=p*p,g=v*p,m=-d*g+2*d*v-d*p,y=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*p+1,S=(-1-f)*g+(1.5+f)*v+.5*p,M=f*g-f*v;for(let b=0;b!==o;++b)r[b]=m*a[h+b]+y*a[c+b]+S*a[l+b]+M*a[u+b];return r}},Al=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Rl=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Cl=class extends ci{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),v=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let v=a[c+p],g=a[l+p],m=f*d+p*2,y=u[m],S=u[m+1],M=t*d+p*2,b=h[M],_=h[M+1],x=Mx(n,e,y,b,s);r[p]=tm(x,v,S,_,g)}return r}};function tm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function yx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Mx(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=tm(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=yx(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Cn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ts(e,this.TimeBufferType),this.values=ts(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ts(t.times,Array),values:ts(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ya(t.settings)&&(n.settings={inTangents:ts(t.settings.inTangents,Array),outTangents:ts(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Cl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case As:e=this.InterpolantFactoryMethodDiscrete;break;case Rs:e=this.InterpolantFactoryMethodLinear;break;case cl:e=this.InterpolantFactoryMethodSmooth;break;case Yh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ct("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return As;case this.InterpolantFactoryMethodLinear:return Rs;case this.InterpolantFactoryMethodSmooth:return cl;case this.InterpolantFactoryMethodBezier:return Yh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ya(this.settings)&&(rp(this.settings.inTangents,t),rp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ya(this.settings)&&(ap(this.settings.inTangents,t),ap(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&m0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===cl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let v=e[u+p];if(v!==e[d+p]||v!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ya(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function rp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ap(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Rs;var Li=class extends Cn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=As;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};Wa.prototype.ValueTypeName="color";var Ni=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};Ni.prototype.ValueTypeName="number";var Il=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ue.slerpFlat(r,0,a,c-o,a,c,l);return r}},hi=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Il(this.times,this.values,this.getValueSize(),t)}};hi.prototype.ValueTypeName="quaternion";hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends Cn{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=As;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};Ui.prototype.ValueTypeName="vector";var Lr=class{constructor(t="",e=-1,n=[],s=Fp){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=di(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(bx(n[a]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(Cn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=vx(l);l=sp(l,1,h),c=sp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Ni(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function Sx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ni;case"vector":case"vector2":case"vector3":case"vector4":return Ui;case"color":return Wa;case"quaternion":return hi;case"bool":case"boolean":return Li;case"string":return Di}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function bx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Sx(i.type);if(i.times===void 0){let n=[],s=[];_x(i.keys,n,s,"value"),i.times=n,i.values=s}let e;return t.parse!==void 0?e=t.parse(i):e=new t(i.name,i.times,i.values,i.interpolation),ya(i.settings)&&(e.settings={inTangents:ts(i.settings.inTangents,Float32Array),outTangents:ts(i.settings.outTangents,Float32Array)}),e}var oi={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(op(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!op(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function op(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Pl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bc=new Pl,ui=class{constructor(t){this.manager=t!==void 0?t:bc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ui.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ci={},eu=class extends Error{constructor(t,e){super(t),this.response=e}},Nr=class extends ui{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=oi.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Ci[t]!==void 0){Ci[t].push({onLoad:e,onProgress:n,onError:s});return}Ci[t]=[],Ci[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ct("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ci[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,v=0,g=new ReadableStream({start(m){y();function y(){u.read().then(({done:S,value:M})=>{if(S)m.close();else{v+=M.byteLength;let b=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:f});for(let _=0,x=h.length;_<x;_++){let w=h[_];w.onProgress&&w.onProgress(b)}m.enqueue(M),y()}},S=>{m.error(S)})}}});return new Response(g)}else throw new eu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{oi.add(`file:${t}`,c);let h=Ci[t];delete Ci[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Ci[t];if(h===void 0)throw this.manager.itemError(t),c;delete Ci[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var dr=new WeakMap,Ll=class extends ui{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=oi.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=dr.get(a);u===void 0&&(u=[],dr.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=yr("img");function l(){h(),e&&e(this);let u=dr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}dr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),oi.remove(`image:${t}`);let d=dr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}dr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),oi.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ns=class extends ui{constructor(t){super(t)}load(t,e,n,s){let r=new Ye,a=new Ll(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ds=class extends Ee{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Dr=class extends Ds{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Wh=new It,lp=new X,cp=new X,Ur=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ss,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;lp.setFromMatrixPosition(t.matrixWorld),e.position.copy(lp),cp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Wh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Wh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===_r||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Wh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ol=new X,ll=new Ue,ai=new X,Xa=class extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ol,ll,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,ll,ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ol,ll,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,ll,ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Qi=new X,hp=new Ut,up=new Ut,Oe=class extends Xa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ma*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(Ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z)}getViewSize(t,e){return this.getViewBounds(t,hp,up),e.subVectors(up,hp)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ma*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},nu=class extends Ur{constructor(){super(new Oe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Cs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},qa=class extends Ds{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new nu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},iu=class extends Ur{constructor(){super(new Oe(90,1,.5,500)),this.isPointLightShadow=!0}},Ya=class extends Ds{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new iu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},si=class extends Xa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},su=class extends Ur{constructor(){super(new si(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Us=class extends Ds{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new su}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Fi=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},as=class extends we{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Xh=new WeakMap,Ka=class extends ui{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ct("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ct("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=oi.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{Xh.has(a)===!0?(s&&s(Xh.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return oi.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){s&&s(c),Xh.set(l,c),oi.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});oi.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var pr=-90,mr=1,Fr=class extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Oe(pr,mr,t,e);s.layers=this.layers,this.add(s);let r=new Oe(pr,mr,t,e);r.layers=this.layers,this.add(r);let a=new Oe(pr,mr,t,e);a.layers=this.layers,this.add(a);let o=new Oe(pr,mr,t,e);o.layers=this.layers,this.add(o);let l=new Oe(pr,mr,t,e);l.layers=this.layers,this.add(l);let c=new Oe(pr,mr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Nl=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var zu="\\[\\]\\.:\\/",wx=new RegExp("["+zu+"]","g"),ku="[^"+zu+"]",Tx="[^"+zu.replace("\\.","")+"]",Ex=/((?:WC+[\/:])*)/.source.replace("WC",ku),Ax=/(WCOD+)?/.source.replace("WCOD",Tx),Rx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ku),Cx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ku),Ix=new RegExp("^"+Ex+Ax+Rx+Cx+"$"),Px=["material","materials","bones","map"],ru=class{constructor(t,e,n){let s=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wx,"")}static parseTrackName(t){let e=Ix.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Px.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ct("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=ru;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kb=new Float32Array(1);var au=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Hu(i,t,e,n){let s=Lx(n);switch(e){case Tu:return i*t;case kl:return i*t/s.components*s.byteLength;case Hl:return i*t/s.components*s.byteLength;case os:return i*t*2/s.components*s.byteLength;case Gl:return i*t*2/s.components*s.byteLength;case Eu:return i*t*3/s.components*s.byteLength;case Ln:return i*t*4/s.components*s.byteLength;case Vl:return i*t*4/s.components*s.byteLength;case Za:case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $a:case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xl:case Yl:return Math.max(i,16)*Math.max(t,8)/4;case Wl:case ql:return Math.max(i,8)*Math.max(t,8)/2;case Kl:case Zl:case $l:case jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jl:case Qa:case Ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case rc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case lc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case pc:case mc:case gc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xc:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case to:case _c:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lx(i){switch(i){case Pn:case Mu:return{byteLength:1,components:1};case Gr:case Su:case Ke:return{byteLength:2,components:1};case Bl:case zl:return{byteLength:2,components:4};case Hn:case Ol:case Gn:return{byteLength:4,components:1};case bu:case wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Sm(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Fx(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],v=u[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ox=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bx=`#ifdef USE_ALPHAHASH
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
#endif`,zx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Wx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xx=`#ifdef USE_BATCHING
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
#endif`,qx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jx=`#ifdef USE_IRIDESCENCE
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
#endif`,$x=`#ifdef USE_BUMPMAP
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
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,iv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,av=`#define PI 3.141592653589793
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
} // validated`,ov=`vec3 transformedNormal = objectNormal;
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
#endif`,lv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fv="gl_FragColor = linearToOutputTexel( gl_FragColor );",dv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pv=`#ifdef USE_ENVMAP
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
#endif`,mv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gv=`#ifdef USE_ENVMAP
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
#endif`,xv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vv=`#ifdef USE_ENVMAP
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
#endif`,_v=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,wv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Av=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Rv=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Cv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nv=`PhysicalMaterial material;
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
#endif`,Dv=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Uv=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Fv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Ov=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,zv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qv=`#if defined( USE_POINTS_UV )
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
#endif`,Yv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jv=`#if defined( USE_MORPHCOLORS )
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
#endif`,$v=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jv=`#ifdef USE_MORPHTARGETS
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
#endif`,Qv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,e_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,r_=`#ifdef USE_NORMALMAP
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
#endif`,a_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,__=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M_=`float getShadowMask() {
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
}`,S_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b_=`#ifdef USE_SKINNING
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
#endif`,w_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T_=`#ifdef USE_SKINNING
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
#endif`,E_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I_=`#ifdef USE_TRANSMISSION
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
#endif`,P_=`#ifdef USE_TRANSMISSION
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
#endif`,L_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,F_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O_=`uniform sampler2D t2D;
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
}`,B_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G_=`#include <common>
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
}`,V_=`#if DEPTH_PACKING == 3200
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
}`,W_=`#define DISTANCE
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
}`,X_=`#define DISTANCE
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K_=`uniform float scale;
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
}`,Z_=`uniform vec3 diffuse;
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
}`,J_=`#include <common>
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
}`,$_=`uniform vec3 diffuse;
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
}`,j_=`#define LAMBERT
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
}`,Q_=`#define LAMBERT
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
}`,ty=`#define MATCAP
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
}`,ey=`#define MATCAP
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
}`,ny=`#define NORMAL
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
}`,iy=`#define NORMAL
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
}`,sy=`#define PHONG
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
}`,ry=`#define PHONG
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
}`,ay=`#define STANDARD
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
}`,oy=`#define STANDARD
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
}`,ly=`#define TOON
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
}`,cy=`#define TOON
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
}`,hy=`uniform float size;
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
}`,uy=`uniform vec3 diffuse;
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
}`,fy=`#include <common>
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
}`,dy=`uniform vec3 color;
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
}`,py=`uniform float rotation;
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
}`,my=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Ox,alphahash_pars_fragment:Bx,alphamap_fragment:zx,alphamap_pars_fragment:kx,alphatest_fragment:Hx,alphatest_pars_fragment:Gx,aomap_fragment:Vx,aomap_pars_fragment:Wx,batching_pars_vertex:Xx,batching_vertex:qx,begin_vertex:Yx,beginnormal_vertex:Kx,bsdfs:Zx,iridescence_fragment:Jx,bumpmap_pars_fragment:$x,clipping_planes_fragment:jx,clipping_planes_pars_fragment:Qx,clipping_planes_pars_vertex:tv,clipping_planes_vertex:ev,color_fragment:nv,color_pars_fragment:iv,color_pars_vertex:sv,color_vertex:rv,common:av,defaultnormal_vertex:ov,displacementmap_pars_vertex:lv,displacementmap_vertex:cv,emissivemap_fragment:hv,emissivemap_pars_fragment:uv,colorspace_fragment:fv,colorspace_pars_fragment:dv,envmap_fragment:pv,envmap_common_pars_fragment:mv,envmap_pars_fragment:gv,envmap_pars_vertex:xv,envmap_physical_pars_fragment:Rv,envmap_vertex:vv,fog_vertex:_v,fog_pars_vertex:yv,fog_fragment:Mv,fog_pars_fragment:Sv,gradientmap_pars_fragment:bv,lightmap_pars_fragment:wv,lights_lambert_fragment:Tv,lights_lambert_pars_fragment:Ev,lights_pars_begin:Av,lights_toon_fragment:Cv,lights_toon_pars_fragment:Iv,lights_phong_fragment:Pv,lights_phong_pars_fragment:Lv,lights_physical_fragment:Nv,lights_physical_pars_fragment:Dv,lights_fragment_begin:Uv,lights_fragment_maps:Fv,lights_fragment_end:Ov,lightprobes_pars_fragment:Bv,logdepthbuf_fragment:zv,logdepthbuf_pars_fragment:kv,logdepthbuf_pars_vertex:Hv,logdepthbuf_vertex:Gv,map_fragment:Vv,map_pars_fragment:Wv,map_particle_fragment:Xv,map_particle_pars_fragment:qv,metalnessmap_fragment:Yv,metalnessmap_pars_fragment:Kv,morphinstance_vertex:Zv,morphcolor_vertex:Jv,morphnormal_vertex:$v,morphtarget_pars_vertex:jv,morphtarget_vertex:Qv,normal_fragment_begin:t_,normal_fragment_maps:e_,normal_pars_fragment:n_,normal_pars_vertex:i_,normal_vertex:s_,normalmap_pars_fragment:r_,clearcoat_normal_fragment_begin:a_,clearcoat_normal_fragment_maps:o_,clearcoat_pars_fragment:l_,iridescence_pars_fragment:c_,opaque_fragment:h_,packing:u_,premultiplied_alpha_fragment:f_,project_vertex:d_,dithering_fragment:p_,dithering_pars_fragment:m_,roughnessmap_fragment:g_,roughnessmap_pars_fragment:x_,shadowmap_pars_fragment:v_,shadowmap_pars_vertex:__,shadowmap_vertex:y_,shadowmask_pars_fragment:M_,skinbase_vertex:S_,skinning_pars_vertex:b_,skinning_vertex:w_,skinnormal_vertex:T_,specularmap_fragment:E_,specularmap_pars_fragment:A_,tonemapping_fragment:R_,tonemapping_pars_fragment:C_,transmission_fragment:I_,transmission_pars_fragment:P_,uv_pars_fragment:L_,uv_pars_vertex:N_,uv_vertex:D_,worldpos_vertex:U_,background_vert:F_,background_frag:O_,backgroundCube_vert:B_,backgroundCube_frag:z_,cube_vert:k_,cube_frag:H_,depth_vert:G_,depth_frag:V_,distance_vert:W_,distance_frag:X_,equirect_vert:q_,equirect_frag:Y_,linedashed_vert:K_,linedashed_frag:Z_,meshbasic_vert:J_,meshbasic_frag:$_,meshlambert_vert:j_,meshlambert_frag:Q_,meshmatcap_vert:ty,meshmatcap_frag:ey,meshnormal_vert:ny,meshnormal_frag:iy,meshphong_vert:sy,meshphong_frag:ry,meshphysical_vert:ay,meshphysical_frag:oy,meshtoon_vert:ly,meshtoon_frag:cy,points_vert:hy,points_frag:uy,shadow_vert:fy,shadow_frag:dy,sprite_vert:py,sprite_frag:my},yt={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},mi={basic:{uniforms:pn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:pn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new _t(0)},envMapIntensity:{value:1}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:pn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:pn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:pn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new _t(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:pn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:pn([yt.points,yt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:pn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:pn([yt.common,yt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:pn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:pn([yt.sprite,yt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distance:{uniforms:pn([yt.common,yt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distance_vert,fragmentShader:Wt.distance_frag},shadow:{uniforms:pn([yt.lights,yt.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};mi.physical={uniforms:pn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var wc={r:0,b:0,g:0},gy=new It,bm=new kt;bm.set(-1,0,0,0,1,0,0,0,1);function xy(i,t,e,n,s,r){let a=new _t(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let M=y.backgroundBlurriness>0;S=t.get(S,M)}return S}function p(y){let S=!1,M=f(y);M===null?g(a,o):M&&M.isColor&&(g(M,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,S){let M=f(S);M&&M.isCubeTexture?(c===void 0&&(c=new Vt(new Cr(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Gs(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,_,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gy.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bm),c.material.toneMapped=Yt.getTransfer(M.colorSpace)!==ae,(h!==M||u!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Vt(new Sn(2,2),new tn({name:"BackgroundMaterial",uniforms:Gs(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Yt.getTransfer(M.colorSpace)!==ae,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,S){y.getRGB(wc,Bu(i)),e.buffers.color.setClear(wc.r,wc.g,wc.b,S,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),o=S,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(a,o)},render:p,addToRenderList:v,dispose:m}}function vy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(L,P,D,R,U){let B=!1,z=u(L,R,D,P);r!==z&&(r=z,c(r.object)),B=f(L,R,D,U),B&&p(L,R,D,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,M(L,P,D,R),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,P,D,R){let U=R.wireframe===!0,B=n[P.id];B===void 0&&(B={},n[P.id]=B);let z=L.isInstancedMesh===!0?L.id:0,H=B[z];H===void 0&&(H={},B[z]=H);let G=H[D.id];G===void 0&&(G={},H[D.id]=G);let O=G[U];return O===void 0&&(O=d(l()),G[U]=O),O}function d(L){let P=[],D=[],R=[];for(let U=0;U<e;U++)P[U]=0,D[U]=0,R[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:R,object:L,attributes:{},index:null}}function f(L,P,D,R){let U=r.attributes,B=P.attributes,z=0,H=D.getAttributes();for(let G in H)if(H[G].location>=0){let W=U[G],nt=B[G];if(nt===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(nt=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(nt=L.instanceColor)),W===void 0||W.attribute!==nt||nt&&W.data!==nt.data)return!0;z++}return r.attributesNum!==z||r.index!==R}function p(L,P,D,R){let U={},B=P.attributes,z=0,H=D.getAttributes();for(let G in H)if(H[G].location>=0){let W=B[G];W===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(W=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(W=L.instanceColor));let nt={};nt.attribute=W,W&&W.data&&(nt.data=W.data),U[G]=nt,z++}r.attributes=U,r.attributesNum=z,r.index=R}function v(){let L=r.newAttributes;for(let P=0,D=L.length;P<D;P++)L[P]=0}function g(L){m(L,0)}function m(L,P){let D=r.newAttributes,R=r.enabledAttributes,U=r.attributeDivisors;D[L]=1,R[L]===0&&(i.enableVertexAttribArray(L),R[L]=1),U[L]!==P&&(i.vertexAttribDivisor(L,P),U[L]=P)}function y(){let L=r.newAttributes,P=r.enabledAttributes;for(let D=0,R=P.length;D<R;D++)P[D]!==L[D]&&(i.disableVertexAttribArray(D),P[D]=0)}function S(L,P,D,R,U,B,z){z===!0?i.vertexAttribIPointer(L,P,D,U,B):i.vertexAttribPointer(L,P,D,R,U,B)}function M(L,P,D,R){v();let U=R.attributes,B=D.getAttributes(),z=P.defaultAttributeValues;for(let H in B){let G=B[H];if(G.location>=0){let O=U[H];if(O===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(O=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(O=L.instanceColor)),O!==void 0){let W=O.normalized,nt=O.itemSize,rt=t.get(O);if(rt===void 0)continue;let q=rt.buffer,tt=rt.type,ht=rt.bytesPerElement,St=tt===i.INT||tt===i.UNSIGNED_INT||O.gpuType===Ol;if(O.isInterleavedBufferAttribute){let dt=O.data,Nt=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,ye=O.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Ft=0;Ft<G.locationSize;Ft++)m(G.location+Ft,dt.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Ft=0;Ft<G.locationSize;Ft++)g(G.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Ft=0;Ft<G.locationSize;Ft++)S(G.location+Ft,nt/G.locationSize,tt,W,Nt*ht,(ye+nt/G.locationSize*Ft)*ht,St)}else{if(O.isInstancedBufferAttribute){for(let dt=0;dt<G.locationSize;dt++)m(G.location+dt,O.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let dt=0;dt<G.locationSize;dt++)g(G.location+dt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let dt=0;dt<G.locationSize;dt++)S(G.location+dt,nt/G.locationSize,tt,W,nt*ht,nt/G.locationSize*dt*ht,St)}}else if(z!==void 0){let W=z[H];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(G.location,W);break;case 3:i.vertexAttrib3fv(G.location,W);break;case 4:i.vertexAttrib4fv(G.location,W);break;default:i.vertexAttrib1fv(G.location,W)}}}}y()}function b(){C();for(let L in n){let P=n[L];for(let D in P){let R=P[D];for(let U in R){let B=R[U];for(let z in B)h(B[z].object),delete B[z];delete R[U]}}delete n[L]}}function _(L){if(n[L.id]===void 0)return;let P=n[L.id];for(let D in P){let R=P[D];for(let U in R){let B=R[U];for(let z in B)h(B[z].object),delete B[z];delete R[U]}}delete n[L.id]}function x(L){for(let P in n){let D=n[P];for(let R in D){let U=D[R];if(U[L.id]===void 0)continue;let B=U[L.id];for(let z in B)h(B[z].object),delete B[z];delete U[L.id]}}}function w(L){for(let P in n){let D=n[P],R=L.isInstancedMesh===!0?L.id:0,U=D[R];if(U!==void 0){for(let B in U){let z=U[B];for(let H in z)h(z[H].object),delete z[H];delete U[B]}delete D[R],Object.keys(D).length===0&&delete n[P]}}}function C(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:_,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function _y(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function yy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Ln&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===Ke&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Pn&&x!==Gn&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ct("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,maxSamples:b,samples:_}}function My(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ni,o=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,S=y*4,M=m.clippingState||null;l.value=M,M=h(p,d,S,f);for(let b=0;b!==S;++b)M[b]=e[b];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=f+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,M=f;S!==v;++S,M+=4)a.copy(u[S]).applyMatrix4(y,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var ao=class extends ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ua(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cr(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Os});r.uniforms.tEquirect.value=e;let a=new Vt(s,r),o=e.minFilter;return e.minFilter===In&&(e.minFilter=be),new Fr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},em=256,Sy=3,by=20,wm=256,Tm=16,wy=3,Ty=new X,Ey=new _t,Xr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fr(1,10,null),this._boxMesh=new Vt(new Cr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ty}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Ey));let g=new Fr(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=im(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(em,Uu(t))}_fromTexture(t,e){t.mapping===zs||t.mapping===zr?this._setSize(t.image.length===0?em:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=nm(t,!1,!1),n=Math.log2(t)-Sy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===zs||t.mapping===zr?(this._cubemapMaterial===null&&(this._cubemapMaterial=sm()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=im()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ay(),this._integrationMaterial=Ry());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Tm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-wy)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(wm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Cy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function nm(i,t,e){return new ao(i,{minFilter:In,generateMipmaps:t,type:Ke,colorSpace:nn,depthBuffer:e})}function oo(i,t,e){return new tn({name:i,uniforms:t,vertexShader:Wt.cube_vert,fragmentShader:e,side:sn,blending:Os,depthTest:!1,depthWrite:!1})}function Ay(){return oo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wm}u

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
	`)}function Ry(){return oo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tm}},`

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
	`)}function Cy(){return oo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${by}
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
	`)}function im(){return oo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sm(){return oo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Iy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===kr||f===Ul)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new ao(p.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===kr||f===Ul,v=f===zs||f===zr;if(p||v){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Xr(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let y=d.image;return p&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new Xr(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===kr?d.mapping=zs:f===Ul&&(d.mapping=zr),d}function l(d){let f=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Py(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Es("WebGLRenderer: "+n+" extension not supported."),s}}}function Ly(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let g in v)t.update(v[g],i.ARRAY_BUFFER)}function u(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=v!==null?v.array.length:g.array.length/3-1,S=g.count>=65535?Ca:Ra,M=new S(Math.ceil(y/3)*6,1),b=M.array;if(v!==null){let x=v.array;m=v.version;for(let w=0,C=0;w<y;w+=3){let T=x[w+0],L=x[w+1],P=x[w+2];b[C++]=T,b[C++]=L,b[C++]=L,b[C++]=P,b[C++]=P,b[C++]=T}}else{m=g.version;for(let x=0,w=0;x<y;x+=3){let C=x+0,T=x+1,L=x+2;b[w++]=C,b[w++]=T,b[w++]=T,b[w++]=L,b[w++]=L,b[w++]=C}}M.version=m;let _=r.get(p);_&&t.remove(_),r.set(p,M)}function d(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Ny(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let g=0;g<f;g++)v+=d[g];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Dy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Uy(i,t,e){let n=new WeakMap,s=new ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),v===!0&&(S=3);let M=o.attributes.position.count*S,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let _=new Float32Array(M*b*4*u),x=new Ta(_,M,b,u);x.type=Gn,x.needsUpdate=!0;let w=S*4;for(let T=0;T<u;T++){let L=g[T],P=m[T],D=y[T],R=M*b*4*T;for(let U=0;U<L.count;U++){let B=U*w;f===!0&&(s.fromBufferAttribute(L,U),_[R+B+0]=s.x,_[R+B+1]=s.y,_[R+B+2]=s.z,_[R+B+3]=0),p===!0&&(s.fromBufferAttribute(P,U),_[R+B+4]=s.x,_[R+B+5]=s.y,_[R+B+6]=s.z,_[R+B+7]=0),v===!0&&(s.fromBufferAttribute(D,U),_[R+B+8]=s.x,_[R+B+9]=s.y,_[R+B+10]=s.z,_[R+B+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new Ut(M,b)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Fy(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Oy={[du]:"LINEAR_TONE_MAPPING",[pu]:"REINHARD_TONE_MAPPING",[mu]:"CINEON_TONE_MAPPING",[gu]:"ACES_FILMIC_TONE_MAPPING",[vu]:"AGX_TONE_MAPPING",[_u]:"NEUTRAL_TONE_MAPPING",[xu]:"CUSTOM_TONE_MAPPING"};function By(i,t,e,n,s,r){let a=new ze(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new we;h.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ne([0,2,0,0,2,0],2));let u=new wl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Vt(h,u),f=new si(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,y=null,S=[],M=!1;this.setSize=function(b,_){a.setSize(b,_),o!==null&&o.setSize(b,_),l!==null&&l.setSize(b,_);for(let x=0;x<S.length;x++){let w=S[x];w.setSize&&w.setSize(b,_)}},this.setEffects=function(b){S=b,M=S.length>0&&S[0].isRenderPass===!0;let _=a.width,x=a.height;S.length>0&&o===null&&(o=new ze(_,x,{type:Ke,depthBuffer:!1,stencilBuffer:!1}),l=new ze(_,x,{type:Ke,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&S.some(C=>C.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new ii(_,x),r===!0&&(c.format=Oi,c.type=Hs)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let C=0;C<S.length;C++){let T=S[C];T.setSize&&T.setSize(_,x),w&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(b,_){if(g||b.toneMapping===Zn&&S.length===0)return!1;if(y=_,_!==null){let x=_.width,w=_.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return M===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=Zn,!0},this.hasRenderPass=function(){return M},this.end=function(b,_){b.toneMapping=m,g=!0;let x=a,w=o;for(let C=0;C<S.length;C++){let T=S[C];T.enabled!==!1&&(T.render(b,w,x,_),T.needsSwap!==!1&&(x=w,w=w===o?l:o))}if(p!==b.outputColorSpace||v!==b.toneMapping){p=b.outputColorSpace,v=b.toneMapping,u.defines={},Yt.getTransfer(p)===ae&&(u.defines.SRGB_TRANSFER="");let C=Oy[v];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(y),b.render(d,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Em=new Ye,Am=new ii(1,1),Rm=new Fa(1),Cm=new Ta,Im=new yl,Pm=new Ua,rm=[],am=[],om=new Float32Array(16),lm=new Float32Array(9),cm=new Float32Array(4);function qr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=rm[s];if(r===void 0&&(r=new Float32Array(s),rm[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ac(i,t){let e=am[t];e===void 0&&(e=new Int32Array(t),am[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function Hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function Gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function Vy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;cm.set(n),i.uniformMatrix2fv(this.addr,!1,cm),Je(e,n)}}function Wy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;lm.set(n),i.uniformMatrix3fv(this.addr,!1,lm),Je(e,n)}}function Xy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;om.set(n),i.uniformMatrix4fv(this.addr,!1,om),Je(e,n)}}function qy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function Ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function Zy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function Jy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function jy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function Qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function Rc(i){return i.version===0&&(i.compareFunction=Pu,i.needsUpdate=!0),i}function tM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Rc(Am):r=Em,e.setTexture2D(t||r,s)}function eM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Im,s)}function nM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Rc(Rm):r=Pm,e.setTextureCube(t||r,s)}function iM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Cm,s)}function sM(i){switch(i){case 5126:return zy;case 35664:return ky;case 35665:return Hy;case 35666:return Gy;case 35674:return Vy;case 35675:return Wy;case 35676:return Xy;case 5124:case 35670:return qy;case 35667:case 35671:return Yy;case 35668:case 35672:return Ky;case 35669:case 35673:return Zy;case 5125:return Jy;case 36294:return $y;case 36295:return jy;case 36296:return Qy;case 35678:case 36198:case 36298:case 36306:case 35682:return tM;case 35679:case 36299:case 36307:return eM;case 35680:case 36300:case 36308:case 36293:return nM;case 36289:case 36303:case 36311:case 36292:return iM}}function rM(i,t){i.uniform1fv(this.addr,t)}function aM(i,t){let e=qr(t,this.size,2);i.uniform2fv(this.addr,e)}function oM(i,t){let e=qr(t,this.size,3);i.uniform3fv(this.addr,e)}function lM(i,t){let e=qr(t,this.size,4);i.uniform4fv(this.addr,e)}function cM(i,t){let e=qr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function hM(i,t){let e=qr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function uM(i,t){let e=qr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fM(i,t){i.uniform1iv(this.addr,t)}function dM(i,t){i.uniform2iv(this.addr,t)}function pM(i,t){i.uniform3iv(this.addr,t)}function mM(i,t){i.uniform4iv(this.addr,t)}function gM(i,t){i.uniform1uiv(this.addr,t)}function xM(i,t){i.uniform2uiv(this.addr,t)}function vM(i,t){i.uniform3uiv(this.addr,t)}function _M(i,t){i.uniform4uiv(this.addr,t)}function yM(i,t,e){let n=this.cache,s=t.length,r=Ac(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Rc(Am):a=Em;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function MM(i,t,e){let n=this.cache,s=t.length,r=Ac(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Im,r[a])}function SM(i,t,e){let n=this.cache,s=t.length,r=Ac(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Rc(Rm):a=Pm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function bM(i,t,e){let n=this.cache,s=t.length,r=Ac(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Cm,r[a])}function wM(i){switch(i){case 5126:return rM;case 35664:return aM;case 35665:return oM;case 35666:return lM;case 35674:return cM;case 35675:return hM;case 35676:return uM;case 5124:case 35670:return fM;case 35667:case 35671:return dM;case 35668:case 35672:return pM;case 35669:case 35673:return mM;case 5125:return gM;case 36294:return xM;case 36295:return vM;case 36296:return _M;case 35678:case 36198:case 36298:case 36306:case 35682:return yM;case 35679:case 36299:case 36307:return MM;case 35680:case 36300:case 36308:case 36293:return SM;case 36289:case 36303:case 36311:case 36292:return bM}}var Wu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sM(e.type)}},Xu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wM(e.type)}},qu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Gu=/(\w+)(\])?(\[|\.)?/g;function hm(i,t){i.seq.push(t),i.map[t.id]=t}function TM(i,t,e){let n=i.name,s=n.length;for(Gu.lastIndex=0;;){let r=Gu.exec(n),a=Gu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){hm(e,c===void 0?new Wu(o,i,t):new Xu(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new qu(o),hm(e,u)),e=u}}}var Wr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);TM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function um(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var EM=37297,AM=0;function RM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var fm=new kt;function CM(i){Yt._getMatrix(fm,Yt.workingColorSpace,i);let t=`mat3( ${fm.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(i)){case ba:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return Ct("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function dm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+RM(i.getShaderSource(t),o)}else return r}function IM(i,t){let e=CM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var PM={[du]:"Linear",[pu]:"Reinhard",[mu]:"Cineon",[gu]:"ACESFilmic",[vu]:"AgX",[_u]:"Neutral",[xu]:"Custom"};function LM(i,t){let e=PM[t];return e===void 0?(Ct("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Tc=new X;function NM(){Yt.getLuminanceCoefficients(Tc);let i=Tc.x.toFixed(4),t=Tc.y.toFixed(4),e=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function DM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function UM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function FM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ro(i){return i!==""}function pm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function mm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var OM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yu(i){return i.replace(OM,BM)}function BM(i,t){let e=Wt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Yu(e)}var zM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gm(i){return i.replace(zM,kM)}function kM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xm(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var HM={[Fs]:"SHADOWMAP_TYPE_PCF",[Or]:"SHADOWMAP_TYPE_VSM"};function GM(i){return HM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var VM={[zr]:"ENVMAP_MODE_REFRACTION"};function WM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":VM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var XM={[Dl]:"ENVMAP_BLENDING_MULTIPLY",[Np]:"ENVMAP_BLENDING_MIX",[Dp]:"ENVMAP_BLENDING_ADD"};function qM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":XM[i.combine]||"ENVMAP_BLENDING_NONE"}function YM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=GM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=WM(e),u=qM(e),d=DM(e),f=UM(r),p=s.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ro).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ro).join(`
`),g.length>0&&(g+=`
`)):(v=[xm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),g=[xm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Zn?LM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,IM("linearToOutputTexel",e.outputColorSpace),NM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ro).join(`
`)),a=Yu(a),a=pm(a,e),a=mm(a,e),o=Yu(o),o=pm(o,e),o=mm(o,e),a=gm(a),o=gm(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+v+a,S=m+g+o,M=um(s,s.VERTEX_SHADER,y),b=um(s,s.FRAGMENT_SHADER,S);s.attachShader(p,M),s.attachShader(p,b),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function _(T){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",P=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(b)||"",R=L.trim(),U=P.trim(),B=D.trim(),z=!0,H=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,b);else{let G=dm(s,M,"vertex"),O=dm(s,b,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+R+`
`+G+`
`+O)}else R!==""?Ct("WebGLProgram: Program Info Log:",R):(U===""||B==="")&&(H=!1);H&&(T.diagnostics={runnable:z,programLog:R,vertexShader:{log:U,prefix:v},fragmentShader:{log:B,prefix:g}})}s.deleteShader(M),s.deleteShader(b),x=new Wr(s,p),w=FM(s,p)}let x;this.getUniforms=function(){return x===void 0&&_(this),x};let w;this.getAttributes=function(){return w===void 0&&_(this),w};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,EM)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=AM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=b,this}var KM=0,Ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zu(t),e.set(t,n)),n}},Zu=class{constructor(t){this.id=KM++,this.code=t,this.usedTimes=0}};function ZM(i){return i===os||i===Qa||i===to}function JM(i,t,e,n,s,r){let a=new Ea,o=new Ku,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,w,C,T,L,P){let D=T.fog,R=L.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||U,B),H=d[x.type],G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&Ct("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let O=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,W=O!==void 0?O.length:0,nt=0;R.morphAttributes.position!==void 0&&(nt=1),R.morphAttributes.normal!==void 0&&(nt=2),R.morphAttributes.color!==void 0&&(nt=3);let rt,q,tt,ht;if(H){let Mt=mi[H];rt=Mt.vertexShader,q=Mt.fragmentShader}else{rt=x.vertexShader,q=x.fragmentShader;let Mt=o.getVertexShaderStage(x),le=o.getFragmentShaderStage(x);o.update(x,Mt,le),tt=Mt.id,ht=le.id}let St=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),Nt=L.isInstancedMesh===!0,ye=L.isBatchedMesh===!0,Ft=!!x.map,se=!!x.matcap,ie=!!z,Gt=ie&&z.isPMREMTexture===!0,Re=!!x.aoMap,De=!!x.lightMap,on=!!x.bumpMap&&x.wireframe===!1,fe=!!x.normalMap,En=!!x.displacementMap,Te=!!x.emissiveMap,Ge=!!x.metalnessMap,An=!!x.roughnessMap,xn=x.anisotropy>0,V=x.clearcoat>0,Rn=x.diffuseRoughness>0,Me=x.dispersion>0,oe=x.retroreflectivity>0,gt=x.iridescence>0,Ce=x.sheen>0,Lt=x.transmission>0,Bt=xn&&!!x.anisotropyMap,N=V&&!!x.clearcoatMap,E=V&&!!x.clearcoatNormalMap,K=V&&!!x.clearcoatRoughnessMap,ot=Rn&&!!x.diffuseRoughnessMap,it=gt&&!!x.iridescenceMap,at=gt&&!!x.iridescenceThicknessMap,ut=Ce&&!!x.sheenColorMap,Q=Ce&&!!x.sheenRoughnessMap,$=!!x.specularMap,ct=!!x.specularColorMap,F=!!x.specularIntensityMap,et=Lt&&!!x.transmissionMap,j=Lt&&!!x.thicknessMap,mt=!!x.gradientMap,ft=!!x.alphaMap,pt=x.alphaTest>0,Pt=!!x.alphaHash,qt=!!x.extensions,lt=Zn;x.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(lt=i.toneMapping);let Dt=Gt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Xt={shaderID:H,shaderType:x.type,shaderName:x.name,vertexShader:rt,fragmentShader:q,defines:x.defines,customVertexShaderID:tt,customFragmentShaderID:ht,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:ye,batchingColor:ye&&L._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&L.instanceColor!==null,instancingMorph:Nt&&L.morphTexture!==null,outputColorSpace:St===null?i.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:Yt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ft,matcap:se,envMap:ie,envMapMode:ie&&z.mapping,envMapPMREM:Gt,envMapMaxLod:Gt?Dt.length-1:null,envMapSize:Gt?Dt[0].width:null,aoMap:Re,lightMap:De,bumpMap:on,normalMap:fe,displacementMap:En,emissiveMap:Te,normalMapObjectSpace:fe&&x.normalMapType===Bp,normalMapTangentSpace:fe&&x.normalMapType===no,packedNormalMap:fe&&x.normalMapType===no&&ZM(x.normalMap.format),metalnessMap:Ge,roughnessMap:An,anisotropy:xn,anisotropyMap:Bt,clearcoat:V,clearcoatMap:N,clearcoatNormalMap:E,clearcoatRoughnessMap:K,diffuseRoughness:Rn,diffuseRoughnessMap:ot,dispersion:Me,retroreflection:oe,iridescence:gt,iridescenceMap:it,iridescenceThicknessMap:at,sheen:Ce,sheenColorMap:ut,sheenRoughnessMap:Q,specularMap:$,specularColorMap:ct,specularIntensityMap:F,transmission:Lt,transmissionMap:et,thicknessMap:j,gradientMap:mt,opaque:x.transparent===!1&&x.blending===Br&&x.alphaToCoverage===!1,alphaMap:ft,alphaTest:pt,alphaHash:Pt,combine:x.combine,mapUv:Ft&&f(x.map.channel),aoMapUv:Re&&f(x.aoMap.channel),lightMapUv:De&&f(x.lightMap.channel),bumpMapUv:on&&f(x.bumpMap.channel),normalMapUv:fe&&f(x.normalMap.channel),displacementMapUv:En&&f(x.displacementMap.channel),emissiveMapUv:Te&&f(x.emissiveMap.channel),metalnessMapUv:Ge&&f(x.metalnessMap.channel),roughnessMapUv:An&&f(x.roughnessMap.channel),anisotropyMapUv:Bt&&f(x.anisotropyMap.channel),clearcoatMapUv:N&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:it&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:at&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(x.sheenRoughnessMap.channel),specularMapUv:$&&f(x.specularMap.channel),specularColorMapUv:ct&&f(x.specularColorMap.channel),specularIntensityMapUv:F&&f(x.specularIntensityMap.channel),transmissionMapUv:et&&f(x.transmissionMap.channel),thicknessMapUv:j&&f(x.thicknessMap.channel),alphaMapUv:ft&&f(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(fe||xn),vertexNormals:!!R.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!R.attributes.uv&&(Ft||ft),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||R.attributes.normal===void 0&&fe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:nt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:P.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:Ft&&x.map.isVideoTexture===!0&&Yt.getTransfer(x.map.colorSpace)===ae,decodeVideoTextureEmissive:Te&&x.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(x.emissiveMap.colorSpace)===ae,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_e,flipSided:x.side===sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:qt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&x.extensions.multiDraw===!0||ye)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)w.push(C),w.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(g(w,x),m(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function g(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function m(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let w=d[x.type],C;if(w){let T=mi[w];C=Sc.clone(T.uniforms)}else C=x.uniforms;return C}function S(x,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new YM(i,w,x,s),c.push(C),h.set(w,C)),C}function M(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function _(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:S,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:_}}function $M(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function jM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function vm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _m(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,v,g,m){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:m},i[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=a(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=g,y.group=m),t++,y}function l(d,f,p,v,g,m,y){y.reversedDepth===!0&&(g=-g);let S=o(d,f,p,v,g,m);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(d,f,p,v,g,m){let y=o(d,f,p,v,g,m);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||jM),n.length>1&&n.sort(f||vm),s.length>1&&s.sort(f||vm)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function QM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new _m,i.set(n,[a])):s>=r.length?(a=new _m,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function tS(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new _t};break;case"SpotLight":e={position:new X,direction:new X,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new _t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":e={color:new _t,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function eS(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var nS=0;function iS(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function sS(i){let t=new tS,e=eS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);let s=new X,r=new It,a=new It;function o(c){let h=0,u=0,d=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let f=0,p=0,v=0,g=0,m=0,y=0,S=0,M=0,b=0,_=0,x=0,w=0,C=0,T=0;c.sort(iS);for(let P=0,D=c.length;P<D;P++){let R=c[P],U=R.color,B=R.intensity,z=R.distance,H=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===os?H=R.shadow.map.texture:H=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=U.r*B,u+=U.g*B,d+=U.b*B;else if(R.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(R.sh.coefficients[G],B);T++}else if(R.isSunLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let O=R.shadow,W=e.get(R);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[p]=W,n.sunShadowMap[p]=H;let nt=O.getViewportCount();for(let rt=0;rt<nt;rt++)n.sunShadowMatrix[v+rt]=O.getMatrix(rt),n.sunShadowCascade[v+rt]=O._cascadeData[rt];v+=nt,p++}n.sun[f]=G,f++}else if(R.isDirectionalLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let O=R.shadow,W=e.get(R);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,n.directionalShadow[g]=W,n.directionalShadowMap[g]=H,n.directionalShadowMatrix[g]=R.shadow.matrix,b++}n.directional[g]=G,g++}else if(R.isSpotLight){let G=t.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(U).multiplyScalar(B),G.distance=z,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,n.spot[y]=G;let O=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,O.updateMatrices(R),R.castShadow&&C++),n.spotLightMatrix[y]=O.matrix,R.castShadow){let W=e.get(R);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,n.spotShadow[y]=W,n.spotShadowMap[y]=H,x++}y++}else if(R.isRectAreaLight){let G=t.get(R);G.color.copy(U).multiplyScalar(B),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),n.rectArea[S]=G,S++}else if(R.isPointLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let O=R.shadow,W=e.get(R);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,W.shadowCameraNear=O.camera.near,W.shadowCameraFar=O.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=R.shadow.matrix,_++}n.point[m]=G,m++}else if(R.isHemisphereLight){let G=t.get(R);G.skyColor.copy(R.color).multiplyScalar(B),G.groundColor.copy(R.groundColor).multiplyScalar(B),n.hemi[M]=G,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let L=n.hash;(L.sunLength!==f||L.directionalLength!==g||L.pointLength!==m||L.spotLength!==y||L.rectAreaLength!==S||L.hemiLength!==M||L.numSunShadows!==p||L.numDirectionalShadows!==b||L.numPointShadows!==_||L.numSpotShadows!==x||L.numSpotMaps!==w||L.numLightProbes!==T)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=S,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-C,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=T,L.sunLength=f,L.directionalLength=g,L.pointLength=m,L.spotLength=y,L.rectAreaLength=S,L.hemiLength=M,L.numSunShadows=p,L.numDirectionalShadows=b,L.numPointShadows=_,L.numSpotShadows=x,L.numSpotMaps=w,L.numLightProbes=T,n.version=nS++)}function l(c,h){let u=0,d=0,f=0,p=0,v=0,g=0,m=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let M=c[y];if(M.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(M.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function ym(i){let t=new sS(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function rS(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ym(i),t.set(s,[o])):r>=a.length?(o=new ym(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var aS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oS=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,lS=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],cS=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Mm=new It,so=new X,Vu=new X;function hS(i,t,e){let n=new ss,s=new Ut,r=new Ut,a=new ce,o=new Pr,l=new Tl,c={},h=e.maxTextureSize,u={[fi]:sn,[sn]:fi,[_e]:_e},d=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:aS,fragmentShader:oS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new we;p.setAttribute("position",new de(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Vt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fs;let m=this.type;this.render=function(_,x,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;this.type===pp&&(Ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fs);let C=i.getRenderTarget(),T=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Os),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=m!==this.type;D&&x.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(U=>U.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,U=_.length;R<U;R++){let B=_[R],z=B.shadow;if(z===void 0){Ct("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let H=z.getFrameExtents();s.multiply(H),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,z.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=G,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Or){if(B.isPointLight){Ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ze(s.x,s.y,{format:os,type:Ke,minFilter:be,magFilter:be,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new ii(s.x,s.y,Gn),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=Pi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Be,z.map.depthTexture.magFilter=Be}else B.isPointLight?(z.map=new ao(s.x),z.map.depthTexture=new Fa(s.x,Hn)):(z.map=new ze(s.x,s.y),z.map.depthTexture=new ii(s.x,s.y,Hn)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=Pi,this.type===Fs?(z.map.depthTexture.compareFunction=G?Iu:Cu,z.map.depthTexture.minFilter=be,z.map.depthTexture.magFilter=be):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Be,z.map.depthTexture.magFilter=Be);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let O=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();B.isPointLight!==!0&&z.updateMatrices(B,w);let W=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:w.layers;for(let nt=0;nt<O;nt++){let rt=z.getCamera(nt);if(B.isPointLight){let q=z.camera,tt=z.matrix,ht=B.distance||q.far;ht!==q.far&&(q.far=ht,q.updateProjectionMatrix()),so.setFromMatrixPosition(B.matrixWorld),q.position.copy(so),Vu.copy(q.position),Vu.add(lS[nt]),q.up.copy(cS[nt]),q.lookAt(Vu),q.updateMatrixWorld(),tt.makeTranslation(-so.x,-so.y,-so.z),Mm.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Mm,q.coordinateSystem,q.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,nt),i.clear();else{nt===0&&(i.setRenderTarget(z.map),i.clear());let q=z.getViewport(nt);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),P.viewport(a)}n=z.getFrustum(nt),M(x,w,rt,B,W,this.type)}z.isPointLightShadow!==!0&&this.type===Or&&y(z,w),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(C,T,L)};function y(_,x){let w=t.update(v);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null?_.mapPass=new ze(s.x,s.y,{format:os,type:Ke}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),d.uniforms.shadow_pass.value=_.map.depthTexture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(x,null,w,d,v,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(x,null,w,f,v,null)}function S(_,x,w,C){let T=null,L=w.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(L!==void 0)T=L;else if(T=w.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let P=T.uuid,D=x.uuid,R=c[P];R===void 0&&(R={},c[P]=R);let U=R[D];U===void 0&&(U=T.clone(),R[D]=U,x.addEventListener("dispose",b)),T=U}if(T.visible=x.visible,T.wireframe=x.wireframe,C===Or?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:u[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let P=i.properties.get(T);P.light=w}return T}function M(_,x,w,C,T,L){if(_.visible===!1)return;if(_.layers.test(T)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&L===Or)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,_.matrixWorld);let R=t.update(_),U=_.material;if(Array.isArray(U)){let B=R.groups;for(let z=0,H=B.length;z<H;z++){let G=B[z],O=U[G.materialIndex];if(O&&O.visible){let W=S(_,O,C,L);_.onBeforeShadow(i,_,x,w,R,W,G),i.renderBufferDirect(w,null,R,W,_,G),_.onAfterShadow(i,_,x,w,R,W,G)}}}else if(U.visible){let B=S(_,U,C,L);_.onBeforeShadow(i,_,x,w,R,B,null),i.renderBufferDirect(w,null,R,B,_,null),_.onAfterShadow(i,_,x,w,R,B,null)}}let D=_.children;for(let R=0,U=D.length;R<U;R++)M(D[R],x,w,C,T,L)}function b(_){_.target.removeEventListener("dispose",b);for(let w in c){let C=c[w],T=_.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function uS(i,t){function e(){let F=!1,et=new ce,j=null,mt=new ce(0,0,0,0);return{setMask:function(ft){j!==ft&&!F&&(i.colorMask(ft,ft,ft,ft),j=ft)},setLocked:function(ft){F=ft},setClear:function(ft,pt,Pt,qt,lt){lt===!0&&(ft*=qt,pt*=qt,Pt*=qt),et.set(ft,pt,Pt,qt),mt.equals(et)===!1&&(i.clearColor(ft,pt,Pt,qt),mt.copy(et))},reset:function(){F=!1,j=null,mt.set(-1,0,0,0)}}}function n(){let F=!1,et=!1,j=null,mt=null,ft=null;return{setReversed:function(pt){if(et!==pt){let Pt=t.get("EXT_clip_control");pt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),et=pt;let qt=ft;ft=null,this.setClear(qt)}},getReversed:function(){return et},setTest:function(pt){pt?dt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(pt){j!==pt&&!F&&(i.depthMask(pt),j=pt)},setFunc:function(pt){if(et&&(pt=Kp[pt]),mt!==pt){switch(pt){case ul:i.depthFunc(i.NEVER);break;case fl:i.depthFunc(i.ALWAYS);break;case dl:i.depthFunc(i.LESS);break;case xr:i.depthFunc(i.LEQUAL);break;case pl:i.depthFunc(i.EQUAL);break;case ml:i.depthFunc(i.GEQUAL);break;case gl:i.depthFunc(i.GREATER);break;case xl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=pt}},setLocked:function(pt){F=pt},setClear:function(pt){ft!==pt&&(ft=pt,et&&(pt=1-pt),i.clearDepth(pt))},reset:function(){F=!1,j=null,mt=null,ft=null,et=!1}}}function s(){let F=!1,et=null,j=null,mt=null,ft=null,pt=null,Pt=null,qt=null,lt=null;return{setTest:function(Dt){F||(Dt?dt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(Dt){et!==Dt&&!F&&(i.stencilMask(Dt),et=Dt)},setFunc:function(Dt,Xt,Mt){(j!==Dt||mt!==Xt||ft!==Mt)&&(i.stencilFunc(Dt,Xt,Mt),j=Dt,mt=Xt,ft=Mt)},setOp:function(Dt,Xt,Mt){(pt!==Dt||Pt!==Xt||qt!==Mt)&&(i.stencilOp(Dt,Xt,Mt),pt=Dt,Pt=Xt,qt=Mt)},setLocked:function(Dt){F=Dt},setClear:function(Dt){lt!==Dt&&(i.clearStencil(Dt),lt=Dt)},reset:function(){F=!1,et=null,j=null,mt=null,ft=null,pt=null,Pt=null,qt=null,lt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],v=null,g=!1,m=null,y=null,S=null,M=null,b=null,_=null,x=null,w=new _t(0,0,0),C=0,T=!1,L=null,P=null,D=null,R=null,U=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,H=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=H>=2);let O=null,W={},nt=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),q=new ce().fromArray(nt),tt=new ce().fromArray(rt);function ht(F,et,j,mt){let ft=new Uint8Array(4),pt=i.createTexture();i.bindTexture(F,pt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<j;Pt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(et+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return pt}let St={};St[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),dt(i.DEPTH_TEST),a.setFunc(xr),on(!1),fe(ou),dt(i.CULL_FACE),Re(Os);function dt(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Nt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function ye(F,et){return d[F]!==et?(i.bindFramebuffer(F,et),d[F]=et,F===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=et),F===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=et),!0):!1}function Ft(F,et){let j=p,mt=!1;if(F){j=f.get(et),j===void 0&&(j=[],f.set(et,j));let ft=F.textures;if(j.length!==ft.length||j[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Pt=ft.length;pt<Pt;pt++)j[pt]=i.COLOR_ATTACHMENT0+pt;j.length=ft.length,mt=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,mt=!0);mt&&i.drawBuffers(j)}function se(F){return v!==F?(i.useProgram(F),v=F,!0):!1}let ie={[Bs]:i.FUNC_ADD,[gp]:i.FUNC_SUBTRACT,[xp]:i.FUNC_REVERSE_SUBTRACT};ie[vp]=i.MIN,ie[_p]=i.MAX;let Gt={[yp]:i.ZERO,[Mp]:i.ONE,[Sp]:i.SRC_COLOR,[uu]:i.SRC_ALPHA,[Rp]:i.SRC_ALPHA_SATURATE,[Ep]:i.DST_COLOR,[wp]:i.DST_ALPHA,[bp]:i.ONE_MINUS_SRC_COLOR,[fu]:i.ONE_MINUS_SRC_ALPHA,[Ap]:i.ONE_MINUS_DST_COLOR,[Tp]:i.ONE_MINUS_DST_ALPHA,[Cp]:i.CONSTANT_COLOR,[Ip]:i.ONE_MINUS_CONSTANT_COLOR,[Pp]:i.CONSTANT_ALPHA,[Lp]:i.ONE_MINUS_CONSTANT_ALPHA};function Re(F,et,j,mt,ft,pt,Pt,qt,lt,Dt){if(F===Os){g===!0&&(Nt(i.BLEND),g=!1);return}if(g===!1&&(dt(i.BLEND),g=!0),F!==mp){if(F!==m||Dt!==T){if((y!==Bs||b!==Bs)&&(i.blendEquation(i.FUNC_ADD),y=Bs,b=Bs),Dt)switch(F){case Br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lu:i.blendFunc(i.ONE,i.ONE);break;case cu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:zt("WebGLState: Invalid blending: ",F);break}else switch(F){case Br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case cu:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hu:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",F);break}S=null,M=null,_=null,x=null,w.set(0,0,0),C=0,m=F,T=Dt}return}ft=ft||et,pt=pt||j,Pt=Pt||mt,(et!==y||ft!==b)&&(i.blendEquationSeparate(ie[et],ie[ft]),y=et,b=ft),(j!==S||mt!==M||pt!==_||Pt!==x)&&(i.blendFuncSeparate(Gt[j],Gt[mt],Gt[pt],Gt[Pt]),S=j,M=mt,_=pt,x=Pt),(qt.equals(w)===!1||lt!==C)&&(i.blendColor(qt.r,qt.g,qt.b,lt),w.copy(qt),C=lt),m=F,T=!1}function De(F,et){F.side===_e?Nt(i.CULL_FACE):dt(i.CULL_FACE);let j=F.side===sn;et&&(j=!j),on(j),F.blending===Br&&F.transparent===!1?Re(Os):Re(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let mt=F.stencilWrite;o.setTest(mt),mt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Te(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function on(F){L!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),L=F)}function fe(F){F!==fp?(dt(i.CULL_FACE),F!==P&&(F===ou?i.cullFace(i.BACK):F===dp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),P=F}function En(F){F!==D&&(z&&i.lineWidth(F),D=F)}function Te(F,et,j){F?(dt(i.POLYGON_OFFSET_FILL),(R!==et||U!==j)&&(R=et,U=j,a.getReversed()&&(et=-et,j=-j),i.polygonOffset(et,j))):Nt(i.POLYGON_OFFSET_FILL)}function Ge(F){F?dt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function An(F){F===void 0&&(F=i.TEXTURE0+B-1),O!==F&&(i.activeTexture(F),O=F)}function xn(F,et,j){j===void 0&&(O===null?j=i.TEXTURE0+B-1:j=O);let mt=W[j];mt===void 0&&(mt={type:void 0,texture:void 0},W[j]=mt),(mt.type!==F||mt.texture!==et)&&(O!==j&&(i.activeTexture(j),O=j),i.bindTexture(F,et||St[F]),mt.type=F,mt.texture=et)}function V(){let F=W[O];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Rn(){try{i.compressedTexImage2D(...arguments)}catch(F){zt("WebGLState:",F)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(F){zt("WebGLState:",F)}}function oe(){try{i.texSubImage2D(...arguments)}catch(F){zt("WebGLState:",F)}}function gt(){try{i.texSubImage3D(...arguments)}catch(F){zt("WebGLState:",F)}}function Ce(){try{i.compressedTexSubImage2D(...arguments)}catch(F){zt("WebGLState:",F)}}function Lt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){zt("WebGLState:",F)}}function Bt(){try{i.texStorage2D(...arguments)}catch(F){zt("WebGLState:",F)}}function N(){try{i.texStorage3D(...arguments)}catch(F){zt("WebGLState:",F)}}function E(){try{i.texImage2D(...arguments)}catch(F){zt("WebGLState:",F)}}function K(){try{i.texImage3D(...arguments)}catch(F){zt("WebGLState:",F)}}function ot(F){return u[F]!==void 0?u[F]:i.getParameter(F)}function it(F,et){u[F]!==et&&(i.pixelStorei(F,et),u[F]=et)}function at(F){q.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),q.copy(F))}function ut(F){tt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),tt.copy(F))}function Q(F,et){let j=c.get(et);j===void 0&&(j=new WeakMap,c.set(et,j));let mt=j.get(F);mt===void 0&&(mt=i.getUniformBlockIndex(et,F.name),i.uniformBlockBinding(et,mt,mt),j.set(F,mt))}function $(F,et,j){let ft=c.get(et).get(F);l[ft]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,ft,j),l[ft]=j)}function ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},O=null,W={},d={},l={},f=new WeakMap,p=[],v=null,g=!1,m=null,y=null,S=null,M=null,b=null,_=null,x=null,w=new _t(0,0,0),C=0,T=!1,L=null,P=null,D=null,R=null,U=null,q.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:dt,disable:Nt,bindFramebuffer:ye,drawBuffers:Ft,useProgram:se,setBlending:Re,setMaterial:De,setFlipSided:on,setCullFace:fe,setLineWidth:En,setPolygonOffset:Te,setScissorTest:Ge,activeTexture:An,bindTexture:xn,unbindTexture:V,compressedTexImage2D:Rn,compressedTexImage3D:Me,texImage2D:E,texImage3D:K,pixelStorei:it,getParameter:ot,updateUBOMapping:Q,uniformBlockBinding:$,texStorage2D:Bt,texStorage3D:N,texSubImage2D:oe,texSubImage3D:gt,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Lt,scissor:at,viewport:ut,reset:ct}}function fS(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(N=>p.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,E){return g?new OffscreenCanvas(N,E):yr("canvas")}function y(N,E,K){let ot=1,it=Bt(N);if((it.width>K||it.height>K)&&(ot=K/Math.max(it.width,it.height)),ot<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let at=Math.floor(ot*it.width),ut=Math.floor(ot*it.height);d===void 0&&(d=m(at,ut));let Q=E?m(at,ut):d;return Q.width=at,Q.height=ut,Q.getContext("2d").drawImage(N,0,0,at,ut),Ct("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+at+"x"+ut+")."),Q}else return"data"in N&&Ct("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),N;return N}function S(N){return N.generateMipmaps}function M(N){i.generateMipmap(N)}function b(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(N,E,K,ot,it,at=!1){if(N!==null){if(i[N]!==void 0)return i[N];Ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ut;ot&&(ut=t.get("EXT_texture_norm16"),ut||Ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=E;if(E===i.RED&&(K===i.FLOAT&&(Q=i.R32F),K===i.HALF_FLOAT&&(Q=i.R16F),K===i.UNSIGNED_BYTE&&(Q=i.R8),K===i.UNSIGNED_SHORT&&ut&&(Q=ut.R16_EXT),K===i.SHORT&&ut&&(Q=ut.R16_SNORM_EXT)),E===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(Q=i.R8UI),K===i.UNSIGNED_SHORT&&(Q=i.R16UI),K===i.UNSIGNED_INT&&(Q=i.R32UI),K===i.BYTE&&(Q=i.R8I),K===i.SHORT&&(Q=i.R16I),K===i.INT&&(Q=i.R32I)),E===i.RG&&(K===i.FLOAT&&(Q=i.RG32F),K===i.HALF_FLOAT&&(Q=i.RG16F),K===i.UNSIGNED_BYTE&&(Q=i.RG8),K===i.UNSIGNED_SHORT&&ut&&(Q=ut.RG16_EXT),K===i.SHORT&&ut&&(Q=ut.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(Q=i.RG8UI),K===i.UNSIGNED_SHORT&&(Q=i.RG16UI),K===i.UNSIGNED_INT&&(Q=i.RG32UI),K===i.BYTE&&(Q=i.RG8I),K===i.SHORT&&(Q=i.RG16I),K===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),K===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),K===i.UNSIGNED_INT&&(Q=i.RGB32UI),K===i.BYTE&&(Q=i.RGB8I),K===i.SHORT&&(Q=i.RGB16I),K===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),K===i.UNSIGNED_INT&&(Q=i.RGBA32UI),K===i.BYTE&&(Q=i.RGBA8I),K===i.SHORT&&(Q=i.RGBA16I),K===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&(K===i.UNSIGNED_SHORT&&ut&&(Q=ut.RGB16_EXT),K===i.SHORT&&ut&&(Q=ut.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),E===i.RGBA){let $=at?ba:Yt.getTransfer(it);K===i.FLOAT&&(Q=i.RGBA32F),K===i.HALF_FLOAT&&(Q=i.RGBA16F),K===i.UNSIGNED_BYTE&&(Q=$===ae?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&ut&&(Q=ut.RGBA16_EXT),K===i.SHORT&&ut&&(Q=ut.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(N,E){let K;return N?E===null||E===Hn||E===Hs?K=i.DEPTH24_STENCIL8:E===Gn?K=i.DEPTH32F_STENCIL8:E===Gr&&(K=i.DEPTH24_STENCIL8,Ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Hn||E===Hs?K=i.DEPTH_COMPONENT24:E===Gn?K=i.DEPTH_COMPONENT32F:E===Gr&&(K=i.DEPTH_COMPONENT16),K}function w(N,E){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==Be&&N.minFilter!==be?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function C(N){let E=new WeakRef(N);n.get(N).__ref=E,p.add(E),v.register(N,E,E)}function T(N){let E=n.get(N).__ref;E!==void 0&&(p.delete(E),v.unregister(E))}function L(N){D(N.target)}function P(N){R(N.target)}function D(N){N.removeEventListener("dispose",L),T(N),B(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&u.delete(N)}function R(N){N.removeEventListener("dispose",P),T(N),H(N)}function U(){for(let N of p){let E=N.deref();E!==void 0&&(E.isRenderTarget===!0?R(E):D(E))}p.clear(),u.clear()}function B(N){let E=n.get(N);if(E.__webglInit===void 0)return;let K=N.source,ot=f.get(K);if(ot){let it=ot[E.__cacheKey];it.usedTimes--,it.usedTimes===0&&z(N),Object.keys(ot).length===0&&f.delete(K)}n.remove(N)}function z(N){let E=n.get(N);i.deleteTexture(E.__webglTexture);let K=N.source,ot=f.get(K);delete ot[E.__cacheKey],a.memory.textures--}function H(N){let E=n.get(N);E.__depthDisposeCallback&&E.__depthDisposeCallback();let K=N.depthTexture;if(K&&K.renderTarget===N&&D(K),N.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(E.__webglFramebuffer[it]))for(let at=0;at<E.__webglFramebuffer[it].length;at++)i.deleteFramebuffer(E.__webglFramebuffer[it][at]);else i.deleteFramebuffer(E.__webglFramebuffer[it]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[it])}else{if(Array.isArray(E.__webglFramebuffer))for(let it=0;it<E.__webglFramebuffer.length;it++)i.deleteFramebuffer(E.__webglFramebuffer[it]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let it=0;it<E.__webglColorRenderbuffer.length;it++)E.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[it]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ot=N.textures;for(let it=0,at=ot.length;it<at;it++){let ut=n.get(ot[it]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(ot[it])}n.remove(N)}let G=0;function O(){G=0}function W(){return G}function nt(N){G=N}function rt(){let N=G;return N>=s.maxTextures&&Ct("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,N}function q(N){let E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.mipmapsAutoUpdate),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function tt(N,E){let K=n.get(N);if(N.isVideoTexture&&Ce(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&K.__version!==N.version){let ot=N.image;if(ot===null)Ct("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Ct("WebGLRenderer: Texture marked for update but image is incomplete");else{De(K,N,E);return}}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+E)}function ht(N,E){let K=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){De(K,N,E);return}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+E)}function St(N,E){let K=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){De(K,N,E);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+E)}function dt(N,E){let K=n.get(N);if(N.version>0&&K.__version!==N.version){on(K,N,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+E)}let Nt={[Bn]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[vr]:i.MIRRORED_REPEAT},ye={[Be]:i.NEAREST,[Fl]:i.NEAREST_MIPMAP_NEAREST,[ks]:i.NEAREST_MIPMAP_LINEAR,[be]:i.LINEAR,[Hr]:i.LINEAR_MIPMAP_NEAREST,[In]:i.LINEAR_MIPMAP_LINEAR},Ft={[kp]:i.NEVER,[Pu]:i.ALWAYS,[Hp]:i.LESS,[Cu]:i.LEQUAL,[Gp]:i.EQUAL,[Iu]:i.GEQUAL,[Vp]:i.GREATER,[Wp]:i.NOTEQUAL};function se(N,E){if(E.type===Gn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===be||E.magFilter===Hr||E.magFilter===ks||E.magFilter===In||E.minFilter===be||E.minFilter===Hr||E.minFilter===ks||E.minFilter===In)&&Ct("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,Nt[E.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Nt[E.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Nt[E.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,ye[E.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,ye[E.minFilter]),E.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Ft[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Be||E.minFilter!==ks&&E.minFilter!==In||E.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ie(N,E){let K=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",L),C(E));let ot=E.source,it=f.get(ot);it===void 0&&(it={},f.set(ot,it));let at=q(E);if(at!==N.__cacheKey){it[at]===void 0&&(it[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),it[at].usedTimes++;let ut=it[N.__cacheKey];ut!==void 0&&(it[N.__cacheKey].usedTimes--,ut.usedTimes===0&&z(E)),N.__cacheKey=at,N.__webglTexture=it[at].texture}return K}function Gt(N,E,K){return Math.floor(Math.floor(N/K)/E)}function Re(N,E,K,ot){let at=N.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,K,ot,E.data);else{at.sort((F,et)=>F.start-et.start);let ut=0;for(let F=1;F<at.length;F++){let et=at[ut],j=at[F],mt=et.start+et.count,ft=Gt(j.start,E.width,4),pt=Gt(et.start,E.width,4);j.start<=mt+1&&ft===pt&&Gt(j.start+j.count-1,E.width,4)===ft?et.count=Math.max(et.count,j.start+j.count-et.start):(++ut,at[ut]=j)}at.length=ut+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let F=0,et=at.length;F<et;F++){let j=at[F],mt=Math.floor(j.start/4),ft=Math.ceil(j.count/4),pt=mt%E.width,Pt=Math.floor(mt/E.width),qt=ft,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(i.TEXTURE_2D,0,pt,Pt,qt,lt,K,ot,E.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function De(N,E,K){let ot=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ot=i.TEXTURE_3D);let it=ie(N,E),at=E.source;e.bindTexture(ot,N.__webglTexture,i.TEXTURE0+K);let ut=n.get(at);if(at.version!==ut.__version||it===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let lt=Yt.getPrimaries(Yt.workingColorSpace),Dt=E.colorSpace===Bi?null:Yt.getPrimaries(E.colorSpace),Xt=E.colorSpace===Bi||lt===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let $=y(E.image,!1,s.maxTextureSize);$=Lt(E,$);let ct=r.convert(E.format,E.colorSpace),F=r.convert(E.type),et=_(E.internalFormat,ct,F,E.normalized,E.colorSpace,E.isVideoTexture);se(ot,E);let j,mt=E.mipmaps,ft=E.isVideoTexture!==!0,pt=ut.__version===void 0||it===!0,Pt=at.dataReady,qt=w(E,$);if(E.isDepthTexture)et=x(E.format===Oi,E.type),pt&&(ft?e.texStorage2D(i.TEXTURE_2D,1,et,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,et,$.width,$.height,0,ct,F,null));else if(E.isDataTexture)if(mt.length>0){ft&&pt&&e.texStorage2D(i.TEXTURE_2D,qt,et,mt[0].width,mt[0].height);for(let lt=0,Dt=mt.length;lt<Dt;lt++)j=mt[lt],ft?Pt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,j.width,j.height,ct,F,j.data):e.texImage2D(i.TEXTURE_2D,lt,et,j.width,j.height,0,ct,F,j.data);E.generateMipmaps=!1}else ft?(pt&&e.texStorage2D(i.TEXTURE_2D,qt,et,$.width,$.height),Pt&&Re(E,$,ct,F)):e.texImage2D(i.TEXTURE_2D,0,et,$.width,$.height,0,ct,F,$.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ft&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,et,mt[0].width,mt[0].height,$.depth);for(let lt=0,Dt=mt.length;lt<Dt;lt++)if(j=mt[lt],E.format!==Ln)if(ct!==null)if(ft){if(Pt)if(E.layerUpdates.size>0){let Xt=Hu(j.width,j.height,E.format,E.type);for(let Mt of E.layerUpdates){let le=j.data.subarray(Mt*Xt/j.data.BYTES_PER_ELEMENT,(Mt+1)*Xt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,Mt,j.width,j.height,1,ct,le)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,j.width,j.height,$.depth,ct,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,et,j.width,j.height,$.depth,0,j.data,0,0);else Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,j.width,j.height,$.depth,ct,F,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,et,j.width,j.height,$.depth,0,ct,F,j.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ft&&pt&&e.texStorage2D(i.TEXTURE_2D,qt,et,mt[0].width,mt[0].height);for(let lt=0,Dt=mt.length;lt<Dt;lt++)j=mt[lt],E.format!==Ln?ct!==null?ft?Pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,j.width,j.height,ct,j.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,et,j.width,j.height,0,j.data):Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Pt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,j.width,j.height,ct,F,j.data):e.texImage2D(i.TEXTURE_2D,lt,et,j.width,j.height,0,ct,F,j.data)}else if(E.isDataArrayTexture)if(ft){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,et,$.width,$.height,$.depth),Pt)if(E.layerUpdates.size>0){let lt=Hu($.width,$.height,E.format,E.type);for(let Dt of E.layerUpdates){let Xt=$.data.subarray(Dt*lt/$.data.BYTES_PER_ELEMENT,(Dt+1)*lt/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Dt,$.width,$.height,1,ct,F,Xt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ct,F,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,et,$.width,$.height,$.depth,0,ct,F,$.data);else if(E.isData3DTexture)ft?(pt&&e.texStorage3D(i.TEXTURE_3D,qt,et,$.width,$.height,$.depth),Pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ct,F,$.data)):e.texImage3D(i.TEXTURE_3D,0,et,$.width,$.height,$.depth,0,ct,F,$.data);else if(E.isFramebufferTexture){if(pt)if(ft)e.texStorage2D(i.TEXTURE_2D,qt,et,$.width,$.height);else{let lt=$.width,Dt=$.height;for(let Xt=0;Xt<qt;Xt++)e.texImage2D(i.TEXTURE_2D,Xt,et,lt,Dt,0,ct,F,null),lt>>=1,Dt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let lt=i.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),$.parentNode!==lt){lt.appendChild($),u.add(E),lt.onpaint=Dt=>{let Xt=Dt.changedElements;for(let Mt of u)Xt.includes(Mt.image)&&(Mt.needsUpdate=!0)},lt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,$);else{let Xt=i.RGBA,Mt=i.RGBA,le=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Xt,Mt,le,$)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(mt.length>0){if(ft&&pt){let lt=Bt(mt[0]);e.texStorage2D(i.TEXTURE_2D,qt,et,lt.width,lt.height)}for(let lt=0,Dt=mt.length;lt<Dt;lt++)j=mt[lt],ft?Pt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,ct,F,j):e.texImage2D(i.TEXTURE_2D,lt,et,ct,F,j);E.generateMipmaps=!1}else if(ft){if(pt){let lt=Bt($);e.texStorage2D(i.TEXTURE_2D,qt,et,lt.width,lt.height)}Pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,F,$)}else e.texImage2D(i.TEXTURE_2D,0,et,ct,F,$);S(E)&&E.mipmapsAutoUpdate===!0&&M(ot),ut.__version=at.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function on(N,E,K){if(E.image.length!==6)return;let ot=ie(N,E),it=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+K);let at=n.get(it);if(it.version!==at.__version||ot===!0){e.activeTexture(i.TEXTURE0+K);let ut=Yt.getPrimaries(Yt.workingColorSpace),Q=E.colorSpace===Bi?null:Yt.getPrimaries(E.colorSpace),$=E.colorSpace===Bi||ut===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ct=E.isCompressedTexture||E.image[0].isCompressedTexture,F=E.image[0]&&E.image[0].isDataTexture,et=[];for(let Mt=0;Mt<6;Mt++)!ct&&!F?et[Mt]=y(E.image[Mt],!0,s.maxCubemapSize):et[Mt]=F?E.image[Mt].image:E.image[Mt],et[Mt]=Lt(E,et[Mt]);let j=et[0],mt=r.convert(E.format,E.colorSpace),ft=r.convert(E.type),pt=_(E.internalFormat,mt,ft,E.normalized,E.colorSpace),Pt=E.isVideoTexture!==!0,qt=at.__version===void 0||ot===!0,lt=it.dataReady,Dt=w(E,j);se(i.TEXTURE_CUBE_MAP,E);let Xt;if(E.isDepthTexture){if(pt=x(E.format===Oi,E.type),qt)if(Pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,pt,j.width,j.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,pt,j.width,j.height,0,mt,ft,null)}else if(ct){Pt&&qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,pt,j.width,j.height);for(let Mt=0;Mt<6;Mt++){Xt=et[Mt].mipmaps;for(let le=0;le<Xt.length;le++){let $e=Xt[le];E.format!==Ln?mt!==null?Pt?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,le,0,0,$e.width,$e.height,mt,$e.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,le,pt,$e.width,$e.height,0,$e.data):Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,le,0,0,$e.width,$e.height,mt,ft,$e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,le,pt,$e.width,$e.height,0,mt,ft,$e.data)}}}else{if(Xt=E.mipmaps,Pt&&qt){Xt.length>0&&Dt++;let Mt=Bt(et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,pt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(F){Pt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,et[Mt].width,et[Mt].height,mt,ft,et[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,pt,et[Mt].width,et[Mt].height,0,mt,ft,et[Mt].data);for(let le=0;le<Xt.length;le++){let Yi=Xt[le].image[Mt].image;Pt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,le+1,0,0,Yi.width,Yi.height,mt,ft,Yi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,le+1,pt,Yi.width,Yi.height,0,mt,ft,Yi.data)}}else{Pt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,mt,ft,et[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,pt,mt,ft,et[Mt]);for(let le=0;le<Xt.length;le++){let $e=Xt[le];Pt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,le+1,0,0,mt,ft,$e.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,le+1,pt,mt,ft,$e.image[Mt])}}}S(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),at.__version=it.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function fe(N,E,K,ot,it,at){let ut=r.convert(K.format,K.colorSpace),Q=r.convert(K.type),$=_(K.internalFormat,ut,Q,K.normalized,K.colorSpace),ct=n.get(E),F=n.get(K);if(F.__renderTarget=E,!ct.__hasExternalTextures){let et=Math.max(1,E.width>>at),j=Math.max(1,E.height>>at);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,at,$,et,j,E.depth,0,ut,Q,null):e.texImage2D(it,at,$,et,j,0,ut,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),gt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,it,F.__webglTexture,0,oe(E)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,it,F.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function En(N,E,K){if(i.bindRenderbuffer(i.RENDERBUFFER,N),E.depthBuffer){let ot=E.depthTexture,it=ot&&ot.isDepthTexture?ot.type:null,at=x(E.stencilBuffer,it),ut=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(E),at,E.width,E.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(E),at,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,at,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,N)}else{let ot=E.textures;for(let it=0;it<ot.length;it++){let at=ot[it],ut=r.convert(at.format,at.colorSpace),Q=r.convert(at.type),$=_(at.internalFormat,ut,Q,at.normalized,at.colorSpace);gt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(E),$,E.width,E.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(E),$,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,$,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(N,E,K){let ot=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(E.depthTexture);it.__renderTarget=E;let at=ot?E.depthTexture.image[0]:E.depthTexture.image;(!it.__webglTexture||at.width!==E.width||at.height!==E.height)&&(at.width=E.width,at.height=E.height,E.depthTexture.needsUpdate=!0),ot?dt(E.depthTexture,0):tt(E.depthTexture,0);let ut=it.__webglTexture,Q=oe(E),$=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,ct=E.depthTexture.format===Oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Pi)gt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,$,ut,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ct,$,ut,0);else if(E.depthTexture.format===Oi)gt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,$,ut,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ct,$,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ge(N){let E=n.get(N),K=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){let ot=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ot){let it=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ot.removeEventListener("dispose",it)};ot.addEventListener("dispose",it),E.__depthDisposeCallback=it}E.__boundDepthTexture=ot}if(N.depthTexture&&!E.__autoAllocateDepthBuffer)if(K)for(let ot=0;ot<6;ot++)Te(E.__webglFramebuffer[ot],N,ot);else N.texture.mipmaps.length>0?Te(E.__webglFramebuffer[0],N,0):Te(E.__webglFramebuffer,N,0);else if(K){E.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ot]),E.__webglDepthbuffer[ot]===void 0)E.__webglDepthbuffer[ot]=i.createRenderbuffer(),En(E.__webglDepthbuffer[ot],N,!1);else{let it=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=E.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,at)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),En(E.__webglDepthbuffer,N,!1);else{let it=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function An(N,E,K){let ot=n.get(N);E!==void 0&&fe(ot.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Ge(N)}function xn(N){let E=N.texture,K=n.get(N),ot=n.get(E);N.addEventListener("dispose",P),C(N);let it=N.textures,at=N.isWebGLCubeRenderTarget===!0,ut=it.length>1;if(ut||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=E.version,a.memory.textures++),at){K.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0){K.__webglFramebuffer[Q]=[];for(let $=0;$<E.mipmaps.length;$++)K.__webglFramebuffer[Q][$]=i.createFramebuffer()}else K.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(E.mipmaps.length>0){K.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)K.__webglFramebuffer[Q]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(ut)for(let Q=0,$=it.length;Q<$;Q++){let ct=n.get(it[Q]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&gt(N)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Q=0;Q<it.length;Q++){let $=it[Q];K.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[Q]);let ct=r.convert($.format,$.colorSpace),F=r.convert($.type),et=_($.internalFormat,ct,F,$.normalized,$.colorSpace,N.isXRRenderTarget===!0),j=oe(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,et,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,K.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),En(K.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),se(i.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0)for(let $=0;$<E.mipmaps.length;$++)fe(K.__webglFramebuffer[Q][$],N,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,$);else fe(K.__webglFramebuffer[Q],N,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let Q=0,$=it.length;Q<$;Q++){let ct=it[Q],F=n.get(ct),et=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(et=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,F.__webglTexture),se(et,ct),fe(K.__webglFramebuffer,N,ct,i.COLOR_ATTACHMENT0+Q,et,0),S(ct)&&M(et)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Q=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,ot.__webglTexture),se(Q,E),E.mipmaps.length>0)for(let $=0;$<E.mipmaps.length;$++)fe(K.__webglFramebuffer[$],N,E,i.COLOR_ATTACHMENT0,Q,$);else fe(K.__webglFramebuffer,N,E,i.COLOR_ATTACHMENT0,Q,0);S(E)?M(Q):E.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&Ge(N)}function V(N){let E=N.textures;for(let K=0,ot=E.length;K<ot;K++){let it=E[K];if(S(it)&&it.mipmapsAutoUpdate===!0){let at=b(N),ut=n.get(it).__webglTexture;e.bindTexture(at,ut),M(at),e.unbindTexture()}}}let Rn=[];function Me(N){if(N.samples>0){if(gt(N)===!1){let E=N.textures,K=N.width,ot=N.height,it=i.COLOR_BUFFER_BIT,at=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(N),Q=E.length>1;if(Q)for(let ct=0;ct<E.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ct=0;ct<E.length;ct++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let F=n.get(E[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,K,ot,0,0,K,ot,it,i.NEAREST),l===!0&&(Rn.length=0,Rn.push(i.COLOR_ATTACHMENT0+ct),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Rn.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Rn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let ct=0;ct<E.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let F=n.get(E[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,F,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let E=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function oe(N){return Math.min(s.maxSamples,N.samples)}function gt(N){let E=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ce(N){let E=a.render.frame;h.get(N)!==E&&(h.set(N,E),N.update())}function Lt(N,E){let K=N.colorSpace,ot=N.format,it=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||K!==nn&&K!==Bi&&(Yt.getTransfer(K)===ae?(ot!==Ln||it!==Pn)&&Ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",K)),E}function Bt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=rt,this.resetTextureUnits=O,this.getTextureUnits=W,this.setTextureUnits=nt,this.setTexture2D=tt,this.setTexture2DArray=ht,this.setTexture3D=St,this.setTextureCube=dt,this.rebindTextures=An,this.setupRenderTarget=xn,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=gt,this.dispose=U}function dS(i,t){function e(n,s=Bi){let r,a=Yt.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===Bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mu)return i.BYTE;if(n===Su)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===Ol)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===Ke)return i.HALF_FLOAT;if(n===Tu)return i.ALPHA;if(n===Eu)return i.RGB;if(n===Ln)return i.RGBA;if(n===Pi)return i.DEPTH_COMPONENT;if(n===Oi)return i.DEPTH_STENCIL;if(n===kl)return i.RED;if(n===Hl)return i.RED_INTEGER;if(n===os)return i.RG;if(n===Gl)return i.RG_INTEGER;if(n===Vl)return i.RGBA_INTEGER;if(n===Za||n===Ja||n===$a||n===ja)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wl||n===Xl||n===ql||n===Yl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kl||n===Zl||n===Jl||n===$l||n===jl||n===Qa||n===Ql)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kl||n===Zl)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$l)return r.COMPRESSED_R11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Qa)return r.COMPRESSED_RG11_EAC;if(n===Ql)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ec)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ic)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ac)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pc||n===mc||n===gc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===pc)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xc||n===vc||n===to||n===_c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===to)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var pS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mS=`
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

}`,Ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Oa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new tn({vertexShader:pS,fragmentShader:mS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Vt(new Sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$u=class extends li{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",g=new Ju,m={},y=e.getContextAttributes(),S=null,M=null,b=[],_=[],x=new Ut,w=null,C=null,T=new Oe;T.viewport=new ce;let L=new Oe;L.viewport=new ce;let P=[T,L],D=new Nl,R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let tt=b[q];return tt===void 0&&(tt=new br,b[q]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(q){let tt=b[q];return tt===void 0&&(tt=new br,b[q]=tt),tt.getGripSpace()},this.getHand=function(q){let tt=b[q];return tt===void 0&&(tt=new br,b[q]=tt),tt.getHandSpace()};function B(q){let tt=_.indexOf(q.inputSource);if(tt===-1)return;let ht=b[tt];ht!==void 0&&(ht.update(q.inputSource,q.frame,c||a),ht.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",H);for(let q=0;q<b.length;q++){let tt=_[q];tt!==null&&(_[q]=null,b[q].disconnect(tt))}R=null,U=null,g.reset();for(let q in m)delete m[q];if(t.setRenderTarget(S),f=null,d=null,u=null,s=null,M=null,rt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),C!==null){let q=C.camera;q.fov=C.fov,q.zoom=C.zoom,q.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",z),s.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,St=null,dt=null;y.depth&&(dt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=y.stencil?Oi:Pi,St=y.stencil?Hs:Hn);let Nt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Nt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new ze(d.textureWidth,d.textureHeight,{format:Ln,type:Pn,depthTexture:new ii(d.textureWidth,d.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ht={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ze(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),rt.setContext(s),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(q){for(let tt=0;tt<q.removed.length;tt++){let ht=q.removed[tt],St=_.indexOf(ht);St>=0&&(_[St]=null,b[St].disconnect(ht))}for(let tt=0;tt<q.added.length;tt++){let ht=q.added[tt],St=_.indexOf(ht);if(St===-1){for(let Nt=0;Nt<b.length;Nt++)if(Nt>=_.length){_.push(ht),St=Nt;break}else if(_[Nt]===null){_[Nt]=ht,St=Nt;break}if(St===-1)break}let dt=b[St];dt&&dt.connect(ht)}}function G(q,tt){tt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(tt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let tt=q.near,ht=q.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(ht=g.depthFar)),D.near=L.near=T.near=tt,D.far=L.far=T.far=ht,(R!==D.near||U!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),R=D.near,U=D.far),D.layers.mask=q.layers.mask|6,T.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let St=q.parent,dt=D.cameras;G(D,St);for(let Nt=0;Nt<dt.length;Nt++)G(dt[Nt],St);D.projectionMatrix.copy(T.projectionMatrix),D.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&q.isPerspectiveCamera&&(C={camera:q,fov:q.fov,zoom:q.zoom}),O(q,D,St)};function O(q,tt,ht){ht===null?q.matrix.copy(tt.matrixWorld):(q.matrix.copy(ht.matrixWorld),q.matrix.invert(),q.matrix.multiply(tt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Cs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(q){return m[q]};let W=null;function nt(q,tt){if(h=tt.getViewerPose(c||a),p=tt,h!==null){let ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let St=!1;ht.length!==D.cameras.length&&(D.cameras.length=0,St=!0);for(let Ft=0;Ft<ht.length;Ft++){let se=ht[Ft],ie=null;if(f!==null)ie=f.getViewport(se);else{let Re=u.getViewSubImage(d,se);ie=Re.viewport,Ft===0&&(t.setRenderTargetTextures(M,Re.colorTexture,Re.depthStencilTexture),t.setRenderTarget(M))}let Gt=P[Ft];Gt===void 0&&(Gt=new Oe,Gt.layers.enable(Ft),Gt.viewport=new ce,P[Ft]=Gt),Gt.matrix.fromArray(se.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(se.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(ie.x,ie.y,ie.width,ie.height),Ft===0&&(D.matrix.copy(Gt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),St===!0&&D.cameras.push(Gt)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Ft=u.getDepthInformation(ht[0]);Ft&&Ft.isValid&&Ft.texture&&g.init(Ft,s.renderState)}if(dt&&dt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Ft=0;Ft<ht.length;Ft++){let se=ht[Ft].camera;if(se){let ie=m[se];ie||(ie=new Oa,m[se]=ie);let Gt=u.getCameraImage(se);ie.sourceTexture=Gt}}}}for(let ht=0;ht<b.length;ht++){let St=_[ht],dt=b[ht];St!==null&&dt!==void 0&&dt.update(St,tt,c||a)}W&&W(q,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),p=null}let rt=new Sm;rt.setAnimationLoop(nt),this.setAnimationLoop=function(q){W=q},this.dispose=function(){}}},gS=new It,Lm=new kt;Lm.set(-1,0,0,0,1,0,0,0,1);function xS(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Bu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,S,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,S):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===sn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===sn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),S=y.envMap,M=y.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(gS.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Lm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=S*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===sn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vS(i,t,e,n){let s={},r={};function a(y,S){let M=S.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,S){let M=s[y.id];M===void 0&&(p(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",g));let b=S.program;n.updateUBOMapping(y,b);let _=t.render.frame;r[y.id]!==_&&(c(y),r[y.id]=_)}function l(y){let S=i.createBuffer(),M=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],M=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let _=0,x=M.length;_<x;_++){let w=M[_];if(Array.isArray(w))for(let C=0,T=w.length;C<T;C++)h(w[C],_,C,b);else h(w,_,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,S,M,b){if(d(y,S,M,b)===!0){let _=y.__offset,x=y.value;if(Array.isArray(x)){let w=0;for(let C=0;C<x.length;C++){let T=x[C],L=v(T,!0);u(T,y.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,y.__data)}}function u(y,S,M){typeof y=="number"||typeof y=="boolean"?S[M]=y:y.isMatrix3?(S[M]=y.elements[0],S[M+1]=y.elements[1],S[M+2]=y.elements[2],S[M+3]=0,S[M+4]=y.elements[3],S[M+5]=y.elements[4],S[M+6]=y.elements[5],S[M+7]=0,S[M+8]=y.elements[6],S[M+9]=y.elements[7],S[M+10]=y.elements[8],S[M+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-M),M):y.toArray(S,M)}function d(y,S,M,b){let _=y.value,x=S+"_"+M;if(Array.isArray(_)){b[x]===void 0&&(b[x]=[]);let w=b[x],C=!1;for(let T=0;T<_.length;T++)f(_[T],w,T)===!0&&(C=!0);return C}return f(_,b,x)}function f(y,S,M){if(S[M]===void 0)return typeof y=="number"||typeof y=="boolean"?S[M]=y:ArrayBuffer.isView(y)?S[M]=y.slice():S[M]=y.clone(),!0;{let b=S[M];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return S[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function p(y){let S=y.uniforms,M=0,b=16;for(let x=0,w=S.length;x<w;x++){let C=Array.isArray(S[x])?S[x]:[S[x]];for(let T=0,L=C.length;T<L;T++){let P=C[T],D=Array.isArray(P.value)?P.value:[P.value],R=Array.isArray(S[x])||Array.isArray(P.value),U=M;for(let z=0,H=D.length;z<H;z++){let G=D[z],O=v(G,R),W=M%b,nt=W%O.boundary,rt=W+nt;M+=nt,rt!==0&&b-rt<O.storage&&(M+=b-rt),z===0&&(U=M),M+=O.storage}let B=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new B((M-U)/Float32Array.BYTES_PER_ELEMENT),P.__offset=U}}let _=M%b;return _>0&&(M+=b-_),y.__size=M,y.__cache={},this}function v(y,S){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Ct("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(y){let S=y.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var _S=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function yS(){return pi===null&&(pi=new is(_S,16,16,os,Ke),pi.name="DFG_LUT",pi.minFilter=be,pi.magFilter=be,pi.wrapS=qn,pi.wrapT=qn,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var Ec=class{constructor(t={}){let{canvas:e=Xp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Pn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=f,g=new Set([Vl,Gl,Hl]),m=new Set([Pn,Hn,Gr,Hs,Bl,zl]),y=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},b=null,_=null,x=[],w=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,L=!1,P=null,D=null,R=null,U=null;this._outputColorSpace=xe;let B=0,z=0,H=null,G=-1,O=null,W=new ce,nt=new ce,rt=null,q=new _t(0),tt=0,ht=e.width,St=e.height,dt=1,Nt=null,ye=null,Ft=new ce(0,0,ht,St),se=new ce(0,0,ht,St),ie=!1,Gt=new ss,Re=new Ml,De=!1,on=!1,fe=new It,En=new X,Te=new ce,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},An=!1;function xn(){return H===null?dt:1}let V=n;function Rn(A,k){return e.getContext(A,k)}let Me,oe,gt,Ce,Lt,Bt,N,E,K,ot,it,at,ut,Q,$,ct,F,et,j,mt,ft,pt,Pt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Dt,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),V===null){let k="webgl2";if(V=Rn(k,A),V===null)throw Rn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(A){throw e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),zt("WebGLRenderer: "+A.message),A}function qt(){Me=new Py(V),Me.init(),ft=new dS(V,Me),oe=new yy(V,Me,t,ft),gt=new uS(V,Me),oe.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),D=V.createFramebuffer(),R=V.createFramebuffer(),U=V.createFramebuffer(),Ce=new Dy(V),Lt=new $M,Bt=new fS(V,Me,gt,Lt,oe,ft,Ce),N=new Iy(T),E=new Fx(V),pt=new vy(V,E),K=new Ly(V,E,Ce,pt),ot=new Fy(V,K,E,pt,Ce),et=new Uy(V,oe,Bt),$=new My(Lt),it=new JM(T,N,Me,oe,pt,$),at=new xS(T,Lt),ut=new QM,Q=new rS(Me),F=new xy(T,N,gt,ot,p,l),ct=new hS(T,ot,oe),Pt=new vS(V,Ce,oe,gt),j=new _y(V,Me,Ce),mt=new Ny(V,Me,Ce),Ce.programs=it.programs,T.capabilities=oe,T.extensions=Me,T.properties=Lt,T.renderLists=ut,T.shadowMap=ct,T.state=gt,T.info=Ce}v!==Pn&&(C=new By(v,e.width,e.height,o,s,r));let lt=new $u(T,V);this.xr=lt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let A=Me.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Me.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(A){A!==void 0&&(dt=A,this.setSize(ht,St,!1))},this.getSize=function(A){return A.set(ht,St)},this.setSize=function(A,k,J=!0){if(lt.isPresenting){Ct("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=A,St=k,e.width=Math.floor(A*dt),e.height=Math.floor(k*dt),J===!0&&(e.style.width=A+"px",e.style.height=k+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(ht*dt,St*dt).floor()},this.setDrawingBufferSize=function(A,k,J){ht=A,St=k,dt=J,e.width=Math.floor(A*J),e.height=Math.floor(k*J),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(v===Pn){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){Ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(W)},this.getViewport=function(A){return A.copy(Ft)},this.setViewport=function(A,k,J,Y){A.isVector4?Ft.set(A.x,A.y,A.z,A.w):Ft.set(A,k,J,Y),gt.viewport(W.copy(Ft).multiplyScalar(xn()).round())},this.getScissor=function(A){return A.copy(se)},this.setScissor=function(A,k,J,Y){A.isVector4?se.set(A.x,A.y,A.z,A.w):se.set(A,k,J,Y),gt.scissor(nt.copy(se).multiplyScalar(xn()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(A){gt.setScissorTest(ie=A)},this.setOpaqueSort=function(A){Nt=A},this.setTransparentSort=function(A){ye=A},this.getClearColor=function(A){return A.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,J=!0){let Y=0;if(A){let Z=!1;if(H!==null){let vt=H.texture.format;Z=g.has(vt)}if(Z){let vt=H.texture.type,Tt=m.has(vt),xt=F.getClearColor(),bt=F.getClearAlpha(),Rt=xt.r,Ht=xt.g,$t=xt.b;Tt?(y[0]=Rt,y[1]=Ht,y[2]=$t,y[3]=bt,V.clearBufferuiv(V.COLOR,0,y)):(S[0]=Rt,S[1]=Ht,S[2]=$t,S[3]=bt,V.clearBufferiv(V.COLOR,0,S))}else Y|=V.COLOR_BUFFER_BIT}k&&(Y|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Y|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&V.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),P=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),F.dispose(),ut.dispose(),Q.dispose(),Bt.dispose(),Lt.dispose(),N.dispose(),ot.dispose(),K.dispose(),pt.dispose(),Pt.dispose(),it.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",dd),lt.removeEventListener("sessionend",pd),_s.stop()};function Dt(A){A.preventDefault(),wa("WebGLRenderer: Context Lost."),L=!0}function Xt(){wa("WebGLRenderer: Context Restored."),L=!1;let A=Ce.autoReset,k=ct.enabled,J=ct.autoUpdate,Y=ct.needsUpdate,Z=ct.type;qt(),Ce.autoReset=A,ct.enabled=k,ct.autoUpdate=J,ct.needsUpdate=Y,ct.type=Z}function Mt(A){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function le(A){let k=A.target;k.removeEventListener("dispose",le),$e(k)}function $e(A){Yi(A),Lt.remove(A)}function Yi(A){let k=Lt.get(A).programs;k!==void 0&&(k.forEach(function(J){it.releaseProgram(J)}),A.isShaderMaterial&&it.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,J,Y,Z,vt){k===null&&(k=Ge);let Tt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,xt=u0(A,k,J,Y,Z);gt.setMaterial(Y,Tt);let bt=J.index,Rt=1;if(Y.wireframe===!0){if(bt=K.getWireframeAttribute(J),bt===void 0)return;Rt=2}let Ht=J.drawRange,$t=J.attributes.position,Et=Ht.start*Rt,jt=(Ht.start+Ht.count)*Rt;vt!==null&&(Et=Math.max(Et,vt.start*Rt),jt=Math.min(jt,(vt.start+vt.count)*Rt)),bt!==null?(Et=Math.max(Et,0),jt=Math.min(jt,bt.count)):$t!=null&&(Et=Math.max(Et,0),jt=Math.min(jt,$t.count));let Ve=jt-Et;if(Ve<0||Ve===1/0)return;pt.setup(Z,Y,xt,J,bt);let Se,me=j;if(bt!==null&&(Se=E.get(bt),me=mt,me.setIndex(Se)),Z.isMesh)Y.wireframe===!0?(gt.setLineWidth(Y.wireframeLinewidth*xn()),me.setMode(V.LINES)):me.setMode(V.TRIANGLES);else if(Z.isLine){let ln=Y.linewidth;ln===void 0&&(ln=1),gt.setLineWidth(ln*xn()),Z.isLineSegments?me.setMode(V.LINES):Z.isLineLoop?me.setMode(V.LINE_LOOP):me.setMode(V.LINE_STRIP)}else Z.isPoints?me.setMode(V.POINTS):Z.isSprite&&me.setMode(V.TRIANGLES);if(Z.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))me.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let ln=Z._multiDrawStarts,At=Z._multiDrawCounts,vn=Z._multiDrawCount,re=bt?E.get(bt).bytesPerElement:1,ys=Lt.get(Y).currentProgram.getUniforms();for(let cn=0;cn<vn;cn++)ys.setValue(V,"_gl_DrawID",cn),me.render(ln[cn]/re,At[cn])}else if(Z.isInstancedMesh)me.renderInstances(Et,Ve,Z.count);else if(J.isInstancedBufferGeometry){let ln=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,At=Math.min(J.instanceCount,ln);me.renderInstances(Et,Ve,At)}else me.render(Et,Ve)};function fd(A,k,J,Y){P!==null&&A.isNodeMaterial&&P.setObject(Y,A),De===!0&&$.setState(A,J,!1),A.transparent===!0&&A.side===_e&&A.forceSinglePass===!1?(A.side=sn,A.needsUpdate=!0,ha(A,k,Y),A.side=fi,A.needsUpdate=!0,ha(A,k,Y),A.side=_e):ha(A,k,Y)}this.compile=function(A,k,J=null){J===null&&(J=A),P!==null&&P.renderStart(A,k,J),_=Q.get(J),_.init(k),w.push(_),J.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(_.pushLight(Z),Z.castShadow&&_.pushShadow(Z))}),A!==J&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(_.pushLight(Z),Z.castShadow&&_.pushShadow(Z))}),_.setupLights(),P!==null&&P.updateLights(_.state.lightsArray),on=this.localClippingEnabled,De=$.init(this.clippingPlanes,on),De===!0&&$.setGlobalState(this.clippingPlanes,k),P!==null&&ct.render(_.state.shadowsArray,J,k);let Y=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let vt=Z.material;if(vt)if(Array.isArray(vt))for(let Tt=0;Tt<vt.length;Tt++){let xt=vt[Tt];fd(xt,J,k,Z),Y.add(xt)}else fd(vt,J,k,Z),Y.add(vt)}),_=w.pop(),P!==null&&P.renderEnd(),Y},this.compileAsync=function(A,k,J=null){let Y=this.compile(A,k,J);return new Promise(Z=>{function vt(){if(Y.forEach(function(Tt){let bt=Lt.get(Tt).currentProgram;(bt===void 0||bt.isReady())&&Y.delete(Tt)}),Y.size===0){Z(A);return}setTimeout(vt,10)}Me.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let yh=null;function c0(A){yh&&yh(A)}function dd(){_s.stop()}function pd(){_s.start()}let _s=new Sm;_s.setAnimationLoop(c0),typeof self<"u"&&_s.setContext(self),this.setAnimationLoop=function(A){yh=A,lt.setAnimationLoop(A),A===null?_s.stop():_s.start()},lt.addEventListener("sessionstart",dd),lt.addEventListener("sessionend",pd),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;P!==null&&P.renderStart(A,k);let J=lt.enabled===!0&&lt.isPresenting===!0,Y=C!==null&&(H===null||J)&&C.begin(T,H);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(k),k=lt.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,k,H),_=Q.get(A,w.length),_.init(k),_.state.textureUnits=Bt.getTextureUnits(),w.push(_),fe.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Re.setFromArrayCamera(k):Gt.setFromProjectionMatrix(fe,Yn,k.reversedDepth),on=this.localClippingEnabled,De=$.init(this.clippingPlanes,on),b=ut.get(A,x.length),b.init(),x.push(b),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Tt=T.xr.getDepthSensingMesh();Tt!==null&&Mh(Tt,k,-1/0,T.sortObjects)}Mh(A,k,0,T.sortObjects),b.finish(),P!==null&&P.updateLights(_.state.lightsArray),T.sortObjects===!0&&b.sort(Nt,ye),An=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,An&&F.addToRenderList(b,A),this.info.autoReset===!0&&this.info.reset(),De===!0&&$.beginShadows();let Z=_.state.shadowsArray;if(ct.render(Z,A,k),De===!0&&$.endShadows(),(Y&&C.hasRenderPass())===!1){let Tt=b.opaque,xt=b.transmissive;if(_.setupLights(),k.isArrayCamera){let bt=k.cameras;if(xt.length>0)for(let Rt=0,Ht=bt.length;Rt<Ht;Rt++){let $t=bt[Rt];gd(Tt,xt,A,$t)}An&&F.render(A);for(let Rt=0,Ht=bt.length;Rt<Ht;Rt++){let $t=bt[Rt];md(b,A,$t,$t.viewport)}}else xt.length>0&&gd(Tt,xt,A,k),An&&F.render(A),md(b,A,k)}H!==null&&z===0&&(Bt.updateMultisampleRenderTarget(H),Bt.updateRenderTargetMipmap(H)),Y&&C.end(T),A.isScene===!0&&A.onAfterRender(T,A,k),pt.resetDefaultState(),G=-1,O=null,w.pop(),w.length>0?(_=w[w.length-1],Bt.setTextureUnits(_.state.textureUnits),De===!0&&$.setGlobalState(T.clippingPlanes,_.state.camera)):_=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,P!==null&&P.renderEnd()};function Mh(A,k,J,Y){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)_.pushLight(A),A.castShadow&&_.pushShadow(A);else if(A.isSprite){let Tt=k.isArrayCamera?Re:Gt;if(!A.frustumCulled||A.intersectsFrustum(Tt)){Y&&Te.setFromMatrixPosition(A.matrixWorld).applyMatrix4(fe);let xt=ot.update(A),bt=A.material;bt.visible&&b.push(A,xt,bt,J,Te.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){let Tt=k.isArrayCamera?Re:Gt;if(!A.frustumCulled||A.intersectsFrustum(Tt)){let xt=ot.update(A),bt=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Te.copy(A.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Te.copy(xt.boundingSphere.center)),Te.applyMatrix4(A.matrixWorld).applyMatrix4(fe)),Array.isArray(bt)){let Rt=xt.groups;for(let Ht=0,$t=Rt.length;Ht<$t;Ht++){let Et=Rt[Ht],jt=bt[Et.materialIndex];jt&&jt.visible&&b.push(A,xt,jt,J,Te.z,Et,k)}}else bt.visible&&b.push(A,xt,bt,J,Te.z,null,k)}}}let vt=A.children;for(let Tt=0,xt=vt.length;Tt<xt;Tt++)Mh(vt[Tt],k,J,Y)}function md(A,k,J,Y){let{opaque:Z,transmissive:vt,transparent:Tt}=A;_.setupLightsView(J),De===!0&&$.setGlobalState(T.clippingPlanes,J),Y&&gt.viewport(W.copy(Y)),Z.length>0&&Do(Z,k,J),vt.length>0&&Do(vt,k,J),Tt.length>0&&Do(Tt,k,J),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function gd(A,k,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[Y.id]===void 0){let Et=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[Y.id]=new ze(1,1,{generateMipmaps:!0,type:Et?Ke:Pn,minFilter:In,samples:Math.max(4,oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yt.workingColorSpace})}let vt=_.state.transmissionRenderTarget[Y.id],Tt=Y.viewport||W;vt.setSize(Tt.z*T.transmissionResolutionScale,Tt.w*T.transmissionResolutionScale);let xt=T.getRenderTarget(),bt=T.getActiveCubeFace(),Rt=T.getActiveMipmapLevel();T.setRenderTarget(vt),T.getClearColor(q),tt=T.getClearAlpha(),tt<1&&T.setClearColor(16777215,.5),T.clear(),An&&F.render(J);let Ht=T.toneMapping;T.toneMapping=Zn;let $t=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),_.setupLightsView(Y),De===!0&&$.setGlobalState(T.clippingPlanes,Y),Do(A,J,Y),Bt.updateMultisampleRenderTarget(vt),Bt.updateRenderTargetMipmap(vt),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let jt=0,Ve=k.length;jt<Ve;jt++){let Se=k[jt],{object:me,geometry:ln,material:At,group:vn}=Se;if(At.side===_e&&me.layers.test(Y.layers)){let re=At.side;At.side=sn,At.needsUpdate=!0,xd(me,J,Y,ln,At,vn),At.side=re,At.needsUpdate=!0,Et=!0}}Et===!0&&(Bt.updateMultisampleRenderTarget(vt),Bt.updateRenderTargetMipmap(vt))}T.setRenderTarget(xt,bt,Rt),T.setClearColor(q,tt),$t!==void 0&&(Y.viewport=$t),T.toneMapping=Ht}function Do(A,k,J){let Y=k.isScene===!0?k.overrideMaterial:null;for(let Z=0,vt=A.length;Z<vt;Z++){let Tt=A[Z],{object:xt,geometry:bt,group:Rt}=Tt,Ht=Tt.material;Ht.allowOverride===!0&&Y!==null&&(Ht=Y),xt.layers.test(J.layers)&&xd(xt,k,J,bt,Ht,Rt)}}function xd(A,k,J,Y,Z,vt){P!==null&&Z.isNodeMaterial&&P.setObject(A,Z),A.onBeforeRender(T,k,J,Y,Z,vt),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(T,k,J,Y,A,vt),Z.transparent===!0&&Z.side===_e&&Z.forceSinglePass===!1?(Z.side=sn,Z.needsUpdate=!0,T.renderBufferDirect(J,k,Y,Z,A,vt),Z.side=fi,Z.needsUpdate=!0,T.renderBufferDirect(J,k,Y,Z,A,vt),Z.side=_e):T.renderBufferDirect(J,k,Y,Z,A,vt),A.onAfterRender(T,k,J,Y,Z,vt)}function vd(A){let k=0;for(let J of A)J.texture!==null&&k++;return k}function ha(A,k,J){k.isScene!==!0&&(k=Ge);let Y=Lt.get(A),Z=_.state.lights,vt=_.state.shadowsArray,Tt=Z.state.version,xt=it.getParameters(A,Z.state,vt,k,J,_.state.lightProbeGridArray),bt=it.getProgramCacheKey(xt),Rt=Y.programs;Y.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,Y.fog=k.fog;let Ht=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Y.envMap=N.get(A.envMap||Y.environment,Ht),Y.envMapRotation=Y.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Rt===void 0&&(A.addEventListener("dispose",le),Rt=new Map,Y.programs=Rt,Y.programVariants=new Map);let $t=Rt.get(bt);if($t!==void 0){if(Y.currentProgram===$t&&Y.lightsStateVersion===Tt)return yd(A,xt),$t}else xt.uniforms=it.getUniforms(A),P!==null&&A.isNodeMaterial&&P.build(A,J,xt),A.onBeforeCompile(xt,T),$t=it.acquireProgram(xt,bt),Rt.set(bt,$t),Y.uniforms=xt.uniforms;let Et=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Et.clippingPlanes=$.uniform),yd(A,xt),Y.needsLights=d0(A),Y.lightsStateVersion=Tt,Y.needsLights&&(Et.ambientLightColor.value=Z.state.ambient,Et.lightProbe.value=Z.state.probe,Et.sunLights.value=Z.state.sun,Et.sunLightShadows.value=Z.state.sunShadow,Et.directionalLights.value=Z.state.directional,Et.directionalLightShadows.value=Z.state.directionalShadow,Et.spotLights.value=Z.state.spot,Et.spotLightShadows.value=Z.state.spotShadow,Et.rectAreaLights.value=Z.state.rectArea,Et.ltc_1.value=Z.state.rectAreaLTC1,Et.ltc_2.value=Z.state.rectAreaLTC2,Et.pointLights.value=Z.state.point,Et.pointLightShadows.value=Z.state.pointShadow,Et.hemisphereLights.value=Z.state.hemi,Et.sunShadowMatrix.value=Z.state.sunShadowMatrix,Et.sunShadowCascade.value=Z.state.sunShadowCascade,Et.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Et.spotLightMatrix.value=Z.state.spotLightMatrix,Et.spotLightMap.value=Z.state.spotLightMap,Et.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=vd(_.state.lightProbeGridArray),Y.currentProgram=$t,Y.uniformsList=null,$t}function h0(A,k,J,Y,Z){let vt=Lt.get(A),Tt=vt.currentProgram.id+","+Y+","+Z,xt=vt.programVariants.get(Tt);return xt===void 0?(xt=ha(A,k,J),vt.programVariants.set(Tt,xt)):(vt.currentProgram=xt,vt.uniformsList=null,vt.outputColorSpace=Y,vt.toneMapping=Z),xt}function _d(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=Wr.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function yd(A,k){let J=Lt.get(A);J.outputColorSpace=k.outputColorSpace,J.batching=k.batching,J.batchingColor=k.batchingColor,J.instancing=k.instancing,J.instancingColor=k.instancingColor,J.instancingMorph=k.instancingMorph,J.skinning=k.skinning,J.morphTargets=k.morphTargets,J.morphNormals=k.morphNormals,J.morphColors=k.morphColors,J.morphTargetsCount=k.morphTargetsCount,J.numClippingPlanes=k.numClippingPlanes,J.numIntersection=k.numClipIntersection,J.vertexAlphas=k.vertexAlphas,J.vertexTangents=k.vertexTangents,J.toneMapping=k.toneMapping}function u0(A,k,J,Y,Z){k.isScene!==!0&&(k=Ge),Bt.resetTextureUnits();let vt=k.fog,Tt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?k.environment:null,xt=H===null?T.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Yt.workingColorSpace,bt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Rt=N.get(Y.envMap||Tt,bt),Ht=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,$t=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Et=!!J.morphAttributes.position,jt=!!J.morphAttributes.normal,Ve=!!J.morphAttributes.color,Se=Zn;Y.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Se=T.toneMapping);let me=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ln=me!==void 0?me.length:0,At=Lt.get(Y),vn=_.state.lights;if(De===!0&&(on===!0||A!==O)){let Ie=A===O&&Y.id===G;$.setState(Y,A,Ie)}let re=!1,ys=!1;Y.version===At.__version?At.needsLights&&At.lightsStateVersion!==vn.state.version||Z.isBatchedMesh&&At.batching===!1||!Z.isBatchedMesh&&At.batching===!0||Z.isBatchedMesh&&At.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&At.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&At.instancing===!1||!Z.isInstancedMesh&&At.instancing===!0||Z.isSkinnedMesh&&At.skinning===!1||!Z.isSkinnedMesh&&At.skinning===!0||Z.isInstancedMesh&&At.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&At.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&At.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&At.instancingMorph===!1&&Z.morphTexture!==null||At.envMap!==Rt||Y.fog===!0&&At.fog!==vt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==$.numPlanes||At.numIntersection!==$.numIntersection)||At.vertexAlphas!==Ht||At.vertexTangents!==$t||At.morphTargets!==Et||At.morphNormals!==jt||At.morphColors!==Ve||At.morphTargetsCount!==ln||At.numLightProbeGrids!==vd(_.state.lightProbeGridArray)?re=!0:(At.outputColorSpace!==xt||At.toneMapping!==Se)&&(ys=!0):(re=!0,At.__version=Y.version);let cn=At.currentProgram;(re===!0||ys===!0)&&(cn=ys===!0?h0(Y,k,Z,xt,Se):ha(Y,k,Z),P&&Y.isNodeMaterial&&P.onUpdateProgram(Y,cn,At));let Uo=!1,Ki=!1,Ms=!1,ee=cn.getUniforms(),en=At.uniforms;if(gt.useProgram(cn.program)&&(Uo=!0,Ki=!0,Ms=!0),Y.id!==G&&(G=Y.id,Ki=!0),Uo||O!==A){gt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ee.setValue(V,"projectionMatrix",A.projectionMatrix),ee.setValue(V,"viewMatrix",A.matrixWorldInverse);let je=ee.map.cameraPosition;je!==void 0&&je.setValue(V,En.setFromMatrixPosition(A.matrixWorld)),oe.logarithmicDepthBuffer&&ee.setValue(V,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ee.setValue(V,"isOrthographic",A.isOrthographicCamera===!0),O!==A&&(O=A,Ki=!0,Ms=!0)}if(At.needsLights&&(vn.state.sunShadowMap.length>0&&ee.setValue(V,"sunShadowMap",vn.state.sunShadowMap,Bt),vn.state.directionalShadowMap.length>0&&ee.setValue(V,"directionalShadowMap",vn.state.directionalShadowMap,Bt),vn.state.spotShadowMap.length>0&&ee.setValue(V,"spotShadowMap",vn.state.spotShadowMap,Bt),vn.state.pointShadowMap.length>0&&ee.setValue(V,"pointShadowMap",vn.state.pointShadowMap,Bt)),Z.isSkinnedMesh){ee.setOptional(V,Z,"bindMatrix"),ee.setOptional(V,Z,"bindMatrixInverse");let Ie=Z.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),ee.setValue(V,"boneTexture",Ie.boneTexture,Bt))}Z.isBatchedMesh&&(ee.setOptional(V,Z,"batchingTexture"),ee.setValue(V,"batchingTexture",Z._matricesTexture,Bt),ee.setOptional(V,Z,"batchingIdTexture"),ee.setValue(V,"batchingIdTexture",Z._indirectTexture,Bt),ee.setOptional(V,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ee.setValue(V,"batchingColorTexture",Z._colorsTexture,Bt));let jn=J.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&et.update(Z,J,cn),(Ki||At.receiveShadow!==Z.receiveShadow)&&(At.receiveShadow=Z.receiveShadow,ee.setValue(V,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&k.environment!==null&&(en.envMapIntensity.value=k.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=yS()),Ki){if(ee.setValue(V,"toneMappingExposure",T.toneMappingExposure),At.needsLights&&f0(en,Ms),vt&&Y.fog===!0&&at.refreshFogUniforms(en,vt),at.refreshMaterialUniforms(en,Y,dt,St,_.state.transmissionRenderTarget[A.id]),At.needsLights&&At.numLightProbeGrids>0){let Ie=M,je=0;for(let bi of _.state.lightProbeGridArray)bi.texture!==null&&(Ie.textures[je]=bi.texture,Ie.min[je]=bi.boundingBox.min,Ie.max[je]=bi.boundingBox.max,Ie.resolution[je]=bi.resolution,je++);for(let bi in Ie)Ie[bi].length=je;en.probesSH.value=Ie.textures,en.probesMin.value=Ie.min,en.probesMax.value=Ie.max,en.probesResolution.value=Ie.resolution}Wr.upload(V,_d(At),en,Bt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Wr.upload(V,_d(At),en,Bt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ee.setValue(V,"center",Z.center),ee.setValue(V,"modelViewMatrix",Z.modelViewMatrix),ee.setValue(V,"normalMatrix",Z.normalMatrix),ee.setValue(V,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let Ie=Y.uniformsGroups;for(let je=0,bi=Ie.length;je<bi;je++){let Sd=Ie[je];Pt.update(Sd,cn),Pt.bind(Sd,cn)}}return cn}function f0(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function d0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(A,k,J){let Y=Lt.get(A);Y.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Lt.get(A.texture).__webglTexture=k,Lt.get(A.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){let J=Lt.get(A);J.__webglFramebuffer=k,J.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,J=0){H=A,B=k,z=J;let Y=null,Z=!1,vt=!1;if(A){let xt=Lt.get(A);if(xt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(V.FRAMEBUFFER,xt.__webglFramebuffer),W.copy(A.viewport),nt.copy(A.scissor),rt=A.scissorTest,gt.viewport(W),gt.scissor(nt),gt.setScissorTest(rt),G=-1;return}else if(xt.__webglFramebuffer===void 0)Bt.setupRenderTarget(A);else if(xt.__hasExternalTextures)Bt.rebindTextures(A,Lt.get(A.texture).__webglTexture,Lt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ht=A.depthTexture;if(xt.__boundDepthTexture!==Ht){if(Ht!==null&&Lt.has(Ht)&&(A.width!==Ht.image.width||A.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(A)}}let bt=A.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(vt=!0);let Rt=Lt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Rt[k])?Y=Rt[k][J]:Y=Rt[k],Z=!0):A.samples>0&&Bt.useMultisampledRTT(A)===!1?Y=Lt.get(A).__webglMultisampledFramebuffer:Array.isArray(Rt)?Y=Rt[J]:Y=Rt,W.copy(A.viewport),nt.copy(A.scissor),rt=A.scissorTest}else W.copy(Ft).multiplyScalar(dt).floor(),nt.copy(se).multiplyScalar(dt).floor(),rt=ie;if(J!==0&&(Y=D),gt.bindFramebuffer(V.FRAMEBUFFER,Y)&&gt.drawBuffers(A,Y),gt.viewport(W),gt.scissor(nt),gt.setScissorTest(rt),Z){let xt=Lt.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+k,xt.__webglTexture,J)}else if(vt){let xt=k;for(let bt=0;bt<A.textures.length;bt++){let Rt=Lt.get(A.textures[bt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+bt,Rt.__webglTexture,J,xt)}}else if(A!==null&&J!==0){let xt=Lt.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,xt.__webglTexture,J)}G=-1};function Md(A){let k=Lt.get(A);return(k.__readFormat!==A.format||k.__readType!==A.type)&&(k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=oe.textureFormatReadable(A.format),k.__typeReadable=oe.textureTypeReadable(A.type)),k}this.readRenderTargetPixels=function(A,k,J,Y,Z,vt,Tt,xt=0){if(!(A&&A.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Lt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Tt!==void 0&&(bt=bt[Tt],Array.isArray(bt)&&(bt=bt[0])),bt){gt.bindFramebuffer(V.FRAMEBUFFER,bt);try{let Rt=A.textures[xt],Ht=Rt.format,$t=Rt.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+xt);let Et=Md(Rt);if(Et.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Et.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-Y&&J>=0&&J<=A.height-Z&&V.readPixels(k,J,Y,Z,ft.convert(Ht),ft.convert($t),vt)}finally{let Rt=H!==null?Lt.get(H).__webglFramebuffer:null;gt.bindFramebuffer(V.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(A,k,J,Y,Z,vt,Tt,xt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Lt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Tt!==void 0&&(bt=bt[Tt],Array.isArray(bt)&&(bt=bt[0])),bt)if(k>=0&&k<=A.width-Y&&J>=0&&J<=A.height-Z){gt.bindFramebuffer(V.FRAMEBUFFER,bt);let Rt=A.textures[xt],Ht=Rt.format,$t=Rt.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+xt);let Et=Md(Rt);if(Et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,jt),V.bufferData(V.PIXEL_PACK_BUFFER,vt.byteLength,V.STREAM_READ),V.readPixels(k,J,Y,Z,ft.convert(Ht),ft.convert($t),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let Ve=H!==null?Lt.get(H).__webglFramebuffer:null;gt.bindFramebuffer(V.FRAMEBUFFER,Ve);let Se=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Yp(V,Se,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,jt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,vt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(jt),V.deleteSync(Se),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,J=0){let Y=Math.pow(2,-J),Z=Math.floor(A.image.width*Y),vt=Math.floor(A.image.height*Y),Tt=k!==null?k.x:0,xt=k!==null?k.y:0;Bt.setTexture2D(A,0),V.copyTexSubImage2D(V.TEXTURE_2D,J,0,0,Tt,xt,Z,vt),gt.unbindTexture()},this.copyTextureToTexture=function(A,k,J=null,Y=null,Z=0,vt=0){let Tt,xt,bt,Rt,Ht,$t,Et,jt,Ve,Se=A.isCompressedTexture?A.mipmaps[vt]:A.image;if(J!==null)Tt=J.max.x-J.min.x,xt=J.max.y-J.min.y,bt=J.isBox3?J.max.z-J.min.z:1,Rt=J.min.x,Ht=J.min.y,$t=J.isBox3?J.min.z:0;else{let ee=Math.pow(2,-Z);Tt=Math.floor(Se.width*ee),xt=Math.floor(Se.height*ee),A.isDataArrayTexture?bt=Se.depth:A.isData3DTexture?bt=Math.floor(Se.depth*ee):bt=1,Rt=0,Ht=0,$t=0}Y!==null?(Et=Y.x,jt=Y.y,Ve=Y.z):(Et=0,jt=0,Ve=0);let me=ft.convert(k.format),ln=ft.convert(k.type),At;k.isData3DTexture?(Bt.setTexture3D(k,0),At=V.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Bt.setTexture2DArray(k,0),At=V.TEXTURE_2D_ARRAY):(Bt.setTexture2D(k,0),At=V.TEXTURE_2D),gt.activeTexture(V.TEXTURE0),gt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,k.flipY),gt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),gt.pixelStorei(V.UNPACK_ALIGNMENT,k.unpackAlignment);let vn=gt.getParameter(V.UNPACK_ROW_LENGTH),re=gt.getParameter(V.UNPACK_IMAGE_HEIGHT),ys=gt.getParameter(V.UNPACK_SKIP_PIXELS),cn=gt.getParameter(V.UNPACK_SKIP_ROWS),Uo=gt.getParameter(V.UNPACK_SKIP_IMAGES);gt.pixelStorei(V.UNPACK_ROW_LENGTH,Se.width),gt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Se.height),gt.pixelStorei(V.UNPACK_SKIP_PIXELS,Rt),gt.pixelStorei(V.UNPACK_SKIP_ROWS,Ht),gt.pixelStorei(V.UNPACK_SKIP_IMAGES,$t);let Ki=A.isDataArrayTexture||A.isData3DTexture,Ms=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){let ee=Lt.get(A),en=Lt.get(k),jn=Lt.get(ee.__renderTarget),Ie=Lt.get(en.__renderTarget);gt.bindFramebuffer(V.READ_FRAMEBUFFER,jn.__webglFramebuffer),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let je=0;je<bt;je++)Ki&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Lt.get(A).__webglTexture,Z,$t+je),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Lt.get(k).__webglTexture,vt,Ve+je)),V.blitFramebuffer(Rt,Ht,Rt+Tt,Ht+xt,Et,jt,Et+Tt,jt+xt,V.DEPTH_BUFFER_BIT,V.NEAREST);gt.bindFramebuffer(V.READ_FRAMEBUFFER,null),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||Lt.has(A)){let ee=Lt.get(A),en=Lt.get(k);gt.bindFramebuffer(V.READ_FRAMEBUFFER,R),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,U);for(let jn=0;jn<bt;jn++)Ki?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ee.__webglTexture,Z,$t+jn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ee.__webglTexture,Z),Ms?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,en.__webglTexture,vt,Ve+jn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,en.__webglTexture,vt),Z!==0?V.blitFramebuffer(Rt,Ht,Rt+Tt,Ht+xt,Et,jt,Et+Tt,jt+xt,V.COLOR_BUFFER_BIT,V.NEAREST):Ms?V.copyTexSubImage3D(At,vt,Et,jt,Ve+jn,Rt,Ht,Tt,xt):V.copyTexSubImage2D(At,vt,Et,jt,Rt,Ht,Tt,xt);gt.bindFramebuffer(V.READ_FRAMEBUFFER,null),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ms?A.isDataTexture||A.isData3DTexture?V.texSubImage3D(At,vt,Et,jt,Ve,Tt,xt,bt,me,ln,Se.data):k.isCompressedArrayTexture?V.compressedTexSubImage3D(At,vt,Et,jt,Ve,Tt,xt,bt,me,Se.data):V.texSubImage3D(At,vt,Et,jt,Ve,Tt,xt,bt,me,ln,Se):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,vt,Et,jt,Tt,xt,me,ln,Se.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,vt,Et,jt,Se.width,Se.height,me,Se.data):V.texSubImage2D(V.TEXTURE_2D,vt,Et,jt,Tt,xt,me,ln,Se);gt.pixelStorei(V.UNPACK_ROW_LENGTH,vn),gt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,re),gt.pixelStorei(V.UNPACK_SKIP_PIXELS,ys),gt.pixelStorei(V.UNPACK_SKIP_ROWS,cn),gt.pixelStorei(V.UNPACK_SKIP_IMAGES,Uo),vt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&V.generateMipmap(At),gt.unbindTexture()},this.initRenderTarget=function(A){Lt.get(A).__webglFramebuffer===void 0&&Bt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Bt.setTextureCube(A,0):A.isData3DTexture?Bt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Bt.setTexture2DArray(A,0):Bt.setTexture2D(A,0),gt.unbindTexture()},this.resetState=function(){B=0,z=0,H=null,gt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}};var Yr=["clockwise","anticlockwise"],MS=i=>{let t=i.n,e=s=>s.map((r,a)=>s[(t-a)%t]),n=s=>e(s).map(r=>-r);return{...i,x:e(i.x),z:e(i.z),y:e(i.y),hw:e(i.hw),k:n(i.k),c:n(i.c),wl:e(i.wr),wr:e(i.wl),yl:e(i.yr),yr:e(i.yl),kl:e(i.kr),kr:e(i.kl),sl:i.sr.map(e),sr:i.sl.map(e),sec:e(i.sec),line:i.lineA||n(i.line),lineA:void 0}},Cc=class i{constructor(t,e){this.d=t,this.n=t.n,this.ds=t.ds,this.length=t.length;for(let o of["x","z","y","k","hw","wl","wr","yl","yr","c","line"])this[o]=Float32Array.from(t[o]);let n=this.n,s=this.tx=new Float32Array(n),r=this.tz=new Float32Array(n),a=this.g=new Float32Array(n);for(let o=0;o<n;o++){let l=(o+n-1)%n,c=(o+1)%n,h=this.x[c]-this.x[l],u=this.z[c]-this.z[l],d=Math.hypot(h,u);s[o]=h/d,r[o]=u/d,a[o]=(this.y[c]-this.y[l])/d}if(this.t=t.terrain,e instanceof Float32Array)this.hgt=e;else{this.hgt=new Float32Array(e.length);for(let o=0;o<e.length;o++)this.hgt[o]=e[o]/100-60}this.out={i:0,f:0,s:0,u:0},this.sf={y:0,type:0,edge:0,slope:0}}reversed(){return new i(MS(this.d),this.hgt)}wrap(t){return(t%this.n+this.n)%this.n}at(t,e){let n=e/this.ds,s=Math.floor(n),r=n-s,a=t[this.wrap(s)];return a+(t[this.wrap(s+1)]-a)*r}pos(t,e,n={}){let s=t/this.ds,r=Math.floor(s),a=s-r,o=this.wrap(r),l=this.wrap(r+1),c=this.tx[o]+(this.tx[l]-this.tx[o])*a,h=this.tz[o]+(this.tz[l]-this.tz[o])*a,u=Math.hypot(c,h);return c/=u,h/=u,n.x=this.x[o]+(this.x[l]-this.x[o])*a+h*e,n.z=this.z[o]+(this.z[l]-this.z[o])*a-c*e,n.tx=c,n.tz=h,n.y=this.surface(t,e).y,n}locate(t,e,n=-1,s=this.out){let r=this.n,a=1e18,o=0,l=n<0?0:n-14,c=n<0?r:n+15;for(let _=l;_<c;_++){let x=this.wrap(_),w=this.x[x]-t,C=this.z[x]-e,T=w*w+C*C;T<a&&(a=T,o=x)}let h=(t-this.x[o])*this.tx[o]+(e-this.z[o])*this.tz[o],u=o;h<0&&(u=this.wrap(o-1));let d=this.wrap(u+1),f=this.x[d]-this.x[u],p=this.z[d]-this.z[u],v=f*f+p*p,g=Math.max(0,Math.min(1,((t-this.x[u])*f+(e-this.z[u])*p)/v)),m=this.x[u]+f*g,y=this.z[u]+p*g,S=this.tx[u]+(this.tx[d]-this.tx[u])*g,M=this.tz[u]+(this.tz[d]-this.tz[u])*g,b=Math.hypot(S,M);return s.i=u,s.f=g,s.s=(u+g)*this.ds,s.u=((t-m)*M-(e-y)*S)/b,s}surface(t,e,n=this.sf){let s=t/this.ds,r=Math.floor(s),a=s-r,o=this.wrap(r),l=this.wrap(r+1),c=b=>b[o]+(b[l]-b[o])*a,h=c(this.hw),u=c(this.y),d=c(this.c),f=Math.abs(e),p=e>0;if(n.edge=f-h,f<=h)return n.y=u+d*e,n.type=0,n.slope=d,n;let v=c(p?this.wl:this.wr),g=c(p?this.yl:this.yr),m=u+d*(p?h:-h),y=Math.min(1.2,(f-h)/Math.max(.3,v-h));n.y=m+(g-m)*y,n.slope=(g-m)/Math.max(.3,v-h)*(p?1:-1);let S=p?this.d.kl:this.d.kr,M=p?this.d.sl:this.d.sr;return n.edge<1&&(S[o]||S[l])?(n.type=1,n):(n.type=M[0][o]>0&&f>=M[0][o]-.5&&f<=M[1][o]+1?3:2,n)}ground(t,e){let n=this.t,s=Math.max(0,Math.min(n.nx-1.001,(t-n.x0)/n.cell)),r=Math.max(0,Math.min(n.nz-1.001,(e-n.z0)/n.cell)),a=s|0,o=r|0,l=s-a,c=r-o,h=this.hgt,u=o*n.nx+a;return(h[u]*(1-l)+h[u+1]*l)*(1-c)+(h[u+n.nx]*(1-l)+h[u+n.nx+1]*l)*c}section(t){return this.d.names[this.d.sec[this.wrap(Math.floor(t/this.ds))]]}};var gn={mass:1390,iz:2150,a:1.33,b:1.49,h:.44,mu:1.56,muR:1.72,Bf:13.5,Br:16.5,C:1.42,cla:3.3,cda:1.24,power:462e3,redline:7600,idle:1100,brake:27e3,bias:.66,rate:1,lockK:1,tail:.16,help:1,gears:[23.5,34,45.5,58,71.5,85.5]},ri=Object.freeze({...gn,gears:Object.freeze([...gn.gears])}),gi=9.81,mn=(i,t,e)=>i<t?t:i>e?e:i,ju=1/240,SS=[1,.97,.6,.5],bS=[0,.1,1.5,6.5],xi=class{constructor(t,e=gn){this.S=e,this.t=t,this.loc={i:0,f:0,s:0,u:0},this.sf={y:0,type:0,edge:0,slope:0},this.P={},this.lp={i:0,f:0,s:0,u:0},this.input={steer:0,throttle:0,brake:0,hand:0},this.auto=!0,this.wheels=[0,1,2,3].map(()=>({y:0,type:0,slip:0})),this.place(0,0)}place(t,e=0){let n=this.t,s=n.length;t=(t%s+s)%s;let r=n.pos(t,e,this.P);this.x=r.x,this.z=r.z,this.y=r.y,this.yaw=Math.atan2(r.tx,r.tz),this.vx=this.vy=this.r=this.vh=0,this.steer=0,this.sIn=0,this.ax=this.ay=0,this.gear=1,this.rpm=this.S.idle,this.cut=0,this.pitch=Math.atan(n.at(n.g,t)),this.roll=0,this.pv=this.rv=0,this.load=1,this.hit=0,this.air=0,this.acc=0,this.slipF=this.slipR=0,this.spin=0,this.lock=0,this.wheelA=0,this.shiftT=0,this.rev=!1,this.scrape=0,this.lean=this.dive=0,this.yg0=void 0,this.vgs=0,n.locate(this.x,this.z,-1,this.loc)}get speed(){return Math.hypot(this.vx,this.vy)}get kmh(){return this.vx*3.6}step(t){this.tAcc=(this.tAcc||0)+Math.min(t,.1);let e=0;for(;this.tAcc>=ju&&e<30;)this.sub(ju),this.tAcc-=ju,e++}sub(t){let e=this.S,n=this.t,s=this.input,r=e.mass,a=e.a+e.b,{vx:o,vy:l,r:c}=this,h=Math.hypot(o,l),u=Math.sin(this.yaw),d=Math.cos(this.yaw),f=0,p=0,v=0,g=0,m=0,y=0,S=0;for(let at=0;at<4;at++){let ut=at<2?e.a:-e.b,Q=at&1?-.82:.82,$=this.wheels[at],ct=n.locate(this.x+u*ut+d*Q,this.z+d*ut-u*Q,this.loc.i,this.lp),F=n.surface(ct.s,ct.u,this.sf);$.y=F.y+(F.type===1?.045*Math.min(1,F.edge*4)*(1-.5*((ct.s*1.6|0)&1)):F.type>1?.025*Math.sin(ct.s*2.1+at)+.018*Math.sin(ct.s*5.3+at*2):0),$.type=F.type,$.s=ct.s,$.u=ct.u;let et=SS[F.type];v+=bS[F.type]*.25,at<2?(f+=et*.5,g+=$.y*.5):(p+=et*.5,m+=$.y*.5),at&1?S+=$.y*.5:y+=$.y*.5}let M=(g*e.b+m*e.a)/a,b=(M-(this.yg0??M))/t;this.yg0=M,this.vgs=(this.vgs??0)+(mn(b,-20,20)-(this.vgs??0))*.2;let _=.5*1.2*e.cla*h*h,x=mn(260*(M-this.y)+24*(this.vgs-this.vh),-gi-_/r,32);this.vh+=x*t,this.y+=this.vh*t,this.y<M-.09&&(this.y=M-.09,this.vh=Math.max(this.vh,this.vgs)),this.load+=(mn((gi+x)/gi,-_/r/gi,2.2)-this.load)*Math.min(1,t*22),this.air=this.y-M>.06?this.air+t:0;let w=Math.atan2(g-m,a),C=Math.atan2(y-S,1.64);this.pv+=((w-this.pitch)*420-this.pv*34)*t,this.pitch+=this.pv*t,this.rv+=((C-this.roll)*420-this.rv*34)*t,this.roll+=this.rv*t;let T=e.mu*(gi*r+.5*1.2*e.cla*h*h)/r,L=mn(a*T/Math.max(h*h,20)+.125,.05,.56),P=mn(s.steer,-1,1)*L*e.lockK,D=h>6?Math.atan2(l,Math.abs(o)):0,R=Math.abs(D)>.05?(D-Math.sign(D)*.05)*.75*e.help:0,U=P*R<0&&Math.abs(P)>.01?Math.sign(P)*Math.max(Math.abs(P)*.25,Math.abs(P)-Math.abs(R)):P+R;this.steer+=mn(U-this.steer,-t*3.4*e.rate,t*3.4*e.rate),this.steer=mn(this.steer,-.6,.6);let B=Math.max(0,r*gi*this.load+_),z=mn(this.ax,-18,14)*r*e.h/a,H=Math.max(80,B*e.b/a*.985-z),G=Math.max(80,B*e.a/a*1.015+z),O=e.gears[this.gear-1],W=Math.abs(o);this.cut=Math.max(0,this.cut-t),this.shiftT=Math.max(0,this.shiftT-t);let nt=W/O*e.redline,rt=s.throttle*3600*mn(1-W/13,0,1);nt=Math.max(e.idle+rt,nt),this.rpm+=(nt-this.rpm)*Math.min(1,t*26),this.auto&&!this.rev&&(this.shiftT<=0&&this.gear<6&&W>O*.975?this.shift(1):this.shiftT<=0&&this.gear>1&&W<e.gears[this.gear-2]*(s.brake>.1?.84:s.throttle>.8?.8:.66)&&this.shift(-1));let q=mn(this.rpm/e.redline,.12,1.03),tt=Math.max(0,q*(1.9-.9*q*q)*(q>1?.2:1)),ht=0;this.rev?ht=-s.brake*5200*(o>-9?1:0):this.cut<=0&&(ht=s.throttle*e.power*Math.min(1,tt)/Math.max(W,13.5)),s.throttle<.05&&!this.rev&&(ht-=Math.sign(o)*Math.min(W*300,1500+500*(7-this.gear)*q)),!this.rev&&s.brake>.5&&Math.abs(o)<.6&&s.throttle<.1?(this.stopT=(this.stopT||0)+t,this.stopT>.35&&(this.rev=!0)):this.rev||(this.stopT=0),this.rev&&(s.throttle>.1||o>1.5)&&(this.rev=!1,this.gear=1,this.stopT=0);let St=Math.max(Math.abs(o),4),dt=o<-.5?-1:1,Nt=this.steer*dt-Math.atan2(l+c*e.a,St),ye=-Math.atan2(l-c*e.b,St),Ft=e.mu*f*(1-12e-6*Math.max(0,H-7e3)),se=e.muR*p*(1-12e-6*Math.max(0,G-7e3)),ie=Ft*H,Gt=se*G,Re=this.rev?s.throttle>.1?.5:0:s.brake,De=Re*e.brake*e.bias*(1+_/(r*gi)*.8),on=Re*e.brake*(1-e.bias)*(1+_/(r*gi)*.8),fe=Math.abs(o)<.15?0:Math.sign(o),En=this.rev?0:Math.abs(mn(s.steer,-1,1)),Te=-fe*Math.min(De,ie*(.96-.34*En)),Ge=ht-fe*Math.min(on,Gt*.9);this.lock=Re>.9&&De>ie*.96?1:0;let An=Math.max(Math.abs(mn(s.steer,-1,1)),Math.min(1,Math.abs(c)*h/T)),xn=Gt*(s.hand?.99:.93-.38*An*e.help);this.spin=Math.max(0,Math.abs(Ge)/Math.max(1,Gt)-.93),Ge=mn(Ge,-xn,xn),s.hand&&fe&&(Ge=-fe*Gt*.75);let V=(at,ut)=>Math.sin(e.C*Math.atan(at*ut)),Rn=Math.sqrt(Math.max(.08,1-(Te/ie)**2)),Me=Math.sqrt(Math.max(.06,1-(Ge/Gt)**2))*(s.hand?.55:1)*(1-e.tail*Re*En),oe=ie*Rn*V(e.Bf,Nt),gt=Gt*Me*V(e.Br,ye);this.slipF=Math.abs(Nt)*e.Bf/1.9,this.slipR=Math.abs(ye)*e.Br/1.9+this.spin*1.5;let Ce=Math.cos(this.steer),Lt=Math.sin(this.steer),Bt=-gi*Math.sin(this.pitch),N=-gi*Math.sin(this.roll),E=.5*1.2*e.cda*o*Math.abs(o)+Math.sign(o)*(h>.3?190+v*r*Math.min(1,h/5):0),K=this.scrape,ot=(Ge+Te*Ce-oe*Lt-E)/r+Bt,it=(oe*Ce+gt+Te*Lt)/r+N;if(h<.4&&s.throttle<.02&&!this.rev&&(ot=-o*8,it=-l*8),this.ax+=((Ge+Te-E)/r-this.ax)*Math.min(1,t*12),this.ay+=((oe+gt)/r-this.ay)*Math.min(1,t*12),o+=(ot+l*c)*t,l+=(it-o*c)*t,c+=((e.a*(oe*Ce+Te*Lt)-e.b*gt)/e.iz-c*(.5+(h<3?4:0)))*t,h<3&&(l*=1-5*t),h>7&&o>0&&!s.hand){let at=Math.abs(D)-(.075+.04*Re*En),ut=T*Math.min(1,p+.1)/h*1.12;if(at>0){let Q=c;c+=Math.sign(D)*Math.min(at,.5)*34*e.help*t,s.steer*c<0&&s.steer*Q>=0&&(c=0)}Math.abs(c)>ut&&(c+=(Math.sign(c)*ut-c)*Math.min(1,t*9))}this.yaw+=c*t,this.x+=(u*o+d*l)*t,this.z+=(d*o-u*l)*t,this.vx=o,this.vy=l,this.r=c,this.wheelA+=o*t/.335,this.dive+=(this.ax*-.0022-this.dive)*Math.min(1,t*9),this.lean+=(this.ay*.0026-this.lean)*Math.min(1,t*9),this.walls(t),n.locate(this.x,this.z,this.loc.i,this.loc)}shift(t){let e=mn(this.gear+t,1,6);e!==this.gear&&(t<0&&Math.abs(this.vx)>this.S.gears[e-1]*1.03||(this.gear=e,this.cut=t>0?.055:.02,this.shiftT=t>0?.22:.12,this.shifted=t))}walls(t){let e=this.t;this.scrape=Math.max(0,this.scrape-t*5);for(let n=0;n<4;n++){let s=n<2?2.38:-2.38,r=n&1?-.93:.93,a=Math.sin(this.yaw),o=Math.cos(this.yaw),l=a*s+o*r,c=o*s-a*r,h=e.locate(this.x+l,this.z+c,this.loc.i,this.lp),u=h.u>0,d=(u?e.at(e.wl,h.s):e.at(e.wr,h.s))-.08,f=Math.abs(h.u)-d;if(f<=0)continue;let p=h.i,v=u?e.wl:e.wr,g=(v[e.wrap(p+2)]-v[e.wrap(p-2)])/(4*e.ds)*(u?1:-1),m=e.tx[p],y=e.tz[p],S=-y,M=m;u||(S=y,M=-m);let b=m+y*g,_=y-m*g,x=Math.hypot(b,_);b/=x,_/=x;let w=_,C=-b;w*S+C*M<0&&(w=-w,C=-C),this.x+=w*f,this.z+=C*f;let T=a*this.vx+o*this.vy,L=o*this.vx-a*this.vy,P=T+this.r*c,D=L-this.r*l,R=P*w+D*C;if(R>=0)continue;let U=l*C-c*w,B=-1.18*R/(1+U*U*this.S.mass/this.S.iz),z=T*b+L*_,H=Math.min(Math.abs(z),B*.16)*Math.sign(z);T+=w*B-b*H,L+=C*B-_*H;let G=this.r,O=.12+Math.max(0,-R-6)*.11;this.r-=U*B*this.S.mass/this.S.iz*.8,this.r=mn(this.r,Math.min(G,-O),Math.max(G,O)),this.r=mn(this.r,-2.2,2.2);let W=Math.atan2(Math.sin(Math.atan2(b,_)-this.yaw),Math.cos(Math.atan2(b,_)-this.yaw));-R<9&&Math.abs(W)<.6&&(this.yaw+=W*Math.min(1,t*2.5)),this.vx=a*T+o*L,this.vy=o*T-a*L,this.hit=Math.max(this.hit,-R),this.scrape=1,this.hitSide=u?1:-1}}};var Ws=class{constructor(t,e=.84,n=gn){this.t=t,this.pace=e,this.spec=n,this.v=this.profile(t.line),this.x=new Float32Array(t.n),this.z=new Float32Array(t.n);for(let s=0;s<t.n;s++)this.x[s]=t.x[s]+t.tz[s]*t.line[s],this.z[s]=t.z[s]-t.tx[s]*t.line[s]}profile(t){let e=this.t,n=e.n,s=this.spec,r=this.pace,a=new Float32Array(n),o=new Float32Array(n),l=new Float32Array(n),c=new Float32Array(n);for(let h=0;h<n;h++)a[h]=e.x[h]+e.tz[h]*t[h],o[h]=e.z[h]-e.tx[h]*t[h];for(let h=0;h<n;h++){let u=0;for(let d=-3;d<=3;d++)u+=(e.g[(h+d+1+n)%n]-e.g[(h+d-1+n)%n])/(2*e.ds)/7;c[h]=u}for(let h=0;h<n;h++){let u=(h-6+n)%n,d=(h+6)%n,f=a[u],p=o[u],v=a[h],g=o[h],m=a[d],y=o[d],S=Math.abs((v-f)*(y-p)-(m-f)*(g-p)),M=2*S/(Math.hypot(v-f,g-p)*Math.hypot(m-v,y-g)*Math.hypot(m-f,y-p)+1e-6),b=c[h];for(let w=-5;w<=5;w++)b=Math.min(b,c[(h+w+n)%n]);let _=s.mu*.95*r,x=M-_*(b*1.15+.5*1.2*s.cla/s.mass);l[h]=x<=1e-5?90:Math.min(90,Math.sqrt(9.81*_/x))}for(let h=0;h<2;h++)for(let u=n-1;u>=0;u--){let d=(u+1)%n,f=l[d],p=(10.2+.0021*f*f+9.81*e.g[u])*r*.92;l[u]=Math.min(l[u],Math.sqrt(f*f+2*p*e.ds))}return l}drive(t){this.steerTo(t,0,this.v[this.t.wrap(Math.floor((t.loc.s+Math.max(3,t.vx)*.1)/this.t.ds))])}steerTo(t,e,n){let s=this.t,r=Math.max(3,t.vx),a=5.5+r*.24,o=s.wrap(Math.floor((t.loc.s+a)/s.ds)),l=e?Math.max(1.1-s.hw[o],Math.min(s.hw[o]-1.1,s.line[o]+e))-s.line[o]:0,c=this.x[o]+s.tz[o]*l-t.x,h=this.z[o]-s.tx[o]*l-t.z,u=Math.sin(t.yaw),d=Math.cos(t.yaw),f=c*d-h*u,p=c*u+h*d,v=f*f+p*p,g=2*f/v,m=t.S,y=m.a+m.b,S=m.mu*(9.81+.5*1.2*m.cla*r*r/m.mass),M=Math.max(.05,Math.min(.56,y*S/Math.max(r*r,20)+.125)),b=g*y+g*r*r*.0012+(g*r-t.r)*.09;t.input.steer=Math.max(-1,Math.min(1,b/M));let _=n-t.vx,x=Math.max(.12,1-Math.pow(Math.abs(t.ay)/(S*Math.min(1,t.load+.1)),3));t.input.throttle=_>0?Math.min(1,.25+_*.5)*Math.min(1,x*1.5):0,t.input.brake=_<-.5?Math.min(1,-_*.35):0,t.input.hand=0}};var rn=new X(.5,0,-.866).multiplyScalar(Math.cos(.8)).setY(Math.sin(.8)).normalize(),Qu=new _t(.5,.575,.7),Kr=Wt;Kr.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFogW;
#endif`;Kr.fog_vertex=`#ifdef USE_FOG
vFogW = ( vec4( mvPosition.xyz, 0. ) * viewMatrix ).xyz;
#endif`;var wS=`vec3(${rn.x.toFixed(4)},${rn.y.toFixed(4)},${rn.z.toFixed(4)})`,tf=`vec3 hazeCol(vec3 d,vec3 c){ float s=max(dot(normalize(vec3(d.x,max(d.y,0.),d.z)),${wS}),0.); return c*mix(vec3(1.),vec3(1.22,1.10,.94),s*s*s); }
float hazeAmt(float d,float up){ float h=clamp(1.-up/900.,.25,1.); return (1.-exp(-d*h/6200.))*.96; }`;Kr.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor; varying vec3 vFogW; uniform float fogNear; uniform float fogFar;
`+tf+`
#endif`;Kr.fog_fragment=`#ifdef USE_FOG
{ float fd=length(vFogW); gl_FragColor.rgb=mix(gl_FragColor.rgb,hazeCol(vFogW/max(fd,.001),fogColor),hazeAmt(fd,vFogW.y)); }
#endif`;Kr.shadowmap_pars_fragment=Kr.shadowmap_pars_fragment.replace(/if \( frustumTest \) \{/,`vec2 eF=abs(shadowCoord.xy*2.-1.); float edgeFade=1.-smoothstep(.80,.98,max(eF.x,eF.y));
 if ( frustumTest ) {`).replace(/return mix\( 1\.0, shadow, shadowIntensity \);/,"return mix( 1.0, shadow, shadowIntensity*edgeFade );");var ef="float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }",lo=`float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ return vn(p)*.5+vn(p*2.03+7.1)*.25+vn(p*4.1+3.3)*.125+vn(p*8.3)*.0625; }`;function zi(i,t,e,n={}){let s=i.onBeforeCompile,r=(i.customProgramCacheKey?.()||"")+`fade${t}_${e}_${JSON.stringify(n)}`;return i.onBeforeCompile=(a,o)=>{s?.call(i,a,o),a.fragmentShader=a.fragmentShader.replace("#include <fog_pars_fragment>",`#include <fog_pars_fragment>
`+(a.fragmentShader.includes("float ign(")?"":ef)).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
{ float fd=length(vFogW); if(ign(gl_FragCoord.xy)${n.invert?">":"<"}smoothstep(${t.toFixed(1)},${e.toFixed(1)},fd)) discard; }`)},i.customProgramCacheKey=()=>r,i}var TS=new Ns,nf={v:8};function Zt(i,t=!0,e=!0){let n=TS.load(i.replace("../","")+"?v=20270102a");return t&&(n.colorSpace=xe),e&&(n.wrapS=n.wrapT=Bn),n.anisotropy=nf.v,n}var Qt=class{constructor(t={}){this.p=[],this.nn=[],this.uv=[],this.ix=[],this.extra=t,this.ex=Object.fromEntries(Object.keys(t).map(e=>[e,[]]))}get count(){return this.p.length/3}strip(t,e,n=!1,s){let r=this.count,a=t[0].length;for(let o=0;o<t.length;o++)for(let l=0;l<a;l++){let c=t[Math.max(0,o-1)][l],h=t[Math.min(t.length-1,o+1)][l],u=t[o][Math.max(0,l-1)],d=t[o][Math.min(a-1,l+1)],f=t[o][l];this.p.push(...f);let p=h[0]-c[0],v=h[1]-c[1],g=h[2]-c[2],m=d[0]-u[0],y=d[1]-u[1],S=d[2]-u[2],M=y*g-S*v,b=S*p-m*g,_=m*v-y*p,x=(Math.hypot(M,b,_)||1)*(n?-1:1);if(this.nn.push(M/x,b/x,_/x),this.uv.push(...e(o,l)),s)for(let w in this.ex)this.ex[w].push(...s[w](o,l));else for(let w in this.ex)this.ex[w].push(...new Array(this.extra[w]).fill(0))}for(let o=0;o<t.length-1;o++)for(let l=0;l<a-1;l++){let c=r+o*a+l,h=c+a;n?this.ix.push(c,h,c+1,c+1,h,h+1):this.ix.push(c,c+1,h,c+1,h+1,h)}}quad(t,e,n,s,r=[0,0,1,0,1,1,0,1]){let a=this.count,o=e[0]-t[0],l=e[1]-t[1],c=e[2]-t[2],h=s[0]-t[0],u=s[1]-t[1],d=s[2]-t[2],f=l*d-c*u,p=c*h-o*d,v=o*u-l*h,g=Math.hypot(f,p,v)||1;for(let m of[t,e,n,s])this.p.push(...m),this.nn.push(f/g,p/g,v/g);this.uv.push(...r);for(let m in this.ex)this.ex[m].push(...new Array(4*this.extra[m]).fill(0));this.ix.push(a,a+1,a+2,a,a+2,a+3)}box(t,e,n,s,r,a,o=0,l){let c=Math.cos(o),h=Math.sin(o),u=(M,b,_)=>[t+M*s/2*c+_*a/2*h,e+b*r,n-M*s/2*h+_*a/2*c],d=u(-1,0,1),f=u(1,0,1),p=u(1,0,-1),v=u(-1,0,-1),g=u(-1,1,1),m=u(1,1,1),y=u(1,1,-1),S=u(-1,1,-1);this.quad(d,f,m,g,l),this.quad(f,p,y,m,l),this.quad(p,v,S,y,l),this.quad(v,d,g,S,l),this.quad(g,m,y,S,l)}build(){let t=new we;t.setAttribute("position",new ne(this.p,3)),t.setAttribute("normal",new ne(this.nn,3)),t.setAttribute("uv",new ne(this.uv,2));for(let e in this.ex)t.setAttribute(e,new ne(this.ex[e],this.extra[e]));return t.setIndex(this.ix),t}};function ls(i){let t=i*7919+13;return()=>(t=(t*16807+11)%2147483647,t/2147483647)}var cs=i=>(i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.a=0.;`)},i);var Zr=(i,t,e)=>i+(t-i)*e,ue=X,sf=32,ES={high:{near:125,grass:72,ribbon:420,fence:420},medium:{near:95,grass:52,ribbon:320,fence:300},low:{near:65,grass:0,ribbon:220,fence:200}},Ic=class{constructor(t,e,n,s,r){this.t=t,this.q=ES[n],this.qn=n,this.scene=new ns,this.scene.fog=new Aa(Qu,1,2),this.bins=e,this.stats={},this.back=r,this.uDir={value:1};let a=this.scene;this.sun=new Us(new _t(1,.93,.82),4.6),this.sun.castShadow=!0;let o=this.sun.shadow;o.mapSize.set(n==="low"?1024:2048,n==="low"?1024:2048);let l=this.shR=n==="low"?60:85;Object.assign(o.camera,{left:-l,right:l,top:l,bottom:-l,near:10,far:520}),o.bias=-4e-4,o.normalBias=.06,o.radius=1.6,a.add(this.sun,this.sun.target),a.add(new Dr(new _t(.62,.74,1),new _t(.42,.37,.24),1.55)),a.environment=s,a.environmentIntensity=.55,this.sky(),this.ribbons(),this.terrain(),this.far(),this.buildings(),this.trackside(),this.trees(),this.q.grass&&this.grass(),this.crowd(),this.letters()}face(t){this.uDir.value=t?-1:1,this.signs.forEach((e,n)=>e.forEach(s=>{s.visible=n===t}))}sky(){let t=new tn({side:sn,depthWrite:!1,uniforms:{t:{value:Zt("sky.jpg",!1)},h:{value:Qu}},vertexShader:"varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position=p.xyww; }",fragmentShader:`varying vec3 d; uniform sampler2D t; uniform vec3 h; ${tf}
      void main(){ vec3 n=normalize(d); float a=atan(n.z,n.x)+${1.6441025991093934.toFixed(5)}; float u=a/6.2831853+.5; float v=acos(clamp(n.y,-1.,1.))/3.14159265; vec2 uv=vec2(u,1.-v*2048./1056.); vec3 c=pow(textureGrad(t,uv,vec2(dFdx(v)),vec2(dFdy(v))).rgb,vec3(2.2)); c=c/max(1.-c,.03); float s=max(dot(n,vec3(${rn.x},${rn.y},${rn.z})),0.);
      c+=vec3(0.)+(c*0.); c=mix(vec3(dot(c,vec3(.21,.72,.07))),c,.84)*vec3(1.,1.02,1.02)+vec3(1.,.9,.72)*(pow(s,900.)*6.+pow(s,60.)*.25); vec3 hz=hazeCol(n,h); c=mix(c,hz,exp(-max(n.y,0.)*13.)); if(n.y<.0) c=hz; gl_FragColor=vec4(c,1.); }`});t.uniforms.t.value.generateMipmaps=!1,t.uniforms.t.value.minFilter=be;let e=this.skyMesh=new Vt(new rs(1,48,32),t);e.frustumCulled=!1,e.renderOrder=10,this.scene.add(e)}roadMat(){let t=new kn({roughness:.86,map:Zt("road.jpg")}),e={tN:Zt("road_n.jpg",!1),tDry:Zt("dry.jpg"),tGreen:Zt("green.jpg"),tSand:Zt("sand.jpg")};return t.envMapIntensity=.7,t.onBeforeCompile=n=>{for(let s in e)n.uniforms[s]={value:e[s]};n.uniforms.uLen={value:this.t.length},n.uniforms.uDir=this.uDir,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aU; attribute vec3 aL; attribute vec2 aR; uniform float uDir; varying vec4 vU; varying vec3 vL; varying vec3 vW; varying vec3 vT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vU=aU; vL=uDir>0.?aL:vec3(aR,aL.z); vW=position;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vU; varying vec3 vL; varying vec3 vW; uniform sampler2D tN,tDry,tGreen,tSand; uniform float uLen,uDir; float gRoad; vec2 gN; ${lo}`).replace("#include <map_fragment>",`
        float u=vU.x, hw=vU.y, S=vL.z, e=abs(u)-hw, big=fbm(vW.xz*.045), mid=fbm(vW.xz*.35), fine=vn(vW.xz*3.1); vec2 ruv=vec2(u,S)/3.1; gRoad=1.-smoothstep(-.02,.05,e+(mid-.45)*.10);
        vec3 far=vec3(.170,.172,.176), r0=texture2D(map,ruv).rgb, r=r0*.62*vec3(.93,.92,.885); r*=.86+.30*big+.10*mid; 
        float lane=exp(-pow(vL.x/1.55,2.)); float str=vn(vec2(u*3.3,S*.02))*.6+vn(vec2(u*9.,S*.05))*.4; r*=1.-lane*(.22+.16*str); r*=1.-vL.y*smoothstep(.45,.75,vn(vec2(u*2.6,S*.012)))*exp(-pow(vL.x/2.2,2.))*.42;
        float seam=abs(u+.15*sin(S*.004)); r*=1.-.35*(1.-smoothstep(.012,.03+fwidth(u),seam))*step(.35,vn(vec2(S*.02,3.)));        // paving joint
        float pt=step(.86,vn(vec2(floor(S/23.),floor((u+20.)/3.6))*17.3)); r*=1.-.13*pt; float ck=vn(vec2(u*1.4+mid*3.,S*.35)); r*=1.-.30*(1.-smoothstep(.0,.018,abs(ck-.5)))*step(.66,big+.10)*.6;        // patches and sealed cracks
        float w=fwidth(u), ln=smoothstep(.10+w,.10,abs(abs(u)-hw+.28)); float wear=.62+.38*smoothstep(.25,.6,vn(vW.xz*2.3)); r=mix(r,vec3(.74,.74,.71),ln*wear*.92);
        float sf=min(S,uLen-S); if(sf<.9){ vec2 c=floor(vec2(u,S+100.)/.45); r=mix(r,mod(c.x+c.y,2.)<.5?vec3(.8):vec3(.03),.93); }
        float gS=uDir>0.?uLen-S:S; if(gS>10.&&gS<150.){ float row=mod(gS-10.,8.), sd=mod(floor((gS-10.)/8.),2.)<.5?1.:-1.; float gu=u*uDir*sd-1.9; if(gu>-1.15&&gu<1.15&&(row<.14||(row<1.5&&abs(gu)>1.02))) r=mix(r,vec3(.78),.85); }
        vec2 g1=vW.xz/3.7,g2=vW.xz/2.9; vec3 dry=texture2D(tDry,g1).rgb, grn=texture2D(tGreen,g2).rgb, snd=texture2D(tSand,vW.xz/2.3).rgb;
        vec3 v=mix(grn*vec3(.66,.66,.55),dry*vec3(.68,.655,.47),smoothstep(.34,.62,big+(mid-.5)*.5)); v*=.72+.55*mid; float dirt=(1.-smoothstep(.05,1.15+mid*1.3,e)); v=mix(v,snd*vec3(.62,.50,.37)*(.8+.4*fine),dirt*.80); float foot=1.-smoothstep(.0,.9,vU.w); v*=1.-.34*foot; 
        v=mix(v,snd*vec3(.92,.80,.60)*(.84+.22*vn(vW.xz*vec2(.9,.9)))*(1.-.10*sin(e*7.+mid*5.)*.5),smoothstep(.3,.7,vU.z+(mid-.5)*.5));
        diffuseColor.rgb*=mix(v,r,gRoad); gN=(texture2D(tN,ruv).xy*2.-1.)*gRoad+(vec2(fine,vn(vW.zx*3.3+9.))-.5)*.5*(1.-gRoad);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(1.,.84-.16*exp(-pow(vL.x/1.5,2.)),gRoad);").replace("#include <normal_fragment_maps>","normal=normalize(normal+(viewMatrix*vec4(gN.x,0.,gN.y,0.)).xyz*.55*(1.-smoothstep(20.,90.,length(vFogW))));")},t}ribbons(){let t=this.t,e=t.n,n=t.d,s=this.road=this.roadMat(),r=this.bins.v,a=f=>{let p=new Float32Array(e);for(let v=0;v<e;v++)p[v]=f[(v+4)%e]-f[v]<-.25?1:0;return p.map((v,g)=>{let m=0;for(let y=-6;y<=6;y++)m+=p[(g+y+e)%e];return m/13})},o=a(r),l=a(this.back.v),c=this.back.t.line,h=(f,p)=>{f=(f+e)%e;let v=t.hw[f],g=[],m=[],y=(_,x,w,C)=>{g.push([t.x[f]+t.tz[f]*_,x,t.z[f]-t.tx[f]*_]),m.push([_,v,w,C])},S=_=>{let x=_>0?t.wl[f]:t.wr[f],w=_>0?t.yl[f]:t.yr[f],C=t.y[f]+t.c[f]*v*_,T=_>0?n.sl:n.sr,L=[];for(let P of[0,.06,.15,.3,.5,.75,1]){let D=v+(x-v)*P;L.push([_*D,Zr(C,w,P),T[0][f]>0&&D>=T[0][f]-1&&D<=T[1][f]+1?1:0,x-D])}return L.push([_*(x+1.6),w+0,0,1.6],[_*(x+2.6),w-3,0,2]),L},M=S(1),b=S(-1);for(let _=M.length-1;_>0;_--)y(...M[_]);for(let _ of[1,.8,.5,.25,0,-.25,-.5,-.8,-1])y(_*v,t.y[f]+t.c[f]*_*v,0,9);for(let _=1;_<b.length;_++)y(...b[_]);return[g,m]};this.chunks=[];let u=new he({map:this.stripes()}),d=this.wallMat();for(let f=0;f*sf<e;f++){let p=f*sf,v=Math.min(e,p+sf),g=new ve,m=[],y=p+v>>1,S=new ue(t.x[y%e],t.y[y%e],t.z[y%e]);for(let M of[1,4]){let b=new ve,_=new Qt({aU:4,aL:3,aR:2}),x=[],w=[],C=[];for(let U=p;;U=Math.min(v,U+M)){let[B,z]=h(U);if(x.push(B),w.push(z),C.push(U),U>=v)break}_.strip(x,(U,B)=>[0,0],!1,{aU:(U,B)=>w[U][B],aL:(U,B)=>{let z=C[U]%e;return[w[U][B][0]-t.line[z],o[z],C[U]*t.ds]},aR:(U,B)=>{let z=(e-C[U]%e)%e;return[w[U][B][0]+c[z],l[z]]}});let T=new Vt(_.build(),s);T.receiveShadow=!0,b.add(T);let L=new Qt,P=1.02;for(let U of[1,-1]){let B=[],z=[],H=[],G=U>0?t.wl:t.wr,O=U>0?t.yl:t.yr;for(let nt of C){let rt=nt%e,q=(ht,St)=>[t.x[rt]+t.tz[rt]*U*ht,O[rt]+St,t.z[rt]-t.tx[rt]*U*ht],tt=G[rt];B.push([q(tt-.05,-.15),q(tt,.25),q(tt+.03,P)]),z.push([q(tt+.03,P),q(tt+.27,P)]),H.push([q(tt+.27,P),q(tt+.27,-1.2)])}let W=U>0;for(let[nt,rt]of[[B,[0,.28,1]],[z,[1,1.1]],[H,[1,0]]])L.strip(nt,(q,tt)=>[C[q]*t.ds,rt[tt]],W)}let D=new Vt(L.build(),d);D.castShadow=M===1,D.receiveShadow=!0,b.add(D);let R=new Qt;for(let[U,B]of[[1,n.kl],[-1,n.kr]]){let z=[],H=()=>{if(z.length>1){let G=z.map(O=>{let W=O%e,nt=t.hw[W],rt=U>0?t.wl[W]:t.wr[W],q=U>0?t.yl[W]:t.yr[W],tt=t.y[W]+t.c[W]*nt*U,ht=[[-.05,.004],[.12,.035],[.75,.075],[1,-.03]].map(([St,dt])=>[t.x[W]+t.tz[W]*U*(nt+St),Zr(tt,q,Math.max(0,St)/Math.max(.4,rt-nt))+dt,t.z[W]-t.tx[W]*U*(nt+St)]);return U>0?ht.reverse():ht});R.strip(G,(O,W)=>[z[O]*t.ds/2.4,W/3])}z=[]};for(let G of C)B[G%e]||B[(G+1)%e]||B[(G-1+e)%e]?z.push(G):H();H()}if(R.count){let U=new Vt(R.build(),u);U.receiveShadow=!0,b.add(U)}b.visible=M===4,g.add(b),m.push(b)}this.scene.add(g),this.chunks.push({G:g,lod:m,cen:S,a:p,b:v,det:null})}}stripes(){let t=document.createElement("canvas");t.width=128,t.height=32;let e=t.getContext("2d");e.fillStyle="#b5281c",e.fillRect(0,0,64,32),e.fillStyle="#dcdcd4",e.fillRect(64,0,64,32);let n=ls(4);for(let r=0;r<260;r++)e.fillStyle=`rgba(30,28,26,${n()*.22})`,e.fillRect(n()*128,n()*32,3+n()*14,1+n()*2);let s=new Kn(t);return s.colorSpace=xe,s.wrapS=s.wrapT=Bn,s.anisotropy=8,s}wallMat(){let t=new he({map:Zt("concrete.jpg")});return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vS;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vS=uv;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vS;`+lo).replace("#include <map_fragment>","vec4 c0=texture2D(map,vec2(vS.x/2.2,vS.y/2.2)); float j=abs(fract(vS.x/4.)-.5)*4.; float w=fwidth(vS.x); float jn=1.-smoothstep(1.985-w,1.995,j); vec3 c=c0.rgb*1.10; float pan=h21(vec2(floor(vS.x/4.+.5),2.)); c*=.86+.22*pan; if(pan>.62) c=mix(c,vec3(.80,.80,.77),.62); c*=.72+.28*jn; c*=.60+.40*smoothstep(.0,.32,vS.y+.12*vn(vS*vec2(3.,2.))); float sc=smoothstep(.62,.8,vn(vec2(vS.x*.35,vS.y*9.)))*step(.2,vS.y)*step(vS.y,.75)*step(.6,vn(vec2(vS.x*.06,1.))); c*=1.-.45*sc; float run=vn(vec2(vS.x*4.,vS.y*.7)); c*=.88+.18*run; diffuseColor.rgb*=c;")},t}terrain(){let t=this.t.t,e=this.t,n=e.hgt,s=this.near=new Uint8Array(t.nx*t.nz);for(let u=0;u<e.n;u+=2){let d=Math.round((e.x[u]-t.x0)/t.cell),f=Math.round((e.z[u]-t.z0)/t.cell),p=Math.ceil((Math.max(e.wl[u],e.wr[u])+14)/t.cell);for(let v=Math.max(0,f-p);v<=Math.min(t.nz-1,f+p);v++)for(let g=Math.max(0,d-p);g<=Math.min(t.nx-1,d+p);g++)s[v*t.nx+g]=1}let r=new he({map:Zt("dry.jpg")}),a={tGreen:Zt("green.jpg"),tLit:Zt("litter.jpg"),tRock:Zt("rock.jpg"),tSp:Zt("splat.png".replace(/^/,"../"),!1,!1)};a.tSp.flipY=!1,a.tSp.anisotropy=4,r.onBeforeCompile=u=>{for(let d in a)u.uniforms[d]={value:a[d]};u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position; vWN=normal;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vWN; uniform sampler2D tGreen,tLit,tRock,tSp; ${lo}`).replace("#include <map_fragment>",`
        vec2 sp=(vW.xz-vec2(${t.x0.toFixed(1)},${t.z0.toFixed(1)}))/vec2(${((t.nx-1)*t.cell).toFixed(1)},${((t.nz-1)*t.cell).toFixed(1)}); vec3 k=texture2D(tSp,sp).rgb; float big=fbm(vW.xz*.011), mid=fbm(vW.xz*.09), sm=vn(vW.xz*.8); vec2 g=vW.xz/5.3; vec2 gb=vW.xz/31.;
        vec3 dry=texture2D(map,g).rgb*.55+texture2D(map,gb).rgb*.45, grn=texture2D(tGreen,g*1.3).rgb*.6+texture2D(tGreen,gb*1.1).rgb*.4, lit=texture2D(tLit,g*1.4).rgb;
        vec3 c=mix(grn*vec3(.62,.63,.50),dry*vec3(.68,.65,.46),clamp(smoothstep(.28,.62,big*.75+mid*.4)-k.b*.75,0.,1.)); c*=.74+.52*mid; c=mix(c,lit*vec3(.50,.43,.33)*(.7+.5*mid),k.r*.85); 
        float st=1.-vWN.y; vec3 rk=texture2D(tRock,vec2(vW.x+vW.z,vW.y*1.3)/5.).rgb; c=mix(c,rk*vec3(.80,.72,.60),smoothstep(.13,.27,st+(sm-.5)*.10)*(1.-k.g));
        c=mix(c,vec3(.27,.265,.26)*(.85+.3*sm),smoothstep(.25,.6,k.g)); diffuseColor.rgb*=c;`)},this.gm=r,this.tiles=[];let o=32,l={},c=u=>{if(l[u])return l[u];let d=[],f=u+1;for(let m=0;m<u;m++)for(let y=0;y<u;y++){let S=m*f+y;d.push(S,S+f,S+1,S+1,S+f,S+f+1)}let p=f*f,v=[];for(let m=0;m<u;m++)v.push(m);for(let m=0;m<u;m++)v.push(m*f+u);for(let m=u;m>0;m--)v.push(u*f+m);for(let m=u;m>0;m--)v.push(m*f);let g=v.length;for(let m=0;m<g;m++){let y=v[m],S=v[(m+1)%g];d.push(y,S,p+m,S,p+(m+1)%g,p+m)}return l[u]={ix:new de(new Uint16Array(d),1),ring:v}},h=(u,d)=>n[Math.max(0,Math.min(t.nz-1,d))*t.nx+Math.max(0,Math.min(t.nx-1,u))];this.tileGeo=(u,d,f)=>{let p=o/f,v=p+1,{ix:g,ring:m}=c(p),y=v*v+m.length,S=new Float32Array(y*3),M=new Float32Array(y*3),b=0;for(let x=0;x<=p;x++)for(let w=0;w<=p;w++){let C=u*o+w*f,T=d*o+x*f,L=h(C,T);if(f>1&&s[T*t.nx+C]){let U=f;for(let B=-U;B<=U;B++)for(let z=-U;z<=U;z++)L=Math.min(L,h(C+z,T+B))}else if(f>1){for(let[U,B]of[[-f,0],[f,0],[0,-f],[0,f],[f,f],[-f,-f],[f,-f],[-f,f]])if(s[Math.max(0,Math.min(t.nz-1,T+B))*t.nx+Math.max(0,Math.min(t.nx-1,C+U))]){for(let z=-f;z<=f;z++)for(let H=-f;H<=f;H++)L=Math.min(L,h(C+H,T+z));break}}S[b]=t.x0+C*t.cell,S[b+1]=L,S[b+2]=t.z0+T*t.cell;let P=(h(C-1,T)-h(C+1,T))/(2*t.cell),D=(h(C,T-1)-h(C,T+1))/(2*t.cell),R=Math.hypot(P,1,D);M[b]=P/R,M[b+1]=1/R,M[b+2]=D/R,b+=3}for(let x of m)S[b]=S[x*3],S[b+1]=S[x*3+1]-f*3,S[b+2]=S[x*3+2],M[b]=M[x*3],M[b+1]=M[x*3+1],M[b+2]=M[x*3+2],b+=3;let _=new we;return _.setAttribute("position",new de(S,3)),_.setAttribute("normal",new de(M,3)),_.setAttribute("uv",new de(new Float32Array(y*2),2)),_.setIndex(g),_.computeBoundingSphere(),_};for(let u=0;u<(t.nz-1)/o;u++)for(let d=0;d<(t.nx-1)/o;d++){let f=new Vt(this.tileGeo(d,u,4),r);f.receiveShadow=!0,f.matrixAutoUpdate=!1,this.scene.add(f),this.tiles.push({me:f,ti:d,tj:u,st:4,g:{4:f.geometry},x:t.x0+(d+.5)*o*t.cell,z:t.z0+(u+.5)*o*t.cell})}}far(){let t=this.t.d.far,e=this.bins.far,n=t.n,s=new Sn(1,1,n-1,n-1),r=s.attributes.position,a=s.attributes.uv;for(let h=0;h<n;h++)for(let u=0;u<n;u++){let d=h*n+u;r.setXYZ(d,t.x0+u*t.cell,e[d]-1,t.z0+h*t.cell),a.setXY(d,u/(n-1),h/(n-1))}s.computeVertexNormals();let o=Zt("../farcover.png",!1,!1);o.flipY=!1;let l=new he({map:o});l.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;`+lo).replace("#include <map_fragment>","vec3 k=texture2D(map,vMapUv).rgb; float a=fbm(vW.xz*.0021), b=fbm(vW.xz*.013), c=vn(vW.xz*.05); vec2 cell=floor((vW.xz+vec2(fbm(vW.xz*.003)*180.))/vec2(310.,240.)); float f=h21(cell); vec3 pad=mix(vec3(.225,.245,.095),vec3(.42,.36,.19),smoothstep(.25,.8,f*.7+a*.6)); pad*=.75+.5*b; float tr=smoothstep(.60,.66,b*.8+a*.35); pad=mix(pad,vec3(.075,.095,.05),max(tr*.8,k.r*(.7+.3*c))); pad=mix(pad,mix(vec3(.13,.16,.08),vec3(.46,.42,.38),smoothstep(.45,.7,c)),k.g*.75); pad=mix(pad,vec3(.25,.33,.42),k.b); diffuseColor.rgb*=pad;")};let c=new Vt(s,l);c.matrixAutoUpdate=!1,this.scene.add(c)}buildings(){let t=this.t,e=t.d.buildings,n=(b,_={})=>new he({map:b?Zt(b):null,..._}),s={pit:[new Qt,n("pit.jpg")],house:[new Qt,n("house.jpg")],shop:[new Qt,n("shop.jpg")],iron:[new Qt,n("iron.jpg",{color:13225936})],roof:[new Qt,n("iron.jpg",{color:9279128,side:_e})],tile:[new Qt,n("iron.jpg",{color:10115652,side:_e})],brick:[new Qt,n("brick.jpg")],conc:[new Qt,n("concrete.jpg")],seat:[new Qt,n(null,{color:2908528})],dark:[new Qt,n(null,{color:3159610})]};this.seats=[];for(let b of e){let _=b.p,x=_.length,w=1e9,C=-1e9,T=0,L=0,P=0;for(let rt=0;rt<x;rt++){let q=t.ground(..._[rt]),tt=_[(rt+1)%x];w=Math.min(w,q),C=Math.max(C,q),T+=_[rt][0]*tt[1]-tt[0]*_[rt][1],L+=_[rt][0]/x,P+=_[rt][1]/x}T=Math.abs(T)/2;let D=ls(Math.abs(L*31+P)|0);if(b.k==="grandstand"){this.stand(_,s,t);continue}let R=b.n==="pit",U=b.k==="office",B=T>420||U,z=b.k==="shed"||b.k==="garage"||b.k==="industrial",H=R?11.5:b.k==="roof"?3.6:b.lv?b.lv*3.1:B?6.4:z?3.4:3.1,G=R?"pit":b.k==="brick"?"brick":z?"iron":B?"shop":"house",O=s[G][0],W=R?C-.3:w-1,nt=C+H;if(b.k==="roof"){for(let rt of _)s.dark[0].box(rt[0],t.ground(...rt)-.5,rt[1],.2,H+.7,.2);this.cap(_,nt,s.roof[0]);continue}for(let rt=0;rt<x;rt++){let q=_[rt],tt=_[(rt+1)%x],ht=Math.hypot(tt[0]-q[0],tt[1]-q[1]);if(ht<.3)continue;let St=R?6:B?9:6,dt=Math.max(1,Math.round(ht/St))*(ht<2.5?.35:1),Nt=R||z?0:-(C-W)/(B?3.2:3.1),ye=R?1:z?1.6:H/(B?3.2:3.1);O.quad([q[0],W,q[1]],[tt[0],W,tt[1]],[tt[0],nt,tt[1]],[q[0],nt,q[1]],[0,Nt,dt,Nt,dt,ye,0,ye])}!B&&!R&&x<=12?this.hip(_,nt,s[D()<.5?"tile":"roof"][0]):this.cap(_,nt,s.roof[0])}for(let b in s){if(!s[b][0].count)continue;let _=new Vt(s[b][0].build(),s[b][1]);_.castShadow=_.receiveShadow=!0,_.matrixAutoUpdate=!1,this.scene.add(_)}let r=new Qt,a=6.2,o=4.4,l=3;r.quad([-a,-2,o],[a,-2,o],[a,l,o],[-a,l,o],[0,0,2,0,2,1,0,1]),r.quad([a,-2,-o],[-a,-2,-o],[-a,l,-o],[a,l,-o],[0,0,2,0,2,1,0,1]),r.quad([a,-2,o],[a,-2,-o],[a,l,-o],[a,l,o]),r.quad([-a,-2,-o],[-a,-2,o],[-a,l,o],[-a,l,-o]);let c=r.ix.length,h=.6;r.quad([-a-h,l,o+h],[a+h,l,o+h],[a-3,l+2.1,0],[-a+3,l+2.1,0]),r.quad([a+h,l,-o-h],[-a-h,l,-o-h],[-a+3,l+2.1,0],[a-3,l+2.1,0]),r.quad([a+h,l,o+h],[a+h,l,-o-h],[a-3,l+2.1,0],[a-3,l+2.1,0]),r.quad([-a-h,l,-o-h],[-a-h,l,o+h],[-a+3,l+2.1,0],[-a+3,l+2.1,0]);let u=r.build();u.addGroup(0,c,0),u.addGroup(c,1e6,1);let d=this.bins.houses,f=d.length/4,p=new Mn(u,[new he({map:Zt("house.jpg")}),new he({color:16777215})],f),v=new It,g=new Ue,m=new ue(0,1,0),y=[8014394,9211792,6186088,12170410,7027244,5200480].map(b=>new _t(b)),S=0,M=t.t;for(let b=0;b<f;b++){let _=d[b*4],x=d[b*4+1],w=d[b*4+3],T=_>M.x0+40&&_<M.x0+(M.nx-1)*M.cell-40&&x>M.z0+40&&x<M.z0+(M.nz-1)*M.cell-40?t.ground(_,x):this.farY(_,x);v.compose(new ue(_,T,x),g.setFromAxisAngle(m,d[b*4+2]),new ue(w,w*.95,w)),p.setMatrixAt(S,v),p.setColorAt(S,y[b%6]),S++}p.count=S,p.frustumCulled=!1,this.scene.add(p)}farY(t,e){let n=this.t.d.far,s=this.bins.far,r=(t-n.x0)/n.cell,a=(e-n.z0)/n.cell,o=r|0,l=a|0,c=r-o,h=a-l;return(s[l*n.n+o]*(1-c)+s[l*n.n+o+1]*c)*(1-h)+(s[(l+1)*n.n+o]*(1-c)+s[(l+1)*n.n+o+1]*c)*h-1}cap(t,e,n){let s=Va.triangulateShape(t.map(a=>new Ut(...a)),[]),r=n.count;for(let a of t)n.p.push(a[0],e,a[1]),n.nn.push(0,1,0),n.uv.push(a[0]/4,a[1]/4);for(let a of s)n.ix.push(r+a[0],r+a[1],r+a[2],r+a[2],r+a[1],r+a[0])}hip(t,e,n){let s=null;for(let m=0;m<18;m++){let y=m*Math.PI/36,S=Math.cos(y),M=Math.sin(y),b=1e9,_=-1e9,x=1e9,w=-1e9;for(let T of t){let L=T[0]*S+T[1]*M,P=-T[0]*M+T[1]*S;b=Math.min(b,L),_=Math.max(_,L),x=Math.min(x,P),w=Math.max(w,P)}let C=(_-b)*(w-x);(!s||C<s.A)&&(s={A:C,c:S,s:M,u0:b,u1:_,v0:x,v1:w})}let{c:r,s:a,u0:o,u1:l,v0:c,v1:h}=s;l-o<h-c&&([r,a,o,l,c,h]=[-a,r,c,h,-l,-o]),o-=.5,l+=.5,c-=.5,h+=.5;let u=(m,y,S)=>[m*r-y*a,e+S,m*a+y*r],d=(h-c)/2,f=d*.52,p=(c+h)/2,v=l-o,g=[0,0,v/4,0,(v-d)/4,1.4,d/4,1.4];n.quad(u(o,c,0),u(l,c,0),u(l-d,p,f),u(o+d,p,f),g),n.quad(u(l,h,0),u(o,h,0),u(o+d,p,f),u(l-d,p,f),g),n.quad(u(l,c,0),u(l,h,0),u(l-d,p,f),u(l-d,p,f)),n.quad(u(o,h,0),u(o,c,0),u(o+d,p,f),u(o+d,p,f))}stand(t,e,n){let s=t[0],r=t[1],a=t[2],o=t[3];Math.hypot(r[0]-s[0],r[1]-s[1])<Math.hypot(a[0]-r[0],a[1]-r[1])&&([s,r,a,o]=[r,a,o,s]);let l=(b,_)=>{let x=n.locate((b[0]+_[0])/2,(b[1]+_[1])/2);return Math.abs(x.u)+0};l(s,r)>l(a,o)&&([s,r,a,o]=[a,o,s,r]);let c=n.locate((s[0]+r[0])/2,(s[1]+r[1])/2),h=n.surface(c.s,c.u).y,u=Math.hypot(r[0]-s[0],r[1]-s[1]),d=Math.max(7,Math.hypot(a[0]-r[0],a[1]-r[1])),f=Math.min(12,Math.round(d/.85)),p=(o[0]-s[0])/d,v=(o[1]-s[1])/d,g=(r[0]-s[0])/u,m=(r[1]-s[1])/u,y=(b,_,x)=>[s[0]+g*b+p*_,x,s[1]+m*b+v*_],S=h+1.6+f*.42,M=(b,_,x,w,C,T)=>{b.quad(_,x,w,C,T),b.quad(C,w,x,_,T)};for(let b=0;b<f;b++){let _=b*d/f,x=h+1.6+b*.42;M(e.conc[0],y(0,_,x),y(u,_,x),y(u,_+d/f,x),y(0,_+d/f,x),[0,0,u/3,0,u/3,.3,0,.3]),M(e.seat[0],y(.3,_+.35,x),y(u-.3,_+.35,x),y(u-.3,_+.42,x+.42),y(.3,_+.42,x+.42));for(let w=.6;w<u-.5;w+=.56)this.seats.push([...y(w,_+.55,x),Math.atan2(-p,-v)])}M(e.conc[0],y(0,0,h-2),y(u,0,h-2),y(u,0,h+1.6),y(0,0,h+1.6),[0,0,u/3,0,u/3,1,0,1]),M(e.iron[0],y(0,d,h-2),y(u,d,h-2),y(u,d,S+3.6),y(0,d,S+3.6),[0,0,u/5,0,u/5,2,0,2]);for(let b of[0,u])M(e.iron[0],y(b,0,h-2),y(b,d,h-2),y(b,d,S),y(b,0,h+1.6));M(e.roof[0],y(-.5,-1.5,S+4.4),y(u+.5,-1.5,S+4.4),y(u+.5,d+.3,S+3.5),y(-.5,d+.3,S+3.5),[0,0,u/4,0,u/4,3,0,3]),M(e.dark[0],y(-.5,-1.5,S+4.1),y(u+.5,-1.5,S+4.1),y(u+.5,-1.5,S+4.55),y(-.5,-1.5,S+4.55));for(let b=0;b<=u+.1;b+=u/Math.max(1,Math.round(u/9))){let _=y(b,d*.55,0);e.dark[0].box(_[0],h,_[2],.22,S+4-h,.22)}}trackside(){let t=this.t,e=t.d,n=t.n,s=Zt("mesh.png"),r=this.q.fence;s.anisotropy=8,this.fenceM=zi(new he({map:s,transparent:!0,side:_e,depthWrite:!1,opacity:.9}),r*.6,r),this.postM=zi(new he({color:10133666}),r*.6,r);let a=new he({map:Zt("ads.jpg"),polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),o=new he({map:Zt("tyre.jpg")}),l=new he({map:this.belt()}),c=e.dress,h=(_,x)=>{let w=_*t.ds;return c.fence.some(([C,T,L])=>L===x&&(w>=C&&w<=T||w+t.length<=T))},u=(_,x)=>c.busy.includes(e.names[e.sec[_]])?5:19,d=(_,x,w,C)=>{_=(_%n+n)%n;let T=x>0?t.yl:t.yr,L=x>0?t.wl:t.wr;return[t.x[_]+t.tz[_]*x*(L[_]+w),T[_]+C,t.z[_]-t.tx[_]*x*(L[_]+w)]};for(let _ of this.chunks){let x=new ve,w=new Qt,C=new Qt,T=new Qt,L=new Qt,P=new Qt;for(let R of[1,-1]){let U=[],B=()=>{if(U.length>1){let H=U.map(G=>[d(G,R,.15,1),d(G,R,.15,2.9),d(G,R,-.25,3.5)]);w.strip(H,(G,O)=>[U[G]*t.ds/.16,[0,1.9,2.6][O]/.16]);for(let G of[1.6,2.3,2.95])C.strip(U.map(O=>[d(O,R,.13,G),d(O,R,.13,G+.03)]),()=>[0,0],R>0)}U=[]};for(let H=_.a;H<=_.b;H++)if(h(H%n,R)){if(U.push(H),H%2===0&&H<_.b){let G=d(H,R,.2,.9);C.box(G[0],G[1],G[2],.09,2.1,.09,Math.atan2(t.tx[H%n],t.tz[H%n]));let O=d(H,R,.2,2.95),W=d(H,R,-.28,3.55),nt=d(H,R,.28,2.95),rt=t.tx[H%n]*.045,q=t.tz[H%n]*.045;C.quad([O[0]-rt,O[1],O[2]-q],[O[0]+rt,O[1],O[2]+q],[W[0]+rt,W[1],W[2]+q],[W[0]-rt,W[1],W[2]-q]),C.quad([O[0]+rt,O[1],O[2]+q],[O[0]-rt,O[1],O[2]-q],[W[0]-rt,W[1],W[2]-q],[W[0]+rt,W[1],W[2]+q])}}else B();B();let z=u(_.a%n,R);for(let H=_.a+(R>0?2:0);H+3<_.b;H+=z){let G=Math.floor(ls(H*3+(R>0?1:2))()*8),O=G%2/2,W=1-(G>>1)/4,nt=W-.25,rt=[0,1,2,3].map(q=>R<0?[d(H+q,R,-.035,.2),d(H+q,R,-.012,.95)]:[d(H+3-q,R,-.035,.2),d(H+3-q,R,-.012,.95)]);T.strip(rt,(q,tt)=>[O+.5*(1-q/3)*1,Zr(nt+.004,W-.004,tt)])}for(let H=_.a;H<_.b;H++){let G=[6,10,14,18,22,-6,-10,-14,-18,-22].some(dt=>{let Nt=t.k[((H-dt)%n+n)%n];return Math.abs(Nt)>.013333333333333334&&Math.sign(Nt)===-R})||Math.abs(t.k[H%n])>.016666666666666666&&Math.sign(t.k[H%n])===-R,O=(R>0?t.wl:t.wr)[H%n];if(!G||O-t.hw[H%n]<2.6)continue;let W=d(H,R,-.72,0),nt=d(H+1,R,-.72,0),rt=d(H,R,0,0),q=d(H+1,R,0,0),tt=(dt,Nt)=>[dt[0],dt[1]+Nt,dt[2]],ht=H*t.ds/.62,St=(H+1)*t.ds/.62;R<0?(P.quad(tt(nt,-.1),tt(W,-.1),tt(W,1.05),tt(nt,1.05),[St/4,0,ht/4,0,ht/4,1,St/4,1]),L.quad(tt(nt,1.05),tt(W,1.05),tt(rt,1.05),tt(q,1.05),[St,0,ht,0,ht,1,St,1])):(P.quad(tt(W,-.1),tt(nt,-.1),tt(nt,1.05),tt(W,1.05),[ht/4,0,St/4,0,St/4,1,ht/4,1]),L.quad(tt(W,1.05),tt(nt,1.05),tt(q,1.05),tt(rt,1.05),[ht,0,St,0,St,1,ht,1]))}}let D=(R,U,B,z)=>{if(!R.count)return;let H=new Vt(R.build(),U);H.castShadow=B,H.receiveShadow=!0,(z?_.G:x).add(H)};D(w,this.fenceM,!1),D(C,this.postM,!0),D(T,a,!1,!0),D(L,o,!0,!0),D(P,l,!0,!0),_.det=x,x.visible=!1,_.G.add(x)}let f=new Qt,p=new Qt,v=new Qt,g=new Qt,m=(_,x,w=0)=>{let C=t.pos(_,x,{});return[C.x,C.y+w,C.z,Math.atan2(C.tx,C.tz)]};{let _=t.hw[0],x=m(0,t.wl[0]+.9),w=m(0,-t.wr[0]-.9),C=Math.max(x[1],w[1]);for(let U of[x,w])f.box(U[0],U[1]-1,U[2],.55,8.2,.55,U[3]);let T=m(0,(t.wl[0]-t.wr[0])/2),L=t.wl[0]+t.wr[0]+2.4;f.box(T[0],C+6,T[2],L,1.6,.7,T[3]);let P=T[3],D=Math.cos(P),R=Math.sin(P);for(let U of[1,-1]){let B=.38*U,z=(G,O)=>[T[0]+G*D+B*R,C+6.1+O,T[2]-G*R+B*D],H=L/2-.5;U>0?v.quad(z(-H,0),z(H,0),z(H,1.4),z(-H,1.4)):v.quad(z(H,0),z(-H,0),z(-H,1.4),z(H,1.4))}}let y=(_,x)=>{let w=new Vt(_.build(),x);return w.castShadow=w.receiveShadow=!0,w.matrixAutoUpdate=!1,this.scene.add(w),w},S=new he({color:4870743}),M=new he({map:Zt("boards.png",!0,!1)});this.signs=[[t,this.bins.v],[this.back.t,this.back.v]].map(([_,x])=>{let w=new Qt,C=new Qt,T=(D,R,U=0)=>{let B=_.pos(D,R,{});return[B.x,B.y+U,B.z,Math.atan2(B.tx,B.tz)]};{let D=T(0,(_.wl[0]-_.wr[0])/2),R=Math.max(T(0,_.wl[0]+.9)[1],T(0,-_.wr[0]-.9)[1]),U=Math.cos(D[3]),B=Math.sin(D[3]);for(let z=0;z<5;z++){let H=-2+z;w.box(D[0]+H*U-.5*B,R+5.3,D[2]-H*B-.5*U,.5,.6,.3,D[3])}}let L=-999,P=_===this.t;for(let D=0;D<n;D++){let R=D*_.ds;if(x[D]>47&&x[(D+40)%n]<x[D]-13&&(R-L>420||!P&&R-L>150&&_.section(R+120)==="Chimney Bend")){let U=D;for(;x[(U+1)%n]<=x[U%n]+.01&&U-D<200;)U++;let B=U*_.ds;[200,150,100,50].forEach((z,H)=>{let G=B-z-15,O=_.k[U%n]>0?-1:1,W=O>0?_.at(_.wl,G):_.at(_.wr,G),nt=T(G,O*(W+.55),0);if(x[(Math.floor(G/_.ds)%n+n)%n]<42)return;let rt=Math.cos(nt[3]),q=Math.sin(nt[3]),tt=(ht,St)=>[nt[0]+ht*rt-.05*q,nt[1]+St,nt[2]-ht*q-.05*rt];w.box(nt[0],nt[1],nt[2],.09,1.5,.09,nt[3]),C.quad(tt(.6,1.35),tt(-.6,1.35),tt(-.6,2.55),tt(.6,2.55),[H/4,0,(H+1)/4,0,(H+1)/4,1,H/4,1]),w.box(nt[0],nt[1]+1.33,nt[2],1.24,1.24,.06,nt[3])}),L=R,_.section(B)==="Chimney Bend"&&(P=!0)}}return[y(w,S),y(C,M)]});for(let _=150;_<t.length;_+=330){let x=t.at(t.k,_),w=x>0?-1:1,C=w>0?t.at(t.wl,_):t.at(t.wr,_),T=m(_,w*(C+1.9),0);p.box(T[0],T[1]-.6,T[2],2.4,1.5,1.8,T[3]);for(let[L,P]of[[-1,-.75],[1,-.75],[-1,.75],[1,.75]])f.box(T[0]+L*Math.cos(T[3])+P*Math.sin(T[3]),T[1]+.8,T[2]-L*Math.sin(T[3])+P*Math.cos(T[3]),.08,1.6,.08);p.box(T[0],T[1]+2.4,T[2],2.7,.12,2.1,T[3])}for(let[_,x]of e.screens){let w=t.ground(_,x),C=t.locate(_,x),T=t.pos(C.s,0,{}),L=Math.atan2(T.x-_,T.z-x),P=Math.cos(L),D=Math.sin(L),R=(U,B)=>[_+U*P+.32*D,w+B,x-U*D+.32*P];f.box(_,w-1,x,7.4,8.4,.6,L),g.quad(R(-3.5,3),R(3.5,3),R(3.5,7.1),R(-3.5,7.1),[0,.75,.5,.75,.5,1,0,1])}for(let[_,x,w]of c.poles){let C=null;for(let T=_;T<x;T+=52){let L=w>0?t.at(t.wl,T):t.at(t.wr,T),P=m(T,w*(L+5.5),0);if(P[1]=t.ground(P[0],P[2]),this.pole??=new Qt,this.pole.box(P[0],P[1]-1,P[2],.26,10.5,.26,P[3]),this.pole.box(P[0],P[1]+8.7,P[2],2.4,.13,.13,P[3]),C)for(let D of[-1,0,1]){let R=[],U=Math.cos(P[3]),B=Math.sin(P[3]);for(let z=0;z<=8;z++){let H=z/8,G=Zr(C[0],P[0],H)+D*U,O=Zr(C[1],P[1],H)+8.9-4*H*(1-H)*.9,W=Zr(C[2],P[2],H)-D*B;R.push([[G,O,W],[G,O+.035,W]])}this.wire??=new Qt,this.wire.strip(R,()=>[0,0])}C=P}}y(f,S),y(p,new he({color:14144452})),y(v,new he({map:Zt("gantry.png",!0,!1)})),y(this.pole,new he({map:Zt("bark.jpg"),color:11577496})),g.count&&y(g,new ke({map:Zt("ads.jpg"),color:12303291}));let b=y(this.wire,new ke({color:1382170,side:_e,transparent:!0,opacity:.75}));b.castShadow=!1}belt(){let t=document.createElement("canvas");t.width=256,t.height=128;let e=t.getContext("2d");for(let r=0;r<2;r++)e.fillStyle=r?"#d9d8d0":"#ad2a1d",e.fillRect(r*128,0,128,128);e.fillStyle="rgba(0,0,0,.25)";for(let r=0;r<9;r++)e.fillRect(r*32-1,0,2,128);for(let r=40;r<128;r+=43)e.fillRect(0,r,256,2);let n=e.createLinearGradient(0,0,0,128);n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(30,24,16,.5)"),e.fillStyle=n,e.fillRect(0,0,256,128);let s=new Kn(t);return s.colorSpace=xe,s.wrapS=s.wrapT=Bn,s}gum(t,e){let n=ls(t),s=new Qt,r=new Qt,a=new ue(0,1,0),o=(u,d,f)=>{let p=u.map((v,g)=>{let m=new ue().subVectors(u[Math.min(u.length-1,g+1)],u[Math.max(0,g-1)]).normalize(),y=new ue().crossVectors(m,Math.abs(m.y)>.95?new ue(1,0,0):a).normalize(),S=new ue().crossVectors(m,y),M=[];for(let b=0;b<=f;b++){let _=b/f*6.2832,x=d[g];M.push([v.x+(y.x*Math.cos(_)+S.x*Math.sin(_))*x,v.y+(y.y*Math.cos(_)+S.y*Math.sin(_))*x,v.z+(y.z*Math.cos(_)+S.z*Math.sin(_))*x])}return M});s.strip(p,(v,g)=>[g/f*1.5,u[v].y/2.2],!0)},l=new ue(0,.7,0),c=[],h=(u,d,f,p,v)=>{let g=[u.clone()],m=[p],y=d.clone(),S=v?3:5;for(let b=1;b<=S;b++)y.x+=(n()-.5)*.34,y.z+=(n()-.5)*.34,y.y+=v?.1:.05,y.normalize(),g.push(g[b-1].clone().addScaledVector(y,f/S)),m.push(p*(1-.62*b/S));o(g,m,v?4:7);let M=g[S];if(v<2){let b=v?3:4+(n()*2|0);for(let _=0;_<b;_++){let x=v?1:.55+.45*_/(b-1),w=n()*6.28+_*2.4,C=g[Math.min(S,Math.round(x*S))],T=y.clone().multiplyScalar(.9).add(new ue(Math.cos(w)*.85,.22+n()*.35,Math.sin(w)*.85)).normalize();h(C,T,f*(v?.52:.44)*(.8+n()*.45),m[Math.min(S,Math.round(x*S))]*.68,v+1)}}else c.push(M);v===1&&c.push(M,g[2])};h(new ue(0,-.02,0),new ue((n()-.5)*.25,1,(n()-.5)*.25).normalize(),e,.026,0);for(let u of c)for(let d=0;d<3;d++){let f=.115+n()*.085,p=n()*6.28,v=(n()-.5)*.9,g=u.clone().add(new ue((n()-.5)*.1,(n()-.5)*.07,(n()-.5)*.1)),m=new ue(Math.cos(p),(n()-.5)*.3,Math.sin(p)).normalize(),y=new ue(-Math.sin(p)*v,1,Math.cos(p)*v).normalize(),S=n()*2|0,M=n()*2|0,b=r.count;for(let[_,x]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let w=g.clone().addScaledVector(m,_*f).addScaledVector(y,x*f),C=w.clone().sub(l).normalize().multiplyScalar(.8).add(new ue(0,.5,0)).normalize();r.p.push(w.x,w.y,w.z),r.nn.push(C.x,C.y,C.z),r.uv.push((S+(_+1)/2)/2,(M+(x+1)/2)/2)}r.ix.push(b,b+1,b+2,b,b+2,b+3)}return[s.build(),r.build()]}trees(){let t=this.bins.trees,e=t.length/4,n=this.q.near,s=this.kinds=[],r=this.t,a=Zt("leaf.png"),o=new he({map:Zt("bark.jpg"),color:15787734}),l=new he({map:a,alphaTest:.42,side:_e,color:14077906});l.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ vec3 ip=(instanceMatrix*vec4(position,1.)).xyz; transformed.x+=sin(uT*1.7+ip.x*.35+ip.y*.5)*.006; transformed.z+=cos(uT*1.3+ip.z*.4)*.005; }`),h.uniforms.uT=this.uT,h.fragmentShader=h.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`).replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*vec3(1.,.95,.55)*.42*pow(max(dot(normalize(vFogW),vec3(${rn.x.toFixed(3)},${rn.y.toFixed(3)},${rn.z.toFixed(3)})),0.),3.);
#include <opaque_fragment>`)},this.uT={value:0};let c=new Pr({map:a,alphaTest:.42,depthPacking:Ru,side:_e});zi(o,n-28,n),zi(l,n-28,n),this.treeY=new Float32Array(e),this.cell=new Map;for(let h=0;h<e;h++){let u=t[h*4],d=t[h*4+1];this.treeY[h]=r.ground(u,d)-.25;let f=(Math.floor(u/40)+500)*1e3+Math.floor(d/40)+500;this.cell.has(f)||this.cell.set(f,[]),this.cell.get(f).push(h)}for(let h=0;h<3;h++){let[u,d]=this.gum(11+h*7,[.62,.56,.68][h]),f=new Mn(u,o,500),p=new Mn(d,l,500);p.customDepthMaterial=c;for(let v of[f,p])v.castShadow=!0,v.receiveShadow=v===f,v.frustumCulled=!1,v.count=0,v.instanceMatrix.setUsage(io),this.scene.add(v);p.instanceColor=new Xe(new Float32Array(1500).fill(1),3),s.push([f,p,u,d])}this.leafM=l,this.barkM=o,this.lastT=new ue(1e9,0,0)}impostors(t){let n=this.impRT=new ze(2432,912,{type:Ke,generateMipmaps:!0,minFilter:In,anisotropy:4}),s=new ns,r=this.sun.clone();r.castShadow=!1,r.position.copy(rn).multiplyScalar(10),s.add(r,new Dr(new _t(.62,.74,1),new _t(.42,.37,.24),1.55));let a=new si(-.64,.64,1.26,-.02,.1,10),o=new he({map:this.barkM.map,color:15787734}),l=new he({map:this.leafM.map,alphaTest:.42,side:_e,color:14077906});l.onBeforeCompile=_=>{_.fragmentShader=_.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`)};let c=t.getRenderTarget(),h=t.autoClear,u=t.getClearColor(new _t),d=t.getClearAlpha();t.setClearColor(new _t(.1,.12,.06),0),t.autoClear=!1,t.setRenderTarget(n),t.clear(),n.scissorTest=!0;for(let _=0;_<3;_++){let x=new Vt(this.kinds[_][2],o),w=new Vt(this.kinds[_][3],l);s.add(x,w);for(let C=0;C<8;C++){let T=C/8*6.28318;a.position.set(Math.sin(T)*4,0,Math.cos(T)*4),a.lookAt(0,0,0),a.updateMatrixWorld(),n.viewport.set(C*304,_*304,304,304),n.scissor.copy(n.viewport),t.setRenderTarget(n),t.render(s,a)}s.remove(x,w)}n.scissorTest=!1,n.viewport.set(0,0,304*8,304*3),t.setRenderTarget(c),t.autoClear=h,t.setClearColor(u,d);let f=this.bins.trees,p=f.length/4,v=new as,g=new Sn(1,1);v.index=g.index,v.setAttribute("position",g.attributes.position),v.setAttribute("uv",g.attributes.uv);let m=new Float32Array(p*4),y=new Float32Array(p*2),S=ls(9);for(let _=0;_<p;_++)m.set([f[_*4],this.treeY[_],f[_*4+1],f[_*4+2]],_*4),y[_*2]=f[_*4+3],y[_*2+1]=.78+S()*.42;v.setAttribute("aP",new Xe(m,4)),v.setAttribute("aK",new Xe(y,2)),v.instanceCount=p;let M=this.q.near,b=new tn({fog:!0,uniforms:{...Sc.clone(yt.fog),t:{value:n.texture},nr:{value:M}},vertexShader:`uniform float nr; attribute vec4 aP; attribute vec2 aK; varying vec2 vU; varying float vB; varying float vD; #include <fog_pars_vertex>
      void main(){ vec3 to=cameraPosition-aP.xyz; vD=length(to); vec2 f=normalize(to.xz); float an=atan(f.x,f.y); float i=mod(floor(an/6.2831853*8.+.5),8.); vU=vec2((i+uv.x)/8.,(aK.x+uv.y)/3.); vB=aK.y; vec3 rt=vec3(f.y,0.,-f.x); vec3 w=aP.xyz+rt*position.x*1.28*aP.w+vec3(0.,(uv.y*1.28-.02)*aP.w,0.); if(vD<nr-30.) w=vec3(0.,-9999.,0.); vec4 mvPosition=viewMatrix*vec4(w,1.); gl_Position=projectionMatrix*mvPosition; #include <fog_vertex>
      }`.replace(/#include/g,`
#include`).replace(/>(?=\s*\n?\s*(void|\}))/g,`>
`),fragmentShader:`uniform float nr; uniform sampler2D t; varying vec2 vU; varying float vB; varying float vD; ${ef}
#include <fog_pars_fragment>
void main(){ vec4 c=texture2D(t,vU,-.6); if(c.a<.36) discard; if(ign(gl_FragCoord.xy)>smoothstep(nr-28.,nr,vD)) discard; gl_FragColor=vec4(c.rgb/max(c.a,.36)*vB,1.);
#include <fog_fragment>
}`});this.imp=new Vt(v,b),this.imp.frustumCulled=!1,this.scene.add(this.imp)}nearTrees(t,e){if(!e&&Math.hypot(t.x-this.lastT.x,t.z-this.lastT.z)<8)return;this.lastT.copy(t);let n=this.bins.trees,s=this.q.near+10,r=[0,0,0],a=new It,o=new Ue,l=new ue(0,1,0),c=new ue,h=new ue,u=Math.floor((t.x-s)/40),d=Math.floor((t.x+s)/40),f=Math.floor((t.z-s)/40),p=Math.floor((t.z+s)/40),v=new _t;for(let g=u;g<=d;g++)for(let m=f;m<=p;m++){let y=this.cell.get((g+500)*1e3+m+500);if(y)for(let S of y){let M=n[S*4],b=n[S*4+1];if(Math.hypot(M-t.x,b-t.z)>s)continue;let _=n[S*4+3],x=n[S*4+2],w=r[_];if(w>=500)continue;r[_]++,a.compose(c.set(M,this.treeY[S],b),o.setFromAxisAngle(l,S*2.4%6.28),h.set(x,x,x)),this.kinds[_][0].setMatrixAt(w,a),this.kinds[_][1].setMatrixAt(w,a);let C=.82+S*37%100/100*.32;this.kinds[_][1].setColorAt(w,v.setRGB(C,C*(.96+S*13%10/100),C*.94))}}for(let g=0;g<3;g++){for(let m of this.kinds[g].slice(0,2))m.count=r[g],m.instanceMatrix.needsUpdate=!0;this.kinds[g][1].instanceColor.needsUpdate=!0}this.stats.near=r[0]+r[1]+r[2]}grass(){let t=this.t,e=t.n,n=new Qt;for(let o=0;o<2;o++){let l=o*Math.PI/2+.3,c=Math.cos(l)*.5,h=Math.sin(l)*.5;n.quad([-c,0,-h],[c,0,h],[c,.5,h],[-c,.5,-h])}let s=n.build(),r=this.q.grass,a=new he({map:Zt("grass.png",!0,!1),alphaTest:.35,side:_e});a.onBeforeCompile=o=>{o.uniforms.uT=this.uT,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aP; attribute vec2 aQ; uniform float uT; varying float vC;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <begin_vertex>",`float ca=cos(aQ.x),sa=sin(aQ.x); float dd=distance(aP.xyz,cameraPosition); float sz=aP.w*(1.-smoothstep(${(r*.75).toFixed(1)},${r.toFixed(1)},dd)); vec3 transformed=vec3(position.x*ca+position.z*sa,position.y,-position.x*sa+position.z*ca)*sz; transformed.x+=sin(uT*2.3+aP.x*.7+aP.z*.4)*.10*position.y*sz; transformed+=aP.xyz; vC=aQ.y;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying float vC;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=mix(vec3(.76,.80,.66),vec3(1.06,.99,.80),vC)*(.55+.6*vMapUv.y);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`)};for(let o of this.chunks){let l=ls(o.a+5),c=[],h=[];for(let f=0;f<2600;f++){let p=(o.a+l()*(o.b-o.a))*t.ds,v=l()<.5?1:-1,g=t.at(t.hw,p),m=v>0?t.at(t.wl,p):t.at(t.wr,p),y=l()<.3,S;if(y)S=m+.5+l()*l()*9;else if(S=l()<.45?m-.12-l()*l()*1.4:g+.5+l()*Math.min(12,m-g-.5),S<g+.45)continue;let M=t.pos(p,v*S,{}),b=t.surface(p,v*S);if(!y&&b.type!==2)continue;let _=y?S<m+2.4?v>0?t.at(t.yl,p):t.at(t.yr,p):t.ground(M.x,M.z):b.y,x=Math.sin(M.x*.31)*Math.sin(M.z*.27)+Math.sin(M.x*.083+M.z*.06);x<-.35&&l()<.75||(c.push(M.x,_-.03,M.z,(y?.75:.42)+l()*(y?.85:.42)),h.push(l()*6.28,Math.min(1,Math.max(0,.5+x*.3+(l()-.5)*.5))))}let u=new as;u.index=s.index;for(let f of["position","normal","uv"])u.setAttribute(f,s.attributes[f]);u.setAttribute("aP",new Xe(new Float32Array(c),4)),u.setAttribute("aQ",new Xe(new Float32Array(h),2)),u.instanceCount=c.length/4,u.boundingSphere=new dn(o.cen,75);let d=new Vt(u,a);d.receiveShadow=!0,d.visible=!1,d.layers.set(1),o.grass=d,this.scene.add(d)}}crowd(){let t=this.t,e=ls(77),n=this.seats.filter(()=>e()<.62),s=[];for(let[T,L,P,D]of t.d.dress.people)for(let R=0;R<D;R++){let U=T+e()*(L-T),B=t.at(P>0?t.wl:t.wr,U),z=P*(B+2.2+e()*e()*11),H=t.pos(U,z,{}),G=Math.abs(z)<B+2.5?t.at(P>0?t.yl:t.yr,U):t.ground(H.x,H.z);n.push([H.x,G-.05,H.z,Math.atan2(t.at(t.x,U)-H.x,t.at(t.z,U)-H.z),1])}for(let[T,L,P,D,R,U]of t.d.dress.camp)for(let B=0;B<D;B++){let z=T+e()*(L-T),H=t.at(P>0?t.wl:t.wr,z),G=P*(H+R+e()*(U-R)),O=t.pos(z,G,{});s.push([O.x,t.ground(O.x,O.z),O.z,e()*6.28])}let r=[],a=[],o=[],l=(T,L,P,D,R,U,B,z=0,H=1)=>{let G=new za(T,L,P,7,1).toNonIndexed();G.scale(1,1,H).rotateZ(z).translate(D,R,U),r.push(...G.attributes.position.array),a.push(...G.attributes.normal.array);for(let O=0;O<G.attributes.position.count;O++)o.push(...B)},c=[1,1,1],h=[.13,.15,.21],u=[.6,.42,.32];l(.075,.055,.56,-.09,.28,0,h),l(.075,.055,.56,.09,.28,0,h),l(.185,.145,.5,0,.8,0,c,0,.62),l(.07,.185,.06,0,1.08,0,c,0,.7),l(.052,.042,.3,-.215,.9,0,c,-.18),l(.052,.042,.3,.215,.9,0,c,.18),l(.036,.032,.26,-.235,.66,.05,u),l(.036,.032,.26,.235,.66,.05,u);{let T=new rs(.105,8,6).toNonIndexed();T.scale(.9,1.15,1).translate(0,1.21,0),r.push(...T.attributes.position.array),a.push(...T.attributes.normal.array);for(let L=0;L<T.attributes.position.count;L++)o.push(...T.attributes.position.getY(L)>1.25?[.1,.07,.05]:u)}let d=new we;d.setAttribute("position",new ne(r,3)),d.setAttribute("normal",new ne(a,3)),d.setAttribute("color",new ne(o,3));let f=new he({vertexColors:!0});f.onBeforeCompile=T=>{T.vertexShader=T.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
if(color.r<.9) vColor.rgb=color.rgb;`)};let p=new Qt;p.box(0,.42,0,.42,.62,.26),p.box(0,0,0,.34,.44,.24),p.box(0,1.06,0,.2,.25,.21);let v=p.build(),g=new Float32Array(v.attributes.position.count*3).fill(1);for(let T=20;T<40;T++)g.set(h,T*3);for(let T=40;T<60;T++)g.set(u,T*3);v.setAttribute("color",new de(g,3));let m=new Map,y=new It,S=new Ue,M=new ue(0,1,0),b=[13124911,3108748,15065039,2503226,14194988,6195786,8030352,15921902].map(T=>new _t(T));for(let T of n){let L=(T[4]?"f":"s")+Math.floor(T[0]/130)+","+Math.floor(T[2]/130);m.has(L)?m.get(L).push(T):m.set(L,[T])}this.people=[];for(let[T,L]of m){let P=new Mn(T[0]==="f"?d:v,f,L.length);L.forEach((D,R)=>{let U=D[4]?1.28:.95,B=.92+e()*.16;y.compose(new ue(D[0],D[1]-(D[4]?0:.12),D[2]),S.setFromAxisAngle(M,D[3]+(e()-.5)*.8),new ue(D[4]?1.12:1,U*B,D[4]?1.12:1)),P.setMatrixAt(R,y),P.setColorAt(R,b[e()*8|0])}),P.computeBoundingSphere(),P.castShadow=!1,this.scene.add(P),this.people.push(P)}this.stats.people=n.length;let _=new Qt,x=(T,L,P,D)=>{_.quad(T,L,P,D),_.quad(D,P,L,T)};x([-1.6,0,1.5],[1.6,0,1.5],[1.6,1.9,0],[-1.6,1.9,0]),x([1.6,0,-1.5],[-1.6,0,-1.5],[-1.6,1.9,0],[1.6,1.9,0]),x([1.6,0,1.5],[1.6,0,-1.5],[1.6,1.9,0],[1.6,1.9,0]),x([-1.6,0,-1.5],[-1.6,0,1.5],[-1.6,1.9,0],[-1.6,1.9,0]);let w=new Mn(_.build(),new he,s.length),C=[4156242,3627654,13091506,11097391,14276300].map(T=>new _t(T));s.forEach((T,L)=>{y.compose(new ue(T[0],T[1]-.1,T[2]),S.setFromAxisAngle(M,T[3]),new ue(1+e()*.7,1+e()*.35,1+e()*.5)),w.setMatrixAt(L,y),w.setColorAt(L,C[e()*5|0])}),w.castShadow=!0,w.frustumCulled=!1,this.scene.add(w)}letters(){let t=document.createElement("canvas");t.width=2048,t.height=256;let e=t.getContext("2d");e.fillStyle="#fff",e.font='900 210px "Helvetica Neue",Arial',e.textAlign="center",e.textBaseline="middle",e.fillText("MOUNTAIN TOURERS",1024,136,2e3);let n=new Kn(t);n.colorSpace=xe,n.anisotropy=8;let s=new Qt,r=[],a=this.t.d.letters,o=a.x,l=a.z,c=Math.cos(a.turn/57.29578),h=Math.sin(a.turn/57.29578),u=a.w,d=a.d;for(let v=0;v<=54;v++){let g=[];for(let m=0;m<=14;m++){let y=(v/54-.5)*u,S=(.5-m/14)*d,M=o+c*y+h*S,b=l+h*y-c*S;g.push([M,this.t.ground(M,b)+.8,b])}r.push(g)}s.strip(r,(v,g)=>[v/54,1-g/14]);let f=new he({map:n,alphaTest:.4,side:_e,color:16053486}),p=this.sign=new Vt(s.build(),f);this.scene.add(p)}update(t,e,n,s){this.uT.value+=s;let r=this.q;for(let y of this.chunks){let S=Math.max(0,Math.hypot(y.cen.x-t.x,y.cen.z-t.z)-34),M=S<r.ribbon+(y.lod[0].visible?15:0);y.lod[0].visible=M,y.lod[1].visible=!M,y.det.visible=S<r.fence,y.grass&&(y.grass.visible=S<r.grass)}let a=3;for(let y of this.tiles){let S=Math.hypot(y.x-t.x,y.z-t.z)-113,M=S<300?1:S<750?2:4;M===y.st||a<=0||(y.g[M]||(y.g[M]=this.tileGeo(y.ti,y.tj,M),a--),y.me.geometry=y.g[M],y.st=M)}this.nearTrees(t);let o=this.sun,l=this.shR,c=e.x+n.x*l*.62,h=e.z+n.z*l*.62,u=2*l/o.shadow.mapSize.x,d=AS.set(-rn.z,0,rn.x).normalize(),f=RS.crossVectors(rn,d).normalize(),p=CS.set(c,e.y,h),v=Math.round(p.dot(d)/u)*u,g=Math.round(p.dot(f)/u)*u,m=p.dot(rn);p.copy(d).multiplyScalar(v).addScaledVector(f,g).addScaledVector(rn,m),o.target.position.copy(p),o.position.copy(p).addScaledVector(rn,260),o.target.updateMatrixWorld(),o.updateMatrixWorld()}mirror(t){this.imp.material.uniforms.nr.value=t?0:this.q.near;for(let e of this.kinds)e[0].visible=e[1].visible=!t}warm(t){let e=this.t;for(let r of this.tiles){let a=1e9;for(let o=0;o<e.n;o+=25)a=Math.min(a,Math.hypot(r.x-e.x[o],r.z-e.z[o]));a-=113,a<330&&(r.g[1]??=this.tileGeo(r.ti,r.tj,1)),a<780&&(r.g[2]??=this.tileGeo(r.ti,r.tj,2))}let n=[],s=new ve;for(let r of this.tiles)for(let a of[1,2])r.g[a]&&r.g[a]!==r.me.geometry&&s.add(new Vt(r.g[a],this.gm));this.scene.add(s),this.scene.traverse(r=>{r===this.scene||r.isLight||r.isCamera||(n.push([r,r.visible,r.frustumCulled]),r.visible=!0,r.frustumCulled=!1)}),t();for(let[r,a,o]of n)r.visible=a,r.frustumCulled=o;this.scene.remove(s)}settle(t){for(let e=0;e<80;e++)this.update(t,t,{x:0,z:0},0);this.nearTrees(t,!0)}},AS=new ue,RS=new ue,CS=new ue;var IS="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",Pc=class{constructor(t,e){this.r=t,this.q=e;let n={type:Ke,minFilter:be,magFilter:be};this.rt=new ze(4,4,{...n,samples:e==="low"?2:4}),this.rt.depthTexture=new ii(4,4),this.rt.depthTexture.type=Hn,this.a=new ze(4,4,{...n,depthBuffer:!1}),this.b=new ze(4,4,{...n,depthBuffer:!1}),this.cam=new si(-1,1,1,-1,0,1),this.quad=new Vt(new Sn(2,2)),this.quad.frustumCulled=!1,this.sc=new ns,this.sc.add(this.quad),this.k2=new Ut(1,1),this.edge=new Ut(1,1),this.edge2=new Ut(1,1);let s=(r,a)=>new tn({uniforms:{...r,k:{value:this.k2},e:{value:this.edge},e2:{value:this.edge2}},vertexShader:IS,fragmentShader:a,depthTest:!1,depthWrite:!1});this.down=s({t:{value:null},p:{value:new Ut}},`varying vec2 v; uniform sampler2D t; uniform vec2 p,k,e; vec4 T(vec2 q){ return texture2D(t,min(q,e)); }
      void main(){ vec2 v=v*k; vec3 c=vec3(0.); for(int i=-1;i<=1;i+=2) for(int j=-1;j<=1;j+=2) c+=min(T(v+vec2(i,j)*p).rgb,vec3(12.)); c*=.25; float l=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(1.05,2.6,l),1.); }`),this.blur=s({t:{value:null},p:{value:new Ut}},`varying vec2 v; uniform sampler2D t; uniform vec2 p,k,e2; vec3 T(vec2 q){ return texture2D(t,min(q,e2)).rgb; }
      void main(){ vec2 v=v*k; vec3 c=T(v)*.2; c+=(T(v+p*1.4)+T(v-p*1.4))*.19; c+=(T(v+p*3.4)+T(v-p*3.4))*.13; c+=(T(v+p*5.6)+T(v-p*5.6))*.08; gl_FragColor=vec4(c,1.); }`),this.fin=s({t:{value:null},d:{value:null},g:{value:null},inv:{value:new It},prev:{value:new It},amt:{value:.5},expo:{value:.72},sp:{value:0}},`varying vec2 v; uniform sampler2D t,d,g; uniform mat4 inv,prev; uniform float amt,expo,sp; uniform vec2 k,e,e2;
      float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
      vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
      void main(){
        vec2 vk=min(v*k,e); vec4 c0=texture2D(t,vk); float z=texture2D(d,vk).r; vec4 w=inv*vec4(v*2.-1.,z*2.-1.,1.); w/=w.w; vec4 q=prev*w; vec2 vel=(v-(q.xy/q.w*.5+.5))*amt; float l=length(vel); vel*=min(1.,.045/max(l,1e-5))*smoothstep(.2,.9,c0.a);
        vec3 c=c0.rgb; float ws=1.; if(l>.0006){ float j=ign(gl_FragCoord.xy)-.5; for(int i=0;i<7;i++){ float f=(float(i)+.5+j)/7.-.5; vec4 s=texture2D(t,clamp((v-vel*f)*k,vec2(0.),e)); float g1=smoothstep(.2,.9,s.a); c+=s.rgb*g1; ws+=g1; } } c/=ws;
        c+=texture2D(g,min(v*k,e2)).rgb*.22; vec2 e=v-.5; c*=1.-dot(e,e)*(.42+.30*sp); c=aces(c*expo); float y=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(y),c,1.10); c=mix(c,c*c*(3.-2.*c),.18); c=pow(max(c,0.),vec3(1./2.2)); c+=(ign(gl_FragCoord.xy+7.)-.5)/255.; gl_FragColor=vec4(c,1.); }`),this.pv=new It,this.vp=new It,this.first=!0}size(t,e){t=Math.max(8,t|0),e=Math.max(8,e|0),!(this.w===t&&this.h===e)&&(this.w=t,this.h=e,this.rt.setSize(t,e),this.a.setSize(t>>2,e>>2),this.b.setSize(t>>2,e>>2),this.view(this.k||1))}view(t){this.k=t;let e=this.vw=Math.max(8,Math.min(this.w,Math.round(this.w*t/8)*8)),n=this.vh=Math.max(8,Math.min(this.h,Math.round(this.h*e/this.w))),s=e===this.w,r=this.a;this.rt.viewport.set(0,0,e,n),this.rt.scissor.set(0,0,e,n),this.rt.scissorTest=!s;for(let a of[this.a,this.b])a.viewport.set(0,0,Math.ceil(e/this.w*r.width),Math.ceil(n/this.h*r.height));this.k2.set(e/this.w,n/this.h),this.edge.set(s?1:(e-1)/this.w,s?1:(n-1)/this.h),this.edge2.set(s?1:(e-3)/this.w,s?1:(n-3)/this.h)}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}cut(){this.first=!0}render(t,e,n,s){let r=this.r;e.updateMatrixWorld(),this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.first&&(this.pv.copy(this.vp),this.first=!1),r.setRenderTarget(this.rt),r.clear(),r.render(t,e),this.calls=r.info.render.calls,this.tris=r.info.render.triangles;let a=this.down.uniforms,o=this.blur.uniforms,l=this.fin.uniforms;a.t.value=this.rt.texture,a.p.value.set(1/this.w,1/this.h),this.pass(this.down,this.a);for(let c of[.9,2.2])o.t.value=this.a.texture,o.p.value.set(c/this.a.width,0),this.pass(this.blur,this.b),o.t.value=this.b.texture,o.p.value.set(0,c/this.a.height),this.pass(this.blur,this.a);l.t.value=this.rt.texture,l.d.value=this.rt.depthTexture,l.g.value=this.a.texture,l.inv.value.copy(this.vp).invert(),l.prev.value.copy(this.pv),l.amt.value=this.q==="low"?0:Math.min(1.1,.0105/Math.max(n,.004)),l.sp.value=s,this.pass(this.fin,null),this.pv.copy(this.vp)}};function Dm(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new we;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Nm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][d]);let p=Nm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Nm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new de(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let v=h.getComponent(d,p);o.setComponent(d+u,p,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function rf(i,t){if(t===Au)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===Vr||t===eo){let e=i.getIndex();if(e===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=e.count-2,s=[];if(t===Vr)for(let r=1;r<=n;r++)s.push(e.getX(0)),s.push(e.getX(r)),s.push(e.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(e.getX(r)),s.push(e.getX(r+1)),s.push(e.getX(r+2))):(s.push(e.getX(r+2)),s.push(e.getX(r+1)),s.push(e.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}function Um(i){let t=new Map,e=new Map,n=i.clone();return Fm(i,n,function(s,r){t.set(r,s),e.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=t.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return e.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Fm(i,t,e){e(i,t);for(let n=0;n<i.children.length;n++)Fm(i.children[n],t.children[n],e)}var $r=class extends ui{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new ff(e)}),this.register(function(e){return new df(e)}),this.register(function(e){return new pf(e)}),this.register(function(e){return new bf(e)}),this.register(function(e){return new wf(e)}),this.register(function(e){return new Tf(e)}),this.register(function(e){return new gf(e)}),this.register(function(e){return new xf(e)}),this.register(function(e){return new vf(e)}),this.register(function(e){return new _f(e)}),this.register(function(e){return new uf(e)}),this.register(function(e){return new yf(e)}),this.register(function(e){return new mf(e)}),this.register(function(e){return new Sf(e)}),this.register(function(e){return new Mf(e)}),this.register(function(e){return new cf(e)}),this.register(function(e){return new Lc(e,Kt.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Lc(e,Kt.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Ef(e)})}load(t,e,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Fi.extractUrlBase(t);a=Fi.resolveURL(c,this.path)}else a=Fi.extractUrlBase(t);this.manager.itemStart(t);let o=function(c){s?s(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new Nr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,a,function(h){e(h),r.manager.itemEnd(t)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r,a={},o={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Hm){try{a[Kt.KHR_BINARY_GLTF]=new Af(t)}catch(u){s&&s(u);return}r=JSON.parse(a[Kt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Df(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Kt.KHR_MATERIALS_UNLIT:a[u]=new hf;break;case Kt.KHR_DRACO_MESH_COMPRESSION:a[u]=new Rf(r,this.dracoLoader);break;case Kt.KHR_TEXTURE_TRANSFORM:a[u]=new Cf;break;case Kt.KHR_MESH_QUANTIZATION:a[u]=new If;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(t,e){let n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}};function PS(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}function Le(i,t,e){let n=i.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}var Kt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},cf=class{constructor(t){this.parser=t,this.name=Kt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,s=e.cache.get(n);if(s)return s;let r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],c,h=new _t(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],nn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Us(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ya(h),c.distance=u;break;case"spot":c=new qa(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),vi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),s=Promise.resolve(c),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(e.cache,o,l)})}},hf=class{constructor(){this.name=Kt.KHR_MATERIALS_UNLIT}getMaterialType(){return ke}extendParams(t,e,n){let s=[];t.color=new _t(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],nn),t.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,xe))}return Promise.all(s)}},uf=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let n=Le(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},ff=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Le(this.parser,t,this.name)!==null?He:null}extendMaterialParams(t,e){let n=Le(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Ut(r,r)}return Promise.all(s)}},df=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return Le(this.parser,t,this.name)!==null?He:null}extendMaterialParams(t,e){let n=Le(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},pf=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Le(this.parser,t,this.name)!==null?He:null}extendMaterialParams(t,e){let n=Le(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},mf=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Le(this.parser,t,this.name)!==null?He:null}extendMaterialParams(t,e){let n=Le(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},gf=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_SHEEN}getMaterialType(t){return Le(this.parser,t,this.name)!==null?He:null}extendMaterialParams(t,e){let n=Le(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];if(e.sheenColor=new _t(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],nn)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,xe)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},xf=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Le(this.parser,t,this.name)!==null?He:null}extendMaterialParams(t,e){let n=Le(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},vf=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_VOLUME}getMaterialType(t){return Le(this.parser,t,this.name)!==null?He:null}extendMaterialParams(t,e){let n=Le(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return e.attenuationColor=new _t().setRGB(r[0],r[1],r[2],nn),Promise.all(s)}},_f=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_IOR}getMaterialType(t){return Le(this.parser,t,this.name)!==null?He:null}extendMaterialParams(t,e){let n=Le(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},yf=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Le(this.parser,t,this.name)!==null?He:null}extendMaterialParams(t,e){let n=Le(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return e.specularColor=new _t().setRGB(r[0],r[1],r[2],nn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,xe)),Promise.all(s)}},Mf=class{constructor(t){this.parser=t,this.name=Kt.EXT_MATERIALS_BUMP}getMaterialType(t){return Le(this.parser,t,this.name)!==null?He:null}extendMaterialParams(t,e){let n=Le(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(s)}},Sf=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Le(this.parser,t,this.name)!==null?He:null}extendMaterialParams(t,e){let n=Le(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},bf=class{constructor(t){this.parser=t,this.name=Kt.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,a)}},wf=class{constructor(t){this.parser=t,this.name=Kt.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let a=r.extensions[e],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(t,a.source,l)}},Tf=class{constructor(t){this.parser=t,this.name=Kt.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let a=r.extensions[e],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(t,a.source,l)}},Lc=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},Ef=class{constructor(t){this.name=Kt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=e.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Jn.TRIANGLES&&c.mode!==Jn.TRIANGLE_STRIP&&c.mode!==Jn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let v=new It,g=new X,m=new Ue,y=new X(1,1,1),S=new Mn(p.geometry,p.material,d);for(let b=0;b<d;b++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,b),l.SCALE&&y.fromBufferAttribute(l.SCALE,b),S.setMatrixAt(b,v.compose(g,m,y));let M=null;for(let b in l)if(b==="_COLOR_0"){let _=l[b];S.instanceColor=new Xe(_.array,_.itemSize,_.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(M===null){let x=S.geometry;M=new we,M.name=x.name;for(let w in x.attributes)M.setAttribute(w,x.attributes[w]);for(let w in x.morphAttributes)M.morphAttributes[w]=x.morphAttributes[w];x.index!==null&&M.setIndex(x.index),M.morphTargetsRelative=x.morphTargetsRelative;for(let w of x.groups)M.addGroup(w.start,w.count,w.materialIndex);x.boundingBox!==null&&(M.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(M.boundingSphere=x.boundingSphere.clone()),M.drawRange.start=x.drawRange.start,M.drawRange.count=x.drawRange.count,M.userData=Object.assign({},x.userData),S.geometry=M}let _=l[b];M.setAttribute(b,new Xe(_.array,_.itemSize,_.normalized))}Ee.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),f.push(S)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Hm="glTF",co=12,Om={JSON:1313821514,BIN:5130562},Af=class{constructor(t){this.name=Kt.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,co),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Hm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-co,r=new DataView(t,co),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Om.JSON){let c=new Uint8Array(t,co+a,o);this.content=n.decode(c)}else if(l===Om.BIN){let c=co+a;this.body=t.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Rf=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Kt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Lf[h]||h.toLowerCase();o[u]=a[h]}for(let h in t.attributes){let u=Lf[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[t.attributes[h]],f=Jr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let p in f.attributes){let v=f.attributes[p],g=l[p];g!==void 0&&(v.normalized=g)}u(f)},o,c,nn,d)})})}},Cf=class{constructor(){this.name=Kt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let n=Math.cos(t.rotation),s=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*s,t.offset.x,-t.repeat.x*s,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},If=class{constructor(){this.name=Kt.KHR_MESH_QUANTIZATION}},Nc=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let a=0;a!==s;a++)e[a]=n[r+a];return e}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-e,u=(n-e)/h,d=u*u,f=d*u,p=t*c,v=p-c,g=-2*f+3*d,m=f-d,y=1-g,S=m-d+u;for(let M=0;M!==o;M++){let b=a[v+M+o],_=a[v+M+l]*h,x=a[p+M+o],w=a[p+M]*h;r[M]=y*b+S*_+g*x+m*w}return r}},LS=new Ue,Pf=class extends Nc{interpolate_(t,e,n,s){let r=super.interpolate_(t,e,n,s);return LS.fromArray(r).normalize().toArray(r),r}},Jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Jr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Bm={9728:Be,9729:be,9984:Fl,9985:Hr,9986:ks,9987:In},zm={33071:qn,33648:vr,10497:Bn},af={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Lf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},hs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},NS={CUBICSPLINE:void 0,LINEAR:Rs,STEP:As},of={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function DS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new kn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:fi})),i.DefaultMaterial}function Xs(i,t,e){for(let n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function vi(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function US(i,t,e){let n=!1,s=!1,r=!1;for(let c=0,h=t.length;c<h;c++){let u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];if(n){let d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function FS(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function OS(i){let t,e=i.extensions&&i.extensions[Kt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+lf(e.attributes):t=i.indices+":"+lf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+lf(i.targets[n]);return t}function lf(i){let t="",e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function Nf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function BS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var zS=new It,Df=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new PS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Ns(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ka(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Nr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Xs(r,o,s),vi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){let a=e[s].joints;for(let o=0,l=a.length;o<l;o++)t[a[o]].isBone=!0}for(let s=0,r=t.length;s<r;s++){let a=t[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let s=t(e[n]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let s=0;s<e.length;s++){let r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Kt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Fi.resolveURL(e.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){let e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let a=af[s.type],o=Jr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new de(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=af[s.type],c=Jr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,v,g;if(f&&f!==u){let m=Math.floor(d/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,S=e.cache.get(y);S||(v=new c(o,m*f,s.count*f/h),S=new wr(v,f/h),e.cache.add(y,S)),g=new Tr(S,l,d%f/h,p)}else o===null?v=new c(s.count*l):v=new c(o,d,s.count*l),g=new de(v,l,p);if(s.sparse!==void 0){let m=af.SCALAR,y=Jr[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,b=new y(a[1],S,s.sparse.count*m),_=new c(a[2],M,s.sparse.count*l);o!==null&&(g=new de(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,w=b.length;x<w;x++){let C=b[x];if(g.setX(C,_[x*l]),l>=2&&g.setY(C,_[x*l+1]),l>=3&&g.setZ(C,_[x*l+2]),l>=4&&g.setW(C,_[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,a=e.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(t,r,o)}loadTextureImage(t,e,n){let s=this,r=this.json,a=r.textures[t],o=r.images[e],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Bm[d.magFilter]||be,h.minFilter=Bm[d.minFilter]||In,h.wrapS=zm[d.wrapS]||Bn,h.wrapT=zm[d.wrapT]||Bn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Be&&h.minFilter!==be,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(d=>d.clone());let a=s.images[t],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(e.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){e.parse(d,f,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let v=f;e.isImageBitmapLoader===!0&&(v=function(g){let m=new Ye(g);m.needsUpdate=!0,f(m)}),e.load(Fi.resolveURL(d,r.path),v,void 0,p)})})}let u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),vi(d,a),d.userData.mimeType=a.mimeType||BS(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[t]=u,u}assignTexture(t,e,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Kt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Kt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Kt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),t[e]=a,a})}assignFinalMaterial(t){let e=t.geometry,n=t.material,s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Rr,yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(t.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ar,yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return kn}loadMaterial(t){let e=this,n=this.json,s=this.extensions,r=n.materials[t],a,o={},l=r.extensions||{},c=[];if(l[Kt.KHR_MATERIALS_UNLIT]){let u=s[Kt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,e))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new _t(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],nn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(o,"map",u.baseColorTexture,xe)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,o)})))}r.doubleSided===!0&&(o.side=_e);let h=r.alphaMode||of.OPAQUE;if(h===of.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===of.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==ke&&(c.push(e.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ut(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==ke&&(c.push(e.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==ke){let u=r.emissiveFactor;o.emissive=new _t().setRGB(u[0],u[1],u[2],nn)}return r.emissiveTexture!==void 0&&a!==ke&&c.push(e.assignTexture(o,"emissiveMap",r.emissiveTexture,xe)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),vi(u,r),e.associations.set(u,{materials:t}),r.extensions&&Xs(s,u,r),u})}createUniqueName(t){let e=ge.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Kt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(l){return km(l,o,e)})}let a=[];for(let o=0,l=t.length;o<l;o++){let c=t[o],h=OS(c),u=s[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[Kt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=km(new we,c,e),c.mode===Jn.TRIANGLE_STRIP?d=d.then(f=>rf(f,eo)):c.mode===Jn.TRIANGLE_FAN&&(d=d.then(f=>rf(f,Vr))),s[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(t){let e=this,n=this.json,s=this.extensions,r=n.meshes[t],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?DS(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(e.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let v=h[f],g=a[f],m,y=c[f];if(g.mode===Jn.TRIANGLES||g.mode===Jn.TRIANGLE_STRIP||g.mode===Jn.TRIANGLE_FAN||g.mode===void 0){let S=r.isSkinnedMesh===!0,M=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");S&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=S&&M?new Ia(v,y):new Vt(v,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Jn.LINES)m=new La(v,y);else if(g.mode===Jn.LINE_STRIP)m=new Ps(v,y);else if(g.mode===Jn.LINE_LOOP)m=new Na(v,y);else if(g.mode===Jn.POINTS)m=new Da(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&FS(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),vi(m,r),g.extensions&&Xs(s,m,g),e.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return r.extensions&&Xs(s,u[0],r),u[0];let d=new ve;r.extensions&&Xs(s,d,r),e.associations.set(d,{meshes:t});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(t){let e,n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Oe(Mc.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new si(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),vi(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new It;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Pa(o,l)})}loadAnimation(t){let e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],p=s.samplers[f.sampler],v=f.target,g=v.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,y=s.parameters!==void 0?s.parameters[p.output]:p.output;v.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(p),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],v=u[3],g=u[4],m=[];for(let S=0,M=d.length;S<M;S++){let b=d[S],_=f[S],x=p[S],w=v[S],C=g[S];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let T=n._createAnimationTracks(b,_,x,w,C);if(T)for(let L=0;L<T.length;L++)m.push(T[L])}let y=new Lr(r,void 0,m);return vi(y,s),y})}createNodeMesh(t){let e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(t){let e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,zS)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new X().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){o.push(c)}),this.nodeCache[t]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Er:c.length>1?h=new ve:c.length===1?h=c[0]:h=new Ee,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),vi(h,r),r.extensions&&Xs(n,h,r),r.matrix!==void 0){let u=new It;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],s=this,r=new ve;n.name&&(r.name=s.createUniqueName(n.name)),vi(r,n),n.extensions&&Xs(e,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(Um(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof yn||d instanceof Ye)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(t,e,n,s,r){let a=[],o=t.name?t.name:t.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}hs[r.path]===hs.weights?(c(t),t.isGroup&&t.children.forEach(c)):l.push(o);let h;switch(hs[r.path]){case hs.weights:h=Ni;break;case hs.rotation:h=hi;break;case hs.translation:case hs.scale:h=Ui;break;default:n.itemSize===1?h=Ni:h=Ui;break}let u=s.interpolation!==void 0?NS[s.interpolation]:Rs,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let v=new h(l[f]+"."+hs[r.path],e.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Nf(e.constructor),s=new Float32Array(e.length);for(let r=0,a=e.length;r<a;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let s=this instanceof hi?Pf:Nc;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function kS(i,t,e){let n=t.attributes,s=new zn;if(n.POSITION!==void 0){let o=e.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new X(l[0],l[1],l[2]),new X(c[0],c[1],c[2])),o.normalized){let h=Nf(Jr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let o=new X,l=new X;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=e.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let v=Nf(Jr[d.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new dn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function km(i,t,e){let n=t.attributes,s=[];function r(a,o){return e.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Lf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(t.indices!==void 0&&!i.index){let a=e.getDependency("accessor",t.indices).then(function(o){i.setIndex(o)});s.push(a)}return Yt.workingColorSpace!==nn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Yt.workingColorSpace}" not supported.`),vi(i,t),kS(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?US(i,t.targets,e):i})}var Gm=1024,Vm=482,Dc={C:[-.03,1.215,-.62,0,-.012,11.5,0,256,1024,226],L:[1.05,.985,.97,-.17,-.035,17,0,0,512,256],R:[-1.05,.985,.97,.17,-.035,17,512,0,512,256]},Wm=[[[]],[["C"],["L"],["C"],["R"]],[["C","L"],["C","R"]],[["C","L","R"]]],Uc=class{constructor(t){this.rt=new ze(Gm,Vm,{type:Ke,samples:t==="low"?0:2}),this.rt.scissorTest=!0,this.n=0,this.mode=1,this.cam={};for(let e in Dc){let n=Dc[e];(this.cam[e]=new Oe(n[5],n[8]/n[9],.12,9e3)).layers.set(0)}this.e=new fn(0,0,0,"YXZ"),this.q=new Ue,this.calls=0,this.mat=cs(new ke({map:this.rt.texture,color:new _t(.84,.87,.89),fog:!1}))}bind(t,e){let n=Dc[e],s=t.geometry.attributes.uv;for(let r=0;r<s.count;r++)s.setXY(r,(n[6]+s.getX(r)*n[8])/Gm,(n[7]+(1-s.getY(r))*n[9])/Vm);t.material=this.mat,t.castShadow=!1}render(t,e,n,s,r){let a=s.map(l=>l.visible),o=t.shadowMap.autoUpdate;s.forEach(l=>{l.visible=!1}),t.shadowMap.autoUpdate=!1,r.mirror(!0),this.n++,this.calls=0;for(let l of this.first?["C","L","R"]:Wm[this.mode][this.n%Wm[this.mode].length]){let c=Dc[l],h=this.cam[l];h.position.set(c[0],c[1],c[2]).applyMatrix4(n.matrixWorld),this.e.set(c[4],c[3],0),n.getWorldQuaternion(h.quaternion).multiply(this.q.setFromEuler(this.e)),h.updateMatrixWorld(),this.rt.viewport.set(c[6],c[7],c[8],c[9]),this.rt.scissor.copy(this.rt.viewport),t.setRenderTarget(this.rt),t.clear(),t.render(e,h),this.calls+=t.info.render.calls}this.first=!1,r.mirror(!1),t.shadowMap.autoUpdate=o,s.forEach((l,c)=>{l.visible=a[c]})}};function ho(i,t){let e=new Map;i.updateMatrix(),i.traverse(s=>{if(!s.isMesh)return;let r=s.geometry;for(let l of Object.keys(r.attributes))/^color_/.test(l)&&(r.setAttribute("color",r.attributes[l]),r.deleteAttribute(l));r.attributes.color||r.setAttribute("color",new de(new Float32Array(r.attributes.position.count*3).fill(1),3));let a=t(s.material.name.split(".")[0]),o=a.uuid+Object.keys(r.attributes).sort();e.has(o)||e.set(o,[a,[]]),e.get(o)[1].push(r)});let n=new ve;n.name=i.name,n.position.copy(i.position),n.quaternion.copy(i.quaternion);for(let[s,r]of e.values()){let a=new Vt(r.length>1?Dm(r):r[0],s);a.receiveShadow=!0,a.castShadow=!s.transparent,n.add(a)}return n}var Ff=(i,t,e={})=>({map:i,normalMap:t,normalScale:new Ut(1,1),vertexColors:!0,roughness:.34,metalness:.12,clearcoat:1,clearcoatRoughness:.045,envMapIntensity:1.55,side:_e,...e}),qs=i=>(i.flipY=!1,i),Xm=-.35,Uf=12,Fc=class{async load(t,e){let n=await new $r().loadAsync("car.glb?v=20270102a"),s=qs(Zt("livery.jpg",!0,!1)),r=qs(Zt("gaps_sedan.png",!1,!1)),a=Zt("carbon.jpg"),o=Zt("flock.jpg"),l=Zt("cloth.jpg"),c=Zt("grille.jpg"),h=qs(Zt("tyrewall.jpg",!0,!1)),u=qs(Zt("panel.jpg",!0,!1)),d=O=>cs(new He({vertexColors:!0,...O})),f=O=>cs(new kn({vertexColors:!0,...O})),p=this.M={paint:d(Ff(s,r)),glass:new He({color:658961,roughness:.05,transparent:!0,opacity:.62,envMapIntensity:2.2}),lens:new He({color:14674158,roughness:.04,transparent:!0,opacity:.16,envMapIntensity:2.6,clearcoat:1}),dark:f({color:723981,roughness:.72}),carbon:d({map:a,color:10132898,roughness:.4,clearcoat:.8,clearcoatRoughness:.16}),grille:f({map:c,color:10132122,roughness:.6,metalness:.3}),lamp:f({color:16777215,emissive:15397631,emissiveIntensity:3.4,roughness:.2,vertexColors:!1}),tail:d({color:5899782,emissive:16716808,emissiveIntensity:.35,roughness:.22,clearcoat:1,vertexColors:!1}),metal:f({color:10132639,metalness:1,roughness:.32}),chrome:f({color:15001320,metalness:1,roughness:.12,envMapIntensity:1.5}),tyre:f({map:h,color:14211288,roughness:.84}),rim:f({color:6251625,metalness:.9,roughness:.27,envMapIntensity:1.7}),cage:f({color:9278102,roughness:.45}),flock:f({map:o,color:2895152,roughness:.95}),seat:f({color:1316120,roughness:.92}),red:d({color:11736332,roughness:.35,clearcoat:.6}),orange:d({color:14710298,roughness:.45,clearcoat:.4}),glove:f({map:l,color:14999506,roughness:.85}),gloved:f({color:1513499,roughness:.9}),suit:f({map:l,color:2909810,roughness:.92}),suede:f({map:o,color:2303015,roughness:.97}),foam:f({map:l,color:2771590,roughness:.95}),caliper:d({color:14710298,roughness:.4,clearcoat:.7}),mirror:f({color:13161176,metalness:1,roughness:.06,vertexColors:!1})};p.pside=p.ptop=p.pfront=p.prear=p.paint,p.rubber=p.dark;let v={};for(let[O,W,nt]of[["carbon",.42,{color:new _t(9409175),clearcoatRoughness:.3}],["flock",.6,{color:new _t(5000787)}],["dark",.4],["metal",.55,{color:new _t(7172211),roughness:.5}],["chrome",.6,{color:new _t(11119791),roughness:.3}],["cage",.6,{color:new _t(11120306)}],["red",.5],["orange",.5],["suede",.5,{color:new _t(3882305)}],["foam",.5],["glove",.7],["gloved",.6,{color:new _t(2369066)}],["suit",.7],["lamp",1,{emissiveIntensity:.5}],["seat",.4]]){let rt=v[O]=cs(p[O].clone());rt.envMapIntensity=W,Object.assign(rt,nt||{})}this.cv=document.createElement("canvas"),this.cv.width=1024,this.cv.height=294,this.cg=this.cv.getContext("2d"),this.ct=new Kn(this.cv),this.ct.colorSpace=xe,this.ct.flipY=!1,this.ct.anisotropy=4;let g=f({color:131843,emissive:16777215,emissiveMap:this.ct,emissiveIntensity:1.25,roughness:.25,envMapIntensity:.4,vertexColors:!1}),m=f({map:u,color:16777215,emissive:16777215,emissiveMap:u,emissiveIntensity:.1,roughness:.6,envMapIntensity:.4,vertexColors:!1}),y=this.root=new ve,S=this.body=new ve;y.add(S),y.rotation.order=S.rotation.order="YXZ";let M=O=>n.scene.getObjectByName(O),b=O=>ho(M(O),W=>p[W]||p.dark),_=O=>ho(M(O),W=>v[W]||p[W]||p.dark);for(let O of["paint","trim","glass","driver","simple"])S.add(this[O]=b(O));for(let O of["inside","cockpit","steer","fore","upper"])S.add(this[O]=_(O));this.screen=ho(M("screen"),()=>g),this.panel=ho(M("panel"),()=>m),S.add(this.screen,this.panel);for(let O of this.paint.children)O.material===p.flock&&(O.material=cs(v.flock.clone()),O.material.color.set(9146004));for(let O of["carbon","red","orange"]){let W=v[O],nt=f({map:W.map,color:W.color,roughness:W.roughness*.85});nt.envMapIntensity=W.envMapIntensity;for(let rt of[this.inside,this.cockpit,this.steer,this.fore,this.upper])for(let q of rt.children)q.material===W&&(q.material=nt)}this.mirrors=new Uc(e),this.glassM={};for(let O of["C","L","R"]){let W=this.glassM[O]=ho(M("mirror"+O),()=>p.mirror);S.add(W),this.mirrors.bind(W.children[0],O)}this.led=new Mn(new rs(.0052,12,8),cs(new ke),Uf);let x=new It;this.ledC=new _t;for(let O=0;O<Uf;O++)this.led.setMatrixAt(O,x.makeTranslation(Xm+(5.5-O)*.0238,1.0105,.704)),this.led.setColorAt(O,this.ledC.set(1118481));this.led.frustumCulled=!1,S.add(this.led),this.arms=[1,-1].map(O=>{let W=O>0?this.fore:this.fore.clone(),nt=O>0?this.upper:this.upper.clone();return O<0&&S.add(W,nt),{s:O,f:W,u:nt,w:new X}}),this.inOnly=[this.cockpit,this.steer,this.screen,this.panel,this.led,this.glassM.C,...this.arms.flatMap(O=>[O.f,O.u])],this.outOnly=[this.driver,this.simple,this.glass],this.inn=null,this.cockpit_(!1);let w=b("wheel"),C=b("caliper");this.wheels=[];for(let[O,W]of[[.835,1.44],[-.835,1.44],[.835,-1.38],[-.835,-1.38]]){let nt=new ve,rt=new ve,q=w.clone(),tt=C.clone();O<0&&(q.rotation.y=Math.PI,tt.rotation.y=Math.PI),rt.add(q),nt.add(rt,tt),nt.position.set(O,.335,W),y.add(nt),this.wheels.push({h:nt,s:rt,x:O})}this.info={},this.swing(0),y.traverse(O=>{O.isMesh&&!O.material.transparent&&(O.renderOrder=-1)});let T=document.createElement("canvas");T.width=T.height=128;let L=T.getContext("2d");L.filter="blur(9px)",L.fillStyle="#000",L.fillRect(26,18,76,92),this.ao=new Vt(new Sn(2.9,6.4).rotateX(-Math.PI/2),new ke({map:new Kn(T),transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),this.ao.renderOrder=1,y.add(this.ao),t.add(y);let P=this.N=150,D=new as,R=new Sn(1,1);D.index=R.index,D.setAttribute("position",R.attributes.position),D.setAttribute("uv",R.attributes.uv),this.pA=new Xe(new Float32Array(P*4),4),this.pB=new Xe(new Float32Array(P*4),4),D.setAttribute("aA",this.pA),D.setAttribute("aB",this.pB),D.instanceCount=P,this.puffs=Array.from({length:P},()=>({t:9,l:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:1,c:0,a:0,r:0})),this.pi=0;let U=new Vt(D,new tn({transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 aA,aB; varying vec2 u; varying vec4 b; void main(){ u=uv; b=aB; vec4 p=viewMatrix*vec4(aA.xyz,1.); float c=cos(aB.y),s=sin(aB.y); p.xy+=mat2(c,s,-s,c)*position.xy*aA.w; gl_Position=projectionMatrix*p; }",fragmentShader:`varying vec2 u; varying vec4 b; float h(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5); }
      float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      void main(){ vec2 q=u*2.-1.; float r=dot(q,q), a=smoothstep(1.,.0,r)*(.45+.75*n(u*4.+b.y*9.))*b.x; if(a<.004) discard; gl_FragColor=vec4(mix(vec3(.80,.81,.83),vec3(.62,.49,.34),b.z)*(.82+.25*u.y),a); }`}));U.frustumCulled=!1,U.renderOrder=20,t.add(U);let B=this.S=700,z=new we,H=[];this.sp=new de(new Float32Array(B*12),3),this.sa=new de(new Float32Array(B*4),1);for(let O=0;O<B;O++)H.push(O*4,O*4+1,O*4+2,O*4+1,O*4+3,O*4+2);z.setAttribute("position",this.sp),z.setAttribute("a",this.sa),z.setIndex(H);let G=new Vt(z,new tn({transparent:!0,depthWrite:!1,side:_e,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:"attribute float a; varying float k; void main(){ k=a; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:"varying float k; void main(){ gl_FragColor=vec4(.02,.02,.022,k); }"}));G.frustumCulled=!1,G.renderOrder=2,t.add(G),this.si=0,this.lastW=[null,null,null,null],this.dashT=0}puff(t,e,n,s,r,a,o,l,c){this.pi=(this.pi+1)%this.N,Object.assign(this.puffs[this.pi],{t:0,l:o,x:t,y:e,z:n,vx:s,vy:.5+Math.random()*.6,vz:r,s:a,c:l,a:c,r:Math.random()*6.28})}cockpit_(t){if(this.inn===t)return;this.inn=t;for(let n of this.inOnly)n.visible=t;for(let n of this.outOnly)n.visible=!t;let e=t?this.mirrors.mat:this.M.mirror;this.glassM.L.children[0].material=this.glassM.R.children[0].material=e,this.mirrors.first=!0}swing(t){this.steer.rotation.z=-t*3.4,this.steer.updateMatrix();for(let e of this.arms){let n=e.w.set(e.s*.1875,-.027,-.122).applyMatrix4(this.steer.matrix),s=Xm+e.s*.205,r=.9,a=-.08,o=.268,l=.3,c=HS.set(s-n.x,r-n.y,a-n.z),h=Math.min(c.length(),o+l-.004);c.normalize();let u=(o*o-l*l+h*h)/(2*h),d=Math.sqrt(Math.max(0,o*o-u*u)),f=GS.set(e.s*.75,-1,-.15);f.addScaledVector(c,-f.dot(c)).normalize();let p=VS.copy(n).addScaledVector(c,u).addScaledVector(f,d);e.f.position.copy(n),e.f.quaternion.setFromUnitVectors(Ym,qm.copy(p).sub(n).normalize()),e.u.position.copy(p),e.u.quaternion.setFromUnitVectors(Ym,qm.set(s,r,a).sub(p).normalize())}}reflect(t,e){this.inn&&this.mirrors.render(t,e.scene,this.body,[this.cockpit,this.steer,this.screen,this.panel,this.led,this.glassM.C,this.glassM.L,this.glassM.R,...this.arms.flatMap(n=>[n.f,n.u])],e)}update(t,e,n){this.root.position.set(t.x,t.y,t.z),this.root.rotation.set(-t.pitch,t.yaw,t.roll),this.body.rotation.set(-t.dive,0,-t.lean),this.inn&&(this.swing(t.steer),this.shift(t)),this.M.tail.emissiveIntensity=n?5.5:.35;for(let h=0;h<4;h++){let u=this.wheels[h];u.h.rotation.y=h<2?t.steer:0,u.s.rotation.x=t.wheelA%6.28318;let d=t.wheels[h].y-t.y-(h<2?1.33:-1.49)*Math.tan(t.pitch)-(u.x>0?.82:-.82)*Math.tan(t.roll);u.h.position.y=.335+Math.max(-.06,Math.min(.05,d))*.8}let s=t.speed,r=Math.sin(t.yaw),a=Math.cos(t.yaw),o=r*t.vx+a*t.vy,l=a*t.vx-r*t.vy,c=!1;for(let h=0;h<4;h++){let u=h<2?1.44:-1.38,d=h&1?-.835:.835,f=t.x+r*u+a*d,p=t.z+a*u-r*d,v=t.wheels[h],g=h<2?Math.max(t.slipF-1.15,t.lock*.8):t.slipR-1.05,m=v.y+.012,y=v.type<2,S=y?Math.min(.62,Math.max(0,g)*.75):0;if(S>.05&&s>4&&t.air<.05){let M=this.lastW[h];if(!M)this.lastW[h]={x:f,y:m,z:p,k:0};else if(Math.hypot(M.x-f,M.z-p)>.32){let b=f-M.x,_=p-M.z,x=Math.hypot(b,_),w=_/x*.13,C=-b/x*.13;x<4&&(this.si=(this.si+1)%this.S,this.sp.array.set([M.x+w,M.y,M.z+C,M.x-w,M.y,M.z-C,f+w,m,p+C,f-w,m,p-C],this.si*12),this.sa.array.set([M.k,M.k,S,S],this.si*4),c=!0),this.lastW[h]={x:f,y:m,z:p,k:S}}g>.35&&Math.random()<e*34&&this.puff(f,m+.2,p,o*.25,l*.25,.8,.9+Math.random()*.7,0,Math.min(.34,g*.22))}else this.lastW[h]=null;!y&&s>5&&Math.random()<e*Math.min(40,s*(v.type===3?1.3:.5))&&this.puff(f,m+.15,p,o*.35+(Math.random()-.5)*3,l*.35+(Math.random()-.5)*3,v.type===3?1.3:.9,.8+Math.random()*.8,1,v.type===3?.5:.28)}c&&(this.sp.needsUpdate=this.sa.needsUpdate=!0);for(let h=0;h<this.N;h++){let u=this.puffs[h],d=this.pA.array,f=this.pB.array;u.t+=e;let p=u.t/u.l;if(p>=1){d[h*4+3]=0,f[h*4]=0;continue}u.x+=u.vx*e,u.y+=u.vy*e,u.z+=u.vz*e,u.vx*=1-1.6*e,u.vz*=1-1.6*e,d.set([u.x,u.y,u.z,u.s*(1+p*3.2)],h*4),f.set([u.a*(1-p)*Math.min(1,p*8),u.r+u.t*.4,u.c,0],h*4)}this.pA.needsUpdate=this.pB.needsUpdate=!0,this.ao.position.y=.03-Math.max(0,t.y-(t.yg0??t.y)),this.dashT-=e,this.inn&&this.dashT<=0&&(this.dashT=.06,this.dash(t))}shift(t){let e=t.rpm/7600,n=e>.965&&t.gear<6,s=n&&performance.now()%130<65;for(let r=0;r<Uf;r++){let a=n?s:e>.6+r*.031;this.ledC.setRGB(...a?n?[.5,.9,6]:r<5?[.15,3.4,.5]:r<9?[4.6,2.1,.1]:[5.5,.22,.1]:[.02,.02,.022]),this.led.setColorAt(r,this.ledC)}this.led.instanceColor.needsUpdate=!0}dash(t){let e=this.cg,n='"Helvetica Neue",Arial',s=(l,c,h,u,d,f="left")=>{e.textAlign=f,e.font=u+" "+n,e.fillStyle=d,e.fillText(l,c,h)},r=this.info,a=l=>30+l/8e3*964;e.fillStyle="#04070a",e.fillRect(0,0,1024,294),e.fillStyle="#16222a",e.fillRect(30,40,964,40),e.fillStyle="#5a1510",e.fillRect(a(7300),40,a(8e3)-a(7300),40);let o=Math.min(8e3,t.rpm);e.fillStyle=o>7300?"#ff3a22":o>6400?"#f6a822":"#35d8b2",e.fillRect(30,40,a(o)-30,40),e.fillStyle="#04070a";for(let l=0;l<=80;l++)e.fillRect(30+l*12.05,40,2,40);e.fillStyle="#fff",e.fillRect(a(o)-3,34,6,52);for(let l=0;l<=8;l++)s(l,Math.max(38,Math.min(986,a(l*1e3))),30,"700 26px",l>7?"#ff6a55":"#aebac0","center");e.fillStyle="#e08a20",e.fillRect(412,98,200,180),s(t.rev?"R":t.speed<.5&&t.input.throttle<.05?"N":t.gear,512,254,"800 190px","#04070a","center"),s(Math.round(Math.abs(t.kmh)),268,206,"800 128px","#f4f4ec","right"),s("km/h",284,206,"600 34px","#8fa3aa"),s(Math.round(t.rpm/50)*50,268,268,"700 44px","#aebac0","right"),s("rpm",284,268,"600 30px","#8fa3aa"),[[r.a,r.av],[r.b,r.bv],[r.c,r.cv]].forEach(([l,c],h)=>{l!=null&&(s(l,640,140+h*62,"600 32px","#8fa3aa"),s(c,994,142+h*62,"700 50px","#f4f4ec","right"))}),this.ct.needsUpdate=!0}},HS=new X,GS=new X,VS=new X,qm=new X,Ym=new X(0,0,-1);var jr=[1900,3900,6600],Oc=class{start(){if(this.ac){this.ac.resume();return}let t=this.ac=new AudioContext,e=this.out=t.createGain(),n=t.createDynamicsCompressor(),s=t.sampleRate;n.threshold.value=-14,n.ratio.value=5,e.gain.value=this.mute?0:.8,e.connect(n).connect(t.destination);let r=this.nb=t.createBuffer(1,s*3,s);{let u=r.getChannelData(0),d=0;for(let f=0;f<u.length;f++)d=d*.4+(Math.random()*2-1)*.6,u[f]=d}let a=(u,d)=>{let f=Math.round(120/u*s),p=12,v=t.createBuffer(1,f*p,s),g=v.getChannelData(0),m=[0,.118,.25,.386,.5,.632,.75,.868],y=[1,.72,.92,.8,1,.7,.95,.78];for(let M=0;M<p;M++)for(let b=0;b<8;b++){let _=Math.floor((M+m[b])*f),x=y[b]*(.92+Math.random()*.16),w=d?150:230,C=(d?118:88)*(1+(b&1)*.13),T=Math.min(f*1.3,s*.035);for(let L=0;L<T;L++){let P=L/s,D=Math.exp(-P*w)*Math.min(1,L/9);g[(_+L)%g.length]+=x*D*(Math.sin(6.283*C*P+4*Math.exp(-P*420))+(d?.55:.22)*Math.sin(6.283*C*2.7*P)+(d?.5:.3)*(Math.random()*2-1)*Math.exp(-P*480))}}let S=0;for(let M of g)S=Math.max(S,Math.abs(M));for(let M=0;M<g.length;M++)g[M]=Math.tanh(g[M]/S*(d?2.1:1.3))*.7;return v},o=(u,d,f,p)=>{let v=t.createBiquadFilter();return v.type=u,v.frequency.value=d,f&&(v.Q.value=f),p&&(v.gain.value=p),v};this.eng=t.createGain(),this.eng.gain.value=0,this.lp=o("lowpass",2400),this.eng.connect(o("peaking",210,.9,5)).connect(o("peaking",1150,1,4)).connect(this.lp).connect(e),this.L=jr.flatMap(u=>[1,0].map(d=>{let f=t.createBufferSource(),p=t.createGain();return f.buffer=a(u,d),f.loop=!0,p.gain.value=0,f.connect(p).connect(this.eng),f.start(),{s:f,g:p,rpm:u,load:d}}));let l=(u,d,f)=>{let p=t.createBufferSource(),v=o(u,d,f),g=t.createGain();return p.buffer=r,p.loop=!0,g.gain.value=0,p.connect(v).connect(g).connect(e),p.start(0,Math.random()*2),{b:v,g}};this.wind=l("bandpass",700,.5),this.roll=l("lowpass",260,.7),this.skid=l("bandpass",980,7),this.skid2=l("bandpass",1480,9),this.dirt=l("lowpass",900,.5),this.scr=l("bandpass",2300,1.2);let c=this.wo=t.createOscillator(),h=this.whine=t.createGain();c.type="sawtooth",h.gain.value=0,c.connect(o("bandpass",1600,1.4)).connect(h).connect(e),c.start()}set(t){this.mute=!t,this.ac&&this.out.gain.setTargetAtTime(t?.8:0,this.ac.currentTime,.05)}hush(t){this.ac&&this.out.gain.setTargetAtTime(t||this.mute?0:.8,this.ac.currentTime,.08)}burst(t,e,n,s="lowpass"){let r=this.ac;if(!r)return;let a=r.createBufferSource(),o=r.createBiquadFilter(),l=r.createGain(),c=r.currentTime;a.buffer=this.nb,o.type=s,o.frequency.value=t,l.gain.setValueAtTime(e,c),l.gain.exponentialRampToValueAtTime(.001,c+n),a.connect(o).connect(l).connect(this.out),a.start(c,Math.random()*2,n+.05)}beep(t,e=.12){let n=this.ac;if(!n)return;let s=n.createOscillator(),r=n.createGain(),a=n.currentTime;s.frequency.value=t,r.gain.setValueAtTime(.12,a),r.gain.exponentialRampToValueAtTime(.001,a+e),s.connect(r).connect(this.out),s.start(),s.stop(a+e)}rivals(t,e,n,s){let r=this.ac;if(!r||!this.L)return;this.V??=[0,1,2].map(c=>{let h=r.createBufferSource(),u=r.createBiquadFilter(),d=r.createStereoPanner(),f=r.createGain();return h.buffer=this.L[2].s.buffer,h.loop=!0,u.type="lowpass",f.gain.value=0,h.connect(u).connect(d).connect(f).connect(this.out),h.start(0,c*.13),{s:h,b:u,p:d,g:f}});let a=r.currentTime,o=(c,h,u=.06)=>c.setTargetAtTime(h,a,u),l=t.filter(c=>!c.me&&c.dist<140).sort((c,h)=>c.dist-h.dist);this.V.forEach((c,h)=>{let u=l[h];if(!u)return o(c.g.gain,0,.1);let d=u.car,f=Math.max(3,u.dist),p=((d.x-e.x)*n.x+(d.z-e.z)*n.z)/f;o(c.s.playbackRate,d.rpm/3900*(1+(u.num%7-3)*.012),.03),o(c.g.gain,Math.min(.34,2.6/f)*(.45+.55*d.input.throttle)*(s?.6:1)),o(c.b.frequency,600+26e3/(f+8)),o(c.p.pan,Math.max(-.8,Math.min(.8,p)))})}quiet(){this.V?.forEach(t=>t.g.gain.setTargetAtTime(0,this.ac.currentTime,.05))}update(t,e,n){if(!this.ac)return;let s=this.ac.currentTime,r=(d,f,p=.03)=>d.setTargetAtTime(f,s,p),a=t.speed,o=t.rpm;this.th=(this.th||0)+((t.cut>0?0:t.input.throttle)-(this.th||0))*Math.min(1,e*14);let l=jr.map((d,f)=>o<d?f?Math.max(0,(o-jr[f-1])/(d-jr[f-1])):1:f<2?Math.max(0,(jr[f+1]-o)/(jr[f+1]-d)):1);this.L.forEach((d,f)=>{r(d.s.playbackRate,o/d.rpm,.015),r(d.g.gain,Math.sqrt(l[f>>1])*(d.load?.1+.9*this.th:.62*(1-this.th*.85)),.025)}),r(this.eng.gain,.34+.16*this.th),r(this.lp.frequency,(n?1500:2300)+this.th*2600+o*.25),r(this.wo.frequency,180+Math.abs(t.vx)*21),r(this.whine.gain,(n?.045:.012)*Math.min(1,a/25)),r(this.wind.g.gain,Math.min(.42,a*a*62e-6)*(n?.7:1)),r(this.wind.b.frequency,450+a*13),r(this.roll.g.gain,Math.min(.35,a*.006));let c=t.wheels.reduce((d,f)=>d+(f.type>1?.25:0),0),h=t.wheels.some(d=>d.type===1),u=t.air>.05||c>.6||a<5?0:Math.max(0,t.slipF-.92,t.slipR-.92,t.lock*.5);r(this.skid.g.gain,Math.min(.5,u*.8),.05),r(this.skid2.g.gain,Math.min(.24,u*.4),.05),r(this.skid.b.frequency,860+a*4+Math.sin(s*9)*30),r(this.dirt.g.gain,Math.min(.7,c*a*.03)+(h?Math.min(.4,a*.012):0)),r(this.dirt.b.frequency,h&&c<.3?210:900),r(this.scr.g.gain,t.scrape>.3&&a>2?Math.min(.4,a*.012):0),t.shifted&&(t.shifted>0?this.burst(380,.5,.09):this.burst(900,.22,.07),t.shifted=0),t.hit>1.2&&(this.burst(240,Math.min(1.4,t.hit*.13),.32),this.burst(2600,Math.min(.5,t.hit*.05),.18,"bandpass"))}};var bn={A:0,B:1,X:2,Y:3,LB:4,RB:5,LT:6,RT:7,VIEW:8,START:9,LS:10,RS:11,UP:12,DOWN:13,LEFT:14,RIGHT:15},Ys=16,Qr=.15,Of=.06,WS=.5,XS=.3,qS=300,Hc=new Uint8Array(Ys),Bc=new Uint8Array(Ys),Gc=new Uint8Array(Ys),Vc=new Uint16Array(Ys),wt={known:0,active:!1,seen:!1,index:-1,id:"",mapping:"",gp:null,lx:0,ly:0,rx:0,ry:0,lt:0,rt:0,usingPad:!1,onEvent:null,onDevice:null},zc=0,kc=!1,Km=-1e9;function Jm(){Hc.fill(0),Bc.fill(0),Gc.fill(0),Vc.fill(0),wt.lx=0,wt.ly=0,wt.rx=0,wt.ry=0,wt.lt=0,wt.rt=0,wt.active=!1,wt.gp=null}function uo(i){wt.usingPad!==i&&(wt.usingPad=i,wt.onDevice&&wt.onDevice(i))}function $m(){uo(!0)}window.addEventListener("keydown",()=>uo(!1));window.addEventListener("mousedown",()=>uo(!1));window.addEventListener("gamepadconnected",i=>{let t=i.gamepad;wt.known++,wt.seen=!0,zc=0,t&&t.mapping!=="standard"&&(wt.id=t.id||"?",wt.mapping=t.mapping||"(none)"),wt.onEvent&&wt.onEvent(t&&t.mapping==="standard"?"connected":"nonstandard",t?t.id:"")});window.addEventListener("gamepaddisconnected",i=>{let t=i.gamepad;wt.known=Math.max(0,wt.known-1),t&&t.index===wt.index&&(wt.index=-1,wt.id="",wt.mapping="",Jm()),wt.onEvent&&wt.onEvent("disconnected",t?t.id:""),uo(!1)});function YS(i,t){let e=Math.sqrt(i*i+t*t);if(!(e>Qr))return 0;let n=Math.min(1,(e-Qr)/(1-Qr));return n*(.55+.45*n)/e}function KS(i,t){let e=Math.sqrt(i*i+t*t);if(!(e>Qr))return 0;let n=Math.min(1,(e-Qr)/(1-Qr));return n*n*(.4+.6*n)/e}function Zm(i){return i>Of?Math.min(1,(i-Of)/(.98-Of)):0}function jm(i){for(let f=0;f<Ys;f++)Gc[f]=0;if(typeof navigator>"u"||!navigator.getGamepads)return;if(wt.known<=0&&wt.index<0){if(zc-=i,zc>0)return;zc=1}let t=null;try{t=navigator.getGamepads()}catch{return}if(!t)return;let e=wt.index>=0?t[wt.index]:null;if(!e||!e.connected||e.mapping!=="standard"){e=null,wt.index=-1;let f=null;for(let p=0;p<t.length;p++){let v=t[p];if(!(!v||!v.connected)){if(v.mapping==="standard"){e=v,wt.index=p;break}f||(f=v)}}if(!e){wt.active&&Jm(),f?(wt.seen=!0,wt.id=f.id||"?",wt.mapping=f.mapping||"(none)"):(wt.id="",wt.mapping="");return}wt.id=e.id||"controller",wt.mapping="standard",wt.seen=!0}wt.gp=e,wt.active=!0;let n=e.buttons,s=Math.min(Ys,n.length),r=!1;for(let f=0;f<Ys;f++){Bc[f]=Hc[f];let p=0;if(f<s){let v=n[f];if(f===bn.LT||f===bn.RT){let g=v.value;p=Bc[f]?g>XS?1:0:g>WS?1:0}else p=v.pressed?1:0}Hc[f]=p,p&&!Bc[f]&&!kc&&(Gc[f]=1,Vc[f]<60&&Vc[f]++,r=!0)}let a=e.axes,o=a.length>0?a[0]:0,l=a.length>1?a[1]:0,c=a.length>2?a[2]:0,h=a.length>3?a[3]:0,u=YS(o,l);wt.lx=o*u,wt.ly=l*u;let d=KS(c,h);if(wt.rx=c*d,wt.ry=h*d,wt.lt=s>bn.LT?Zm(n[bn.LT].value):0,wt.rt=s>bn.RT?Zm(n[bn.RT].value):0,kc){kc=!1;return}(r||Math.abs(wt.lx)+Math.abs(wt.ly)+Math.abs(wt.rx)+Math.abs(wt.ry)>.5||wt.lt>.4||wt.rt>.4)&&uo(!0)}function Bf(i){return Hc[i]===1}function Ks(i){return Gc[i]===1}function Wc(){kc=!0,Vc.fill(0)}function Qm(i,t,e){if(!wt.usingPad||!wt.gp)return;let n=performance.now();if(!(n-Km<qS)){Km=n;try{let s=wt.gp.vibrationActuator;if(!s||typeof s.playEffect!="function")return;let r=s.playEffect("dual-rumble",{startDelay:0,duration:e,strongMagnitude:i,weakMagnitude:t});r&&typeof r.catch=="function"&&r.catch(()=>{})}catch{}}}var Nn=(i,t,e)=>i<t?t:i>e?e:i,Zs=4.95,ZS=2.25,eg=1.12,_i=[{num:8,name:"Tess Quillby",team:"Quoll Electric",col:"#f2c81e"},{num:41,name:"Arlo Penhale",team:"Tin Shed Bakery",col:"#d8392b"},{num:63,name:"Mina Vostrel",team:"Lyrebird Audio",col:"#6d4bc4"},{num:15,name:"Dev Harrowgate",team:"Saltbush Solar",col:"#2f9bdc"},{num:77,name:"Bonnie Karst",team:"Galah Radio",col:"#ee7fa6"},{num:32,name:"Otis Wrenfield",team:"Numbat Plumbing",col:"#3fae5a"},{num:90,name:"Priya Lindqvale",team:"Bogong Boots",col:"#f4f4f0"},{num:54,name:"Hugo Tarrant",team:"Magpie Mowers",col:"#96d63c"}],Xc={..._i.find(i=>i.num===54),name:"Friend",team:"Magpie Mowers"},ki={easy:{pace:[.42,.33],power:[.8,.72],ease:.16,react:[.35,.8]},medium:{pace:[.7,.6],power:[.95,.89],ease:.03,react:[.2,.55]},hard:{pace:[.85,.78],power:[1,.98],ease:0,react:[.12,.32]}},Js=class extends Ws{constructor(t,e){super(t,e,ri);let n=t.n,s=r=>{let a=new Float32Array(n);for(let o=0;o<n;o++)a[o]=r*(t.hw[o]-1.5);return{u:a,v:this.profile(a)}};this.L=s(1),this.R=s(-1),this.off=0,this.side=0,this.hold=0,this.t0=Math.random()*99,this.stuck=0,this.form=1}think(t,e,n,s=1){let r=this.t,a=t.car,o=a.loc.s,l=r.length,c=Math.max(3,a.vx),h=r.at(r.hw,o),u=Math.min(r.at(r.wl,o+c*.5),r.at(r.wr,o+c*.5))-h<1.9,d=h-(u?1.45:eg),f=r.at(r.line,o),p=a.loc.u;this.t0+=n,this.hold-=n,this.form=s*(.985+.01*Math.sin(this.t0*.31)+.006*Math.sin(this.t0*.83+2));let v=f,g=99,m=null,y=1e9,S=-d,M=d,b=[],_=this.speedAt(o+c*.1,f+this.off)*this.form;for(let P of e){if(P===t||P.car.ghost>0)continue;let D=P.car.loc.s-o;if(D>l/2&&(D-=l),D<-l/2&&(D+=l),D<-14||D>70+c*c/13)continue;let R=P.car.loc.u,U=r.at(r.line,P.car.loc.s),B={o:P,d:D,u:R,v:P.car.vx,ln:U,lat:D<8?Math.abs(R-p):Math.min(Math.abs(R-U-p+f),Math.abs(R-U-this.off))};b.push(B);let z=Math.abs(B.u-p)<1.98;if(D>Zs*.55&&D<y&&(B.lat<2.05||Math.abs(B.u-B.ln-this.off)<2.05)&&(y=D,m=B),Math.abs(D)<Zs+1.2+Math.max(0,D>0?c-B.v:B.v-c)*.35&&!(z&&Math.abs(D)>Zs*.8)){let H=ZS+(B.v<12&&c>20?.45:0);p>B.u?S=Math.max(S,B.u+H):M=Math.min(M,B.u-H)}}let x=1.6+c*.045+(u?.8:0);for(let P of b){if(P.d<Zs*.55||P.lat>2.02)continue;let D=P.d-Zs-x,R=D>0?Math.sqrt(Math.max(0,P.v)**2+2*7.5*D):Math.max(0,P.v+D*1.2);this.side&&P===m&&D>-x+1.2&&c-P.v<4&&(R=Math.max(R,P.v+1.5)),R<g&&(g=R,P!==m&&m&&P.v<m.v-6&&(m=P,y=P.d))}if(m){let P=y-Zs,D=c-m.v,R=m.v<12;if((_>m.v+1||R)&&P<9+c*.22+Math.max(0,D)*1.8+(R?c*c/16:0)){if(this.hold<=0||!this.side){let B=-1e9,z=0,H=r.at(r.line,o+y+20+c*.7),G=m.ln;for(let O of[1,-1]){let W=m.u+O*(R?2.9:2.55);if(Math.abs(W)>d+.25)continue;let nt=-Math.abs(W-p)*.7-Math.abs(W-H)*.35-Math.abs(W-G)*.2+(O===this.side?1.2:0);for(let rt of b)rt!==m&&rt.d>-8&&rt.d<y+9&&Math.abs(rt.u-W)<2.1&&(nt-=6);nt>B&&(B=nt,z=O)}this.side=B>-5.5?z:0,this.hold=this.side?1.6:.4}}else this.hold<=0&&(this.side=0);this.side&&(v=Nn(m.u+this.side*(R?2.9:2.55),-d,d)+f-m.ln,m.v<3&&(g=Math.max(g,5*(m.lat>1.2||P>1.5))))}else this.hold<=0&&(this.side=0);S>M&&(S=M=Nn((S+M)/2,-d,d)),v=Nn(v,Math.min(S,d),Math.max(M,-d));let w=p<S-.15?S-p:p>M+.15?M-p:0;v=Nn(v+w*.6,-d,d);let C=Math.min(4.6,1+c*.13)*(w?1.5:1),T=v-f;for(let P of b)if(P.v<12&&c>P.v+6&&P.d>0&&P.d<12+c*1.8){let D=P.u-P.ln,R=p-f-D;R>1.4?T=Math.max(T,D+2.7):R<-1.4&&(T=Math.min(T,D-2.7))}T=Nn(T,-d-f,d-f),this.off+=Nn(T-this.off,-C*n,C*n),this.vmax=g;let L=1-Math.min(.07,Math.abs(this.off)*(u?.022:.01));if(this.steerTo(a,this.off,Math.min(g,this.speedAt(o+c*.1,f+this.off)*this.form*L)),this.pw<1&&a.input.throttle>this.pw&&c>12&&(a.input.throttle=this.pw),m&&y<Zs+3&&m.v<1.5&&a.speed<1.5?this.jam=(this.jam||0)+n:this.jam=Math.max(0,(this.jam||0)-n),this.jam>1){if(this.jam=0,this.back=2.8,this.tries=(this.tries||0)+1,this.tries>2)return this.tries=0,this.back=0,!0;this.side=0,this.hold=0}return(this.back=(this.back||0)-n)>0&&(Object.assign(a.input,{throttle:0,brake:1,steer:0}),this.back<.1&&(this.back=0)),a.speed>12&&(this.tries=0),this.stuck=a.speed<2.5?this.stuck+n*(m&&y<9?.4:1):Math.max(0,this.stuck-n*3),this.stuck>4}speedAt(t,e){let n=this.t,s=n.wrap(Math.floor(t/n.ds)),r=e-n.line[s],a=r>0?this.L:this.R,o=Nn(Math.abs(r)/Math.max(.6,Math.abs(a.u[s]-n.line[s])),0,1);return this.v[s]+(a.v[s]-this.v[s])*o}},qc=2.44,Yc=.95,tg=-.06,Ne={x:0,z:0,fx:0,fz:0,lx:0,lz:0},Fe={...Ne},Kc=(i,t)=>{t.fx=Math.sin(i.yaw),t.fz=Math.cos(i.yaw),t.lx=t.fz,t.lz=-t.fx,t.x=i.x+t.fx*tg,t.z=i.z+t.fz*tg},Zc=(i,t,e)=>qc*Math.abs(i.fx*t+i.fz*e)+Yc*Math.abs(i.lx*t+i.lz*e),JS=(i,t,e)=>Math.abs((t-i.x)*i.fx+(e-i.z)*i.fz)<=qc+.02&&Math.abs((t-i.x)*i.lx+(e-i.z)*i.lz)<=Yc+.02;function $S(i,t){let e=i.x-t.x,n=i.z-t.z;if(e*e+n*n>30)return 0;Kc(i,Ne),Kc(t,Fe);let s=1e9;for(let[r,a]of[[Ne.fx,Ne.fz],[Ne.lx,Ne.lz],[Fe.fx,Fe.fz],[Fe.lx,Fe.lz]])s=Math.min(s,Zc(Ne,r,a)+Zc(Fe,r,a)-Math.abs((Fe.x-Ne.x)*r+(Fe.z-Ne.z)*a));return Math.max(0,s)}function zf(i,t){let e=t.x-i.x,n=t.z-i.z;if(e*e+n*n>30||Math.abs(i.y-t.y)>1.6||i.ghost>0||t.ghost>0)return 0;Kc(i,Ne),Kc(t,Fe);let s=1e9,r=0,a=0;for(let[C,T]of[[Ne.fx,Ne.fz],[Ne.lx,Ne.lz],[Fe.fx,Fe.fz],[Fe.lx,Fe.lz]]){let L=(Fe.x-Ne.x)*C+(Fe.z-Ne.z)*T,P=Zc(Ne,C,T)+Zc(Fe,C,T)-Math.abs(L);if(P<=0)return 0;if(P<s){s=P;let D=L<0?-1:1;r=C*D,a=T*D}}let o=0,l=0,c=0;for(let[C,T]of[[Ne,Fe],[Fe,Ne]])for(let L of[1,-1])for(let P of[1,-1]){let D=C.x+C.fx*qc*L+C.lx*Yc*P,R=C.z+C.fz*qc*L+C.lz*Yc*P;JS(T,D,R)&&(o+=D,l+=R,c++)}c?(o/=c,l/=c):(o=(Ne.x+Fe.x)/2,l=(Ne.z+Fe.z)/2);let h=Math.max(0,s-.01)*.5;i.x-=r*h,i.z-=a*h,t.x+=r*h,t.z+=a*h;let u=(C,T)=>{let L=o-C.x,P=l-C.z,D=T.fx*C.vx+T.lx*C.vy,R=T.fz*C.vx+T.lz*C.vy;return{x:L,z:P,wx:D,wz:R,vx:D+C.r*P,vz:R-C.r*L,cr:L*a-P*r}},d=u(i,Ne),f=u(t,Fe),p=(f.vx-d.vx)*r+(f.vz-d.vz)*a;if(p>=0)return 0;let v=i.S.mass,g=t.S.mass,m=i.S.iz,y=t.S.iz,S=-1.12*p/(1/v+1/g+d.cr*d.cr/m+f.cr*f.cr/y),M=-a,b=r,_=(f.vx-d.vx)*M+(f.vz-d.vz)*b,x=-Math.sign(_)*Math.min(S*.07,Math.abs(_)*v*.25),w=(C,T,L,P)=>{let D=C.S.mass,R=L.wx+P*(r*S+M*x)/D,U=L.wz+P*(a*S+b*x)/D;C.vx=T.fx*R+T.fz*U,C.vy=T.lx*R+T.lz*U,C.r=Nn(C.r-Nn(P*L.cr*S/C.S.iz*.5,-.45,.45),-2.2,2.2)};return w(i,Ne,d,-1),w(t,Fe,f,1),i.bump=Math.max(i.bump||0,-p),t.bump=Math.max(t.bump||0,-p),-p}var us=class{constructor(t,e,{laps:n=2,level:s="medium",slot:r=5,count:a=8,friend:o=null,grid:l=null}={}){this.t=t,this.laps=n,this.level=s;let c=this.V=ki[s]||ki.medium,h=(f,p)=>f[0]+(f[1]-f[0])*p,u=()=>Math.random(),d=l?l.filter(f=>f>0).map(f=>_i.find(p=>p.num===f)):(o?_i.filter(f=>f.num!==Xc.num):_i).slice(0,a).map(f=>[u(),f]).sort((f,p)=>f[0]-p[0]).map(f=>f[1]);this.cars=[],o&&!l&&(a=d.length),this.me={car:e,me:!0,num:27,name:"You",team:"Nankeen Tools",col:"#e28a20"},l?d.forEach(f=>this.cars.push({...f,car:new xi(t,ri)})):d.forEach((f,p)=>{let v=a>1?p/(a-1):0,g=new xi(t,{...ri,gears:[...ri.gears]}),m=new Js(t,h(c.pace,v));m.pw=h(c.power,v),this.cars.push({...f,car:g,ai:m,wait:c.react[0]+u()*(c.react[1]-c.react[0])})}),o&&(this.friend={...Xc,net:!0,car:new xi(t,o.spec||ri)}),l?l.forEach((f,p)=>{f==="me"?this.cars.splice(p,0,this.me):f==="friend"&&this.cars.splice(p,0,this.friend)}):(this.cars.splice(Nn(r,0,a),0,this.me),o&&this.cars.splice(Nn(o.slot,0,a+1),0,this.friend)),this.people=this.friend?[this.me,this.friend]:[this.me],this.cars.forEach((f,p)=>{f.car.place(t.length-12.7-p*8,p%2?-1.9:1.9),f.car.ghost=0,f.car.bump=0,f.prev=f.car.loc.s,f.prog=f.car.loc.s-t.length,f.done=null,f.splits=[],f.stamp=[],f.pos=f.grid=p+1,f.ai&&(f.ai.off=f.car.loc.u-t.at(t.line,f.car.loc.s),f.car.steer=0)}),this.phase="grid",this.wait=6.2+u()*1.4,this.time=-this.wait,this.lamps=0,this.order=this.cars.slice(),this.hits=0,this.big=0,this.resets=0}step(t,e){let n=this.t,s=n.length,r=this.cars;if(this.time+=t,this.phase==="grid"){this.lamps=Nn(Math.floor(this.time+this.wait-.2),0,5);for(let c of r){c.net&&this.netDrive?.(c);let h=c.car.input.throttle;Object.assign(c.car.input,{steer:0,throttle:0,brake:0,hand:0}),c.car.step(t),c.car.vx=0,c.me&&(c.car.input.throttle=h),c.rev=(c.rev||1100)+((c.me||c.net?1100+h*5600:3e3+900*Math.sin(this.time*5+c.num))-(c.rev||1100))*Math.min(1,t*7),c.car.rpm=c.rev}this.time>=0&&(this.phase="race",this.lamps=0,this.go=!0);return}let a=this.people,o=a.filter(c=>!c.done),l=Math.max(...(o.length?o:a).map(c=>c.prog));for(let c of r){if(c.me)e?.(c.car);else if(c.net)this.netDrive?.(c)&&!c.done&&this.reset(c);else if(this.time<c.wait)Object.assign(c.car.input,{steer:0,throttle:0,brake:0,hand:0});else{let h=c.prog-l,u=o.length?1-this.V.ease*Nn((h-25)/175,0,1):.9;c.ai.think(c,r,t,c.done?.88:u)&&this.reset(c)}c.car.ghost=Math.max(0,(c.car.ghost||0)-t),c.car.ghost>0&&c.car.ghost<.1&&r.some(h=>h!==c&&$S(h.car,c.car))&&(c.car.ghost=.1+t)}for(let c=0;c<2;c++){for(let h of r)h.car.step(t/2);for(let h=0;h<r.length;h++)for(let u=h+1;u<r.length;u++){let d=zf(r[h].car,r[u].car);d>.4&&(this.hits++,this.big=Math.max(this.big,d),this.onHit?.(r[h],r[u],d))}}for(let c of r){let h=c.car.loc.s-c.prev;h>s/2&&(h-=s),h<-s/2&&(h+=s);let u=c.prog;c.prog+=h,c.prev=c.car.loc.s;let d=Math.floor(c.prog/20);d>=0&&c.stamp[d]===void 0&&(c.stamp[d]=this.time);let f=Math.floor(c.prog/s);if(c.prog>0&&f>=1&&f>c.splits.length&&!c.done){let p=this.time-(c.prog-f*s)/Math.max(5,c.car.speed);c.splits.push(p),f>=this.laps&&(c.done=p,c.place=1+r.filter(v=>v!==c&&v.done).length,this.onDone?.(c))}}this.order.sort((c,h)=>c.done&&h.done?c.done-h.done:c.done?-1:h.done?1:h.prog-c.prog),this.order.forEach((c,h)=>{c.pos=h+1})}gap(t,e){if(t.done&&e.done)return Math.abs(t.done-e.done);let[n,s]=t.prog>e.prog?[t,e]:[e,t],r=Math.floor(s.prog/20),a=n.stamp[r];return r<0||a===void 0?Math.abs(n.prog-s.prog)/45:Math.max(0,(s.stamp[r]??this.time)-a)}best(t){let e=null;return t.splits.forEach((n,s)=>{let r=n-(s?t.splits[s-1]:0);(e==null||r<e)&&(e=r)}),e}get over(){return!!this.me.done}get allDone(){return this.cars.every(t=>t.done)}lapOf(t){return Nn(Math.floor(t.prog/this.t.length)+1,1,this.laps)}reset(t){let e=t.car,n=this.t,s=e.loc.s,r=n.at(n.line,s),a=n.at(n.hw,s)-eg,o=-1,l=0;for(let h of[r,0,a*.7,-a*.7]){let u=99;for(let d of this.cars)if(d!==t){let f=Math.abs(d.car.loc.s-s);f=Math.min(f,n.length-f),u=Math.min(u,Math.hypot(f,(d.car.loc.u-h)*2))}u>o+2&&(o=u,l=h)}let c=e.input;e.place(s,l),e.input=c,e.ghost=1.5,t.prev=e.loc.s,this.resets++,t.ai&&(t.ai.off=l-r,t.ai.stuck=0,t.ai.side=0)}};var Jc=48,$c=62,jS=1300,QS={41:1,15:1,32:1,90:1,8:2,63:2,77:2,54:2},tb={8:2763824,41:16052191,63:16751164,15:16053488,77:15921908,32:15781460,90:3422268,54:10215472},ng=[[.835,1.44],[-.835,1.44],[.835,-1.38],[-.835,-1.38]],ig=(i,t)=>(i.onBeforeCompile=e=>{t&&(e.fragmentShader=e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=step(.93,min(vColor.r,vColor.g))*vec3(2.7,2.9,3.2);`)),e.fragmentShader=e.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.a=0.;`)},i.customProgramCacheKey=()=>"rival"+(t?1:0),i),jc=class{async load(t,e){let n=await new $r().loadAsync("rivals.glb?v=20270102a"),s=b=>{let _=n.scene.getObjectByName(b).geometry;return _.attributes.color_1&&(_.setAttribute("color",_.attributes.color_1),_.deleteAttribute("color_1")),_},r=(b,_)=>zi(ig(b,_),Jc,$c),a=(b,_)=>zi(ig(b,_),Jc,$c,{invert:!0}),o=b=>new He(b),l=b=>new kn(b),c={vertexColors:!0,roughness:.55,metalness:.15},h=r(l(c)),u=a(l({...c,envMapIntensity:.4})),d=r(l(c),!0),f=a(l({...c,envMapIntensity:.4}),!0),p=zi(o({color:658961,roughness:.06,transparent:!0,opacity:.72,envMapIntensity:2.2}),Jc,$c),v=document.createElement("canvas");v.width=v.height=64;let g=v.getContext("2d");g.filter="blur(5px)",g.fillStyle="#000",g.fillRect(13,9,38,46);let m=new Sn(2.9,6.4).rotateX(-Math.PI/2),y=new ke({map:new Kn(v),transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),S={},M=[0,"sedan","coupe"].map(b=>b&&qs(Zt(`gaps_${b}.png`,!1,!1)));for(let b of["paintA","paintB","restA","restB","tailA","tailB","glassA","wheelA","wheelB"])for(let _ of[1,2])S[b+_]=s(b+_);this.cars={};for(let b of _i){let _=qs(Zt(`rival${b.num}.jpg`,!0,!1)),x=QS[b.num]||1,w=new ve,C=new ve,T=new ve,L=new ve;w.rotation.order=C.rotation.order="YXZ",w.add(C),C.add(T,L),w.visible=!1;let P=(z,H,G,O=!0)=>{let W=new Vt(S[H+x],G);return W.castShadow=O,W.receiveShadow=!0,z.add(W),W},D={color:5899782,emissive:16716808,emissiveIntensity:.35,roughness:.3},R=r(l(D)),U=a(l(D));P(T,"paintA",r(o(Ff(_,M[x])))),P(T,"restA",d),P(T,"tailA",R,!1),P(T,"glassA",p,!1),P(L,"paintB",a(l({map:_,vertexColors:!0,roughness:.3,metalness:.1,envMapIntensity:1.5,side:_e}))),P(L,"restB",f),P(L,"tailB",U,!1);let B=new Vt(m,y);B.renderOrder=1,w.add(B),t.add(w),this.cars[b.num]={root:w,body:C,A:T,B:L,ao:B,tA:R,tB:U,lv:_,sh:x,rim:new _t(tb[b.num]??16777215)}}this.w=[["wheelA1",h],["wheelB1",u],["wheelA2",h],["wheelB2",u]].map(([b,_])=>{let x=new Mn(S[b],_,_i.length*4);return x.frustumCulled=!1,x.castShadow=!0,x.receiveShadow=!0,x.count=0,x.instanceMatrix.setUsage(io),x.instanceColor=new Xe(new Float32Array(_i.length*12).fill(1),3),t.add(x),x}),this.lamps=[0,1,2,3,4].map(()=>{let b=new Vt(new Ba(.2,20),new ke({color:1705220}));return t.add(b),b}),this.face(e),this.lit=-1,this.M=new It,this.m2=new It,this.e=new fn(0,0,0,"YXZ")}face(t){let e=t.pos(0,(t.wl[0]-t.wr[0])/2,{}),n=t.pos(0,t.wl[0]+.9,{}).y,s=t.pos(0,-t.wr[0]-.9,{}).y,r=Math.atan2(e.tx,e.tz),a=Math.cos(r),o=Math.sin(r),l=Math.max(n,s)+5.6;this.lamps.forEach((c,h)=>{let u=2-h;c.position.set(e.x+u*a-.67*o,l,e.z-u*o-.67*a),c.rotation.y=r+Math.PI})}lights(t){t!==this.lit&&(this.lit=t,this.lamps.forEach((e,n)=>n<t?e.material.color.setRGB(9,.35,.12):e.material.color.set(1705220)))}hide(){for(let t in this.cars)this.cars[t].root.visible=!1;for(let t of this.w)t.count=0;this.lights(0)}update(t,e,n,s){let r=[0,0,0,0];this.lights(t.lamps);for(let a of t.cars){if(a.me)continue;let o=this.cars[a.num],l=a.car,c=Math.hypot(l.x-e.x,l.y-e.y,l.z-e.z);if(a.dist=c,!(o.root.visible=c<jS))continue;let h=c<$c+4,u=c>Jc-4;if(o.A.visible=h,o.B.visible=u,o.ao.visible=c<260,o.root.position.set(l.x,l.y,l.z),o.root.rotation.set(-l.pitch,l.yaw,l.roll),o.body.rotation.set(-l.dive,0,-l.lean),o.ao.position.y=.03-Math.max(0,l.y-(l.yg0??l.y)),o.tA.emissiveIntensity=o.tB.emissiveIntensity=l.input.brake>.05?5.5:.35,o.root.updateMatrix(),c<420)for(let d=0;d<4;d++){let[f,p]=ng[d],v=l.wheels[d].y-l.y-(d<2?1.33:-1.49)*Math.tan(l.pitch)-(f>0?.82:-.82)*Math.tan(l.roll);this.e.set(l.wheelA%6.28318*(f<0?-1:1),(d<2?l.steer:0)+(f<0?Math.PI:0),0),this.m2.makeRotationFromEuler(this.e).setPosition(f,.335+Math.max(-.06,Math.min(.05,v))*.8,p),this.M.multiplyMatrices(o.root.matrix,this.m2);let g=(o.sh-1)*2,m=y=>{this.w[y].setColorAt(r[y],o.rim),this.w[y].setMatrixAt(r[y]++,this.M)};h&&m(g),u&&m(g+1)}if(c<160&&n>0&&l.speed>4){let d=Math.sin(l.yaw),f=Math.cos(l.yaw),p=d*l.vx,v=f*l.vx;for(let g=0;g<4;g++){let m=l.wheels[g],y=m.type>1,S=g>1?l.slipR-1.05:l.lock*.6;if(Math.random()>n*(y?22:S>.35?16:0))continue;let[M,b]=ng[g];s.puff(l.x+d*b+f*M,m.y+.2,l.z+f*b-d*M,p*.3,v*.3,.9,.8+Math.random()*.7,y?1:0,y?m.type===3?.45:.25:Math.min(.3,S*.2))}}}this.w.forEach((a,o)=>{a.count=r[o],a.instanceMatrix.needsUpdate=a.instanceColor.needsUpdate=!0})}};var kf=.004166666666666667,Qc=class{constructor(){this.owe=0,this.last=4}step(t){this.owe+=Math.min(50,Math.max(0,t))/1e3;let e=this.owe/kf,n=this.last=Math.abs(e-this.last)<.8?this.last:Math.max(0,Math.round(e));return this.owe-=n*kf,n?n*kf+1e-9:0}},th=class{constructor(t=1,e=.6){this.min=e,this.k=Math.max(e,Math.min(1,t||1)),this.n=this.late=this.good=this.t=0,this.lid=1,this.lidT=0}tick(t){if(t>250)return this.n=this.late=this.good=0,!1;this.t+=t,this.n++,t>21&&this.late++;let e=this.k;if(this.late>=3){let n=this.late/this.n>.3?.12:.07;this.lid=this.k-.03,this.lidT=this.t+25e3,this.k=Math.max(this.min,+(this.k-n).toFixed(3)),this.n=this.late=this.good=0}else this.n>=30&&(this.good=this.late?0:this.good+1,this.n=this.late=0,this.t>this.lidT&&(this.lid=1),this.good>=5&&this.k+.05<=this.lid+.001?(this.k=Math.min(1,+(this.k+.05).toFixed(3)),this.good=0):this.good>=5&&this.k<1&&this.lid>=1&&(this.k=1,this.good=0));return this.k!==e}};var ta="20270102a.tin-whistle-2";var eb=["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"],nb=["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"],Hf=()=>window.__MTNET||{},rg="ABCDEFGHJKMNPQRSTUVWXYZ23456789",fo=6,ea=new TextEncoder,ib=new TextDecoder;function ag(){let i="",t=new Uint8Array(1);for(;i.length<fo;)crypto.getRandomValues(t),t[0]<248&&(i+=rg[t[0]%31]);return i}function Vf(i){let t=String(i||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,fo);return t.length===fo&&[...t].every(e=>rg.includes(e))?t:null}async function sb(i){let t=await crypto.subtle.importKey("raw",ea.encode(i),"PBKDF2",!1,["deriveBits"]),e=new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:ea.encode("mountain-tourers-room"),iterations:3e5},t,384));return{box:"mtour/"+[...e.slice(0,16)].map(n=>n.toString(16).padStart(2,"0")).join(""),key:await crypto.subtle.importKey("raw",e.slice(16),"AES-GCM",!1,["encrypt","decrypt"])}}var Gf=class{constructor(t,e,n){this.url=t,this.sub=e,this.on=n,this.up=!1,this.dead=!1,this.buf=new Uint8Array(0),this.open()}open(){try{this.ws=new WebSocket(this.url,"mqtt")}catch{this.lost();return}let t=this.ws;t.binaryType="arraybuffer";let e=n=>{let s=ea.encode(n);return[s.length>>8,s.length&255,...s]};this.str=e,this.giveUp=setTimeout(()=>{this.up||this.lost()},1e4),t.onopen=()=>{let n=[...crypto.getRandomValues(new Uint8Array(8))].map(s=>s.toString(16).padStart(2,"0")).join("");this.put(16,[...e("MQTT"),4,2,0,60,...e("tf"+n)])},t.onclose=t.onerror=()=>this.lost(),t.onmessage=n=>{n.data instanceof ArrayBuffer&&t===this.ws&&this.take(new Uint8Array(n.data))}}put(t,e){if(!this.ws||this.ws.readyState!==1)return;let n=[],s=e.length;do{let a=s%128;s=Math.floor(s/128),s&&(a|=128),n.push(a)}while(s);let r=new Uint8Array(1+n.length+e.length);r[0]=t,r.set(n,1),r.set(e,1+n.length),this.ws.send(r)}take(t){if(this.buf.length+t.length>65536){this.lost();return}let e=new Uint8Array(this.buf.length+t.length);e.set(this.buf),e.set(t,this.buf.length);let n=0;for(;n+2<=e.length;){let s=0,r=1,a=n+1,o=!1;for(;a<e.length&&a<n+5;){let h=e[a++];if(s+=(h&127)*r,r*=128,!(h&128)){o=!0;break}}if(!o||a+s>e.length)break;let l=e[n]>>4,c=e.subarray(a,a+s);if(n=a+s,l===2){if(c[1]!==0){this.lost();return}this.put(130,[0,1,...this.str(this.sub),0])}else if(l===9)clearTimeout(this.giveUp),this.up=!0,this.beat=setInterval(()=>this.put(192,[]),25e3),this.on.up();else if(l===3&&c.length>2){let h=c[0]*256+c[1],u=2+h;u<=c.length&&this.on.note(c.slice(u))}}this.buf=e.slice(n)}send(t,e){this.up&&this.put(48,[...this.str(t),...e])}lost(){if(this.dead)return;clearTimeout(this.giveUp),clearInterval(this.beat),this.up=!1;let t=this.ws;this.ws=null;try{t&&(t.onclose=t.onerror=t.onmessage=null,t.close())}catch{}this.buf=new Uint8Array(0),this.failed=!0,this.on.down(),this.again=setTimeout(()=>{this.dead||this.open()},4e3)}close(){this.dead=!0,clearTimeout(this.giveUp),clearTimeout(this.again),clearInterval(this.beat),this.up=!1;try{this.ws&&(this.ws.onclose=this.ws.onerror=this.ws.onmessage=null,this.ws.close())}catch{}}},eh=class{constructor(t,e,n){this.role=t,this.code=e,this.on=n,this.relays=[],this.state="start",this.ended=!1,this.timers=new Set,this.id=[...crypto.getRandomValues(new Uint8Array(8))].map(s=>s.toString(16).padStart(2,"0")).join(""),this.peer=null,this.rtt=null,this.heard=0,this.wire=Promise.resolve(),this.count=0,this.strikes=0,this.begin().catch(()=>this.say("norelay"))}say(t){!this.ended&&this.word!==t&&(this.word=t,this.on.status(t))}every(t,e){let n=setInterval(()=>{this.ended||e()},t);return this.timers.add(n),n}async begin(){await null,this.say("relays"),this.k=await sb(this.code),!this.ended&&(this.openRelays(),this.every(2e3,()=>{this.state!=="open"&&(this.role==="guest"&&this.state==="start"&&(this.post({t:"hello",v:ta,id:this.id}),this.word==="looking"&&performance.now()-this.askedAt>15e3&&this.say("noroom")),this.state==="joining"&&performance.now()-this.joinAt>25e3&&this.failJoin())}))}openRelays(){let t=this.k.box+(this.role==="host"?"/h":"/g");this.relays=(Hf().relays||eb).map(e=>new Gf(e,t,{up:()=>{this.ended||this.state!=="start"||(this.role==="host"?this.say("waiting"):(this.word==="relays"||this.word==="norelay")&&(this.askedAt=performance.now(),this.say("looking"),this.post({t:"hello",v:ta,id:this.id})))},down:()=>{this.state==="start"&&this.relays.length&&this.relays.every(n=>n.failed&&!n.up)&&this.say("norelay")},note:n=>{this.wire=this.wire.then(()=>this.note(n)).catch(()=>{})}}))}closeRelays(){for(let t of this.relays)t.close();this.relays=[]}async post(t){let e=crypto.getRandomValues(new Uint8Array(12)),n=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:e,additionalData:ea.encode(this.role)},this.k.key,ea.encode(JSON.stringify(t)))),s=new Uint8Array(12+n.length);s.set(e),s.set(n,12);let r=this.k.box+(this.role==="host"?"/g":"/h");for(let a of this.relays)a.send(r,s)}async note(t){if(this.ended||t.length<30||t.length>2e4)return;let e=JSON.parse(ib.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:t.slice(0,12),additionalData:ea.encode(this.role==="host"?"guest":"host")},this.k.key,t.slice(12))));if(!e||typeof e!="object"||this.ended)return;let n=r=>typeof r=="string"&&/^[0-9a-f]{16}$/.test(r),s=r=>typeof r=="string"&&r.length<12e3&&r.startsWith("v=0");if(this.role==="host")if(e.t==="hello"&&n(e.id)){if(e.v!==ta){this.post({t:"version",to:e.id}),this.state==="start"&&this.on.status("version"),this.word="";return}if(this.peer&&this.peer!==e.id){this.post({t:"full",to:e.id});return}if(this.peer){this.offer&&this.post(this.offer);return}this.peer=e.id,this.join();let r=this.pc;if(await r.setLocalDescription(await r.createOffer()),await sg(r),r!==this.pc)return;this.offer={t:"offer",to:e.id,sdp:r.localDescription.sdp},this.post(this.offer)}else e.t==="answer"&&e.id===this.peer&&s(e.sdp)&&this.pc&&this.pc.signalingState==="have-local-offer"&&await this.pc.setRemoteDescription({type:"answer",sdp:e.sdp});else if(e.to===this.id){if(e.t==="version")this.say("version"),this.quit();else if(e.t==="full")this.say("full"),this.quit();else if(e.t==="offer"&&s(e.sdp)){if(this.answer){this.post(this.answer);return}if(this.pc)return;this.join();let r=this.pc;if(await r.setRemoteDescription({type:"offer",sdp:e.sdp}),await r.setLocalDescription(await r.createAnswer()),await sg(r),r!==this.pc)return;this.answer={t:"answer",id:this.id,sdp:r.localDescription.sdp},this.post(this.answer)}}}join(){this.state="joining",this.joinAt=performance.now(),this.say("connecting");let t=this.pc=new RTCPeerConnection({iceServers:(Hf().stun||nb).map(r=>({urls:r}))}),e=this.sure=t.createDataChannel("sure",{negotiated:!0,id:1}),n=this.fast=t.createDataChannel("fast",{negotiated:!0,id:2,ordered:!1,maxRetransmits:0});e.binaryType=n.binaryType="arraybuffer";let s=()=>{t===this.pc&&this.state==="joining"&&e.readyState==="open"&&n.readyState==="open"&&this.opened()};e.onopen=n.onopen=s,e.onmessage=r=>{t===this.pc&&this.text(r.data)},n.onmessage=r=>{t===this.pc&&r.data instanceof ArrayBuffer&&r.data.byteLength<2e3&&(this.heard=performance.now(),this.on.bin(r.data))},e.onclose=()=>{t===this.pc&&this.state==="open"&&this.end("lost")},t.onconnectionstatechange=()=>{t===this.pc&&t.connectionState==="failed"&&(this.state==="open"?this.end("lost"):this.failJoin())}}failJoin(){if(this.say("blocked"),this.role==="guest"){this.quit();return}try{this.pc.close()}catch{}this.pc=null,this.peer=null,this.offer=null,this.state="start"}opened(){this.state="open",this.closeRelays(),this.heard=performance.now(),this.every(1e3,()=>{this.state==="open"&&(this.send({t:"p",n:Math.round(performance.now())}),this.count=0,performance.now()-this.heard>12e3&&this.end("lost"))}),this.on.open()}quiet(){return this.state==="open"?performance.now()-this.heard:0}text(t){if(this.heard=performance.now(),typeof t!="string"||t.length>4e3||++this.count>400){this.nonsense();return}let e=null;try{e=JSON.parse(t)}catch{}if(!e||typeof e!="object"||Array.isArray(e)||typeof e.t!="string"){this.nonsense();return}if(e.t==="p"){Number.isInteger(e.n)&&this.send({t:"q",n:e.n});return}if(e.t==="q"){let n=performance.now()-e.n;n>=0&&n<2e4&&(this.rtt=this.rtt===null?n:this.rtt+(n-this.rtt)*.3);return}if(e.t==="bye"){this.end("left");return}this.on.msg(e)===!1&&this.nonsense()}nonsense(){++this.strikes>5&&(this.send({t:"bye"}),this.end("bad"))}later(t,e,n){let s=()=>{if(t&&t.readyState==="open"&&(n||t.bufferedAmount<65536))try{t.send(e)}catch{}},r=Hf().lag;if(!r){s();return}if(!n&&Math.random()<r.loss)return;let a=performance.now()+r.ms/2+Math.random()*(r.jitter||0);this.sureAt=n?Math.max((this.sureAt||0)+1.1,a):this.sureAt,setTimeout(s,(n?this.sureAt:a)-performance.now())}send(t){this.later(this.sure,JSON.stringify(t),!0)}sendFast(t){this.later(this.fast,t,!1)}end(t){this.ended||(this.quit(),this.on.closed(t))}quit(){this.ended=!0,this.state="ended";for(let e of this.timers)clearInterval(e);this.closeRelays();let t=this.pc;this.pc=null,t&&setTimeout(()=>{try{t.close()}catch{}},300)}leave(){if(!this.ended){if(this.state==="open")try{this.sure.send('{"t":"bye"}')}catch{}this.quit()}}};function sg(i){return new Promise(t=>{if(i.iceGatheringState==="complete"){t();return}let e=setTimeout(t,2500);i.addEventListener("icegatheringstatechange",()=>{i.iceGatheringState==="complete"&&(clearTimeout(e),t())})})}var hg=120,Vn=1/hg,sh=[1,2,3,5,10],Wf=1e-9,Dn=(i,t,e)=>i<t?t:i>e?e:i,fs=(i,t,e)=>Number.isInteger(i)&&i>=t&&i<=e,og=i=>Math.atan2(Math.sin(i),Math.cos(i)),ug=40,po=6,Xf={rate:[.6,1.5],lockK:[.6,1.5],mu:[.6,1.5],muR:[.6,1.5],brake:[.6,1.5],tail:[0,.4,1],help:[0,2,1]},fg=()=>Object.fromEntries(Object.keys(Xf).map(i=>[i,gn[i]]));function dg(i){let t={...ri,gears:[...ri.gears]};if(!i||typeof i!="object")return null;for(let e in Xf){let[n,s,r]=Xf[e],a=i[e],o=r?1:ri[e];if(!Number.isFinite(a)||a<n*o-1e-6||a>s*o+1e-6)return null;t[e]=a}return t}function pg(i){return{steer:Math.round(Dn(i.steer||0,-1,1)*32e3)/32e3,throttle:Math.round(Dn(i.throttle||0,0,1)*255)/255,brake:Math.round(Dn(i.brake||0,0,1)*255)/255,hand:i.hand?1:0,auto:i.auto!==!1,shift:i.shift>0?1:i.shift<0?-1:0,reset:!!i.reset}}var qf=pg({});function rb(i,t,e){let n=Math.min(ug,e),s=new ArrayBuffer(7+n*po),r=new DataView(s);r.setUint8(0,2),r.setUint8(1,i),r.setUint32(2,e),r.setUint8(6,n);for(let a=0;a<n;a++){let o=t.get(e-n+1+a)||qf,l=7+a*po;r.setInt16(l,Math.round(o.steer*32e3)),r.setUint8(l+2,Math.round(o.throttle*255)),r.setUint8(l+3,Math.round(o.brake*255)),r.setUint8(l+4,(o.hand?1:0)|(o.auto?2:0)|(o.shift>0?4:o.shift<0?8:0)|(o.reset?16:0))}return s}var ab=(i,t)=>{let e=i.getUint8(t+4);return{steer:Dn(i.getInt16(t)/32e3,-1,1),throttle:i.getUint8(t+2)/255,brake:i.getUint8(t+3)/255,hand:e&1,auto:!!(e&2),shift:e&4?1:e&8?-1:0,reset:!!(e&16)}},mg=(i,t)=>{let e=i.input;e.steer=t.steer,e.throttle=t.throttle,e.brake=t.brake,e.hand=t.hand,i.auto=t.auto},$s=["x","y","z","yaw","vx","vy","r","pitch","roll","ax"],go=$s.length*4+4+14,mo=["x","z","y","yaw","vx","vy","r","vh","steer","ax","ay","rpm","cut","pitch","roll","pv","rv","load","air","shiftT","scrape","lean","dive","yg0","vgs","stopT","gear","rev","ghost"],na=24,gg=i=>na+i*go+mo.length*4;function ob(i,t){let e=i.race,n=e.cars,s=new ArrayBuffer(gg(n.length)),r=new DataView(s),a=(c,h,u)=>r.setInt16(c,Dn(Math.round(h*u),-32767,32767));r.setUint8(0,1),r.setUint8(1,i.heat),r.setUint32(2,i.tick),r.setUint32(6,i.at),r.setInt16(10,Math.min(...i.mins)),r.setUint8(12,(e.phase==="race"?1:0)|(t?2:0)),r.setUint8(13,n.length),r.setFloat32(14,e.time),r.setFloat32(18,e.wait),n.forEach((c,h)=>{let u=c.car,d=na+h*go;$s.forEach((p,v)=>r.setFloat32(d+v*4,u[p]||0));let f=d+$s.length*4;r.setFloat32(f,c.prog),f+=4,a(f,u.steer,2e4),a(f+2,u.lean,2e4),a(f+4,u.dive,2e4),r.setUint16(f+6,Dn(Math.round(u.rpm),0,2e4)),r.setUint8(f+8,Math.round(Dn(u.input.throttle,0,1)*255)),r.setUint8(f+9,Math.round(Dn(u.input.brake,0,1)*255)),r.setUint8(f+10,Math.round(Dn(u.ghost||0,0,2.5)*100)),r.setUint8(f+11,Dn(u.gear,1,6)|(u.rev?8:0)|(u.lock?16:0)),r.setUint8(f+12,Math.round(Dn(u.slipR||0,0,5)*50))});let o=e.friend.car,l=na+n.length*go;return mo.forEach((c,h)=>r.setFloat32(l+h*4,+(o[c]??(c==="yg0"?o.y:0)))),s}function xg(i){if(!(i instanceof ArrayBuffer)||i.byteLength<na)return null;let t=new DataView(i),e=t.getUint8(13),n=t.getUint8(12);if(t.getUint8(0)!==1||e<2||e>9||i.byteLength!==gg(e)||n>3)return null;let s={heat:t.getUint8(1),tick:t.getUint32(2),at:t.getUint32(6),spare:t.getInt16(10),phase:n&1?"race":"grid",held:!!(n&2),time:t.getFloat32(14),wait:t.getFloat32(18),c:[],me:{}};if(!(Math.abs(s.time)<7200)||!(s.wait>0&&s.wait<20))return null;let r=(o,l)=>Number.isFinite(l)&&Math.abs(l)<(o==="x"||o==="z"||o==="y"||o==="rpm"?2e4:1e3);for(let o=0;o<e;o++){let l=na+o*go,c={};for(let d=0;d<$s.length;d++){let f=t.getFloat32(l+d*4);if(!r($s[d],f))return null;c[$s[d]]=f}let h=l+$s.length*4;if(c.prog=t.getFloat32(h),!(Math.abs(c.prog)<1e5))return null;c.steer=t.getInt16(h+4)/2e4,c.lean=t.getInt16(h+6)/2e4,c.dive=t.getInt16(h+8)/2e4,c.rpm=t.getUint16(h+10),c.throttle=t.getUint8(h+12)/255,c.brake=t.getUint8(h+13)/255,c.ghost=t.getUint8(h+14)/100;let u=t.getUint8(h+15);if(c.gear=u&7,c.rev=!!(u&8),c.lock=u&16?1:0,c.slipR=t.getUint8(h+16)/50,c.gear<1||c.gear>6)return null;s.c.push(c)}let a=na+e*go;for(let o=0;o<mo.length;o++){let l=t.getFloat32(a+o*4);if(!r(mo[o],l))return null;s.me[mo[o]]=l}return fs(s.me.gear,1,6)?(s.me.rev=!!s.me.rev,s):null}var nh=class{constructor(t,e,n,s){this.heat=n.heat,this.race=new us(t,e,{laps:n.laps,level:n.level,slot:n.heat%2?4:5,count:7,friend:{spec:s,slot:n.heat%2?5:4}}),this.tick=0,this.got=new Map,this.max=0,this.at=0,this.last=qf,this.dry=0,this.mins=[0],this.starved=0,this.out=[],this.lapsSent=this.race.cars.map(()=>0),this.doneSent=new Set,this.race.netDrive=r=>{let a=this.next();return mg(r.car,a),a.shift&&r.car.shift(a.shift),a.reset}}get grid(){return this.race.cars.map(t=>t.me?"me":t===this.race.friend?"friend":t.num)}spec(t){Object.assign(this.race.friend.car.S,t)}input(t){if(!(t instanceof ArrayBuffer)||t.byteLength<7+po)return!1;let e=new DataView(t),n=e.getUint8(6);if(e.getUint8(0)!==2||n<1||n>ug||t.byteLength!==7+n*po)return!1;if(e.getUint8(1)!==this.heat)return!0;let s=e.getUint32(2);if(s<n||s>this.at+1200)return!1;for(let r=0;r<n;r++){let a=s-n+1+r;a>this.at&&!this.got.has(a)&&this.got.set(a,ab(e,7+r*po))}return this.max=Math.max(this.max,s),!0}next(){if(this.max-this.at>300){for(let n=this.at+1;n<=this.max-12;n++)this.got.delete(n);this.at=this.max-12}let t=null;this.max>this.at?(this.at++,t=this.got.get(this.at),this.got.delete(this.at),t&&(this.last={...t,shift:0,reset:!1}),this.dry=0):this.max>0&&(this.starved++,++this.dry>36&&(this.last={...this.last,throttle:0,brake:0,steer:this.last.steer*.97}));let e=this.mins;return e.push(this.dry?-Math.min(this.dry,30):this.max-this.at),e.length>hg&&e.shift(),t||this.last}step(t){let e=this.race;e.step(Vn+Wf,t),this.tick++,e.cars.forEach((n,s)=>{for(;this.lapsSent[s]<n.splits.length;){let r=this.lapsSent[s]++;this.out.push({t:"lap",h:this.heat,g:s,n:r,at:n.splits[r]})}n.done&&!this.doneSent.has(s)&&(this.doneSent.add(s),this.out.push({t:"done",h:this.heat,g:s,at:n.done,p:n.place}))})}drop(){let t=this.race,e=t.friend;e.net&&(e.net=!1,e.ai=new Js(t.t,.62),e.ai.pw=.9,e.wait=0,e.ai.off=e.car.loc.u-t.t.at(t.t.line,e.car.loc.s),e.car.auto=!0,t.people=[t.me])}events(){let t=this.out;return this.out=[],t}snapshot(t=!1){return ob(this,t)}},ih=class extends us{constructor(t,e,n){super(t,e,{laps:n.laps,level:n.level,grid:n.grid.map(a=>a==="me"?"friend":a==="friend"?"me":a),friend:{}}),this.heat=n.heat,this.guest=!0;let s=this.cars.length;this.sim=new xi(t,gn);let r=e.loc;this.sim.place(r.s,r.u),this.sim.auto=!0,this.lt=0,this.hist=new Map,this.snap=null,this.rate=1,this.shiftQ=0,this.resetQ=!1,this.jump=!1,this.time=-30,this.sp="grid",this.held=!1,this.stubs=this.cars.map(a=>a.me?null:{S:ri,x:0,y:0,z:0,yaw:0,vx:0,vy:0,r:0,ghost:0}),this.off=this.cars.map(()=>({x:0,y:0,z:0,a:0})),this.fix={n:0,sum:0,big:0},this.other={n:0,sum:0,big:0};for(let a of this.cars)a.net=!1,delete a.ai}lead(){return this.snap?this.lt-this.snap.at:0}packet(){return rb(this.heat,this.hist,this.lt)}tick(t){this.lt++;let e=pg({...t,auto:this.me.car.auto,shift:this.shiftQ,reset:this.resetQ});if(this.shiftQ=0,this.resetQ=!1,this.hist.set(this.lt,e),this.hist.delete(this.lt-600),!this.snap)return;this.advance(e);let n=Math.exp(-Vn*9);for(let s of this.off)s.x*=n,s.y*=n,s.z*=n,s.a*=n}advance(t){let e=this.sim,n=this.snap.me;if(this.time+=Vn,mg(e,t),t.shift&&e.shift(t.shift),this.sp==="grid"){let s=t.throttle;Object.assign(e.input,{steer:0,throttle:0,brake:0,hand:0}),e.step(Vn+Wf),e.vx=0,this.revs=(this.revs||1100)+(1100+s*5600-(this.revs||1100))*Math.min(1,Vn*7),e.rpm=this.revs,this.time>=0&&(this.sp="race");return}e.ghost=Math.max(0,(e.ghost||0)-Vn);for(let s=0;s<2;s++){e.step((Vn+Wf)/2);for(let r of this.stubs)r&&(this.carry(r,Vn/2),r.on&&zf(e,{...r}))}}carry(t,e){let n=this.t,s=Math.abs(t.vs);t.age+=e,t.age<.3&&(t.vs=Math.max(0,t.vs+t.acc*e));let r=n.at(n.k,t.s);t.s+=t.vs*e/Math.max(.6,1-t.u*r),t.u+=t.vu*e,t.vu*=Math.exp(-e*1.5),t.ghost=Math.max(0,t.ghost-e),this.put(t)}put(t){let e=this.t,n=e.pos(t.s,t.u,lg);t.x=n.x,t.z=n.z,t.y=n.y+t.dy,t.yaw=Math.atan2(n.tx,n.tz)+t.rel;let s=Math.atan(e.at(e.g,t.s));t.pitch=t.p0+s;let r=Math.cos(t.rel),a=Math.sin(t.rel);t.vx=t.vs*r+t.vu*a,t.vy=t.vu*r-t.vs*a}take(t){if(!t)return!1;if(t.heat!==this.heat||t.c.length!==this.cars.length)return t.heat!==this.heat;if(this.held=t.held,this.snap&&t.tick<=this.snap.tick||t.at>this.lt)return!0;let e=!this.snap,n=this.cars.map(h=>({x:h.car.x,y:h.car.y,z:h.car.z,a:h.car.yaw})),s=this.t,r=this.sim,a={hit:r.hit,bump:r.bump,shifted:r.shifted,wheelA:r.wheelA},o=e?null:{x:r.x,z:r.z},l=this.stubs.map(h=>h&&{x:h.x,z:h.z});this.snap=t;let c=3-t.spare;this.rate=Dn(1+(Math.abs(c)<=2?0:c-Math.sign(c)*2)*.008,.72,1.05),this.time=t.time,this.wait=t.wait,this.sp=t.phase,Object.assign(r,t.me),r.tAcc=0,s.locate(r.x,r.z,-1,r.loc),t.c.forEach((h,u)=>{let d=this.stubs[u];if(!d)return;let f=s.locate(h.x,h.z,-1,cg),p=Math.sin(h.yaw),v=Math.cos(h.yaw),g=p*h.vx+v*h.vy,m=v*h.vx-p*h.vy;d.s=d.s0=f.s,d.u=f.u;let y=s.pos(d.s,d.u,lg);d.vs=g*y.tx+m*y.tz,d.vu=g*y.tz-m*y.tx,d.dy=h.y-y.y,d.rel=og(h.yaw-Math.atan2(y.tx,y.tz)),d.p0=h.pitch-Math.atan(s.at(s.g,d.s)),d.acc=Dn(h.ax,-16,8),d.age=0,d.r=h.r,d.ghost=h.ghost,d.q=h,d.on=!0,this.put(d)});for(let h=Math.max(t.at+1,this.lt-360);h<=this.lt;h++)this.advance(this.hist.get(h)||qf);if(Object.assign(r,{wheelA:a.wheelA,hit:a.hit,bump:a.bump,shifted:a.shifted}),o&&t.phase==="race"){let h=Math.hypot(o.x-r.x,o.z-r.z),u=this.fix;h<6&&(u.n++,u.sum+=h,u.big=Math.max(u.big,h)),this.stubs.forEach((d,f)=>{if(d&&l[f]){let p=Math.hypot(l[f].x-d.x,l[f].z-d.z),v=this.other;p<6&&(v.n++,v.sum+=p,v.big=Math.max(v.big,p))}})}return this.cars.forEach((h,u)=>{let d=h.me?r:this.stubs[u],f=n[u],p=this.off[u],v=e||Math.hypot(f.x-d.x,f.z-d.z)>6;v&&h.me&&!e&&(this.jump=!0),Object.assign(p,v?{x:0,y:0,z:0,a:0}:{x:f.x-d.x,y:f.y-d.y,z:f.z-d.z,a:og(f.a-d.yaw)})}),!0}show(t){if(!this.snap)return;let e=this.t,n=e.length,s=this.sim,r=this.me.car;for(let l of cb)r[l]=s[l];r.shifted=s.shifted||r.shifted,s.shifted=0,r.hit=Math.max(r.hit,s.hit),s.hit=0,r.bump=Math.max(r.bump||0,s.bump||0),s.bump=0;let a=this.off[this.cars.indexOf(this.me)];r.x+=a.x,r.y+=a.y,r.z+=a.z,r.yaw+=a.a,r.yg0=(s.yg0??s.y)+a.y,e.locate(r.x,r.z,s.loc.i,r.loc),r.wheels.forEach((l,c)=>{let h=s.wheels[c];l.y=h.y+a.y,l.type=h.type}),this.cars.forEach((l,c)=>{let h=this.stubs[c],u=this.snap.c[c];if(h){let p=l.car,v=this.off[c],g=h.q;p.x=h.x+v.x,p.y=h.y+v.y,p.z=h.z+v.z,p.yaw=h.yaw+v.a,p.vx=h.vx,p.vy=h.vy,p.r=h.r,p.pitch=h.pitch,p.roll=g.roll,p.lean+=(g.lean-p.lean)*Math.min(1,t*12),p.dive+=(g.dive-p.dive)*Math.min(1,t*12),p.steer+=(g.steer-p.steer)*Math.min(1,t*20),p.rpm+=(g.rpm-p.rpm)*Math.min(1,t*16),p.gear=g.gear,p.rev=g.rev,p.lock=g.lock,p.slipR=g.slipR,p.slipF=0,p.ax=g.ax,p.ghost=h.ghost,p.input.throttle=g.throttle,p.input.brake=g.brake,p.yg0=p.y,p.wheelA+=p.vx*t/.335,e.locate(p.x,p.z,-1,p.loc);for(let m=0;m<4;m++){let y=m<2?1.33:-1.49,S=m&1?-.82:.82,M=e.surface(p.loc.s,p.loc.u+S,lb);p.wheels[m].type=M.type,p.wheels[m].y=p.y+y*Math.tan(p.pitch)+S*Math.tan(p.roll)}}let d=(h?h.s:s.loc.s)-(h?h.s0:this.s0());d>n/2&&(d-=n),d<-n/2&&(d+=n),l.prog=u.prog+d;let f=Math.floor(l.prog/20);f>=0&&l.stamp[f]===void 0&&(l.stamp[f]=this.time)});let o=this.phase;this.phase=this.sp,this.lamps=this.phase==="grid"?Dn(Math.floor(this.time+this.wait-.2),0,5):0,o==="grid"&&this.phase==="race"&&(this.go=!0),this.order.sort((l,c)=>l.done&&c.done?l.done-c.done:l.done?-1:c.done?1:c.prog-l.prog),this.order.forEach((l,c)=>{l.pos=c+1})}s0(){let t=this.snap.me;return this.s0At!==this.snap&&(this.s0At=this.snap,this.s0V=this.t.locate(t.x,t.z,-1,cg).s),this.s0V}reset(){this.resetQ=!0}event(t){if(t.h!==this.heat)return fs(t.h,0,255);if(!fs(t.g,0,this.cars.length-1)||!(t.at>0&&t.at<7200))return!1;let e=this.cars[t.g];return t.t==="lap"?fs(t.n,0,this.laps-1)?(e.splits[t.n]=t.at,!0):!1:t.t!=="done"||!fs(t.p,1,this.cars.length)?!1:(e.done||(e.done=t.at,e.place=t.p,this.onDone?.(e)),!0)}},lg={},cg={i:0,f:0,s:0,u:0},lb={y:0,type:0,edge:0,slope:0},cb=["x","y","z","yaw","vx","vy","r","vh","steer","ax","ay","gear","rpm","cut","pitch","roll","load","air","slipF","slipR","spin","lock","wheelA","rev","scrape","hitSide","lean","dive","ghost"];function vg(i){return sh.includes(i.laps)&&Object.hasOwn(ki,String(i.lv))&&typeof i.ra=="boolean"&&typeof i.rb=="boolean"&&fs(i.dir,0,1)?{laps:i.laps,level:String(i.lv),dir:i.dir,ra:i.ra,rb:i.rb}:null}function _g(i){let t=i.grid;return!fs(i.h,0,255)||!fs(i.dir,0,1)||!sh.includes(i.laps)||!Object.hasOwn(ki,String(i.lv))||!Array.isArray(t)||t.length!==9||new Set(t).size!==9||!t.includes("me")||!t.includes("friend")||!t.every(e=>e==="me"||e==="friend"||e!==Xc.num&&_i.some(n=>n.num===e))?null:{heat:i.h,laps:i.laps,level:String(i.lv),dir:i.dir,grid:t}}var $n=i=>document.getElementById(i),hb=Object.keys(ki),ia={relays:"Getting a line out.",waiting:"Waiting for your friend.",looking:"Looking for the room.",connecting:"Found each other. Connecting.",norelay:"Cannot reach any of the three free meeting services. Check your internet. A work or school network may be blocking them. Still trying.",noroom:"Nobody is answering. Check the code, and that your friend still has the room open. Still trying.",full:"That room already has two drivers in it.",version:"You and your friend have different copies of the game. Both of you: close the page, open it again, reload it once, then try again.",blocked:"You found each other, but your home internet boxes will not let the two computers connect directly. Try again, or have one of you use a phone hotspot instead of the home Wi-Fi.",left:"Your friend has left.",lost:"The connection to your friend has dropped.",bad:"The connection was closed: the other side sent something this game does not understand."},ub="A code is six letters and numbers (never I, L, O, 0 or 1).",rh=class{constructor(t){this.o=t,this.link=null,this.role="",this.code="",this.word="",this.note="",this.copied="",this.room=null,this.heat=0,this.game=null,this.page="",this.theirSpec=null,this.sentSpec="",this.away=!1,this.snapAt=0,this.owe=0,this.wait=0,this.frozen=!1;let e=$n("netCode");e.addEventListener("input",()=>{e.value=e.value.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,fo)}),e.addEventListener("keydown",n=>{n.stopPropagation(),n.key==="Enter"?(n.preventDefault(),this.join(e.value)):n.key==="Escape"?this.back():n.key==="ArrowDown"&&(n.preventDefault(),$n("netNav").querySelector("button")?.focus())}),addEventListener("pagehide",()=>{this.link&&this.link.leave()}),addEventListener("visibilitychange",()=>{this.link&&this.link.send({t:"away",on:document.hidden})}),setInterval(()=>this.sliders(),500)}get live(){return!!this.game}get host_(){return this.role==="host"}get race(){return this.game&&(this.host_?this.game.race:this.game)}get address(){return`${location.origin}${location.pathname}#room=${this.code}`}fromAddress(){let t=/^#room=([A-Za-z0-9]{6})$/.exec(location.hash),e=t&&Vf(t[1]);if(!e)return!1;try{history.replaceState(null,"",location.pathname+location.search)}catch{}return this.join(e),!0}go(t,e=""){this.page=t,this.note=e,this.copied="",this.o.show("nNet"),this.draw(!0)}title(){return{home:"Race a friend",host:this.code,join:"Room "+this.code,room:"Ready to race",pause:"Still racing"}[this.page]}words(){if(this.note)return this.note;if(this.page==="host"||this.page==="join")return ia[this.word]||"";let t=this.room;if(!t||this.page!=="room"&&this.page!=="over")return"";let[e,n]=this.host_?[t.ra,t.rb]:[t.rb,t.ra];return this.away?"Your friend has switched to another page or app.":e?"Waiting for your friend to be ready.":n?`Your friend is ready${this.page==="over"?" to go again":""}.`:""}text(){return{home:"Two people, two computers, one race. The computer drives the other seven cars. Your handling sliders stay your own.",host:"Send your friend the link, or this code. Keep this page open.",join:"",room:`You both start in the middle of the grid. ${this.host_?"You choose":"Your friend chooses"} the laps, the rivals and the direction.`,pause:"An online race cannot be paused. Your car is rolling with nobody on the pedals."}[this.page]||""}items(){let t=this.room,e=this.host_,n=t&&(e?t.ra:t.rb),s=[n?"Not ready":this.page==="over"?"Race again":"Ready",()=>this.ready(!n),"big"],r=["Leave",()=>this.leave()];switch(this.page){case"home":return[["Get a code",()=>this.host(),"big"],["Join with a code",()=>{let a=$n("netCode").value;this.o.pick(a)||(a?this.join(a):$n("netCode").focus())}],["Back",()=>this.back()]];case"host":return[[this.copied==="link"?"Link copied":"Copy the link",()=>this.copy("link"),"big"],[this.copied==="code"?"Code copied":"Copy the code",()=>this.copy("code")],["Cancel",()=>this.leave()]];case"join":{let a=["full","version","blocked"].includes(this.word);return[...a?[["Try again",()=>this.join(this.code),"big"]]:[],[a?"Back":"Cancel",()=>this.leave()]]}case"room":return[s,[`Laps: ${t.laps}`,()=>this.change("laps",1),"","laps",!e],[`Rivals: ${t.level}`,()=>this.change("level",1),"","level",!e],[`Direction: ${Yr[t.dir]}`,()=>this.change("dir",1),"","dir",!e],r];case"pause":return[["Carry on",()=>this.o.resume(),"big"],["Leave the race",()=>this.leave()]];case"over":return t?[s,[`Laps: ${t.laps}`,()=>this.change("laps",1),"","laps",!e],[`Rivals: ${t.level}`,()=>this.change("level",1),"","level",!e],[`Direction: ${Yr[t.dir]}`,()=>this.change("dir",1),"","dir",!e],r]:[[e?"Open the room again":"Join again",()=>{let a=this.code;this.leave(),e?this.host():this.join(a)},"big"],["Main menu",()=>{this.leave(),this.back()}]]}return[]}draw(t=!1){if(!this.page)return;let e=this.page==="over",n=$n(e?"netOver":"netNav"),s=[...n.children].indexOf(document.activeElement);$n(e?"netWord2":"netWord").textContent=this.words(),e||(this.o.head(this.title(),this.text()),$n("netLink").textContent=this.page==="host"?this.address:"",$n("netCode").hidden=this.page!=="home",this.page==="home"&&t&&($n("netCode").value=this.role==="guest"?this.code:""),$n("netFine").hidden=this.page!=="home",document.body.classList.toggle("code",this.page==="host"));let r=this.items();for(;n.children.length>r.length;)n.lastChild.remove();r.forEach(([a,o,l,c,h],u)=>{let d=n.children[u];d||(d=document.createElement("button"),n.append(d)),d.textContent=a,d.onclick=o,d.className=l?"big":"",d.dataset.k=c||"",d.disabled=!!h}),(t||s>=0)&&n.children[t?0:Math.min(s,r.length-1)]?.focus()}back(){this.page==="home"?(this.drop(),this.page="",this.o.show("nMain")):this.page==="pause"?this.o.resume():this.page!=="over"&&this.leave()}turn(t,e){let n=t?.dataset?.k;return n?(this.change(n,e),!0):!1}change(t,e){let n=this.room;if(!n||!this.host_||n.ra)return;let s=t==="laps"?sh:t==="dir"?[0,1]:hb;n[t]=s[(s.indexOf(n[t])+e+s.length)%s.length],n.rb=!1,this.sendRoom()}copy(t){let e=()=>{this.note="",this.copied=t,this.draw()},n=()=>{this.note="This browser will not copy for you: select the text and copy it by hand.",this.draw()};try{navigator.clipboard.writeText(t==="link"?this.address:this.code).then(e,n)}catch{n()}}host(t){(!this.code||!this.host_)&&(this.code=ag()),this.connect("host"),this.go("host",t)}join(t){let e=Vf(t);if(!e){this.go("home",ub),$n("netCode").value=String(t||"");return}this.code=e,this.connect("guest"),this.go("join")}leave(){let t=this.live||this.page==="over";this.drop(),t&&this.o.closed(),this.go("home")}drop(){this.link&&this.link.leave(),this.link=null,this.game=null,this.room=null,this.away=!1,this.frozen=!1,this.tag()}connect(t){this.drop(),this.role=t,this.word="",this.sentSpec="",this.theirSpec=null;let e=this.link=new eh(t,this.code,{status:n=>{e===this.link&&(this.word=n,t==="host"&&(n==="version"||n==="blocked")?(this.note=ia[n],this.word="waiting"):n==="connecting"&&(this.note=""),this.draw(this.page==="join"&&["full","version","blocked"].includes(n)))},open:()=>{this.room={...this.o.pref(),ra:!1,rb:!1},this.away=!1,this.go("room"),t==="host"&&this.sendRoom(),this.sliders(),document.hidden&&e.send({t:"away",on:!0})},msg:n=>this.message(n),bin:n=>{let s=this.game;s&&(this.host_?s.input(n):s.take(xg(n)))&&(this.snapAt=performance.now())},closed:n=>this.closed(n)})}closed(t){this.link=null;let e=this.game,n=this.host_,s=e&&n&&!this.race.me.done;if(this.room=null,this.away=!1,s){e.drop(),this.game=null,this.tag(),this.page="",this.o.alone(`${ia[t]} The computer has the other car now.`);return}if(this.page==="over"){e&&n&&e.drop(),this.game=null,this.tag(),this.note=ia[t],this.draw(!0);return}this.game=null,this.tag(),e&&this.o.closed(),n?this.host(`${ia[t]} Your room is open again with the same code.`):this.go("home",`${ia[t]}${t==="left"?"":" Join again with the same code: it is still in the box."}`)}sendRoom(){let t=this.room;this.link&&t&&this.link.send({t:"room",laps:t.laps,lv:t.level,dir:t.dir,ra:t.ra,rb:t.rb}),this.draw()}over(){this.page="over",this.note="",this.draw(!0)}ready(t){let e=this.room;!e||!this.link||(this.sliders(),this.host_?(e.ra=t,this.sendRoom(),this.maybeStart()):(e.rb=t,this.link.send({t:"ready",on:t}),this.draw()))}sliders(){if(!this.link||this.host_||this.link.state!=="open")return;let t=fg(),e=JSON.stringify(t);e!==this.sentSpec&&(this.sentSpec=e,this.link.send({t:"spec",s:t}))}maybeStart(){let t=this.room;if(!this.host_||!t.ra||!t.rb||!this.theirSpec)return;t.ra=t.rb=!1,this.heat=this.heat+1&255;let e={heat:this.heat,laps:t.laps,level:t.level,dir:t.dir},n=this.game=new nh(this.o.track(t.dir),this.o.car(),e,this.theirSpec);this.link.send({t:"start",h:e.heat,laps:e.laps,lv:e.level,dir:e.dir,grid:n.grid}),this.start(n.race)}start(t){this.owe=0,this.wait=0,this.frozen=!1,this.snapAt=this.sentAt=performance.now(),this.page="",this.lastN=2,this.o.begin(t)}message(t){let e=this.room;if(!e)return!1;if(t.t==="away")return typeof t.on!="boolean"?!1:(this.away=t.on,this.draw(),!0);if(this.host_){if(t.t==="spec"){let n=dg(t.s);return n?(this.theirSpec=n,this.game&&this.game.spec(n),!0):!1}return t.t!=="ready"||typeof t.on!="boolean"?!1:(this.game&&!this.race.friend.done||(e.rb=t.on,this.sendRoom(),this.maybeStart()),!0)}if(t.t==="room"){let n=vg(t);return n?(this.room=n,this.draw(),!0):!1}if(t.t==="start"){let n=_g(t);return n?(e.ra=e.rb=!1,this.heat=n.heat,this.game=new ih(this.o.track(n.dir),this.o.car(),n),this.start(this.game),!0):!1}return t.t==="lap"||t.t==="done"?this.game?this.game.event(t):!0:!1}frame(t,e){let n=this.game,s=this.host_,r=performance.now(),a=r-this.snapAt,o=0;if(s?(t>1500&&(this.wait=1.5,this.owe=0),this.wait-=Math.min(.25,t/1e3),this.frozen=this.wait>0):this.frozen=!!n.snap&&(n.held||a>700),this.frozen){r-this.sentAt>60&&(this.sentAt=r,s&&(n.tick++,this.link.sendFast(n.snapshot(!0)))),this.tag(a);return}this.owe+=Math.min(.25,t/1e3)/Vn*(s?1:n.rate),o=Math.abs(this.owe-this.lastN)<.8?this.lastN:Math.max(0,Math.round(this.owe)),this.owe-=o,this.lastN=Math.min(o,8);for(let l=0;l<o;l++)s?(n.step(()=>e(Vn)),n.tick%4===0&&this.link.sendFast(n.snapshot())):(e(Vn),n.tick(this.o.car().input));if(s)for(let l of n.events())this.link.send(l);else o&&this.link.sendFast(n.packet()),n.show(o*Vn),n.jump&&(n.jump=!1,this.o.cut());this.tag(a)}tag(t=0){let e=$n("netTag"),n="",s=!0;this.game&&this.link&&(this.frozen?n=this.host_||this.game.held?"Carrying on in a moment":"Waiting for your friend\u2019s computer":this.away?n="Your friend has switched to another page":t>1500?n="Nothing heard from your friend\u2019s computer":(n=this.link.rtt===null?"Online":`Online  ${Math.round(this.link.rtt/5)*5} ms`,s=!1)),this.tagged!==n&&(this.tagged=n,e.textContent=n,e.hidden=!n,e.className=s?"bad":"")}get state(){let t=this.game,e=t&&!this.host_&&t.fix;return{role:this.role,page:this.page,code:this.code,word:this.word,note:this.note,words:this.words(),room:this.room&&{...this.room},link:this.link&&this.link.state,rtt:this.link&&this.link.rtt,build:ta,frozen:this.frozen,away:this.away,tag:this.tagged,heat:this.heat,live:this.live,fix:e&&e.n?{own:e.sum/e.n,big:e.big,n:e.n,others:t.other.sum/t.other.n,lead:t.lead(),rate:t.rate}:null,starved:t&&this.host_&&t.tick?t.starved/t.tick:0}}};var fb=[0,1,2,3,8,9,12,13,14,15],ps=17,yg=0,db=1,pb=2,mb=9,Mg="ABCDEFGHJKMNPQRSTUVWXYZ23456789",Pg=Object.freeze({pressed:!1,touched:!1,value:0}),gb=Array(ps).fill(Pg),xb=[0,0,0,0],vb=navigator.getGamepads?navigator.getGamepads.bind(navigator):()=>[],Sg=new WeakMap,js=new Map,te=null,qe=null,Zf=!1,bg=!1,vo=!1,sa="",Lg=0,ms=!1,Ng=0,ds=null,ra="",yo=-1,wg=0,xo=!0,ah="",oh=0,Tg=0,Yf=!1,_b=()=>{try{return Array.from(vb()||[])}catch{return[]}},Dg=i=>i&&i.connected&&i.mapping==="standard",lh=()=>qe?qe.el:te&&te.root?te.root():null,Eg=(i,t,e)=>({id:i.id,index:i.index,connected:!0,mapping:i.mapping,timestamp:i.timestamp,vibrationActuator:i.vibrationActuator,axes:e,buttons:t});function Ug(){let i=_b(),t=!!lh(),e=!!(te&&te.own&&te.own()),n=t||Zf&&!t||bg&&!e;for(let s of js.keys())s>=i.length&&js.delete(s);for(let s=0;s<i.length;s++){let r=i[s];if(!Dg(r)){js.delete(s);continue}let a=js.get(s),o=!a;o&&js.set(s,a={held:new Uint8Array(ps),prev:new Uint8Array(ps),ignore:new Uint8Array(ps),mute:new Uint8Array(ps)});let l=vo||o&&(Ng<3||performance.now()<800);for(let c=0;c<ps;c++){let h=r.buttons[c],u=h&&(c===6||c===7?h.value>.5:h.pressed)?1:0;a.held[c]=u,u?l&&(a.ignore[c]=a.mute[c]=1):a.ignore[c]=a.mute[c]=0}if(n)for(let c of fb)a.held[c]&&(a.mute[c]=1)}return vo=!1,Zf=t,bg=e,i}function Ag(){let i=Ug(),t=Zf,e=i;for(let n=0;n<i.length;n++){let s=i[n],r=js.get(n);!Dg(s)||!r||(t||sa?(e===i&&(e=i.slice()),e[n]=Eg(s,gb,xb)):r.mute.some(a=>a)&&(e===i&&(e=i.slice()),e[n]=Eg(s,Array.from(s.buttons,(a,o)=>r.mute[o]?Pg:a),s.axes)))}return e}var yb="button,select,input,a[href]:not([target]),[data-pad]",Jf=i=>((i.type==="radio"||i.type==="checkbox")&&i.closest("label")||i).getBoundingClientRect(),aa=i=>[...i.querySelectorAll(yb),...i.matches("[data-pad]")?[i]:[]].filter(t=>!t.disabled&&!t.closest("[data-nopad]")&&t.type!=="hidden"&&(t.type!=="radio"||t.checked)&&(t.offsetParent||t===i)&&Jf(t).width>0&&getComputedStyle(t).visibility!=="hidden"),ch=i=>(qe?"padsel":te.cls&&te.cls(i))||"padsel",Fg=i=>i.dataset.k||i.id||(i.dataset.id||"")+(i.dataset.slot||"");function _o(i,t){let e=ch(i),n=null;return te.domFocus&&!qe&&t.includes(document.activeElement)&&(n=document.activeElement),n=n||t.find(s=>s.classList.contains(e))||i===ds&&ra&&t.find(s=>Fg(s)===ra)||i===ds&&!ra&&yo>=0&&t[Math.min(yo,t.length-1)]||t.find(s=>s.hasAttribute("data-first"))||t[0],n||null}function Hi(i,t,e){let n=ch(i);for(let s of i.querySelectorAll("."+n))s!==t&&s.classList.remove(n);t&&((ms||n!=="padsel")&&t.classList.add(n),ra=Fg(t),yo=aa(i).indexOf(t),te.domFocus&&!qe&&!/^(text|)$/.test(t.tagName==="INPUT"?t.type:"x")&&document.activeElement!==t&&t.focus({preventScroll:!0}),e&&(t.closest("label")||t).scrollIntoView({block:te.centre?"center":"nearest",behavior:"auto"}))}function Rg(i,t,e,n){let s=Jf(t),r=!!n,a=e||n,o=null,l=1e9,c=f=>r?f.top:f.left,h=f=>r?f.bottom:f.right,u=f=>r?f.left:f.top,d=f=>r?f.right:f.bottom;for(let f of i){if(f===t)continue;let p=Jf(f),v=(c(p)+h(p))/2,g=(c(s)+h(s))/2;if((v-g)*a<4||r&&Math.min(h(p),h(s))-Math.max(c(p),c(s))>.7*Math.max(h(p)-c(p),h(s)-c(s)))continue;let m=Math.max(0,a>0?c(p)-h(s):c(s)-h(p)),y=Math.max(0,u(p)-d(s),u(s)-d(p));if(!r&&y>0||r&&(a>0?h(p)<=h(s)+2&&c(p)<=c(s)+2:c(p)>=c(s)-2&&h(p)>=h(s)-2))continue;let S=m+y*3+Math.abs(u(p)+d(p)-u(s)-d(s))*.04;S<l&&(l=S,o=f)}return o}var $f=i=>[i,...i.querySelectorAll("*")].find(t=>t.scrollHeight>t.clientHeight+4&&/auto|scroll/.test(getComputedStyle(t).overflowY))||null;function Mb(i,t,e){let n=aa(i),s=_o(i,n);if(!s){let a=$f(i);a&&(a.scrollTop+=e*120);return}if(t){if(s.type==="range"){t>0?s.stepUp(2):s.stepDown(2),s.dispatchEvent(new Event("input",{bubbles:!0})),s.dispatchEvent(new Event("change",{bubbles:!0})),Hi(i,s);return}if(s.type==="radio"){let a=[...i.querySelectorAll("input[type=radio]")].filter(l=>l.name===s.name&&!l.disabled),o=a[a.indexOf(s)+t];if(o){o.click(),o.isConnected&&Hi(i,o);return}}else if(s.tagName==="SELECT"){let a=s.selectedIndex+t;a>=0&&a<s.options.length&&(s.selectedIndex=a,s.dispatchEvent(new Event("change",{bubbles:!0})));return}else{if(!qe&&te.change&&te.change(s,t,i))return;if(s.type==="checkbox"){s.click();return}}}let r=Rg(n,s,t,e);if(!r&&e){let a=$f(i),o=a&&a.scrollTop;if(a&&(a.scrollTop+=e*120,Math.abs(a.scrollTop-o)>1))return;let l=s,c;for(;(c=Rg(n,l,0,-e))&&c!==s;)l=c;l!==s&&(r=l)}r&&(te.tick&&te.tick(),Hi(i,r,!0))}function Cg(i){let t=_o(i,aa(i));if(t){if(Hi(i,t),t.tagName==="INPUT"&&/^(text|)$/.test(t.type)){te.edit&&te.edit(t);return}if(t.tagName==="SELECT"){t.selectedIndex=(t.selectedIndex+1)%t.options.length,t.dispatchEvent(new Event("change",{bubbles:!0}));return}if(t.tagName==="A"){te.open&&te.open(t),Bg(t.href);return}t.click()}}var Ig=()=>{let i=document.activeElement;i&&i.tagName==="INPUT"&&/^(text|)$/.test(i.type)&&i.blur()};function Og(){requestAnimationFrame(Og),Ng++;let i=Ug(),t=lh(),e=performance.now(),n=Math.min(50,e-Tg),s=new Uint8Array(ps),r=!1,a=0,o=0,l=0,c=!1;for(let[v,g]of js){for(let _=0;_<ps;_++)g.held[_]&&(c=!0),g.held[_]&&!g.prev[_]&&!g.ignore[_]&&(s[_]=1,r=!0),g.prev[_]=g.held[_];let m=i[v],y=m.axes,S=_=>g.held[_]&&!g.ignore[_]?1:0,M=S(15)-S(14),b=S(13)-S(12);if(!M&&!b){let _=ah?.35:.55,x=y[0]||0,w=y[1]||0;Math.abs(w)>=Math.abs(x)?b=Math.abs(w)>_?Math.sign(w):0:M=Math.abs(x)>_?Math.sign(x):0}(M||b)&&(a=M,o=b),Math.abs(y[3]||0)>.25&&(l=y[3])}if(Tg=e,sa){if(!c||e>Lg){let v=sa;sa="",location.href=v}return}if(r&&te.sound&&te.sound(),!t){(r||a||o)&&(ms=!0),ds=null,xo=!0,ah="",te.own&&te.own()&&(r||a||o)&&(te.used&&te.used(),Ig());return}if(t!==ds){let v=ds,g=v&&Sg.get(t);v&&Sg.set(v,[ra,yo]);for(let m of document.querySelectorAll(".padsel"))m.classList.remove("padsel");if([ra,yo]=g||["",-1],xo=!0,!v){wg=e+(qe?0:300),ds=t,Hi(t,_o(t,aa(t)),!1);return}ds=t}e<wg&&(s.fill(0),r=!1);let h=ch(t),u=a||o?`${a},${o}`:"";xo&&(u||(xo=!1));let d=0;xo||(u?u!==ah?(d=1,oh=400,Yf=!0):Yf&&(oh-=n)<=0&&(d=1,oh=130):(oh=0,Yf=!1)),ah=u;let f=r||d;if(f&&(te.used&&te.used(),Ig()),f&&!ms&&(ms=!0,h==="padsel"&&(d||s[yg]))){Hi(t,_o(t,aa(t)),!0);return}if(s[yg]?Cg(t):s[db]?qe?qe.close():te.back&&te.back(t):s[mb]?!qe&&!(te.start&&te.start(t))&&Cg(t):s[pb]&&(qe||te.del)?qe?qe.del():te.del(t):d&&Mb(t,a,o),l&&!qe){let v=$f(t);v&&(v.scrollTop+=l*14)}let p=lh();if(p&&p===ds&&ms){let v=aa(p),g=_o(p,v);g&&!g.classList.contains(ch(p))&&Hi(p,g)}}var Kf=()=>{if(ms){ms=!1;for(let i of document.querySelectorAll(".padsel"))i.classList.remove("padsel")}};function jf({value:i="",title:t="Room code",done:e}){qe&&qe.close();let n=document.createElement("div"),s=(y,S,M)=>{let b=document.createElement(y);return S&&(b.className=S),M!==void 0&&(b.textContent=M),y==="button"&&(b.type="button"),b};n.id="padcode",n.setAttribute("role","dialog"),n.setAttribute("aria-label",t);let r=i.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,6),a=s("div","pc"),o=s("p","pcCode"),l=s("div","pcGrid"),c=s("div","pcRow"),h=s("button","pcGo","Join"),u=s("button","","Back"),d=()=>{o.textContent=r.padEnd(6,"\xB7"),h.disabled=r.length<6},f=y=>{r.length<6&&(r+=y),d(),r.length===6&&Hi(n,h)},p=()=>{r=r.slice(0,-1),d()};for(let y of Mg){let S=s("button","",y);S.dataset.k=y,S.onclick=()=>f(y),l.append(S)}let v=s("button","pcDel","Del");v.dataset.k="del",v.onclick=p,l.append(v),h.dataset.k="join",u.dataset.k="back";let g=y=>{if(y.metaKey||y.ctrlKey||y.altKey)return;let S=y.key.toUpperCase();y.stopImmediatePropagation(),S!=="TAB"&&(y.preventDefault(),S==="ESCAPE"?m():S==="BACKSPACE"?p():S==="ENTER"?r.length===6&&h.click():S.length===1&&Mg.includes(S)&&f(S))},m=()=>{removeEventListener("keydown",g,!0),n.remove(),qe=null};return h.onclick=()=>{let y=r;m(),e(y)},u.onclick=m,c.append(h,u),a.append(s("h2","",t),o,l,c,s("p","pcHint","A picks a letter. X deletes. B goes back.")),n.append(a),document.body.append(n),addEventListener("keydown",g,!0),d(),qe={el:n,close:m,del:p},r.length===6&&h.setAttribute("data-first",""),qe}function Bg(i){sa=new URL(i,location.href).href,Lg=performance.now()+1500}var hh=/\.github\.io$/i.test(location.hostname)?"/games/":"";function zg(i){return i.hidden=!hh,i.onclick=()=>Bg(hh),i}var kg=()=>ms,Qf=i=>{let t=lh();t&&i&&Hi(t,i,!0)};function Hg(i){if(te=i,navigator.getGamepads)try{navigator.getGamepads=Ag}catch{Object.defineProperty(navigator,"getGamepads",{value:Ag,configurable:!0})}addEventListener("mousedown",Kf,!0),addEventListener("mousemove",t=>{Math.abs(t.movementX)+Math.abs(t.movementY)>3&&Kf()}),addEventListener("keydown",()=>{qe||Kf()},!0);for(let t of["pointerup","keydown","touchend","click"])addEventListener(t,()=>{te.sound&&te.sound()},!0);addEventListener("focus",()=>{vo=!0}),document.addEventListener("visibilitychange",()=>{vo=!0}),addEventListener("pageshow",t=>{t.persisted&&(sa="",vo=!0)}),requestAnimationFrame(Og)}var Gg=[["rate","How fast the wheel turns"],["lockK","How far the wheel turns"],["mu","Front grip"],["muR","Rear grip"],["brake","Brake power"],["tail","Tail out under braking",0,.4],["help","Self-correction",0,2]],td="mt-handling",Qs=Object.fromEntries(Gg.map(([i])=>[i,gn[i]])),Un=document.createElement("div");Un.id="tune";Un.hidden=!0;Un.style.cssText="position:fixed;left:16px;bottom:16px;z-index:20;width:300px;padding:12px 14px;background:rgba(10,18,26,.82);color:#fff;font:13px system-ui,sans-serif;border-radius:8px";var Mo={};try{Mo=JSON.parse(localStorage.getItem(td))||{}}catch{}var Vg=[];Un.innerHTML="<b>Handling (H to hide)</b>";for(let[i,t,e,n]of Gg){let s=document.createElement("label"),r=document.createElement("span"),a=document.createElement("input");a.type="range",a.min=e??Qs[i]*.6,a.max=n??Qs[i]*1.5,a.step=(a.max-a.min)/100,a.style.width="100%";let o=l=>{gn[i]=l;let c=Qs[i]?Math.round(l/Qs[i]*100):0;r.textContent=" "+c+"%"};a.value=Mo[i]??Qs[i],o(+a.value),a.oninput=()=>{o(+a.value),Mo[i]=gn[i],localStorage.setItem(td,JSON.stringify(Mo))},a.onchange=()=>a.blur(),s.style.cssText="display:block;margin-top:8px",s.append(t,r,a),Un.append(s),Vg.push([i,a,o])}var So=document.createElement("button");So.textContent="Put them all back";So.style.marginTop="10px";So.onclick=()=>{Mo={},localStorage.removeItem(td);for(let[i,t,e]of Vg)t.value=Qs[i],e(Qs[i]);So.blur()};var gs=document.createElement("button");gs.textContent="Done";gs.style.marginTop="4px";gs.onclick=()=>Gi.open(!1);var Wg=i=>{Un.style.left=i?"auto":"16px",Un.style.right=i?"7vw":"auto"},Gi={box:Un,get menu(){return!gs.hidden&&!Un.hidden},open(i){Un.hidden=!i,gs.hidden=!i,Wg(i)}};gs.hidden=!0;Un.append(So,gs);document.body.append(Un);addEventListener("keydown",i=>{i.code==="KeyH"&&!i.repeat&&(Un.hidden=!Un.hidden,gs.hidden=!0,Wg(!1))});var st=i=>document.getElementById(i),Kg=new URLSearchParams(location.search),id=Kg.has("test"),an={get:(i,t)=>{try{return JSON.parse(localStorage.getItem("mt."+i))??t}catch{return t}},set:(i,t)=>{try{localStorage.setItem("mt."+i,JSON.stringify(t))}catch{}}},I=window.__mt={mode:"menu",errs:[],auto:!1},yi=(i,t,e)=>i<t?t:i>e?e:i,er=Kg.get("q")||an.get("quality","high"),Tn=an.get("cam",0),Zg=["chase","far chase","bonnet","driver"],vs=i=>i==null?"\u2013":`${Math.floor(i/60)}:${(i%60).toFixed(2).padStart(5,"0")}`;async function Sb(){let i=I.r=new Ec({canvas:st("c"),antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:id});i.shadowMap.enabled=!0,i.shadowMap.type=Fs,i.autoClear=!1,i.info.autoReset=!0,i.toneMapping=Zn,i.outputColorSpace=nn,nf.v=er==="low"?4:8;let t=async(p,v)=>new v(await(await fetch(p+"?v=20270102a")).arrayBuffer()),[e,n,s,r,a,o]=await Promise.all([fetch("track.json?v=20270102a").then(p=>p.json()),t("terrain.bin",Uint16Array),t("trees.bin",Float32Array),t("far.bin",Float32Array),t("houses.bin",Float32Array),t("env.bin",Uint16Array)]),l=I.T=new Cc(e,n),c=I.D=new Ws(l),h=new is(o,256,128,Ln,Ke);{let v=new Uint16Array(1024);for(let g=0;g<64;g++)v.set(o.subarray(g*1024,g*1024+1024)),o.copyWithin(g*1024,(127-g)*1024,(128-g)*1024),o.set(v,(127-g)*1024)}h.mapping=kr,h.minFilter=h.magFilter=be,h.needsUpdate=!0;let u=new Xr(i),d=u.fromEquirectangular(h).texture;st("state").textContent="Building the lap",await new Promise(p=>setTimeout(p,20)),I.Ts=[l,l.reversed()],I.Ds=[c,new Ws(I.Ts[1])];let f=I.W=new Ic(l,{trees:s,far:r,houses:a,v:c.v},er,d,{t:I.Ts[1],v:I.Ds[1].v});f.scene.environmentRotation.y=94.2/57.29578,I.V=new Fc,await I.V.load(f.scene,er),I.R=new jc,await I.R.load(f.scene,l),I.car=new xi(l),I.post=new Pc(i,er),I.cam=new Oe(60,1,.3,16e3),I.cam.layers.enable(1),I.snd=new Oc,I.snd.mute=!an.get("sound",!0),await new Promise((p,v)=>{let g=bc,m=performance.now();(function y(){let S=[];f.scene.traverse(M=>{for(let b of[].concat(M.material||[]))b.map&&b.map.isTexture&&!b.map.image&&S.push(1)}),!S.length||performance.now()-m>15e3?p():setTimeout(y,40)})()}),await new Promise(p=>setTimeout(p,150)),f.impostors(i),Xg(),addEventListener("resize",Xg),st("state").textContent="Warming up",await new Promise(p=>setTimeout(p,10));for(let p of f.chunks)p.det.visible=!0,p.grass&&(p.grass.visible=!0);f.settle(new X(l.x[0],l.y[0],l.z[0])),ca(Mi),i.setRenderTarget(I.post.rt),i.compile(f.scene,I.cam);for(let p in I.R.cars)i.initTexture(I.R.cars[p].lv);I.car.place(I.T.length-400),I.car.vx=45,I.car.gear=3,Ab(),Db(),zb(),Lb(),Nb(),ud(1/60),st("state").textContent=wt.active?"Controller ready":"Press a button on the controller to wake it",st("go").disabled=st("race1").disabled=!1,st("race1").focus(),I.ready=window.__booted=!0,id||requestAnimationFrame(l0),Ae.fromAddress()}var bb=new Qc,Io=new th(an.get("sharp",1)),Po=1;function Xg(){let i=innerWidth,t=innerHeight,e={high:1.45,medium:1.25,low:1}[er],n=Math.min(devicePixelRatio||1,e);I.r.setPixelRatio(n),I.r.setSize(i,t,!1),I.post.size(i*n,t*n),I.post.view(Po),I.cam.aspect=i/t,I.cam.updateProjectionMatrix()}var wn={},bo=0;addEventListener("keydown",i=>{if(i.repeat){/Arrow|Space/.test(i.code)&&i.preventDefault();return}wn[i.code]=!0,/Arrow|Space/.test(i.code)&&I.mode!=="menu"&&i.preventDefault(),wb(i.code)});addEventListener("keyup",i=>{wn[i.code]=!1});addEventListener("blur",()=>{for(let i in wn)wn[i]=!1;I.mode==="drive"&&!id&&!Ae?.live&&hd()});function wb(i){I.ready&&(I.mode==="drive"?i==="KeyC"?No(Tn+1):i==="KeyR"?ld():i==="KeyT"?vh():i==="Escape"||i==="KeyP"?hd():i==="KeyM"?(I.car.auto=!I.car.auto,qi(I.car.auto?"Automatic gears":"Manual gears: Q and E")):i==="KeyE"?ph(1):i==="KeyQ"&&ph(-1):i==="Escape"&&Jg())}function Jg(){Si==="nNet"?Ae.back():Si==="nSetup"?Xi("nMain"):Si==="nResult"?Ae.page!=="over"&&Lo():I.started&&_h()}function ph(i){I.car.auto&&(I.car.auto=!1,qi("Manual gears")),I.race?.guest?I.race.shiftQ=i:I.car.shift(i)}function Tb(i){jm(i);let t=I.car.input;if(I.auto||I.mode==="menu"&&!I.started){I.D.drive(I.car);return}if(Ae?.live&&I.mode==="menu"){I.race.over||Object.assign(t,{steer:0,throttle:0,brake:0,hand:0});return}let e=(wn.ArrowLeft||wn.KeyA?1:0)-(wn.ArrowRight||wn.KeyD?1:0),n=e===0?7.5:Math.sign(e)!==Math.sign(bo)&&bo?11:4.6;bo+=yi(e-bo,-n*gn.rate*i,n*gn.rate*i);let s=bo,r=wn.ArrowUp||wn.KeyW?1:0,a=wn.ArrowDown||wn.KeyS?1:0;wt.active&&(Math.abs(wt.lx)>.02&&(s=-Math.sign(wt.lx)*Math.pow(Math.abs(wt.lx),1.6)),r=Math.max(r,wt.rt),a=Math.max(a,wt.lt),Ks(bn.Y)&&No(Tn+1),Ks(bn.X)&&ld(),Ks(bn.VIEW)&&vh(),Ks(bn.START)&&hd(),Ks(bn.RB)&&ph(1),Ks(bn.LB)&&ph(-1)),t.steer=s,t.throttle=r,t.brake=a,t.hand=wn.Space||wt.active&&Bf(bn.A)?1:0}function No(i){Tn=(i%4+4)%4,an.set("cam",Tn),I.post.cut(),I.camN=null,st("cam").textContent="Camera: "+Zg[Tn]}var Ot=I.lap={t:0,on:!1,last:null,best:null,prev:0,prog:0,sp:[],bs:null,sec:0},$g=()=>"best-tin-whistle"+(I.dir?"-anticlockwise":""),uh=[0,2850,4300];function ca(i){if(I.dir===i)return;I.dir=i,I.T=I.Ts[i],I.D=I.Ds[i],I.car.t=I.T,I.W.face(i),I.R.face(I.T),I.tv=null,uh=i?[0,I.T.length-4300,I.T.length-2850]:[0,2850,4300];let t=an.get($g(),null);Ot.best=t?t.t:null,Ot.bs=t?t.sp:null,Ot.last=null,Ot.on=!1}function od(){I.car.place(I.T.length-400),I.car.vx=45,I.car.gear=3,I.tv=null,I.post.cut()}function vh(){if(I.race)return qi(Ae.live?"No restarts online":"To restart, pause first");let i=I.car;i.place(I.T.length-34,1.9),Ot.t=0,Ot.on=!1,Ot.prog=0,Ot.prev=i.loc.s,Ot.sp=[],Ot.sec=0,I.camN=null,I.post.cut(),qi("Go"),I.snd.beep(880,.3)}function ld(){if(I.race){if(I.race.phase!=="race"||I.race.over)return;I.race.reset(I.race.me),I.camN=null,I.post.cut();return}let i=I.car,t=i.loc.s,e=i.input;i.place(t,yi(I.T.at(I.T.line,t),-2,2)),i.input=e,I.camN=null,I.post.cut()}function Eb(i){let t=I.car,e=I.T.length,n=t.loc.s-Ot.prev;n>e/2&&(n-=e),n<-e/2&&(n+=e);let s=Ot.prev+n>=e;if(Ot.prog+=n,Ot.on&&(Ot.t+=i),Ot.prev=t.loc.s,Ot.on)for(let r of[1,2])Ot.sec===r-1&&t.loc.s>=uh[r]&&t.loc.s<uh[r]+60&&Ot.prog>uh[r]-60&&(Ot.sp[r]=Ot.t,Ot.sec=r,mh(Ot.t,Ot.bs?.[r]));if(s){let r=t.loc.s/Math.max(5,t.speed);if(Ot.on&&Ot.prog>e*.97&&Ot.t>60){let a=Ot.t-r;Ot.last=a,Ot.sp[3]=a,mh(a,Ot.bs?.[3]),Ot.best==null||a<Ot.best?(Ot.best=a,Ot.bs=Ot.sp.slice(),an.set($g(),{t:a,sp:Ot.bs}),qi(`Best lap ${vs(a)}`,3.5)):qi(`Lap ${vs(a)}`,3)}Ot.on=!0,Ot.t=r,Ot.prog=t.loc.s,Ot.sp=[],Ot.sec=0}}function mh(i,t){if(t==null)return;let e=i-t,n=st("split");n.textContent=(e>0?"+":"\u2212")+Math.abs(e).toFixed(2),n.className="on "+(e>0?"up":"dn"),clearTimeout(mh.q),mh.q=setTimeout(()=>n.className="",3500)}var sd=0;function qi(i,t=1.4){st("msg").textContent=i,st("msg").classList.add("on"),sd=t}function Ab(){st("go").disabled=st("race1").disabled=!0,st("go").onclick=i0,Ib(),st("cam").textContent="Camera: "+Zg[Tn],st("cam").onclick=()=>No(Tn+1),st("qual").textContent="Graphics: "+er,st("qual").onclick=()=>{let t=["high","medium","low"];an.set("quality",t[(t.indexOf(er)+1)%3]),location.search="",location.reload()};let i=()=>{st("snd").textContent="Sound: "+(I.snd.mute?"off":"on")};i(),st("snd").onclick=()=>{I.snd.set(I.snd.mute),an.set("sound",!I.snd.mute),i()},zg(st("hub")),st("tuneB").onclick=()=>Gi.open(!0),st("keysB").onclick=()=>{st("keys").hidden=!st("keys").hidden},addEventListener("keydown",t=>{I.mode==="menu"&&I.ready&&(t.code==="ArrowDown"||t.code==="ArrowUp")&&(t.preventDefault(),Rb(t.code==="ArrowDown"?1:-1))})}function Rb(i){let t=cd(),e=t.indexOf(document.activeElement);t[e<0?0:(e+i+t.length)%t.length].focus()}var cd=()=>[...document.querySelectorAll("nav button")].filter(i=>i.offsetParent&&!i.disabled),Si="nMain",Vi=an.get("laps",2),Wi=an.get("level","medium"),Mi=an.get("dir",0)===1?1:0,Eo=[1,2,3,5,10],Ao=Object.keys(ki),Cb=st("sub").textContent,gh=i=>i%10===1&&i!==11?"st":i%10===2&&i!==12?"nd":i%10===3&&i!==13?"rd":"th";function Xi(i){Si=i;for(let e of["nMain","nSetup","nResult"])st(e).hidden=e!==i;i!=="nMain"&&(st("keys").hidden=!0),document.querySelector(".card").classList.toggle("wide",i==="nResult"),st("nNet").hidden=i!=="nNet",i!=="nNet"&&document.body.classList.remove("code");let t=!!I.started&&i==="nMain";st("netB").hidden=t,st("nMain").classList.toggle("paused",t),st("race1").hidden=st("dir").hidden=t,st("again").hidden=!(t&&I.race),st("quit").hidden=!t,st("hub").hidden=t||!hh,st("go").textContent=t?"Carry on":"Time trial",st("state").hidden=i!=="nMain",i!=="nResult"&&i!=="nNet"&&(document.querySelector(".card h1").textContent="Mountain Tourers",st("sub").textContent=i==="nSetup"?"You start sixth of nine. The five red lights go out, then you go.":Cb),cd()[0]?.focus()}function rd(i,t){if(i===st("laps"))Vi=Eo[(Eo.indexOf(Vi)+t+Eo.length)%Eo.length],an.set("laps",Vi);else if(i===st("level"))Wi=Ao[(Ao.indexOf(Wi)+t+Ao.length)%Ao.length],an.set("level",Wi);else if(i===st("dir")||i===st("dirR"))Mi=1-Mi,an.set("dir",Mi),I.race||(ca(Mi),od());else return Ae.turn(i,t);return xh(),!0}function xh(){st("laps").textContent="Laps: "+Vi,st("level").textContent="Rivals: "+Wi,st("dir").textContent=st("dirR").textContent="Direction: "+Yr[Mi]}function Ib(){Eo.includes(Vi)||(Vi=2),Ao.includes(Wi)||(Wi="medium"),xh(),st("race1").onclick=()=>Xi("nSetup"),st("back").onclick=()=>Xi("nMain"),st("laps").onclick=st("level").onclick=st("dir").onclick=st("dirR").onclick=i=>rd(i.currentTarget,1),st("startR").onclick=st("again").onclick=st("again2").onclick=jg,st("quit").onclick=st("quit2").onclick=Lo,st("change").onclick=()=>{Lo(),Xi("nSetup")},addEventListener("keydown",i=>{I.mode==="menu"&&(i.code==="ArrowLeft"||i.code==="ArrowRight")&&rd(document.activeElement,i.code==="ArrowRight"?1:-1)&&i.preventDefault()})}function jg(){ca(Mi),Qg(new us(I.T,I.car,{laps:Vi,level:Wi}))}function Qg(i){I.snd.start(),I.snd.hush(!1);let t=I.car;t.hit=0,t.auto=!0,I.race=i,Si="nMain",I.pilot=new Js(I.T,.62),I.pilot.pw=1,I.lampN=0,I.finT=0,I.started=!0,I.mode="drive",Ot.on=!1,st("menu").hidden=!0,st("hud").hidden=!1,st("time").hidden=!0,st("race").hidden=!1,st("lights").hidden=!1,st("msg").classList.remove("on"),t0(0),fh=0,I.camN=null,I.post.cut(),Wc(),Co=0,document.activeElement?.blur?.(),I.race.onDone=e=>{e.me&&(qi(e.place===1?"You won":"You finished "+e.place+gh(e.place),4),I.finT=4.2,I.pilot.off=e.car.loc.u-I.T.at(I.T.line,e.car.loc.s))}}function t0(i){[...st("lights").children].forEach((t,e)=>t.classList.toggle("on",e<i))}function e0(i){let t=I.race,e=s=>{(t.over||I.auto)&&t.phase==="race"&&I.pilot.think(t.me,t.cars,s,t.over?.9:1)};if(Ae.live){if(Ae.frame(I.raw??i*1e3,e),I.race!==t)return}else t.step(i,()=>e(i));let n=I.car;n.bump>0&&(n.hit=Math.max(n.hit,n.bump),n.bump=0),t.lamps!==I.lampN&&(t.lamps>I.lampN&&I.snd.beep(440,.22),I.lampN=t.lamps,t0(t.lamps)),t.go&&(t.go=!1,qi("Go",1.1),I.snd.beep(880,.5),st("lights").hidden=!0),I.finT>0&&(I.finT-=i)<=0&&Pb(),Si==="nResult"&&(I.resT=(I.resT||0)-i)<=0&&n0()}function Pb(){an.set("sharp",Math.min(1,Io.k+.05)),I.mode="menu",st("hud").hidden=!0,st("menu").hidden=!1,I.snd.hush(!0),I.tv=null,I.post.cut();let i=I.race.me;document.querySelector(".card h1").textContent=i.place===1?"You won":"You finished "+i.place+gh(i.place),st("sub").textContent=I.race.laps+(I.race.laps===1?" lap":" laps")+", "+I.race.level+" rivals, "+Yr[I.dir]+". You started "+i.grid+gh(i.grid)+".",Xi("nResult"),n0(),st("soloOver").hidden=Ae.live,st("netWord2").hidden=st("netOver").hidden=!Ae.live,Ae.live?Ae.over():cd()[0]?.focus()}function n0(){I.resT=.5;let i=I.race,t=i.order[0],e=n=>Math.floor(n/60)+":"+(n%60).toFixed(2).padStart(5,"0");st("res").innerHTML='<tr><th></th><th>Driver</th><th>Team</th><th class="n">Time</th><th class="n">Best lap</th></tr>'+i.order.map((n,s)=>'<tr class="'+(n.me?"me":"")+'"><td class="n">'+(s+1)+'</td><td><i class="sw" style="background:'+n.col+'"></i>'+n.num+" "+n.name+'</td><td class="t">'+n.team+'</td><td class="n">'+(n.done?s?"+"+(n.done-t.done).toFixed(2):e(n.done):"still racing")+'</td><td class="n">'+(i.best(n)?e(i.best(n)):"\u2013")+"</td></tr>").join("")}function Lo(){I.race=null,I.started=!1,I.mode="menu",I.R.hide(),I.snd.hush(!0),I.snd.quiet(),ca(Mi),od(),I.car.ghost=0,I.car.auto=!0,st("hud").hidden=!0,st("menu").hidden=!1,st("state").textContent=wt.active?"Controller ready":"",Xi("nMain")}function Ro(){let i=I.race,t=i.me;Wn(st("pos"),t.pos),Wn(st("posS"),gh(t.pos)),Wn(st("posOf"),"of "+i.cars.length),Wn(st("rlap"),i.lapOf(t)+"/"+i.laps);let e=Math.max(0,t.done||i.time);if(Wn(st("rtime"),Math.floor(e/60)+":"+(e%60).toFixed(1).padStart(4,"0")),(Ro.t=(Ro.t||0)+1)%5&&Ro.r===i)return;Ro.r=i;let n=st("run");for(;n.children.length<i.cars.length;){let s=document.createElement("li");for(let r of["em","i","span","b"])s.append(document.createElement(r));s.firstChild.style.fontStyle="normal",n.append(s)}for(;n.children.length>i.cars.length;)n.lastChild.remove();i.order.forEach((s,r)=>{let a=n.children[r],[o,l,c,h]=a.children,u=(s.me?"me ":"")+(Math.abs(s.pos-t.pos)<2?"near":"");a.className!==u&&(a.className=u),Wn(o,r+1),l._c!==s.col&&(l.style.background=l._c=s.col),Wn(c,s.name),Wn(h,s.me||i.phase==="grid"?"":i.gap(s,t).toFixed(1))})}function Lb(){let i=new us(I.T,I.car,{}),t=I.car.loc.s;i.cars.forEach((n,s)=>{n.me||n.car.place(t+14+s*9,s%2?2:-2)});for(let n in I.R.cars)I.R.cars[n].root.visible=!0;let e=I.cam.position;I.car.place(I.T.length-400),e.set(I.car.x,I.car.y+2,I.car.z),I.cam.lookAt(i.cars[0].car.x,i.cars[0].car.y,i.cars[0].car.z),I.cam.updateMatrixWorld(),I.R.update(i,e,0,I.V);for(let n in I.R.cars)I.R.cars[n].A.visible=I.R.cars[n].B.visible=!0;I.post.render(I.W.scene,I.cam,1/60,0),I.R.hide(),I.car.ghost=0}function Nb(){let i=I.V,t=Po;I.post.view(.12),I.W.warm(()=>{I.post.render(I.W.scene,I.cam,1/60,0),i.mirrors.first=!0,i.mirrors.render(I.r,I.W.scene,i.body,[],{mirror(){}})}),i.mirrors.first=!0,I.post.view(t),I.post.cut()}function i0(){if(I.snd.start(),I.started)return _h();I.snd.hush(!1),I.started=!0,I.race=null,Si="nMain",st("time").hidden=!1,st("race").hidden=st("lights").hidden=!0,I.mode="drive",st("menu").hidden=!0,st("hud").hidden=!1,Wc(),vh()}var Ae=null;function Db(){Ae=I.net=new rh({track:i=>(ca(i),I.T),car:()=>I.car,pref:()=>({laps:Vi,level:Wi,dir:Mi}),show:Xi,head:(i,t)=>{document.querySelector(".card h1").textContent=i,st("sub").textContent=t},resume:_h,begin:Qg,pick:i=>kg()&&!!jf({value:i,done:t=>Ae.join(t)}),cut:()=>{I.camN=null,I.post.cut()},closed:Lo,alone:i=>{qi(i,6),I.mode==="menu"&&(Xi("nMain"),st("state").hidden=!1,st("state").textContent=i)}}),st("netB").onclick=()=>Ae.go("home"),addEventListener("hashchange",()=>{I.started||Ae.fromAddress()})}function hd(){if(I.mode==="drive"){if(Ae.live){I.mode="menu",st("menu").hidden=!1,Ae.go("pause");return}an.set("sharp",Math.min(1,Io.k+.05)),I.mode="menu",st("menu").hidden=!1,Xi("nMain"),st("state").textContent="Paused",st("go").focus(),I.snd.hush(!0)}}function _h(){I.mode="drive",st("menu").hidden=!0,I.snd.start(),I.snd.hush(!1),Wc(),Co=0,document.activeElement?.blur?.()}Hg({root:()=>!I.ready||I.mode!=="menu"?null:Gi.menu?Gi.box:st("menu"),used:()=>{$m();let i=st("state");/^Press a button/.test(i.textContent)&&(i.textContent="Controller ready")},domFocus:!0,sound:()=>{I.snd?.ac&&I.snd.ac.state!=="running"&&I.snd.ac.resume()},change:(i,t)=>{if(i===st("cam"))No(Tn+t);else if(i===st("snd"))i.click();else return rd(i,t);return!0},back:()=>{Gi.menu?Gi.open(!1):Si==="nResult"&&Ae.page==="over"?Qf(st("netOver").lastElementChild):Si==="nMain"&&!I.started?Qf(st("hub")):Jg()},start:()=>{if(Gi.menu)Gi.open(!1);else if(I.started&&(Si==="nMain"||Ae.page==="pause"))_h();else return!1;return!0},edit:i=>jf({value:i.value,done:t=>Ae.join(t)})});var ed=new X,wo=new X,tr=new fn(0,0,0,"YXZ"),qg=new Ue,xs=new X,To=0,oa=60;function Ub(i){let t=I.car,e=I.cam,n=t.speed,s=yi(n/83,0,1),r=Tn===3&&!(I.mode==="menu"&&(!I.started||I.race?.over));I.V.cockpit_(r),I.inn!==r&&(I.inn=r,document.body.classList.toggle("incar",r)),To+=i*(9+n*.35);let a=t.wheels.reduce((p,v)=>p+(v.type===1?.55:v.type>1?.9:0),0)/4,o=I.hitS=Math.max(0,(I.hitS||0)-i*3),l=s*s*.012+a*Math.min(1,n/25)*.03+o*.1,c=Math.sin(To*1.7)*.6+Math.sin(To*3.1+1)*.4,h=Math.sin(To*2.3+2)*.6+Math.sin(To*4.3)*.4;if(I.mode==="menu"&&(!I.started||I.race?.over)){let p=I.T,v=Math.floor((t.loc.s+60)/190),g=v*190+60;if(I.tv!==v){I.tv=v,I.post.cut();let S=p.at(p.k,g)>0?-1:1,M=S>0?p.at(p.wl,g):p.at(p.wr,g),b=p.pos(g,S*Math.min(M-.9,p.at(p.hw,g)+2.6),{});ed.set(b.x,b.y+2.3+v%3*.9,b.z)}wo.set(t.x,t.y+.7,t.z),e.position.copy(ed),e.lookAt(wo);let m=ed.distanceTo(wo);oa=yi(1500/(m+14),17,58),e.near=.3,e.fov=oa;let y=innerWidth>900?-.17*innerWidth:0;e.setViewOffset(innerWidth,innerHeight,y,0,innerWidth,innerHeight),e.updateProjectionMatrix();return}e.view&&e.clearViewOffset();let u=wn.KeyB||wt.active&&Bf(bn.RS),d;if(Tn<2){let p=Tn===1,v=(p?7.6:5.5)+s*.55-t.ax*.012,g=p?2.45:1.72,m=n>3?Math.atan2(t.vy,Math.max(3,Math.abs(t.vx))):0,y=t.yaw+m*.55;I.camN??={yaw:y,pitch:t.pitch,y:t.y};let S=I.camN,M=y-S.yaw;M=Math.atan2(Math.sin(M),Math.cos(M)),S.yaw+=M*Math.min(1,i*7.5),S.pitch+=(t.pitch-S.pitch)*Math.min(1,i*5),S.y+=(t.y-S.y)*Math.min(1,i*16);let b=S.yaw+(u?Math.PI:0),_=u?-S.pitch:S.pitch,x=Math.sin(b),w=Math.cos(b);e.position.set(t.x-x*v*Math.cos(_),S.y+g-Math.sin(_)*v,t.z-w*v*Math.cos(_));let C=I.T.locate(e.position.x,e.position.z,t.loc.i,Fb),T=I.T.at(I.T.wl,C.s)-.35,L=I.T.at(I.T.wr,C.s)-.35,P=yi(C.u,-L,T),D=I.T.surface(C.s,P).y;if(P!==C.u&&e.position.y<D+1.3){let R=I.T.pos(C.s,P,Ob);e.position.x=R.x,e.position.z=R.z}e.position.y=Math.max(e.position.y,D+.75),wo.set(t.x+x*5.5,t.y+1+Math.sin(_)*5.5,t.z+w*5.5),e.up.set(0,1,0),e.lookAt(wo),e.rotateZ(c*l*.35-t.r*.012*s),d=p?56:60,e.near=.3,e.position.y+=h*l*.8,e.position.x+=c*l*.5}else tr.set(-t.pitch-t.dive*.6,t.yaw,-t.roll- -t.lean*.5),qg.setFromEuler(tr),xs.set(r?-.35:0,(r?1.145:1.09)+h*l*.32,r?-.06:1.1).add(Bb.set(c*l*.2,0,0)),r&&(xs.z-=t.ax*.0016,xs.x+=t.ay*.0012),r&&u&&xs.set(-.06,1.18,-.62),xs.applyQuaternion(qg),e.position.set(t.x+xs.x,t.y+xs.y,t.z+xs.z),tr.y+=u?0:Math.PI,tr.x=(u?-1:1)*(t.pitch+t.dive*.6)+(r?-.035:-.04)+h*l*.12,tr.z=(u?-1:1)*t.roll+c*l*.1,r&&!u&&(tr.y+=yi(t.steer*.5,-.16,.16)),e.quaternion.setFromEuler(tr),d=r?76:64,e.near=r?.09:.2;let f=d+s*s*(Tn<2?21:r?7:15);oa+=(f-oa)*Math.min(1,i*4),I.camN==null&&Tn>1&&(oa=f,I.camN={yaw:t.yaw,pitch:0,y:t.y}),e.fov=oa,e.updateProjectionMatrix()}var Fb={i:0,f:0,s:0,u:0},Ob={},Bb=new X,la=new X,Wn=(i,t)=>{t=String(t),i._t!==t&&(i._t=t,i.textContent=t)},s0,fh=0,Yg="",dh,pe={base:document.createElement("canvas"),t:null,stale:!0,pad:13};pe.base.id="mapBase";function zb(){s0=st("map").getContext("2d"),dh=st("rev").getContext("2d"),addEventListener("resize",()=>{pe.stale=!0}),a0(I.T)}var r0=(i,t,e,n,s,r,a,o=.42)=>{i.save(),i.translate(t,e),i.rotate(n),i.beginPath(),i.moveTo(0,-s),i.lineTo(s*.72,s*.78),i.lineTo(0,s*o),i.lineTo(-s*.72,s*.78),i.closePath(),i.lineJoin="round",i.lineWidth=a,i.strokeStyle="#12282c",i.stroke(),i.fillStyle=r,i.fill(),i.restore()};function a0(i){let t=1e9,e=-1e9,n=1e9,s=-1e9;for(let f=0;f<i.n;f++)t=Math.min(t,i.x[f]),e=Math.max(e,i.x[f]),n=Math.min(n,i.z[f]),s=Math.max(s,i.z[f]);let r=Math.round(yi(Math.min(innerWidth*.21,innerHeight*.38),136,400)),a=(r-2*pe.pad)/(e-t),o=Math.ceil((s-n)*a+2*pe.pad),l=Math.min(3,Math.max(1,devicePixelRatio||1)),c=yi(r/290,.72,1.25),h=st("map");Object.assign(pe,{t:i,stale:!1,w:r,h:o,q:l,e:c,k:a,X:f=>pe.pad+(f-t)*a,Y:f=>pe.pad+(f-n)*a});for(let f of[h,pe.base])f.width=Math.round(r*l),f.height=Math.round(o*l);h.style.width=r+"px",h.style.height=o+"px";let u=pe.base.getContext("2d");u.setTransform(l,0,0,l,0,0),u.lineJoin="round";for(let[f,p]of[[9.5*c,"rgba(12,26,30,.85)"],[4.6*c,"#ecece6"]]){u.lineWidth=f,u.strokeStyle=p,u.beginPath();for(let v=0;v<i.n;v+=3)u.lineTo(pe.X(i.x[v]),pe.Y(i.z[v]));u.closePath(),u.stroke()}let d=f=>Math.atan2(i.tx[f],-i.tz[f]);u.save(),u.translate(pe.X(i.x[0]),pe.Y(i.z[0])),u.rotate(d(0)),u.scale(c,c),u.fillStyle="#12282c",u.fillRect(-13,-4,26,8),u.fillStyle="#fff";for(let f=0;f<8;f++)u.fillRect(-12+f*3,f%2?0:-3,3,3);u.restore();for(let f=0;f<6;f++){let p=i.wrap(Math.round(i.n*(f+.5)/6));r0(u,pe.X(i.x[p]),pe.Y(i.z[p]),d(p),8.5*c,"#fff",4.4*c,.78)}}function o0(){(pe.stale||pe.t!==I.T)&&a0(I.T);let i=s0,{q:t,e}=pe,n=I.race;i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,pe.base.width,pe.base.height),i.drawImage(pe.base,0,0),i.setTransform(t,0,0,t,0,0);let s=(a,o,l,c)=>{i.beginPath(),i.arc(pe.X(a.car.x),pe.Y(a.car.z),o*e,0,7),i.lineWidth=c*e,i.strokeStyle=l,i.stroke(),i.fillStyle=a.col,i.fill()};if(n){let a=n.friend;for(let o=n.order.length-1;o>=0;o--){let l=n.order[o];!l.me&&l!==a&&s(l,4.1,"#12282c",2.4)}a&&!a.me&&(i.beginPath(),i.arc(pe.X(a.car.x),pe.Y(a.car.z),8*e,0,7),i.fillStyle="#12282c",i.fill(),s(a,5,"#fff",3.4))}let r=I.car;r0(i,pe.X(r.x),pe.Y(r.z),Math.PI-r.yaw,10.5*e,"#e28a20",3.6*e)}function ad(i){if(sd>0&&(sd-=i)<=0&&st("msg").classList.remove("on"),o0(),fh-=i,fh>0)return;fh=.05;let t=I.car;I.race&&Ro(),I.inn||(Wn(st("kmh"),Math.round(Math.abs(t.kmh))),Wn(st("gear"),t.rev?"R":t.gear));let e=yi(t.rpm/gn.redline,0,1);if(st("gear").className=e>.955&&t.gear<6?"hot":"",I.race||(Wn(st("lap"),Ot.on?vs(Ot.t):"0:00.00"),Wn(st("last"),vs(Ot.last)),Wn(st("best"),vs(Ot.best))),I.inn||dh.clearRect(0,0,640,64),!I.inn)for(let s=0;s<32;s++){let r=22+s*1.2;dh.fillStyle=s/32<e?s>28?"#d2432c":s>23?"#e28a20":"#ecece6":"rgba(14,30,34,.6)",dh.fillRect(s*20,64-r,15,r)}let n=I.T.section(t.loc.s);n!==Yg&&(Yg=n,st("place").textContent=n,st("place").classList.add("on"),clearTimeout(ad.q),ad.q=setTimeout(()=>st("place").classList.remove("on"),2600))}function ud(i){let t=I.car,e=I.mode==="menu";if(Tb(i),(I.mode==="drive"||!I.started||I.race?.over||Ae.live)&&(I.race?e0(i):(t.step(i),I.mode==="drive"&&Eb(i)),t.hit>.5&&(I.hitS=Math.min(1,Math.max(I.hitS||0,t.hit*.07)),I.started&&Qm(Math.min(1,t.hit*.1),.4,160)),I.started&&I.snd.update(t,i,Tn===3),t.hit=0,I.V.update(t,i,t.input.brake>.05&&!t.rev)),Ub(i),I.cam.updateMatrixWorld(),I.cam.getWorldDirection(la),la.y=0,la.normalize(),I.race){let n=I.mode==="drive"||I.race.over||Ae.live;I.R.update(I.race,I.cam.position,n?i:0,I.V),I.mode==="drive"&&I.snd.rivals(I.race.cars,I.cam.position,{x:-la.z,z:la.x},Tn===3)}if(I.W.update(I.cam.position,I.car,la,i),I.inn){let n=I.V.info;if(I.race){let s=I.race.me,r=Math.max(0,s.done||I.race.time);n.a="POS",n.av=s.pos+" / "+I.race.cars.length,n.b="LAP",n.bv=I.race.lapOf(s)+" / "+I.race.laps,n.c="TIME",n.cv=Math.floor(r/60)+":"+(r%60).toFixed(1).padStart(4,"0")}else n.a="LAP",n.av=Ot.on?vs(Ot.t):"0:00.00",n.b="LAST",n.bv=vs(Ot.last),n.c="BEST",n.cv=vs(Ot.best)}I.post.render(I.W.scene,I.cam,i,yi(t.speed/83,0,1)),I.V.reflect(I.r,I.W),I.mode==="drive"&&ad(i)}var Co=0,nd=16;function l0(i){requestAnimationFrame(l0);let t=Co?i-Co:1e3/60;Co=i,I.raw=t,t<120&&(nd+=(t-nd)*.03),I.fps=1e3/nd,Io.tick(t)&&(I.scale=Po=Io.k,I.post.view(Po)),ud(bb.step(t))}Object.assign(I,{frame:ud,mapDraw:o0,map:pe,sim:i=>{I.race&&e0(i)},go:i0,startRace:jg,quit:Lo,cars:()=>I.race?.cars.map(i=>({num:i.num,me:!!i.me,s:i.car.loc.s,u:i.car.loc.u,v:i.car.speed,pos:i.pos,done:i.done,prog:i.prog})),setDir:i=>{Mi=i,ca(i),od(),xh()},setRace:(i,t)=>{Vi=i,Wi=t,xh()},setCam:No,newLap:vh,recover:ld,K:wn,setScale:i=>{I.scale=Po=Io.k=i,I.post.view(i)}});addEventListener("error",i=>I.errs.push(i.message));st("go").disabled=st("race1").disabled=!0;Sb().catch(i=>{console.error(i),st("state").textContent="Could not start: "+i.message});
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
